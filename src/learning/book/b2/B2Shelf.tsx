import {
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  ChevronRight,
  Flag,
  Headphones,
  LockKeyhole,
  Mic,
  PenLine,
} from 'lucide-react';
import type { GameStore } from '../../../store/gameStore';
import {
  activityLabel,
  b2Status,
  lessons,
  matchingUnits,
  nextB2,
  skills,
  finalNames,
  type B2Progress,
} from './progress';

const finalIcons = { reading: BookOpen, listening: Headphones, writing: PenLine, speaking: Mic };

export function B2Shelf({
  store,
  progress,
  compact = false,
  query = '',
}: {
  store: GameStore;
  progress?: B2Progress;
  compact?: boolean;
  query?: string;
}) {
  const status = b2Status(progress),
    matching = matchingUnits(query),
    next = nextB2(progress);
  const open = (id: string) => {
    const [module, lesson] = id.split('.');
    store.navigateToBookChapter('b2-' + module, lesson);
  };
  if (query && !matching.length) return null;
  return (
    <section className="b2-shelf" aria-label="Ступень B2">
      <div className="b2-shelf-intro">
        <header>
          <span className="book-level">B2</span>
          <h2 tabIndex={-1}>Самостоятельный английский</h2>
        </header>
        <p>Восемь модулей о том, как проверять факты, договариваться и объяснять своё решение.</p>
        <div className="b2-metrics">
          {(
            [
              ['Занятия', status.studied, 48],
              ['Зачёты B2', status.count, status.total],
            ] as const
          ).map(([label, count, total]) => (
            <div key={label}>
              <span>
                {label}
                <b>
                  {count} / {total}
                </b>
              </span>
              <progress aria-label={label} value={count} max={total} />
            </div>
          ))}
        </div>
        {!query && next && (
          <div className="b2-resume">
            <button className="book-button book-primary" onClick={() => open(next)}>
              {status.ready && !progress?.last?.startsWith('final.')
                ? 'Перейти к финалу B2'
                : progress?.last
                  ? 'Продолжить B2'
                  : 'Начать B2'}
              <ArrowRight size={16} aria-hidden="true" />
            </button>
            <span>{activityLabel(next)}</span>
          </div>
        )}
        {compact && (
          <p className="book-small book-muted">
            {status.complete
              ? 'Ступень B2 освоена.'
              : 'В зачёт идут проверки восьми модулей и четыре части финала.'}
          </p>
        )}
      </div>
      {!compact && (
        <div className="b2-module-list">
          {matching.map((u) => {
            const passed = status.has(u.id + '.check'),
              count = lessons.filter((s) => status.has(u.id + '.' + s)).length;
            const resume =
              progress?.last?.startsWith(u.id + '.') && !status.has(progress.last)
                ? progress.last
                : undefined;
            const target =
              resume ?? u.id + '.' + (lessons.find((s) => !status.has(u.id + '.' + s)) ?? 'check');
            return (
              <button
                key={u.id}
                onClick={() => open(target)}
                data-next={next?.startsWith(u.id + '.') || undefined}
              >
                <strong>{u.title}</strong>
                <ChevronRight size={17} aria-hidden="true" />
                <small>{u.aim}</small>
                <span className="b2-module-status">
                  <span className="b2-marks" aria-hidden="true">
                    {lessons.map((s) => (
                      <i key={s} data-done={status.has(u.id + '.' + s)} />
                    ))}
                  </span>
                  {passed && <Check size={14} aria-hidden="true" />}
                  {passed ? 'Проверка сдана' : count + ' / 6 занятий'}
                </span>
              </button>
            );
          })}
        </div>
      )}
      {!query && (
        <details className="b2-final-list" open={status.ready || undefined}>
          <summary>
            {status.ready ? <Flag size={19} /> : <LockKeyhole size={18} />}
            <strong>Финал B2</strong>
            <span>{status.final} / 4</span>
            <ChevronDown size={16} />
          </summary>
          <p>
            {status.ready
              ? 'Все модули сданы. Выберите навык для проверки.'
              : 'Чтобы открыть финал, сдайте проверки восьми модулей. Пройдено ' + status.modules + ' из 8.'}
          </p>
          <div className="b2-final-skills">
            {skills.map((s) => {
              const Icon = finalIcons[s],
                done = status.has('final.' + s);
              return (
                <button
                  key={s}
                  disabled={!status.ready}
                  className="book-button"
                  onClick={() => open('final.' + s)}
                >
                  <Icon size={16} aria-hidden="true" />
                  {finalNames[s]}
                  {done && <Check size={15} aria-label="Сдано" />}
                </button>
              );
            })}
          </div>
        </details>
      )}
    </section>
  );
}
