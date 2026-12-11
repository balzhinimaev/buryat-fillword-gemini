import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowUpRight, AudioLines, Bookmark, Check, CheckCircle2, List, MessageSquare, X, BookOpen, PenLine, ChevronDown } from 'lucide-react';
import type { GameStore } from '../../store/gameStore';
import type { BookChapter as Chapter } from './model';
import { englishBook as book } from '../../data/books/en-ru';
import { englishCourse } from '../../courses/english';
import { appliedLessons } from '../../data/books/en-ru/applied';
import { currentScenario, passedDetails } from './checkpoints';
import { readingLessons } from '../../data/books/en-ru/reading';
import { listeningLessons, milestones } from '../../data/books/en-ru/practical';
import { chapterLevel, chaptersFor } from './bookLevels';
import { fillwordChapters } from '../../courses/englishFillwords';
import { chapterVocabulary } from './courseVocabulary';
import { LevelCheckpoint, ListeningPractice, ReadingPractice } from './PracticalEnglish';
import { BookUsagePanel } from './BookUsagePanel';
import { BookTable } from './BookTable';
import { PracticeHub } from './PracticeHub';
import { useBookProgress, chapterPassed, READING_FONT_SIZES } from './bookProgress';
import { useLibraryShelf } from '../../hooks/useLibraryShelf';
import './readerTopicShelf.css';
export function BookChapter({ chapter, store }: { chapter: Chapter; store: GameStore }) {
  const { progress, update, storageError } = useBookProgress();
  const topicShelf = useLibraryShelf('book-topics');
  const state = progress.chapters[chapter.id];
  const [outlineOpen, setOutlineOpen] = useState(false);
  const [allGames, setAllGames] = useState(false);
  const relatedModules = fillwordChapters.flatMap(gameChapter => gameChapter.modules
    .filter(module => module.bookChapters.includes(Number(chapter.id.slice(3))))
    .map(module => ({ chapter: gameChapter, module })));
  const reading = readingLessons.find(entry => entry.chapter === chapter.id);
  const listening = listeningLessons.find(entry => entry.chapter === chapter.id);
  const milestone = milestones.find(entry => entry.chapter === chapter.id);
  const vocabulary = chapterVocabulary(chapter);
  const applied = appliedLessons.find(lesson => lesson.chapter === chapter.id);
  const attempt = milestone && progress.goal?.checkpoints?.[milestone.level];
  const checkpointSection = milestone && attempt && passedDetails(currentScenario(milestone, attempt), attempt)
    ? (attempt.changeShown ? 'checkpoint-writing' : 'checkpoint-speaking') : 'level-checkpoint';
  const initialSection = useRef(store.state?.selectedBookPractice === 'resume-checkpoint' ? checkpointSection : store.state?.selectedBookPractice === 'checkpoint' ? 'level-checkpoint' : store.state?.selectedBookPractice ? 'practice-title' : state?.section);
  const latestSection = useRef(state?.section);
  const root = useRef<HTMLElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const returnToProgress = store.state?.screenHistory?.at(-1) === 'courseGoal';
  const returnToList = () => returnToProgress ? store.goBack() : store.replaceScreen('textbook');
  const chapterIndex = book.chapters.findIndex(ch => ch.id === chapter.id);
  const level = chapterLevel(chapter);
  const selectedLevel = !returnToProgress && progress.level === level ? level : undefined;
  const route = chaptersFor(selectedLevel);
  const routeIndex = route.findIndex(ch => ch.id === chapter.id);
  const next = route[routeIndex + 1];
  const previous = route[routeIndex - 1];
  useEffect(() => {
    update(current => ({ ...current, last: chapter.id, lastByLevel: { ...current.lastByLevel, [level]: chapter.id } }));
    const frame = requestAnimationFrame(() => {
      const target = document.getElementById(initialSection.current || '');
      if (target) {
        target.focus({ preventScroll: true });
        target.scrollIntoView?.({ block: 'start' });
      }
      else { heading.current?.focus({ preventScroll: true }); window.scrollTo({ top: 0, behavior: 'instant' }); }
    });
    return () => cancelAnimationFrame(frame);
  }, [chapter.id, level, update]);
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(entries => {
      const visible = entries.find(entry => entry.isIntersecting);
      const id = visible?.target.id;
      if (id && id !== latestSection.current) {
        latestSection.current = id;
        update(current => ({ ...current, chapters: { ...current.chapters, [chapter.id]: { ...current.chapters[chapter.id], section: id } } }));
      }
    }, { rootMargin: '-15% 0px -65% 0px', threshold: 0 });
    root.current?.querySelectorAll('[data-book-section]').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, [chapter.id, update]);
  const jump = (id: string) => {
    const target = document.getElementById(id); target?.scrollIntoView?.({ block: 'start' }); target?.focus({ preventScroll: true });
  };
  const openAudio = (sectionId: string) => {
    update(current => ({ ...current, chapters: { ...current.chapters, [chapter.id]: { ...current.chapters[chapter.id], section: sectionId } } }));
    store.navigate('bookAudio');
  };
  const changeFont = (step: -1 | 1) => update(current => {
    const index = READING_FONT_SIZES.findIndex(size => size === current.font);
    return { ...current, font: READING_FONT_SIZES[index + step] ?? current.font };
  });
  return <main className="book-layout book-reader" ref={root} style={{ fontSize: progress.font }}>
    <header className="book-top"><button type="button" className="book-button" onClick={returnToList}><ArrowLeft size={18} /> {returnToProgress ? 'К прогрессу курса' : 'К оглавлению'}</button>
      <button type="button" className="book-icon" aria-label={state?.bookmark ? 'Убрать закладку' : 'Добавить закладку'} aria-pressed={Boolean(state?.bookmark)} onClick={() => update(current => ({ ...current, chapters: { ...current.chapters, [chapter.id]: { ...current.chapters[chapter.id], bookmark: !current.chapters[chapter.id]?.bookmark } } }))}><Bookmark fill={state?.bookmark ? 'currentColor' : 'none'} size={22} /></button>
    </header>
    <div className="book-reader-masthead">
      <p className="book-eyebrow"><span className="book-level">{chapter.level === 'Старт' ? 'A1 · Старт' : level}</span> Глава {String(chapterIndex + 1).padStart(2, '0')} <span className="book-muted">/ {book.chapters.length}</span></p>
      <h1 ref={heading} tabIndex={-1}>{chapter.title}</h1><p className="book-lead">{chapter.goal}</p>
      <div className="book-reader-meta"><span>{chapter.sections.length} тем</span><span>{chapter.questions.length + (chapter.practice || []).reduce((sum, set) => sum + set.questions.length, 0)} заданий</span><span>Объяснения на русском</span></div>
    </div>
    <nav className="book-reading-route" aria-label="Маршрут главы"><button type="button" onClick={() => jump(chapter.sections[0].id)}><BookOpen size={18} aria-hidden="true" /><span><small>01 · Разобраться</small>Правила</span></button>{chapter.usage && <button type="button" aria-label="К диалогу ↓" onClick={() => jump(`${chapter.id}-usage`)}><MessageSquare size={18} aria-hidden="true" /><span><small>02 · Услышать смысл</small>Диалог</span></button>}<button type="button" aria-label="К проверке ↓" onClick={() => jump('practice-title')}><PenLine size={18} aria-hidden="true" /><span><small>03 · Закрепить</small>Практика</span></button></nav>
    <section className="book-chapter-fillwords" aria-label="Модули с филлвордами">
      <h2>Модули с филлвордами <span className="book-small book-muted">· {relatedModules.length}</span></h2><div>{(allGames ? relatedModules : relatedModules.slice(0, 6))
        .map(({ chapter: gameChapter, module }) => <button key={module.id} type="button" className="book-button" onClick={() => store.openFillwordChapter(gameChapter.id, module.id)}>
          {module.title}<ArrowUpRight size={15} aria-hidden="true" />
        </button>)}</div>
      {relatedModules.length > 6 && <button type="button" className="book-text-button book-related-toggle" aria-expanded={allGames} onClick={() => setAllGames(value => !value)}>{allGames ? 'Свернуть список' : `Все модули · ещё ${relatedModules.length - 6}`}<ChevronDown size={16} aria-hidden="true" /></button>}
    </section>
    <div className="book-reader-tools">
      <span className="book-small">Размер текста</span>
      <button type="button" aria-label="Уменьшить текст" disabled={progress.font === READING_FONT_SIZES[0]} onClick={() => changeFont(-1)}>A−</button>
      <button type="button" aria-label="Увеличить текст" disabled={progress.font === READING_FONT_SIZES[READING_FONT_SIZES.length - 1]} onClick={() => changeFont(1)}>A+</button>
      <output className="book-font-value" aria-label="Текущий размер текста">{progress.font} px</output>
    </div>
    {storageError && <p role="alert" className="book-note">Хранилище недоступно. Изменения доступны в этой сессии, но могут не сохраниться после закрытия.</p>}
    <div className="book-reader-grid">
    <aside className="book-reader-sidebar"><button type="button" className="book-outline-toggle" aria-expanded={outlineOpen} aria-controls="chapter-outline" onClick={() => setOutlineOpen(value => !value)}><List size={18} aria-hidden="true" /><span>Темы главы<small>{chapter.sections.length} правил</small></span><ChevronDown size={18} aria-hidden="true" /></button><nav className="book-outline" id="chapter-outline" hidden={!outlineOpen} aria-label="Темы главы">{chapter.sections.map((section, n) => <button type="button" key={section.id} aria-current={state?.section === section.id ? 'location' : undefined} onClick={() => { setOutlineOpen(false); jump(section.id); }}><span className="book-outline-number" aria-hidden="true">{String(n + 1).padStart(2, '0')}</span>{section.title}</button>)}</nav></aside>
    <div className="book-reading-content">
    {chapter.sections.map((section, n) => <section id={section.id} data-book-section key={section.id} className="book-section" tabIndex={-1}>
      <p className="book-eyebrow"><span className="book-section-index">{String(n + 1).padStart(2, '0')}</span> Разбираем правило</p>
      <header className="book-reader-topic-heading"><h2>{section.title}</h2>
        <button type="button" className="book-button book-reader-topic-save" aria-label={(topicShelf.saved.includes(section.id) ? 'Убрать из отложенных: ' : 'Отложить тему: ') + section.title} aria-pressed={topicShelf.saved.includes(section.id)} onClick={() => topicShelf.toggleSaved(section.id)}>
          <Bookmark size={17} fill={topicShelf.saved.includes(section.id) ? 'currentColor' : 'none'} aria-hidden="true" /><span>{topicShelf.saved.includes(section.id) ? 'Отложено' : 'На потом'}</span>
        </button>
      </header><p>{section.body}</p>
      {section.table && <BookTable table={section.table} caption={section.title} />}
      <div className="book-examples"><header className="book-example-tools"><p className="book-eyebrow">Как это звучит</p><button type="button" className="book-text-button" onClick={() => openAudio(section.id)}><AudioLines size={16} aria-hidden="true" />Озвучить примеры</button></header>{section.examples.map(([en, ru]) => <div key={en}><p lang="en">{en}</p><p className="book-muted">{ru}</p></div>)}</div>
    </section>)}
    <section className="book-section"><p className="book-eyebrow">Обратите внимание</p><h2>Типичные ошибки</h2><div className="book-mistakes">{chapter.mistakes.map(([wrong, right, reason]) => <div key={wrong}><p className="book-mistake-wrong"><X size={17} aria-hidden="true" /><span><span className="book-sr-only">Ошибка / неточность: </span>{wrong}</span></p><p className="book-mistake-right"><Check size={17} aria-hidden="true" /><span><strong>Верно:</strong> {right}</span></p><p className="book-mistake-reason">{reason}</p></div>)}</div></section>
    {reading && <ReadingPractice key={reading.chapter} lesson={reading} />}
    {listening && <ListeningPractice key={listening.id} lesson={listening} />}
    {chapter.usage && <BookUsagePanel usage={chapter.usage} chapterId={chapter.id} />}
    <section className="book-note book-speaking"><p className="book-eyebrow"><MessageSquare size={16} aria-hidden="true" /> Теперь ваша очередь</p><h2>{chapter.usage ? 'Ещё одно самостоятельное задание' : 'Примените в своей речи'}</h2><p>{chapter.task}</p><p className="book-small book-muted">Это самостоятельное задание. Свободный ответ автоматически не оценивается.</p></section>
    <div className="book-reading-complete"><CheckCircle2 size={24} aria-hidden="true" /><div><button type="button" className="book-button" aria-pressed={Boolean(state?.read)} onClick={() => update(current => ({ ...current, chapters: { ...current.chapters, [chapter.id]: { ...current.chapters[chapter.id], read: !current.chapters[chapter.id]?.read } } }))}>{state?.read && <Check size={17} />}{state?.read ? 'Прочитано — снять отметку' : 'Отметить главу прочитанной'}</button>
    <p className="book-small book-muted">Чтение и проверка — разные шаги.{state?.best !== undefined ? ` Лучший результат: ${Math.round(state.best * 100)}%. ${chapterPassed(state) ? 'Проверка пройдена.' : 'Для прохождения нужно 80%.'}` : ''}</p></div></div>
    <PracticeHub chapter={route[routeIndex]} store={store} initialSet={store.state?.selectedBookPractice} />
    {vocabulary.length > 0 && <aside className="book-note book-vocabulary"><h3>Слова по теме</h3>{vocabulary.map((slug, i) => <button type="button" className="book-button" key={slug} onClick={() => store.navigateToTextbookUnit(slug)}>
      {i === 0 && chapter.vocabulary ? 'Открыть связанный урок слов' : englishCourse.lessons.find(lesson => lesson.id === slug)?.title} <ArrowUpRight size={16} aria-hidden="true" />
    </button>)}</aside>}
    {applied && <aside className="book-note"><h3>{applied.title}</h3><p>{applied.outcome}</p><button type="button" className="book-button" onClick={() => store.navigateToBookChapter(applied.id)}>Открыть практическую главу {applied.level} <ArrowUpRight size={16} aria-hidden="true" /></button></aside>}
    {milestone && <LevelCheckpoint level={milestone} />}
    </div></div>
    <nav className="book-bottom" aria-label="Продолжение чтения">{previous && <button type="button" className="book-button" onClick={() => store.navigateToBookChapter(previous.id)}>← Предыдущая глава</button>}<button type="button" className="book-button" onClick={returnToList}>{returnToProgress ? 'К прогрессу курса' : 'Оглавление'}</button>{next ? <button type="button" className="book-button book-primary" onClick={() => store.navigateToBookChapter(next.id)}>Далее: {next.title} →</button> : selectedLevel ? <p>Это последняя глава уровня {level}. В оглавлении можно выбрать следующий раздел.</p> : <p>Вы дошли до конца книги. Вернитесь к главам с ошибками и попробуйте применить правила в собственной речи.</p>}</nav>
  </main>;
}
