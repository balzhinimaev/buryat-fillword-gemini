import { useEffect, useRef } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Headphones,
  Languages,
  MessageCircle,
  PenLine,
  RotateCcw,
} from 'lucide-react';
import { b2Units } from '../../../data/books/en-ru/b2';
import {
  finalReading,
  finalListening,
  finalSpeaking,
  finalWriting,
} from '../../../data/books/en-ru/b2/finals';
import type { GameStore } from '../../../store/gameStore';
import { progressOwner } from '../../../services/progressStorage';
import { useBookProgress } from '../bookProgress';
import { BookRecording } from '../BookRecording';
import { ForkExercise } from './ForkExercise';
import { VoiceAnswer } from './VoiceAnswer';
import { StudyTimer } from '../StudyTimer';
import { b2TestSeconds, stopped } from '../timing';
import {
  assessment,
  lessons,
  lessonNames,
  skills,
  finalNames,
  blank,
  b2Status,
  nextB2,
  questionsFor,
  grade,
  words,
  type Lesson,
  type Skill,
  type Attempt,
} from './progress';

const stepIcons = {
  reading: BookOpen,
  listening: Headphones,
  grammar: Languages,
  speaking: MessageCircle,
  writing: PenLine,
  check: ClipboardCheck,
};
const shortNames = {
  reading: 'Чтение',
  listening: 'Аудио',
  grammar: 'Грамматика',
  speaking: 'Диалог',
  writing: 'Письмо',
  check: 'Проверка',
};
export default function B2Lesson({ store }: { store: GameStore }) {
  const { owner, progress, update, storageError } = useBookProgress();
  const id = store.state.selectedBookChapter?.slice(3);
  const unit = b2Units.find((u) => u.id === id),
    isFinal = id === 'final';
  const steps: readonly Lesson[] = isFinal ? skills : lessons;
  const selected = store.state.selectedBookPractice as Lesson;
  const lesson = steps.includes(selected) ? selected : steps[0];
  const key = id + '.' + lesson;
  const status = b2Status(progress.b2),
    allowed = !!unit || (isFinal && status.ready);
  const run = progress.b2?.activities[key] ?? blank(),
    form = run.round % 2;
  const timedLimit = b2TestSeconds(lesson, isFinal);
  const exam = isFinal || lesson === 'check';
  const locked = run.passed || (exam && run.submitted);
  const paper = unit && assessment(unit, run.round);
  const questions = questionsFor(unit, lesson, run.round);
  const result = run.submitted ? grade(unit, lesson, run) : undefined;
  const feedback = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (allowed && owner === progressOwner())
      update((p) => ({
        ...p,
        b2: { ...p.b2, activities: p.b2?.activities ?? {}, last: key, updatedAt: Date.now() },
      }));
  }, [key, allowed, owner, update]);
  function save(change: (current: Attempt) => Attempt) {
    if (!allowed || owner !== progressOwner()) return;
    update((p) => {
      if (isFinal && !b2Status(p.b2).ready) return p;
      const activities = p.b2?.activities ?? {},
        current = activities[key] ?? blank();
      if (current.passed || current.round !== run.round) return p;
      return {
        ...p,
        b2: {
          ...p.b2,
          last: key,
          updatedAt: Date.now(),
          activities: { ...activities, [key]: change(current) },
        },
      };
    });
  }
  const patch = (fields: Partial<Attempt>) =>
    save((current) => (current.submitted && exam ? current : { ...current, submitted: false, ...fields }));
  const choose = (i: number, v: string) =>
    save((current) => {
      if (exam && current.submitted) return current;
      const answers = [...current.answers];
      answers[i] = v;
      return { ...current, submitted: false, answers };
    });
  const go = (module: string, target: Lesson) => store.navigateToBookChapter('b2-' + module, target);
  const title = unit?.title ?? 'Финал B2';
  const source =
    lesson === 'reading'
      ? (unit?.reading ?? finalReading[form])
      : lesson === 'listening'
        ? (unit?.listening ?? finalListening[form])
        : lesson === 'check'
          ? paper?.check
          : undefined;
  const write =
    lesson === 'check'
      ? paper?.transfer
      : lesson === 'writing'
        ? (unit?.writing ?? finalWriting[form])
        : undefined;
  const speaking = finalSpeaking[form],
    route = speaking.routes[run.route];
  const setClip = (i: number, clip: NonNullable<Attempt['clips'][number]>) =>
    save((current) => {
      if (
        current.route !== run.route ||
        current.submitted ||
        current.clips.slice(0, i).some((c, n) => c?.text !== run.clips[n]?.text) ||
        current.clips.slice(0, i).length !== i
      )
        return current;
      const clips = current.clips.slice(0, i);
      clips[i] = clip;
      return { ...current, submitted: false, clips };
    });
  const ready =
    questions.every((_, i) => !!run.answers[i]) &&
    (lesson !== 'listening' || run.heard) &&
    (!write || !!run.text.trim()) &&
    (lesson !== 'speaking' ||
      (unit ? !!run.text.trim() && unit.fork.cases.every((_, i) => !!run.answers[i]) : !!run.clips[2]));
  const next = steps[steps.indexOf(lesson) + 1];
  const pendingFinal = skills.find((s) => !status.has('final.' + s));
  const finishedModule = !!unit && lesson === 'check';
  let destination: { module: string; step: Lesson; label: string } | undefined;
  if (isFinal || (finishedModule && status.ready)) {
    if (pendingFinal)
      destination = { module: 'final', step: pendingFinal, label: 'Финал B2 · ' + finalNames[pendingFinal] };
  } else if (unit && next) {
    destination = { module: unit.id, step: next, label: 'Дальше · ' + lessonNames[next] };
  } else if (finishedModule) {
    const suggested = nextB2(progress.b2);
    if (suggested) {
      const [module, step] = suggested.split('.');
      destination = { module, step: step as Lesson, label: 'Следующий модуль' };
    }
  }
  function advance() {
    if (destination) go(destination.module, destination.step);
    else store.replaceScreen('courseGoal');
  }
  function submit() {
    save((current) => ({
      ...current,
      timer: timedLimit === undefined ? undefined : stopped(current.timer, timedLimit, Date.now()),
      submitted: true,
      passed: grade(unit, lesson, current).passed,
    }));
    requestAnimationFrame(() => feedback.current?.focus());
  }
  return (
    <main className="book-layout b2-reader">
      <header className="book-top">
        <button className="book-button" onClick={store.goBack}>
          <ArrowLeft size={17} /> Назад
        </button>
        <span>Английский / B2</span>
      </header>
      <div className="b2-reader-title">
        <p className="book-eyebrow">
          {isFinal ? 'Итоговая проверка' : `Модуль ${b2Units.findIndex((u) => u.id === id) + 1} из 8`}
        </p>
        <h1 ref={heading} tabIndex={-1}>
          {title}
        </h1>
        {unit && <p>{unit.aim}</p>}
      </div>
      {!allowed ? (
        <p className="book-note">Сначала пройдите проверки восьми модулей B2.</p>
      ) : (
        <>
          <div className="b2-workspace">
            <nav className="b2-steps" aria-label={isFinal ? 'Части финала B2' : 'Занятия модуля'}>
              <div className="b2-plan-label">
                <strong>{isFinal ? 'Части финала' : 'План модуля'}</strong>
                <span>
                  {steps.filter((s) => status.has(id + '.' + s)).length} / {steps.length}
                </span>
              </div>
              <div className="b2-step-list">
                {steps.map((s) => {
                  const Icon = stepIcons[s],
                    done = status.has(id + '.' + s);
                  const label = isFinal ? finalNames[s as Skill] : lessonNames[s];
                  return (
                    <button
                      key={s}
                      aria-label={label + (done ? ' · Пройдено' : '')}
                      aria-current={s === lesson ? 'step' : undefined}
                      data-done={done || undefined}
                      onClick={() => go(id!, s)}
                    >
                      <Icon size={17} aria-hidden="true" />
                      <span className="b2-step-long">{label}</span>
                      <span className="b2-step-short">
                        {isFinal && s === 'speaking' ? 'Говорение' : shortNames[s]}
                      </span>
                      {done && <Check size={13} className="b2-step-check" aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>
            </nav>
            <section className="book-section b2-task">
              <div className="b2-task-heading">
                <p className="book-eyebrow">
                  {isFinal ? `Финал B2 · Вариант ${form + 1}` : `Занятие ${steps.indexOf(lesson) + 1} из 6`}
                </p>
                <h2>{isFinal ? finalNames[lesson as Skill] : lessonNames[lesson]}</h2>
              </div>
              {timedLimit !== undefined && (!locked || run.timer) && (
                <StudyTimer
                  limit={timedLimit}
                  timer={run.timer}
                  locked={locked}
                  onChange={(timer) => save((current) => ({ ...current, timer }))}
                />
              )}
              {lesson === 'check' && <p className="book-small">Новая ситуация · Вариант {form + 1}</p>}
              {isFinal && (
                <h3>
                  {lesson === 'reading'
                    ? finalReading[form].title
                    : lesson === 'listening'
                      ? finalListening[form].title
                      : lesson === 'writing'
                        ? finalWriting[form].title
                        : speaking.title}
                </h3>
              )}
              {lesson === 'listening' && source ? (
                <>
                  <p>Прослушайте материал до конца. Обратите внимание, какие выводы и условия меняются.</p>
                  <BookRecording
                    key={key + form}
                    id={'b2/' + (unit ? unit.id + '-listen' : 'listening-' + form)}
                    label="Запись для аудирования B2"
                    onListened={() => {
                      if (!run.heard) patch({ heard: true });
                    }}
                  />
                  {(!isFinal || run.submitted) && (
                    <details>
                      <summary>Текст записи</summary>
                      <p lang="en">{source.text}</p>
                    </details>
                  )}
                </>
              ) : (
                source && (
                  <div lang="en" className="reading-passage">
                    {source.text.split('\n\n').map((s) => (
                      <p key={s}>{s}</p>
                    ))}
                  </div>
                )
              )}
              {unit && lesson === 'grammar' && (
                <>
                  <p>{unit.rule}</p>
                  <dl className="b2-examples">
                    {unit.examples.map(([en, ru]) => (
                      <div key={en}>
                        <dt lang="en">{en}</dt>
                        <dd>{ru}</dd>
                      </div>
                    ))}
                  </dl>
                  {unit.reference && (
                    <button
                      className="book-button"
                      onClick={() => store.navigateToBookChapter(unit.reference!)}
                    >
                      Повторить правило в самоучителе
                    </button>
                  )}
                </>
              )}
              {questions.length > 0 && (
                <p className="book-muted">
                  {isFinal || lesson === 'check'
                    ? 'Порог — 3 верных ответа из 4.'
                    : 'Для зачёта ответьте верно на оба вопроса.'}
                </p>
              )}
              {questions.map((q, i) => (
                <fieldset
                  key={q.prompt}
                  className="listening-choices"
                  disabled={locked || (lesson === 'listening' && !run.heard)}
                >
                  <legend>
                    {i + 1}. {q.prompt}
                  </legend>
                  {q.options.map((option) => (
                    <label key={option}>
                      <input
                        type="radio"
                        name={'q' + i}
                        checked={run.answers[i] === option}
                        onChange={() => choose(i, option)}
                      />{' '}
                      {option}
                    </label>
                  ))}
                  {run.submitted && (
                    <p className="b2-feedback" data-correct={run.answers[i] === q.answer}>
                      {run.answers[i] === q.answer ? 'Верно. ' : 'Ответ по ключу: ' + q.answer + '. '}
                      {q.explain}
                    </p>
                  )}
                </fieldset>
              ))}
              {unit && lesson === 'speaking' && (
                <ForkExercise
                  unit={unit}
                  run={run}
                  revise={(text) => patch({ text, citation: undefined })}
                  cite={(citation) => patch({ citation })}
                  choose={choose}
                />
              )}
              {write && (
                <>
                  {isFinal && (
                    <blockquote className="reading-passage" lang="en">
                      {finalWriting[form].brief}
                    </blockquote>
                  )}
                  <label className="checkpoint-field">
                    {write.prompt}
                    <textarea
                      lang="en"
                      maxLength={5000}
                      rows={isFinal ? 9 : 4}
                      disabled={locked}
                      value={run.text}
                      onChange={(e) => patch({ text: e.target.value })}
                    />
                  </label>
                  <div className="b2-writing-meta">
                    <span>
                      Слов в ответе: {words(run.text).length}
                      {isFinal ? ' / 180–220' : ''}
                    </span>
                    {run.text && !storageError && (
                      <span>
                        <Check size={13} aria-hidden="true" />{' '}
                        {run.submitted ? 'Ответ сохранён' : 'Черновик сохранён'}
                      </span>
                    )}
                  </div>
                  {run.submitted && (!isFinal || run.passed) && (
                    <details>
                      <summary>Сравнить с примером</summary>
                      <p lang="en">{write.model}</p>
                    </details>
                  )}
                </>
              )}
              {isFinal && lesson === 'speaking' && (
                <>
                  <p>{speaking.brief}</p>
                  <p className="book-small book-muted">
                    Основное выступление — 1–2 минуты, затем два коротких ответа. Речь распознаётся на
                    устройстве. Сохраняется расшифровка. В каждой части можно записать ответ заново или
                    выбрать собственную запись.
                  </p>
                  <fieldset className="listening-choices" disabled={locked}>
                    <legend>Ваша позиция</legend>
                    {speaking.routes.map((r, i) => (
                      <label key={r.label}>
                        <input
                          type="radio"
                          name="position"
                          checked={run.route === i}
                          onChange={() => patch({ route: i, clips: [] })}
                        />{' '}
                        {r.label}
                      </label>
                    ))}
                  </fieldset>
                  {locked ? (
                    <ol className="b2-oral-review">
                      {run.clips.map((clip, i) => (
                        <li key={i}>
                          <small>{i === 0 ? 'Основное выступление' : 'Ответ на вопрос ' + i}</small>
                          {i > 0 && <strong lang="en">{route.questions[i - 1]}</strong>}
                          <p lang="en">{clip?.text}</p>
                        </li>
                      ))}
                    </ol>
                  ) : (
                    <div key={form + '-' + run.route}>
                      <VoiceAnswer
                        label="1. Основное выступление"
                        value={run.clips[0]}
                        onSave={(clip) => setClip(0, clip)}
                      />
                      {route.questions.map(
                        (prompt, i) =>
                          run.clips[i] && (
                            <section key={prompt + run.clips[i]?.text}>
                              <h3>Вопрос {i + 1}</h3>
                              <BookRecording
                                id={`b2/oral-${form}-${run.route}-${i}`}
                                label={'Послушать вопрос ' + (i + 1)}
                              />
                              <details>
                                <summary>Прочитать вопрос</summary>
                                <p lang="en">{prompt}</p>
                              </details>
                              <VoiceAnswer
                                label={'Ответ на вопрос ' + (i + 1)}
                                value={run.clips[i + 1]}
                                onSave={(clip) => setClip(i + 1, clip)}
                              />
                            </section>
                          ),
                      )}
                    </div>
                  )}
                </>
              )}
              {isFinal && (lesson === 'speaking' || lesson === 'writing') && (
                <details className="b2-criteria">
                  <summary>Как выставляются баллы</summary>
                  <p>
                    По 0–3 балла за каждый критерий. Для зачёта нужно не меньше 2 по каждому.{' '}
                    {lesson === 'writing'
                      ? 'Проверяются факты задания, связки между предложениями, обращение и предложение адресату, объём и разнообразие текста.'
                      : 'Проверяются тема выступления, развёрнутый аргумент, ответы на два уточнения и разборчивость для распознавателя.'}{' '}
                    Это автоматическая проверка конкретной задачи.
                  </p>
                </details>
              )}
              {storageError && (
                <p role="alert">Хранилище недоступно. Ответы останутся только до закрытия приложения.</p>
              )}
              {result && (
                <div
                  ref={feedback}
                  tabIndex={-1}
                  className="b2-result"
                  role="status"
                  data-passed={run.passed}
                >
                  <h3>
                    {run.passed ? (
                      <>
                        <CheckCircle2 size={19} /> Зачтено
                      </>
                    ) : (
                      <>
                        <RotateCcw size={18} aria-hidden="true" /> Что доработать
                      </>
                    )}
                  </h3>
                  {result.correct !== undefined && (
                    <p>
                      Верных ответов: {result.correct} / {questions.length}
                    </p>
                  )}
                  {result.rubric && (
                    <ul className="b2-rubric">
                      {result.rubric.map((c) => (
                        <li key={c.name}>
                          <span>{c.name}</span>
                          <strong>{c.score} / 3</strong>
                          <progress aria-label={c.name} value={c.score} max={3} data-met={c.score >= 2} />
                          {c.score < 2 && <small>{c.tip}</small>}
                        </li>
                      ))}
                    </ul>
                  )}
                  {unit && lesson === 'check' && !result.passed && (
                    <section>
                      <h4>Что потренировать</h4>
                      <div className="b2-actions">
                        {result.correct !== questions.length && (
                          <button className="book-button" onClick={() => go(unit.id, 'reading')}>
                            Чтение · найти условие в тексте
                          </button>
                        )}
                        {result.tips.some((tip) => !tip.startsWith('Верно ')) && (
                          <button className="book-button" onClick={() => go(unit.id, 'writing')}>
                            Письмо · обосновать решение
                          </button>
                        )}
                      </div>
                    </section>
                  )}
                  {!result.rubric && result.tips.length > 0 && (
                    <ul>
                      {result.tips.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
              {!ready && !locked && (
                <p className="b2-submit-hint">
                  {lesson === 'listening' && !run.heard
                    ? 'После прослушивания откроются варианты ответа.'
                    : questions.some((_, i) => !run.answers[i])
                      ? 'Ответьте на все вопросы, чтобы проверить результат.'
                      : lesson === 'speaking' && isFinal
                        ? 'Для проверки нужны выступление и два ответа.'
                        : unit && lesson === 'speaking' && run.text.trim()
                          ? 'Выберите действие для каждой из двух ситуаций.'
                          : 'Добавьте свой ответ, чтобы перейти к проверке.'}
                </p>
              )}
              {run.passed ? (
                <div className="b2-actions">
                  <button className="book-button book-primary" onClick={advance}>
                    {destination?.label ?? 'К прогрессу курса'}
                  </button>
                </div>
              ) : (
                <div className="b2-actions">
                  <button className="book-button book-primary" disabled={!ready || locked} onClick={submit}>
                    Проверить результат
                  </button>
                  {exam && run.submitted && (
                    <button
                      className="book-button"
                      onClick={() => save((current) => blank(current.round + 1))}
                    >
                      Другой вариант
                    </button>
                  )}
                </div>
              )}
            </section>
          </div>
          <div className="b2-reader-footer">
            {unit &&
              lesson !== 'check' &&
              progress.b2?.activities[unit.id + '.check']?.submitted &&
              !status.has(unit.id + '.check') && (
                <button className="book-button" onClick={() => go(unit.id, 'check')}>
                  Вернуться к проверке модуля
                </button>
              )}
            <button className="book-button" onClick={() => store.replaceScreen('courseGoal')}>
              Прогресс английского
            </button>
          </div>
        </>
      )}
    </main>
  );
}
