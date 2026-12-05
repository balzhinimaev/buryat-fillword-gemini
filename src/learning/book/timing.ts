import type { Lesson } from './b2/progress';

export const checkpointSeconds = { A1: 8 * 60, A2: 12 * 60, B1: 15 * 60 };
export const writtenExamSeconds = 20 * 60;
export interface TimerState {
  remaining: number;
  endsAt?: number;
}
const finalSeconds: Partial<Record<Lesson, number>> = {
  reading: 12 * 60,
  listening: 10 * 60,
  writing: 35 * 60,
  speaking: 8 * 60,
};
export function b2TestSeconds(lesson: Lesson, final: boolean): number | undefined {
  if (final) return finalSeconds[lesson];
  return lesson === 'check' ? 12 * 60 : undefined;
}
export function parseTimer(raw: unknown, limit: number): TimerState | undefined {
  if (!raw || typeof raw !== 'object') return;
  const { remaining, endsAt } = raw as TimerState;
  if (!Number.isInteger(remaining) || remaining < 0 || remaining > limit) return;
  return { remaining, endsAt: Number.isSafeInteger(endsAt) && endsAt! > 0 ? endsAt : undefined };
}
export function timeLeft(timer: TimerState | undefined, limit: number, now: number) {
  if (!timer) return limit;
  return timer.endsAt
    ? Math.min(timer.remaining, Math.max(0, Math.ceil((timer.endsAt - now) / 1000)))
    : timer.remaining;
}
export function stopped(timer: TimerState | undefined, limit: number, now: number) {
  return timer && { remaining: timeLeft(timer, limit, now) };
}
export function clockText(seconds: number) {
  return Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0');
}
