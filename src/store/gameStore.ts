import { readProgress, courseStorageKey, progressOwner } from '../services/courseStorage';
import { writeProgress as writeOwnerProgress } from '../services/progressStorage';
// src/store/gameStore.ts
import { useState, useEffect, useCallback, useMemo } from 'react';
import type { 
  GameState, 
  GameSettings, 
  PlayerStats, 
  LevelProgress, 
  LeaderboardEntry,
  Screen,
  GameMode,
  EndlessProgress,
  LevelPack
} from '../types';
import { patchSettings as apiPatchSettings, getSettings as apiGetSettings } from '../services/api';
import type { ApiSettings, ApiSettingsUpdate } from '../services/api';
import { OFFLINE } from '../config/offline';

// ============================================================================
// Маппинг между фронтовыми полями (GameSettings) и серверными (ApiSettings)
// ============================================================================

// Поля, которые синхронизируются с сервером (без playerName)
type SyncableField =
  | 'soundEnabled'
  | 'vibrationEnabled'
  | 'theme'
  | 'showHints'
  | 'timerEnabled'
  | 'publicProfile'
  | 'notificationsEnabled'
  | 'hasSeenHowTo'
  | 'hasSeenTimerOnboarding'
  | 'difficulty';

// Frontend → API маппинг имён полей
const FIELD_TO_API: Record<SyncableField, keyof ApiSettings> = {
  soundEnabled: 'soundEffectsEnabled',
  vibrationEnabled: 'vibrationEnabled',
  theme: 'theme',
  showHints: 'hintsEnabled',
  timerEnabled: 'timerEnabled',
  publicProfile: 'isPublicProfile',
  notificationsEnabled: 'remindersEnabled',
  hasSeenHowTo: 'hasSeenHowTo',
  hasSeenTimerOnboarding: 'hasSeenTimerOnboarding',
  difficulty: 'difficulty',
};

/** Конвертирует частичный Partial<GameSettings> → ApiSettingsUpdate (только синхронизируемые поля) */
function toApiSettingsUpdate(updates: Partial<GameSettings>): ApiSettingsUpdate | null {
  const apiUpdate: ApiSettingsUpdate = {};
  let hasFields = false;

  for (const [frontKey, apiKey] of Object.entries(FIELD_TO_API)) {
    const value = (updates as Record<string, unknown>)[frontKey];
    if (value !== undefined) {
      (apiUpdate as Record<string, unknown>)[apiKey] = value;
      hasFields = true;
    }
  }

  return hasFields ? apiUpdate : null;
}

/** Конвертирует ApiSettings → Partial<GameSettings> */
function fromApiSettings(api: ApiSettings): Partial<GameSettings> {
  return {
    soundEnabled: api.soundEffectsEnabled,
    vibrationEnabled: api.vibrationEnabled,
    theme: api.theme,
    showHints: api.hintsEnabled,
    timerEnabled: api.timerEnabled,
    publicProfile: api.isPublicProfile,
    notificationsEnabled: api.remindersEnabled,
    hasSeenHowTo: api.hasSeenHowTo ?? false,
    hasSeenTimerOnboarding: api.hasSeenTimerOnboarding ?? false,
    difficulty: api.difficulty,
  };
}

const STORAGE_KEY = 'buryat_fillword_game';

const defaultSettings: GameSettings = {
  soundEnabled: true,
  vibrationEnabled: true,
  theme: 'light',
  showHints: false,
  timerEnabled: true,
  playerName: 'Игрок',
  publicProfile: true,
  notificationsEnabled: true,
  hasSeenHowTo: false,
  hasSeenTimerOnboarding: false,
  difficulty: 'medium',
};

const defaultStats: PlayerStats = {
  totalWordsFound: 0,
  totalGamesPlayed: 0,
  totalTimePlayed: 0,
  currentStreak: 0,
  longestStreak: 0,
  lastPlayedDate: null,
  totalStars: 0,
  level: 1,
  xp: 0,
  learnedWords: [],
  wordFindCounts: {},
};

const defaultEndlessProgress: EndlessProgress = {
  currentLevel: 1,
  completedLevels: [],
  levelStars: {},
  totalStars: 0,
};

const defaultGameState: GameState = {
  currentScreen: 'menu',
  screenHistory: [],
  wordHistory: [],
  selectedCategory: null,
  selectedLevelPack: null,
  selectedEndlessLevel: null,
  selectedWordId: null,
  selectedTextbookUnit: null,
  selectedBookChapter: null,
  selectedLoreId: null,
  gameMode: 'campaign',
  campaignResumeSlug: null,
  campaignLandingView: null,
  campaignPreferredModuleId: null,
  campaignModuleEntry: null,
  adminEditLevelNumber: null,
  adminEditDailyDate: null,
  adminCampaignMapLessonSlug: null,
  settings: defaultSettings,
  stats: defaultStats,
  levelProgress: {},
  endlessProgress: defaultEndlessProgress,
  leaderboard: [],
};

// Конфигурация пакетов уровней
export const LEVEL_PACKS: LevelPack[] = [
  {
    id: 'novice',
    name: 'Новичок',
    description: 'Первые шаги в изучении',
    emoji: '🌱',
    levelStart: 1,
    levelEnd: 50,
    unlockRequirement: 0, // открыт сразу
    gradient: 'from-emerald-500 to-teal-600',
  },
  {
    id: 'student',
    name: 'Ученик',
    description: 'Путь познания',
    emoji: '📚',
    levelStart: 51,
    levelEnd: 100,
    unlockRequirement: 40, // нужно пройти 40 уровней из первого пакета
    gradient: 'from-blue-500 to-indigo-600',
  },
  {
    id: 'master',
    name: 'Мастер',
    description: 'Глубокое понимание',
    emoji: '🎓',
    levelStart: 101,
    levelEnd: 150,
    unlockRequirement: 90, // нужно пройти 90 уровней
    gradient: 'from-purple-500 to-pink-600',
  },
  {
    id: 'legend',
    name: 'Легенда',
    description: 'Вершина мастерства',
    emoji: '👑',
    levelStart: 151,
    levelEnd: 200,
    unlockRequirement: 140, // нужно пройти 140 уровней
    gradient: 'from-amber-500 to-orange-600',
  },
];

// Загрузка состояния из localStorage
const loadState = (): GameState => {
  try {
    const saved = readProgress(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      return {
        ...defaultGameState,
        ...parsed,
        wordHistory: [],
        screenHistory: [], // не восстанавливаем историю навигации
        // Не восстанавливаем и текущий экран: рестарт прямо в 'game' сразу открывал
        // последний уровень, и если тот заблокирован (не хватает звёзд) — пользователь
        // запирался на экране «Уровень заблокирован» при каждом запуске приложения.
        currentScreen: defaultGameState.currentScreen,
        settings: { ...defaultSettings, ...parsed.settings },
        stats: { ...defaultStats, ...parsed.stats },
        endlessProgress: { ...defaultEndlessProgress, ...parsed.endlessProgress },
      };
    }
  } catch (e) {
    console.error('Failed to load game state:', e);
  }
  return defaultGameState;
};

// Сохранение состояния (без screenHistory — она runtime-only)
const saveState = (state: GameState, owner: string, storageKey: string) => {
  try {
    const toSave: Partial<GameState> = { ...state };
    delete toSave.screenHistory;
    delete toSave.wordHistory;
    writeOwnerProgress(storageKey, JSON.stringify(toSave), owner);
  } catch (e) {
    console.error('Failed to save game state:', e);
  }
};

// XP для каждого уровня
const XP_PER_LEVEL = 100;
const XP_PER_WORD = 10;
const XP_PER_STAR = 25;
const XP_BONUS_FAST = 50; // Бонус за быстрое прохождение

// Keep screen-only history compatible with existing source-screen consumers.
const pushHistory = (state: GameState) => ({
  screenHistory: [...state.screenHistory, state.currentScreen],
  wordHistory: [...state.wordHistory, state.selectedWordId],
});

// Хук для управления состоянием игры
export const useGameStore = () => {
  const [owner] = useState(progressOwner);
  const [storageKey] = useState(() => courseStorageKey(STORAGE_KEY));
  const [state, setState] = useState<GameState>(loadState);

  // Сохраняем при каждом изменении
  useEffect(() => {
    saveState(state, owner, storageKey);
  }, [state, owner, storageKey]);

  // Навигация (с сохранением истории)
  const navigate = useCallback((screen: Screen) => {
    setState(prev => ({
      ...prev,
      ...(screen === 'menu' ? { screenHistory: [], wordHistory: [] } : screen === prev.currentScreen ? {} : pushHistory(prev)),
      ...(screen === 'menu' ? { campaignPreferredModuleId: null, campaignModuleEntry: null } : {}),
      currentScreen: screen,
    }));
  }, []);

  // Назад — возвращает на предыдущий экран из стека, или на 'menu' если стек пуст
  const goBack = useCallback(() => {
    setState(prev => {
      const history = [...prev.screenHistory];
      const previousScreen = history.pop() || 'menu';
      const wordHistory = [...prev.wordHistory];
      const selectedWordId = wordHistory.pop() ?? null;
      return {
        ...prev,
        screenHistory: history,
        currentScreen: previousScreen,
        wordHistory,
        selectedWordId,
      };
    });
  }, []);

  // Замена текущего экрана без добавления в историю.
  // Если верхушка истории уже равна целевому экрану — удаляем её,
  // чтобы избежать циклов вида A -> B -> A по кнопке "назад".
  const replaceScreen = useCallback((screen: Screen) => {
    setState(prev => {
      const history = [...prev.screenHistory];
      const wordHistory = [...prev.wordHistory];
      let selectedWordId = prev.selectedWordId;
      if (history[history.length - 1] === screen) {
        history.pop();
        selectedWordId = wordHistory.pop() ?? null;
      }

      return {
        ...prev,
        screenHistory: history,
        currentScreen: screen,
        wordHistory,
        selectedWordId,
      };
    });
  }, []);

  // Навигация к детальной странице слова
  const navigateToWord = useCallback((wordId: string) => {
    setState(prev => prev.currentScreen === 'wordDetail' && prev.selectedWordId === wordId ? prev : ({
      ...prev,
      ...pushHistory(prev),
      selectedWordId: wordId,
      currentScreen: 'wordDetail' as Screen,
    }));
  }, []);

  const navigateToLoreArticle = useCallback((loreId: string) => {
    setState(prev => ({
      ...prev,
      ...pushHistory(prev),
      selectedLoreId: loreId,
      currentScreen: 'loreArticle' as Screen,
    }));
  }, []);

  const openFillwordChapter = useCallback((chapterId: string, moduleId?: string) => {
    setState(prev => ({
      ...prev,
      ...pushHistory(prev),
      fillwordChapterId: chapterId,
      fillwordModuleId: moduleId,
      currentScreen: moduleId ? 'fillwordTopics' : 'fillwordModules',
    }));
  }, []);

  const navigateToBookChapter = useCallback((id: string, practice?: string) => {
    setState(prev => ({
      ...prev,
      ...(prev.currentScreen === 'bookChapter' ? {} : pushHistory(prev)),
      selectedBookChapter: id,
      selectedBookPractice: practice,
      currentScreen: 'bookChapter' as Screen,
    }));
  }, []);

  const navigateToTextbookUnit = useCallback((slug: string) => {
    setState(prev => ({
      ...prev,
      // урок → урок («следующий») не копит историю: back всегда ведёт в план
      ...(prev.currentScreen === 'textbookLesson' ? {} : pushHistory(prev)),
      selectedTextbookUnit: slug,
      currentScreen: 'textbookLesson' as Screen,
    }));
  }, []);

  const selectCategory = useCallback((categoryId: string) => {
    setState(prev => ({ 
      ...prev, 
      ...(prev.currentScreen === 'game' ? {} : pushHistory(prev)),
      ...(prev.currentScreen !== 'game' && prev.currentScreen !== 'levels' ? { campaignPreferredModuleId: null, campaignModuleEntry: null } : {}),
      selectedCategory: categoryId,
      gameMode: 'campaign',
      currentScreen: 'game' 
    }));
  }, []);

  // Выбор режима игры
  const setGameMode = useCallback((mode: GameMode) => {
    setState(prev => ({ ...prev, gameMode: mode }));
  }, []);

  // Сохранение slug уровня для сценария "resume-first-flow"
  const setCampaignResumeSlug = useCallback((slug: string | null) => {
    setState(prev => ({ ...prev, campaignResumeSlug: slug }));
  }, []);

  const setCampaignLandingView = useCallback((view: 'chapters' | 'modules' | null) => {
    setState(prev => ({ ...prev, campaignLandingView: view }));
  }, []);

  const setCampaignPreferredModuleId = useCallback((moduleId: string | null, entry: 'direct' | 'shelf' = 'direct') => {
    setState(prev => ({ ...prev, campaignPreferredModuleId: moduleId, campaignModuleEntry: moduleId ? entry : null }));
  }, []);

  // Выбор пакета уровней
  const selectLevelPack = useCallback((packId: string) => {
    setState(prev => ({ 
      ...prev, 
      ...pushHistory(prev),
      selectedLevelPack: packId,
      currentScreen: 'levelPack' 
    }));
  }, []);

  // Выбор уровня в бесконечном режиме
  const selectEndlessLevel = useCallback((level: number) => {
    setState(prev => ({ 
      ...prev, 
      ...(prev.currentScreen === 'game' ? {} : pushHistory(prev)),
      selectedEndlessLevel: level,
      gameMode: 'endless',
      currentScreen: 'game' 
    }));
  }, []);

  // Запуск филлворда дня
  const startDailyGame = useCallback(() => {
    setState(prev => ({
      ...prev,
      ...pushHistory(prev),
      gameMode: 'daily',
      currentScreen: 'game',
    }));
  }, []);

  // Навигация к редактору уровня (админ)
  // levelNumber = null → создание нового уровня
  const navigateToLevelEditor = useCallback((levelNumber: number | null) => {
    setState(prev => ({
      ...prev,
      ...pushHistory(prev),
      adminEditLevelNumber: levelNumber,
      currentScreen: 'adminLevelEditor' as Screen,
    }));
  }, []);

  // Навигация к редактору филлворда дня (админ)
  // date = null → создание нового, 'YYYY-MM-DD' → редактирование
  const navigateToDailyWordEditor = useCallback((date: string | null) => {
    setState(prev => ({
      ...prev,
      ...pushHistory(prev),
      adminEditDailyDate: date,
      currentScreen: 'adminDailyWord' as Screen,
    }));
  }, []);

  // Навигация к редактору карт урока кампании (админ)
  const navigateToCampaignMapEditor = useCallback((lessonSlug: string) => {
    setState(prev => ({
      ...prev,
      ...pushHistory(prev),
      adminCampaignMapLessonSlug: lessonSlug,
      currentScreen: 'adminCampaignMaps' as Screen,
    }));
  }, []);

  // Проверка разблокировки пакета уровней
  const isPackUnlocked = useCallback((pack: LevelPack): boolean => {
    return state.endlessProgress.completedLevels.length >= pack.unlockRequirement;
  }, [state.endlessProgress.completedLevels.length]);

  // Получение прогресса в пакете
  const getPackProgress = useCallback((pack: LevelPack): { completed: number; total: number; stars: number } => {
    const completedInPack = state.endlessProgress.completedLevels.filter(
      level => level >= pack.levelStart && level <= pack.levelEnd
    ).length;
    
    const starsInPack = Object.entries(state.endlessProgress.levelStars)
      .filter(([level]) => {
        const l = parseInt(level);
        return l >= pack.levelStart && l <= pack.levelEnd;
      })
      .reduce((sum: number, [, stars]) => sum + stars, 0);

    return {
      completed: completedInPack,
      total: pack.levelEnd - pack.levelStart + 1,
      stars: starsInPack,
    };
  }, [state.endlessProgress]);

  // Настройки — обновляем локально + синхронизируем с API
  const updateSettings = useCallback((updates: Partial<GameSettings>, options?: { localOnly?: boolean }) => {
    // Оптимистично обновляем UI сразу
    setState(prev => ({
      ...prev,
      settings: { ...prev.settings, ...updates }
    }));

    // Синхронизируем с API (fire & forget, не блокируем UI)
    const apiUpdate = toApiSettingsUpdate(updates);
    if (apiUpdate && !options?.localOnly) {
      apiPatchSettings(apiUpdate).catch(err => {
        console.warn('⚠️ Не удалось сохранить настройки на сервере:', err);
      });
    }
  }, []);

  // Загрузка настроек с сервера и слияние с локальными
  const loadSettingsFromApi = useCallback(async () => {
    // Офлайн-сборка: настройки живут только локально; серверная заглушка вернула бы
    // дефолты и перезатёрла бы выбор пользователя (тему, звук) при каждом старте.
    if (OFFLINE) return;
    try {
      const apiSettings = await apiGetSettings();
      const merged = fromApiSettings(apiSettings);
      setState(prev => ({
        ...prev,
        settings: {
          ...prev.settings,
          ...merged,
          // Если локально уже прошли обучение, не откатываем прогресс
          // при первом запуске после релиза (когда backend ещё хранит false).
          hasSeenHowTo: prev.settings.hasSeenHowTo || Boolean(merged.hasSeenHowTo),
          hasSeenTimerOnboarding:
            prev.settings.hasSeenTimerOnboarding || Boolean(merged.hasSeenTimerOnboarding),
        },
      }));
      console.log('✅ Настройки загружены с сервера');
    } catch (err) {
      console.warn('⚠️ Не удалось загрузить настройки с сервера:', err);
    }
  }, []);

  // Обновление streak
  const updateStreak = useCallback(() => {
    const today = new Date().toISOString().split('T')[0];
    
    setState(prev => {
      const lastPlayed = prev.stats.lastPlayedDate;
      let newStreak = prev.stats.currentStreak;
      
      if (lastPlayed) {
        const lastDate = new Date(lastPlayed);
        const todayDate = new Date(today);
        const diffDays = Math.floor((todayDate.getTime() - lastDate.getTime()) / (1000 * 60 * 60 * 24));
        
        if (diffDays === 0) {
          // Уже играли сегодня
        } else if (diffDays === 1) {
          // Играли вчера - продолжаем streak
          newStreak += 1;
        } else {
          // Пропустили день(и) - сброс streak
          newStreak = 1;
        }
      } else {
        newStreak = 1;
      }

      return {
        ...prev,
        stats: {
          ...prev.stats,
          currentStreak: newStreak,
          longestStreak: Math.max(newStreak, prev.stats.longestStreak),
          lastPlayedDate: today,
        }
      };
    });
  }, []);

  // Учёт любого сыгранного раунда (кампания/дейлик) в локальной статистике:
  // слова, XP, время, серия дней. Прогресс по звёздам этих режимов хранится
  // в своих движках (offlineCampaign/offlineDaily), здесь — только общий счёт игрока.
  const recordRoundPlayed = useCallback((
    wordsFound: string[],
    timeSpent: number,
    stars: number
  ) => {
    setState(prev => {
      const newWordCounts = { ...prev.stats.wordFindCounts };
      wordsFound.forEach(word => {
        newWordCounts[word] = (newWordCounts[word] || 0) + 1;
      });

      const newLearnedWords = [...prev.stats.learnedWords];
      wordsFound.forEach(word => {
        if (newWordCounts[word] >= 3 && !newLearnedWords.includes(word)) {
          newLearnedWords.push(word);
        }
      });

      const xpGained =
        wordsFound.length * XP_PER_WORD +
        stars * XP_PER_STAR +
        (stars > 0 && timeSpent < 60 ? XP_BONUS_FAST : 0);

      const newXp = prev.stats.xp + xpGained;

      return {
        ...prev,
        stats: {
          ...prev.stats,
          totalWordsFound: prev.stats.totalWordsFound + wordsFound.length,
          totalGamesPlayed: prev.stats.totalGamesPlayed + 1,
          totalTimePlayed: prev.stats.totalTimePlayed + timeSpent,
          level: Math.floor(newXp / XP_PER_LEVEL) + 1,
          xp: newXp,
          learnedWords: newLearnedWords,
          wordFindCounts: newWordCounts,
        },
      };
    });

    updateStreak();
  }, [updateStreak]);

  // Завершение уровня в бесконечном режиме
  const completeEndlessLevel = useCallback((
    level: number,
    wordsFound: string[],
    timeSpent: number,
    totalWords: number
  ) => {
    setState(prev => {
      // Расчёт звёзд
      let stars: 0 | 1 | 2 | 3 = 0;
      const completion = wordsFound.length / totalWords;
      if (completion >= 1) stars = 3;
      else if (completion >= 0.7) stars = 2;
      else if (completion >= 0.5) stars = 1;

      const existingStars = prev.endlessProgress.levelStars[level] || 0;
      const newStars = Math.max(stars, existingStars) as 0 | 1 | 2 | 3;
      
      const newCompletedLevels = prev.endlessProgress.completedLevels.includes(level)
        ? prev.endlessProgress.completedLevels
        : [...prev.endlessProgress.completedLevels, level];

      const newLevelStars = {
        ...prev.endlessProgress.levelStars,
        [level]: newStars,
      };

      const totalStars = Object.values(newLevelStars).reduce((sum: number, s) => sum + s, 0);

      // XP
      const xpGained = 
        wordsFound.length * XP_PER_WORD + 
        stars * XP_PER_STAR +
        (timeSpent < 60 ? XP_BONUS_FAST : 0);

      const newXp = prev.stats.xp + xpGained;
      const newLevel = Math.floor(newXp / XP_PER_LEVEL) + 1;

      // Обновление wordFindCounts
      const newWordCounts = { ...prev.stats.wordFindCounts };
      wordsFound.forEach(word => {
        newWordCounts[word] = (newWordCounts[word] || 0) + 1;
      });

      // Проверка выученных слов (найдены 3+ раз)
      const newLearnedWords = [...prev.stats.learnedWords];
      wordsFound.forEach(word => {
        if (newWordCounts[word] >= 3 && !newLearnedWords.includes(word)) {
          newLearnedWords.push(word);
        }
      });

      return {
        ...prev,
        endlessProgress: {
          ...prev.endlessProgress,
          completedLevels: newCompletedLevels,
          levelStars: newLevelStars,
          totalStars,
          currentLevel: Math.max(prev.endlessProgress.currentLevel, level + 1),
        },
        stats: {
          ...prev.stats,
          totalWordsFound: prev.stats.totalWordsFound + wordsFound.length,
          totalGamesPlayed: prev.stats.totalGamesPlayed + 1,
          totalTimePlayed: prev.stats.totalTimePlayed + timeSpent,
          level: newLevel,
          xp: newXp,
          learnedWords: newLearnedWords,
          wordFindCounts: newWordCounts,
        },
      };
    });

    updateStreak();
  }, [updateStreak]);

  // Завершение уровня
  const completeLevel = useCallback((
    categoryId: string,
    wordsFound: string[],
    timeSpent: number,
    totalWords: number
  ) => {
    setState(prev => {
      // Расчёт звёзд
      let stars: 0 | 1 | 2 | 3 = 0;
      const completion = wordsFound.length / totalWords;
      if (completion >= 1) stars = 3;
      else if (completion >= 0.7) stars = 2;
      else if (completion >= 0.5) stars = 1;

      // Расчёт очков
      const baseScore = wordsFound.length * 100;
      const timeBonus = Math.max(0, 300 - timeSpent) * 2; // Бонус за время < 5 минут
      const score = baseScore + timeBonus;

      // Обновление wordFindCounts
      const newWordCounts = { ...prev.stats.wordFindCounts };
      wordsFound.forEach(word => {
        newWordCounts[word] = (newWordCounts[word] || 0) + 1;
      });

      // Проверка выученных слов (найдены 3+ раз)
      const newLearnedWords = [...prev.stats.learnedWords];
      wordsFound.forEach(word => {
        if (newWordCounts[word] >= 3 && !newLearnedWords.includes(word)) {
          newLearnedWords.push(word);
        }
      });

      // XP
      const xpGained = 
        wordsFound.length * XP_PER_WORD + 
        stars * XP_PER_STAR +
        (timeSpent < 60 ? XP_BONUS_FAST : 0);

      const newXp = prev.stats.xp + xpGained;
      const newLevel = Math.floor(newXp / XP_PER_LEVEL) + 1;

      // Обновление прогресса уровня
      const existingProgress = prev.levelProgress[categoryId];
      const newProgress: LevelProgress = {
        categoryId,
        stars: Math.max(stars, existingProgress?.stars || 0) as 0 | 1 | 2 | 3,
        bestTime: existingProgress?.bestTime 
          ? Math.min(timeSpent, existingProgress.bestTime) 
          : timeSpent,
        bestScore: Math.max(score, existingProgress?.bestScore || 0),
        completed: stars === 3 || existingProgress?.completed || false,
        playCount: (existingProgress?.playCount || 0) + 1,
      };

      // Расчёт общих звёзд
      const allProgress = { ...prev.levelProgress, [categoryId]: newProgress };
      const totalStars = Object.values(allProgress).reduce((sum, p) => sum + p.stars, 0);

      return {
        ...prev,
        levelProgress: allProgress,
        stats: {
          ...prev.stats,
          totalWordsFound: prev.stats.totalWordsFound + wordsFound.length,
          totalGamesPlayed: prev.stats.totalGamesPlayed + 1,
          totalTimePlayed: prev.stats.totalTimePlayed + timeSpent,
          totalStars,
          level: newLevel,
          xp: newXp,
          learnedWords: newLearnedWords,
          wordFindCounts: newWordCounts,
        }
      };
    });

    updateStreak();
  }, [updateStreak]);

  // Добавление в лидерборд
  const addToLeaderboard = useCallback((entry: Omit<LeaderboardEntry, 'date'>) => {
    setState(prev => {
      const newEntry: LeaderboardEntry = {
        ...entry,
        date: new Date().toISOString(),
      };
      
      const newLeaderboard = [...prev.leaderboard, newEntry]
        .sort((a, b) => b.score - a.score)
        .slice(0, 100); // Храним топ-100

      return { ...prev, leaderboard: newLeaderboard };
    });
  }, []);

  // Сброс прогресса
  const resetProgress = useCallback(() => {
    setState(defaultGameState);
  }, []);

  // Получение прогресса уровня
  const getLevelProgress = useCallback((categoryId: string): LevelProgress | null => {
    return state.levelProgress[categoryId] || null;
  }, [state.levelProgress]);

  // Проверка разблокировки уровня
  const isLevelUnlocked = useCallback((unlockRequirement: number): boolean => {
    return state.stats.totalStars >= unlockRequirement;
  }, [state.stats.totalStars]);

  // Мемоизированные значения
  const xpToNextLevel = useMemo(() => {
    return XP_PER_LEVEL - (state.stats.xp % XP_PER_LEVEL);
  }, [state.stats.xp]);

  const xpProgress = useMemo(() => {
    return (state.stats.xp % XP_PER_LEVEL) / XP_PER_LEVEL;
  }, [state.stats.xp]);

  return {
    state,
    navigate,
    goBack,
    replaceScreen,
    navigateToWord,
    navigateToLoreArticle,
    navigateToTextbookUnit,
    navigateToBookChapter,
    openFillwordChapter,
    selectCategory,
    setGameMode,
    setCampaignResumeSlug,
    setCampaignLandingView,
    setCampaignPreferredModuleId,
    selectLevelPack,
    selectEndlessLevel,
    startDailyGame,
    navigateToLevelEditor,
    navigateToDailyWordEditor,
    navigateToCampaignMapEditor,
    isPackUnlocked,
    getPackProgress,
    completeEndlessLevel,
    recordRoundPlayed,
    updateSettings,
    loadSettingsFromApi,
    completeLevel,
    addToLeaderboard,
    resetProgress,
    getLevelProgress,
    isLevelUnlocked,
    xpToNextLevel,
    xpProgress,
  };
};

export type GameStore = ReturnType<typeof useGameStore>;

