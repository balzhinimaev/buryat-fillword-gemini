import { milestones, type Milestone, type Scenario, type Stage } from '../../data/books/en-ru/practical';
import { writingHints } from './writing';
import { normaliseAnswer } from './model';

import { checkpointSeconds, parseTimer, type TimerState } from './timing';
export interface CheckpointAttempt {
  round: number;
  timer?: TimerState;
  heard: boolean;
  details: string[];
  reviewed: boolean;
  gradedDetails?: string[];
  updatedAt?: number;
  changeShown: boolean;
  message: string;
  criteria: boolean[];
  submitted: boolean;
  passedOn?: string;
}
export type Checkpoints = Partial<Record<Stage, CheckpointAttempt>>;
export const newAttempt = (round = 0): CheckpointAttempt => ({
  round, heard: false, details: [], reviewed: false, changeShown: false, message: '', criteria: [], submitted: false,
});
export const currentScenario = (level: Milestone, attempt: CheckpointAttempt) => level.variants[attempt.round % level.variants.length];
export function detailCorrect(scenario: Scenario, i: number, answer = '') {
  return scenario.details[i].accepts.some(key => normaliseAnswer(key) === normaliseAnswer(answer));
}
export function passedDetails(scenario: Scenario, attempt: CheckpointAttempt) {
  const graded = attempt.gradedDetails ?? attempt.details;
  return attempt.heard && attempt.reviewed && scenario.details.every((_, i) =>
    detailCorrect(scenario, i, graded[i]) && detailCorrect(scenario, i, attempt.details[i]));
}
export function canComplete(level: Milestone, attempt: CheckpointAttempt) {
  const scenario = currentScenario(level, attempt);
  return passedDetails(scenario, attempt)
    && attempt.changeShown && writingHints(scenario.id, attempt.message).length === 0
    && scenario.criteria.every((_, i) => attempt.criteria[i]);
}
export function parseCheckpoints(raw: unknown): Checkpoints | undefined {
  if (!raw || typeof raw !== 'object') return undefined;
  const result: Checkpoints = {};
  for (const level of milestones) {
    const value = (raw as Checkpoints)[level.level];
    if (!value || !Number.isSafeInteger(value.round) || value.round < 0) continue;
    const attempt = newAttempt(value.round);
    const scenario = currentScenario(level, attempt);
    const timer = parseTimer(value.timer,checkpointSeconds[level.level]);
    if (timer) attempt.timer = timer;
    attempt.heard = value.heard === true;
    attempt.details = scenario.details.map((_, i) => typeof value.details?.[i] === 'string' ? value.details[i].slice(0, 100) : '');
    attempt.reviewed = attempt.heard && value.reviewed === true;
    if (attempt.reviewed) {
      const previous = Array.isArray(value.gradedDetails) ? value.gradedDetails : attempt.details;
      attempt.gradedDetails = scenario.details.map((_, i) => typeof previous[i] === 'string' ? previous[i].slice(0, 100) : '');
    }
    if (typeof value.updatedAt === 'number' && Number.isFinite(value.updatedAt)) attempt.updatedAt = value.updatedAt;
    attempt.changeShown = value.changeShown === true;
    attempt.message = typeof value.message === 'string' ? value.message.slice(0, 3000) : '';
    attempt.criteria = scenario.criteria.map((_, i) => value.criteria?.[i] === true);
    // Already awarded results are historical, including work saved under the former writing rubric.
    attempt.submitted = value.submitted === true && typeof value.passedOn === 'string'
      && Number.isFinite(Date.parse(value.passedOn)) && passedDetails(scenario, attempt) && attempt.changeShown
      && !!attempt.message.trim() && attempt.criteria.every(Boolean);
    if (typeof value.passedOn === 'string' && Number.isFinite(Date.parse(value.passedOn)) && (attempt.submitted || attempt.round > 0)) attempt.passedOn = value.passedOn;
    result[level.level] = attempt;
  }
  return result;
}
