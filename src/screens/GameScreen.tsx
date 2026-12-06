import { extendGridPath, useGridDrag } from '../hooks/useGridDrag';
import { FillwordListening } from '../components/FillwordListening';
import { useEnglishWordAudio } from '../hooks/useEnglishWordAudio';
import { useBackButton } from '../hooks/useTelegram';
import { afterCompletedRound } from '../services/postGame';
import { clearClassicDraft, readClassicDraft, saveClassicDraft } from '../courses/classicDraft';
import { activeCourseId, courseTitle, courseGridRules, isAdditionalCourse } from '../courses/activeCourse';
// src/screens/GameScreen.tsx
import React, { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { 
  ArrowLeft, 
  Volume2,
  Trophy, 
  Clock, 
  Share2,
  Camera,
  RotateCcw,
  Zap,
  ChevronRight,
  Sparkles,
  Lock,
  Info,
  Eye,
  Settings2,
  Globe,
  Flag
} from 'lucide-react';
import { TextbookFlashcards } from '../components/TextbookFlashcards';
import { StarsDisplay } from '../components/ui';
import { cn } from '../utils/cn';
import { ReportIssueModal } from '../components/ReportIssueModal';
import { PostGameRating } from '../components/PostGameRating';
import type { GameStore } from '../store/gameStore';
import { LEVEL_PACKS } from '../store/gameStore';
import { generateServerLevel, generateCampaignLevel, findWordByPath, isPalindromeWord, type PlacedWord } from '../gameEngine';
import type { CellStatus, WordData } from '../types';
import { hintOf, toggleGameLang, useGameLang } from '../services/gameLang';
import { useTheme } from '../theme/ThemeContext';
import { getGameStyles, type GameThemeStyles } from '../theme/gameStyles';
import { api, type ApiError, type CampaignLevelResponse, type CampaignLevelResultResponse, type LevelModeLevelResponse, type LevelModeSubmitResponse, type LevelModeLevelLeaderboardResponse, type DailyWordTodayResponse, type DailyWordSubmitResponse, type DailyWordLeaderboardResponse, clearStoredTokens, AUTH_REQUIRED_EVENT } from '../services/api';
import { trackAnalyticsEventNonBlocking } from '../utils/analytics';
import { useAuth } from '../store/authStore';
import { canShareStory, shareWinStory } from '../services/telegramStory';
import { resolveLevelDifficulty, setLevelDifficultyThresholds } from '../config/levelDifficulty';
import { playSfx } from '../utils/sfx';
import { OFFLINE } from '../config/offline';
import { syncCampaignProgress } from '../services/offlineSync';

interface GameScreenProps {
  store: GameStore;
}

interface RoundSummary {
  found: Set<string>;
  reason: 'completed' | 'timeout';
  time: number;
  score: number;
}

// Информация о найденной клетке (для красивого отображения слов)
type FoundCellInfo = {
  wordIndex: number;
  neighbors: {
    top: boolean;
    bottom: boolean;
    left: boolean;
    right: boolean;
  };
};

// Палитра цветов для слов (адаптивная к теме)
const getWordColors = (isDark: boolean) => isDark ? [
  { bg: '#ef4444', text: '#080b09' }, // red
  { bg: '#f97316', text: '#080b09' }, // orange
  { bg: '#eab308', text: '#080b09' }, // yellow
  { bg: '#22c55e', text: '#080b09' }, // green
  { bg: '#14b8a6', text: '#080b09' }, // teal
  { bg: '#0ea5e9', text: '#080b09' }, // sky
  { bg: '#3b82f6', text: '#080b09' }, // blue
  { bg: '#8b5cf6', text: '#080b09' }, // violet
  { bg: '#d946ef', text: '#080b09' }, // fuchsia
  { bg: '#ec4899', text: '#080b09' }, // pink
  { bg: '#06b6d4', text: '#080b09' }, // cyan
  { bg: '#84cc16', text: '#080b09' }, // lime
] : [
  { bg: '#dc2626', text: '#fff' }, // red
  { bg: '#ea580c', text: '#080b09' }, // orange
  { bg: '#ca8a04', text: '#080b09' }, // yellow (darker for light theme)
  { bg: '#16a34a', text: '#080b09' }, // green
  { bg: '#0d9488', text: '#080b09' }, // teal
  { bg: '#0284c7', text: '#080b09' }, // sky
  { bg: '#2563eb', text: '#fff' }, // blue
  { bg: '#7c3aed', text: '#fff' }, // violet
  { bg: '#c026d3', text: '#fff' }, // fuchsia
  { bg: '#db2777', text: '#fff' }, // pink
  { bg: '#0891b2', text: '#080b09' }, // cyan
  { bg: '#65a30d', text: '#080b09' }, // lime
];

// Компонент слова с эффектом раскрытия
const FlippableWordChip = React.memo(({ 
  word, 
  isFound, 
  color, 
  styles,
  isDark,
  onHint,
  onListen,
  lang,
}: { 
  word: { bur: string; ru: string; translations?: Record<string, string> };
  isFound: boolean;
  color: { bg: string; text: string };
  styles: GameThemeStyles;
  isDark: boolean;
  onHint?: () => void;
  onListen?: (word: string) => void;
  lang: string;
}) => {
  void lang; // используется только для инвалидации React.memo при смене языка
  const [isRevealed, setIsRevealed] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleClick = () => {
    if (isFound) return;

    if (isRevealed) {
      // Если уже раскрыто - скрываем
      setIsRevealed(false);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      return;
    }

    setIsRevealed(true);
    onHint?.();

    // Автоматически скрываем через 2 секунды
    timeoutRef.current = setTimeout(() => {
      setIsRevealed(false);
    }, 2000);
  };

  // Очистка таймера при размонтировании или когда слово найдено
  useEffect(() => {
    if (isFound && timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [isFound]);

  // Найденное слово - компактный вид
  if (isFound) {
    const Chip = onListen ? 'button' : 'div';
    return (
      <Chip
        type={onListen ? 'button' : undefined}
        onClick={onListen ? () => onListen(word.bur) : undefined}
        aria-label={onListen ? 'Послушать ' + word.bur.toLowerCase() + ' — ' + word.ru : undefined}
        className={cn("px-3 py-1.5 rounded-xl text-sm font-medium flex items-center gap-1.5 transition-all duration-300", onListen && "min-h-11")}
        style={{ backgroundColor: color.bg, color: color.text }}
      >
        <span className="line-through">{hintOf(word)}</span>
        <span className="text-xs">({word.bur})</span>
        {onListen && <Volume2 size={16} aria-hidden="true" />}
      </Chip>
    );
  }

  return (
    <motion.button
      onClick={handleClick}
      aria-label={isRevealed ? `${word.bur} — ${hintOf(word)}` : `Подсказка: ${hintOf(word)}`}
      animate={isRevealed ? { scale: [1, 1.05, 1] } : {}}
      transition={{ duration: 0.2 }}
      className={cn(
        "max-w-full min-h-11 px-3 py-2 rounded-xl text-sm font-medium flex items-center gap-2 transition-all duration-300",
        !isRevealed && styles.wordChip.idle.background,
        !isRevealed && styles.wordChip.idle.text,
        !isRevealed && "hover:shadow-md hover:ring-2 hover:ring-amber-400/30 hover:-translate-y-0.5",
        isRevealed && "bg-gradient-to-r shadow-lg",
        isRevealed && (isDark 
          ? "from-amber-500 to-orange-500 text-stone-950 shadow-black/5"
          : "from-amber-400 to-orange-400 text-stone-950 shadow-orange-400/30"),
        "active:scale-95"
      )}
    >
      {isRevealed ? (
        <span className="break-words min-w-0 font-bold">{word.bur}</span>
      ) : (
        <>
          <span className="break-words min-w-0">{hintOf(word)}</span>
          <Eye 
            size={14} 
            className="shrink-0 opacity-70"
          />
        </>
      )}
    </motion.button>
  );
});

// Компонент клетки - оптимизированный с CSS анимациями
const LetterCell = React.memo(({ 
  char, 
  status, 
  r, c, 
  wordColor,
  isHint,
  neighbors,
  styles,
  tapMode,
  index,
  isLastLetter
}: { 
  char: string; 
  status: CellStatus; 
  r: number; 
  c: number;
  wordColor?: { bg: string; text: string };
  isHint?: boolean;
  neighbors?: { top: boolean; bottom: boolean; left: boolean; right: boolean };
  styles: GameThemeStyles;
  tapMode: boolean;
  index: number;
  isLastLetter: boolean;
}) => {
  const isFound = status === 'found';
  const isSelected = status === 'selected';
  const isIdle = status === 'idle';

  // Вычисляем border-radius для найденных клеток (скругляем только внешние углы)
  const getBorderRadius = () => {
    if (!isFound || !neighbors) return undefined;
    const radius = '12px';
    const noRadius = '2px';

    // top-left, top-right, bottom-right, bottom-left
    const tl = (!neighbors.top && !neighbors.left) ? radius : noRadius;
    const tr = (!neighbors.top && !neighbors.right) ? radius : noRadius;
    const br = (!neighbors.bottom && !neighbors.right) ? radius : noRadius;
    const bl = (!neighbors.bottom && !neighbors.left) ? radius : noRadius;

    return `${tl} ${tr} ${br} ${bl}`;
  };

  // Вычисляем границы (только по внешнему краю слова)
  const getBorder = () => {
    if (!isFound || !neighbors) return undefined;
    const borderColor = styles.cell.found.borderColor;
    const borderWidth = '2px';

    return {
      borderTop: neighbors.top ? 'none' : `${borderWidth} solid ${borderColor}`,
      borderBottom: neighbors.bottom ? 'none' : `${borderWidth} solid ${borderColor}`,
      borderLeft: neighbors.left ? 'none' : `${borderWidth} solid ${borderColor}`,
      borderRight: neighbors.right ? 'none' : `${borderWidth} solid ${borderColor}`,
    };
  };

  return (
    <button
      type="button" disabled={isFound}
      tabIndex={tapMode ? 0 : -1}
      aria-label={`${char}, строка ${r + 1}, столбец ${c + 1}`}
      aria-pressed={isSelected}
      aria-current={isLastLetter ? 'step' : undefined}
      className={cn(
        "select-none aspect-square flex items-center justify-center",
        "text-xl sm:text-2xl font-bold cursor-pointer relative",
        "transition-transform duration-100 ease-out motion-reduce:transition-none",
        tapMode ? "touch-manipulation" : "touch-none",
        isSelected && `${styles.cell.selected.background} ${styles.cell.selected.text} rounded-xl`,
        isLastLetter && `${styles.cell.selected.ring} ${styles.cell.selected.shadow} motion-safe:scale-[1.03] z-10`,
        isIdle && `${styles.cell.idle.background} ${styles.cell.idle.text} ${styles.cell.idle.shadow} ${styles.cell.idle.backgroundHover} motion-safe:active:scale-95 rounded-xl`,
        isHint && isIdle && `ring-2 ${styles.cell.hint.ring} ring-offset-1 ${styles.cell.hint.ringOffset}`,
        isFound && "shadow-md"
      )}
      style={{
        gridRow: r + 1,
        gridColumn: c + 1,
        ...(isFound && wordColor 
          ? { backgroundColor: wordColor.bg, color: wordColor.text }
          : undefined),
        ...(isFound && { borderRadius: getBorderRadius() }),
        ...(isFound && getBorder()),
      }}
      data-r={r} 
      data-c={c}
      onDragStart={(e) => e.preventDefault()} 
      onContextMenu={(e) => e.preventDefault()}
      data-grid-cell={index}
    >
      {char}
      {isHint && isIdle && (
        <span className={cn("absolute -top-1 -left-1 w-3 h-3 rounded-full shadow-sm motion-safe:animate-[pulse_2s_ease-in-out_infinite]", styles.cell.hint.dot)} />
      )}
    </button>
  );
}, (prevProps, nextProps) => {
  return prevProps.index === nextProps.index &&
         prevProps.isLastLetter === nextProps.isLastLetter &&
         prevProps.tapMode === nextProps.tapMode &&
         prevProps.char === nextProps.char &&
         prevProps.status === nextProps.status &&
         prevProps.r === nextProps.r &&
         prevProps.c === nextProps.c &&
         prevProps.wordColor?.bg === nextProps.wordColor?.bg &&
         prevProps.isHint === nextProps.isHint &&
         prevProps.neighbors?.top === nextProps.neighbors?.top &&
         prevProps.neighbors?.bottom === nextProps.neighbors?.bottom &&
         prevProps.neighbors?.left === nextProps.neighbors?.left &&
         prevProps.neighbors?.right === nextProps.neighbors?.right &&
         prevProps.styles === nextProps.styles;
});


export const GameScreen: React.FC<GameScreenProps> = ({ store }) => {
  const [round, setRound] = useState(0);
  const replay = () => {
    const { gameMode, selectedCategory } = store.state;
    if (gameMode === 'campaign' && selectedCategory && isAdditionalCourse()) {
      clearClassicDraft(selectedCategory);
    }
    setRound(previous => previous + 1);
  };

  return <GameRound key={round} store={store} onReplay={replay} />;
};

const GameRound = ({ store, onReplay }: GameScreenProps & { onReplay: () => void }) => {
  const { state, navigate, goBack, replaceScreen, completeEndlessLevel, recordRoundPlayed, addToLeaderboard, selectEndlessLevel, navigateToLevelEditor, updateSettings } = store;
  const { state: authState, refreshUser } = useAuth();
  const isAdmin = !isAdditionalCourse() && authState.user?.role === 'admin';

  // Определяем режим игры
  const isEndlessMode = state.gameMode === 'endless';
  const isDailyMode = state.gameMode === 'daily';
  const endlessLevel = state.selectedEndlessLevel || 1;
  const campaignSlug = (!isEndlessMode && !isDailyMode) ? (state.selectedCategory || null) : null;
  const [reportOpen, setReportOpen] = useState(false);
  const isCampaignMode = !isEndlessMode && !isDailyMode;
  const isTimerEnabled = state.settings.timerEnabled !== false;
  const isFirstCampaignLesson = campaignSlug === 'greetings';
  const shouldAskTimerOnFirstLesson =
    isCampaignMode &&
    isFirstCampaignLesson &&
    state.settings.hasSeenTimerOnboarding !== true;

  // Campaign level data (server)
  const [campaignLevel, setCampaignLevel] = useState<CampaignLevelResponse | null>(null);
  const [campaignLoadAttempt, setCampaignLoadAttempt] = useState(0);
  const [campaignLevelLoading, setCampaignLevelLoading] = useState(false);
  const [campaignLevelError, setCampaignLevelError] = useState<string | null>(null);

  const [campaignSessionId, setCampaignSessionId] = useState<string | null>(null);
  const [campaignResult, setCampaignResult] = useState<CampaignLevelResultResponse | null>(null);
  const [isCampaignStarting, setIsCampaignStarting] = useState(false);
  const [isCampaignSubmitting, setIsCampaignSubmitting] = useState(false);

  // Level Mode (уровневый режим — server-driven)
  const [levelModeData, setLevelModeData] = useState<LevelModeLevelResponse | null>(null);
  const [levelModeLoading, setLevelModeLoading] = useState(false);
  const [levelModeError, setLevelModeError] = useState<string | null>(null);
  const [levelModeSessionId, setLevelModeSessionId] = useState<string | null>(null);
  const [levelModeResult, setLevelModeResult] = useState<LevelModeSubmitResponse | null>(null);
  const [isLevelModeSubmitting, setIsLevelModeSubmitting] = useState(false);
  const [levelModeResultTab, setLevelModeResultTab] = useState<'summary' | 'leaderboard'>('summary');
  const [levelModeLeaderboard, setLevelModeLeaderboard] = useState<LevelModeLevelLeaderboardResponse | null>(null);
  const [levelModeLeaderboardLoading, setLevelModeLeaderboardLoading] = useState(false);
  const [levelModeLeaderboardError, setLevelModeLeaderboardError] = useState<string | null>(null);

  // Daily Mode (филлворд дня — server-driven)
  const [dailyData, setDailyData] = useState<DailyWordTodayResponse | null>(null);
  const [dailyLoading, setDailyLoading] = useState(false);
  const [dailyError, setDailyError] = useState<string | null>(null);
  const [dailySessionId, setDailySessionId] = useState<string | null>(null);
  const [dailyResult, setDailyResult] = useState<DailyWordSubmitResponse | null>(null);
  const [isDailySubmitting, setIsDailySubmitting] = useState(false);
  const [dailyResultTab, setDailyResultTab] = useState<'summary' | 'leaderboard'>('summary');
  const [dailyLeaderboard, setDailyLeaderboard] = useState<DailyWordLeaderboardResponse | null>(null);
  const [dailyLeaderboardLoading, setDailyLeaderboardLoading] = useState(false);
  const [dailyLeaderboardError, setDailyLeaderboardError] = useState<string | null>(null);

  const submitInFlightRef = useRef(false);

  const errorToMessage = (e: unknown): string => {
    if (!e) return 'Ошибка запроса';
    const apiError = e as Partial<ApiError>;

    if (apiError.statusCode === 401) {
      return 'Обновляем сессию… попробуйте ещё раз через пару секунд.';
    }

    if (typeof apiError.message === 'string' && apiError.message.length > 0) {
      if (apiError.message.toLowerCase() === 'unauthorized') {
        return 'Обновляем сессию… попробуйте ещё раз через пару секунд.';
      }
      return apiError.message;
    }

    if (e instanceof Error && e.message) {
      if (e.message.toLowerCase() === 'unauthorized') {
        return 'Обновляем сессию… попробуйте ещё раз через пару секунд.';
      }
      return e.message;
    }

    return 'Ошибка запроса';
  };

  const trackActivityNonBlocking = useCallback((type: string) => {
    void api.trackActivity(type)
      .then(() => {
        void refreshUser();
      })
      .catch(() => {
        // non-blocking
      });
  }, [refreshUser]);

  useEffect(() => {
    let isMounted = true;

    void api.getLevelDifficultyThresholds()
      .then((thresholds) => {
        if (!isMounted) return;
        setLevelDifficultyThresholds(thresholds);
      })
      .catch(() => {
        // keep defaults
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const trackGameEvent = useCallback((activityType: string, analyticsEventName: Parameters<typeof trackAnalyticsEventNonBlocking>[0]) => {
    trackActivityNonBlocking(activityType);
    trackAnalyticsEventNonBlocking(analyticsEventName, {
      ctx: {
        source: 'menu',
      },
    });
  }, [trackActivityNonBlocking]);

  const loadDailyLeaderboard = useCallback(async () => {
    try {
      setDailyLeaderboardLoading(true);
      setDailyLeaderboardError(null);
      const leaderboard = await api.getDailyWordTodayLeaderboard(50);
      setDailyLeaderboard(leaderboard);
    } catch (e) {
      const apiError = e as Partial<ApiError>;
      if (typeof apiError.message === 'string' && apiError.message.length > 0) {
        setDailyLeaderboardError(apiError.message);
      } else if (e instanceof Error && e.message) {
        setDailyLeaderboardError(e.message);
      } else {
        setDailyLeaderboardError('Не удалось загрузить рейтинг дня');
      }
    } finally {
      setDailyLeaderboardLoading(false);
    }
  }, []);

  const loadLevelModeLeaderboard = useCallback(async () => {
    if (!isEndlessMode) return;

    try {
      setLevelModeLeaderboardLoading(true);
      setLevelModeLeaderboardError(null);
      const leaderboard = await api.getLevelModeLevelLeaderboard(endlessLevel, 50);
      setLevelModeLeaderboard(leaderboard);
    } catch (e) {
      const apiError = e as Partial<ApiError>;
      if (typeof apiError.message === 'string' && apiError.message.length > 0) {
        setLevelModeLeaderboardError(apiError.message);
      } else if (e instanceof Error && e.message) {
        setLevelModeLeaderboardError(e.message);
      } else {
        setLevelModeLeaderboardError('Не удалось загрузить рейтинг уровня');
      }
    } finally {
      setLevelModeLeaderboardLoading(false);
    }
  }, [isEndlessMode, endlessLevel]);

  // load campaign level when slug changes
  useEffect(() => {
    let isMounted = true;
    if (!isCampaignMode) return;
    if (!campaignSlug) {
      setCampaignLevel(null);
      setCampaignLevelError('Уровень не выбран');
      return;
    }

    setCampaignLevelLoading(true);
    setCampaignLevelError(null);
    setCampaignLevel(null);
    setCampaignSessionId(null);
    setCampaignResult(null);
    submitInFlightRef.current = false;

    (async () => {
      try {
        const data = await api.getCampaignLevel(campaignSlug);
        if (!isMounted) return;
        setCampaignLevel(data);
      } catch (e) {
        if (!isMounted) return;
        setCampaignLevelError(errorToMessage(e));
      } finally {
        if (isMounted) setCampaignLevelLoading(false);
      }
    })();

    return () => { isMounted = false; };
  }, [isCampaignMode, campaignSlug, campaignLoadAttempt]);

  // Получаем текущий пакет для бесконечного режима
  const currentPack = isEndlessMode 
    ? LEVEL_PACKS.find(p => endlessLevel >= p.levelStart && endlessLevel <= p.levelEnd) || LEVEL_PACKS[0]
    : null;

  // Получаем тему
  const { themeId, isDark } = useTheme();
  const styles = useMemo(() => getGameStyles(themeId), [themeId]);
  const wordColors = useMemo(() => getWordColors(isDark), [isDark]);

  const [gridLetters, setGridLetters] = useState<string[][]>([]);
  const [gridSize, setGridSize] = useState(5);
  const [placedWords, setPlacedWords] = useState<PlacedWord[]>([]);
  const gameLang = useGameLang();
  const englishCampaign = isCampaignMode && activeCourseId() === 'en-ru';
  const wordAudio = useEnglishWordAudio();

  // подсказка по бурятскому слову для итогового экрана (submit-ответ не несёт переводов)
  const hintByBur = (bur: string, fallbackRu: string): string => {
    const placed = placedWords.find(p => p.word.bur === bur.toUpperCase());
    return placed ? hintOf(placed.word) : fallbackRu;
  };
  const [foundWordIds, setFoundWordIds] = useState<Set<string>>(new Set());
  const [tapPath, setTapPath] = useState<number[]>([]);
  const [tapMode, setTapMode] = useState(() => {
    try { return localStorage.getItem('fillword.inputMode') === 'tap'; } catch { return false; }
  });
  const switchInputMode = (tap: boolean) => {
    if (tap === tapMode) return;
    setTapMode(tap);
    cancelDrag();
    setTapPath([]);
    try { localStorage.setItem('fillword.inputMode', tap ? 'tap' : 'drag'); } catch { /* session only */ }
  };
  const [foundCellsRegistry, setFoundCellsRegistry] = useState<Map<string, FoundCellInfo>>(new Map());
  const [manualHintCells, setManualHintCells] = useState<Set<string>>(new Set());
  const manualHintTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [pendingRound, setPendingRound] = useState<RoundSummary | null>(null);
  const [saveError, setSaveError] = useState<{ retryable: boolean } | null>(null);
  const [reviewWords, setReviewWords] = useState(false);
  const reviewDeck = useMemo(() => {
    const missed = placedWords.filter(p => !foundWordIds.has(p.word.bur));
    const found = placedWords.filter(p => foundWordIds.has(p.word.bur));
    return [...missed, ...found].map(({ word }) => ({ bur: word.bur, ru: word.ru, en: word.translations?.en }));
  }, [placedWords, foundWordIds]);
  const resultRef = useRef<HTMLDivElement>(null);
  const [showWinModal, setShowWinModal] = useState(false);
  const [showTimerOnboardingModal, setShowTimerOnboardingModal] = useState(false);
  const [time, setTime] = useState(0);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastFoundTimeRef = useRef<number>(0);
  const lastWoodTapAtRef = useRef<number>(0);
  const lastFailedAttemptRef = useRef<string | null>(null); // Для отслеживания повторных неудачных попыток
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const drag = useGridDrag(gridSize, {
    blocked: cell => foundCellsRegistry.has(`${Math.floor(cell / gridSize)}-${cell % gridSize}`),
    onAdvance: () => {
      const now = Date.now();
      if (now - lastWoodTapAtRef.current > 35) {
        playSfx('wood', state.settings.soundEnabled);
        lastWoodTapAtRef.current = now;
      }
    },
  });
  const cancelDrag = drag.cancel;
  const selectedPath = tapMode ? tapPath : drag.path;

  // Инициализация уровневого режима (server-driven)
  const initLevelModeGame = useCallback(async () => {
    if (timerRef.current) clearInterval(timerRef.current);

    setLevelModeLoading(true);
    setLevelModeError(null);
    setLevelModeData(null);
    setLevelModeSessionId(null);
    setLevelModeResult(null);
    setIsLevelModeSubmitting(false);
    setLevelModeResultTab('summary');
    setLevelModeLeaderboard(null);
    setLevelModeLeaderboardError(null);
    submitInFlightRef.current = false;

    setFoundWordIds(new Set());
    setFoundCellsRegistry(new Map());
    setShowWinModal(false);
    setPendingRound(null);
    setSaveError(null);
    cancelDrag();
    setTapPath([]);
    setTime(0);
    setScore(0);
    setCombo(0);
    setMistakes(0);
    lastFoundTimeRef.current = Date.now();
    lastFailedAttemptRef.current = null;

    try {
      const data = await api.getLevelModeLevel(endlessLevel);
      setLevelModeData(data);
      setLevelModeSessionId(data.sessionId);
      trackGameEvent('level_started', 'level_started');

      // Маппим слова: API отдаёт поле "rus", а наш WordData использует "ru"
      const words: WordData[] = (data.words ?? [])
        .map(w => ({
          bur: String(w.bur ?? '').trim().toUpperCase(),
          ru: String(w.rus ?? '').trim(),
          translations: w.translations,
        }))
        .filter(w => w.bur.length >= 2);

      // Используем быстрый серверный генератор (без тяжёлого межсловного бэктрекинга)
      const result = data.gridSize
        ? generateServerLevel(data.gridSize, words, courseGridRules())
        : generateCampaignLevel(words);

      setGridLetters(result.grid);
      setGridSize(result.size);
      setPlacedWords(result.placedWords);
    } catch (e) {
      setLevelModeError(errorToMessage(e));
    } finally {
      setLevelModeLoading(false);
    }
  }, [cancelDrag, endlessLevel, trackGameEvent]);

  const initCampaignGame = useCallback(async (forceStart = false) => {
    if (!campaignSlug || !campaignLevel) return;

    if (!forceStart && shouldAskTimerOnFirstLesson) {
      setShowTimerOnboardingModal(true);
      return;
    }

    if (timerRef.current) clearInterval(timerRef.current);

    setIsCampaignStarting(true);
    setCampaignSessionId(null);
    setCampaignResult(null);
    submitInFlightRef.current = false;

    setFoundWordIds(new Set());
    setFoundCellsRegistry(new Map());
    setShowWinModal(false);
    setPendingRound(null);
    setSaveError(null);
    cancelDrag();
    setTapPath([]);
    setTime(0);
    setScore(0);
    setCombo(0);
    setMistakes(0);
    lastFoundTimeRef.current = Date.now();
    lastFailedAttemptRef.current = null;

    try {
      const start = await api.startCampaignLevel(campaignSlug);
      setCampaignSessionId(start.sessionId);
      trackGameEvent('campaign_level_started', 'campaign_level_started');

      // Нормализуем слова на клиенте (на всякий случай)
      const words: WordData[] = (campaignLevel.words ?? [])
        .map(w => ({
          bur: String(w.bur ?? '').trim().toUpperCase(),
          ru: String(w.ru ?? '').trim(),
          translations: w.translations,
        }))
        .filter(w => w.bur.length >= 2);

      // Если backend прислал статичную карту варианта — используем её напрямую.
      if (
        Array.isArray(campaignLevel.grid) &&
        campaignLevel.grid.length > 0 &&
        Array.isArray(campaignLevel.wordPlacements) &&
        campaignLevel.wordPlacements.length > 0
      ) {
        try {
          const staticPlaced: PlacedWord[] = campaignLevel.wordPlacements.map(wp => ({
            word: {
              bur: String(wp.bur ?? '').trim().toUpperCase(),
              ru: String(wp.ru ?? '').trim(),
              translations: wp.translations,
            },
            path: Array.isArray(wp.path) ? wp.path : [],
          }));

          if (!staticPlaced.every(item => item.path.length > 0)) {
            throw new Error('Invalid campaign static map: empty path');
          }

          setGridLetters(campaignLevel.grid);
          setGridSize(
            typeof campaignLevel.gridSize === 'number' && campaignLevel.gridSize > 0
              ? campaignLevel.gridSize
              : campaignLevel.grid.length
          );
          setPlacedWords(staticPlaced);
          const saved = isAdditionalCourse() ? readClassicDraft(campaignSlug) : null;
          if (saved) {
            setFoundWordIds(new Set(saved.found));
            setTime(saved.time);
            const registry = new Map<string, FoundCellInfo>();
            staticPlaced.forEach((p, wordIndex) => {
              if (!saved.found.includes(p.word.bur)) return;
              const cells = new Set(p.path.map(c => `${c.r}-${c.c}`));
              p.path.forEach(c => registry.set(`${c.r}-${c.c}`, { wordIndex, neighbors: {
                top: cells.has(`${c.r - 1}-${c.c}`), bottom: cells.has(`${c.r + 1}-${c.c}`),
                left: cells.has(`${c.r}-${c.c - 1}`), right: cells.has(`${c.r}-${c.c + 1}`),
              } }));
            });
            setFoundCellsRegistry(registry);
          }
        } catch (error) {
          console.warn('Failed to use campaign static map, fallback to local generation', error);
          const result = generateCampaignLevel(words);
          setGridLetters(result.grid);
          setGridSize(result.size);
          setPlacedWords(result.placedWords);
        }
      } else {
        // Фоллбэк: локальная генерация карты
        const result = generateCampaignLevel(words);
        setGridLetters(result.grid);
        setGridSize(result.size);
        setPlacedWords(result.placedWords);
      }
    } catch (e) {
      setToastMessage(errorToMessage(e));
      setCampaignSessionId(null);
    } finally {
      setIsCampaignStarting(false);
    }
  }, [cancelDrag, campaignSlug, campaignLevel, shouldAskTimerOnFirstLesson, trackGameEvent]);

  // Инициализация филлворда дня (server-driven)
  const initDailyGame = useCallback(async () => {
    if (timerRef.current) clearInterval(timerRef.current);

    setDailyLoading(true);
    setDailyError(null);
    setDailyData(null);
    setDailySessionId(null);
    setDailyResult(null);
    setDailyResultTab('summary');
    setDailyLeaderboard(null);
    setDailyLeaderboardError(null);
    setIsDailySubmitting(false);
    submitInFlightRef.current = false;

    setFoundWordIds(new Set());
    setFoundCellsRegistry(new Map());
    setShowWinModal(false);
    setPendingRound(null);
    setSaveError(null);
    cancelDrag();
    setTapPath([]);
    setTime(0);
    setScore(0);
    setCombo(0);
    setMistakes(0);
    lastFoundTimeRef.current = Date.now();
    lastFailedAttemptRef.current = null;

    try {
      const data = await api.getDailyWordToday();
      setDailyData(data);
      setDailySessionId(data.sessionId);
      trackGameEvent('daily_started', 'daily_started');

      // Маппим слова: API отдаёт поле "rus", наш WordData — "ru"
      const words: WordData[] = (data.words ?? [])
        .map(w => ({
          bur: String(w.bur ?? '').trim().toUpperCase(),
          ru: String(w.rus ?? '').trim(),
          translations: w.translations,
        }))
        .filter(w => w.bur.length >= 2);

      // Если сервер прислал статичную сетку — используем напрямую (без генерации)
      if (data.grid && data.wordPlacements && data.grid.length > 0) {
        const staticPlaced: PlacedWord[] = data.wordPlacements.map(wp => ({
          word: { bur: wp.bur.toUpperCase(), ru: wp.rus, translations: wp.translations },
          path: wp.path,
        }));
        setGridLetters(data.grid);
        setGridSize(data.gridSize);
        setPlacedWords(staticPlaced);
      } else {
        // Фоллбэк: генерируем сетку на клиенте
        const result = data.gridSize
          ? generateServerLevel(data.gridSize, words, courseGridRules())
          : generateCampaignLevel(words);
        setGridLetters(result.grid);
        setGridSize(result.size);
        setPlacedWords(result.placedWords);
      }
    } catch (e) {
      setDailyError(errorToMessage(e));
    } finally {
      setDailyLoading(false);
    }
  }, [cancelDrag, trackGameEvent]);

  useEffect(() => {
    if (isEndlessMode) void initLevelModeGame();
  }, [isEndlessMode, initLevelModeGame]);

  useEffect(() => {
    if (isDailyMode) void initDailyGame();
  }, [isDailyMode, initDailyGame]);

  useEffect(() => {
    if (isCampaignMode && campaignLevel && campaignSlug) void initCampaignGame();
  }, [isCampaignMode, campaignLevel, campaignSlug, initCampaignGame]);

  useEffect(() => {
    if (!shouldAskTimerOnFirstLesson) {
      setShowTimerOnboardingModal(false);
    }
  }, [shouldAskTimerOnFirstLesson]);

  // Очистка таймера toast при размонтировании
  useEffect(() => {
    return () => {
      if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
    };
  }, []);

  // Показать toast-уведомление
  const showToast = useCallback((message: string) => {
    if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
    setToastMessage(message);
    toastTimeoutRef.current = setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  }, []);

  const applyTimerOnboardingChoice = useCallback((timerEnabled: boolean) => {
    updateSettings({
      timerEnabled,
      hasSeenTimerOnboarding: true,
    });
    setShowTimerOnboardingModal(false);
    showToast(
      timerEnabled
        ? 'Включён режим с таймером. Это можно изменить в Настройках.'
        : 'Включён спокойный режим без таймера. Это можно изменить в Настройках.'
    );
    void initCampaignGame(true);
  }, [updateSettings, showToast, initCampaignGame]);

  // Таймер
  useEffect(() => {
    const canRunTimer = !pendingRound && !showWinModal && !showTimerOnboardingModal && (
      (isEndlessMode && !!levelModeSessionId && !levelModeLoading && !isLevelModeSubmitting) ||
      (isDailyMode && !!dailySessionId && !dailyLoading && !isDailySubmitting) ||
      (isCampaignMode && !!campaignSessionId && !isCampaignStarting && !isCampaignSubmitting)
    );

    if (canRunTimer) {
      timerRef.current = setInterval(() => {
        setTime(t => t + 1);
      }, 1000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [pendingRound, showWinModal, showTimerOnboardingModal, isEndlessMode, isDailyMode, levelModeSessionId, levelModeLoading, isLevelModeSubmitting, dailySessionId, dailyLoading, isDailySubmitting, isCampaignMode, campaignSessionId, isCampaignStarting, isCampaignSubmitting]);

  // Лидерборд дня на экране результата
  useEffect(() => {
    if (!showWinModal || !isDailyMode) return;

    setDailyResultTab('summary');
    void loadDailyLeaderboard();
  }, [showWinModal, isDailyMode, loadDailyLeaderboard]);

  // Лидерборд уровня в уровневом режиме
  useEffect(() => {
    if (!showWinModal || !isEndlessMode) return;

    setLevelModeResultTab('summary');
    void loadLevelModeLeaderboard();
  }, [showWinModal, isEndlessMode, loadLevelModeLeaderboard]);

  // Форматирование времени
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const finishGame = useCallback(async (round: RoundSummary, retry = false) => {
    if (submitInFlightRef.current) return;
    const { found: finalFoundWords, reason, time, score } = round;
    setPendingRound(round);
    cancelDrag();
    setTapPath([]);
    setSaveError(null);
    const handleSaveFailure = (error: unknown) => {
      const status = (error as Partial<ApiError> | null)?.statusCode ?? 0;
      submitInFlightRef.current = false;
      setSaveError({ retryable: status === 0 || status === 408 || status === 429 || status >= 500 });
    };
    if (timerRef.current) clearInterval(timerRef.current);

    // Конфетти — только при полной победе
    if (!retry && reason === 'completed') {
      playSfx('win', state.settings.soundEnabled);
      const confettiColors = isDark 
        ? ['#FACC15', '#F97316', '#10B981', '#0EA5E9']
        : ['#F59E0B', '#EA580C', '#059669', '#0284C7'];

      confetti({ 
        particleCount: 150,
        disableForReducedMotion: true,
        spread: 70, 
        origin: { y: 0.6 }, 
        colors: confettiColors
      });
    } else if (!retry) {
      playSfx('timeout', state.settings.soundEnabled);
    }

    const foundWordsArray = placedWords
      .filter(pw => finalFoundWords.has(pw.word.bur))
      .map(pw => pw.word.bur.toUpperCase());

    if (isDailyMode) {
      // Отправляем результат на сервер (Daily Word API)
      if (!dailySessionId) {
        setSaveError({ retryable: false });
        return;
      }
      if (submitInFlightRef.current) return;
      submitInFlightRef.current = true;
      setIsDailySubmitting(true);

      try {
        const result = await api.submitDailyWord({
          sessionId: dailySessionId,
          timeSeconds: Math.max(1, time),
          foundWords: foundWordsArray,
          mistakes: mistakes > 0 ? mistakes : undefined,
        });
        setDailyResult(result);
        afterCompletedRound(result.earnedStars ?? 0);
        trackGameEvent('daily_completed', 'daily_completed');

        // Локальная статистика (слова/XP/серия дней) — работает и без сети
        recordRoundPlayed(foundWordsArray, time, result.earnedStars ?? 0);

        setTimeout(() => setShowWinModal(true), 500);
      } catch (e) {
        handleSaveFailure(e);
      } finally {
        setIsDailySubmitting(false);
      }
      return;
    }

    if (isEndlessMode) {
      // Отправляем результат на сервер (Level Mode API)
      if (!levelModeSessionId) {
        setSaveError({ retryable: false });
        return;
      }
      if (submitInFlightRef.current) return;
      submitInFlightRef.current = true;
      setIsLevelModeSubmitting(true);

      try {
        const result = await api.submitLevelModeLevel(endlessLevel, {
          sessionId: levelModeSessionId,
          timeSeconds: Math.max(1, time),
          foundWords: foundWordsArray,
          mistakes: mistakes > 0 ? mistakes : undefined,
        });
        setLevelModeResult(result);
        afterCompletedRound(result.earnedStars ?? 0);
        trackGameEvent('level_completed', 'level_completed');

        // Обновляем локальный прогресс для UI-совместимости
        completeEndlessLevel(
          endlessLevel,
          foundWordsArray,
          time,
          placedWords.length
        );

        setTimeout(() => setShowWinModal(true), 500);
      } catch (e) {
        handleSaveFailure(e);
      } finally {
        setIsLevelModeSubmitting(false);
      }
      return;
    }

    // Campaign: submit result to server
    if (!campaignSlug) {
      setSaveError({ retryable: false });
      return;
    }

    if (submitInFlightRef.current) return;
    submitInFlightRef.current = true;
    setIsCampaignSubmitting(true);

    try {
      const result = await api.submitCampaignLevel(campaignSlug, {
        sessionId: campaignSessionId ?? undefined,
        timeSeconds: Math.max(1, time),
        foundWords: foundWordsArray,
        mistakes: mistakes > 0 ? mistakes : undefined,
      });
      setCampaignResult(result);
        afterCompletedRound(result.earnedStars ?? 0);
      trackGameEvent('campaign_level_completed', 'campaign_level_completed');

      // Локальная статистика (слова/XP/серия дней) — работает и без сети
      recordRoundPlayed(foundWordsArray, time, result.earnedStars ?? 0);

      // Офлайн-сборка: тихо выгружаем прогресс в аккаунт, если есть сеть и вход выполнен
      if (OFFLINE || isAdditionalCourse()) syncCampaignProgress().catch(() => {});

      // Локальный лидерборд оставим как "игровой счёт", но идентификатором будет slug
      addToLeaderboard({
        playerName: state.settings.playerName,
        score,
        categoryId: campaignSlug,
        time,
      });

      setTimeout(() => setShowWinModal(true), 500);
    } catch (e) {
      handleSaveFailure(e);
    } finally {
      setIsCampaignSubmitting(false);
    }
  }, [
    cancelDrag,
    isEndlessMode,
    endlessLevel,
    placedWords,
    isDark,
    completeEndlessLevel,
    recordRoundPlayed,
    campaignSlug,
    campaignSessionId,
    dailySessionId,
    isDailyMode,
    levelModeSessionId,
    mistakes,
    addToLeaderboard,
    state.settings.playerName,
    state.settings.soundEnabled,
    trackGameEvent,
  ]);

  // Таймаут уровня (кампания или level mode) — отправляем неполный результат
  useEffect(() => {
    if (!isTimerEnabled) return;
    if (showWinModal || pendingRound) return;
    if (submitInFlightRef.current) return;

    // Campaign timeout
    if (isCampaignMode) {
      const limit = campaignLevel?.timeLimitSeconds;
      if (!limit || limit <= 0) return;
      if (!campaignSessionId) return;
      if (time < limit) return;
      void finishGame({ found: foundWordIds, reason: 'timeout', time, score });
      return;
    }

    // Level Mode timeout
    if (isEndlessMode) {
      const limit = levelModeData?.timeLimitSeconds;
      if (!limit || limit <= 0) return;
      if (!levelModeSessionId) return;
      if (time < limit) return;
      void finishGame({ found: foundWordIds, reason: 'timeout', time, score });
    }

    // Daily Mode timeout
    if (isDailyMode) {
      const limit = dailyData?.timeLimitSeconds;
      if (!limit || limit <= 0) return;
      if (!dailySessionId) return;
      if (time < limit) return;
      void finishGame({ found: foundWordIds, reason: 'timeout', time, score });
    }
  }, [isTimerEnabled, isCampaignMode, isEndlessMode, isDailyMode, campaignLevel?.timeLimitSeconds, levelModeData?.timeLimitSeconds, dailyData?.timeLimitSeconds, time, score, pendingRound, showWinModal, campaignSessionId, levelModeSessionId, dailySessionId, finishGame, foundWordIds]);

  const checkSelection = (cells: number[]) => {
    if (!cells.length || pendingRound) return;
    const selectedPath = cells.map(cell => ({ r: Math.floor(cell / gridSize), c: cell % gridSize }));

    const matchedWord = findWordByPath(placedWords, selectedPath, courseGridRules()?.letters);
    const wordId = matchedWord ? matchedWord.word.bur : null;

    // Если путь не совпал точно, проверяем, не составил ли пользователь правильное слово другими буквами
    if (!matchedWord && selectedPath.length > 0) {
      // Получаем строку из выбранных букв
      const selectedLetters = selectedPath.map(p => gridLetters[p.r][p.c]).join('').toUpperCase();

      // Ищем слово с такими же буквами среди незнайденных слов
      const matchingWordByLetters = placedWords.find(pw => 
        !foundWordIds.has(pw.word.bur) && 
        pw.word.bur.toUpperCase() === selectedLetters
      );

      if (matchingWordByLetters) {
        // Пользователь правильно составил слово, но использовал не те клетки
        showToast(`Слово "${matchingWordByLetters.word.bur}" верное! Но найдите его в другом месте на поле 🔍`);
        lastFailedAttemptRef.current = null; // Сбрасываем, т.к. слово в целом правильное
      } else if (selectedLetters.length >= 2) {
        // Слово не найдено вообще — проверяем повторную попытку
        if (lastFailedAttemptRef.current === selectedLetters) {
          // Пользователь ввёл то же самое дважды — сообщаем, что такого слова нет
          showToast(`Слова "${selectedLetters.toLowerCase()}" нет в этом уровне ❌`);
          playSfx('error', state.settings.soundEnabled);
          setMistakes(m => m + 1);
          lastFailedAttemptRef.current = null; // Сбрасываем после уведомления
        } else {
          // Запоминаем неудачную попытку
          lastFailedAttemptRef.current = selectedLetters;
          showToast(`«${selectedLetters}» не подходит. Попробуй другую цепочку.`);
        }
      }
    }

    if (matchedWord && wordId && !foundWordIds.has(wordId)) {
      // Успешно нашли слово — сбрасываем счётчик неудачных попыток
      lastFailedAttemptRef.current = null;
      const now = Date.now();
      const timeSinceLast = now - lastFoundTimeRef.current;
      lastFoundTimeRef.current = now;

      const newCombo = timeSinceLast < 5000 ? combo + 1 : 1;
      setCombo(newCombo);

      const basePoints = matchedWord.word.bur.length * 10;
      const comboBonus = newCombo > 1 ? basePoints * (newCombo - 1) * 0.5 : 0;
      const wordScore = Math.round(basePoints + comboBonus);
      setScore(s => s + wordScore);

      const newFoundWordIds = new Set(foundWordIds);
      newFoundWordIds.add(wordId);
      setFoundWordIds(newFoundWordIds);

      // Сохраняем индекс слова и информацию о соседях для каждой клетки
      const wordIndex = placedWords.findIndex(pw => pw.word.bur === wordId);
      const pathSet = new Set(matchedWord.path.map(p => `${p.r}-${p.c}`));

      setFoundCellsRegistry(prev => {
        const newMap = new Map(prev);
        matchedWord.path.forEach(p => {
          // Определяем соседей в том же слове
          const neighbors = {
            top: pathSet.has(`${p.r - 1}-${p.c}`),
            bottom: pathSet.has(`${p.r + 1}-${p.c}`),
            left: pathSet.has(`${p.r}-${p.c - 1}`),
            right: pathSet.has(`${p.r}-${p.c + 1}`),
          };
          newMap.set(`${p.r}-${p.c}`, { wordIndex, neighbors });
        });
        return newMap;
      });

      if (state.settings.vibrationEnabled && navigator.vibrate) {
        navigator.vibrate(50);
      }
      playSfx('success', state.settings.soundEnabled);

      if (newFoundWordIds.size === placedWords.length) {
        void finishGame({ found: newFoundWordIds, reason: 'completed', time, score: score + wordScore });
      }
    }

    setTapPath([]);
  };

  useEffect(() => {
    if (!isAdditionalCourse() || !campaignSlug || !campaignSessionId || isCampaignStarting || isCampaignSubmitting ||
      !placedWords.length || foundWordIds.size === placedWords.length || showWinModal) return;
    saveClassicDraft(campaignSlug, { grid: gridLetters, size: gridSize, placedWords }, [...foundWordIds], time);
  }, [campaignSlug, campaignSessionId, isCampaignStarting, isCampaignSubmitting, placedWords, foundWordIds, showWinModal, gridLetters, gridSize, time]);

  const getCellStatus = (r: number, c: number): CellStatus => {
    if (selectedPath.includes(r * gridSize + c)) return 'selected';
    if (foundCellsRegistry.has(`${r}-${c}`)) return 'found';
    return 'idle';
  };

  const getCellWordColor = (r: number, c: number): { bg: string; text: string } | undefined => {
    const cellInfo = foundCellsRegistry.get(`${r}-${c}`);
    if (cellInfo !== undefined) {
      return wordColors[cellInfo.wordIndex % wordColors.length];
    }
    return undefined;
  };

  const getCellNeighbors = (r: number, c: number) => {
    const cellInfo = foundCellsRegistry.get(`${r}-${c}`);
    return cellInfo?.neighbors;
  };

  // Вычисляем клетки-подсказки (первые буквы незнайденных слов)
  const hintCells = useMemo(() => {
    if (!state.settings.showHints) return new Set<string>();

    const hints = new Set<string>();
    placedWords.forEach(pw => {
      if (!foundWordIds.has(pw.word.bur) && pw.path.length > 0) {
        const firstCell = pw.path[0];
        hints.add(`${firstCell.r}-${firstCell.c}`);

        // Для палиндромов подсказка должна быть "двусторонней":
        // игрок может начинать с любого конца, поэтому добавляем и последний символ.
        if (pw.path.length > 1 && isPalindromeWord(pw.word.bur, courseGridRules()?.letters)) {
          const lastCell = pw.path[pw.path.length - 1];
          hints.add(`${lastCell.r}-${lastCell.c}`);
        }
      }
    });
    return hints;
  }, [state.settings.showHints, placedWords, foundWordIds]);

  const showWordStartHint = useCallback((pw: PlacedWord) => {
    if (!pw.path || pw.path.length === 0) return;
    if (manualHintTimeoutRef.current) clearTimeout(manualHintTimeoutRef.current);

    const next = new Set<string>();
    const first = pw.path[0];
    next.add(`${first.r}-${first.c}`);

    // Для палиндромов пользователь может начинать с любой стороны — подсветим оба конца
    if (pw.path.length > 1 && isPalindromeWord(pw.word.bur, courseGridRules()?.letters)) {
      const last = pw.path[pw.path.length - 1];
      next.add(`${last.r}-${last.c}`);
    }

    setManualHintCells(next);
    manualHintTimeoutRef.current = setTimeout(() => {
      setManualHintCells(new Set());
    }, 1800);
  }, []);

  // cleanup таймера подсказки
  useEffect(() => {
    return () => {
      if (manualHintTimeoutRef.current) clearTimeout(manualHintTimeoutRef.current);
    };
  }, []);

  // Серверный результат (campaign, level-mode или daily)
  const serverResult = isDailyMode ? dailyResult : isEndlessMode ? levelModeResult : campaignResult;
  const serverStars = typeof (serverResult as { earnedStars?: number })?.earnedStars === 'number'
    ? (serverResult as { earnedStars?: number }).earnedStars!
    : null;
  const serverTimeSeconds = typeof (serverResult as { timeSeconds?: number })?.timeSeconds === 'number'
    ? (serverResult as { timeSeconds?: number }).timeSeconds!
    : null;
  const serverXpGained = typeof (serverResult as { xpGained?: number })?.xpGained === 'number'
    ? (serverResult as { xpGained?: number }).xpGained!
    : null;

  const shareResult = async () => {
    const stars = serverStars ?? (foundWordIds.size === placedWords.length ? 3 : 
          foundWordIds.size >= placedWords.length * 0.7 ? 2 : 1);

    const levelInfo = isDailyMode
      ? `📅 Филлворд дня ${dailyData?.date ?? ''}`
      : isEndlessMode 
        ? `🎮 Уровень ${endlessLevel} ${currentPack?.emoji || ''}` 
        : `📚 ${campaignLevel?.name ?? campaignSlug ?? ''}`;

    const text = `🎮 Филлворд · ${courseTitle()}
${levelInfo}
⭐ ${'⭐'.repeat(stars)}${'☆'.repeat(3 - stars)}
🎯 ${foundWordIds.size}/${placedWords.length} слов
⏱️ ${formatTime(serverTimeSeconds ?? time)}
🏆 ${score} очков`;

    try {
      if (navigator.share) {
        await navigator.share({ text });
      } else {
        await navigator.clipboard.writeText(text);
        alert('Результат скопирован в буфер обмена!');
      }
    } catch (err) {
      console.error('Share failed:', err);
    }
  };

  const calculateStars = (): number => {
    if (serverStars !== null) return serverStars;
    const completion = foundWordIds.size / placedWords.length;
    if (completion >= 1) return 3;
    if (completion >= 0.7) return 2;
    if (completion >= 0.5) return 1;
    return 0;
  };

  const trackDailyAbandonedIfNeeded = useCallback((entrypoint: 'header_back' | 'error_back' | 'win_back') => {
    if (!isDailyMode) return;

    const hasDailySession = Boolean(dailySessionId || dailyData?.date);
    const isDailyCompleted = Boolean(dailyResult || showWinModal);

    if (!hasDailySession || isDailyCompleted) return;

    trackAnalyticsEventNonBlocking('daily_abandoned', {
      ctx: {
        source: 'menu',
      },
      sessionId: dailySessionId ?? undefined,
      props: {
        entrypoint,
        foundWords: foundWordIds.size,
        totalWords: placedWords.length,
        timeSeconds: time,
        mistakes,
        isSubmitting: isDailySubmitting,
      },
    });
  }, [
    dailyData?.date,
    dailyResult,
    dailySessionId,
    foundWordIds.size,
    isDailyMode,
    isDailySubmitting,
    mistakes,
    placedWords.length,
    showWinModal,
    time,
  ]);

  const fromFillwordModule = state.screenHistory?.at(-1) === 'fillwordTopics';
  const handleBack = useCallback((entrypoint: 'header_back' | 'error_back' | 'win_back' = 'header_back') => {
    if (isDailyMode) {
      trackDailyAbandonedIfNeeded(entrypoint);
      replaceScreen('gameMode');
      return;
    }

    goBack();
  }, [goBack, isDailyMode, replaceScreen, trackDailyAbandonedIfNeeded]);

  useBackButton(() => {
    if (reviewWords) setReviewWords(false);
    else if (reportOpen) setReportOpen(false);
    else handleBack();
  });
  useEffect(() => {
    if (showWinModal) resultRef.current?.focus();
  }, [showWinModal]);

  if (pendingRound && !showWinModal) {
    return <main className="ui-page min-h-[100dvh] grid place-items-center px-5">
      <section className="ui-card border rounded-2xl p-6 max-w-sm w-full">
        <h1 className="ui-text font-semibold text-xl">Раунд завершён</h1>
        <p className="ui-dimmed mt-2">Найдено {pendingRound.found.size} из {placedWords.length} · {formatTime(pendingRound.time)}</p>
        <p role="status" className="ui-text mt-4">{saveError
          ? 'Не удалось подтвердить сохранение результата.'
          : 'Сохраняем результат…'}</p>
        {saveError && <div className="grid gap-2 mt-4">
          {saveError.retryable && <button type="button" className="ui-primary min-h-11 rounded-xl" onClick={() => void finishGame(pendingRound, true)}>Повторить сохранение</button>}
          <button type="button" className="ui-secondary border min-h-11 rounded-xl" onClick={() => handleBack()}>К выбору уровня</button>
        </div>}
      </section>
    </main>;
  }

  // Проверка на валидность данных для игры
  if (isCampaignMode) {
    if (!campaignSlug) {
      return (
        <div className={cn("min-h-[100dvh] flex items-center justify-center", styles.page.background)}>
          <p className={styles.categoryTitle.text}>Уровень не выбран</p>
        </div>
      );
    }

    if (campaignLevelLoading) {
      return (
        <div className={cn("min-h-[100dvh] flex items-center justify-center", styles.page.background)}>
          <p className={styles.categoryTitle.text}>Загрузка уровня…</p>
        </div>
      );
    }

    if (campaignLevelError) {
      // Проверяем, является ли ошибка Unauthorized (истёкший токен)
      const isUnauthorized = campaignLevelError.toLowerCase().includes('unauthorized') ||
                             campaignLevelError.toLowerCase().includes('401');
      // 403 — уровень заблокирован (не хватает звёзд): ретрай бессмысленен, выводим наружу
      const isForbidden = campaignLevelError.toLowerCase().includes('403') ||
                          campaignLevelError.toLowerCase().includes('заблокирован') ||
                          campaignLevelError.toLowerCase().includes('forbidden');

      const handleErrorAction = () => {
        if (isUnauthorized) {
          // Очищаем токены и запрашиваем переавторизацию
          clearStoredTokens();
          window.dispatchEvent(new CustomEvent(AUTH_REQUIRED_EVENT));
          // Перенаправляем на главную страницу
          navigate('menu');
        } else if (isForbidden) {
          navigate('menu');
        } else {
          setCampaignLoadAttempt(attempt => attempt + 1);
        }
      };

      return (
        <div className={cn("min-h-[100dvh] flex items-center justify-center p-6 text-center", styles.page.background)}>
          <div>
            <p className={cn("mb-2", styles.categoryTitle.text)}>
              {isForbidden ? 'Уровень пока заблокирован' : 'Ошибка загрузки'}
            </p>
            <p className={cn("text-sm opacity-70 mb-4", styles.categoryTitle.text)}>
              {isForbidden ? 'Наберите больше звёзд в открытых уровнях, чтобы открыть этот.' : campaignLevelError}
            </p>
            <button
              onClick={handleErrorAction}
              className={cn(
                "px-4 py-2 rounded-xl transition-colors",
                styles.headerButton.background,
                styles.headerButton.backgroundHover,
                styles.headerButton.text
              )}
            >
              {isUnauthorized || isForbidden ? 'На главную' : 'Повторить'}
            </button>
          </div>
        </div>
      );
    }

    if (!campaignLevel) {
      return (
        <div className={cn("min-h-[100dvh] flex items-center justify-center p-6 text-center", styles.page.background)}>
          <div>
            <p className={cn("mb-4", styles.categoryTitle.text)}>Уровень не найден</p>
            <button
              onClick={() => navigate('menu')}
              className={cn(
                "px-4 py-2 rounded-xl transition-colors",
                styles.headerButton.background,
                styles.headerButton.backgroundHover,
                styles.headerButton.text
              )}
            >
              На главную
            </button>
          </div>
        </div>
      );
    }
  }

  // Level Mode: загрузка / ошибка
  if (isEndlessMode && levelModeLoading) {
    return (
      <div className={cn("min-h-[100dvh] flex items-center justify-center", styles.page.background)}>
        <p className={styles.categoryTitle.text}>Загрузка уровня…</p>
      </div>
    );
  }

  if (isEndlessMode && levelModeError) {
    const isUnauthorized = levelModeError.toLowerCase().includes('unauthorized') || levelModeError.toLowerCase().includes('401');
    const isForbidden = levelModeError.toLowerCase().includes('403') || levelModeError.toLowerCase().includes('заблокирован');

    return (
      <div className={cn("min-h-[100dvh] flex items-center justify-center p-6 text-center", styles.page.background)}>
        <div>
          <p className={cn("mb-2", styles.categoryTitle.text)}>
            {isForbidden ? 'Уровень заблокирован' : 'Ошибка загрузки'}
          </p>
          <p className={cn("text-sm opacity-70 mb-4", styles.categoryTitle.text)}>{levelModeError}</p>
          <button
            onClick={() => {
              if (isUnauthorized) {
                clearStoredTokens();
                window.dispatchEvent(new CustomEvent(AUTH_REQUIRED_EVENT));
                navigate('menu');
              } else if (isForbidden) {
                goBack();
              } else {
                void initLevelModeGame();
              }
            }}
            className={cn(
              "px-4 py-2 rounded-xl transition-colors",
              styles.headerButton.background,
              styles.headerButton.backgroundHover,
              styles.headerButton.text
            )}
          >
            {isUnauthorized ? 'На главную' : isForbidden ? 'Назад' : 'Повторить'}
          </button>
        </div>
      </div>
    );
  }

  if (isEndlessMode && !levelModeData) {
    return (
      <div className={cn("min-h-[100dvh] flex items-center justify-center", styles.page.background)}>
        <p className={styles.categoryTitle.text}>Ошибка загрузки уровня</p>
      </div>
    );
  }

  // Daily Mode: загрузка / ошибка
  if (isDailyMode && dailyLoading) {
    return (
      <div className={cn("min-h-[100dvh] flex items-center justify-center", styles.page.background)}>
        <p className={styles.categoryTitle.text}>Загрузка филлворда дня…</p>
      </div>
    );
  }

  if (isDailyMode && dailyError) {
    return (
      <div className={cn("min-h-[100dvh] flex items-center justify-center p-6 text-center", styles.page.background)}>
        <div>
          <p className={cn("mb-2", styles.categoryTitle.text)}>Филлворд дня</p>
          <p className={cn("text-sm opacity-70 mb-4", styles.categoryTitle.text)}>{dailyError}</p>
          <div className="flex gap-3 justify-center">
            <button
              onClick={() => void initDailyGame()}
              className={cn("px-4 py-2 rounded-xl transition-colors", styles.headerButton.background, styles.headerButton.backgroundHover, styles.headerButton.text)}
            >
              Повторить
            </button>
            <button
              onClick={() => handleBack('error_back')}
              className={cn("px-4 py-2 rounded-xl transition-colors", styles.headerButton.background, styles.headerButton.backgroundHover, styles.headerButton.text)}
            >
              К выбору режима
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (isDailyMode && !dailyData) {
    return (
      <div className={cn("min-h-[100dvh] flex items-center justify-center", styles.page.background)}>
        <p className={styles.categoryTitle.text}>Ошибка загрузки филлворда дня</p>
      </div>
    );
  }

  // Заголовок для текущего уровня
  const levelTitle = isDailyMode
    ? 'Филлворд дня'
    : isEndlessMode 
      ? `Уровень ${endlessLevel}` 
      : (campaignLevel?.name ?? campaignSlug ?? '');

  const levelEmoji = isDailyMode
    ? '📅'
    : isEndlessMode 
      ? currentPack?.emoji || '🎮' 
      : '📚';

  return (
    <div className={cn(
      "min-h-[100dvh] font-sans flex flex-col max-w-md mx-auto relative overflow-hidden select-none",
      styles.page.gradient
    )}>

      {/* Header */}
      <header inert={showWinModal || showTimerOnboardingModal} className={cn("p-4 pt-[max(1rem,env(safe-area-inset-top))] z-20", styles.header.background, styles.header.border)}>
        <div className="flex justify-between items-center mb-3">
          <button 
            onClick={() => handleBack()}
            aria-label="Назад"
            className={cn(
              "min-w-11 min-h-11 grid place-items-center rounded-xl",
              styles.headerButton.background,
              styles.headerButton.backgroundHover,
              styles.headerButton.text
            )}
          >
            <ArrowLeft size={20} />
          </button>

          <div className="flex items-center justify-center min-w-0 px-1 gap-2">
            <span aria-hidden className="text-xl">{levelEmoji}</span>
            <h1 className={cn("text-base leading-tight break-words min-w-0 font-bold", styles.categoryTitle.text)}>{levelTitle}</h1>
          </div>

          <div className="flex items-center gap-1.5">
          {/* Admin: кнопка редактирования уровня */}
          {isAdmin && isEndlessMode && (
            <button
              onClick={() => navigateToLevelEditor(endlessLevel)}
              className={cn(
                "p-2 rounded-xl transition-all duration-200",
                "bg-violet-500/20 hover:bg-violet-500/30"
              )}
              title="Редактировать уровень"
            >
              <Settings2 size={18} className="text-violet-400" />
            </button>
          )}

          {!isDailyMode && !isAdditionalCourse() && (
            <button
              onClick={() => setReportOpen(true)}
              className={cn(
                "p-2 rounded-xl transition-all duration-200",
                styles.headerButton.background,
                styles.headerButton.backgroundHover,
                styles.headerButton.text
              )}
              title="Сообщить о проблеме"
              aria-label="Сообщить о проблеме"
            >
              <Flag size={18} />
            </button>
          )}

          <button
            aria-label="Начать уровень заново"
            onClick={onReplay}
            disabled={isDailyMode ? (dailyLoading || isDailySubmitting) : isEndlessMode ? (levelModeLoading || isLevelModeSubmitting) : (isCampaignStarting || isCampaignSubmitting)}
            className={cn(
              "min-h-11 min-w-11 grid place-items-center rounded-xl motion-safe:active:scale-95",
              styles.headerButton.background,
              styles.headerButton.backgroundHover,
              styles.headerButton.text
            )}
          >
            <RotateCcw size={20} />
          </button>
          </div>
        </div>

        {/* Жалоба на уровень (перевод/ошибки) */}
        {reportOpen && (
          <ReportIssueModal
            levelSlug={isEndlessMode ? `level-${endlessLevel}` : (campaignSlug ?? 'unknown')}
            targetLabel={`Уровень: ${levelTitle}`}
            onClose={() => setReportOpen(false)}
          />
        )}

        {/* Stats bar */}
        <div className="flex items-center justify-between gap-3">
          {isTimerEnabled && (
            <div className={cn(
              "flex items-center gap-2 rounded-xl px-3 py-2",
              styles.statsBadge.background
            )}>
              <Clock size={16} className={styles.statsBadge.iconColor} />
              <span className={cn("font-mono font-bold", styles.statsBadge.valueColor)}>
                {formatTime(
                  isCampaignMode && typeof campaignLevel?.timeLimitSeconds === 'number' && campaignLevel.timeLimitSeconds > 0
                    ? Math.max(0, campaignLevel.timeLimitSeconds - time)
                    : isEndlessMode && typeof levelModeData?.timeLimitSeconds === 'number' && levelModeData.timeLimitSeconds > 0
                      ? Math.max(0, levelModeData.timeLimitSeconds - time)
                      : isDailyMode && typeof dailyData?.timeLimitSeconds === 'number' && dailyData.timeLimitSeconds > 0
                        ? Math.max(0, dailyData.timeLimitSeconds - time)
                        : time
                )}
              </span>
            </div>
          )}

          {combo > 1 && (
            <div className={cn(
              "flex items-center gap-1 rounded-xl px-3 py-2 animate-[pop_0.2s_ease-out]",
              styles.comboBadge.background,
              styles.comboBadge.text
            )}>
              <Zap size={16} className={styles.comboBadge.icon} />
              <span className="font-bold">x{combo}</span>
            </div>
          )}

          <div className={cn(
            "flex items-center gap-2 rounded-xl px-3 py-2",
            styles.trophyBadge.background
          )}>
            <Trophy size={16} className={styles.trophyBadge.iconColor} />
            <span className={cn("font-bold", styles.trophyBadge.text)}>{score}</span>
          </div>
        </div>

        {/* Progress */}
        <div className="mt-3 flex items-center gap-3">
          <div role="progressbar" aria-label="Найдено слов" aria-valuemin={0} aria-valuemax={placedWords.length} aria-valuenow={foundWordIds.size} className={cn("flex-1 h-2 rounded-full overflow-hidden", styles.progress.track)}>
            <div 
              className={cn("h-full transition-[width] duration-300 ease-out", styles.progress.fill)}
              style={{ width: placedWords.length > 0 ? `${(foundWordIds.size / placedWords.length) * 100}%` : '0%' }}
            />
          </div>
          <span className={cn("text-sm font-semibold tabular-nums", styles.progress.text)}>Найдено {foundWordIds.size} из {placedWords.length}</span>
        </div>

        {/* Timer Progress */}
        {isTimerEnabled && (() => {
          const limit = isCampaignMode
            ? (typeof campaignLevel?.timeLimitSeconds === 'number' && campaignLevel.timeLimitSeconds > 0 ? campaignLevel.timeLimitSeconds : 0)
            : isEndlessMode
              ? (typeof levelModeData?.timeLimitSeconds === 'number' && levelModeData.timeLimitSeconds > 0 ? levelModeData.timeLimitSeconds : 0)
              : isDailyMode
                ? (typeof dailyData?.timeLimitSeconds === 'number' && dailyData.timeLimitSeconds > 0 ? dailyData.timeLimitSeconds : 0)
                : 0;
          if (limit <= 0) return null;
          const remaining = Math.max(0, limit - time);
          const pct = (remaining / limit) * 100;
          const fillClass = pct > 50
            ? styles.timerProgress.fill
            : pct > 25
              ? styles.timerProgress.fillWarning
              : styles.timerProgress.fillDanger;
          const textClass = pct > 50
            ? styles.timerProgress.text
            : pct > 25
              ? styles.timerProgress.textWarning
              : styles.timerProgress.textDanger;
          return (
            <div className="mt-1.5 flex items-center gap-3">
              <div className={cn("flex-1 h-2 rounded-full overflow-hidden", styles.timerProgress.track)}>
                <div 
                  className={cn(
                    "h-full transition-[width] duration-1000 ease-linear",
                    fillClass,
                    pct <= 25 && "animate-pulse"
                  )}
                  style={{ width: `${pct}%` }}
                />
              </div>
              <span className={cn(
                "text-xs font-bold font-mono min-w-[40px] text-right",
                textClass,
                pct <= 25 && "animate-pulse"
              )}>
                {formatTime(remaining)}
              </span>
            </div>
          );
        })()}
      </header>

      {/* Grid */}
      <main inert={showWinModal || showTimerOnboardingModal} className="flex-1 p-4 flex flex-col items-center justify-center gap-3">
        {gridLetters.length > 0 && (!isCampaignMode || campaignSessionId) && <div role="group" aria-label="Способ выбора букв" className="ui-muted flex p-1 rounded-xl gap-1">
          {[{ tap: false, label: 'Жестом' }, { tap: true, label: 'По буквам' }].map(mode =>
            <button type="button" key={mode.label} aria-pressed={tapMode === mode.tap}
              onClick={() => switchInputMode(mode.tap)} className={cn('min-h-11 px-4 rounded-lg text-sm font-semibold', tapMode === mode.tap ? 'ui-primary' : 'ui-ghost')}>
              {mode.label}
            </button>
          )}
        </div>}
        {gridLetters.length > 0 && (!isCampaignMode || campaignSessionId) && (
          <p role="status" aria-live={tapMode ? 'polite' : 'off'} aria-label="Выбранные буквы"
            dir={selectedPath.length ? 'rtl' : 'ltr'}
            className={cn("min-h-6 w-full text-center leading-6", selectedPath.length ? "truncate font-bold tracking-wider ui-accent-text" : "text-sm ui-dimmed")}>
            {selectedPath.length
              ? <bdi dir="ltr">{selectedPath.map(cell => gridLetters[Math.floor(cell / gridSize)][cell % gridSize]).join('')}</bdi>
              : tapMode ? 'Нажимай на соседние буквы по порядку' : 'Проведи по буквам слова'}
          </p>
        )}
        {isCampaignMode && !campaignSessionId ? (
          <div className={cn(
            "w-full max-w-sm rounded-3xl p-5 border text-center",
            styles.winModal.statCard.background,
            styles.winModal.statCard.border
          )}>
            <div className={cn("text-lg font-bold mb-1", styles.categoryTitle.text)}>
              {isCampaignStarting ? 'Запускаем уровень…' : 'Нужно начать уровень'}
            </div>
            <div className={cn("text-sm opacity-70 mb-4", styles.categoryTitle.text)}>
              {isCampaignStarting
                ? 'Готовим игровое поле…'
                : 'Нажми «Начать», чтобы открыть игровое поле.'}
            </div>
            <button
              onClick={() => void initCampaignGame()}
              disabled={isCampaignStarting}
              className={cn(
                "w-full py-3 rounded-xl font-semibold transition-all duration-200",
                styles.winModal.nextLevelButton.enabled,
                styles.winModal.nextLevelButton.enabledShadow,
                "disabled:opacity-60 disabled:cursor-not-allowed"
              )}
            >
              {isCampaignStarting ? 'Подождите…' : 'Начать'}
            </button>
          </div>
        ) : (
          <div 
            className="relative"
            style={{ 
              maxWidth: `${Math.min(gridSize * 56, 380)}px`,
              width: '100%'
            }}
          >
            <div 
              role="group" aria-label="Игровое поле"
              onPointerDown={tapMode || pendingRound ? undefined : drag.start}
              onPointerMove={drag.move}
              onPointerUp={event => {
                const path = drag.finish(event);
                if (path) checkSelection(path);
              }}
              onPointerCancel={drag.cancelPointer}
              onLostPointerCapture={drag.cancelPointer}
              onClick={event => {
                if (!tapMode || pendingRound) return;
                const cell = (event.target as Element).closest<HTMLButtonElement>('button[data-grid-cell]');
                if (cell && !cell.disabled) {
                  setTapPath(path => extendGridPath(path, Number(cell.dataset.gridCell), gridSize));
                }
              }}
              className={cn("grid p-3 rounded-2xl", styles.grid.background, styles.grid.gap)}
              style={{ 
                touchAction: tapMode ? 'manipulation' : 'none',
                gridTemplateColumns: `repeat(${gridSize}, minmax(0, 1fr))`,
              }}
            >
              {gridLetters.map((row, r) => (
                row.map((char, c) => char ? (
                  <LetterCell
                    key={`${r}-${c}`}
                    char={char}
                    r={r} c={c}
                    tapMode={tapMode}
                    status={getCellStatus(r, c)}
                    wordColor={getCellWordColor(r, c)}
                    neighbors={getCellNeighbors(r, c)}
                    // Подсказки:
                    // - авто (настройка showHints)
                    // - явная подсказка по клику на слово
                    isHint={hintCells.has(`${r}-${c}`) || manualHintCells.has(`${r}-${c}`)}
                    styles={styles}
                    index={r * gridSize + c}
                    isLastLetter={selectedPath.at(-1) === r * gridSize + c}
                  />
                ) : null)
              ))}
            </div>

            {isCampaignStarting && (
              <div className={cn(
                "absolute inset-0 rounded-2xl flex items-center justify-center",
                "bg-black/30 backdrop-blur-sm"
              )}>
                <div className={cn(
                  "px-4 py-2 rounded-xl text-sm font-semibold",
                  "bg-white/10 text-white"
                )}>
                  Готовим уровень…
                </div>
              </div>
            )}
          </div>
        )}
        {tapMode && gridLetters.length > 0 && (!isCampaignMode || campaignSessionId) && <div className="w-full max-w-sm">
          <div className="flex gap-2">
            <button type="button" disabled={selectedPath.length < 2} onClick={() => checkSelection(tapPath)} className="ui-primary flex-1 min-h-11 rounded-xl font-semibold disabled:opacity-50">Проверить слово</button>
            <button type="button" aria-label="Сбросить выделение" disabled={!selectedPath.length} onClick={() => setTapPath([])} className="ui-secondary border w-11 min-h-11 grid place-items-center rounded-xl disabled:opacity-50"><RotateCcw size={18} /></button>
          </div>
        </div>}
      </main>

      {/* Footer - Words to find */}
      {((isDailyMode && !!dailySessionId) || (isEndlessMode && !!levelModeSessionId) || (isCampaignMode && !!campaignSessionId)) && (
      <footer inert={showWinModal || showTimerOnboardingModal} className={cn("p-4 pb-8 z-10", styles.footer.background, styles.footer.border)}>
        <div className="flex items-center justify-between mb-3">
          <h3 className={cn("text-xs font-bold uppercase tracking-wider", styles.footer.title)}>
            Найди слова:
          </h3>
          <div className="flex items-center gap-1.5">
            {!isAdditionalCourse() && <button
              onClick={() => toggleGameLang()}
              aria-label="Язык подсказок"
              className={cn(
                "text-[10px] font-bold flex items-center gap-1 px-2 py-1 rounded-full transition-colors",
                gameLang === 'en'
                  ? "bg-amber-500/90 text-white"
                  : isDark ? "bg-white/10 text-white/60" : "bg-black/5 text-black/50"
              )}
            >
              <Globe size={10} />
              <span>{gameLang === 'en' ? 'EN' : 'РУС'}</span>
            </button>}
            <div className={cn(
              "text-[10px] flex items-center gap-1 px-2 py-1 rounded-full",
              isDark ? "bg-white/10 text-white/60" : "bg-black/5 text-black/50"
            )}>
              <Eye size={10} />
              <span>нажми чтобы подсмотреть</span>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap gap-2 content-start max-h-36 overflow-y-auto overflow-x-hidden py-1">
          {placedWords.map((pw, idx) => {
            const isFound = foundWordIds.has(pw.word.bur);
            const colorIdx = idx % wordColors.length;
            const color = wordColors[colorIdx];
            return (
              <FlippableWordChip
                key={pw.word.bur}
                word={pw.word}
                isFound={isFound}
                color={color}
                styles={styles}
                isDark={isDark}
                onHint={() => showWordStartHint(pw)}
                onListen={englishCampaign ? wordAudio.play : undefined}
                lang={gameLang}
              />
            );
          })}
        </div>
        {englishCampaign && !showWinModal && wordAudio.notice && <p role="status" className={cn('text-xs', styles.footer.title)}>{wordAudio.notice}</p>}
      </footer>
      )}

      {/* Toast уведомление */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            role="status"
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ type: "spring", duration: 0.4 }}
            className={cn(
              "fixed bottom-24 left-4 right-4 mx-auto max-w-sm z-40",
              "rounded-2xl px-4 py-3 shadow-xl",
              "flex items-center gap-3",
              styles.toast.background,
              styles.toast.border
            )}
          >
            <div className={cn("flex-shrink-0", styles.toast.icon)}>
              <Info size={20} />
            </div>
            <p className={cn("text-sm font-medium", styles.toast.text)}>
              {toastMessage}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Timer onboarding modal (перед первым уроком) */}
      <AnimatePresence>
        {showTimerOnboardingModal && shouldAskTimerOnFirstLesson && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className={cn('absolute inset-0 z-50 flex items-center justify-center p-4', isDark ? 'bg-black/65' : 'bg-stone-900/45')}
          >
            <motion.div
              initial={{ scale: 0.96, y: 12 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, y: 8 }}
              className={cn(
                'w-full max-w-sm rounded-2xl border p-5 shadow-2xl',
                isDark ? 'bg-stone-900 border-white/10 text-white' : 'bg-white border-stone-200 text-stone-900'
              )}
            >
              <div className="flex items-start gap-3">
                <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center shrink-0', isDark ? 'bg-violet-500/20' : 'bg-violet-100')}>
                  <Clock size={18} className={cn(isDark ? 'text-violet-200' : 'text-violet-700')} />
                </div>
                <div className="min-w-0">
                  <h3 className={cn('text-base font-bold', isDark ? 'text-white' : 'text-stone-900')}>Как удобнее играть?</h3>
                  <p className={cn('text-sm mt-1', isDark ? 'text-white/70' : 'text-stone-600')}>
                    Можно включить таймер для динамики или играть спокойно без ограничения по времени.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-2 mt-4">
                <button
                  onClick={() => applyTimerOnboardingChoice(true)}
                  className={cn(
                    'w-full py-2.5 rounded-xl text-sm font-semibold transition-all duration-200',
                    isDark ? 'bg-violet-500/25 hover:bg-violet-500/35 text-violet-100' : 'bg-violet-600 hover:bg-violet-700 text-white'
                  )}
                >
                  Играть с таймером
                </button>
                <button
                  onClick={() => applyTimerOnboardingChoice(false)}
                  className={cn(
                    'w-full py-2.5 rounded-xl text-sm font-semibold transition-all duration-200',
                    isDark ? 'bg-white/10 hover:bg-white/15 text-white/90' : 'bg-stone-100 hover:bg-stone-200 text-stone-800'
                  )}
                >
                  Играть без таймера
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Win Modal */}
      <AnimatePresence>
        {showWinModal && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            ref={resultRef} tabIndex={-1} role="dialog" aria-modal="true" aria-label="Результат игры"
            className={cn("fixed inset-0 z-50 flex flex-col", styles.winModal.overlay)}
          >
            <div className="flex-1 overflow-y-auto overscroll-contain touch-pan-y">
              <div className="min-h-full flex items-center justify-center p-4 py-6">
                <motion.div 
                  initial={{ scale: 0.9, y: 30 }} 
                  animate={{ scale: 1, y: 0 }}
                  transition={{ type: "spring", duration: 0.5, bounce: 0.2 }}
                  className={cn(
                    "rounded-2xl w-full max-w-sm shadow-2xl relative overflow-hidden flex flex-col max-h-[calc(100dvh-3rem-env(safe-area-inset-bottom,0px))]",
                    styles.winModal.cardGradient,
                    styles.winModal.cardBorder
                  )}
                >
                  {/* Декоративный фон */}
                  <div className="absolute inset-0 opacity-20 pointer-events-none">
                    <div className={cn("absolute -top-10 -left-10 w-40 h-40 rounded-full blur-3xl", styles.winModal.decorOrb1)} />
                    <div className={cn("absolute -bottom-10 -right-10 w-32 h-32 rounded-full blur-3xl", styles.winModal.decorOrb2)} />
                  </div>

                  <div className="min-h-0 overflow-y-auto overscroll-contain touch-pan-y">
                  {/* Компактный хедер с трофеем и заголовком в одну линию */}
                  <div className="relative z-10 px-5 pt-5 pb-3">
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.15 }}
                      className="flex items-center gap-3"
                    >
                      <motion.div 
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ type: "spring", delay: 0.2, duration: 0.5 }}
                        className={cn(
                          "w-12 h-12 rounded-xl flex items-center justify-center shadow-lg shrink-0",
                          styles.winModal.trophyGradient,
                          styles.winModal.trophyShadow
                        )}
                      >
                        <Trophy size={24} className={cn("drop-shadow-md", styles.winModal.trophyIcon)} />
                      </motion.div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5">
                          <h2 className={cn("text-2xl font-bold", styles.winModal.titleGradient)}>
                            {calculateStars() > 0 ? (isAdditionalCourse() ? 'Уровень пройден!' : 'Бэрхэ!') : 'Попробуем ещё?'}
                          </h2>
                          <Sparkles size={16} className={styles.winModal.titleIcon} />
                        </div>
                        <p className={cn("text-sm truncate", styles.winModal.subtitle)}>
                          {calculateStars() > 0 ? 'Отлично справились!' : 'Каждая попытка помогает запомнить слова.'}
                        </p>
                      </div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3 }}
                      >
                        <StarsDisplay stars={calculateStars()} size={24} />
                      </motion.div>
                    </motion.div>
                  </div>

                  {/* Статистика — горизонтальная полоска */}
                  <motion.div 
                    className="relative z-10 px-5 pb-3"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.35 }}
                  >
                    <div className={cn(
                      "flex items-center justify-between rounded-xl px-3 py-2.5 border",
                      styles.winModal.statCard.background,
                      styles.winModal.statCard.border
                    )}>
                      <div className="flex flex-col items-center flex-1">
                        <span className={cn("text-[10px] uppercase tracking-wider", styles.winModal.statCard.label)}>Время</span>
                        <span className={cn("text-base font-bold tabular-nums", styles.winModal.statCard.valueDefault)}>
                          {formatTime(serverTimeSeconds ?? time)}
                        </span>
                      </div>
                      <div className={cn("w-px h-7 opacity-20", isDark ? "bg-white" : "bg-black")} />
                      <div className="flex flex-col items-center flex-1">
                        <span className={cn("text-[10px] uppercase tracking-wider", styles.winModal.statCard.label)}>Очки</span>
                        <span className={cn("text-base font-bold tabular-nums", styles.winModal.statCard.valueScore)}>{score}</span>
                      </div>
                      <div className={cn("w-px h-7 opacity-20", isDark ? "bg-white" : "bg-black")} />
                      <div className="flex flex-col items-center flex-1">
                        <span className={cn("text-[10px] uppercase tracking-wider", styles.winModal.statCard.label)}>Слова</span>
                        <span className={cn("text-base font-bold tabular-nums", styles.winModal.statCard.valueWords)}>{foundWordIds.size}/{placedWords.length}</span>
                      </div>
                      <div className={cn("w-px h-7 opacity-20", isDark ? "bg-white" : "bg-black")} />
                      <div className="flex flex-col items-center flex-1">
                        <span className={cn("text-[10px] uppercase tracking-wider", styles.winModal.statCard.label)}>Комбо</span>
                        <span className={cn("text-base font-bold tabular-nums", styles.winModal.statCard.valueCombo)}>x{combo}</span>
                      </div>
                      {serverXpGained !== null && (
                        <>
                          <div className={cn("w-px h-7 opacity-20", isDark ? "bg-white" : "bg-black")} />
                          <div className="flex flex-col items-center flex-1">
                            <span className={cn("text-[10px] uppercase tracking-wider", styles.winModal.statCard.label)}>XP</span>
                            <span className={cn("text-base font-bold tabular-nums", styles.winModal.statCard.valueDefault)}>+{serverXpGained}</span>
                          </div>
                        </>
                      )}
                    </div>
                  </motion.div>

                  {englishCampaign && <FillwordListening
                    words={placedWords.filter(p => foundWordIds.has(p.word.bur)).map(p => p.word)}
                    audio={wordAudio}
                  />}

                  {reviewDeck.length > 0 && <div className="px-5 mb-3">
                    <button type="button" className="ui-secondary border w-full min-h-11 rounded-xl font-semibold" onClick={() => setReviewWords(true)}>Повторить слова раунда</button>
                  </div>}
                  {/* Мини-рейтинг недели: ваша позиция после прохождения */}
                  {!OFFLINE && !isAdditionalCourse() && <PostGameRating onOpenLeaderboard={() => navigate('leaderboard')} />}

                  {/* Daily: итоги + рейтинг дня */}
                  {isDailyMode && dailyResult && (
                    <motion.div
                      className="relative z-10 px-5 pb-2"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 }}
                    >
                      <div className="flex gap-2 mb-2">
                        <button
                          onClick={() => setDailyResultTab('summary')}
                          className={cn(
                            'flex-1 py-1.5 rounded-lg text-xs font-semibold transition-colors',
                            dailyResultTab === 'summary'
                              ? (isDark ? 'bg-violet-500/30 text-violet-200' : 'bg-violet-100 text-violet-700')
                              : (isDark ? 'bg-white/5 text-white/50 hover:bg-white/10' : 'bg-stone-100 text-stone-500 hover:bg-stone-200')
                          )}
                        >
                          Итоги
                        </button>
                        <button
                          onClick={() => {
                            setDailyResultTab('leaderboard');
                            if (!dailyLeaderboard && !dailyLeaderboardLoading) {
                              void loadDailyLeaderboard();
                            }
                          }}
                          className={cn(
                            'flex-1 py-1.5 rounded-lg text-xs font-semibold transition-colors',
                            dailyResultTab === 'leaderboard'
                              ? (isDark ? 'bg-violet-500/30 text-violet-200' : 'bg-violet-100 text-violet-700')
                              : (isDark ? 'bg-white/5 text-white/50 hover:bg-white/10' : 'bg-stone-100 text-stone-500 hover:bg-stone-200')
                          )}
                        >
                          Рейтинг дня
                        </button>
                      </div>

                      {dailyResultTab === 'summary' ? (
                        <div className={cn(
                          'rounded-xl border overflow-hidden text-xs',
                          styles.winModal.statCard.background,
                          styles.winModal.statCard.border
                        )}>
                          {dailyResult.validFoundWords?.length > 0 && (
                            <div className="px-3 pt-2 pb-1">
                              <div className={cn('text-[10px] uppercase tracking-wider mb-1 font-semibold', styles.winModal.statCard.label)}>
                                Найдено ✓
                              </div>
                              <div className="flex flex-wrap gap-x-3 gap-y-0.5">
                                {dailyResult.validFoundWords.map((w, i) => (
                                  <span key={i} className={cn('tabular-nums', styles.winModal.statCard.valueWords)}>
                                    {w.bur} <span className={cn('opacity-60', styles.winModal.statCard.label)}>— {hintByBur(w.bur, w.rus)}</span>
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}
                          {dailyResult.missedWords && dailyResult.missedWords.length > 0 && (
                            <div className={cn('px-3 pb-2', dailyResult.validFoundWords?.length ? 'pt-1' : 'pt-2')}>
                              <div className={cn('text-[10px] uppercase tracking-wider mb-1 font-semibold opacity-60', styles.winModal.statCard.label)}>
                                Не найдено ✗
                              </div>
                              <div className={cn('flex flex-wrap gap-x-3 gap-y-0.5 opacity-70', styles.winModal.statCard.valueDefault)}>
                                {dailyResult.missedWords.map((w, i) => (
                                  <span key={i}>{hintByBur(w.bur, w.rus)}</span>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      ) : (
                        <div className={cn(
                          'rounded-xl border overflow-hidden text-xs',
                          styles.winModal.statCard.background,
                          styles.winModal.statCard.border
                        )}>
                          {dailyLeaderboardLoading ? (
                            <div className="px-3 py-4 flex items-center justify-center gap-2">
                              <Clock size={14} className={cn('animate-spin', styles.winModal.statCard.label)} />
                              <span className={styles.winModal.statCard.label}>Загружаем рейтинг…</span>
                            </div>
                          ) : dailyLeaderboardError ? (
                            <div className="px-3 py-3">
                              <div className={cn('text-[11px]', isDark ? 'text-red-300' : 'text-red-600')}>{dailyLeaderboardError}</div>
                              <button
                                onClick={() => void loadDailyLeaderboard()}
                                className={cn(
                                  'mt-2 px-2 py-1 rounded-md text-[11px] font-semibold',
                                  isDark ? 'bg-white/10 text-white/70 hover:bg-white/15' : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                                )}
                              >
                                Обновить
                              </button>
                            </div>
                          ) : dailyLeaderboard ? (
                            <>
                              <div className="px-3 pt-2 pb-1">
                                <div className={cn('text-[10px] uppercase tracking-wider', styles.winModal.statCard.label)}>
                                  Участников сегодня: <span className="font-semibold">{dailyLeaderboard.totalParticipants}</span>
                                  {dailyLeaderboard.myRank ? (
                                    <span className="ml-2">• Ваше место: <span className="font-semibold">#{dailyLeaderboard.myRank}</span></span>
                                  ) : null}
                                </div>
                              </div>
                              <div className="max-h-40 overflow-y-auto px-2 pb-2 space-y-1">
                                {dailyLeaderboard.entries.map((row) => (
                                  <div
                                    key={`${row.userId}-${row.rank}`}
                                    className={cn(
                                      'rounded-lg px-2 py-1.5 flex items-center gap-2',
                                      row.isCurrentUser
                                        ? (isDark ? 'bg-violet-500/20' : 'bg-violet-100')
                                        : (isDark ? 'bg-white/5' : 'bg-stone-50')
                                    )}
                                  >
                                    <div className={cn('w-6 text-center font-bold text-[11px]', styles.winModal.statCard.label)}>
                                      #{row.rank}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                      <div className={cn('text-[11px] font-semibold truncate', styles.winModal.statCard.valueDefault)}>
                                        {row.name}{row.isCurrentUser ? ' (вы)' : ''}
                                      </div>
                                      <div className={cn('text-[10px] opacity-70 tabular-nums', styles.winModal.statCard.label)}>
                                        {row.stars}★{typeof row.bestTimeSeconds === 'number' ? ` • ${formatTime(row.bestTimeSeconds)}` : ''}
                                      </div>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </>
                          ) : (
                            <div className="px-3 py-3">
                              <div className={styles.winModal.statCard.label}>Данные рейтинга пока не готовы.</div>
                            </div>
                          )}
                        </div>
                      )}
                    </motion.div>
                  )}

                  {isEndlessMode && levelModeResult && (
                    <motion.div
                      className="relative z-10 px-5 pb-2"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 }}
                    >
                      <div className="flex gap-2 mb-2">
                        <button
                          onClick={() => setLevelModeResultTab('summary')}
                          className={cn(
                            'flex-1 py-1.5 rounded-lg text-xs font-semibold transition-colors',
                            levelModeResultTab === 'summary'
                              ? (isDark ? 'bg-violet-500/30 text-violet-200' : 'bg-violet-100 text-violet-700')
                              : (isDark ? 'bg-white/5 text-white/50 hover:bg-white/10' : 'bg-stone-100 text-stone-500 hover:bg-stone-200')
                          )}
                        >
                          Итоги
                        </button>
                        <button
                          onClick={() => {
                            setLevelModeResultTab('leaderboard');
                            if (!levelModeLeaderboard && !levelModeLeaderboardLoading) {
                              void loadLevelModeLeaderboard();
                            }
                          }}
                          className={cn(
                            'flex-1 py-1.5 rounded-lg text-xs font-semibold transition-colors',
                            levelModeResultTab === 'leaderboard'
                              ? (isDark ? 'bg-violet-500/30 text-violet-200' : 'bg-violet-100 text-violet-700')
                              : (isDark ? 'bg-white/5 text-white/50 hover:bg-white/10' : 'bg-stone-100 text-stone-500 hover:bg-stone-200')
                          )}
                        >
                          Рейтинг уровня
                        </button>
                      </div>

                      {levelModeResultTab === 'summary' ? (
                        <div className={cn(
                          'rounded-xl border overflow-hidden text-xs',
                          styles.winModal.statCard.background,
                          styles.winModal.statCard.border
                        )}>
                          <div className="px-3 py-2">
                            <div className={cn('text-[10px] uppercase tracking-wider mb-1 font-semibold', styles.winModal.statCard.label)}>
                              Результат уровня
                            </div>
                            <div className={cn('flex flex-wrap gap-x-3 gap-y-0.5', styles.winModal.statCard.valueDefault)}>
                              <span>Слова: {levelModeResult.wordsFound}/{levelModeResult.wordsTotal}</span>
                              <span>Точность: {levelModeResult.wordsFoundPercent}%</span>
                              <span>Попытка: #{levelModeResult.attemptNumber}</span>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className={cn(
                          'rounded-xl border overflow-hidden text-xs',
                          styles.winModal.statCard.background,
                          styles.winModal.statCard.border
                        )}>
                          {levelModeLeaderboardLoading ? (
                            <div className="px-3 py-4 flex items-center justify-center gap-2">
                              <Clock size={14} className={cn('animate-spin', styles.winModal.statCard.label)} />
                              <span className={styles.winModal.statCard.label}>Загружаем рейтинг…</span>
                            </div>
                          ) : levelModeLeaderboardError ? (
                            <div className="px-3 py-3">
                              <div className={cn('text-[11px]', isDark ? 'text-red-300' : 'text-red-600')}>{levelModeLeaderboardError}</div>
                              <button
                                onClick={() => void loadLevelModeLeaderboard()}
                                className={cn(
                                  'mt-2 px-2 py-1 rounded-md text-[11px] font-semibold',
                                  isDark ? 'bg-white/10 text-white/70 hover:bg-white/15' : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                                )}
                              >
                                Обновить
                              </button>
                            </div>
                          ) : levelModeLeaderboard ? (
                            <>
                              <div className="px-3 pt-2 pb-1 space-y-0.5">
                                <div className={cn('text-[10px] uppercase tracking-wider flex items-center gap-2 flex-wrap', styles.winModal.statCard.label)}>
                                  <span>
                                    Участников: <span className="font-semibold">{levelModeLeaderboard.totalParticipants}</span>
                                    {levelModeLeaderboard.myRank ? (
                                      <span className="ml-2">• Ваше место: <span className="font-semibold">#{levelModeLeaderboard.myRank}</span></span>
                                    ) : null}
                                  </span>
                                  {(() => {
                                    const difficultyLabel = resolveLevelDifficulty(
                                      levelModeLeaderboard.avgAttempts,
                                      levelModeLeaderboard.avgBestTimeSeconds,
                                    );

                                    const difficultyClass = difficultyLabel === 'Сложный'
                                      ? (isDark ? 'bg-rose-500/20 text-rose-300' : 'bg-rose-100 text-rose-700')
                                      : difficultyLabel === 'Средний'
                                        ? (isDark ? 'bg-amber-500/20 text-amber-300' : 'bg-amber-100 text-amber-700')
                                        : (isDark ? 'bg-emerald-500/20 text-emerald-300' : 'bg-emerald-100 text-emerald-700');

                                    return (
                                      <span className={cn('px-1.5 py-px rounded-full text-[10px] font-semibold', difficultyClass)}>
                                        {difficultyLabel}
                                      </span>
                                    );
                                  })()}
                                </div>
                                <div className={cn('text-[10px] tabular-nums opacity-75', styles.winModal.statCard.label)}>
                                  Попыток всего: <span className="font-semibold">{levelModeLeaderboard.totalAttempts}</span>
                                  {typeof levelModeLeaderboard.avgAttempts === 'number' ? (
                                    <span className="ml-2">• Ср. попыток: <span className="font-semibold">{levelModeLeaderboard.avgAttempts}</span></span>
                                  ) : null}
                                  {typeof levelModeLeaderboard.avgBestTimeSeconds === 'number' ? (
                                    <span className="ml-2">• Ср. лучшее время: <span className="font-semibold">{formatTime(Math.round(levelModeLeaderboard.avgBestTimeSeconds))}</span></span>
                                  ) : null}
                                </div>
                              </div>
                              <div className="max-h-40 overflow-y-auto px-2 pb-2 space-y-1">
                                {levelModeLeaderboard.entries.map((row) => (
                                  <div
                                    key={`${row.userId}-${row.rank}`}
                                    className={cn(
                                      'rounded-lg px-2 py-1.5 flex items-center gap-2',
                                      row.isCurrentUser
                                        ? (isDark ? 'bg-violet-500/20' : 'bg-violet-100')
                                        : (isDark ? 'bg-white/5' : 'bg-stone-50')
                                    )}
                                  >
                                    <div className={cn('w-6 text-center font-bold text-[11px]', styles.winModal.statCard.label)}>
                                      #{row.rank}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                      <div className={cn('text-[11px] font-semibold truncate', styles.winModal.statCard.valueDefault)}>
                                        {row.name}{row.isCurrentUser ? ' (вы)' : ''}
                                      </div>
                                      <div className={cn('text-[10px] opacity-70 tabular-nums', styles.winModal.statCard.label)}>
                                        {row.stars}★{typeof row.bestTimeSeconds === 'number' ? ` • ${formatTime(row.bestTimeSeconds)}` : ''}
                                      </div>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </>
                          ) : (
                            <div className="px-3 py-3">
                              <div className={styles.winModal.statCard.label}>Данные рейтинга пока не готовы.</div>
                            </div>
                          )}
                        </div>
                      )}
                    </motion.div>
                  )}

                  {/* Кнопки */}
                  <motion.div 
                    className="relative z-10 px-5 pb-5 space-y-2"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.45 }}
                  >
                    <div className="flex gap-2">
                      <button 
                        onClick={onReplay}
                        className={cn(
                          "flex-1 py-2.5 rounded-xl font-semibold transition-all duration-200 flex items-center justify-center gap-2 text-sm",
                          styles.winModal.secondaryButton.background,
                          styles.winModal.secondaryButton.backgroundHover,
                          styles.winModal.secondaryButton.text
                        )}
                      >
                        <RotateCcw size={15} />
                        Ещё раз
                      </button>
                      <button
                        onClick={shareResult}
                        className={cn(
                          "flex-1 py-2.5 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all duration-200 text-sm",
                          styles.winModal.secondaryButton.background,
                          styles.winModal.secondaryButton.backgroundHover,
                          styles.winModal.secondaryButton.text
                        )}
                      >
                        <Share2 size={15} />
                        Поделиться
                      </button>
                    </div>

                    {/* Telegram: результат в историю (с реф-ссылкой автора) */}
                    {canShareStory() && (
                      <button
                        onClick={() => shareWinStory({
                          stars: calculateStars(),
                          wordsFound: foundWordIds.size,
                          seconds: time,
                          levelName: isDailyMode
                            ? 'Филлворд дня'
                            : isEndlessMode
                              ? `Уровень ${endlessLevel}`
                              : campaignLevel?.name,
                        }, authState.user?._id)}
                        className={cn(
                          "w-full py-2.5 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all duration-200 text-sm",
                          "ui-accent-fill text-white active:opacity-90"
                        )}
                      >
                        <Camera size={15} />
                        Опубликовать в истории
                      </button>
                    )}

                    {/* Admin: кнопка редактирования уровня */}
                    {isAdmin && isEndlessMode && (
                      <button
                        onClick={() => navigateToLevelEditor(endlessLevel)}
                        className={cn(
                          "w-full py-2 rounded-xl font-medium flex items-center justify-center gap-2 transition-colors text-sm",
                          "bg-violet-500/20 hover:bg-violet-500/30 text-violet-400"
                        )}
                      >
                        <Settings2 size={14} />
                        Настроить уровень
                      </button>
                    )}

                    <button 
                      onClick={() => handleBack()}
                      className={cn(
                        "w-full py-2 text-sm font-medium transition-colors",
                        styles.winModal.backLink.text,
                        styles.winModal.backLink.textHover
                      )}
                    >
                      ← {isDailyMode ? 'К выбору режима' : isEndlessMode ? 'К списку уровней' : fromFillwordModule ? 'К филлвордам модуля' : 'К категориям'}
                    </button>
                  </motion.div>
                  </div>
                  <div className={cn("relative z-10 shrink-0 px-5 pt-3 pb-3 border-t border-current/10", styles.winModal.cardGradient)}>
                    {/* Кнопка следующего уровня / назад для daily */}
                    {isDailyMode ? (
                      <button
                        onClick={() => handleBack('win_back')}
                        className={cn(
                          "w-full py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all duration-200",
                          `${styles.winModal.nextLevelButton.enabled} ${styles.winModal.nextLevelButton.enabledShadow} hover:scale-[1.02] active:scale-[0.98]`
                        )}
                      >
                        <span>К выбору режима</span>
                        <ChevronRight size={18} />
                      </button>
                    ) : isEndlessMode ? (
                      (() => {
                        const nextLevel = endlessLevel + 1;
                        const canGoNext = levelModeResult?.nextLevelUnlocked === true;

                        return (
                          <button
                            onClick={() => canGoNext && selectEndlessLevel(nextLevel)}
                            disabled={!canGoNext}
                            className={cn(
                              "w-full py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all duration-200",
                              canGoNext
                                ? `${styles.winModal.nextLevelButton.enabled} ${styles.winModal.nextLevelButton.enabledShadow} hover:scale-[1.02] active:scale-[0.98]`
                                : styles.winModal.nextLevelButton.disabled
                            )}
                          >
                            {canGoNext ? (
                              <>
                                <span>Уровень {nextLevel}</span>
                                <ChevronRight size={18} />
                              </>
                            ) : (
                              <>
                                <Lock size={16} />
                                <span>Нужно найти больше слов</span>
                              </>
                            )}
                          </button>
                        );
                      })()
                    ) : (
                      (() => {
                        const nextSlug = campaignResult?.unlockedLevelSlugs?.[0];
                        if (nextSlug) {
                          return (
                            <button
                              onClick={() => store.selectCategory(nextSlug)}
                              className={cn(
                                "w-full py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all duration-200",
                                `${styles.winModal.nextLevelButton.enabled} ${styles.winModal.nextLevelButton.enabledShadow} hover:scale-[1.02] active:scale-[0.98]`
                              )}
                            >
                              <span>Следующий уровень</span>
                              <ChevronRight size={18} />
                            </button>
                          );
                        }

                        return (
                          <button
                            onClick={() => fromFillwordModule ? goBack() : replaceScreen('levels')}
                            className={cn(
                              "w-full py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all duration-200",
                              `${styles.winModal.nextLevelButton.enabled} ${styles.winModal.nextLevelButton.enabledShadow} hover:scale-[1.02] active:scale-[0.98]`
                            )}
                          >
                            <span>{fromFillwordModule ? 'К филлвордам модуля' : 'К списку уровней'}</span>
                            <ChevronRight size={18} />
                          </button>
                        );
                      })()
                    )}

                    <button type="button" onClick={() => navigate('menu')} className={cn("w-full min-h-11 text-sm font-medium", styles.winModal.backLink.text)}>На главный экран</button>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      {showWinModal && reviewWords && <TextbookFlashcards title="Слова раунда" words={reviewDeck} onClose={() => setReviewWords(false)} />}
    </div>
  );
};

export default GameScreen;
