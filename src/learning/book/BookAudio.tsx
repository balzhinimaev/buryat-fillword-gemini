import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, AudioLines, BookOpen, Download, Headphones, Pencil } from 'lucide-react';
import { englishBook } from '../../data/books/en-ru';
import type { GameStore } from '../../store/gameStore';
import type { SpeechRequest } from './bookAudio.worker';
import { chapterLevel, chaptersFor, guideFor, levelGuides, readingStart, type StudyLevel } from './bookLevels';
import { useBookProgress } from './bookProgress';

const limit = 1200;

export function BookAudio({ store }: { store: GameStore }) {
  const { progress } = useBookProgress();
  const sourceScreen = store.state.screenHistory.at(-1);
  const sourceChapter = sourceScreen === 'bookChapter' && englishBook.chapters.find(ch => ch.id === progress.last);
  const [level, setLevel] = useState<StudyLevel | undefined>(
    sourceChapter && progress.level && chapterLevel(sourceChapter) !== progress.level ? chapterLevel(sourceChapter) : progress.level,
  );
  const chapters = chaptersFor(level);
  const [chapterId, setChapterId] = useState(() => sourceChapter ? sourceChapter.id : readingStart(progress, level).resume.id);
  const chapter = chapters.find(entry => entry.id === chapterId) ?? chapters[0];
  const [topic, setTopic] = useState(progress.chapters[chapter.id]?.section ?? chapter.sections[0].id);
  const section = chapter.sections.find(entry => entry.id === topic) ?? chapter.sections[0];
  const dialogue = topic === chapter.id + '-usage' && chapter.usage;
  const phrases = (dialogue ? dialogue.dialogue : section.examples).map(([en]) =>
    en.replace(/\s*\/[^/]+\/\s*$/u, '').trim(),
  );
  const [custom, setCustom] = useState(false);
  const [draft, setDraft] = useState('');
  const [voice, setVoice] = useState<SpeechRequest['voice']>('slt');
  const [slow, setSlow] = useState(false);
  const text = custom ? draft.trim() : phrases.join('\n');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [audio, setAudio] = useState<{ url: string; key: string }>();
  const worker = useRef<Worker | null>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const result = useRef<HTMLElement>(null);
  const editor = useRef<HTMLTextAreaElement>(null);
  const key = JSON.stringify([text, voice, slow]);
  const ready = audio?.key === key ? audio : undefined;
  const valid = /[a-z0-9]/i.test(text) && !/[а-яё]/i.test(text) && text.length <= limit;

  useEffect(() => {
    title.current?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: 'instant' });
    return () => {
      worker.current?.terminate();
      worker.current = null;
    };
  }, []);
  useEffect(() => {
    if (!audio) return;
    result.current?.focus({ preventScroll: true });
    result.current?.scrollIntoView?.({ block: 'nearest' });
    return () => URL.revokeObjectURL(audio.url);
  }, [audio]);

  const stop = () => {
    worker.current?.terminate();
    worker.current = null;
    setBusy(false);
  };
  const generate = () => {
    if (!valid || busy) return;
    setError('');
    setBusy(true);
    const failed = () => {
      stop();
      setError('Не удалось создать аудио. Проверьте подключение и попробуйте ещё раз.');
    };
    try {
      const current =
        worker.current ?? new Worker(new URL('./bookAudio.worker.ts', import.meta.url), { type: 'module' });
      worker.current = current;
      const listeners = new AbortController();
      current.addEventListener(
        'message',
        ({ data }: MessageEvent<Blob | null>) => {
          listeners.abort();
          if (worker.current !== current) return;
          if (!data) return failed();
          setAudio({ url: URL.createObjectURL(data), key });
          setBusy(false);
        },
        { signal: listeners.signal },
      );
      current.addEventListener(
        'error',
        () => {
          listeners.abort();
          if (worker.current === current) failed();
        },
        { signal: listeners.signal },
      );
      current.postMessage({ text, voice, slow } satisfies SpeechRequest);
    } catch {
      failed();
    }
  };
  const backLabel =
    sourceScreen === 'bookChapter' ? 'К главе' : sourceScreen === 'textbook' ? 'К оглавлению' : 'К курсу';
  return (
    <main className="book-layout book-audio">
      <header className="book-top">
        <button type="button" className="book-button" onClick={store.goBack}>
          <ArrowLeft size={17} />
          {backLabel}
        </button>
        <span>Английский / Аудио</span>
      </header>
      <div className="audio-intro">
        <span className="audio-emblem" aria-hidden="true">
          <AudioLines size={28} />
        </span>
        <h1 ref={title} tabIndex={-1}>
          Аудиомастерская
        </h1>
        <p>Озвучьте фразы из самоучителя или свой текст. Слушайте запись и повторяйте вслух.</p>
      </div>
      <form
        className="audio-sheet"
        onSubmit={event => {
          event.preventDefault();
          generate();
        }}
      >
        <fieldset disabled={busy}>
          <legend>Текст для озвучки</legend>
          <div className="audio-source" role="group" aria-label="Источник текста">
            <button
              type="button"
              aria-pressed={!custom}
              onClick={() => {
                setCustom(false);
                setError('');
              }}
            >
              <BookOpen size={16} />
              Из самоучителя
            </button>
            <button
              type="button"
              aria-pressed={custom}
              onClick={() => {
                setCustom(true);
                setError('');
              }}
            >
              <Pencil size={16} />
              Свой текст
            </button>
          </div>
          {custom ? (
            <div className="audio-editor">
              <label htmlFor="audio-draft">Текст на английском</label>
              <textarea
                id="audio-draft"
                ref={editor}
                lang="en"
                placeholder="What are you doing this weekend?"
                rows={4}
                maxLength={limit}
                value={draft}
                onChange={event => {
                  setDraft(event.target.value);
                  setError('');
                }}
                aria-describedby="audio-length"
              />
              <small id="audio-length">
                {draft.trim() && !valid ? 'Введите фразу на английском. ' : ''}
                {draft.length} / {limit}
              </small>
            </div>
          ) : (
            <>
              <div className="audio-fields audio-chapter-source">
                <label>
                  Уровень
                  <select value={level ?? ''} onChange={event => {
                    const choice = guideFor(event.target.value)?.level;
                    const { resume } = readingStart(progress, choice);
                    setLevel(choice);
                    setChapterId(resume.id);
                    setTopic(progress.chapters[resume.id]?.section ?? resume.sections[0].id);
                    setError('');
                  }}>
                    <option value="">Все уровни</option>
                    {levelGuides.map(item => <option key={item.level} value={item.level}>{item.level} · {item.title}</option>)}
                  </select>
                </label>
                <label>
                  Глава
                  <select
                    value={chapter.id}
                    onChange={event => {
                      const next = chapters.find(entry => entry.id === event.target.value)!;
                      setChapterId(next.id);
                      setTopic(next.sections[0].id);
                      setError('');
                    }}
                  >
                    {chapters.map(entry => (
                      <option key={entry.id} value={entry.id}>
                        {Number(entry.id.slice(3))}. {entry.title}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  Материал
                  <select
                    value={dialogue ? topic : section.id}
                    onChange={event => {
                      setTopic(event.target.value);
                      setError('');
                    }}
                  >
                    {chapter.sections.map(entry => (
                      <option key={entry.id} value={entry.id}>
                        {entry.title}
                      </option>
                    ))}
                    {chapter.usage && (
                      <option value={chapter.id + '-usage'}>Диалог · {chapter.usage.title}</option>
                    )}
                  </select>
                </label>
              </div>
              <div className="audio-excerpt">
                <div lang="en">
                  {phrases.map((phrase, index) => (
                    <p key={index}>{phrase}</p>
                  ))}
                </div>
                <button
                  type="button"
                  className="book-text-button"
                  onClick={() => {
                    setDraft(phrases.join('\n'));
                    setCustom(true);
                    setError('');
                    requestAnimationFrame(() => editor.current?.focus());
                  }}
                >
                  <Pencil size={14} />
                  Изменить текст
                </button>
              </div>
            </>
          )}
          <div className="audio-fields audio-settings">
            <label>
              Голос (США)
              <select
                value={voice}
                onChange={event => setVoice(event.target.value as SpeechRequest['voice'])}
              >
                <option value="slt">Женский</option>
                <option value="rms">Мужской</option>
              </select>
            </label>
            <label>
              Темп речи
              <select
                value={slow ? 'slow' : 'normal'}
                onChange={event => setSlow(event.target.value === 'slow')}
              >
                <option value="normal">Обычный</option>
                <option value="slow">Медленный</option>
              </select>
            </label>
          </div>
        </fieldset>
        <div className="audio-submit">
          <button type="submit" className="book-button book-primary" disabled={busy || !valid}>
            <AudioLines size={18} />
            {busy ? 'Создаём аудио…' : 'Создать аудио'}
          </button>
          {busy && (
            <button type="button" className="book-text-button" onClick={stop}>
              Отменить
            </button>
          )}
        </div>
        <p className="audio-help">
          Озвучка создаётся на устройстве. При первом запуске загрузятся голоса (около 21 МБ).
        </p>
        <div role="status" className="book-sr-only">
          {busy ? 'Идёт генерация аудио' : ready ? 'Запись готова' : ''}
        </div>
        {error && (
          <p role="alert" className="book-note">
            {error}
          </p>
        )}
        {ready && (
          <section className="audio-result" aria-label="Готовая запись" tabIndex={-1} ref={result}>
            <h2>
              <Headphones size={19} />
              Готовая запись
            </h2>
            <audio controls src={ready.url} aria-label="Слушать созданное аудио" />
            <a
              className="book-text-button"
              href={ready.url}
              download={custom ? 'english-practice.wav' : chapter.id + '-practice.wav'}
            >
              <Download size={16} />
              Скачать WAV
            </a>
          </section>
        )}
      </form>
    </main>
  );
}
