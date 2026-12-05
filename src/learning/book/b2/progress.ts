import { b2Units } from '../../../data/books/en-ru/b2';
import {
  finalListening,
  finalReading,
  finalSpeaking,
  finalWriting,
} from '../../../data/books/en-ru/b2/finals';
import type { Fork, Question, Target, Unit } from '../../../data/books/en-ru/b2/types';

import { b2TestSeconds, parseTimer, type TimerState } from '../timing';
import { retakes } from '../../../data/books/en-ru/b2/retakes';
export function assessment(unit: Unit, round: number) {
  return round % 2 ? retakes[unit.id] : unit;
}
export const lessonNames = {
  reading: 'Чтение',
  listening: 'Аудирование',
  grammar: 'Язык в контексте',
  speaking: 'Меня можно понять иначе?',
  writing: 'Письмо',
  check: 'Проверка модуля',
};
export type Lesson = keyof typeof lessonNames;
export const lessons = Object.keys(lessonNames) as Lesson[];
export const finalNames = {
  reading: 'Чтение',
  listening: 'Аудирование',
  writing: 'Письмо',
  speaking: 'Говорение',
};
export type Skill = keyof typeof finalNames;
export const skills = Object.keys(finalNames) as Skill[];
export interface Recording {
  text: string;
  seconds: number;
  confidence: number;
}
export interface Attempt {
  round: number;
  answers: string[];
  text: string;
  heard: boolean;
  route: number;
  clips: (Recording | null)[];
  citation?: string;
  timer?: TimerState;
  submitted: boolean;
  passed: boolean;
}
export interface B2Progress {
  activities: Record<string, Attempt>;
  last?: string;
  updatedAt?: number;
  reward?: string;
}
export const blank = (round = 0): Attempt => ({
  round,
  answers: [],
  text: '',
  heard: false,
  route: 0,
  clips: [],
  submitted: false,
  passed: false,
});
const ids = new Set([
  ...b2Units.flatMap((u) => lessons.map((k) => u.id + '.' + k)),
  ...skills.map((k) => 'final.' + k),
]);
export function parseB2(raw: unknown): B2Progress | undefined {
  if (!raw || typeof raw !== 'object') return undefined;
  const value = raw as Partial<B2Progress>,
    activities: Record<string, Attempt> = {};
  for (const [id, a] of Object.entries(value.activities ?? {})) {
    if (!ids.has(id) || !a || typeof a !== 'object') continue;
    const run = blank(Number.isSafeInteger(a.round) && a.round >= 0 ? a.round : 0);
    run.answers = Array.isArray(a.answers)
      ? a.answers.slice(0, 8).map((x) => (typeof x === 'string' ? x.slice(0, 400) : ''))
      : [];
    run.text = typeof a.text === 'string' ? a.text.slice(0, 5000) : '';
    if (typeof a.citation === 'string' && a.citation.trim() && run.text.includes(a.citation))
      run.citation = a.citation;
    run.route = a.route === 1 ? 1 : 0;
    run.heard = a.heard === true;
    run.clips = Array.isArray(a.clips)
      ? a.clips
          .slice(0, 3)
          .map((c) =>
            c &&
            typeof c.text === 'string' &&
            Number.isFinite(c.seconds) &&
            c.seconds > 0 &&
            Number.isFinite(c.confidence) &&
            c.confidence >= 0 &&
            c.confidence <= 1
              ? { text: c.text.slice(0, 5000), seconds: Math.min(180, c.seconds), confidence: c.confidence }
              : null,
          )
      : [];
    run.submitted = a.submitted === true;
    const [module, lesson] = id.split('.');
    const limit = b2TestSeconds(lesson as Lesson, module === 'final');
    if (limit !== undefined) run.timer = parseTimer(a.timer, limit);
    run.passed =
      run.submitted &&
      a.passed === true &&
      grade(
        b2Units.find((u) => u.id === module),
        lesson as Lesson,
        run,
      ).passed;
    activities[id] = run;
  }
  return {
    activities,
    last: typeof value.last === 'string' && ids.has(value.last) ? value.last : undefined,
    updatedAt: Number.isFinite(value.updatedAt) ? value.updatedAt : undefined,
    reward: typeof value.reward === 'string' ? value.reward.slice(0, 60) : undefined,
  };
}
export function b2Status(p?: B2Progress) {
  const has = (id: string) => !!p?.activities[id]?.passed;
  const studied = b2Units.reduce((n, u) => n + lessons.filter((k) => has(u.id + '.' + k)).length, 0);
  const modules = b2Units.filter((u) => has(u.id + '.check')).length;
  const final = modules < b2Units.length ? 0 : skills.filter((k) => has('final.' + k)).length;
  return {
    studied,
    modules,
    final,
    count: modules + final,
    total: b2Units.length + skills.length,
    ready: modules === b2Units.length,
    complete: modules === b2Units.length && final === skills.length,
    has,
  };
}
export function overall(core: { count: number; total: number }, b2: ReturnType<typeof b2Status>) {
  return Math.floor((100 * (core.count + b2.count)) / (core.total + b2.total));
}
export function questionsFor(unit: Unit | undefined, key: Lesson, round: number): Question[] {
  if (!unit)
    return key === 'reading'
      ? finalReading[round % 2].questions
      : key === 'listening'
        ? finalListening[round % 2].questions
        : [];
  if (key === 'check') return assessment(unit, round).check.questions;
  if (key === 'grammar') return unit.grammar;
  return key === 'reading' || key === 'listening' ? unit[key].questions : [];
}
export const words = (s: string) => s.toLowerCase().match(/[a-z]+(?:['’-][a-z]+)*/g) ?? [];
const norm = (s: string) => s.normalize('NFKC').replace(/[’‘]/g, "'").toLowerCase();
export const supportsRule = (f: Fork, s: string) =>
  f.evidence.some((re) => re.test(norm(s))) && !f.contradicts.test(norm(s));
export const hasAmbiguousQuote = (f: Fork, s: string) => norm(s).includes(norm(f.line).replace(/[.!?]$/, ''));
const linking =
  /\b(because|although|however|unless|whereas|while|since|therefore|instead|yet|so|but|provided|despite|if|which|when|before|after|nevertheless)\b/i;
const example = /\b(example|instance|once|last|such as|imagine|specifically|when|case|suppose|first)\b/i;
const constraint =
  /\b(although|however|unless|whereas|while|but|if|yet|despite|nevertheless|instead|though|even so)\b/i;
export interface Criterion {
  name: string;
  score: number;
  tip: string;
}
export interface Grade {
  passed: boolean;
  tips: string[];
  rubric?: Criterion[];
  correct?: number;
}
function misses(text: string, facts: Target[]) {
  return facts.filter((f) => !f.pattern.test(norm(text))).map((f) => f.hint);
}
function english(text: string, min: number) {
  const all = words(text);
  return (
    all.length >= min && new Set(all).size >= Math.min(28, Math.ceil(min * 0.53)) && !/[а-яё]{3,}/i.test(text)
  );
}
function rubricGrade(rubric: Criterion[]): Grade {
  const tips = rubric.filter((c) => c.score < 2).map((c) => c.tip);
  return { passed: tips.length === 0, tips, rubric };
}
function writingGrade(a: Attempt): Grade {
  const f = finalWriting[a.round % 2],
    n = words(a.text).length,
    missed = misses(a.text, f.facts);
  const sentences = a.text.split(/[.!?]+/).filter((s) => words(s).length >= 4);
  const distinct = new Set(sentences.map((s) => norm(s.trim()))).size;
  const diverse = new Set(words(a.text)).size,
    links = new Set(
      norm(a.text).match(
        /\b(because|although|however|therefore|instead|provided|unless|if|while|since|but|also|first|finally|moreover|which|whereas)\b/g,
      ) ?? [],
    ).size;
  const lengthOK = n >= 180 && n <= 220;
  return rubricGrade([
    {
      name: 'Задача и факты',
      score: Math.max(0, Math.round((3 * (f.facts.length - missed.length)) / f.facts.length)),
      tip: missed.join(' ') || 'Сопоставьте факты двух источников.',
    },
    {
      name: 'Связность',
      score: distinct >= 5 && links >= 2 ? (links >= 4 ? 3 : 2) : 1,
      tip: 'Свяжите несколько отдельных мыслей: позицию, причину, ответ на возражение и вывод.',
    },
    {
      name: 'Адресат и тон',
      score:
        f.register.test(a.text) &&
        /\b(could|would|suggest|recommend|please|consider|propose|should|urge)\b/i.test(a.text)
          ? 3
          : 1,
      tip: 'Обратитесь к адресату и предложите ему конкретное действие в подходящем тоне.',
    },
    {
      name: 'Языковое оформление',
      score:
        lengthOK &&
        english(a.text, 180) &&
        diverse >= 48 &&
        distinct >= 5 &&
        distinct / sentences.length > 0.75
          ? diverse >= 75
            ? 3
            : 2
          : 1,
      tip: `Объём: ${n} слов. Нужно 180–220 слов на английском, с завершёнными предложениями и разнообразной лексикой.`,
    },
  ]);
}
function speakingGrade(a: Attempt): Grade {
  const f = finalSpeaking[a.round % 2],
    route = f.routes[a.route],
    [opening, b, c] = a.clips;
  if (!opening || !b || !c)
    return { passed: false, tips: ['Запишите основное выступление и два ответа на вопросы.'] };
  const text = opening.text,
    all = [opening, b, c],
    missing = misses(text, f.subject);
  const replies = [b, c].filter(
    (clip, i) => english(clip.text, 5) && route.cues[i].pattern.test(norm(clip.text)),
  ).length;
  return rubricGrade([
    {
      name: 'Содержание',
      score: missing.length ? 1 : example.test(text) ? 3 : 2,
      tip: missing.join(' ') || 'Добавьте пример к своему предложению.',
    },
    {
      name: 'Аргументация',
      score:
        linking.test(text) && constraint.test(text) && english(text, 60) ? (example.test(text) ? 3 : 2) : 1,
      tip: 'Разверните выступление: объясните причину, приведите пример и ответьте на возможное возражение.',
    },
    {
      name: 'Взаимодействие',
      score: replies === 2 ? 3 : replies,
      tip:
        'Ответьте на оба уточнения по существу. ' +
        route.cues
          .filter((_, i) => !route.cues[i].pattern.test(norm([b, c][i].text)))
          .map((x) => x.hint)
          .join(' '),
    },
    {
      name: 'Разборчивость записи',
      score:
        all.every((x) => x.confidence >= 0.58) && opening.seconds >= 55 && opening.seconds <= 125
          ? all.every((x) => x.confidence >= 0.8)
            ? 3
            : 2
          : 1,
      tip: 'Отведите на выступление 1–2 минуты (допуск 55–125 секунд) и проверьте расшифровку. При шуме или неверном распознавании перезапишите фрагмент.',
    },
  ]);
}
export function grade(unit: Unit | undefined, lesson: Lesson, a: Attempt): Grade {
  if (!unit && lesson === 'writing') return writingGrade(a);
  if (!unit && lesson === 'speaking') return speakingGrade(a);
  const qs = questionsFor(unit, lesson, a.round),
    tips: string[] = [];
  const correct = qs.filter((q, i) => a.answers[i] === q.answer).length;
  const needed = unit && lesson !== 'check' ? qs.length : Math.ceil(qs.length * 0.75);
  if (correct < needed) tips.push(`Верно ${correct} из ${qs.length}. Для зачёта нужно ${needed}.`);
  if (lesson === 'listening' && !a.heard) tips.push('Прослушайте запись до конца.');
  if (unit && (lesson === 'check' || lesson === 'writing')) {
    const task = lesson === 'check' ? assessment(unit, a.round).transfer : unit.writing;
    if (!english(a.text, lesson === 'check' ? 12 : 20))
      tips.push('Напишите связный ответ по-английски своими словами.');
    tips.push(...misses(a.text, task.facts));
    if (!linking.test(a.text)) tips.push('Объясните связь между фактами: причину, условие или возражение.');
  }
  if (unit && lesson === 'speaking') {
    const answer = a.citation && a.text.includes(a.citation) ? a.citation : a.text;
    if (!supportsRule(unit.fork, answer) || !english(answer, 5))
      tips.push('Уточните условие так, чтобы собеседник знал, какое действие выбрать.');
    if (unit.fork.outcomes.some((v, i) => a.answers[i] !== unit.fork.actions[v]))
      tips.push('Проверьте решение в обоих случаях, в том числе когда обстоятельства меняются.');
  }
  return { passed: tips.length === 0, tips, correct: qs.length ? correct : undefined };
}

export function activityLabel(key: string) {
  const [id, kind] = key.split('.');
  return id === 'final'
    ? 'Финал B2 · ' + finalNames[kind as keyof typeof finalNames]
    : (b2Units.find((u) => u.id === id)?.title ?? 'B2') +
        ' · ' +
        lessonNames[kind as keyof typeof lessonNames];
}

export function matchingUnits(query: string) {
  const clean = (s: string) => s.toLowerCase().replace(/ё/g, 'е');
  const terms = clean(query.trim()).split(/\s+/).filter(Boolean);
  return b2Units.filter((unit) => {
    const text = clean(
      ['B2', unit.title, unit.aim, unit.reading.text, unit.rule, ...Object.values(lessonNames)].join(' '),
    );
    return terms.every((term) => text.includes(term));
  });
}
export function nextB2(progress?: B2Progress) {
  const status = b2Status(progress);
  const last = progress?.last;
  if (status.complete) return;
  if (last && !status.has(last) && (!last.startsWith('final.') || status.ready)) return last;
  if (status.ready) return skills.map((s) => 'final.' + s).find((id) => !status.has(id));
  const lastModule = last?.split('.')[0];
  const index = Math.max(
    0,
    b2Units.findIndex((unit) => unit.id === lastModule),
  );
  const ordered = [...b2Units.slice(index), ...b2Units.slice(0, index)];
  const next = ordered.find((u) => !status.has(u.id + '.check'));
  if (next) return next.id + '.' + lessons.find((lesson) => !status.has(next.id + '.' + lesson));
}
