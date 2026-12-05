export interface Question {
  prompt: string;
  answer: string;
  options: string[];
  explain: string;
}
export function q(prompt: string, answer: string, other: string, third: string, explain: string): Question {
  const options = [answer, other, third];
  // Fixed presentation per question; a reload must not move an answer.
  const hash = (s: string) =>
    Array.from(prompt + s).reduce((v, ch) => Math.imul(v ^ ch.charCodeAt(0), 16777619) >>> 0, 2166136261);
  return { prompt, answer, options: options.sort((a, b) => hash(a) - hash(b)), explain };
}
export interface Source {
  text: string;
  questions: Question[];
}
export interface Target {
  hint: string;
  pattern: RegExp;
}
export const target = (hint: string, pattern: RegExp): Target => ({ hint, pattern });
export interface ResponseTask {
  prompt: string;
  facts: Target[];
  model: string;
}
export interface Fork {
  scene: string;
  line: string;
  readings: [string, string];
  clarify: string;
  evidence: RegExp[];
  contradicts: RegExp;
  cases: [string, string];
  actions: [string, string];
  outcomes: [number, number];
}
export interface Unit {
  id: string;
  title: string;
  aim: string;
  reading: Source;
  listening: Source;
  rule: string;
  examples: [string, string][];
  grammar: Question[];
  fork: Fork;
  writing: ResponseTask;
  check: Source;
  transfer: ResponseTask;
  reference?: string;
}
export interface FinalSource extends Source {
  title: string;
}
export interface FinalWriting extends ResponseTask {
  title: string;
  brief: string;
  register: RegExp;
}
export interface SpeakingRoute {
  label: string;
  questions: [string, string];
  cues: [Target, Target];
}
export interface FinalSpeaking {
  title: string;
  brief: string;
  routes: [SpeakingRoute, SpeakingRoute];
  subject: Target[];
}
