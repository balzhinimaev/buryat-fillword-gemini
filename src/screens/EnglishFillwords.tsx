import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Bookmark, ChevronRight, Grid3X3, Layers3, Play, Search, Star, X } from 'lucide-react';
import { COURSE_CATALOG } from '../courses/catalog';
import type { CourseLesson } from '../courses/model';
import { fillwordChapters } from '../courses/englishFillwords';
import { activeCourseId } from '../courses/activeCourse';
import { readClassicDraftSummary } from '../courses/classicDraft';
import { useBackButton } from '../hooks/useTelegram';
import { useLibraryView } from '../hooks/useLibraryView';
import { useLibraryShelf, libraryCollection } from '../hooks/useLibraryShelf';
import { LibraryCollectionPicker } from '../components/LibraryCollectionPicker';
import { LibraryDisplayControls } from '../components/LibraryDisplayControls';
import { LibraryFilterPanel } from '../components/LibraryFilterPanel';
import { LibraryActiveFilters, type ActiveLibraryFilter } from '../components/LibraryActiveFilters';
import { SearchHighlight } from '../components/SearchHighlight';
import { useLibraryDisplay } from '../hooks/useLibraryDisplay';
import { progressOwner, PROGRESS_OWNER_EVENT } from '../services/progressStorage';
import { api, type CampaignOverviewResponse } from '../services/api';
import type { GameStore } from '../store/gameStore';
import { compareLibraryTitles, normaliseSearch, searchTerms } from '../utils/librarySearch';
import './englishFillwords.css';
import './fillwordDrafts.css';

const levels = ['A1', 'A2', 'B1', 'B2'] as const;
const levelTitles = ['Первые шаги', 'На каждый день', 'Уверенное общение', 'Сложные темы'];
const defaults = { query: '', level: 'all', status: 'all', collection: 'all', unfinished: 0, limit: 24, expanded: '', anchor: '' };
const plurals = new Intl.PluralRules('ru');
function amount(n: number, one: string, few: string, many: string) {
  const form = plurals.select(n);
  return n + ' ' + (form === 'one' ? one : form === 'few' ? few : many);
}
function puzzleDetail(puzzle: CourseLesson) {
  const count = puzzle.words.reduce((sum, word) => sum + COURSE_CATALOG['en-ru'].tokenize(word.text).length, 0);
  return amount(puzzle.words.length, 'слово', 'слова', 'слов') + ' · ' + amount(count, 'буква', 'буквы', 'букв');
}

export default function EnglishFillwords({ store, canEdit }: { store: GameStore; canEdit?: boolean }) {
  const { state, goBack, navigate, openFillwordChapter, selectCategory } = store;
  const [overview, setOverview] = useState<CampaignOverviewResponse>();
  const [unavailable, setUnavailable] = useState(false);
  const [owner, setOwner] = useState(progressOwner);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const chapters = fillwordChapters;
  const chapter = state.currentScreen !== 'levels' && chapters.find(item => item.id === state.fillwordChapterId);
  const module = chapter && state.currentScreen === 'fillwordTopics' && chapter.modules.find(item => item.id === state.fillwordModuleId);
  const scope = module ? `module:${chapter && chapter.id}:${module.id}` : chapter ? 'chapter:' + chapter.id : 'root';
  const [view, updateView] = useLibraryView('fillwords:' + scope, defaults);
  const shelf = useLibraryShelf('fillwords');
  const display = useLibraryDisplay('fillwords');
  const collection = libraryCollection(view.collection);
  const unfinishedOnly = view.unfinished === 1;
  const levelFilter = levels.find(item => item === view.level);
  const status = ['unplayed', 'starred'].includes(view.status) ? view.status : 'all';
  const title = module ? module.title : chapter ? chapter.title : 'Филлворды по главам';
  const entries = useMemo(() => chapters.flatMap(ch => ch.modules.flatMap(mod => mod.puzzles.map(puzzle => ({
    chapter: ch, module: mod, puzzle,
    text: normaliseSearch([ch.title, mod.title, puzzle.title, ...puzzle.words.flatMap(word => [word.text, word.ru])].join(' ')),
  })))), [chapters]);
  const course = activeCourseId();
  const drafts = useMemo(() => new Map(entries.flatMap(({ puzzle }) => {
    const draft = readClassicDraftSummary(puzzle.id);
    return draft ? [[puzzle.id, draft] as const] : [];
    // Account/course/navigation changes require a fresh read of local unfinished games.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  })), [entries, owner, course, state.currentScreen]);
  useBackButton(goBack);
  useEffect(() => {
    const refreshOwner = () => {
      const next = progressOwner();
      if (next !== owner) { setOwner(next); setOverview(undefined); setUnavailable(false); }
    };
    window.addEventListener(PROGRESS_OWNER_EVENT, refreshOwner);
    return () => window.removeEventListener(PROGRESS_OWNER_EVENT, refreshOwner);
  }, [owner]);
  useEffect(() => {
    let active = true;
    api.getCampaignOverview().then(data => { if (active) { setOverview(data); setUnavailable(false); } })
      .catch(() => { if (active) { setUnavailable(true); setOverview(undefined); } });
    return () => { active = false; };
  }, [chapters, owner, state.currentScreen]);
  const progress = new Map(overview?.modules?.flatMap(group => group.levels.map(item => [item.slug, item.earnedStars ?? 0] as const)));
  const terms = searchTerms(view.query);
  const searching = terms.length > 0 || status !== 'all' || collection !== 'all' || unfinishedOnly;
  const waiting = status !== 'all' && !overview && !unavailable;
  const scopedEntries = entries.filter(entry => module ? entry.module.id === module.id : chapter ? entry.chapter.id === chapter.id : !levelFilter || entry.chapter.level === levelFilter);
  const unfinishedCount = scopedEntries.filter(entry => drafts.has(entry.puzzle.id)).length;
  const results = scopedEntries.filter(entry => terms.every(term => entry.text.includes(term)))
    .filter(entry => collection === 'all' || shelf[collection].includes(entry.puzzle.id))
    .filter(entry => !unfinishedOnly || drafts.has(entry.puzzle.id))
    .filter(entry => !overview || status === 'all' || (status === 'starred' ? (progress.get(entry.puzzle.id) ?? 0) > 0 : !progress.get(entry.puzzle.id)));
  if (collection === 'recent') results.sort((a, b) => shelf.recent.indexOf(a.puzzle.id) - shelf.recent.indexOf(b.puzzle.id));
  else if (display.sort === 'title') results.sort((a, b) => compareLibraryTitles(a.puzzle.title, b.puzzle.title));
  const ordered = <T extends { title: string },>(items: T[]) => display.sort === 'title' ? [...items].sort((a, b) => compareLibraryTitles(a.title, b.title)) : items;
  const limit = Math.max(24, view.limit);
  useEffect(() => {
    if (waiting) return;
    const anchor = document.getElementById('fillword-card-' + view.anchor);
    if (anchor) { anchor.focus({ preventScroll: true }); anchor.scrollIntoView?.({ block: 'center' }); }
    else if (view.anchor) { searchRef.current?.focus({ preventScroll: true }); searchRef.current?.scrollIntoView?.({ block: 'center' }); }
    else { titleRef.current?.focus({ preventScroll: true }); window.scrollTo({ top: 0, behavior: 'instant' }); }
    // Search changes should keep focus in the search field; only restore it on navigation.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scope, owner, waiting]);
  const card = (id: string, name: string, detail: string, slugs: string[], open: () => void, isPuzzle = false, context?: string, preview?: string) => {
    const stars = slugs.reduce((sum, slug) => sum + (progress.get(slug) ?? 0), 0);
    const draft = isPuzzle ? drafts.get(id) : undefined;
    const Icon = draft ? Play : isPuzzle || module ? Grid3X3 : chapter ? Layers3 : BookOpen;
    const choice = <button type="button" className="fillword-choice" id={'fillword-card-' + id} key={id} aria-label={[name, context, detail, draft && `Продолжить: найдено ${draft.found} из ${draft.total}`, overview && `${stars} / ${slugs.length * 3} звёзд`, preview].filter(Boolean).join(' · ')} onClick={() => { if (isPuzzle) shelf.remember(id); updateView({ anchor: id }); open(); }}>
      <Icon className="fillword-choice-icon" size={21} aria-hidden="true" />
      <span className="fillword-choice-text"><strong><SearchHighlight text={name} query={view.query} /></strong>{context && <small className="fillword-context"><SearchHighlight text={context} query={view.query} /></small>}<small>{detail}</small>
        {preview && <small className="fillword-word-preview"><SearchHighlight text={preview} query={view.query} /></small>}
        {draft && <span className="fillword-draft"><span>Продолжить · найдено {draft.found} из {draft.total}</span><progress aria-label={'Найденные слова: ' + name} value={draft.found} max={draft.total} /></span>}
        {overview && <span className="fillword-stars"><Star size={13} aria-hidden="true" />{stars} / {slugs.length * 3}<span className="sr-only"> звёзд</span></span>}
      </span><ChevronRight size={18} aria-hidden="true" />
    </button>;
    if (!isPuzzle) return choice;
    const saved = shelf.saved.includes(id);
    return <div key={id} className="fillword-shelf-card">{choice}<button type="button" className="fillword-save" aria-label={(saved ? 'Убрать из отложенных: ' : 'Отложить филлворд: ') + name} aria-pressed={saved} onClick={() => {
      shelf.toggleSaved(id);
      if (saved && collection === 'saved') {
        const index = results.findIndex(entry => entry.puzzle.id === id);
        const next = results[index + 1] ?? results[index - 1];
        requestAnimationFrame(() => { (document.getElementById('fillword-card-' + next?.puzzle.id) ?? searchRef.current)?.focus(); });
      }
    }}><Bookmark size={18} fill={saved ? 'currentColor' : 'none'} aria-hidden="true" /><span>{saved ? 'Отложено' : 'На потом'}</span></button></div>;
  };
  const reset = () => { updateView({ ...defaults }); searchRef.current?.focus(); };
  const activeFilters: ActiveLibraryFilter[] = [
    ...(terms.length ? [{ id: 'query', label: 'Поиск: ' + view.query.trim(), remove: () => updateView({ query: '', limit: 24, anchor: '' }) }] : []),
    ...(!chapter && levelFilter ? [{ id: 'level', label: 'Уровень: ' + levelFilter, remove: () => updateView({ level: 'all', limit: 24, anchor: '' }) }] : []),
    ...(collection !== 'all' ? [{ id: 'collection', label: collection === 'saved' ? 'На потом' : 'Недавние', remove: () => updateView({ collection: 'all', limit: 24, anchor: '' }) }] : []),
    ...(unfinishedOnly ? [{ id: 'unfinished', label: 'В процессе', remove: () => updateView({ unfinished: 0, limit: 24, anchor: '' }) }] : []),
    ...(status !== 'all' ? [{ id: 'status', label: (status === 'starred' ? 'Со звёздами' : 'Без звёзд') + (unavailable ? ' · недоступно' : ''), remove: () => updateView({ status: 'all', limit: 24, anchor: '' }) }] : []),
  ];
  const reveal = (id: string, patch: Partial<typeof defaults>) => {
    updateView(patch);
    requestAnimationFrame(() => document.getElementById('fillword-card-' + id)?.focus());
  };
  const goToAncestor = (target: 'levels' | 'fillwordModules') => {
    const history = state.screenHistory;
    const index = history.lastIndexOf(target);
    if (index >= 0) {
      for (let i = history.length; i > index; i--) goBack();
    } else {
      // Direct entries from a reader need an ancestor too, without a back-loop into its descendants.
      for (let i = history.length - 1; i >= 0 && ['levels', 'fillwordModules', 'fillwordTopics'].includes(history[i]); i--) goBack();
      store.replaceScreen(target);
    }
  };
  const matchingWords = (puzzle: CourseLesson) => {
    if (!terms.length) return undefined;
    const words = puzzle.words.filter(word => terms.some(term => normaliseSearch(word.text + ' ' + word.ru).includes(term)));
    return words.slice(0, 3).map(word => `${word.text} — ${word.ru}`).join(' · ') + (words.length > 3 ? '…' : '');
  };
  return <main className="fillword-library" data-layout={display.layout}>
    <header><button type="button" className="fillword-back" onClick={goBack}><ArrowLeft size={18} aria-hidden="true" />Назад</button></header>
    {chapter ? <nav className="fillword-breadcrumbs" aria-label="Путь по филлвордам"><ol>
      <li><button type="button" onClick={() => goToAncestor('levels')}>Все главы</button></li>
      <li><ChevronRight size={14} aria-hidden="true" />{module ? <button type="button" onClick={() => goToAncestor('fillwordModules')}>{chapter.level} · {chapter.title}</button> : <span aria-current="page">{chapter.level} · {chapter.title}</span>}</li>
      {module && <li><ChevronRight size={14} aria-hidden="true" /><span aria-current="page">{module.title}</span></li>}
    </ol></nav> : <p className="fillword-path">Английский · A1–B2</p>}
    <h1 ref={titleRef} tabIndex={-1}>{title}</h1>
    <p className="fillword-intro">{chapter ? 'Выберите задание или найдите слово в этом разделе.' : 'Выберите уровень и тему — или найдите игру по слову и его переводу.'}</p>
    {!chapter && <p className="fillword-facts">{amount(chapters.length, 'глава', 'главы', 'глав')} · {amount(entries.length, 'филлворд', 'филлворда', 'филлвордов')}</p>}
    {canEdit && !chapter && <button className="fillword-back" onClick={() => navigate('englishCatalogEditor')}>Редактировать каталог</button>}
    <div className="fillword-tools">
      <div className="fillword-search"><Search size={19} aria-hidden="true" /><input ref={searchRef} type="search" aria-label="Поиск филлвордов по теме или слову" placeholder="Тема, слово или перевод…" value={view.query} onChange={event => updateView({ query: event.target.value, limit: 24, anchor: '' })} />
        {view.query && <button type="button" aria-label="Очистить поиск" onClick={() => { updateView({ query: '', limit: 24, anchor: '' }); searchRef.current?.focus(); }}><X size={18} aria-hidden="true" /></button>}
      </div>
      <div className="fillword-quick-filters"><LibraryCollectionPicker label="Подборка филлвордов" value={collection} onChange={collection => updateView({ collection, limit: 24, anchor: '' })} />
        <button type="button" className="fillword-in-progress" aria-label="Незавершённые филлворды" aria-pressed={unfinishedOnly} onClick={() => updateView({ unfinished: unfinishedOnly ? 0 : 1, limit: 24, anchor: '' })}><Play size={15} aria-hidden="true" />В процессе <span>{unfinishedCount}</span></button>
      </div>
    </div>
    <LibraryFilterPanel name="fillwords" summary={[chapter ? chapter.level : levelFilter ?? 'Все уровни', display.layout === 'compact' ? 'Список' : 'Карточки', collection === 'recent' ? 'Сначала недавние' : display.sort === 'title' ? 'По названию' : 'По курсу'].join(' · ')}>
      {!chapter && <div className="fillword-levels" role="group" aria-label="Уровень английского">{['all', ...levels].map(item => <button type="button" key={item} aria-pressed={item === (levelFilter ?? 'all')} onClick={() => updateView({ level: item, limit: 24, anchor: '' })}>{item === 'all' ? 'Все уровни' : item}</button>)}</div>}
      <div className="fillword-filter-row"><label>Прогресс<select aria-label="Прогресс филлвордов" value={unavailable ? 'all' : status} disabled={!overview} onChange={event => updateView({ status: event.target.value, limit: 24, anchor: '' })}><option value="all">Все задания</option><option value="unplayed">Без звёзд</option><option value="starred">Со звёздами</option></select></label></div>
      <LibraryDisplayControls layout={display.layout} sort={display.sort} recent={collection === 'recent'} onLayout={layout => display.update({ layout })} onSort={sort => { display.update({ sort }); updateView({ limit: 24, anchor: '' }); }} />
    </LibraryFilterPanel>
    <LibraryActiveFilters filters={activeFilters} onClear={reset} focusSearch={() => searchRef.current?.focus()} />
    {unavailable && <p role="status" className="fillword-notice">Не удалось загрузить звёзды. Фильтр по прогрессу недоступен; поиск, подборки и игры работают.</p>}
    {searching ? <section aria-label="Результаты поиска филлвордов">
      <h2 aria-live="polite" aria-atomic="true">{waiting ? 'Загружаем прогресс…' : 'Найдено: ' + amount(results.length, 'филлворд', 'филлворда', 'филлвордов')}</h2>
      {unfinishedOnly && <p className="fillword-collection-note">Начатые игры на этом устройстве. Нажмите на задание, чтобы продолжить с сохранённого места.</p>}
      {collection !== 'all' && <p className="fillword-collection-note">{collection === 'recent' ? 'Последние 24 открытых филлворда, сначала недавние. Открытие не означает прохождение.' : 'Отложенные задания для текущего аккаунта на этом устройстве.'}</p>}
      {!waiting && (results.length ? <>
        <div className="fillword-choices">{results.slice(0, limit).map(entry => card(entry.puzzle.id, entry.puzzle.title, puzzleDetail(entry.puzzle), [entry.puzzle.id], () => selectCategory(entry.puzzle.id), true,
          `${entry.chapter.level} · ${entry.chapter.title} / ${entry.module.title}`, matchingWords(entry.puzzle)))}</div>
        {results.length > limit && <button type="button" className="fillword-more" onClick={() => reveal(results[limit].puzzle.id, { limit: limit + 24 })}>Показать ещё {Math.min(24, results.length - limit)} · осталось {results.length - limit}</button>}
      </> : <div className="fillword-empty"><Search size={28} aria-hidden="true" /><h3>Подходящих филлвордов нет</h3><p>{unfinishedOnly && !unfinishedCount ? 'В этом разделе нет незавершённых игр на этом устройстве. Начните любой филлворд — сюда можно будет вернуться позже.' : collection === 'saved' && !shelf.saved.length ? 'Нажмите «На потом» у задания в поиске или внутри модуля — оно появится здесь.' : collection === 'recent' && !shelf.recent.length ? 'Откройте филлворд из каталога — здесь появится быстрый доступ к нему.' : 'Попробуйте другое слово, перевод или снимите фильтры.'}</p><button type="button" className="fillword-more" onClick={reset}>Показать все задания</button></div>)}
    </section> : module ? <section aria-label="Филлворды модуля"><h2>Выберите филлворд</h2><div className="fillword-choices">
      {ordered(module.puzzles).map(item => card(item.id, item.title, puzzleDetail(item), [item.id], () => selectCategory(item.id), true))}
    </div></section> : chapter ? <section aria-label="Модули главы"><h2>Выберите модуль</h2><div className="fillword-choices">
      {ordered(chapter.modules).map(item => card(item.id, item.title, item.puzzles.map(p => p.title).join(' · '), item.puzzles.map(p => p.id), () => openFillwordChapter(chapter.id, item.id)))}
    </div></section> : <>
      {levels.filter(item => !levelFilter || item === levelFilter).map(level => {
        const group = ordered(chapters.filter(item => item.level === level));
        const expanded = levelFilter || view.expanded.split(',').includes(level);
        return <section key={level} aria-labelledby={'fillword-' + level}>
          <div className="fillword-group-title"><h2 id={'fillword-' + level}>{level}<span aria-hidden="true"> · {levelTitles[levels.indexOf(level)]}</span></h2><span>{amount(group.length, 'глава', 'главы', 'глав')}</span></div>
          <div className="fillword-choices">{(expanded ? group : group.slice(0, 6)).map(item => {
            const puzzles = item.modules.flatMap(m => m.puzzles);
            return card(item.id, item.title, amount(item.modules.length, 'модуль', 'модуля', 'модулей') + ' · ' + amount(puzzles.length, 'филлворд', 'филлворда', 'филлвордов'), puzzles.map(p => p.id), () => openFillwordChapter(item.id));
          })}</div>
          {!expanded && group.length > 6 && <button type="button" className="fillword-more" onClick={() => reveal(group[6].id, { expanded: view.expanded + ',' + level })}>Все главы {level} · ещё {group.length - 6}<ChevronRight size={17} aria-hidden="true" /></button>}
        </section>;
      })}
      {state.screenHistory.at(-1) !== 'gameMode' && <button className="fillword-back" type="button" onClick={() => navigate('gameMode')}>Другие режимы игры <ArrowRight size={17} aria-hidden="true" /></button>}
    </>}
  </main>;
}
