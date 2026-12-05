import { useEffect, useRef, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import type { AppliedLesson, SpokenLine } from '../../data/books/en-ru/applied';
import type { GameStore } from '../../store/gameStore';
import { progressOwner } from '../../services/progressStorage';
import { BookRecording } from './BookRecording';
import { useBookProgress } from './bookProgress';
import { blankRun, caseFor, responseIssue, reviewDate, type DialogueRun, type Version } from './appliedProgress';

function SpokenPrompt({ line, broadcast }: { line: SpokenLine; broadcast: boolean }) {
  return <>
    <BookRecording id={line.id} label={broadcast ? 'Прослушать новость' : 'Прослушать собеседника'} />
    <details><summary>{broadcast ? 'Прочитать текст новости' : 'Прочитать реплику'}</summary><p lang="en">{line.text}</p></details>
  </>;
}

export function AppliedChapter({ lesson, store }: { lesson: AppliedLesson; store: GameStore }) {
  const { progress, owner, update, storageError } = useBookProgress();
  const history = progress.applied?.[lesson.id];
  const fromCourseProgress = store.state.screenHistory?.at(-1) === 'courseGoal';
  const [version, setVersion] = useState<Version>(() => history?.first?.finishedAt &&
    (store.state.selectedBookPractice === 'transfer' || (history.transfer && store.state.selectedBookPractice !== 'first')) ? 'transfer' : 'first');
  const run = history?.[version] ?? blankRun();
  const scenario = caseFor(lesson, version);
  const path = scenario.paths[run.path];
  const heading = useRef<HTMLHeadingElement>(null);
  const [checkedStep, setCheckedStep] = useState('');
  const stepKey = version + run.step;
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    heading.current?.focus({ preventScroll: true });
  }, [run.step, version]);

  const save = (change: (current: DialogueRun) => DialogueRun) => {
    if (owner !== progressOwner()) return;
    update(book => {
      const currentHistory = book.applied?.[lesson.id] ?? {};
      if (version === 'transfer' && !currentHistory.first?.finishedAt) return book;
      const current = currentHistory[version] ?? blankRun();
      if (current.step !== run.step || current.finishedAt) return book;
      return { ...book, applied: { ...book.applied, [lesson.id]: { ...currentHistory,
        [version]: { ...change(current), updatedAt: Date.now() } } } };
    });
  };
  const draft = run.responses[run.step] ?? '';
  const revise = (text: string) => save(current => {
    const responses: DialogueRun['responses'] = [...current.responses];
    responses[current.step] = text;
    return { ...current, responses };
  });
  const forward = () => {
    setCheckedStep(stepKey);
    save(current => {
      if (current.gist !== scenario.answer || responseIssue(scenario, current).length) return current;
      const step = current.step + 1;
      return { ...current, step, ...(step === 3 ? { finishedAt: Date.now() } : {}) };
    });
  };
  const titles = [scenario.title, 'Ответьте собеседнику', lesson.level === 'B1' ? 'Передайте главное' : 'Подтвердите договорённость', 'Ситуация пройдена'];
  const tasks = [scenario.task, path.questionTask, path.finalTask];
  const samples = [path.openingModel ?? scenario.model, path.questionModel, path.finalModel];
  const lines = [scenario.opening, path.reply, path.closing];
  const currentLine = lines[run.step];
  const hints = run.step < 3 && checkedStep === stepKey ? responseIssue(scenario, run) : [];
  return <main className="book-layout applied-layout">
    <header className="book-top"><button className="book-button" onClick={store.goBack}><ArrowLeft size={17} /> Назад</button><span>Практическая глава · {lesson.level}</span></header>
    <p className="book-eyebrow">{version === 'first' ? 'Первая ситуация' : 'Новая ситуация'} · {lesson.title}</p>
    <h1 ref={heading} tabIndex={-1}>{titles[run.step]}</h1>
    {storageError && <p role="alert">Ответы доступны до закрытия приложения. Не удалось записать их на устройство.</p>}
    {currentLine ? <section className="book-section level-checkpoint">
      <div className="practice-steps"><strong>Шаг {run.step + 1} из 3</strong><progress aria-label="Пройденные шаги диалога" value={run.step} max={3}/></div>
      {run.step === 0 && <p>{scenario.scene}</p>}
      <SpokenPrompt key={currentLine.id} line={currentLine} broadcast={run.step === 0 && lesson.level === 'B1'} />
      {run.step === 0 && <fieldset className="listening-choices"><legend>{scenario.question}</legend>{scenario.options.map(value =>
        <label key={value}><input type="radio" name="gist" checked={run.gist === value} onChange={() => save(current => ({ ...current, gist: value }))} /> {value}</label>)}
        {run.gist && <p role="status">{run.gist === scenario.answer ? 'Верно.' : scenario.clue}</p>}
      </fieldset>}
      {run.step === 1 && path.clarification && <fieldset className="listening-choices"><legend>{path.clarification.question}</legend>
        {path.clarification.options.map(value => <label key={value}><input type="radio" name="follow-up" checked={run.detail === value} onChange={() => save(current => ({ ...current, detail: value }))} /> {value}</label>)}
      </fieldset>}
      {run.gist === scenario.answer && <>
        {run.step === 0 && scenario.paths.length > 1 && <fieldset className="listening-choices"><legend>Как вы хотите продолжить?</legend>{scenario.paths.map((choice, i) =>
          <label key={choice.intent}><input type="radio" name="intent" checked={i === run.path} onChange={() => save(current => ({ ...current, path: i }))} /> {choice.intent}</label>)}</fieldset>}
        <label className="checkpoint-field">{tasks[run.step]}<textarea lang="en" rows={3} maxLength={2000}
          value={draft} onChange={e => revise(e.target.value)} /></label>
        {run.step === 0 && lesson.level === 'A2' && <p className="book-small book-muted">Произнесите ответ вслух и введите его в поле. Продолжение зависит от выбранного предложения.</p>}
        {draft.trim() && <details key={'model-' + run.step}><summary>Сравнить с примером</summary><p lang="en">{samples[run.step]}</p><p className="book-small book-muted">{run.step === 1 ? 'Вы ответили на слова собеседника и уточнили то, что вам нужно узнать?' : 'Сравните смысл со своей репликой. Вы можете сформулировать ответ иначе.'}</p></details>}
        {hints.length > 0 && <ul aria-live="polite">{hints.map(hint => <li key={hint}>{hint}</li>)}</ul>}
        <button className="book-button book-primary" onClick={forward}>{run.step === 2 ? 'Проверить детали сообщения' : 'Послушать ответ'}</button>
      </>}
    </section> : <>
      <p>{version === 'first' ? 'Первая ситуация завершена. Закрепите навык с другим собеседником и новыми деталями.' : 'Вы применили этот навык в двух разных ситуациях.'}</p>
      <blockquote className="reading-passage" lang="en">{run.responses[2]}</blockquote>
      <details><summary>Посмотреть свои реплики и примеры</summary>{run.responses.map((response, i) =>
        <section key={i}><p lang="en">{lines[i].text}</p><p><strong>Ваш ответ</strong> <span lang="en">{response}</span></p><p><strong>Пример</strong> <span lang="en">{samples[i]}</span></p></section>)}</details>
      {version === 'first' && <p className="book-small book-muted">Повторение появится на главном экране с {new Date(reviewDate(run.finishedAt!)).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' })}.</p>}
      {version === 'first' && <button className="book-button" onClick={() => setVersion('transfer')}>{history?.transfer?.finishedAt ? 'Посмотреть вторую ситуацию' : 'Открыть новую ситуацию'}</button>}
      {version === 'transfer' && <button className="book-button" onClick={() => setVersion('first')}>Посмотреть первую ситуацию</button>}
      {fromCourseProgress
        ? <button className="book-button book-primary" onClick={store.goBack}>Посмотреть прогресс курса</button>
        : <button className="book-button book-primary" onClick={() => store.replaceScreen('textbook')}>К самоучителю</button>}
    </>}
  </main>;
}
