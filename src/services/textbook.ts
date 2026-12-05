import { courseLessonText } from '../data/books/courseLessonText';
import { completedLessons } from '../courses/progress';
import { additionalCourse, courseTextbookTitle, activeCourseId } from '../courses/activeCourse';
import { readProgress, writeProgress, progressOwner } from './courseStorage';
// Учебник бурятского: контент из вшитого textbook.json + прогресс в localStorage.
// Юнит «пройден», когда теория отмечена изученной И хотя бы один урок практики
// сыгран на ≥1★ (звёзды берём из прогресса кампаний).
import bundled from '../data/textbook.json';
import { getCampaignOverview, completeTextbookLesson, getTextbookMyState, getStoredTokens } from './api';

export interface TextbookWord {
  bur: string;
  ru: string;
  en?: string | null;
}

export interface TextbookPhrase {
  bur: string;
  ru: string;
}

export interface TextbookLetter {
  letter: string;
  sound: string;
  example: string;
}

export interface TextbookUnit {
  slug: string;
  title: string;
  goal: string;
  intro: string;
  vocab: TextbookWord[];
  phrases: TextbookPhrase[];
  grammar: { title: string; text: string } | null;
  tip: string;
  practiceSlugs: string[];
  /** культурно-исторические секции (глава «О Бурятии») */
  sections?: Array<{ title: string; text: string }>;
  /** таблица букв/явлений произношения (урок алфавита) */
  letters?: TextbookLetter[];
  /** «Вопрос недели» — приглашения поделиться историей/фактом по теме урока */
  prompts?: string[];
}

/** Номер недели года — общая база для детерминированной ротации */
function weekOfYear(): number {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 1);
  return Math.floor((now.getTime() - start.getTime()) / (7 * 86_400_000));
}

/** Детерминированный «вопрос недели»: по номеру недели года, стабилен внутри недели */
export function weeklyPrompt(prompts: string[] | undefined): string | null {
  if (!prompts || prompts.length === 0) return null;
  return prompts[weekOfYear() % prompts.length];
}

/** «Вопрос недели» для главного экрана: выбирает урок и его вопрос по неделе */
export function globalWeeklyPrompt(): { prompt: string; slug: string; title: string } | null {
  const units = getTextbook().units.filter((u) => u.prompts && u.prompts.length > 0);
  if (units.length === 0) return null;
  const week = weekOfYear();
  const u = units[week % units.length];
  const prompt = u.prompts![week % u.prompts!.length];
  return { prompt, slug: u.slug, title: u.title.replace(/^Урок \d+\. /, '') };
}

export interface TextbookData {
  version: number;
  title: string;
  units: TextbookUnit[];
}

const PROGRESS_KEY = 'burlive_textbook_progress';

/** доля правильных ответов, с которой квиз считается пройденным */
export const QUIZ_PASS_RATIO = 0.75;

interface UnitProgress {
  syncVersion?: number;
  theoryHidden?: boolean;
  pendingTheory?: string;
  pendingQuiz?: { id: string; answers?: Array<{ word: string; answer: string }> };

  theoryReadAt?: string;
  /** лучший результат квиза, например "7/8" числами */
  quizBest?: { correct: number; total: number };
  quizPassedAt?: string;
}

type ProgressMap = Record<string, UnitProgress>;

export function getTextbook(): TextbookData {
  const course = additionalCourse();
  if (course) return { version: 1, title: courseTextbookTitle(), units: course.lessons.map(lesson => ({
    slug: lesson.id, title: lesson.title, goal: `Изучить слова по теме «${lesson.title}»`,
    intro: courseLessonText(course, lesson).intro, vocab: lesson.words.map(w => ({ bur: w.text, ru: w.ru })),
    phrases: courseLessonText(course, lesson).phrases.map(([bur, ru]) => ({ bur, ru })), grammar: null, tip: 'Изучи карточки, проверь себя и закрепи слова в филворде.',
    practiceSlugs: [lesson.id],
  })) };
  return bundled as TextbookData;
}

function loadProgress(): ProgressMap {
  try {
    const raw = readProgress(PROGRESS_KEY);
    const parsed = raw ? (JSON.parse(raw) as ProgressMap) : {};
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function saveProgress(map: ProgressMap): void {
  try {
    writeProgress(PROGRESS_KEY, JSON.stringify(map));
  } catch {
    /* приватный режим */
  }
}

export function isTheoryRead(slug: string): boolean {
  return !!loadProgress()[slug]?.theoryReadAt;
}

export function markTheoryRead(slug: string, read = true): void {
  const map = loadProgress();
  if (read) {
    const stamp = new Date().toISOString();
    map[slug] = { ...map[slug], theoryReadAt: stamp, pendingTheory: stamp, theoryHidden: false };
  } else {
    map[slug] = { ...map[slug], theoryReadAt: undefined, pendingTheory: undefined, theoryHidden: true };
  }
  saveProgress(map);
  if (read) void syncTextbookProgress();
}

export function getQuizBest(slug: string): { correct: number; total: number } | null {
  return loadProgress()[slug]?.quizBest ?? null;
}

/** Passed vocabulary quizzes, including older records that only have a best score. */
export function passedTextbookQuizzes(slugs: string[]): Set<string> {
  const progress = loadProgress();
  return new Set(slugs.filter(slug => {
    const unit = progress[slug];
    const best = unit?.quizBest;
    return unit?.quizPassedAt || (best && best.total > 0 && best.correct / best.total >= QUIZ_PASS_RATIO);
  }));
}

/** сохраняет результат квиза; лучший результат не ухудшается */
export function saveQuizResult(slug: string, correct: number, total: number, answers?: Array<{ word: string; answer: string }>): void {
  if (!Number.isInteger(total) || total < 1 || !Number.isInteger(correct) || correct < 0 || correct > total) return;
  const map = loadProgress();
  const prev = map[slug]?.quizBest;
  const better = !prev || correct / total > prev.correct / prev.total;
  const passedNow = correct / total >= QUIZ_PASS_RATIO;
  map[slug] = {
    ...map[slug],
    quizBest: better ? { correct, total } : prev,
    pendingQuiz: passedNow && (better || !map[slug]?.pendingQuiz?.answers) ? { id: crypto.randomUUID(), answers } : map[slug]?.pendingQuiz,
    quizPassedAt:
      map[slug]?.quizPassedAt ??
      (correct / total >= QUIZ_PASS_RATIO ? new Date().toISOString() : undefined),
  };
  saveProgress(map);

  if (passedNow) void syncTextbookProgress();
}

export const TEXTBOOK_PROGRESS_EVENT = 'textbook:progress';
const syncing = new Map<string, Promise<void>>();
export function syncTextbookProgress(): Promise<void> {
  if (additionalCourse()) return Promise.resolve();
  const owner = progressOwner(); const course = activeCourseId();
  if (owner === 'guest' || !getStoredTokens() || navigator.onLine === false) return Promise.resolve();
  const active = syncing.get(owner);
  if (active) return active;
  const work = (async () => {
    try {
      const snapshot = loadProgress();
      // Recover pre-upgrade completions whose old one-shot upload may have failed.
      for (const value of Object.values(snapshot)) {
        if (value.syncVersion === 2) continue;
        if (value.theoryReadAt && !value.pendingTheory) value.pendingTheory = value.theoryReadAt;
        if (value.quizPassedAt && !value.pendingQuiz) value.pendingQuiz = { id: crypto.randomUUID() };
        value.syncVersion = 2;
      }
      saveProgress(snapshot);
      for (const [slug, value] of Object.entries(snapshot)) {
        for (const kind of ['theory', 'quiz'] as const) {
          if ((owner !== progressOwner() || course !== activeCourseId())) return;
          const marker = kind === 'theory' ? value.pendingTheory : value.pendingQuiz?.id;
          if (!marker) continue;
          try {
            const ack = await completeTextbookLesson(slug, kind, kind === 'quiz' ? value.pendingQuiz?.answers : undefined);
            if (!ack || (owner !== progressOwner() || course !== activeCourseId())) return;
            const current = loadProgress();
            if (kind === 'theory' && current[slug]?.pendingTheory === marker) delete current[slug].pendingTheory;
            if (kind === 'quiz' && current[slug]?.pendingQuiz?.id === marker) delete current[slug].pendingQuiz;
            saveProgress(current);
          } catch { /* Keep pending data for reconnect/relaunch, including a lost acknowledgement. */ }
        }
      }
      const remote = await getTextbookMyState();
      if (!remote?.progress || (owner !== progressOwner() || course !== activeCourseId())) return;
      const current = loadProgress();
      for (const [slug, value] of Object.entries(remote.progress)) {
        const local = current[slug] || {};
        const best = value.quizBest && (!local.quizBest || value.quizBest.correct / value.quizBest.total > local.quizBest.correct / local.quizBest.total)
          ? value.quizBest : local.quizBest;
        current[slug] = { ...local, theoryReadAt: local.theoryHidden ? undefined : local.theoryReadAt || value.theoryReadAt, syncVersion: 2,
          quizPassedAt: local.quizPassedAt || value.quizPassedAt, quizBest: best };
      }
      saveProgress(current);
      window.dispatchEvent(new Event(TEXTBOOK_PROGRESS_EVENT));
    } catch { /* Local state remains authoritative while offline. */ }
  })().finally(() => syncing.delete(owner));
  syncing.set(owner, work);
  return work;
}

// ---------- работа над ошибками ----------

const MISTAKES_KEY = 'burlive_textbook_mistakes';

interface MistakeEntry {
  misses: number;
  /** верных ответов подряд после последней ошибки */
  streak: number;
  lastMissAt: string;
}

type MistakesMap = Record<string, MistakeEntry>;

function loadMistakes(): MistakesMap {
  try {
    const raw = readProgress(MISTAKES_KEY);
    const parsed = raw ? (JSON.parse(raw) as MistakesMap) : {};
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function saveMistakes(map: MistakesMap): void {
  try {
    writeProgress(MISTAKES_KEY, JSON.stringify(map));
  } catch {
    /* приватный режим */
  }
}

/** два верных ответа подряд «закрывают» слово — оно уходит из повторения */
export const MISTAKE_CLEAR_STREAK = 2;

export function recordQuizAnswer(bur: string, correct: boolean): void {
  const map = loadMistakes();
  const e = map[bur];
  if (correct) {
    if (!e) return;
    e.streak += 1;
    if (e.streak >= MISTAKE_CLEAR_STREAK) delete map[bur];
  } else {
    map[bur] = {
      misses: (e?.misses ?? 0) + 1,
      streak: 0,
      lastMissAt: new Date().toISOString(),
    };
  }
  saveMistakes(map);
}

/** слова курса, ожидающие повторения (были ошибки, ещё не закрыты) */
export function getMistakeWords(): TextbookWord[] {
  const map = loadMistakes();
  const out: TextbookWord[] = [];
  const seen = new Set<string>();
  for (const u of getTextbook().units) {
    for (const w of u.vocab) {
      if (map[w.bur] && !seen.has(w.bur)) {
        seen.add(w.bur);
        out.push(w);
      }
    }
  }
  // самые «проблемные» — первыми
  return out.sort((a, b) => (map[b.bur]?.misses ?? 0) - (map[a.bur]?.misses ?? 0));
}

// ---------- квиз: генерируется из лексики, без ИИ ----------

export interface QuizQuestion {
  /**
   * 'bur2tr' — показываем бурятское слово, варианты-переводы; 'tr2bur' — наоборот;
   * 'audio2tr' — играем озвучку слова, варианты-переводы (аудирование)
   */
  type: 'bur2tr' | 'tr2bur' | 'audio2tr';
  word: TextbookWord;
  /** варианты: слова целиком, показ стороны зависит от type */
  options: TextbookWord[];
  correctIndex: number;
  /** озвучка вопроса (только для audio2tr) */
  audioUrl?: string;
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function allCourseWords(): TextbookWord[] {
  const pool: TextbookWord[] = [];
  const seenBur = new Set<string>();
  for (const u of getTextbook().units) {
    for (const w of u.vocab) {
      if (!seenBur.has(w.bur)) {
        seenBur.add(w.bur);
        pool.push(w);
      }
    }
  }
  return pool;
}

function makeQuestions(words: TextbookWord[], pool: TextbookWord[]): QuizQuestion[] {
  return words.map((word, qi) => {
    const distractors = shuffle(
      pool.filter((w) => w.bur !== word.bur && w.ru !== word.ru),
    ).slice(0, 3);
    const options = shuffle([word, ...distractors]);
    return {
      type: qi % 2 === 0 ? 'bur2tr' : 'tr2bur',
      word,
      options,
      correctIndex: options.findIndex((w) => w.bur === word.bur),
    } as QuizQuestion;
  });
}

/**
 * Квиз урока: до questionCount вопросов по лексике юнита, направления чередуются.
 * Слова с прошлыми ошибками попадают в квиз в первую очередь.
 * Дистракторы — из лексики всего курса (уникальные и по bur, и по ru).
 */
export function buildQuiz(unit: TextbookUnit, questionCount = 8): QuizQuestion[] {
  const mistakes = loadMistakes();
  const withMistakes = shuffle(unit.vocab.filter((w) => mistakes[w.bur]));
  const rest = shuffle(unit.vocab.filter((w) => !mistakes[w.bur]));
  const questions = [...withMistakes, ...rest].slice(0, questionCount);
  return makeQuestions(shuffle(questions), allCourseWords());
}

/** квиз «работа над ошибками»: слова с ошибками со всего курса */
export function buildReviewQuiz(questionCount = 8): QuizQuestion[] {
  const words = getMistakeWords().slice(0, questionCount);
  return makeQuestions(shuffle(words), allCourseWords());
}

// ---------- аудирование ----------

/** служебный slug для результата аудирования в том же progress-хранилище */
export const LISTENING_SLUG = '__listening';

/** слова курса, у которых есть озвучка в словаре (bur → audioUrl) */
export function listeningWords(audioMap: Record<string, string>): TextbookWord[] {
  return allCourseWords().filter((w) => !!audioMap[w.bur]);
}

/**
 * Аудирование: играем озвучку слова — выбираем перевод.
 * Слова с прошлыми ошибками первыми; дистракторы из всего курса.
 * Возвращает [] если озвученных слов меньше 4 (не из чего собрать вопрос).
 */
export function buildListeningQuiz(
  audioMap: Record<string, string>,
  questionCount = 8,
): QuizQuestion[] {
  const voiced = listeningWords(audioMap);
  if (voiced.length < 4) return [];
  const mistakes = loadMistakes();
  const withMistakes = shuffle(voiced.filter((w) => mistakes[w.bur]));
  const rest = shuffle(voiced.filter((w) => !mistakes[w.bur]));
  const words = [...withMistakes, ...rest].slice(0, questionCount);
  return makeQuestions(shuffle(words), allCourseWords()).map((q) => ({
    ...q,
    type: 'audio2tr' as const,
    audioUrl: audioMap[q.word.bur],
  }));
}

// ---------- экзамен курса ----------

/** служебный slug для результата экзамена в том же progress-хранилище */
export const EXAM_SLUG = '__exam';

/** финальный экзамен: вопросы по лексике всего курса, по слову из каждого юнита + добор */
export function buildExamQuiz(questionCount = 16): QuizQuestion[] {
  const units = getTextbook().units;
  const picked: TextbookWord[] = [];
  const seen = new Set<string>();
  // по одному случайному слову из каждого урока — покрытие всего курса
  for (const u of units) {
    const w = shuffle(u.vocab)[0];
    if (w && !seen.has(w.bur)) {
      seen.add(w.bur);
      picked.push(w);
    }
  }
  // добор до questionCount из общего пула
  for (const w of shuffle(allCourseWords())) {
    if (picked.length >= questionCount) break;
    if (!seen.has(w.bur)) {
      seen.add(w.bur);
      picked.push(w);
    }
  }
  return makeQuestions(shuffle(picked).slice(0, questionCount), allCourseWords());
}

export function getExamBest(): { correct: number; total: number } | null {
  return getQuizBest(EXAM_SLUG);
}

export function isExamPassed(): boolean {
  return !!loadProgress()[EXAM_SLUG]?.quizPassedAt;
}

export interface UnitStatus {
  unit: TextbookUnit;
  theoryRead: boolean;
  /** максимум звёзд среди уроков практики юнита */
  practiceStars: number;
  practiceDone: boolean;
  quizBest: { correct: number; total: number } | null;
  quizPassed: boolean;
  completed: boolean;
}

/**
 * Статусы юнитов. starsBySlug — звёзды уроков кампаний (slug → stars),
 * собирает вызывающая сторона из overview (онлайн и офлайн формы одинаковы).
 */
export function getUnitStatuses(starsBySlug: Record<string, number>): UnitStatus[] {
  const progress = loadProgress();
  return getTextbook().units.map((unit) => {
    const p = progress[unit.slug];
    const theoryRead = !!p?.theoryReadAt;
    const practiceStars = unit.practiceSlugs.length
      ? Math.max(0, ...unit.practiceSlugs.map((s) => starsBySlug[s] ?? 0))
      : 0;
    const course = additionalCourse();
    const previouslyCompleted = course ? completedLessons(undefined, course).includes(unit.slug) : false;
    const practiceDone = unit.practiceSlugs.length === 0 || practiceStars > 0 || previouslyCompleted;
    const quizBest = p?.quizBest ?? null;
    const quizPassed = !!p?.quizPassedAt;
    return {
      unit,
      theoryRead,
      practiceStars,
      practiceDone,
      quizBest,
      quizPassed,
      completed: theoryRead && practiceDone && quizPassed,
    };
  });
}

export function courseProgress(statuses: UnitStatus[]): { done: number; total: number } {
  return { done: statuses.filter((s) => s.completed).length, total: statuses.length };
}

export interface PracticeLessonInfo {
  stars: number;
  name?: string;
}

/**
 * Звёзды и названия уроков практики из overview кампаний
 * (запрос перехватывается офлайн-движком, форма одинаковая).
 */
export async function fetchPracticeLessons(): Promise<Record<string, PracticeLessonInfo>> {
  await syncTextbookProgress();
  const out: Record<string, PracticeLessonInfo> = {};
  try {
    const overview = await getCampaignOverview();
    const modules = overview.modules ?? [];
    for (const m of modules) {
      for (const lvl of m.levels ?? []) {
        out[lvl.slug] = { stars: lvl.earnedStars ?? 0, name: lvl.name };
      }
    }
    for (const cat of overview.categories ?? []) {
      for (const lvl of (cat as { levels?: Array<{ slug: string; earnedStars?: number; name?: string }> }).levels ?? []) {
        out[lvl.slug] = { stars: lvl.earnedStars ?? 0, name: lvl.name };
      }
    }
  } catch {
    /* без сети и кэша покажем нули */
  }
  return out;
}
