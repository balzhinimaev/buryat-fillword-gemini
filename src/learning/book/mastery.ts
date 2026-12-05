import { passedTextbookQuizzes } from '../../services/textbook';
import { englishBook } from '../../data/books/en-ru';
import { finalItems } from '../../data/books/en-ru/finalExam';
import { englishCourse } from '../../courses/english';
import type { BookProgress } from './bookProgress';
import { milestones } from '../../data/books/en-ru/practical';
import { parseCheckpoints, type Checkpoints } from './checkpoints';
import { BOOK_PASS_RATIO, normaliseAnswer } from './model';

import { parseTimer, writtenExamSeconds, type TimerState } from './timing';
export interface ExamAttempt { order: string[]; answers: string[]; draft?: string; timer?: TimerState; updatedAt?: number }
export interface CourseGoal { exam?: ExamAttempt; confirmedOn?: string; checkpoints?: Checkpoints }

export const finalDialogueId = 'talk-a2';
export const examItems = new Map(finalItems.map(item => [item.id, item]));
const chapters = englishBook.chapters;
export const mixedSets = chapters.flatMap(ch => (ch.practice || []).filter(set => set.kind === 'mixed').map(set => ({ chapter: ch.id, set })));
export const coreChapters = chapters.filter(ch => ch.level !== 'B2');
// The original written exam included all of chapters 01–24, including the two B2 extensions.
const legacyExamChapterIds = Array.from({ length: 24 }, (_, i) => 'en-' + String(i + 1).padStart(2, '0'));
const coreExamChapterIds = coreChapters.map(ch => ch.id);
export const coreMixedSets = mixedSets.filter(({ set }) => set.chapterIds.every(id => coreChapters.some(ch => ch.id === id)));
export const examMinimum = Math.ceil(coreChapters.length * BOOK_PASS_RATIO);
export const examPassMark = (exam: ExamAttempt) => Math.ceil(exam.order.length * BOOK_PASS_RATIO);
export function createExam(previous?: ExamAttempt): ExamAttempt {
  const prior = new Set(previous?.order);
  const order = coreChapters.map(ch => {
    const pool = finalItems.filter(item => item.chapter === ch.id && !prior.has(item.id));
    return pool[Math.floor(Math.random() * pool.length)].id;
  });
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return { order, answers: [] };
}
export function examResult(exam?: ExamAttempt) {
  if (!exam || exam.answers.length !== exam.order.length) return undefined;
  const missed = exam.order.filter((id, i) => !examItems.get(id)?.answers.some(answer => normaliseAnswer(answer) === normaliseAnswer(exam.answers[i])));
  const score = exam.order.length - missed.length;
  return { missed, score, passed: score >= examPassMark(exam) };
}
export function parseGoal(raw: unknown): CourseGoal | undefined {
  if (!raw || typeof raw !== 'object') return undefined;
  const { exam, confirmedOn, checkpoints } = raw as Partial<CourseGoal>;
  const goal: CourseGoal = {};
  const saved = parseCheckpoints(checkpoints);
  if (saved) goal.checkpoints = saved;
  // Older attempts include the two extension chapters. Keep their order, answers and pass mark.
  const expected = exam?.order?.length === legacyExamChapterIds.length ? legacyExamChapterIds : coreExamChapterIds;
  if (exam && Array.isArray(exam.order) && exam.order.length === expected.length
    && exam.order.every(id => examItems.has(id))
    && expected.every(chapterId => exam.order.some(id => examItems.get(id)?.chapter === chapterId))
    && Array.isArray(exam.answers) && exam.answers.length <= exam.order.length
    && exam.answers.every(answer => typeof answer === 'string' && answer.trim() && answer.length <= 120)) {
    const timer = parseTimer(exam.timer,writtenExamSeconds);
    goal.exam = { ...(timer ? {timer} : {}), order: exam.order, answers: exam.answers, ...(typeof exam.draft === 'string' && exam.answers.length < exam.order.length ? { draft: exam.draft.slice(0, 120) } : {}), ...(typeof exam.updatedAt === 'number' && Number.isFinite(exam.updatedAt) ? { updatedAt: exam.updatedAt } : {}) };
    if (examResult(goal.exam)?.passed && typeof confirmedOn === 'string' && Number.isFinite(Date.parse(confirmedOn))) goal.confirmedOn = confirmedOn;
  }
  return goal;
}
export function masteryStatus(progress: BookProgress, passedWords: Set<string>) {
  const chapterDone = (id: string) => (progress.chapters[id]?.best ?? 0) >= BOOK_PASS_RATIO;
  const mixedDone = (id: string, set: string) => (progress.chapters[id]?.practice?.[set]?.best ?? 0) >= BOOK_PASS_RATIO;
  const base = chapters.filter(ch => chapterDone(ch.id)).length;
  const coreBase = coreChapters.filter(ch => chapterDone(ch.id)).length;
  const mixed = coreMixedSets.filter(({ chapter, set }) => mixedDone(chapter, set.id)).length;
  const words = englishCourse.lessons.filter(lesson => passedWords.has(lesson.id)).length;
  const preparation = coreChapters.length + coreMixedSets.length + englishCourse.lessons.length;
  const prepared = coreBase + mixed + words;
  const ready = prepared === preparation;
  const final = examResult(progress.goal?.exam);
  const written = !!final?.passed;
  // Previously confirmed conversations retain their credit.
  const dialogue = written && !!(progress.applied?.[finalDialogueId]?.first?.finishedAt || progress.goal?.confirmedOn);
  const levelDone = milestones.filter(m => progress.goal?.checkpoints?.[m.level]?.passedOn).length;
  const practical = levelDone + Number(written) + Number(dialogue);
  const complete = ready && practical === milestones.length + 2;
  const total = preparation + milestones.length + 2;
  const count = prepared + practical;
  const percent = Math.floor(50 * prepared / preparation + 50 * practical / (milestones.length + 2));
  return { base, words, mixed, ready, final, written, dialogue, complete, count, total, percent, chapterDone, mixedDone };
}
export function courseMastery(progress: BookProgress) {
  const passedWords = passedTextbookQuizzes(englishCourse.lessons.map(lesson => lesson.id));
  return { ...masteryStatus(progress, passedWords), passedWords };
}
