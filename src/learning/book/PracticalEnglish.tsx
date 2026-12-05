import { useState } from 'react';
import type { ReadingLesson } from '../../data/books/en-ru/reading';
import { listeningVariations, type ListeningLesson, type Milestone } from '../../data/books/en-ru/practical';
import { writingHints } from './writing';
import { BookRecording } from './BookRecording';
import { progressOwner } from '../../services/progressStorage';
import { useBookProgress } from './bookProgress';
import { canComplete, currentScenario, detailCorrect, passedDetails, newAttempt, type CheckpointAttempt } from './checkpoints';

import { StudyTimer } from './StudyTimer';
import { checkpointSeconds, stopped } from './timing';

export function ListeningPractice({ lesson }: { lesson: ListeningLesson }) {
  const variation = listeningVariations[lesson.id];
  const [second, setSecond] = useState(false);
  return <ListeningExercise key={second ? 'second' : 'first'} lesson={(second && variation) || lesson}
    onSwitch={variation ? () => setSecond(!second) : undefined} second={second} />;
}
function ListeningExercise({ lesson, onSwitch, second }: { lesson: ListeningLesson; onSwitch?: () => void; second: boolean }) {
  const [heard, setHeard] = useState(false);
  const [answer, setAnswer] = useState('');
  return <section className="book-section practical-lesson" aria-label="Аудирование">
    <p className="book-eyebrow">Аудирование</p><h2>{lesson.title}</h2>
    <p>{lesson.prompt}</p>
    <BookRecording id={lesson.id} label={lesson.title} onListened={() => setHeard(true)} />
    <fieldset className="listening-choices" disabled={!heard}><legend className="book-sr-only">Ответ по записи</legend>{lesson.choices.map(option =>
      <label key={option}><input type="radio" name={lesson.id} checked={answer === option} onChange={() => setAnswer(option)} /> {option}</label>)}</fieldset>
    {answer && <p role="status">{answer === lesson.answer ? 'Верно. ' + lesson.explain : 'Прослушайте ещё раз и проверьте свой выбор.'}</p>}
    <details><summary>Текст записи</summary><p lang="en">{lesson.transcript}</p></details>
    <p>{lesson.followUp}</p>
    {onSwitch && (second || answer === lesson.answer) && <button type="button" className="book-button" onClick={onSwitch}>{second ? 'Вернуться к первой записи' : 'Попробовать с другими деталями'}</button>}
  </section>;
}

export function LevelCheckpoint({ level }: { level: Milestone }) {
  const { progress, owner, update, storageError } = useBookProgress();
  const attempt = progress.goal?.checkpoints?.[level.level] ?? newAttempt();
  const scenario = currentScenario(level, attempt);
  const [showWritingFeedback, setShowWritingFeedback] = useState(false);
  const feedback = writingHints(scenario.id, attempt.message);
  const save = (change: (current: CheckpointAttempt) => CheckpointAttempt) => {
    if (owner !== progressOwner()) return;
    update(book => {
      const checkpoints = book.goal?.checkpoints ?? {};
      const current = checkpoints[level.level] ?? newAttempt();
      if (current.round !== attempt.round) return book;
      const changed = change(current);
      if (changed === current) return book;
      return { ...book, goal: { ...book.goal, checkpoints: { ...checkpoints, [level.level]: { ...changed, updatedAt: Date.now() } } } };
    });
  };
  const correct = passedDetails(scenario, attempt);
  const graded = attempt.gradedDetails ?? attempt.details;
  const accepted = (index: number) => attempt.reviewed && detailCorrect(scenario, index, graded[index]);
  const nextVersion = () => {
    setShowWritingFeedback(false);
    save(current => ({ ...newAttempt(current.round + 1), passedOn: current.passedOn }));
  };
  return <section id="level-checkpoint" tabIndex={-1} className="book-section level-checkpoint" aria-labelledby="checkpoint-title">
    <p className="book-eyebrow">Практическая проверка · {level.level} · Вариант {attempt.round % 2 + 1}</p>
    <h2 id="checkpoint-title">{scenario.title}</h2>
    <ol className="checkpoint-route" aria-label="Этапы практической проверки">{['Понимание','Диалог','Письмо'].map((name,i)=>{
      const step=attempt.submitted ? 3 : !correct ? 0 : attempt.changeShown ? 2 : 1;
      return <li key={name} data-done={i<step} aria-current={i===step?'step':undefined}><span aria-hidden="true">{i<step?'✓':i+1}</span>{name}</li>;
    })}</ol>
    {(!attempt.submitted || attempt.timer) && <StudyTimer limit={checkpointSeconds[level.level]} timer={attempt.timer} locked={attempt.submitted} onChange={timer=>save(current=>current.submitted ? current : {...current,timer})}/>}
    {attempt.passedOn && <p className="book-note" role="status">Практическая проверка {level.level} пройдена.</p>}
    {storageError && <p role="alert">Хранилище недоступно. Ответы сохранены до закрытия приложения.</p>}
    <h3>Прочитайте и прослушайте</h3><blockquote lang="en">{scenario.notice}</blockquote>
    <BookRecording key={scenario.id} id={scenario.id} label={scenario.title} onListened={() => save(current => ({ ...current, heard: true }))} />
    <form onSubmit={e => { e.preventDefault(); save(current => current.heard && scenario.details.every((_, i) => current.details[i]?.trim()) ? { ...current, reviewed: true, gradedDetails: [...current.details] } : current); }}>
      {scenario.details.map((detail, i) => <label className="checkpoint-field" key={scenario.id + i}>
        <small>{detail.source === 'listen' ? 'Из записи' : 'Из текста'}</small>{detail.label}
        <input value={attempt.details[i] ?? ''} readOnly={accepted(i)} maxLength={100} autoComplete="off" onChange={e => {
          const value = e.target.value;
          save(current => {
            if (current.reviewed && detailCorrect(scenario, i, (current.gradedDetails ?? current.details)[i])) return current;
            const details = [...current.details]; details[i] = value; return { ...current, details };
          });
        }} />
        {attempt.reviewed && <span>{accepted(i) ? 'Верно' : attempt.details[i] !== graded[i] ? 'Исправлено. Проверьте ответ.' : detail.hint}</span>}
      </label>)}
      {!correct && <><button className="book-button book-primary" disabled={!attempt.heard || !scenario.details.every((_, i) => attempt.details[i]?.trim())}>{attempt.reviewed ? 'Проверить исправления' : 'Проверить понимание'}</button>
        {!attempt.heard && <p className="book-small book-muted">Прослушайте запись до конца. Её можно повторить.</p>}</>}
    </form>
    {attempt.reviewed && <>
      <details><summary>Разобрать запись</summary><p lang="en">{scenario.transcript}</p></details>
      {!correct ? <div role="status"><p>Верные ответы сохранены. Исправьте отмеченные детали выше и проверьте ещё раз.</p><button className="book-button" onClick={nextVersion}>Другой вариант</button></div> : <>
        <h3 id="checkpoint-speaking" tabIndex={-1}>Обсудите ситуацию</h3><p>{scenario.speaking}</p>
        <p className="book-small book-muted">Ответьте вслух самостоятельно. Затем откройте следующую реплику в приложении и продолжите диалог.</p>
        {attempt.changeShown ? <blockquote>{scenario.change}</blockquote> : <button className="book-button" onClick={() => save(current => ({ ...current, changeShown: true }))}>Открыть реплику собеседника</button>}
        {attempt.changeShown && <><h3 id="checkpoint-writing" tabIndex={-1}>Напишите ответ</h3>
          <label className="checkpoint-field">{scenario.writing}<textarea lang="en" rows={5} value={attempt.message} maxLength={3000} readOnly={attempt.submitted} onChange={e => {
            const message = e.target.value;
            save(current => current.submitted ? current : { ...current, message, criteria: [] });
          }} /></label>
          {attempt.message.trim() && <details><summary>Сравнить с примером</summary><p lang="en">{scenario.model}</p></details>}
          {!attempt.submitted && feedback.length > 0 && <>
            <button type="button" className="book-button" onClick={() => setShowWritingFeedback(true)}>Что доработать?</button>
            {showWritingFeedback && <ul aria-live="polite">{feedback.map(hint => <li key={hint}>{hint}</li>)}</ul>}
          </>}
          {(attempt.submitted || !feedback.length) && <>
            <fieldset className="goal-rubric" disabled={attempt.submitted}><legend>Самооценка письма и разговора</legend>{scenario.criteria.map((criterion, i) => <label key={criterion}>
              <input type="checkbox" checked={attempt.criteria[i] ?? false} onChange={e => {
                const checked = e.target.checked;
                save(current => {
                  if (current.submitted) return current;
                  const criteria = [...current.criteria]; criteria[i] = checked; return { ...current, criteria };
                });
              }} />{criterion}</label>)}</fieldset>
            {!attempt.submitted && <button className="book-button book-primary" disabled={!canComplete(level, attempt)} onClick={() => save(current => canComplete(level, current)
              ? { ...current, submitted: true, timer:stopped(current.timer,checkpointSeconds[level.level],Date.now()), passedOn: current.passedOn ?? new Date().toISOString() } : current)}>Сохранить результат {level.level}</button>}
          </>}
        </>}
        {attempt.submitted && <button className="book-button" onClick={nextVersion}>Потренироваться на другом варианте</button>}
      </>}
    </>}
  </section>;
}

export function ReadingPractice({ lesson }: { lesson: ReadingLesson }) {
  const [answer, setAnswer] = useState('');
  return <section className="book-section practical-lesson" aria-label="Практика чтения">
    <p className="book-eyebrow">Чтение и письмо</p><h2>{lesson.title}</h2>
    <p lang="en" className="reading-passage">{lesson.text}</p>
    <fieldset className="listening-choices"><legend>{lesson.question}</legend>{lesson.options.map(option => <label key={option}>
      <input type="radio" name={'read-' + lesson.chapter} checked={answer === option} onChange={() => setAnswer(option)} /> {option}</label>)}</fieldset>
    {answer && <p role="status">{answer === lesson.answer ? 'Верно.' : 'Попробуйте ещё раз.'} {lesson.explanation}</p>}
    <p>{lesson.task}</p><details><summary>Пример ответа</summary><p lang="en">{lesson.sample}</p></details>
  </section>;
}
