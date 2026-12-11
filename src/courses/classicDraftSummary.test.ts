import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { setRuntimeCourse } from './activeCourse';
import { readClassicDraftSummary, type ClassicDraft } from './classicDraft';
import * as draftRecovery from './draft';
import { fillwordPuzzles } from './englishFillwords';
import * as boardGenerator from './fillwordBoard';
import { courseStorageKey } from '../services/courseStorage';
import { progressKey } from '../services/progressStorage';

const lesson = fillwordPuzzles[0];
const expected = lesson.words.map(word => word.text.toUpperCase());
const draftKey = `classic-campaign-draft:${lesson.id}`;
const scopedKey = () => progressKey(courseStorageKey(draftKey));
const snapshot = () => Object.fromEntries(Object.keys(localStorage).sort().map(key => [key, localStorage.getItem(key)]));
const login = (owner: string) => {
  localStorage.setItem('auth_tokens', JSON.stringify({ access_token: `x.${btoa(JSON.stringify({ sub: owner }))}.x` }));
  setRuntimeCourse('en-ru');
};
let draft: ClassicDraft;

beforeEach(() => {
  localStorage.clear();
  setRuntimeCourse('en-ru');
  draft = {
    board: boardGenerator.generateFillwordBoard(lesson.words.map(word => ({ bur: word.text.toUpperCase(), ru: word.ru })), Array.from),
    found: expected.slice(0, 2),
    time: 37,
    content: JSON.stringify(lesson.words),
  };
});
afterEach(() => vi.restoreAllMocks());

function readWithoutChanges(slug = lesson.id) {
  const before = snapshot();
  const write = vi.spyOn(Storage.prototype, 'setItem');
  const remove = vi.spyOn(Storage.prototype, 'removeItem');
  const generate = vi.spyOn(boardGenerator, 'generateFillwordBoard');
  const recover = vi.spyOn(draftRecovery, 'readSavedDraft');
  const recoverBoard = vi.spyOn(draftRecovery, 'draftBoard');
  const result = readClassicDraftSummary(slug);
  expect(write).not.toHaveBeenCalled();
  expect(remove).not.toHaveBeenCalled();
  expect(generate).not.toHaveBeenCalled();
  expect(recover).not.toHaveBeenCalled();
  expect(recoverBoard).not.toHaveBeenCalled();
  expect(snapshot()).toEqual(before);
  vi.restoreAllMocks();
  return result;
}

describe('readClassicDraftSummary', () => {
  it('summarizes an unfinished board without changing the saved game or scores', () => {
    localStorage.setItem(scopedKey(), JSON.stringify(draft));
    localStorage.setItem(progressKey(courseStorageKey('game-progress')), JSON.stringify({ stars: 17, completed: [lesson.id] }));
    localStorage.setItem('game_state', JSON.stringify({ currentScreen: 'levels', score: 42, game: 'unchanged' }));
    expect(readWithoutChanges()).toEqual({ found: 2, total: expected.length });
  });

  it('includes a started board before its first found word', () => {
    localStorage.setItem(scopedKey(), JSON.stringify({ ...draft, found: [] }));
    expect(readWithoutChanges()).toEqual({ found: 0, total: expected.length });
  });

  it('excludes a completed board without clearing it', () => {
    localStorage.setItem(scopedKey(), JSON.stringify({ ...draft, found: expected }));
    expect(readWithoutChanges()).toBeNull();
  });

  it.each([
    ['broken JSON', '{broken'],
    ['null draft', 'null'],
    ['missing board', JSON.stringify({ found: [], time: 0 })],
  ])('ignores %s without throwing or changing storage', (_name, value) => {
    localStorage.setItem(scopedKey(), value);
    expect(readWithoutChanges()).toBeNull();
  });

  it.each([
    ['duplicate found word', (value: ClassicDraft) => { value.found = [expected[0], expected[0]]; }],
    ['foreign found word', (value: ClassicDraft) => { value.found = ['NOT-IN-THE-LESSON']; }],
    ['missing grid row', (value: ClassicDraft) => { value.board.grid.pop(); }],
    ['invalid word spelling', (value: ClassicDraft) => { value.board.placedWords[0].word.bur = 'NOT-IN-THE-LESSON'; }],
    ['invalid path cell', (value: ClassicDraft) => { value.board.placedWords[0].path[0].r = -1; }],
    ['null placement', (value: ClassicDraft) => { (value.board.placedWords as unknown[])[0] = null; }],
    ['null path cell', (value: ClassicDraft) => { (value.board.placedWords[0].path as unknown[])[0] = null; }],
    ['invalid elapsed time', (value: ClassicDraft) => { value.time = -1; }],
  ])('ignores a draft with %s', (_name, corrupt) => {
    corrupt(draft);
    localStorage.setItem(scopedKey(), JSON.stringify(draft));
    expect(readWithoutChanges()).toBeNull();
  });

  it('excludes outdated translations and vocabulary without rewriting or rebuilding the board', () => {
    const previous = lesson.words.map((word, index) => index ? word : { ...word, ru: 'Старый перевод' });
    localStorage.setItem(scopedKey(), JSON.stringify({ ...draft, content: JSON.stringify(previous) }));
    expect(readWithoutChanges()).toBeNull();
    previous[0] = { ...previous[0], text: 'OLD' };
    localStorage.setItem(scopedKey(), JSON.stringify({ ...draft, content: JSON.stringify(previous) }));
    expect(readWithoutChanges()).toBeNull();
  });

  it('does not claim legacy drafts or create owner/migration keys when scoped data is absent', () => {
    expect(readWithoutChanges()).toBeNull();
    localStorage.setItem(courseStorageKey(draftKey), JSON.stringify(draft));
    expect(readWithoutChanges()).toBeNull();
  });

  it('never exposes another account or course draft', () => {
    localStorage.setItem(scopedKey(), JSON.stringify(draft));
    login('another-user');
    expect(readWithoutChanges()).toBeNull();
    localStorage.removeItem('auth_tokens');
    setRuntimeCourse('cs-ru');
    expect(readWithoutChanges()).toBeNull();
    setRuntimeCourse('bua-ru');
    expect(readWithoutChanges()).toBeNull();
    setRuntimeCourse('en-ru');
    expect(readWithoutChanges()).toEqual({ found: 2, total: expected.length });
  });

  it('ignores unknown lesson ids even if a plausible draft is stored under that id', () => {
    localStorage.setItem(progressKey(courseStorageKey('classic-campaign-draft:unknown-lesson')), JSON.stringify(draft));
    expect(readWithoutChanges('unknown-lesson')).toBeNull();
  });

  it('returns null when browser storage is unavailable', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => { throw new Error('Storage unavailable'); });
    expect(readClassicDraftSummary(lesson.id)).toBeNull();
  });
});
