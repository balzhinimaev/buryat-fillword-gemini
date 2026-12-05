import { appliedLessons, type AppliedLesson, type DialogueCase } from '../../data/books/en-ru/applied';
import { milestones } from '../../data/books/en-ru/practical';
import type { BookProgress } from './bookProgress';
import { activityLabel, nextB2 } from './b2/progress';
import type { StudyLevel } from './bookLevels';
import { hasEnglishReply, missingFacts } from './writing';

export type Version = 'first' | 'transfer';
export interface DialogueRun {
  step: number;
  gist: string;
  detail?: string;
  path: number;
  responses: [string, string, string];
  updatedAt: number;
  finishedAt?: number;
}
export type DialogueHistory = Partial<Record<Version, DialogueRun>>;
export type AppliedProgress = Record<string, DialogueHistory>;

export function blankRun(): DialogueRun {
  return { step: 0, path: 0, gist: '', responses: ['', '', ''], updatedAt: 0 };
}
export const caseFor = (lesson: AppliedLesson, version: Version) => lesson.versions[version === 'first' ? 0 : 1];
export const reviewDate = (completed: number) => completed + 3 * 24 * 60 * 60 * 1000;

export function responseIssue(scenario: DialogueCase, run: DialogueRun): string[] {
  const followUp = scenario.paths[run.path].clarification;
  if (run.step === 1 && followUp && run.detail !== followUp.answer) return [run.detail ? followUp.clue : 'Ответьте на вопрос по реплике собеседника.'];
  const reply = run.responses[run.step];
  if (!hasEnglishReply(reply ?? '')) return ['Сформулируйте свою реплику на английском.'];
  return run.step === 2 ? missingFacts(reply, scenario.paths[run.path].facts) : [];
}
export function parseApplied(raw: unknown): AppliedProgress | undefined {
  if (!raw || typeof raw !== 'object') return undefined;
  const result: AppliedProgress = {};
  for (const lesson of appliedLessons) {
    const saved = (raw as AppliedProgress)[lesson.id];
    if (!saved) continue;
    const history: DialogueHistory = {};
    for (const key of ['first', 'transfer'] as const) {
      if (key === 'transfer' && !history.first?.finishedAt) continue;
      const r = saved[key], variant = caseFor(lesson, key);
      if (!r || !Number.isInteger(r.step) || r.step < 0 || r.step > 3 || !Array.isArray(r.responses)) continue;
      const parsed = blankRun();
      if (Number.isInteger(r.path) && variant.paths[r.path]) parsed.path = r.path;
      parsed.gist = variant.options.includes(r.gist) ? r.gist : '';
      const clarification = variant.paths[parsed.path].clarification;
      if (r.detail && clarification?.options.includes(r.detail)) parsed.detail = r.detail;
      for (const i of [0,1,2] as const) parsed.responses[i] = typeof r.responses[i] === 'string' ? r.responses[i].slice(0,2000) : '';
      parsed.updatedAt = Number.isFinite(r.updatedAt) ? r.updatedAt : 0;
      while (parsed.step < r.step && parsed.gist === variant.answer && !responseIssue(variant, parsed).length) parsed.step++;
      if (parsed.step === 3 && typeof r.finishedAt === 'number' && Number.isFinite(r.finishedAt) && r.finishedAt > 0) parsed.finishedAt = r.finishedAt;
      if (parsed.step === 3 && !parsed.finishedAt) parsed.step = 2;
      history[key] = parsed;
    }
    if (history.first) result[lesson.id] = history;
  }
  return result;
}

interface NextActivity { label: string; chapter?: string; target?: string; time: number }
export function nextActivity(progress: BookProgress, now = Date.now(), level?: StudyLevel): NextActivity | undefined {
  const active: NextActivity[] = [], due: NextActivity[] = [];
  for (const m of milestones) {
    if (level && m.level !== level) continue;
    const a = progress.goal?.checkpoints?.[m.level];
    if (a && !a.submitted && (a.heard || a.details.some(Boolean) || a.round > 0))
      active.push({ label: 'Продолжить проверку ' + m.level, chapter: m.chapter, target: 'resume-checkpoint', time: a.updatedAt ?? 0 });
  }
  for (const lesson of appliedLessons) {
    if (level && lesson.level !== level) continue;
    const history = progress.applied?.[lesson.id];
    const run = history?.transfer ?? history?.first;
    if (run && !run.finishedAt) active.push({ label: 'Продолжить · ' + lesson.title, chapter: lesson.id, target: history?.transfer ? 'transfer' : 'first', time: run.updatedAt });
    if (history?.first?.finishedAt && !history.transfer && reviewDate(history.first.finishedAt) <= now)
      due.push({ label: 'Повторить в новой ситуации · ' + lesson.level, chapter: lesson.id, target: 'transfer', time: reviewDate(history.first.finishedAt) });
  }
  if ((!level || level === 'B2') && progress.b2?.last) {
    const next = nextB2(progress.b2);
    if (next) {
      const [unit, lesson] = next.split('.');
      active.push({label: 'Продолжить B2 · ' + activityLabel(next), chapter: 'b2-' + unit, target: lesson, time: progress.b2.updatedAt ?? 0});
    }
  }
  const exam = progress.goal?.exam;
  if (!level && exam && exam.answers.length < exam.order.length) active.push({ label: 'Продолжить письменный зачёт', time: exam.updatedAt ?? 0 });
  return active.sort((a,b) => b.time - a.time)[0] ?? due.sort((a,b) => a.time - b.time)[0];
}
