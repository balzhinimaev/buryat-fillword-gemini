import { fillwordPuzzles } from './englishFillwords';
import { generateFillwordBoard } from './fillwordBoard';
import type { CourseLesson } from './model';
import { additionalCourse, courseLetters } from './activeCourse';
import { courseStorageKey, readProgress, writeProgress } from '../services/courseStorage';
import { draftBoard, parseDraftWords, readSavedDraft, clearDraft } from './draft';
import { progressKey, progressOwner } from '../services/progressStorage';
import type { GameState } from '../gameEngine';

export interface ClassicDraft { board: GameState; found: string[]; time: number; content: string }
const key = (slug: string) => `classic-campaign-draft:${slug}`;
function lessonFor(slug: string) {
  const course = additionalCourse();
  return (course?.id === 'en-ru' ? fillwordPuzzles : course?.lessons)?.find(lesson => lesson.id === slug);
}
// Catalogue reads must not migrate old drafts or regenerate their boards.
export function readClassicDraftSummary(slug: string): { found: number; total: number } | null {
  try {
    const lesson = lessonFor(slug);
    if (!lesson) return null;
    const owner = progressOwner();
    // readProgress may claim legacy data when the scoped value is absent.
    if (localStorage.getItem(progressKey(courseStorageKey(key(slug)), owner)) === null) return null;
    const raw = JSON.parse(readProgress(key(slug), owner) || 'null') as ClassicDraft | null;
    const expected = lesson.words.map(word => word.text.toUpperCase());
    if (!raw || raw.content !== JSON.stringify(lesson.words) || !validDraft(raw, expected) || raw.found.length >= expected.length) return null;
    return { found: raw.found.length, total: expected.length };
  } catch { return null; }
}
// Keep earned words by spelling: numeric IDs in older lessons can be reassigned to new vocabulary.
function rebuildEnglishDraft(lesson: CourseLesson, previouslyFound: string[], time: number): ClassicDraft | null {
  const words = lesson.words.map(w => ({ bur: w.text.toUpperCase(), ru: w.ru }));
  const found = words.filter(w => previouslyFound.includes(w.bur)).map(w => w.bur);
  if (found.length === words.length) return null;
  const draft = { board: generateFillwordBoard(words, courseLetters), found, time, content: JSON.stringify(lesson.words) };
  writeProgress(key(lesson.id), JSON.stringify(draft));
  return draft;
}
export function readClassicDraft(slug: string): ClassicDraft | null {
  const course = additionalCourse();
  const lesson = lessonFor(slug);
  if (!course || !lesson) return null;
  const content = JSON.stringify(lesson.words);
  try {
    const raw = JSON.parse(readProgress(key(slug)) || 'null') as ClassicDraft | null;
    if (raw && raw.content === content && validDraft(raw, lesson.words.map(w => w.text.toUpperCase()))) return raw;
    if (course.id === 'en-ru' && raw && raw.content !== content) {
      const previousWords = parseDraftWords(raw.content);
      if (previousWords && validDraft(raw, previousWords.map(w => w.text.toUpperCase()))) {
        const translations = new Map(lesson.words.map(w => [w.text.toUpperCase(), w.ru]));
        if (previousWords.length === translations.size && previousWords.every(w => translations.has(w.text.toUpperCase()))) {
          for (const placement of raw.board.placedWords) placement.word.ru = translations.get(placement.word.bur)!;
          raw.content = content;
          writeProgress(key(slug), JSON.stringify(raw));
          return raw;
        }
        return rebuildEnglishDraft(lesson, raw.found, raw.time);
      }
    }
    const saved = readSavedDraft(lesson, course);
    if (!saved || saved.draft.found.length === saved.words.length) return null;
    const { draft: legacy, words } = saved;
    const found = words.filter(w => legacy.found.includes(w.id)).map(w => w.text.toUpperCase());
    if (legacy.content !== content) return course.id === 'en-ru' ? rebuildEnglishDraft(lesson, found, 0) : null;
    // The old generator is used only to recover an existing board.
    const board = draftBoard(lesson, legacy.seed, course, legacy.version);
    const draft: ClassicDraft = { content, time: 0, found,
      board: { size: board.size, grid: board.grid, placedWords: board.words.map(p => ({
        word: { bur: p.word.text.toUpperCase(), ru: p.word.ru }, path: p.path,
      })) } };
    writeProgress(key(slug), JSON.stringify(draft));
    return draft;
  } catch { return null; }
}
function validDraft(draft: ClassicDraft, expected: string[]): boolean {
  const { board, found, time } = draft;
  if (!board || !Number.isInteger(board.size) || board.size < 2 || board.size > 20 ||
    !Array.isArray(board.grid) || board.grid.length !== board.size ||
    !board.grid.every(row => Array.isArray(row) && row.length === board.size && row.every(c => typeof c === 'string')) ||
    !Array.isArray(board.placedWords) || board.placedWords.length !== expected.length ||
    !Array.isArray(found) || new Set(found).size !== found.length || !found.every(w => expected.includes(w)) ||
    !Number.isFinite(time) || time < 0) return false;
  const seen = new Set<string>(); const words = new Set<string>();
  for (const p of board.placedWords) {
    if (!p.word || !expected.includes(p.word.bur) || words.has(p.word.bur) || !Array.isArray(p.path) || !p.path.length) return false;
    words.add(p.word.bur);
    let spelling = '';
    for (let i = 0; i < p.path.length; i++) {
      const c = p.path[i]; const id = `${c.r}:${c.c}`; const prev = p.path[i - 1];
      if (!Number.isInteger(c.r) || !Number.isInteger(c.c) || c.r < 0 || c.c < 0 || c.r >= board.size || c.c >= board.size || seen.has(id) ||
        (prev && Math.abs(prev.r - c.r) + Math.abs(prev.c - c.c) !== 1)) return false;
      seen.add(id); spelling += board.grid[c.r][c.c];
    }
    if (spelling !== p.word.bur) return false;
  }
  return true;
}
export function saveClassicDraft(slug: string, board: GameState, found: string[], time: number): void {
  const lesson = lessonFor(slug);
  if (!lesson) return;
  const draft = { board, found, time, content: JSON.stringify(lesson.words) };
  if (validDraft(draft, lesson.words.map(w => w.text.toUpperCase()))) writeProgress(key(slug), JSON.stringify(draft));
}
export function clearClassicDraft(slug: string): void {
  const course = additionalCourse(); const lesson = lessonFor(slug);
  if (!course || !lesson) return;
  writeProgress(key(slug), 'null');
  clearDraft(lesson, progressOwner(), course);
}
