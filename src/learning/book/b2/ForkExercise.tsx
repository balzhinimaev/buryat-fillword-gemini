import { MessageCircle, Quote, Split } from 'lucide-react';
import { useState } from 'react';
import { BookRecording } from '../BookRecording';
import type { Unit } from '../../../data/books/en-ru/b2/types';
import { hasAmbiguousQuote, supportsRule, type Attempt } from './progress';
import { VoiceAnswer } from './VoiceAnswer';
export function ForkExercise({
  unit,
  run,
  revise,
  cite,
  choose,
}: {
  unit: Unit;
  run: Attempt;
  revise: (s: string) => void;
  cite: (s: string) => void;
  choose: (i: number, v: string) => void;
}) {
  const f = unit.fork;
  const [mode, setMode] = useState<'original' | 'review' | 'appeal'>('original');
  const [highlight, setHighlight] = useState('');
  const clear = supportsRule(f, run.citation ?? run.text);
  const proof = !!highlight && run.text.includes(highlight) && supportsRule(f, highlight);
  return (
    <section className="b2-fork">
      <p className="b2-scene">{f.scene}</p>
      <div className="b2-quotation">
        <p className="book-eyebrow">
          <Quote size={15} aria-hidden="true" />
          Исходная реплика
        </p>
        <blockquote lang="en">{f.line}</blockquote>
        <BookRecording id={'b2/' + unit.id + '-fork'} label="Послушать исходную реплику" />
      </div>
      <h3 className="b2-fork-title">
        <Split size={17} aria-hidden="true" />
        Как поняли фразу
      </h3>
      <div className="b2-interpretations">
        {f.readings.map((reading, i) => (
          <div key={reading}>
            <small>
              <MessageCircle size={14} aria-hidden="true" />
              Координатор {i + 1}
            </small>
            <strong>{reading}</strong>
          </div>
        ))}
      </div>
      <label className="checkpoint-field">
        Как вы сформулируете правило по-английски?
        <textarea
          lang="en"
          maxLength={1500}
          rows={3}
          value={run.text}
          disabled={run.passed}
          onChange={(e) => {
            revise(e.target.value);
            setHighlight('');
          }}
        />
      </label>
      {run.citation && (
        <p>
          Ваше окончательное уточнение <q lang="en">{run.citation}</q>
        </p>
      )}
      {!run.passed && (
        <>
          <details>
            <summary>Ответить голосом</summary>
            <VoiceAnswer
              label="Ваша формулировка"
              onSave={(clip) => {
                revise(clip.text);
                setMode('review');
              }}
            />
          </details>
          <div className="b2-actions">
            <button className="book-button" disabled={!run.text.trim()} onClick={() => setMode('review')}>
              Проверить смысл
            </button>
            <button className="book-button" disabled={!run.text.trim()} onClick={() => setMode('appeal')}>
              Я уже это сказала
            </button>
          </div>
          {mode === 'review' && (
            <p className="b2-review-note" role="status">
              {clear
                ? 'По вашему уточнению можно выбрать действие. Проверьте его на двух случаях ниже.'
                : hasAmbiguousQuote(f, run.text)
                  ? 'В вашем ответе есть исходная реплика. Обе версии по-прежнему возможны. Добавьте условие, которое исключит одну из них.'
                  : 'Пока не удалось сопоставить ваше условие с ситуацией. Уточните, в каком случае координатор должен действовать иначе.'}
            </p>
          )}
          {mode === 'appeal' && (
            <section className="b2-appeal">
              <p>Укажите фразу из своего ответа, которая исключает второе прочтение.</p>
              <div className="b2-actions">
                {(run.text.match(/[^.!?\n]+[.!?]?/g) ?? []).map((part, i) => (
                  <button
                    className="book-button"
                    key={i}
                    lang="en"
                    aria-pressed={highlight === part.trim()}
                    onClick={() => setHighlight(part.trim())}
                  >
                    {part.trim()}
                  </button>
                ))}
              </div>
              {highlight && (
                <p className="b2-review-note" role="status">
                  {proof
                    ? 'Довод принят. Эту фразу можно использовать как окончательную инструкцию.'
                    : 'Этот фрагмент пока не объясняет границу правила однозначно. Можно уточнить или выбрать другой фрагмент.'}
                </p>
              )}
              {proof && run.citation !== highlight && (
                <button className="book-button" onClick={() => cite(highlight)}>
                  Зачесть выбранную фразу
                </button>
              )}
            </section>
          )}
        </>
      )}
      <h3 className="b2-fork-title">Как поступить в каждой ситуации?</h3>
      {f.cases.map((c, i) => (
        <fieldset key={c} className="listening-choices b2-case" disabled={run.passed}>
          <legend>{c}</legend>
          {f.actions.map((action) => (
            <label key={action}>
              <input
                type="radio"
                name={'fork-' + i}
                checked={run.answers[i] === action}
                onChange={() => choose(i, action)}
              />{' '}
              {action}
            </label>
          ))}
        </fieldset>
      ))}
      {(run.submitted || mode === 'review') && (
        <details>
          <summary>Разобрать один возможный ответ</summary>
          <p lang="en">{f.clarify}</p>
          <BookRecording id={'b2/' + unit.id + '-repair'} label="Послушать уточнение" />
        </details>
      )}
    </section>
  );
}
