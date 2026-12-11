import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, AudioLines, BookOpen, Bookmark, CheckCircle2, ChevronRight, Layers3, Search, Table2, X, ArrowUpRight } from 'lucide-react';
import { englishBook as book } from '../../data/books/en-ru';
import { appliedLessons } from '../../data/books/en-ru/applied';
import { nextActivity, reviewDate } from './appliedProgress';
import { milestones } from '../../data/books/en-ru/practical';
import { englishCourse } from '../../courses/english';
import type { GameStore } from '../../store/gameStore';
import { B2Shelf } from './b2/B2Shelf';
import { overall, b2Status, matchingUnits } from './b2/progress';
import { PracticeHub } from './PracticeHub';
import { courseMastery } from './mastery';
import { chaptersFor, guideFor, levelGuides, readingStart, type StudyLevel } from './bookLevels';
import { fillwordChapters } from '../../courses/englishFillwords';
import { chapterVocabulary } from './courseVocabulary';
import { BookLevelPicker } from './BookLevelPicker';
import { BookTable } from './BookTable';
import { chapterPassed, chapterMistakes, useBookProgress } from './bookProgress';
import { searchText, type BookChapter } from './model';
import { useLibraryView } from '../../hooks/useLibraryView';
import { useLibraryShelf, libraryCollection } from '../../hooks/useLibraryShelf';
import { LibraryCollectionPicker } from '../../components/LibraryCollectionPicker';
import { LibraryDisplayControls } from '../../components/LibraryDisplayControls';
import { LibraryFilterPanel } from '../../components/LibraryFilterPanel';
import { LibraryActiveFilters, type ActiveLibraryFilter } from '../../components/LibraryActiveFilters';
import { SearchHighlight } from '../../components/SearchHighlight';
import { useLibraryDisplay } from '../../hooks/useLibraryDisplay';
import { compareLibraryTitles, matchesTerms, normaliseSearch, searchExcerpt, searchTerms } from '../../utils/librarySearch';

const index = new Map(book.chapters.map(ch => [ch.id, normaliseSearch(searchText(ch))]));
const chapterNumber = (ch: BookChapter) => ch.id.slice(3);
const libraryDefaults = { tab: 'chapters', query: '', filter: 'all', collection: 'all', limit: 12, anchor: '' };

export function BookHome({ store }: { store: GameStore }) {
  const { progress, update } = useBookProgress();
  const level = progress.level;
  const guide = guideFor(level);
  const scope = chaptersFor(level);
  const { lastChapter, resume } = readingStart(progress, level);
  const [view, updateView] = useLibraryView('book', libraryDefaults);
  const shelf = useLibraryShelf('book-topics');
  const display = useLibraryDisplay('book-topics');
  const collection = libraryCollection(view.collection);
  const tab = ['chapters', 'topics', 'reference', 'words', 'practice'].includes(view.tab) ? view.tab : 'chapters';
  const [practiceSelection, setPracticeSelection] = useState({ chapter: resume.id, set: resume.id + '-practice' });
  const practiceChapter = scope.find(ch => ch.id === practiceSelection.chapter) ?? resume;
  const practiceSets = scope.flatMap(ch => ch.practice ?? []);
  const trainingCount = practiceSets.filter(set => set.kind === 'training').length;
  const mixedCount = practiceSets.length - trainingCount;
  const practiceQuestions = practiceSets.reduce((sum, set) => sum + set.questions.length, 0);
  const tables = book.references.filter(ref => !guide || guide.references.includes(ref.id));
  const vocabulary = new Set(scope.flatMap(chapterVocabulary));
  const words = englishCourse.lessons.filter(lesson => !guide || vocabulary.has(lesson.id));
  const checks = milestones.filter(m => !level || m.level === level);
  const query = view.query;
  const searchInput = useRef<HTMLInputElement>(null);
  const filter = ['bookmarks', 'review'].includes(view.filter) ? view.filter : 'all';
  const setFilter = (filter: string) => updateView({ filter, limit: 12, anchor: '' });
  const terms = searchTerms(query);
  const chapters = scope.filter(ch => terms.every(term => index.get(ch.id)?.includes(term)))
    .filter(ch => filter === 'all' || (filter === 'bookmarks' ? progress.chapters[ch.id]?.bookmark : chapterMistakes(progress.chapters[ch.id]) > 0));
  const references = tables.filter(ref => matchesTerms([ref.title, ref.note, ...ref.rows.flat()].join(' '), terms));
  const topicResults = chapters.flatMap(ch => ch.sections.flatMap(section => {
    const text = [section.title, section.body, ...section.examples.flat(), ...(section.table?.rows.flat() ?? [])].join(' ');
    return matchesTerms(ch.title + ' ' + text, terms) ? [{ chapter: ch, section, text }] : [];
  })).filter(item => collection === 'all' || shelf[collection].includes(item.section.id));
  if (collection === 'recent') topicResults.sort((a, b) => shelf.recent.indexOf(a.section.id) - shelf.recent.indexOf(b.section.id));
  else if (display.sort === 'title') topicResults.sort((a, b) => compareLibraryTitles(a.section.title, b.section.title));
  const topicLimit = Math.max(12, view.limit);
  const openTopic = (chapter: BookChapter, section: string) => {
    shelf.remember(section);
    updateView({ anchor: section });
    update(current => ({ ...current, chapters: { ...current.chapters, [chapter.id]: { ...current.chapters[chapter.id], section } } }));
    store.navigateToBookChapter(chapter.id);
  };
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const target = document.getElementById(view.anchor.startsWith('book-chapter-') ? view.anchor : 'book-topic-' + view.anchor);
      if (target) { target.focus({ preventScroll: true }); target.scrollIntoView?.({ block: 'center' }); }
      else if (view.anchor) { searchInput.current?.focus({ preventScroll: true }); searchInput.current?.scrollIntoView?.({ block: 'center' }); }
    });
    return () => cancelAnimationFrame(frame);
    // Restore the selected search result when returning from the reader, not while typing.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const read = scope.filter(ch => progress.chapters[ch.id]?.read).length;
  const mastery = courseMastery(progress);
  const passed = scope.filter(ch => chapterPassed(progress.chapters[ch.id])).length;
  const b2 = b2Status(progress.b2);
  const hasB2 = !level || level === 'B2';
  const showB2 = hasB2 && filter === 'all' && matchingUnits(query).length > 0;
  const b2Shelf = showB2 && <div id="book-b2"><B2Shelf store={store} progress={progress.b2} query={query}/></div>;
  const topics = scope.reduce((sum, ch) => sum + ch.sections.length, 0);
  const filtered = terms.length > 0 || filter !== 'all';
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    const refresh = () => setNow(Date.now());
    const dates = Object.values(progress.applied ?? {}).flatMap(history =>
      history.first?.finishedAt && !history.transfer ? [reviewDate(history.first.finishedAt)] : []);
    const nextDue = Math.min(...dates.filter(date => date > now));
    const timer = Number.isFinite(nextDue) ? window.setTimeout(refresh, Math.min(nextDue - now, 2147483647)) : undefined;
    window.addEventListener('focus', refresh);
    return () => { window.clearTimeout(timer); window.removeEventListener('focus', refresh); };
  }, [progress.applied, now]);
  const upcoming = nextActivity(progress, now, level);
  const selectLevel = (choice?: StudyLevel) => {
    if (choice === level) return;
    update(current => ({ ...current, level: choice }));
    updateView({ limit: 12, anchor: '' });
    const { resume: first } = readingStart(progress, choice);
    setPracticeSelection({ chapter: first.id, set: first.id + '-practice' });
  };
  const topicFilters: ActiveLibraryFilter[] = [
    ...(terms.length ? [{ id: 'query', label: 'Поиск: ' + query.trim(), remove: () => updateView({ query: '', limit: 12, anchor: '' }) }] : []),
    ...(level ? [{ id: 'level', label: 'Уровень: ' + level, remove: () => selectLevel(undefined) }] : []),
    ...(collection !== 'all' ? [{ id: 'collection', label: collection === 'saved' ? 'На потом' : 'Недавние', remove: () => updateView({ collection: 'all', limit: 12, anchor: '' }) }] : []),
    ...(filter !== 'all' ? [{ id: 'filter', label: filter === 'bookmarks' ? 'Главы с закладкой' : 'Главы с ошибками', remove: () => setFilter('all') }] : []),
  ];
  const resetTopicFilters = () => {
    selectLevel(undefined);
    updateView({ query: '', filter: 'all', collection: 'all', limit: 12, anchor: '' });
  };
  const continueLearning = () => {
    if (!upcoming) return store.navigateToBookChapter(resume.id);
    if (upcoming.chapter) return store.navigateToBookChapter(upcoming.chapter, upcoming.target);
    store.navigate('courseGoal');
  };
  const applied = filter === 'all' ? appliedLessons.filter(lesson => {
    if (level && lesson.level !== level) return false;
    const text = [lesson.level, lesson.title, lesson.outcome, ...lesson.versions.map(v => v.title)].join(' ').toLowerCase().replace(/ё/g, 'е');
    return terms.every(term => text.includes(term));
  }) : [];
  const appliedShelf = (lessons: typeof applied) => lessons.length > 0 && <section className="applied-shelf" aria-label="Практические главы">
    <h2>Практические главы</h2><div>{lessons.map(lesson => {
      const history = progress.applied?.[lesson.id];
      const due = history?.first?.finishedAt && reviewDate(history.first.finishedAt) <= now;
      const status = history?.transfer?.finishedAt ? 'Обе ситуации пройдены' : history?.transfer ? 'Продолжить вторую ситуацию' :
        due ? 'Пора повторить в новой ситуации' : history?.first?.finishedAt ? 'Перейти ко второй ситуации' : history?.first ? 'Продолжить первую ситуацию' : 'Начать первую ситуацию';
      return <button type="button" className="applied-card" key={lesson.id} onClick={() => store.navigateToBookChapter(lesson.id, history?.first?.finishedAt ? 'transfer' : 'first')}>
        <span className="book-level">{lesson.level}</span><strong>{lesson.title}</strong><span>{lesson.outcome}</span>
        <span className="applied-link">{status} <ArrowRight size={15} aria-hidden="true" /></span>
      </button>;
    })}</div></section>;
  const chapterCard = (ch: BookChapter) => {
    const state = progress.chapters[ch.id];
    return <button type="button" className="book-chapter-card" id={'book-chapter-' + ch.id} data-resume={lastChapter?.id === ch.id || undefined} key={ch.id} onClick={() => { updateView({ anchor: 'book-chapter-' + ch.id }); store.navigateToBookChapter(ch.id); }}>
      <span className="book-chapter-number">{chapterNumber(ch)}</span>
      <span className="book-chapter-description">
        <span className="book-chapter-meta"><span className="book-level">{ch.level === 'Старт' ? 'A1 · Старт' : ch.level}</span><span>{ch.sections.length} тем</span>{state?.bookmark && <Bookmark size={14} aria-label="В закладках" />}</span>
        <strong>{ch.title}</strong><span className="book-chapter-goal">{ch.goal}</span>
        <span className="book-statuses">{lastChapter?.id === ch.id && <span className="book-current">Читаю сейчас</span>}{state?.read && <span>Прочитано</span>}{chapterPassed(state) && <span><CheckCircle2 size={13} aria-hidden="true" /> Проверка пройдена</span>}{chapterMistakes(state) > 0 && <span className="book-review-status">Повторить ошибки: {chapterMistakes(state)}</span>}</span>
      </span><ChevronRight className="book-card-arrow" size={18} aria-hidden="true" />
    </button>;
  };
  return <main className="book-layout book-home">
    <header className="book-top"><div className="book-top-context"><button type="button" className="book-icon" aria-label="Назад" onClick={store.goBack}><ArrowLeft size={20} /></button><span>Английский <span className="book-top-divider">/</span> Самоучитель</span></div><span className="book-monogram" aria-hidden="true">EN</span></header>
    <BookLevelPicker selected={level} onSelect={selectLevel} />
    {tab === 'chapters' && !terms.length && <section className="book-cover">
      <div className="book-cover-copy">
        <p className="book-eyebrow"><BookOpen size={15} aria-hidden="true" /> Самоучитель английского</p>
        <h1>{guide ? guide.level + ' · ' + guide.title : book.title}</h1>
        <p className="book-cover-lead">{guide?.outcome ?? 'Разберите правило, послушайте примеры и проверьте себя в конце главы.'}</p>
        <div className="book-cover-facts"><span><strong>{scope.length}</strong> глав</span><span><strong>{topics}</strong> тем</span><span><strong>{tables.length}</strong> {tables.length === 4 ? 'таблицы' : 'таблиц'}</span><span><strong>{scope.reduce((sum, ch) => sum + ch.questions.length, practiceQuestions)}</strong> заданий</span></div>
        <div className="book-cover-actions"><button type="button" className="book-button book-primary" onClick={continueLearning}>{upcoming?.label ?? (lastChapter ? 'Продолжить чтение' : level ? 'Начать ' + level : 'Начать с первой главы')}<ArrowRight size={17} aria-hidden="true" /></button>
          <button type="button" className="book-cover-link" onClick={() => { updateView({ ...libraryDefaults, tab: 'practice' }); setPracticeSelection({ chapter: resume.id, set: `${resume.id}-practice` }); window.scrollTo({ top: 0, behavior: 'instant' }); }}>Перейти к практике <ArrowUpRight size={16} aria-hidden="true" /></button>
          {hasB2 && <button type="button" className="book-cover-link" onClick={()=>{setFilter('all');requestAnimationFrame(()=>document.querySelector<HTMLElement>('#book-b2 h2')?.focus());}}>К модулям B2 <ArrowUpRight size={16} aria-hidden="true"/></button>}</div>
        {lastChapter && !upcoming && <p className="book-resume-line">Вы остановились: {resume.title}</p>}
      </div>
      <button type="button" className="book-cover-audio" onClick={() => store.navigate('bookAudio')}>
        <AudioLines size={30} aria-hidden="true" /><span><strong>Аудиомастерская</strong><small>Создать озвучку примера или своей фразы</small></span><ArrowUpRight size={18} aria-hidden="true" />
      </button>
    </section>}
    {(tab !== 'chapters' || terms.length > 0) && (tab !== 'practice' || terms.length > 0) && <h1 className="book-sr-only">{terms.length ? 'Поиск по самоучителю' : tab === 'topics' ? 'Каталог тем самоучителя' : 'Материалы самоучителя'}</h1>}
    <div className="book-library-tools">
      <nav className="book-tabs" aria-label="Разделы самоучителя">{([
        ['chapters', 'Главы', BookOpen], ['topics', 'Темы', Search], ['practice', 'Практика', CheckCircle2], ['reference', 'Таблицы', Table2], ['words', 'Практика слов', Layers3],
      ] as const).map(([id, label, Icon]) => <button type="button" key={id} aria-label={label} aria-current={tab === id ? 'page' : undefined} onClick={() => { updateView({ ...libraryDefaults, tab: id }); window.scrollTo({ top: 0, behavior: 'instant' }); }}><Icon size={16} aria-hidden="true" />{id === 'words' ? 'Слова' : label}</button>)}</nav>
      <div className="book-search"><Search size={18} aria-hidden="true" /><span className="book-sr-only">Поиск по правилам, примерам и таблицам</span><input ref={searchInput} aria-label="Поиск по правилам, примерам и таблицам" type="search" placeholder={level ? 'Поиск по материалам ' + level : 'Тема, правило или выражение…'} value={query} onChange={e => updateView({ query: e.target.value, limit: 12, anchor: '' })} />{query && <button type="button" aria-label="Очистить поиск" onClick={() => { updateView({ query: '', limit: 12, anchor: '' }); searchInput.current?.focus(); }}><X size={18} aria-hidden="true" /></button>}</div>
    </div>
    {(tab === 'topics' || terms.length > 0) && <section className="book-topics" aria-labelledby="book-topics-title">
      <div className="book-section-heading"><div><p className="book-eyebrow">Сразу к нужному материалу{level && ' · ' + level}</p><h2 id="book-topics-title">{terms.length ? 'Найденные темы' : 'Темы и выражения'}</h2></div></div>
      <p className="book-muted book-small">Правила, фразы и диалоги — откройте нужную тему без пролистывания всей главы.</p>
      <LibraryCollectionPicker label="Подборка тем" value={collection} onChange={collection => updateView({ collection, limit: 12, anchor: '' })} />
      {collection !== 'all' && <p className="book-muted book-small">{collection === 'recent' ? 'Последние 24 темы, открытые из этого каталога. Сначала недавние; открытие не означает прохождение.' : 'Отдельные темы, отложенные для текущего аккаунта на этом устройстве. Закладки глав остаются в разделе «Главы».'}</p>}
      <p className="book-topic-count" role="status">Тем: {topicResults.length} · показано {Math.min(topicLimit, topicResults.length)}</p>
      <LibraryFilterPanel name="book-topics" summary={[display.layout === 'compact' ? 'Список' : 'Карточки', collection === 'recent' ? 'Сначала недавние' : display.sort === 'title' ? 'По названию' : 'По курсу'].join(' · ')}>
        <label className="library-chapter-filter">Состояние главы<select aria-label="Главы для подбора тем" value={filter} onChange={event => setFilter(event.target.value)}><option value="all">Все главы</option><option value="bookmarks">Из глав с закладкой</option><option value="review">Из глав с ошибками</option></select></label>
        <LibraryDisplayControls layout={display.layout} sort={display.sort} recent={collection === 'recent'} onLayout={layout => display.update({ layout })} onSort={sort => { display.update({ sort }); updateView({ limit: 12, anchor: '' }); }} />
      </LibraryFilterPanel>
      <LibraryActiveFilters filters={topicFilters} onClear={resetTopicFilters} focusSearch={() => searchInput.current?.focus()} />
      <div className="book-topic-list" data-layout={display.layout}>{topicResults.slice(0, topicLimit).map(({ chapter, section, text }, index) => <div className="book-topic-item" key={section.id}><button type="button" className="book-topic-card" id={'book-topic-' + section.id} aria-label={'Открыть тему: ' + section.title} aria-describedby={'book-topic-context-' + section.id} onClick={() => openTopic(chapter, section.id)}>
        <span className="book-topic-context" id={'book-topic-context-' + section.id}><span className="book-level">{chapter.level === 'Старт' ? 'A1' : chapter.level}</span><span><SearchHighlight text={`Глава ${chapterNumber(chapter)} · ${chapter.title}`} query={query} /></span></span>
        <strong><SearchHighlight text={section.title} query={query} /></strong><span className="book-topic-excerpt"><SearchHighlight text={searchExcerpt(terms.length ? text : section.body, query)} query={query} /></span>
        <span className="book-topic-action">Открыть тему<ArrowUpRight size={16} aria-hidden="true" /></span>
      </button><button type="button" className="book-topic-save" aria-label={(shelf.saved.includes(section.id) ? 'Убрать из отложенных: ' : 'Отложить тему: ') + section.title} aria-pressed={shelf.saved.includes(section.id)} onClick={() => {
        shelf.toggleSaved(section.id);
        if (collection === 'saved') {
          const next = topicResults[index + 1] ?? topicResults[index - 1];
          requestAnimationFrame(() => { (document.getElementById('book-topic-' + next?.section.id) ?? searchInput.current)?.focus(); });
        }
      }}><Bookmark size={16} fill={shelf.saved.includes(section.id) ? 'currentColor' : 'none'} aria-hidden="true" /><span>{shelf.saved.includes(section.id) ? 'Отложено' : 'На потом'}</span></button></div>)}</div>
      {topicResults.length > topicLimit && <button type="button" className="book-button book-topics-more" onClick={() => {
        updateView({ limit: topicLimit + 12 });
        requestAnimationFrame(() => document.getElementById('book-topic-' + topicResults[topicLimit].section.id)?.focus());
      }}>Показать ещё {Math.min(12, topicResults.length - topicLimit)} тем</button>}
      {!topicResults.length && <div className="book-empty"><p>{collection === 'saved' && !shelf.saved.length ? 'Отложенных тем пока нет. Нажмите «На потом» у нужной темы — она появится здесь.' : collection === 'recent' && !shelf.recent.length ? 'Откройте тему из каталога — здесь появится быстрый доступ к ней.' : 'Подходящих тем нет. Попробуйте другое слово или выберите все уровни.'}</p><button type="button" className="book-button" onClick={() => { updateView({ query: '', filter: 'all', collection: 'all', limit: 12, anchor: '' }); searchInput.current?.focus(); }}>{collection === 'all' ? 'Сбросить поиск' : 'Показать все темы'}</button>{level && <button type="button" className="book-button" onClick={() => selectLevel(undefined)}>Искать на всех уровнях</button>}</div>}
    </section>}
    {tab === 'chapters' && !terms.length && <section className="book-progress-panel" data-scoped={!hasB2 || undefined} aria-label={level ? 'Ваш прогресс · ' + level : 'Ваш прогресс'}>
      <button type="button" className="book-progress-label" onClick={() => store.navigate('courseGoal')}>
        <strong>Прогресс курса · {overall(mastery, b2)}%</strong><ChevronRight size={16} aria-hidden="true" />
      </button>
      <div className="book-progress-item"><div><span>Прочитано: {read} / {scope.length}</span><span aria-hidden="true">{Math.round(read / scope.length * 100)}%</span></div><progress aria-label="Прочитанные главы" value={read} max={scope.length} /></div>
      <div className="book-progress-item"><div><span>Проверено: {passed} / {scope.length}</span><CheckCircle2 size={15} aria-hidden="true" /></div><progress aria-label="Главы с пройденной проверкой" value={passed} max={scope.length} /></div>
      {hasB2 && <div className="book-progress-item"><div><span>Зачёты B2: {b2.count} / {b2.total}</span></div><progress aria-label="Сданные зачёты B2" value={b2.count} max={b2.total}/></div>}
    </section>}
    {(tab === 'chapters' || terms.length > 0) && <section aria-labelledby="chapter-list-title">
      <div className="book-section-heading"><div><p className="book-eyebrow">{filtered ? 'Ваша подборка' : 'Содержание книги'}{level && ' · ' + level}</p><h2 id="chapter-list-title">{terms.length ? 'Найденные главы' : level ? 'Главы ' + level : 'Учиться по порядку'}</h2></div>
        <label className="book-filter"><span className="book-sr-only">Показать</span><select value={filter} onChange={e => setFilter(e.target.value)}><option value="all">Все главы</option><option value="bookmarks">Закладки</option><option value="review">С ошибками</option></select></label></div>
      <p className="book-muted book-small book-catalog-note">В каждой главе есть диалог с переводом и задание для самостоятельной практики.</p>
      {chapters.length === 0 && applied.length === 0 && !showB2 && <div role="status" className="book-empty"><Search size={28} aria-hidden="true" /><p>{filter === 'bookmarks' ? 'Закладок пока нет. Добавьте главу кнопкой с закладкой при чтении.' : filter === 'review' ? 'Глав с ошибками пока нет.' : references.length ? 'Подходящих глав не найдено.' : 'Ничего не найдено. Попробуйте другое слово.'}</p></div>}
      {filtered || level ? <div className="book-chapter-list">{chapters.map(chapterCard)}</div> : levelGuides.map(item => <section className="book-part" key={item.level} aria-labelledby={'book-part-' + item.level}>
        <header className="book-part-heading"><span className="book-part-index" aria-hidden="true">{item.level}</span><div><h3 id={'book-part-' + item.level}>{item.level} · {item.title}</h3><p>{item.outcome}</p></div><span className="book-part-range">{item.chapters.length} глав</span></header>
        <div className="book-chapter-list">{item.chapters.map(chapterCard)}</div>
        {appliedShelf(applied.filter(lesson => lesson.level === item.level))}
        {item.level === 'B2' && b2Shelf}
      </section>)}
      {(filtered || level) && appliedShelf(applied)}
      {(filtered || level) && b2Shelf}
    </section>}
    {(tab === 'reference' || terms.length > 0) && <section className="book-reference-section" aria-labelledby="reference-title">
      <div className="book-section-heading"><div><p className="book-eyebrow">Правило под рукой</p><h2 id="reference-title">Быстрый справочник</h2></div><Table2 size={25} aria-hidden="true" /></div>
      <p className="book-muted book-small">{level ? 'Таблицы к темам уровня ' + level + '.' : 'Сводки помогают вспомнить правило. Подробные объяснения и исключения — в главах.'}</p>
      {!references.length && <p role="status" className="book-empty">Подходящих таблиц не найдено.</p>}
      {references.map((ref, n) => <details className="book-reference" key={`${ref.id}-${Boolean(terms.length)}`} open={terms.length ? true : undefined}><summary><span className="book-reference-number" aria-hidden="true">{String(n + 1).padStart(2, '0')}</span><span>{ref.title}</span><ChevronRight size={18} aria-hidden="true" /></summary><div className="book-reference-body"><BookTable table={ref} caption={ref.title} /><p className="book-small book-muted">{ref.note}</p></div></details>)}
    </section>}
    {tab === 'practice' && !terms.length && <section aria-label="Тренировки по грамматике">
      <div className="book-practice-intro"><p className="book-eyebrow">Из знания — в навык</p><h1>{level ? 'Практика ' + level : 'Больше практики'}</h1><p>Одна тема или несколько правил сразу. Без таймера, с объяснением каждого ответа.</p><div className="book-practice-facts"><span><strong>{trainingCount}</strong> Тренировки по главам</span><span><strong>{mixedCount}</strong> Смешанные наборы</span><span><strong>{practiceQuestions}</strong> Задания для практики</span></div></div>
      {appliedShelf(applied)}
      {b2Shelf}
      {checks.length > 0 && <section className="book-note" aria-label="Практические проверки"><h2>Практические проверки</h2>{checks.map(m => <button key={m.level} type="button" className="book-button" onClick={() => store.navigateToBookChapter(m.chapter, 'checkpoint')}>{m.level} · {m.title}<ChevronRight size={16} aria-hidden="true" /></button>)}</section>}
      <label className="book-input-label">Глава для тренировки<select value={practiceChapter.id} onChange={e => setPracticeSelection({ chapter: e.target.value, set: `${e.target.value}-practice` })}>{scope.map(ch => <option key={ch.id} value={ch.id}>{Number(chapterNumber(ch))}. {ch.title}</option>)}</select></label>
      {mixedCount > 0 && <details className="book-mixed-picker"><summary>Смешанные проверки <span className="book-small">Блоков: {mixedCount}</span><ChevronRight size={18} aria-hidden="true" /></summary><div className="book-mixed-list">{scope.flatMap(ch => (ch.practice || []).filter(set => set.kind === 'mixed').map(set => <button type="button" className="book-button" key={set.id} aria-pressed={practiceSelection.set === set.id} onClick={() => setPracticeSelection({ chapter: ch.id, set: set.id })}>{set.title}</button>))}</div></details>}
      <h3>{practiceChapter.title}</h3><PracticeHub key={practiceChapter.id} chapter={practiceChapter} activeSet={practiceSelection.set} onSetChange={set => setPracticeSelection({ chapter: practiceChapter.id, set })} />
    </section>}
    {tab === 'words' && !terms.length && <section><div className="book-section-heading"><div><p className="book-eyebrow">От правила к слову</p><h2>{level ? 'Слова из глав ' + level : 'Слова и филлворды'}</h2></div><Layers3 size={25} aria-hidden="true" /></div><p className="book-muted book-small">Откройте тему, разберите полезные выражения и закрепите слова в квизе и филлворде.</p>
      <section className="book-chapter-fillwords" aria-label="Филлворды по главам"><h3>Филлворды по главам</h3>
        <div>{level ? fillwordChapters.filter(item => item.level === level).map(item =>
          <button type="button" key={item.id} className="book-button" onClick={() => store.openFillwordChapter(item.id)}>{item.title}<ChevronRight size={16} aria-hidden="true" /></button>)
          : <button type="button" className="book-button" onClick={() => store.navigate('levels')}>Выбрать главу для игры<ChevronRight size={16} aria-hidden="true" /></button>}</div>
      </section>
      <h3>Словарные уроки</h3>
      <div className="book-chapter-list book-word-list">{words.map((lesson, n) => <button type="button" className="book-chapter-card" key={lesson.id} onClick={() => store.navigateToTextbookUnit(lesson.id)}><span className="book-chapter-number">{String(n + 1).padStart(2, '0')}</span><span className="book-chapter-description"><strong>{lesson.title}</strong><span className="book-small book-muted">{lesson.words.length} слов · Карточки и игра</span></span><ChevronRight className="book-card-arrow" size={18} aria-hidden="true" /></button>)}</div></section>}
    <footer className="book-footer"><div className="book-footer-title"><span className="book-monogram" aria-hidden="true">EN</span><strong>Английский. В своём темпе.</strong></div><p>Место чтения, закладки и проверки сохраняются для текущего аккаунта в этом браузере или приложении. Автоматического переноса на другое устройство пока нет.</p>
      <details><summary>Об этой книге</summary><p>Авторский учебный материал с русскими объяснениями. Основные конструкции — от первых фраз до сложных тем B2. Чтение книги не заменяет слушание, разговор и обратную связь преподавателя.</p><p>Ориентиры программы и проверка правил: <a href="https://www.teachingenglish.org.uk/publications/case-studies-insights-and-research/british-council-eaquals-core-inventory-general" target="_blank" rel="noreferrer">British Council / EAQUALS</a>, <a href="https://dictionary.cambridge.org/grammar/british-grammar/" target="_blank" rel="noreferrer">Cambridge Grammar</a>. </p><p>Авторские записи синтезированы с Piper. Голоса обучены на <a href="https://keithito.com/LJ-Speech-Dataset/" target="_blank" rel="noreferrer">LJ Speech</a> и <a href="https://www.openslr.org/141/" target="_blank" rel="noreferrer">LibriTTS-R (Koizumi и соавторы)</a>, последний набор доступен по <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">CC BY 4.0</a>.</p></details>
    </footer>
  </main>;
}
