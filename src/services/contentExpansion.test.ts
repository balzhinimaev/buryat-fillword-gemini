import { afterEach, expect, it } from 'vitest';
import { setRuntimeCourse, courseWords } from '../courses/activeCourse';
import { getAllWords, offlineGetWordDetail, offlineGetWords, offlineWordsStats } from './offlineDict';
import { englishExpressions, expressionTopics } from '../data/books/en-ru/expressions';
import { englishBook } from '../data/books/en-ru';
import { englishCourse } from '../courses/english';
import { checkCatalog } from '../courses/fillwords/catalog';
import expansion from '../data/englishExpansion.json';
import shoppingExpansion from '../data/englishShoppingExpansion.json';
import travelExpansion from '../data/englishTravelExpansion.json';
import diningExpansion from '../data/englishDiningExpansion.json';
import householdExpansion from '../data/englishHouseholdExpansion.json';
import workStudyExpansion from '../data/englishWorkStudyExpansion.json';
import leisureExpansion from '../data/englishLeisureExpansion.json';
import healthExpansion from '../data/englishHealthExpansion.json';
import moneyExpansion from '../data/englishMoneyExpansion.json';
import newsExpansion from '../data/englishNewsExpansion.json';
import introductionsExpansion from '../data/englishIntroductionsExpansion.json';
import housingExpansion from '../data/englishHousingExpansion.json';
import storyExpansion from '../data/englishStoryExpansion.json';
import { generateFillwordBoard } from '../courses/fillwordBoard';
import { fillwordPuzzles } from '../courses/englishFillwordFallback';
import { answerText, isCorrect, searchText } from '../learning/book/model';
import { readBookProgress, recordPracticeResult, saveBookProgress } from '../learning/book/bookProgress';

afterEach(() => { localStorage.clear(); setRuntimeCourse('bua-ru'); });

it.each([{ pack: expansion, games: 8, senses: 48 }, { pack: shoppingExpansion, games: 4, senses: 24 }, { pack: travelExpansion, games: 4, senses: 24 }, { pack: diningExpansion, games: 4, senses: 24 }, { pack: householdExpansion, games: 4, senses: 24 }, { pack: workStudyExpansion, games: 4, senses: 24 }, { pack: leisureExpansion, games: 4, senses: 24 }, { pack: healthExpansion, games: 4, senses: 24 }, { pack: moneyExpansion, games: 4, senses: 24 }, { pack: newsExpansion, games: 4, senses: 24 }, { pack: introductionsExpansion, games: 4, senses: 24 }, { pack: housingExpansion, games: 4, senses: 24 }, { pack: storyExpansion, games: 4, senses: 24 }])('makes the $games-game expansion playable without changing the twenty core lessons', ({ pack, games, senses }) => {
  checkCatalog(pack, false);
  const added = pack.chapters.flatMap(ch => ch.modules.flatMap(m => m.puzzles));
  expect(added).toHaveLength(games);
  expect(pack.senses).toHaveLength(senses);
  expect(englishCourse.lessons).toHaveLength(20);
  for (const game of added) {
    const bundled = fillwordPuzzles.find(p => p.id === game.id)!;
    expect(bundled.words).toHaveLength(6);
    const board = generateFillwordBoard(bundled.words.map(w => ({ bur: w.text, ru: w.ru })), text => Array.from(text.toUpperCase()));
    expect(board.placedWords).toHaveLength(bundled.words.length);
    const usedCells = new Set<string>();
    for (const placed of board.placedWords) {
      expect(placed.path.map(c => board.grid[c.r][c.c]).join('')).toBe(placed.word.bur.toUpperCase());
      placed.path.forEach((cell, index) => {
        const key = `${cell.r}:${cell.c}`;
        expect(usedCells.has(key)).toBe(false); usedCells.add(key);
        if (index) {
          const previous = placed.path[index - 1];
          expect(Math.abs(previous.r - cell.r) + Math.abs(previous.c - cell.c)).toBe(1);
        }
      });
    }
    expect(usedCells.size).toBe(bundled.words.reduce((sum, word) => sum + word.text.length, 0));
    expect(bundled.words.map(word => word.text)).toEqual(game.words.map(ref => pack.senses.find(s => s.id === ref.sense)!.text));
  }
});

it('includes the thematic dictionary and contextual phrases, deduplicates meanings and preserves core word IDs', () => {
  setRuntimeCourse('en-ru');
  const all = getAllWords();
  const keys = all.map(w => w.bur.toLowerCase() + '|' + w.ru.toLowerCase());
  expect(new Set(keys).size).toBe(all.length);
  for (const word of courseWords()) expect(all.find(w => w.id === word.id)?.ru).toBe(word.ru);
  for (const sense of [...expansion.senses, ...shoppingExpansion.senses, ...travelExpansion.senses, ...diningExpansion.senses, ...householdExpansion.senses, ...workStudyExpansion.senses, ...leisureExpansion.senses, ...healthExpansion.senses, ...moneyExpansion.senses, ...newsExpansion.senses, ...introductionsExpansion.senses, ...housingExpansion.senses, ...storyExpansion.senses]) expect(all.some(w => w.bur.toLowerCase() === sense.text && w.ru === sense.ru)).toBe(true);
  const phrase = offlineGetWordDetail('expression-break-ice').word;
  expect(phrase.exampleBur).toContain('break the ice');
  expect(phrase.exampleRu).toContain('неловкость');
  expect(phrase.isActiveInGame).toBe(false);
  expect(offlineGetWords({ isActiveInGame: true }).words.every(w => !w.bur.includes(' '))).toBe(true);
  expect(courseWords().every(w => !w.bur.includes(' '))).toBe(true);
  expect(offlineWordsStats().activeInGame).toBe(all.length - englishExpressions.length);
});

it('does not leak English expressions or catalog words into Czech or Buryat', () => {
  setRuntimeCourse('cs-ru');
  expect(getAllWords()).toHaveLength(48);
  expect(getAllWords().some(w => w.id.startsWith('expression-'))).toBe(false);
  setRuntimeCourse('bua-ru');
  expect(getAllWords().some(w => w.id === 'account-access-username')).toBe(false);
  expect(() => offlineGetWordDetail('expression-break-ice')).toThrow();
});

it('links every expression to searchable theory and a separately saved practice result', () => {
  expect(englishExpressions).toHaveLength(168);
  expect(new Set(englishExpressions.map(x => x.id)).size).toBe(168);
  expect(new Set(expressionTopics.map(topic => topic.chapter)).size).toBe(expressionTopics.length);
  for (const topic of expressionTopics) {
    const chapter = englishBook.chapters.find(ch => ch.id === topic.chapter)!;
    const practice = chapter.practice!.find(set => set.id === chapter.id + '-expressions')!;
    const total = topic.items.length + (topic.situations?.length ?? 0);
    expect(practice.questions).toHaveLength(total);
    for (const item of topic.items) {
      expect(searchText(chapter)).toContain(item.text.toLowerCase());
      const q = practice.questions.find(q => q.id === item.id + '-practice')!;
      expect(isCorrect(q, item.answers[0].toUpperCase() + '!')).toBe(true);
      expect(isCorrect(q, 'a completely wrong answer')).toBe(false);
      for (const id of q.sectionIds!) expect(chapter.sections.some(s => s.id === id)).toBe(true);
    }
    for (const q of practice.questions) {
      expect(isCorrect(q, answerText(q)), q.id).toBe(true);
      if (q.type === 'choice') expect(q.options.filter(option => isCorrect(q, option)), q.id).toHaveLength(1);
      if (q.type === 'order') expect([...q.tokens].sort(), q.id).toEqual(q.answer.split(' ').sort());
      for (const id of q.sectionIds!) expect(chapter.sections.some(section => section.id === id)).toBe(true);
    }
    const questionId = practice.questions.at(-1)!.id;
    recordPracticeResult(chapter.id, practice.id, total - 1, total, [questionId, 'unknown-question'], 'expression-reader');
    const failed = readBookProgress('expression-reader').chapters[chapter.id];
    expect(failed.practice?.[practice.id]?.wrong).toEqual([questionId]);
    const section = practice.questions[0].sectionIds![0];
    saveBookProgress(book => ({ ...book, chapters: { ...book.chapters, [chapter.id]: { ...book.chapters[chapter.id], section } } }), 'expression-reader');
    expect(readBookProgress('expression-reader').chapters[chapter.id].section).toBe(section);
    recordPracticeResult(chapter.id, practice.id, total, total, [], 'expression-reader');
    const saved = readBookProgress('expression-reader').chapters[chapter.id];
    expect(saved.practice?.[practice.id]?.best).toBe(1);
    expect(saved.best).toBeUndefined();
    expect(saved.read).not.toBe(true);
    if (topic.rolePlay) {
      const dialogue = chapter.sections.find(section => section.id === `${chapter.id}-${topic.id}-roleplay`)!;
      expect(dialogue.examples).toEqual(topic.rolePlay.dialogue);
      expect(dialogue.body).toContain('самостоятельная');
      for (const [en, ru] of dialogue.examples) {
        expect(searchText(chapter)).toContain(en.toLowerCase());
        expect(ru).toMatch(/[а-яё]/i);
      }
      for (const situation of topic.situations ?? []) {
        expect(practice.questions.find(question => question.id === situation.id)?.sectionIds).toContain(dialogue.id);
      }
      saveBookProgress(book => ({ ...book, chapters: { ...book.chapters, [chapter.id]: { ...book.chapters[chapter.id], section: dialogue.id } } }), 'expression-reader');
      const resumed = readBookProgress('expression-reader').chapters[chapter.id];
      expect(resumed.section).toBe(dialogue.id);
      expect(resumed.practice?.[practice.id]?.best).toBe(1);
      expect(resumed.best).toBeUndefined();
      expect(resumed.read).not.toBe(true);
    }
  }
});

it('deduplicates meanings shared by several core lessons, keeping the first core ID', () => {
  setRuntimeCourse('en-ru');
  const original = englishCourse.lessons;
  const first = original[0].words[0];
  try {
    englishCourse.lessons = original.map((lesson, index) => index === 1
      ? { ...lesson, words: [{ ...first, id: 'alternate-hello' }, ...lesson.words] } : lesson);
    const matches = getAllWords().filter(word => word.bur.toLowerCase() === first.text && word.ru === first.ru);
    expect(matches).toHaveLength(1);
    expect(matches[0].id).toBe(first.id);
  } finally { englishCourse.lessons = original; }
});
