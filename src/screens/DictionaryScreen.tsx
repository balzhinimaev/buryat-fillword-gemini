import { supportsWordCommunity } from '../courses/access';
// src/screens/DictionaryScreen.tsx
import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Search, Check, ArrowLeft, Loader2, RefreshCw, ChevronDown, ChevronRight, Mic, Square, X } from 'lucide-react';
import { cn } from '../utils/cn';
import { StickyHeader } from '../components/StickyHeader';
import { useTheme } from '../theme/ThemeContext';
import { useBackButton } from '../hooks/useTelegram';
import type { GameStore } from '../store/gameStore';
import { getCategories, getWords, uploadWordAudio, type ApiCategory, type ApiWord } from '../services/api';
import { useAuth } from '../store/authStore';
import { hintOf, useGameLang } from '../services/gameLang';
import { useLibraryView } from '../hooks/useLibraryView';
import { courseStorageKey } from '../services/courseStorage';
import { progressKey, PROGRESS_OWNER_EVENT } from '../services/progressStorage';
import { WaveAudioButton } from '../components/WaveAudioButton';

const WORDS_PER_PAGE = 50;

interface DictionaryScreenProps {
  store: GameStore;
}

/**
 * Быстрая запись озвучки из списка словаря (админ/модератор):
 * тап 🎙 — запись, тап ⏹ — предпрослушка, ✓ — загрузка (сразу становится
 * озвучкой слова), ✕ — отмена. Массовая озвучка без захода в карточки.
 */
const QuickRecord: React.FC<{
  wordId: string;
  hasAudio: boolean;
  isDark: boolean;
  onSaved: (audioUrl: string | null) => void;
}> = ({ wordId, hasAudio, isDark, onSaved }) => {
  const [phase, setPhase] = useState<'idle' | 'rec' | 'preview' | 'saving'>('idle');
  const [preview, setPreview] = useState<{ blob: Blob; url: string } | null>(null);
  const recRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  useEffect(() => () => {
    recRef.current?.stream.getTracks().forEach((t) => t.stop());
    if (preview) URL.revokeObjectURL(preview.url);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const start = async (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mime = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg']
        .find((m) => typeof MediaRecorder !== 'undefined' && MediaRecorder.isTypeSupported(m)) || '';
      const rec = new MediaRecorder(stream, mime ? { mimeType: mime } : undefined);
      chunksRef.current = [];
      rec.ondataavailable = (ev) => ev.data.size && chunksRef.current.push(ev.data);
      rec.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        const blob = new Blob(chunksRef.current, { type: rec.mimeType || 'audio/webm' });
        if (blob.size > 200) {
          setPreview({ blob, url: URL.createObjectURL(blob) });
          setPhase('preview');
        } else {
          setPhase('idle');
        }
      };
      recRef.current = rec;
      rec.start();
      setPhase('rec');
    } catch {
      setPhase('idle');
    }
  };

  const stop = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (recRef.current?.state === 'recording') recRef.current.stop();
  };

  const save = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!preview) return;
    setPhase('saving');
    try {
      const ext = preview.blob.type.includes('mp4') ? 'm4a' : preview.blob.type.includes('ogg') ? 'ogg' : 'webm';
      const updated = await uploadWordAudio(wordId, preview.blob, 'word', `rec.${ext}`);
      onSaved(updated.audioUrl ?? null);
      URL.revokeObjectURL(preview.url);
      setPreview(null);
      setPhase('idle');
    } catch {
      setPhase('preview');
    }
  };

  const cancel = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (preview) URL.revokeObjectURL(preview.url);
    setPreview(null);
    setPhase('idle');
  };

  const btn = 'w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 transition active:scale-95';

  if (phase === 'rec') {
    return (
      <button type="button" onClick={stop} aria-label="Остановить запись"
        className={cn(btn, 'bg-red-500 text-white animate-pulse')}>
        <Square size={12} />
      </button>
    );
  }

  if (phase === 'preview' && preview) {
    return (
      <span className="flex items-center gap-1 flex-shrink-0" onClick={(e) => e.stopPropagation()}>
        <WaveAudioButton src={preview.url} size="sm" />
        <button type="button" onClick={save} aria-label="Сохранить озвучку"
          className={cn(btn, 'bg-emerald-500 text-white')}>
          <Check size={13} />
        </button>
        <button type="button" onClick={cancel} aria-label="Отменить"
          className={cn(btn, isDark ? 'bg-stone-700 text-stone-300' : 'bg-stone-200 text-stone-500')}>
          <X size={13} />
        </button>
      </span>
    );
  }

  if (phase === 'saving') {
    return (
      <span className={cn(btn, 'flex-shrink-0')}>
        <Loader2 size={13} className="animate-spin text-amber-500" />
      </span>
    );
  }

  return (
    <button type="button" onClick={start}
      aria-label={hasAudio ? 'Перезаписать озвучку' : 'Записать озвучку'}
      title={hasAudio ? 'Перезаписать озвучку' : 'Записать озвучку'}
      className={cn(
        btn,
        hasAudio
          ? isDark ? 'bg-white/[0.06] text-stone-500' : 'bg-stone-100 text-stone-400'
          : isDark ? 'bg-amber-500/15 text-amber-400' : 'bg-amber-100 text-amber-600',
      )}>
      <Mic size={13} />
    </button>
  );
};

const EMPTY_WORDS: ApiWord[] = [];
const EMPTY_CATEGORIES: ApiCategory[] = [];

export const DictionaryScreen: React.FC<DictionaryScreenProps> = ({ store }) => {
  const [, refresh] = useState(0);
  useEffect(() => {
    const changed = () => refresh(value => value + 1);
    window.addEventListener(PROGRESS_OWNER_EVENT, changed);
    return () => window.removeEventListener(PROGRESS_OWNER_EVENT, changed);
  }, []);
  const scope = progressKey(courseStorageKey('dictionary'));
  return <DictionaryView key={scope} store={store} />;
};

const DictionaryView: React.FC<DictionaryScreenProps> = ({ store }) => {
  const language = useGameLang(); // перерисовка подсказок при смене языка
  const { state, goBack, navigateToWord } = store;
  const { stats } = state;
  const learned = useMemo(() => new Set(stats.learnedWords.map(word => word.trim().toUpperCase())), [stats.learnedWords]);
  const { theme, isDark } = useTheme();

  useBackButton(() => goBack());

  // UI state
  const [view, updateView] = useLibraryView('dictionary', {
    query: '', category: '', learned: 0, expanded: '', limit: WORDS_PER_PAGE, anchor: '',
  });
  const searchQuery = view.query;
  const selectedCategory = view.category || null;
  const showLearnedOnly = view.learned === 1;
  const expandedWordId = view.expanded;
  const visibleLimit = Math.max(WORDS_PER_PAGE, Math.min(10_000, Math.floor(view.limit)));
  const pending = useRef(view.anchor);
  const rows = useRef(new Map<string, HTMLButtonElement>());
  const changeFilters = (patch: Partial<typeof view>) => {
    pending.current = '';
    updateView({ ...patch, anchor: '', limit: WORDS_PER_PAGE });
  };
  const searchRef = useRef<HTMLInputElement>(null);
  const query = searchQuery.trim().toLocaleLowerCase();
  const filtering = Boolean(query || showLearnedOnly);
  const searchUnloaded = filtering && (!showLearnedOnly || learned.size > 0);
  const hasFilters = filtering || selectedCategory !== null;

  // API data
  const [categories, setApiCategories] = useState<ApiCategory[] | null | undefined>(null);
  const apiCategories = categories ?? EMPTY_CATEGORIES;
  const { state: authState } = useAuth();
  const canRecordAudio = authState.user?.role === 'moderator' || authState.user?.role === 'admin';
  const [page, setPage] = useState<{ category: string | null; words: ApiWord[]; total: number; error: string | null; moreError?: boolean } | null>(null);
  const [retryKey, setRetryKey] = useState(0);
  const activePage = page?.category === selectedCategory ? page : null;
  const words = activePage?.words ?? EMPTY_WORDS;
  const totalWords = activePage?.total ?? 0;
  const loading = !activePage;
  const hasUnloaded = words.length < totalWords;
  const loadingMore = Boolean(activePage && !activePage.moreError && hasUnloaded && (searchUnloaded || (!filtering && words.length < visibleLimit)));
  const error = activePage?.error ?? null;

  // Fetch categories on mount
  useEffect(() => {
    let current = true;
    getCategories()
      .then(cats => { if (current) setApiCategories(cats.filter(c => c.isActive)); })
      .catch(() => { if (current) setApiCategories(undefined); });
    return () => { current = false; };
  }, []);

  // Fetch words
  const fetchWords = useCallback(async (categoryId: string | null, offset = 0, limit = WORDS_PER_PAGE) => {
    const params: {
      status: 'verified';
      limit: number;
      offset: number;
      categoryId?: string;
    } = {
      status: 'verified',
      limit,
      offset,
    };
    if (categoryId) params.categoryId = categoryId;

    return getWords(params);
  }, []);

  // Each response belongs to a category; changing it never displays stale data.
  useEffect(() => {
    let cancelled = false;
    fetchWords(selectedCategory)
      .then(res => {
        if (!cancelled) setPage({ category: selectedCategory, words: res.words, total: res.total, error: null });
      })
      .catch((err: unknown) => {
        if (!cancelled) setPage({ category: selectedCategory, words: [], total: 0, error: err instanceof Error ? err.message : 'Ошибка загрузки' });
      });
    return () => { cancelled = true; };
  }, [selectedCategory, fetchWords, retryKey]);

  useEffect(() => {
    if (!activePage || !loadingMore) return;
    let current = true;
    fetchWords(activePage.category, activePage.words.length, filtering ? 200 : WORDS_PER_PAGE)
      .then(result => {
        if (!current) return;
        setPage(previous => previous === activePage ? {
          ...previous,
          words: [...previous.words, ...result.words],
          total: result.words.length ? result.total : previous.words.length,
        } : previous);
      })
      .catch(() => {
        if (current) setPage(previous => previous === activePage ? { ...previous, moreError: true } : previous);
      });
    return () => { current = false; };
  }, [activePage, fetchWords, filtering, loadingMore]);

  const handleRetry = useCallback(() => {
    setPage(null);
    setRetryKey(key => key + 1);
  }, []);

  // Client-side filtering (search + learned)
  const filteredWords = useMemo(() => {
    void language;
    let result = words;

    if (showLearnedOnly) {
      result = result.filter(w => learned.has(w.bur.trim().toUpperCase()));
    }

    if (query) {
      result = result.filter(
        w => w.bur.toLowerCase().includes(query) || w.ru.toLowerCase().includes(query) || hintOf(w).toLowerCase().includes(query)
      );
    }

    return result;
  }, [words, showLearnedOnly, query, learned, language]);

  // Group by categories
  const wordsByCategory = useMemo(() => {
    const visible = filteredWords.slice(0, visibleLimit);
    if (selectedCategory) {
      const cat = apiCategories.find(c => c._id === selectedCategory);
      return [{ category: cat ?? null, words: visible }];
    }

    const categoryMap = new Map(apiCategories.map(c => [c._id, c]));
    const grouped = new Map<string, ApiWord[]>();
    const uncategorized: ApiWord[] = [];

    for (const word of visible) {
      if (word.categoryId && categoryMap.has(word.categoryId)) {
        const arr = grouped.get(word.categoryId) || [];
        arr.push(word);
        grouped.set(word.categoryId, arr);
      } else {
        uncategorized.push(word);
      }
    }

    const result: { category: ApiCategory | null; words: ApiWord[] }[] = [];

    for (const cat of apiCategories) {
      const catWords = grouped.get(cat._id);
      if (catWords && catWords.length > 0) {
        result.push({ category: cat, words: catWords });
      }
    }

    if (uncategorized.length > 0) {
      result.push({ category: null, words: uncategorized });
    }

    return result;
  }, [selectedCategory, filteredWords, apiCategories, visibleLimit]);

  // Wait for the saved window (or the existing full-search scan), never chase an
  // absent anchor with extra pages. Two frames run after App's screen reset.
  useEffect(() => {
    if (!pending.current || categories === null) return;
    const missingCategory = selectedCategory && categories && !categories.some(cat => cat._id === selectedCategory);
    if (!missingCategory && (loading || loadingMore || error || activePage?.moreError)) return;
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => {
        if (!pending.current) return;
        const target = !missingCategory && rows.current.get(pending.current);
        const element = target || searchRef.current;
        pending.current = '';
        element?.focus({ preventScroll: true });
        element?.scrollIntoView({ block: 'center', behavior: 'instant' });
        updateView({ anchor: '', ...(missingCategory ? { category: '', expanded: '' } : {}) });
      });
    });
    return () => cancelAnimationFrame(frame);
  }, [categories, loading, loadingMore, error, activePage, selectedCategory, updateView]);

  function resetFilters() {
    changeFilters({ query: '', category: '', learned: 0 });
    searchRef.current?.focus();
  }

  return (
    <div className="ui-page min-h-[100dvh]">
      <StickyHeader title="Словарь" onBack={goBack} />
      <header className="ui-header border-b pt-[max(1rem,env(safe-area-inset-top))]">
        <div className="max-w-2xl mx-auto px-4 pb-5">
          <div className="flex items-center gap-3 mb-4">
            <button type="button" onClick={goBack} aria-label="Назад" className="ui-secondary border min-w-11 h-11 grid place-items-center rounded-xl"><ArrowLeft size={20} /></button>
            <div className="min-w-0">
              <h1 className="ui-text text-2xl font-semibold">Словарь</h1>
              <p className="ui-dimmed text-sm">Выучено слов · {learned.size}</p>
            </div>
          </div>
          <div className="relative mb-3">
            <Search size={19} aria-hidden className="ui-dimmed absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input ref={searchRef} type="text" aria-label="Поиск по слову или переводу" placeholder="Слово или перевод" value={searchQuery}
              onFocus={() => { if (pending.current) { pending.current = ''; updateView({ anchor: '' }); } }}
              onChange={event => { changeFilters({ query: event.target.value }); }}
              className="w-full min-h-12 pl-10 pr-12 rounded-xl" />
            {searchQuery && <button type="button" aria-label="Очистить поиск" onClick={() => { changeFilters({ query: '' }); searchRef.current?.focus(); }}
              className="absolute right-0 inset-y-0 w-11 grid place-items-center ui-dimmed"><X size={18} /></button>}
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" aria-pressed={showLearnedOnly} onClick={() => { changeFilters({ learned: showLearnedOnly ? 0 : 1 }); }}
              className={cn('inline-flex gap-2 items-center min-h-11 px-3 rounded-xl border text-sm font-medium', showLearnedOnly ? 'ui-primary' : 'ui-secondary')}>
              <Check size={16} aria-hidden />Выученные
            </button>
            {apiCategories.length > 0 && <select aria-label="Категория слов" value={selectedCategory ?? ''}
              onChange={event => { changeFilters({ category: event.target.value }); }}
              className="ui-secondary flex-1 min-w-32 max-w-full min-h-11 px-2 rounded-xl border text-sm">
              <option value="">Все категории</option>
              {apiCategories.map(cat => <option key={cat._id} value={cat._id}>{cat.name}</option>)}
            </select>}
          </div>
        </div>
      </header>
      <main className="max-w-2xl mx-auto px-4 py-5 pb-24">
        <p role="status" className="ui-dimmed mb-3 text-sm">
          {loading ? 'Загружаем слова…' : loadingMore && filtering ? 'Ищем по всему словарю…'
            : activePage?.moreError && filtering ? 'Поиск прерван' : error ? '' : filtering ? `Найдено слов · ${filteredWords.length}` : `Слов в списке · ${totalWords}`}
        </p>
        {/* Loading state */}
        {loading && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-2">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className={cn(
                  'rounded-2xl px-3 py-3 flex items-center gap-3 animate-pulse border',
                  isDark ? 'bg-white/[0.05] border-white/[0.05]' : 'bg-white/80 border-stone-200/50',
                )}
                style={{ animationDelay: `${i * 90}ms` }}
              >
                <div className={cn('w-9 h-9 rounded-xl flex-shrink-0', isDark ? 'bg-white/10' : 'bg-stone-200/80')} />
                <div className="flex-1 space-y-2">
                  <div className={cn('h-3 rounded-full', isDark ? 'bg-white/10' : 'bg-stone-200/80')} style={{ width: `${45 + (i % 3) * 15}%` }} />
                  <div className={cn('h-2 rounded-full', isDark ? 'bg-white/[0.07]' : 'bg-stone-200/60')} style={{ width: `${30 + (i % 4) * 10}%` }} />
                </div>
              </div>
            ))}
          </motion.div>
        )}

        {/* Error state */}
        {!loading && error && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center h-64 text-center"
          >
            <div className={cn("w-20 h-20 rounded-full flex items-center justify-center mb-4", theme.backgrounds.card)}>
              <BookOpen size={40} className={theme.text.muted} />
            </div>
            <h3 className={cn("text-lg font-semibold mb-2", theme.text.secondary)}>
              Ошибка загрузки
            </h3>
            <p className={cn("mb-4 text-sm", theme.text.muted)}>
              {error}
            </p>
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={handleRetry}
              className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-xl font-medium text-sm transition-colors",
                isDark ? "bg-white/10 text-white hover:bg-white/20" : "bg-stone-100 text-stone-700 hover:bg-stone-200"
              )}
            >
              <RefreshCw size={16} />
              Повторить
            </motion.button>
          </motion.div>
        )}

        {/* Empty state */}
        {!loading && !error && !loadingMore && !activePage?.moreError && filteredWords.length === 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center h-64 text-center"
          >
            <div className={cn("w-20 h-20 rounded-full flex items-center justify-center mb-4", theme.backgrounds.card)}>
              <BookOpen size={40} className={theme.text.muted} />
            </div>
            <h3 className={cn("text-lg font-semibold mb-2", theme.text.secondary)}>
              {showLearnedOnly && !learned.size ? 'Пока нет выученных слов' : 'Слов не найдено'}
            </h3>
            <p className={theme.text.muted}>
              {showLearnedOnly && !learned.size ? 'Найди слово в игре три раза, и оно появится здесь.' : hasFilters ? 'Попробуй другой запрос или сбрось фильтры.' : 'Список пока пуст.'}
            </p>
            {hasFilters && <button type="button" onClick={resetFilters} className="ui-secondary border mt-4 px-4 min-h-11 rounded-xl">Сбросить фильтры</button>}
          </motion.div>
        )}

        {/* Words list */}
        {!loading && !error && filteredWords.length > 0 && (
          <div className="space-y-1.5">
            {wordsByCategory.map(({ category, words: catWords }, groupIdx) => (
              <React.Fragment key={category?._id ?? 'uncategorized'}>
                {/* Category divider — compact inline separator */}
                {!selectedCategory && (
                  <div className={cn("flex items-center gap-2.5 px-1", groupIdx > 0 ? 'pt-3 pb-1' : 'pb-1')}>
                    <span className="text-sm">{category?.emoji ?? '📝'}</span>
                    <span className={cn("text-[11px] font-semibold uppercase tracking-wide", theme.text.muted)}>
                      {category?.name ?? 'Другое'}
                    </span>
                    <div className={cn("flex-1 h-px", isDark ? "bg-white/[0.08]" : "bg-stone-200/80")} />
                    <span className={cn("text-[10px] tabular-nums", theme.text.dimmed)}>
                      {catWords.length}
                    </span>
                  </div>
                )}

                {/* Word cards */}
                {catWords.map(word => {
                  const isLearned = learned.has(word.bur.trim().toUpperCase());
                  const isExpanded = expandedWordId === word._id;

                  const hasExample = word.exampleBur || word.exampleRu;
                  const hasPronunciation = !!word.pronunciation;
                  const hasSynonyms = word.synonyms && word.synonyms.length > 0;
                  const hasAntonyms = word.antonyms && word.antonyms.length > 0;
                  const hasDialect = !!word.dialectId?.name;
                  const hasPartOfSpeech = !!word.partOfSpeechId?.name;
                  const hasExtra = hasExample || hasPronunciation || hasSynonyms || hasAntonyms || hasDialect || hasPartOfSpeech;

                  return (
                    <div
                      key={word._id}
                      className={cn(
                        'relative rounded-2xl px-3 py-2.5',
                        'transition-all duration-200',
                        // Фон
                        isDark ? 'bg-white/[0.06]' : 'bg-white/80',
                        // Рамка
                        isDark ? 'border border-white/[0.06]' : 'border border-stone-200/60',
                        // Hover
                        isDark ? 'hover:bg-white/[0.10] hover:border-white/[0.12]'
                               : 'hover:bg-white hover:border-stone-300/70',
                        // Выученное
                        isLearned && (isDark
                          ? 'bg-emerald-500/[0.08] border-emerald-400/20 hover:bg-emerald-500/[0.14]'
                          : 'bg-emerald-50/60 border-emerald-200/50 hover:bg-emerald-50'),
                        // Раскрыто — чуть заметнее
                        isExpanded && (isDark
                          ? 'bg-white/[0.10] border-white/[0.14]'
                          : 'bg-white border-stone-300/80 shadow-sm'),
                      )}
                    >
                      {/* Collapsed row */}
                      <div className="flex items-center gap-3">
                        <button type="button" aria-expanded={isExpanded}
                          ref={element => { if (element) rows.current.set(word._id, element); else rows.current.delete(word._id); }}
                          onClick={() => { pending.current = ''; updateView({ anchor: '', expanded: expandedWordId === word._id ? '' : word._id }); }}
                          className="flex items-center gap-3 text-left min-h-11 min-w-0 flex-1 rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
                          <span className="ui-soft ui-accent-text w-10 h-10 grid place-items-center rounded-xl shrink-0 font-bold" aria-hidden>{isLearned ? <Check size={18} /> : word.bur.charAt(0)}</span>
                          <span className="min-w-0 flex-1 break-words">
                            <span className="ui-text block font-semibold">{word.bur}</span>
                            <span className="ui-dimmed block text-sm">{hintOf(word)}</span>
                            {isLearned && <span className="ui-accent-text text-xs">Выучено</span>}
                          </span>
                          <ChevronDown size={16} aria-hidden className={cn('ui-dimmed shrink-0', isExpanded && 'rotate-180')} />
                        </button>
                        {word.audioUrl && <WaveAudioButton src={word.audioUrl} size="sm" />}
                        {canRecordAudio && supportsWordCommunity(word._id) && <QuickRecord wordId={word._id} hasAudio={!!word.audioUrl} isDark={isDark}
                          onSaved={audioUrl => setPage(prev => prev ? { ...prev, words: prev.words.map(w => w._id === word._id ? { ...w, audioUrl } : w) } : prev)} />}
                      </div>

                      {/* Expanded content */}
                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2, ease: 'easeInOut' }}
                            className="overflow-hidden"
                          >
                            {/* Divider */}
                            <div className={cn(
                              "h-px my-2.5",
                              isDark ? "bg-white/[0.08]" : "bg-stone-200/80",
                            )} />

                            <div className="space-y-2">
                              {/* Part of speech + dialect */}
                              {(hasPartOfSpeech || hasDialect) && (
                                <div className="flex flex-wrap items-center gap-1.5">
                                  {hasPartOfSpeech && (
                                    <span className={cn(
                                      'text-[10px] font-medium px-2 py-0.5 rounded-full',
                                      isDark ? 'bg-white/[0.08] text-white/60' : 'bg-stone-100 text-stone-500',
                                    )}>
                                      {word.partOfSpeechId!.emoji} {word.partOfSpeechId!.name}
                                    </span>
                                  )}
                                  {hasDialect && (
                                    <span className={cn(
                                      'text-[10px] font-medium px-2 py-0.5 rounded-full',
                                      isDark ? 'bg-white/[0.08] text-white/60' : 'bg-stone-100 text-stone-500',
                                    )}>
                                      {word.dialectId!.name}
                                    </span>
                                  )}
                                </div>
                              )}

                              {/* Pronunciation */}
                              {hasPronunciation && (
                                <div className="flex items-center gap-2">
                                  <span className={cn('text-[10px] uppercase tracking-wide font-medium', theme.text.dimmed)}>
                                    Произн.
                                  </span>
                                  <span className={cn('text-[12px] italic', theme.text.secondary)}>
                                    [{word.pronunciation}]
                                  </span>
                                </div>
                              )}

                              {/* Example */}
                              {hasExample && (
                                <div className={cn(
                                  'rounded-xl px-2.5 py-2',
                                  isDark ? 'bg-white/[0.04]' : 'bg-stone-50/80',
                                )}>
                                  {word.exampleBur && (
                                    <p className={cn('text-[12px] leading-relaxed', theme.text.primary)}>
                                      {word.exampleBur}
                                    </p>
                                  )}
                                  {word.exampleRu && (
                                    <p className={cn('text-[11px] leading-relaxed mt-0.5', theme.text.muted)}>
                                      {word.exampleRu}
                                    </p>
                                  )}
                                </div>
                              )}

                              {/* Synonyms */}
                              {hasSynonyms && (
                                <div className="flex items-start gap-2">
                                  <span className={cn('text-[10px] uppercase tracking-wide font-medium pt-0.5 flex-shrink-0', theme.text.dimmed)}>
                                    Син.
                                  </span>
                                  <div className="flex flex-wrap gap-1">
                                    {word.synonyms.map((s, i) => (
                                      <span key={i} className={cn(
                                        'text-[11px] px-1.5 py-0.5 rounded-md',
                                        isDark ? 'bg-white/[0.06] text-white/70' : 'bg-stone-100 text-stone-600',
                                      )}>
                                        {s}
                                      </span>
                                    ))}
                                  </div>
                                </div>
                              )}

                              {/* Antonyms */}
                              {hasAntonyms && (
                                <div className="flex items-start gap-2">
                                  <span className={cn('text-[10px] uppercase tracking-wide font-medium pt-0.5 flex-shrink-0', theme.text.dimmed)}>
                                    Ант.
                                  </span>
                                  <div className="flex flex-wrap gap-1">
                                    {word.antonyms.map((a, i) => (
                                      <span key={i} className={cn(
                                        'text-[11px] px-1.5 py-0.5 rounded-md',
                                        isDark ? 'bg-white/[0.06] text-white/70' : 'bg-stone-100 text-stone-600',
                                      )}>
                                        {a}
                                      </span>
                                    ))}
                                  </div>
                                </div>
                              )}

                              {/* No extra info placeholder */}
                              {!hasExtra && (
                                <p className={cn('text-[11px]', theme.text.dimmed)}>
                                  Дополнительная информация пока не добавлена
                                </p>
                              )}

                              {/* Actions row */}
                              <div className="flex items-center gap-2 pt-1">
                                {/* Open full page */}
                                <button
                                  onClick={(e) => { e.stopPropagation(); updateView({ anchor: word._id, expanded: word._id }); navigateToWord(word._id); }}
                                  className={cn(
                                    "flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-[11px] font-medium transition-colors",
                                    isDark
                                      ? 'bg-white/[0.08] text-white/70 hover:bg-white/[0.14] active:bg-white/[0.18]'
                                      : 'bg-stone-100 text-stone-600 hover:bg-stone-200 active:bg-stone-250',
                                  )}
                                >
                                  Подробнее
                                  <ChevronRight size={12} />
                                </button>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </React.Fragment>
            ))}

          </div>
        )}
        {activePage?.moreError && <div role="alert" className="ui-card border rounded-xl mt-3 p-4 text-sm">
          Не удалось загрузить остальные слова.
          <button type="button" className="ui-accent-text min-h-11 px-3 font-semibold" onClick={() => setPage({ ...activePage, moreError: false })}>Повторить загрузку</button>
        </div>}
        {!error && !loading && (filteredWords.length > visibleLimit || (!filtering && hasUnloaded)) && (
          <button type="button" disabled={loadingMore || activePage?.moreError} onClick={() => updateView({ limit: visibleLimit + WORDS_PER_PAGE })}
            className="ui-secondary min-h-11 w-full mt-4 rounded-xl border font-semibold disabled:opacity-60">{loadingMore ? 'Загружаем…' : 'Показать ещё'}</button>
        )}
      </main>
    </div>
  );
};

export default DictionaryScreen;
