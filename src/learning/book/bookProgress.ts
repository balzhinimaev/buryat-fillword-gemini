import { useCallback, useEffect, useState } from 'react';
import { progressOwner, readProgress, writeProgress, PROGRESS_OWNER_EVENT } from '../../services/progressStorage';
import { englishBook } from '../../data/books/en-ru';
import { parseGoal, type CourseGoal } from './mastery';
import { parseApplied, type AppliedProgress } from './appliedProgress';
import { parseB2, type B2Progress } from './b2/progress';
import { guideFor, levelGuides, type StudyLevel } from './bookLevels';
import { BOOK_PASS_RATIO } from './model';

// Explicit course scope: no dependency on a stale active-course closure, no legacy migration.
const KEY = 'course:en-ru:self-study-book:v1';
const EVENT = 'english-book:progress';
export interface PracticeResult { best?: number; latest?: number; wrong?: string[] }
export interface ChapterProgress {
  practice?: Record<string, PracticeResult>;
  read?: boolean;
  bookmark?: boolean;
  section?: string;
  best?: number;
  latest?: number;
  wrong?: string[];
}
export interface BookProgress {
  goal?: CourseGoal;
  b2?: B2Progress;
  applied?: AppliedProgress;
  chapters: Record<string, ChapterProgress>;
  last?: string;
  level?: StudyLevel;
  lastByLevel?: Partial<Record<StudyLevel, string>>;
  font: number;
}
const memory = new Map<string, BookProgress>();
const volatileOwners = new Set<string>();
export const READING_FONT_SIZES = [14, 15, 16, 18, 20, 22] as const;
const DEFAULT_READING_FONT = 15;
const empty = (): BookProgress => ({ chapters: {}, font: DEFAULT_READING_FONT });
export function readBookProgress(owner = progressOwner()): BookProgress {
  if (volatileOwners.has(owner)) return memory.get(owner) || empty();
  try {
    const raw = readProgress(KEY, owner);
    if (!raw) return empty();
    const value: unknown = JSON.parse(raw);
    if (!value || typeof value !== 'object') return empty();
    const data = value as Partial<BookProgress>;
    const chapters: Record<string, ChapterProgress> = {};
    if (data.chapters && typeof data.chapters === 'object') {
      for (const [id, entry] of Object.entries(data.chapters)) {
        if (!/^en-\d{2}$/.test(id) || !entry || typeof entry !== 'object') continue;
        const ratio = (n: unknown) => typeof n === 'number' && Number.isFinite(n) && n >= 0 && n <= 1 ? n : undefined;
        const authored = englishBook.chapters.find(ch => ch.id === id);
        const practice: Record<string, PracticeResult> = {};
        if (entry.practice && typeof entry.practice === 'object') {
          for (const [setId, result] of Object.entries(entry.practice)) {
            const set = authored?.practice?.find(item => item.id === setId);
            if (!set || !result || typeof result !== 'object') continue;
            practice[setId] = { best: ratio(result.best), latest: ratio(result.latest),
              wrong: Array.isArray(result.wrong) ? result.wrong.filter((q): q is string => typeof q === 'string' && set.questions.some(item => item.id === q)).slice(0, 100) : [] };
          }
        }
        chapters[id] = {
          ...(Object.keys(practice).length ? { practice } : {}),
          read: entry.read === true, bookmark: entry.bookmark === true,
          section: typeof entry.section === 'string' && (entry.section === `${id}-usage` || authored?.sections.some(section => section.id === entry.section)) ? entry.section : undefined,
          best: ratio(entry.best), latest: ratio(entry.latest),
          wrong: Array.isArray(entry.wrong) ? entry.wrong.filter((x): x is string => typeof x === 'string').slice(0, 100) : [],
        };
      }
    }
    const goal = parseGoal(data.goal);
    const applied = parseApplied(data.applied);
    const b2 = parseB2(data.b2);
    const level = guideFor(data.level)?.level;
    const lastByLevel: Partial<Record<StudyLevel, string>> = {};
    for (const guide of levelGuides) {
      const id = data.lastByLevel?.[guide.level] ?? data.last;
      if (id && guide.chapters.some(ch => ch.id === id)) lastByLevel[guide.level] = id;
    }
    return { chapters, level, lastByLevel, ...(b2 ? { b2 } : {}), ...(applied ? { applied } : {}), ...(goal ? { goal } : {}), last: typeof data.last === 'string' ? data.last : undefined,
      font: READING_FONT_SIZES.find(size => size === data.font) ?? DEFAULT_READING_FONT };
  } catch { return memory.get(owner) || empty(); }
}
export function saveBookProgress(update: (current: BookProgress) => BookProgress, owner = progressOwner()): boolean {
  const value = update(readBookProgress(owner));
  let saved = true;
  try { writeProgress(KEY, JSON.stringify(value), owner); volatileOwners.delete(owner); memory.delete(owner); } catch { saved = false; volatileOwners.add(owner); memory.set(owner, value); }
  window.dispatchEvent(new Event(EVENT));
  return saved;
}
export function recordBookResult(id: string, correct: number, total: number, wrong: string[], owner = progressOwner()): boolean {
  if (!total || correct < 0 || correct > total) return false;
  return saveBookProgress(current => ({ ...current, chapters: { ...current.chapters,
    [id]: { ...current.chapters[id], best: Math.max(current.chapters[id]?.best || 0, correct / total),
      latest: correct / total, wrong } } }), owner);
}
export function recordPracticeResult(id: string, setId: string, correct: number, total: number, wrong: string[], owner = progressOwner()): boolean {
  const set = englishBook.chapters.find(ch => ch.id === id)?.practice?.find(item => item.id === setId);
  if (!set
    || !Number.isInteger(total) || !Number.isInteger(correct) || total <= 0 || correct < 0 || correct > total) return false;
  return saveBookProgress(current => {
    const chapter = current.chapters[id] || {};
    const previous = chapter.practice?.[setId];
    return { ...current, chapters: { ...current.chapters, [id]: { ...chapter, practice: { ...chapter.practice,
      [setId]: { best: Math.max(previous?.best || 0, correct / total), latest: correct / total,
        wrong: wrong.filter(q => set.questions.some(item => item.id === q)).slice(0, 100) } } } } };
  }, owner);
}
export const chapterMistakes = (chapter?: ChapterProgress) => (chapter?.wrong?.length || 0)
  + Object.values(chapter?.practice || {}).reduce((sum, result) => sum + (result.wrong?.length || 0), 0);
export const chapterPassed = (value?: ChapterProgress) => (value?.best || 0) >= BOOK_PASS_RATIO;
export function useBookProgress() {
  const [owner, setOwner] = useState(progressOwner);
  const [progress, setProgress] = useState(() => readBookProgress(owner));
  const [storageError, setStorageError] = useState(false);
  useEffect(() => {
    const refresh = () => { const next = progressOwner(); setOwner(next); setProgress(readBookProgress(next)); };
    window.addEventListener(EVENT, refresh);
    window.addEventListener(PROGRESS_OWNER_EVENT, refresh);
    window.addEventListener('storage', refresh);
    refresh();
    return () => { window.removeEventListener(EVENT, refresh); window.removeEventListener(PROGRESS_OWNER_EVENT, refresh); window.removeEventListener('storage', refresh); };
  }, []);
  const update = useCallback((fn: (current: BookProgress) => BookProgress) => {
    const saved = saveBookProgress(fn, owner); setStorageError(!saved); return saved;
  }, [owner]);
  return { owner, progress, update, storageError, setStorageError };
}
