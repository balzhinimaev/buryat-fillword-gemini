import { canOpenCourseScreen } from './courses/access';
import { isAdditionalCourse } from './courses/activeCourse';
import { activeCourseId } from './courses/activeCourse';
import TelegramReminders from './components/TelegramReminders';
import { activateReferral } from './services/api';
import { TELEGRAM_MODE } from './config/accessMode';
// src/App.tsx
import { AnimatePresence, LazyMotion, domAnimation, m } from 'framer-motion';
import { useGameStore } from './store/gameStore';
import { useMemo, useEffect, useRef, useState, lazy, Suspense } from 'react';
import { ThemeProvider } from './theme/ThemeContext';
import { getTheme } from './theme';
import { TelegramThemeSync } from './components/TelegramThemeSync';
import { ScreenErrorBoundary } from './components/ScreenErrorBoundary';
import { useAuth } from './store/authStore';
import { api, type AnalyticsEventContext } from './services/api';
import { getResumeFirstLevelSlug } from './utils/campaignResume';
import { trackAnalyticsEventsNonBlocking } from './utils/analytics';
import { extractStartAppPayload, parseStartAppIntent } from './utils/startapp';
import { usePushNotifications } from './hooks/usePushNotifications';
import { useTelegram } from './hooks/useTelegram';
import { OFFLINE } from './config/offline';
import { checkApkUpdate, type ApkUpdateInfo } from './services/appUpdate';
import { prefetchData, prefetchScreens } from './services/prefetch';
import { notifyReady, revertToBuiltin, applyOta, type OtaInfo } from './services/otaUpdate';
const syncDictionary = () => import('./services/offlineDict').then(m => m.syncDictionary());
const syncCampaigns = () => import('./services/offlineCampaign').then(m => m.syncCampaigns());
const syncLore = () => import('./services/offlineLore').then(m => m.syncLore());
import { syncCampaignProgress } from './services/offlineSync';
const syncTextbook = () => import('./services/textbook').then(m => m.syncTextbookProgress()).catch(() => {});
import { captureReferralCode, claimPendingReferral } from './services/referral';
import { syncQueue } from './services/contribSync';

// Автопуш локальных правок админ-словаря: только если очередь непуста (сам проверяет сеть/токены).
// Динамический импорт — чтобы не тащить код синка в главный чанк (он нужен только админу).
const pushAdminEditsIfAny = () => {
  import('./services/adminDictSync')
    .then(async (m) => {
      if (await m.hasPendingAdminEdits()) return m.pushAdminQueue();
    })
    .catch(() => {});
};
import { Browser } from '@capacitor/browser';
import { App as CapacitorApp } from '@capacitor/app';
import { Capacitor } from '@capacitor/core';
import { parseVkReturn, consumeWebVkReturn } from './services/vkAuth';

// Screens (lazy-loaded для code splitting)
const MainMenu = lazy(() => import('./courses/CourseMenu'));
const GameCatalogScreen = lazy(() => import('./screens/GameCatalogScreen'));
const GameModeSelectScreen = lazy(() => import('./screens/GameModeSelectScreen'));
const EnglishFillwords = lazy(() => import('./screens/EnglishFillwords'));
const EnglishCatalogEditor = lazy(() => import('./screens/EnglishCatalogEditor'));
const LevelsScreen = lazy(() => import('./screens/LevelsScreen'));
const LevelPackScreen = lazy(() => import('./screens/LevelPackScreen'));
const GameScreen = lazy(() => import('./screens/GameScreen'));
const SettingsScreen = lazy(() => import('./screens/SettingsScreen'));
const ProfileScreen = lazy(() => import('./screens/ProfileScreen'));
const StatsScreen = lazy(() => import('./screens/StatsScreen'));
const LeaderboardScreen = lazy(() => import('./screens/LeaderboardScreen'));
const DictionaryScreen = lazy(() => import('./screens/DictionaryScreen'));
const EnglishBookScreen = lazy(() => import('./learning/book/EnglishBookScreen'));
const TextbookScreen = lazy(() => import('./screens/TextbookScreen').then(m => ({ default: m.TextbookScreen })));
const TextbookLessonScreen = lazy(() => import('./screens/TextbookLessonScreen').then(m => ({ default: m.TextbookLessonScreen })));
const CommunityLoreScreen = lazy(() => import('./screens/CommunityLoreScreen'));
const LoreArticleScreen = lazy(() => import('./screens/LoreArticleScreen'));
const WordDetailScreen = lazy(() => import('./screens/WordDetailScreen'));
const DebugGridScreen = lazy(() => import('./screens/DebugGridScreen'));
const AdminScreen = lazy(() => import('./screens/AdminScreen'));
const AdminCampaignScreen = lazy(() => import('./screens/AdminCampaignScreen'));
const BroadcastScreen = lazy(() => import('./screens/BroadcastScreen'));
const WordContributionScreen = lazy(() => import('./screens/WordContributionScreen'));
const OnboardingScreen = lazy(() => import('./screens/OnboardingScreen'));
const HowToPlayScreen = lazy(() => import('./screens/HowToPlayScreen'));
const AdminLevelEditorScreen = lazy(() => import('./screens/AdminLevelEditorScreen'));
const AdminDailyWordScreen = lazy(() => import('./screens/AdminDailyWordScreen'));
const AdminCampaignMapVariantsScreen = lazy(() => import('./screens/AdminCampaignMapVariantsScreen'));
const AdminDictionaryScreen = lazy(() => import('./screens/AdminDictionaryScreen'));
const AdminVoiceStudioScreen = lazy(() => import('./screens/AdminVoiceStudioScreen'));
const AdminWordReviewScreen = lazy(() => import('./screens/AdminWordReviewScreen'));
const SupportScreen = lazy(() => import('./screens/SupportScreen'));
const AuthScreen = lazy(() => import('./screens/AuthScreen'));

// Плавный fade переход
const pageVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
};

const pageTransition = {
  type: 'tween' as const,
  ease: 'easeOut' as const,
  duration: 0.15,
};

export default function App() {
  const store = useGameStore();
  const { currentScreen, settings } = store.state;
  const {
    loadSettingsFromApi,
    setCampaignResumeSlug,
    setCampaignLandingView,
    setCampaignPreferredModuleId,
    startDailyGame,
    selectCategory,
    navigate,
  } = store;
  const currentTheme = getTheme(settings.theme);
  const { state: authState, refreshUser, vkLogin, login } = useAuth();
  const { isTelegram } = useTelegram();
  const startupFlowCheckedRef = useRef(false);
  const [apkUpdate, setApkUpdate] = useState<ApkUpdateInfo | null>(null);
  const [updDismissed, setUpdDismissed] = useState(false);
  const [otaInfo, setOtaInfo] = useState<OtaInfo | null>(null);
  const [otaPct, setOtaPct] = useState<number | null>(null);
  const [otaError, setOtaError] = useState(false);
  const handleOtaUpdate = async () => {
    if (!otaInfo || otaPct !== null) return;
    setOtaError(false);
    setOtaPct(0);
    try {
      await applyOta(otaInfo, setOtaPct); // set() перезагрузит webview — код ниже обычно не выполнится
    } catch {
      setOtaPct(null);
      setOtaError(true);
    }
  };
  const openApkUpdate = async () => {
    if (!apkUpdate?.apkUrl) return;
    try {
      await Browser.open({ url: apkUpdate.apkUrl });
    } catch {
      window.open(apkUpdate.apkUrl, '_blank');
    }
  };

  // Обновления: подтверждаем рабочий бандл (capgo), проверяем OTA веб-обновление
  // и наличие нового APK. Всё мягко падает в офлайне.
  useEffect(() => {
    (async () => {
      // Сначала подтверждаем, что ТЕКУЩИЙ бандл рабочий (иначе capgo откатит) — и только потом
      // проверяем/применяем новый OTA-бандл. Порядок критичен для защиты от «кирпича».
      await notifyReady();
      // Без OTA-магии: сбрасываем любой ранее применённый OTA-бандл и всегда используем
      // встроенный в APK. Обновления — только через установку нового APK.
      revertToBuiltin();
      prefetchScreens(); // фоновая догрузка чанков экранов (в простое)
      prefetchData(); // прогрев обзора кампаний и первой страницы словаря
      // Баннер обновления APK — только в нативном приложении (в вебе бессмысленно).
      if (Capacitor.isNativePlatform()) {
        checkApkUpdate().then(setApkUpdate).catch(() => {});
      }
      // Веб-возврат VK ID: ?vk_code+vk_device_id в URL → завершаем вход, затем синкаем прогресс.
      const webVk = consumeWebVkReturn();
      if (webVk) {
        void Promise.resolve(vkLogin(webVk)).then(() => {
          if (OFFLINE) syncCampaignProgress().catch(() => {});
        });
      }
      // В офлайн-сборке тихо докачиваем свежий контент (словарь + кампании) и синкаем прогресс
      // (если пользователь уже входил — есть токен) и очередь добавленных слов, при наличии сети.
      if (OFFLINE) {
        syncDictionary().catch(() => {});
        syncCampaigns().catch(() => {});
        syncLore().catch(() => {});
        syncCampaignProgress().catch(() => {});
        syncQueue().catch(() => {});
      }
      pushAdminEditsIfAny();
    })();
  }, []);

  useEffect(() => {
    const sync = () => { void syncTextbook(); if (OFFLINE) void syncCampaignProgress(); };
    sync();
    window.addEventListener('online', sync);
    const interval = window.setInterval(sync, 30_000);
    return () => { window.removeEventListener('online', sync); clearInterval(interval); };
  }, [authState.user?._id, authState.isAuthenticated]);

  // Появилась сеть — повторяем фоновую синхронизацию всего офлайн-накопленного.
  useEffect(() => {
    if (!OFFLINE) return;
    const onOnline = () => {
      syncDictionary().catch(() => {});
      syncCampaigns().catch(() => {});
      syncLore().catch(() => {});
      syncCampaignProgress().catch(() => {});
      syncQueue().catch(() => {});
    };
    window.addEventListener('online', onOnline);
    return () => window.removeEventListener('online', onOnline);
  }, []);

  // Правки админ-словаря пушим при появлении сети в любой сборке (и веб, и натив).
  useEffect(() => {
    window.addEventListener('online', pushAdminEditsIfAny);
    return () => window.removeEventListener('online', pushAdminEditsIfAny);
  }, []);

  // VK OAuth deep-link: ru.burlive.app://vk?code=... → завершаем вход.
  useEffect(() => {
    const subPromise = CapacitorApp.addListener('appUrlOpen', async ({ url }) => {
      const ret = parseVkReturn(url);
      if (!ret) return;
      try { await Browser.close(); } catch { /* ignore */ }
      await Promise.resolve(vkLogin(ret));
      // после входа синкаем офлайн-прогресс в аккаунт
      if (OFFLINE) syncCampaignProgress().catch(() => {});
    });
    return () => { subPromise.then((s) => s.remove()).catch(() => {}); };
  }, [vkLogin]);

  const startAppIntent = useMemo(() => {
    const telegramStartParam = window.Telegram?.WebApp?.initDataUnsafe?.start_param ?? null;
    const raw = extractStartAppPayload({
      search: window.location.search,
      telegramStartParam,
    });
    return parseStartAppIntent(raw);
  }, []);

  const startupAnalyticsCtx = useMemo<AnalyticsEventContext>(() => {
    let source: AnalyticsEventContext['source'] = startAppIntent ? 'startapp' : 'unknown';
    let campaignId: string | undefined;

    try {
      const params = new URLSearchParams(window.location.search);
      const sourceParam = (params.get('source') || '').trim();
      const campaignParam = (params.get('campaign_id') || params.get('campaignId') || '').trim();

      if (sourceParam === 'menu' || sourceParam === 'startapp' || sourceParam === 'broadcast' || sourceParam === 'push' || sourceParam === 'unknown') {
        source = sourceParam;
      }

      if (campaignParam) {
        campaignId = campaignParam;
      }
    } catch {
      // ignore malformed query string
    }

    return {
      source,
      campaignId,
      startappIntent: startAppIntent?.type,
      platform: 'web',
    };
  }, [startAppIntent]);

  // Запрашиваем push-permission после завершения онбординга
  usePushNotifications(authState.isAuthenticated && authState.onboardingCompleted);

  // Загружаем настройки с сервера после авторизации
  useEffect(() => {
    if (authState.isAuthenticated && !authState.isLoading) {
      loadSettingsFromApi();
    }
  }, [authState.isAuthenticated, authState.isLoading, loadSettingsFromApi]);

  // Рефералка: захват кода на старте, claim после авторизации + тост о бонусе
  const [refBonusXp, setRefBonusXp] = useState<number | null>(null);
  useEffect(() => { captureReferralCode(); }, []);
  useEffect(() => {
    if (authState.isAuthenticated && !authState.isLoading) {
      void claimPendingReferral(authState.user?._id).then((xp) => {
        if (xp > 0) {
          setRefBonusXp(xp);
          setTimeout(() => setRefBonusXp(null), 7000);
        }
      }).then(() => isAdditionalCourse() ? undefined : activateReferral()).catch(() => {});
    }
  }, [authState.isAuthenticated, authState.isLoading, authState.user?._id]);

  // Базовый heartbeat активности при входе в приложение
  useEffect(() => {
    if (!authState.isAuthenticated || authState.isLoading) return;

    let cancelled = false;

    const shouldMarkReactivationOpened =
      startupAnalyticsCtx.source === 'broadcast'
      || startupAnalyticsCtx.source === 'push'
      || (startupAnalyticsCtx.campaignId?.toLowerCase().startsWith('reactiv_') ?? false);

    trackAnalyticsEventsNonBlocking([
      {
        eventName: 'app_open',
        ctx: startupAnalyticsCtx,
      },
      ...(shouldMarkReactivationOpened
        ? [{ eventName: 'reactivation_opened' as const, ctx: startupAnalyticsCtx }]
        : []),
    ]);

    (async () => {
      try {
        await api.trackActivity('app_open');
        if (!cancelled) {
          void refreshUser();
        }
      } catch {
        // non-blocking
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [authState.isAuthenticated, authState.isLoading, refreshUser, startupAnalyticsCtx]);

  // Определяем нужно ли показывать онбординг
  const shouldShowOnboarding = useMemo(() => {
    // Показываем онбординг если:
    // 1. Пользователь авторизован
    // 2. Это новый пользователь ИЛИ онбординг не завершён
    if (!authState.isAuthenticated || authState.isLoading) {
      return false;
    }
    return authState.isNewUser || !authState.onboardingCompleted;
  }, [authState.isAuthenticated, authState.isLoading, authState.isNewUser, authState.onboardingCompleted]);

  // Если пользователь разлогинился — сбрасываем флаги стартовой маршрутизации
  useEffect(() => {
    if (!authState.isAuthenticated) {
      startupFlowCheckedRef.current = false;
      setCampaignResumeSlug(null);
      setCampaignPreferredModuleId(null);
    }
  }, [authState.isAuthenticated, setCampaignResumeSlug, setCampaignPreferredModuleId]);

  // Startup routing:
  // 1) deep-link startapp (daily/resume/module)
  // 2) fallback resume-first-flow
  useEffect(() => {
    if (!authState.isAuthenticated || authState.isLoading) return;
    if (shouldShowOnboarding) return;
    if (startupFlowCheckedRef.current) return;

    startupFlowCheckedRef.current = true;
    let isMounted = true;

    (async () => {
      let resumeSlug: string | null = null;

      // Native offline startup lands on Today; explicit deep links still take priority.
      if (OFFLINE && !startAppIntent) return;

      try {
        const overview = await api.getCampaignOverview();
        if (!isMounted) return;

        resumeSlug = getResumeFirstLevelSlug(overview);
        setCampaignResumeSlug(resumeSlug);
      } catch {
        // Silent fail: стартовый flow не должен ломать запуск приложения
      }

      if (!isMounted) return;

      if (startAppIntent?.type === 'daily') {
        setCampaignLandingView(null);
        setCampaignPreferredModuleId(null);

        if (!settings.hasSeenHowTo) {
          navigate('howto');
          return;
        }

        startDailyGame();
        return;
      }

      if (startAppIntent?.type === 'module') {
        setCampaignLandingView('modules');
        setCampaignPreferredModuleId(startAppIntent.moduleId);
        navigate('levels');
        return;
      }

      if (startAppIntent?.type === 'resume') {
        if (!settings.hasSeenHowTo) {
          navigate('howto');
          return;
        }

        if (resumeSlug) {
          setCampaignLandingView(null);
          setCampaignPreferredModuleId(null);
          setCampaignResumeSlug(null);
          selectCategory(resumeSlug);
          return;
        }

        navigate('gameMode');
        return;
      }

      // Keep Today visible; the primary action offers the saved campaign level.
    })();

    return () => {
      isMounted = false;
    };
  }, [
    authState.isAuthenticated,
    authState.isLoading,
    shouldShowOnboarding,
    settings.hasSeenHowTo,
    startAppIntent,
    setCampaignResumeSlug,
    setCampaignLandingView,
    setCampaignPreferredModuleId,
    startDailyGame,
    selectCategory,
    navigate,
  ]);

  // Определяем какой экран показывать
  const effectiveScreen = useMemo(() => {
    if (authState.isCheckingSession && !authState.isAuthenticated) {
      return 'authLoading';
    }

    if (!authState.isAuthenticated) {
      return 'auth';
    }

    if (shouldShowOnboarding) {
      return 'onboarding';
    }

    return currentScreen;
  }, [
    authState.isAuthenticated,
    authState.isCheckingSession,
    shouldShowOnboarding,
    currentScreen,
  ]);

  const [, redrawCatalog] = useState(0);
  const english = activeCourseId() === 'en-ru';
  useEffect(() => {
    if (!english || !['menu', 'gameCatalog', 'gameMode', 'levels', 'fillwordModules', 'fillwordTopics', 'textbook'].includes(effectiveScreen)) return;
    let active = true;
    let stop: (() => void) | undefined;
    void import('./courses/fillwords/sync').then(({ followCatalog }) => {
      if (active) stop = followCatalog(() => redrawCatalog(n => n + 1));
    });
    return () => { active = false; stop?.(); };
  }, [effectiveScreen, english]);

  const screenResetKey = effectiveScreen === 'wordDetail'
    ? `wordDetail:${store.state.selectedWordId ?? ''}` : effectiveScreen;

  // Прокручиваем страницу вверх при переходе на новый экран
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [screenResetKey]);

  // Определяем фон в зависимости от темы
  // Каждый экран может устанавливать свой собственный фон поверх этого
  const screenBackground = useMemo(() => {
    return currentTheme.backgrounds.primary;
  }, [currentTheme]);

  const webNarrowScreens = new Set([
    'auth',
    'authLoading',
    'settings',
    'support',
    'onboarding',
    'howto',
  ]);

  const isWebNarrow = !isTelegram && webNarrowScreens.has(effectiveScreen);

  const renderScreen = () => {
    if (!canOpenCourseScreen(effectiveScreen)) return <div className="p-6 space-y-4"><p>Этот раздел относится к бурятскому курсу. Выберите его в «Мои курсы».</p><button className="ui-primary px-4 py-3 rounded-xl" onClick={() => store.navigate('menu')}>К моим курсам</button></div>;
    switch (effectiveScreen) {
      case 'authLoading':
        return (
          <div className={`min-h-[100dvh] flex items-center justify-center text-sm ${currentTheme.text.muted}`}>
            Проверяем сессию…
          </div>
        );
      case 'auth':
        if (TELEGRAM_MODE) return (
          <div className={`min-h-[100dvh] flex flex-col items-center justify-center gap-4 p-6 text-center ${currentTheme.text.primary}`}>
            <h1 className="text-xl font-semibold">Вход через Telegram</h1>
            <p>{authState.error ? 'Не удалось войти через Telegram. Попробуйте ещё раз или заново откройте игру из бота.' : 'Откройте игру кнопкой мини-приложения в Telegram-боте — вход произойдёт автоматически.'}</p>
            {isTelegram && <button className="rounded-xl bg-amber-500 px-5 py-3 text-stone-950" disabled={authState.isLoading} onClick={() => void login()}>{authState.isLoading ? 'Входим…' : 'Повторить вход'}</button>}
          </div>
        );
        return <AuthScreen onTrialComplete={() => store.updateSettings({ hasSeenHowTo: true }, { localOnly: true })} />;
      case 'onboarding':
        return <OnboardingScreen store={store} />;
      case 'howto':
        return <HowToPlayScreen store={store} />;
      case 'menu':
        return <MainMenu store={store} />;
      case 'gameCatalog':
        return <GameCatalogScreen store={store} />;
      case 'gameMode':
        return <GameModeSelectScreen store={store} />;
      case 'englishCatalogEditor':
        return english && authState.user?.role === 'admin' ? <EnglishCatalogEditor key={authState.user._id} onBack={store.goBack} /> : <MainMenu store={store} />;
      case 'fillwordModules':
      case 'fillwordTopics':
      case 'levels':
        if (activeCourseId() === 'en-ru') return <EnglishFillwords store={store} canEdit={authState.user?.role === 'admin'} />;
        return <LevelsScreen store={store} />;
      case 'levelPack':
        return <LevelPackScreen store={store} />;
      case 'game':
        return <GameScreen store={store} />;
      case 'settings':
        return <SettingsScreen store={store} />;
      case 'profile':
        return <ProfileScreen store={store} />;
      case 'stats':
        return <StatsScreen store={store} />;
      case 'leaderboard':
        return <LeaderboardScreen store={store} />;
      case 'textbook':
        return activeCourseId() === 'en-ru' ? <EnglishBookScreen store={store} /> : <TextbookScreen store={store} />;
      case 'bookAudio':
      case 'courseGoal':
      case 'bookChapter':
        return <EnglishBookScreen store={store} />;
      case 'textbookLesson':
        return <TextbookLessonScreen store={store} />;
      case 'community':
        return <CommunityLoreScreen store={store} />;
      case 'loreArticle':
        return <LoreArticleScreen store={store} />;
      case 'dictionary':
        return <DictionaryScreen store={store} />;
      case 'wordDetail':
        return <WordDetailScreen store={store} />;
      case 'debug':
        return <DebugGridScreen store={store} />;
      case 'admin':
        return <AdminScreen store={store} />;
      case 'adminCampaign':
        return <AdminCampaignScreen store={store} />;
      case 'broadcast':
        return <BroadcastScreen store={store} />;
      case 'contribute':
        return <WordContributionScreen store={store} />;
      case 'adminLevelEditor':
        return <AdminLevelEditorScreen store={store} />;
      case 'adminDailyWord':
        return <AdminDailyWordScreen store={store} />;
      case 'adminCampaignMaps':
        return <AdminCampaignMapVariantsScreen store={store} />;
      case 'adminDictionary':
        return <AdminDictionaryScreen store={store} />;
      case 'adminVoiceStudio':
        return <AdminVoiceStudioScreen store={store} />;
      case 'adminWordReview':
        return <AdminWordReviewScreen store={store} />;
      case 'support':
        return <SupportScreen store={store} />;
      default:
        return <MainMenu store={store} />;
    }
  };

  return (
    <ThemeProvider themeId={settings.theme}>
      {/* Синхронизация темы с оболочкой Telegram */}
      <TelegramThemeSync themeId={settings.theme} screen={currentScreen} />
      
      <div 
        className={`min-h-[100dvh] w-full ${isTelegram ? 'max-w-md shadow-2xl' : `${isWebNarrow ? 'max-w-2xl' : 'max-w-6xl'} px-0 md:px-4 lg:px-6`} mx-auto overflow-hidden relative transition-colors duration-150 ease-out ${screenBackground}`}
      >
        {refBonusXp !== null && (
          <div className="w-full flex items-center gap-2 py-2 px-3 bg-amber-500 text-white text-sm font-semibold">
            <span className="flex-1 text-center">🎁 +{refBonusXp} XP — бонус за вход по приглашению!</span>
            <button
              type="button"
              onClick={() => setRefBonusXp(null)}
              aria-label="Скрыть"
              className="px-2 opacity-80 hover:opacity-100"
            >
              ✕
            </button>
          </div>
        )}

        {otaInfo && (
          <div className="w-full py-2 px-3 bg-emerald-600 text-white text-sm font-medium">
            {otaPct === null ? (
              <div className="flex items-center gap-2">
                <span className="flex-1 text-center">
                  {otaError
                    ? '⚠️ Не удалось обновить — попробуйте ещё раз'
                    : `🔄 Доступно обновление ${otaInfo.version}`}
                </span>
                <button
                  type="button"
                  onClick={handleOtaUpdate}
                  className="px-3 py-1 rounded-lg bg-white/25 font-semibold hover:bg-white/35"
                >
                  Обновить
                </button>
                <button
                  type="button"
                  onClick={() => setOtaInfo(null)}
                  aria-label="Скрыть"
                  className="px-2 opacity-80 hover:opacity-100"
                >
                  ✕
                </button>
              </div>
            ) : (
              <div>
                <div className="text-center mb-1">Обновление… {otaPct}%</div>
                <div className="h-1.5 bg-white/25 rounded-full overflow-hidden">
                  <div className="h-full bg-white transition-all duration-200" style={{ width: `${otaPct}%` }} />
                </div>
              </div>
            )}
          </div>
        )}

        {apkUpdate?.available && !updDismissed && (
          <div className="w-full flex items-center gap-2 py-2 px-3 bg-amber-500 text-white text-sm font-medium">
            <button type="button" onClick={openApkUpdate} className="flex-1 text-center underline-offset-2">
              🔄 Доступно обновление {apkUpdate.versionName} — скачать APK
            </button>
            <button
              type="button"
              onClick={() => setUpdDismissed(true)}
              aria-label="Скрыть"
              className="px-2 opacity-80 hover:opacity-100"
            >
              ✕
            </button>
          </div>
        )}
        <LazyMotion features={domAnimation}><AnimatePresence mode="wait">
          <m.div
            key={effectiveScreen}
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={pageTransition}
            className={`min-h-[100dvh] ${isTelegram ? '' : 'md:my-4 md:rounded-3xl md:shadow-2xl md:border md:border-stone-200/60 dark:md:border-stone-700/60 overflow-hidden'}`}
          >
            <ScreenErrorBoundary resetKey={screenResetKey} onGoHome={() => navigate('menu')}>
              <Suspense
                fallback={(
                  <div className={`min-h-[100dvh] flex items-center justify-center text-sm ${currentTheme.text.muted}`}>
                    Загрузка…
                  </div>
                )}
              >
                {renderScreen()}
              </Suspense>
            </ScreenErrorBoundary>
          </m.div>
        </AnimatePresence></LazyMotion>
      </div>
      <TelegramReminders hidden={effectiveScreen !== 'menu'} />
    </ThemeProvider>
  );
}
