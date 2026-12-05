import { useEffect, useState } from 'react';
import { Timer } from 'lucide-react';
import { clockText, timeLeft, type TimerState } from './timing';

export function StudyTimer({
  limit,
  timer,
  locked,
  onChange,
}: {
  limit: number;
  timer?: TimerState;
  locked: boolean;
  onChange: (value: TimerState) => void;
}) {
  const [now, setNow] = useState(Date.now);
  const remaining = timeLeft(timer, limit, now);
  const running = !!timer?.endsAt && remaining > 0 && !locked;
  useEffect(() => {
    if (!running) return;
    const tick = () => setNow(Date.now());
    const interval = window.setInterval(tick, 250);
    document.addEventListener('visibilitychange', tick);
    return () => {
      window.clearInterval(interval);
      document.removeEventListener('visibilitychange', tick);
    };
  }, [running]);
  function toggle() {
    const time = Date.now(),
      left = timeLeft(timer, limit, time);
    setNow(time);
    onChange(running ? { remaining: left } : { remaining: left, endsAt: time + left * 1000 });
  }
  return (
    <section className="b2-timer" data-running={running || undefined} aria-label="Таймер проверки">
      <Timer size={19} aria-hidden="true" />
      <div>
        <strong>Таймер проверки</strong>
        <small>
          {locked
            ? 'Попытка завершена'
            : !timer
              ? 'Можно начать, когда будете готовы'
              : remaining === 0
                ? 'Время вышло. Можно дописать ответ.'
                : running
                  ? 'Идёт отсчёт'
                  : 'На паузе'}
        </small>
      </div>
      <span role="timer" aria-label="Оставшееся время" aria-live="off">
        {clockText(remaining)}
      </span>
      {!locked && remaining > 0 && (
        <button className="book-button" type="button" onClick={toggle}>
          {running ? 'Пауза' : timer ? 'Продолжить отсчёт' : 'Запустить таймер'}
        </button>
      )}
      {timer && !remaining && !locked && (
        <span className="book-sr-only" role="status">
          Время проверки вышло. Ваши ответы сохранены.
        </span>
      )}
    </section>
  );
}
