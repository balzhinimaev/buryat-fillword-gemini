export const levels = ['A1', 'A2', 'B1', 'B2'] as const;
export type Level = typeof levels[number];
export const wordClasses = ['noun', 'verb', 'adjective', 'adverb', 'other'] as const;
export type WordClass = typeof wordClasses[number];
export interface Sense { id: string; text: string; ru: string; pos?: WordClass }
export interface Reference { id: string; sense: string }
export interface Puzzle { id: string; title: string; words: Reference[] }
export interface Unit { id: string; title: string; bookChapters: number[]; puzzles: Puzzle[] }
export interface Chapter { id: string; title: string; level: Level; modules: Unit[] }
export interface Catalog { schema: 1; course: 'en-ru'; senses: Sense[]; chapters: Chapter[] }
export interface Release { version: number; catalog: Catalog }
export interface Draft extends Release { revision: number; dirty: boolean }
export const coreIds = 'greetings family home food city nature animals time identity directions shopping leisure transport stay health money study work services opinions'.split(' ');

function requireValue(value: unknown, message: string): asserts value {
  if (!value) throw new Error(message);
}
function record(value: unknown, keys: string): asserts value is Record<string, unknown> {
  requireValue(value && typeof value === 'object' && !Array.isArray(value) &&
    Object.keys(value).every(key => keys.split(' ').includes(key)), 'Неизвестные поля или неверный формат записи (' + keys + ')');
}
function list(value: unknown, label: string, required = false): asserts value is unknown[] {
  requireValue(Array.isArray(value) && (!required || value.length > 0), 'Проверьте список «' + label + '»');
}
function label(value: unknown, field: string): asserts value is string {
  requireValue(typeof value === 'string' && value.trim() === value && value.length > 0 && value.length <= 240, 'Проверьте текст поля «' + field + '»');
}
function uniqueId(id: unknown, seen: Set<string>, group: string): asserts id is string {
  requireValue(typeof id === 'string' && /^[a-zA-Z0-9][a-zA-Z0-9-]{0,95}$/.test(id) &&
    !(id in Object.prototype) && !seen.has(id), 'Некорректный или повторный ID (' + group + '): ' + String(id));
  seen.add(id);
}

// Drafts may contain empty branches while the editor is building them. Every saved reference must resolve.
export function checkCatalog(input: unknown, publishing: boolean): asserts input is Catalog {
  record(input, 'schema course chapters senses');
  requireValue(input.schema === 1 && input.course === 'en-ru', 'Требуется формат 1 курса en-ru');
  list(input.senses, 'Словарь', publishing);
  const ids = new Set<string>();
  const entries = new Map<string, string>();
  const meanings = new Set<string>();
  for (const sense of input.senses) {
    record(sense, 'id text ru pos');
    uniqueId(sense.id, ids, 'значение');
    requireValue(typeof sense.text === 'string' && /^[a-z]{2,40}$/i.test(sense.text), 'В слове допустимы 2–40 английских букв: ' + sense.id);
    label(sense.ru, sense.id);
    requireValue(sense.pos === undefined || wordClasses.includes(sense.pos as WordClass), 'Проверьте часть речи: ' + sense.id);
    const key = JSON.stringify([sense.text.toLowerCase(), sense.ru.toLowerCase(), sense.pos || '']);
    requireValue(!meanings.has(key), 'Значение уже существует: ' + sense.text + ' · ' + sense.ru);
    meanings.add(key);
    entries.set(sense.id, sense.text.toLowerCase());
  }
  const chapters = new Set<string>(), units = new Set<string>(), puzzles = new Set<string>(), wordIds = new Set<string>();
  list(input.chapters, 'Главы', publishing);
  for (const chapter of input.chapters) {
    record(chapter, 'id title level modules');
    uniqueId(chapter.id, chapters, 'глава');
    label(chapter.title, chapter.id);
    requireValue(levels.includes(chapter.level as Level), 'Неизвестный уровень: ' + chapter.id);
    list(chapter.modules, chapter.title, publishing);
    for (const unit of chapter.modules) {
      record(unit, 'id title bookChapters puzzles');
      uniqueId(unit.id, units, 'модуль');
      label(unit.title, unit.id);
      list(unit.bookChapters, 'Связи с самоучителем');
      requireValue(unit.bookChapters.every(n => Number.isInteger(n) && Number(n) >= 1 && Number(n) <= 28) &&
        new Set(unit.bookChapters).size === unit.bookChapters.length, 'Проверьте ссылки на главы самоучителя 1–28: ' + unit.title);
      list(unit.puzzles, unit.title, publishing);
      for (const puzzle of unit.puzzles) {
        record(puzzle, 'id title words');
        uniqueId(puzzle.id, puzzles, 'филлворд');
        label(puzzle.title, puzzle.id);
        list(puzzle.words, puzzle.title, publishing);
        const spellings = new Set<string>();
        let letters = 0;
        for (const word of puzzle.words) {
          record(word, 'id sense');
          uniqueId(word.id, wordIds, 'слово в игре');
          const spelling = typeof word.sense === 'string' && entries.get(word.sense);
          requireValue(spelling, 'Нет значения ' + String(word.sense) + ' в игре «' + puzzle.title + '»');
          requireValue(!spellings.has(spelling), 'Повтор слова ' + spelling + ' в игре «' + puzzle.title + '»');
          spellings.add(spelling);
          letters += spelling.length;
        }
        if (coreIds.includes(puzzle.id)) requireValue(letters <= 81, 'В словарном уроке самоучителя помещается до 81 буквы: ' + puzzle.title);
        requireValue(letters <= 400 && (!publishing || letters >= 2), 'Поле должно содержать 2–400 букв: ' + puzzle.title);
      }
    }
  }
  if (publishing) for (const id of coreIds) requireValue(puzzles.has(id), 'Самоучителю нужен филлворд ' + id);
}
