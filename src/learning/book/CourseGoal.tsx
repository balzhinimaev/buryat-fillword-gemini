import { useEffect, useRef } from 'react';
import { ArrowLeft, BookOpen, Check, ChevronDown, Layers3, MessageCircle, PenLine } from 'lucide-react';
import type { GameStore } from '../../store/gameStore';
import { progressOwner } from '../../services/progressStorage';
import { BookLevelPicker } from './BookLevelPicker';
import { englishCourse } from '../../courses/english';
import { useBookProgress, type BookProgress } from './bookProgress';
import { milestones } from '../../data/books/en-ru/practical';
import { B2Shelf } from './b2/B2Shelf';
import { b2Status, overall } from './b2/progress';
import { chapterVocabulary } from './courseVocabulary';
import { createExam, examItems, examMinimum, examPassMark, finalDialogueId, coreChapters, coreMixedSets, courseMastery, type CourseGoal as Goal } from './mastery';

import { StudyTimer } from './StudyTimer';
import { stopped, writtenExamSeconds } from './timing';

interface RouteStep { id: string; label: string; done: boolean; open: () => void }

function RouteGroup({ title, steps, description, icon }: { title: string; steps: RouteStep[]; description: string; icon: React.ReactNode }) {
  return <details className="goal-group"><summary>
    {icon}<strong>{title}</strong><span>{steps.filter(step => step.done).length} / {steps.length}</span><ChevronDown size={16} aria-hidden="true" />
  </summary><p>{description}</p><ul>{steps.map(step => <li key={step.id}><button className="goal-row" onClick={step.open}>
    <span className="goal-dot" data-done={step.done}>{step.done && <Check size={12} />}</span>
    <span>{step.label}</span><span className="book-sr-only">{step.done ? 'Сдано' : 'К проверке'}</span>
  </button></li>)}</ul></details>;
}

export function CourseGoal({ store }: { store: GameStore }) {
  const { progress, owner, update, storageError } = useBookProgress();
  const status = courseMastery(progress);
  const b2 = b2Status(progress.b2);
  const percent = overall(status,b2);
  const complete = status.complete && b2.complete;
  const goal = progress.goal || {};
  const exam = goal.exam;
  const answer = exam?.draft ?? '';
  const examSection = useRef<HTMLElement>(null);
  const examInput = useRef<HTMLInputElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (examInput.current) {
      examInput.current.focus({ preventScroll: true });
      examSection.current?.scrollIntoView?.({ block: 'start' });
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' }); heading.current?.focus({ preventScroll: true });
    }
  }, []);
  const save = (change: (current: Goal, snapshot: BookProgress) => Goal) => {
    if (owner !== progressOwner()) return;
    update(current => ({ ...current, goal: change(current.goal || {}, current) }));
  };
  const grammar = coreChapters.map((ch) => ({
    kind: 'Проверка главы', id: ch.id, label: `${Number(ch.id.slice(3))}. ${ch.title}`, done: status.chapterDone(ch.id), open: () => store.navigateToBookChapter(ch.id, 'base'),
  }));
  const mixed = coreMixedSets.map(({ chapter, set }) => ({
    kind: 'Смешанная проверка', id: set.id, label: set.title, done: status.mixedDone(chapter, set.id), open: () => store.navigateToBookChapter(chapter, set.id),
  }));
  const vocab = englishCourse.lessons.map(lesson => ({
    kind: 'Словарный квиз', id: lesson.id, label: lesson.title, done: status.passedWords.has(lesson.id), open: () => store.navigateToTextbookUnit(lesson.id),
  }));
  const levels = milestones.map(m => ({
    kind: 'Практическая проверка', id: m.chapter, label: m.level + ' · ' + m.title,
    done: !!goal.checkpoints?.[m.level]?.passedOn, open: () => store.navigateToBookChapter(m.chapter, 'checkpoint'),
  }));
  const next = coreChapters.flatMap((ch, i) => [
    grammar[i], ...vocab.filter(s => chapterVocabulary(ch).includes(s.id)), ...mixed.filter(s => s.id === ch.id + '-mixed'),
    ...levels.filter(s => s.id === ch.id),
  ]).concat(vocab).find(s => !s.done);
  const examLength = exam?.order.length ?? coreChapters.length;
  const item = exam && examItems.get(exam.order[exam.answers.length]);
  const startExam = () => {
    save((current, snapshot) => {
      const currentStatus = courseMastery(snapshot);
      if (!currentStatus.ready || currentStatus.written || (current.exam && !currentStatus.final)) return current;
      return { ...current, exam: { ...createExam(current.exam), updatedAt: Date.now() } };
    });
    requestAnimationFrame(() => examInput.current?.focus());
  };
  const updateExamAnswer = (value: string, submit = false) => {
    if (!exam || !item || (submit && !value.trim())) return;
    save(current => {
      const active = current.exam;
      if (!active || active.answers.length !== exam.answers.length || active.order[active.answers.length] !== item.id) return current;
      const change = submit ? { draft: '', answers: [...active.answers, value.trim()] } : { draft: value };
      const timer = submit && active.answers.length + 1 === active.order.length ? stopped(active.timer,writtenExamSeconds,Date.now()) : active.timer;
      return { ...current, exam: { ...active, ...change, timer, updatedAt: Date.now() } };
    });
  };
  const nextAnswer = () => {
    updateExamAnswer(answer, true);
    requestAnimationFrame(() => (examInput.current ?? examSection.current)?.focus());
  };
  const openDialogue = () => store.navigateToBookChapter(finalDialogueId, 'first');
  const goToFinal = () => {
    if (status.written) return openDialogue();
    examSection.current?.focus(); examSection.current?.scrollIntoView?.({ block: 'start' });
  };
  return <main className="book-layout goal-layout">
    <header className="book-top"><button className="book-button" onClick={store.goBack}><ArrowLeft size={17} /> Назад</button><span>Английский / Самоучитель</span></header>
    <section className="goal-hero">
      <div>
        <p className="goal-course-name">Английский · A1–B2</p><h1 ref={heading} tabIndex={-1}>{complete ? 'Курс освоен' : 'Прогресс курса'}</h1>
        <p>Пройдено проверок: {status.count + b2.count} из {status.total + b2.total}</p>
      </div>
      <div className="goal-dial" style={{ backgroundImage: `conic-gradient(var(--book-cover-button) ${percent}%, #ffffff30 0)` }}><strong>{percent}<small>%</small></strong></div>
    </section>
    <BookLevelPicker reading={progress.chapters} onSelect={level => {
      update(current => ({ ...current, level }));
      store.navigate('textbook');
    }} />
    <nav className="goal-stages" aria-label="Зачёты курса">{[
      { title:'Зачёты A1–B1', target:'goal-core', count:status.count, total:status.total },
      { title:'Зачёты B2', target:'goal-b2', count:b2.count, total:b2.total },
    ].map(stage=><button key={stage.target} onClick={()=>document.getElementById(stage.target)?.focus()}>
      <span><strong>{stage.title}</strong><span>{stage.count} / {stage.total} <ChevronDown size={14} aria-hidden="true"/></span></span>
      <progress aria-label={stage.title} value={stage.count} max={stage.total}/>
    </button>)}</nav>
    <details className="b2-reward"><summary>Моя награда{progress.b2?.reward?.trim() ? ' · ' + progress.b2.reward.trim() : ''}</summary>
      <label className="checkpoint-field">Что ждёт вас после освоения курса?
        <input placeholder="Например, iPad" maxLength={60} value={progress.b2?.reward ?? ''} onChange={event=>{
          const reward = event.target.value;
          if (progressOwner() === owner) update(current=>({...current, b2:{...current.b2, activities:current.b2?.activities ?? {}, reward}}));
        }}/>
      </label>
      <p>{complete ? 'Цель достигнута. Все проверки английского пройдены.' : 'Цель будет достигнута после всех проверок A1–B2.'} Название награды видно в этом профиле.</p>
    </details>
    {storageError && <p role="alert" className="book-note">Хранилище недоступно. Результат сохранён только до закрытия приложения.</p>}
    {!status.complete && <section className="goal-next">
      <div><p className="book-eyebrow">{next ? `Дальше · ${next.kind}` : 'Следующая проверка'}</p><h2>{next?.label || (status.written ? 'Диалог с Сэмом' : 'Письменный зачёт')}</h2></div>
      <button className="book-button book-primary" onClick={next?.open || goToFinal}>{next ? 'Открыть занятие' : 'Перейти к заданию'}</button>
    </section>}
    <h2 id="goal-core" tabIndex={-1}>{status.complete ? 'Ступень B1 освоена' : 'Ступени A1–B1'}</h2>
    <p>Проверки A1–B1 · {status.count} / {status.total}</p>
    <p className="book-muted">Прочитанное можно отметить в конце главы. В общий прогресс входят сданные проверки. Счётчик прочитанных глав помогает следить за занятиями.</p>
    <div className="goal-groups">
      <RouteGroup title="Практические проверки A1–B1" steps={levels} icon={<MessageCircle size={19} />} description="Прочитайте материал, прослушайте запись, ответьте на реплику из задания и напишите сообщение. Проверку можно открыть в любой момент." />
      <RouteGroup title="Проверки глав" steps={grammar} icon={<BookOpen size={19} />} description="Для каждой главы дайте хотя бы 4 верных ответа из 5 в базовой проверке." />
      <RouteGroup title="Словарные уроки" steps={vocab} icon={<PenLine size={19} />} description="В каждом уроке пройдите словарный квиз. Для зачёта нужно хотя бы 5 верных ответов из 6." />
      <RouteGroup title="Смешанные проверки" steps={mixed} icon={<Layers3 size={19} />} description="В каждом блоке перемешаны правила четырёх глав. Нужно хотя бы 8 верных ответов из 10." />
    </div>
    <section className="goal-final" ref={examSection} tabIndex={-1} aria-labelledby="goal-exam-title">
      <p className="book-eyebrow"><PenLine size={16} /> Финал B1 · Часть 1</p><h2 id="goal-exam-title">Письменный зачёт</h2>
      <p>По одному примеру из каждой главы этого варианта. Введите ответы самостоятельно. Для зачёта нужно {exam ? examPassMark(exam) : examMinimum} из {examLength}. Разбор появится в конце.</p>
      {exam && (item || exam.timer) && <StudyTimer limit={writtenExamSeconds} locked={!item} timer={exam.timer}
        onChange={timer=>save(current=>current.exam?.order.join() === exam.order.join() && current.exam.answers.length < exam.order.length ? {...current, exam:{...current.exam,timer,updatedAt:Date.now()}} : current)}/>}
      {!status.ready && !exam ? <p className="goal-condition">Откроется после всех проверок глав, слов и смешанных блоков.</p>
        : item && exam ? <form className="goal-question" onSubmit={e => { e.preventDefault(); nextAnswer(); }}>
          <p aria-live="polite">Задание {exam.answers.length + 1} из {exam.order.length}</p>
          <progress aria-label="Ответы в зачёте" value={exam.answers.length} max={exam.order.length} />
          <label htmlFor="goal-answer">{item.prompt}</label>
          <input ref={examInput} id="goal-answer" autoComplete="off" autoCapitalize="off" spellCheck={false} value={answer} maxLength={120} onChange={e => updateExamAnswer(e.target.value)} />
          <button className="book-button book-primary" disabled={!answer.trim()}>{exam.answers.length + 1 === exam.order.length ? 'Завершить зачёт' : 'Принять ответ'}</button>
          <small>Принятые ответы сохраняются на этом устройстве.</small>
        </form> : <>
          {status.final && <div role="status"><h3>{status.written ? 'Зачёт сдан' : 'Попробуйте ещё раз'} · {status.final.score} из {examLength}</h3>
            {status.final.missed.length > 0 && <details><summary>Разобрать ошибки ({status.final.missed.length})</summary><ul className="goal-misses">{status.final.missed.map(id => {
              const missed = examItems.get(id)!;
              return <li key={id}><p>{missed.prompt}</p><p>Ваш ответ: {exam!.answers[exam!.order.indexOf(id)]}. Ответ по ключу: <strong>{missed.answers[0]}</strong></p><button className="book-button" onClick={() => store.navigateToBookChapter(missed.chapter)}>Повторить главу {Number(missed.chapter.slice(3))}</button></li>;
            })}</ul></details>}
          </div>}
          {!status.written && <button className="book-button book-primary" disabled={!status.ready} onClick={startExam}>{status.final ? 'Начать другой вариант' : 'Начать зачёт'}</button>}
        </>}
    </section>
    <section className="goal-final" aria-labelledby="goal-dialogue-title">
      <p className="book-eyebrow"><MessageCircle size={16} /> Финал B1 · Часть 2</p><h2 id="goal-dialogue-title">Диалог с Сэмом</h2>
      <p>Вы пригласили Сэма в кино, но у него изменились планы. Прослушайте или прочитайте его реплику, предложите свой вариант и уточните детали встречи. Ответ Сэма зависит от вашего выбора.</p>
      <p className="book-muted">Приложение проверит понимание первой реплики и детали вашего итогового сообщения. Пройденный диалог зачтётся автоматически.</p>
      {status.dialogue ? <p className="goal-condition"><Check size={16} /> Диалог зачтён</p> : status.written
        ? <button className="book-button book-primary" onClick={openDialogue}>{progress.applied?.[finalDialogueId]?.first ? 'Продолжить диалог' : 'Начать диалог'}</button>
        : <p className="goal-condition">Откроется после письменного зачёта.</p>}
    </section>
    <div id="goal-b2" role="region" aria-label="Проверки ступени B2" tabIndex={-1}><B2Shelf store={store} progress={progress.b2} compact/></div>
    <footer className="book-footer">Результаты сохраняются в этом профиле на этом устройстве.</footer>
  </main>;
}
