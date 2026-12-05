import { useEffect, useRef, useState } from 'react';
import { Mic, Square, Upload } from 'lucide-react';
import type { Recording } from './progress';
import { clockText } from '../timing';
import { transcribe } from './speech';

export function VoiceAnswer({
  label,
  value,
  onSave,
}: {
  label: string;
  value?: Recording | null;
  onSave: (clip: Recording) => void;
}) {
  const [phase, setPhase] = useState<'idle' | 'permission' | 'recording' | 'processing'>('idle');
  const [started, setStarted] = useState(0);
  const [seconds, setSeconds] = useState(0);
  useEffect(() => {
    if (phase !== 'recording') return;
    const timer = window.setInterval(
      () => setSeconds(Math.min(150, Math.floor((Date.now() - started) / 1000))),
      250,
    );
    return () => window.clearInterval(timer);
  }, [phase, started]);
  const [percent, setPercent] = useState<number>();
  const [error, setError] = useState('');
  const pending = useRef<AbortController | null>(null);
  const rec = useRef<MediaRecorder | null>(null);
  const timeout = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const stream = useRef<MediaStream | null>(null);
  function release() {
    clearTimeout(timeout.current);
    stream.current?.getTracks().forEach((t) => t.stop());
    stream.current = null;
  }
  useEffect(
    () => () => {
      pending.current?.abort();
      if (rec.current?.state === 'recording') rec.current.stop();
      release();
    },
    [],
  );
  const process = async (blob: Blob, request: AbortController) => {
    if (request.signal.aborted) return;
    setError('');
    setPercent(undefined);
    setPhase('processing');
    try {
      const clip = await transcribe(blob, request.signal, (value) => {
        if (!request.signal.aborted) setPercent(value);
      });
      if (!request.signal.aborted) onSave(clip);
    } catch (e) {
      if (!request.signal.aborted)
        setError(
          e instanceof Error && e.name === 'Error'
            ? e.message
            : 'Не удалось прочитать аудио. Попробуйте запись WAV, MP3 или M4A.',
        );
    } finally {
      if (!request.signal.aborted) setPhase('idle');
    }
  };
  const start = async () => {
    pending.current?.abort();
    const request = new AbortController();
    pending.current = request;
    setError('');
    setPhase('permission');
    try {
      if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') throw new Error();
      const mic = await navigator.mediaDevices.getUserMedia({
        audio: { channelCount: 1, echoCancellation: true },
      });
      if (request.signal.aborted) {
        mic.getTracks().forEach((t) => t.stop());
        return;
      }
      stream.current = mic;
      const recorder = new MediaRecorder(mic);
      rec.current = recorder;
      const chunks: BlobPart[] = [];
      recorder.ondataavailable = (event) => {
        if (event.data.size) chunks.push(event.data);
      };
      recorder.onstop = () => {
        release();
        void process(new Blob(chunks, { type: recorder.mimeType }), request);
      };
      recorder.onerror = () => {
        request.abort();
        release();
        setError('Запись прервалась. Попробуйте снова или выберите аудиофайл.');
        setPhase('idle');
      };
      recorder.start();
      setStarted(Date.now());
      setSeconds(0);
      setPhase('recording');
      timeout.current = setTimeout(() => {
        if (recorder.state === 'recording') recorder.stop();
      }, 150000);
    } catch {
      release();
      if (!request.signal.aborted) {
        setError('Микрофон недоступен. Разрешите запись или выберите свой аудиофайл.');
        setPhase('idle');
      }
    }
  };
  return (
    <section className="b2-voice" data-phase={phase} aria-label={label}>
      <header>
        <Mic size={17} aria-hidden="true" />
        <strong>{label}</strong>
      </header>
      {phase === 'recording' && (
        <time role="timer" aria-label="Длительность записи">
          {' '}
          {clockText(seconds)} / 2:30
        </time>
      )}
      {value && (
        <div className="b2-transcription">
          <small>Расшифровка</small>
          <p lang="en" className="b2-transcript">
            {value.text}
          </p>
        </div>
      )}
      <div className="b2-actions">
        {phase === 'recording' ? (
          <button className="book-button" onClick={() => rec.current?.stop()}>
            <Square size={15} /> Закончить запись
          </button>
        ) : (
          <button className="book-button" disabled={phase !== 'idle'} onClick={start}>
            <Mic size={16} /> {value ? 'Перезаписать' : 'Записать ответ'}
          </button>
        )}
        {phase === 'idle' && (
          <label className="b2-upload">
            <Upload size={15} aria-hidden="true" />
            Выбрать аудиофайл
            <input
              aria-label="Загрузить свой голосовой ответ"
              type="file"
              accept="audio/*,.wav,.mp3,.m4a,.webm"
              onChange={(event) => {
                const file = event.target.files?.[0];
                event.target.value = '';
                if (file) {
                  pending.current?.abort();
                  const request = new AbortController();
                  pending.current = request;
                  void process(file, request);
                }
              }}
            />
          </label>
        )}
      </div>
      <p role="status">
        {phase === 'recording'
          ? 'Идёт запись. Нажмите «Закончить запись», когда закончите.'
          : phase === 'processing'
            ? percent === undefined
              ? 'Подготавливаем распознавание. При первом запуске загрузится около 40 МБ.'
              : 'Распознаём английскую речь на устройстве.'
            : phase === 'permission'
              ? 'Ожидаем доступ к микрофону.'
              : ''}
      </p>
      {phase === 'processing' && percent !== undefined && (
        <div className="b2-processing">
          <progress aria-label="Обработано записи" value={percent} max={100} /> <span>{percent}%</span>
        </div>
      )}
      {error && <p role="alert">{error}</p>}
    </section>
  );
}
