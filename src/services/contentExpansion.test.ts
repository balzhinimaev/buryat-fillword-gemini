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
import weatherExpansion from '../data/englishWeatherExpansion.json';
import digitalExpansion from '../data/englishDigitalExpansion.json';
import environmentExpansion from '../data/englishEnvironmentExpansion.json';
import cookingExpansion from '../data/englishCookingExpansion.json';
import sportsExpansion from '../data/englishSportsExpansion.json';
import postalExpansion from '../data/englishPostalExpansion.json';
import cultureExpansion from '../data/englishCultureExpansion.json';
import musicExpansion from '../data/englishMusicExpansion.json';
import repairsExpansion from '../data/englishRepairsExpansion.json';
import gardenExpansion from '../data/englishGardenExpansion.json';
import clothingExpansion from '../data/englishClothingExpansion.json';
import transitExpansion from '../data/englishTransitExpansion.json';
import readingExpansion from '../data/englishReadingExpansion.json';
import museumExpansion from '../data/englishMuseumExpansion.json';
import spaceExpansion from '../data/englishSpaceExpansion.json';
import photographyExpansion from '../data/englishPhotographyExpansion.json';
import hikingExpansion from '../data/englishHikingExpansion.json';
import coastExpansion from '../data/englishCoastExpansion.json';
import bakingExpansion from '../data/englishBakingExpansion.json';
import communityExpansion from '../data/englishCommunityExpansion.json';
import researchExpansion from '../data/englishResearchExpansion.json';
import sleepExpansion from '../data/englishSleepExpansion.json';
import cyclingExpansion from '../data/englishCyclingExpansion.json';
import theatreExpansion from '../data/englishTheatreExpansion.json';
import geologyExpansion from '../data/englishGeologyExpansion.json';
import sewingExpansion from '../data/englishSewingExpansion.json';
import mathsExpansion from '../data/englishMathsExpansion.json';
import tasteExpansion from '../data/englishTasteExpansion.json';
import soundExpansion from '../data/englishSoundExpansion.json';
import gesturesExpansion from '../data/englishGesturesExpansion.json';
import textureExpansion from '../data/englishTextureExpansion.json';
import lightExpansion from '../data/englishLightExpansion.json';
import motionExpansion from '../data/englishMotionExpansion.json';
import sizeExpansion from '../data/englishSizeExpansion.json';
import matterExpansion from '../data/englishMatterExpansion.json';
import birdsExpansion from '../data/englishBirdsExpansion.json';
import insectsExpansion from '../data/englishInsectsExpansion.json';
import treesExpansion from '../data/englishTreesExpansion.json';
import mammalsExpansion from '../data/englishMammalsExpansion.json';
import marineExpansion from '../data/englishMarineExpansion.json';
import reptilesExpansion from '../data/englishReptilesExpansion.json';
import farmExpansion from '../data/englishFarmExpansion.json';
import orchardExpansion from '../data/englishOrchardExpansion.json';
import riversExpansion from '../data/englishRiversExpansion.json';
import mountainsExpansion from '../data/englishMountainsExpansion.json';
import desertsExpansion from '../data/englishDesertsExpansion.json';
import polarExpansion from '../data/englishPolarExpansion.json';
import energyExpansion from '../data/englishEnergyExpansion.json';
import fireExpansion from '../data/englishFireExpansion.json';
import grainsExpansion from '../data/englishGrainsExpansion.json';
import nutsExpansion from '../data/englishNutsExpansion.json';
import dairyExpansion from '../data/englishDairyExpansion.json';
import { generateFillwordBoard } from '../courses/fillwordBoard';
import { fillwordPuzzles } from '../courses/englishFillwordFallback';
import { answerText, isCorrect, searchText } from '../learning/book/model';
import { readBookProgress, recordPracticeResult, saveBookProgress } from '../learning/book/bookProgress';

afterEach(() => { localStorage.clear(); setRuntimeCourse('bua-ru'); });

it.each([{ pack: expansion, games: 8, senses: 48 }, { pack: shoppingExpansion, games: 4, senses: 24 }, { pack: travelExpansion, games: 4, senses: 24 }, { pack: diningExpansion, games: 4, senses: 24 }, { pack: householdExpansion, games: 4, senses: 24 }, { pack: workStudyExpansion, games: 4, senses: 24 }, { pack: leisureExpansion, games: 4, senses: 24 }, { pack: healthExpansion, games: 4, senses: 24 }, { pack: moneyExpansion, games: 4, senses: 24 }, { pack: newsExpansion, games: 4, senses: 24 }, { pack: introductionsExpansion, games: 4, senses: 24 }, { pack: housingExpansion, games: 4, senses: 24 }, { pack: storyExpansion, games: 4, senses: 24 }, { pack: weatherExpansion, games: 4, senses: 24 }, { pack: digitalExpansion, games: 4, senses: 24 }, { pack: environmentExpansion, games: 4, senses: 24 }, { pack: cookingExpansion, games: 4, senses: 24 }, { pack: sportsExpansion, games: 4, senses: 24 }, { pack: postalExpansion, games: 4, senses: 24 }, { pack: cultureExpansion, games: 4, senses: 24 }, { pack: musicExpansion, games: 4, senses: 24 }, { pack: repairsExpansion, games: 4, senses: 24 }, { pack: gardenExpansion, games: 4, senses: 24 }, { pack: clothingExpansion, games: 4, senses: 24 }, { pack: transitExpansion, games: 2, senses: 12 }, { pack: readingExpansion, games: 2, senses: 12 }, { pack: museumExpansion, games: 2, senses: 12 }, { pack: spaceExpansion, games: 2, senses: 12 }, { pack: photographyExpansion, games: 2, senses: 12 }, { pack: hikingExpansion, games: 2, senses: 12 }, { pack: coastExpansion, games: 2, senses: 12 }, { pack: bakingExpansion, games: 2, senses: 12 }, { pack: communityExpansion, games: 2, senses: 12 }, { pack: researchExpansion, games: 2, senses: 12 }, { pack: sleepExpansion, games: 2, senses: 12 }, { pack: cyclingExpansion, games: 2, senses: 12 }, { pack: theatreExpansion, games: 2, senses: 12 }, { pack: geologyExpansion, games: 2, senses: 12 }, { pack: sewingExpansion, games: 2, senses: 12 }, { pack: mathsExpansion, games: 2, senses: 12 }, { pack: tasteExpansion, games: 2, senses: 12 }, { pack: soundExpansion, games: 2, senses: 12 }, { pack: gesturesExpansion, games: 2, senses: 12 }, { pack: textureExpansion, games: 2, senses: 12 }, { pack: lightExpansion, games: 2, senses: 12 }, { pack: motionExpansion, games: 2, senses: 12 }, { pack: sizeExpansion, games: 2, senses: 12 }, { pack: matterExpansion, games: 2, senses: 12 }, { pack: birdsExpansion, games: 2, senses: 12 }, { pack: insectsExpansion, games: 2, senses: 12 }, { pack: treesExpansion, games: 2, senses: 12 }, { pack: mammalsExpansion, games: 2, senses: 12 }, { pack: marineExpansion, games: 2, senses: 12 }, { pack: reptilesExpansion, games: 2, senses: 12 }, { pack: farmExpansion, games: 2, senses: 12 }, { pack: orchardExpansion, games: 2, senses: 12 }, { pack: riversExpansion, games: 2, senses: 12 }, { pack: mountainsExpansion, games: 2, senses: 12 }, { pack: desertsExpansion, games: 2, senses: 12 }, { pack: polarExpansion, games: 2, senses: 12 }, { pack: energyExpansion, games: 2, senses: 12 }, { pack: fireExpansion, games: 2, senses: 12 }, { pack: grainsExpansion, games: 2, senses: 12 }, { pack: nutsExpansion, games: 2, senses: 12 }, { pack: dairyExpansion, games: 2, senses: 12 }])('makes the $games-game expansion playable without changing the twenty core lessons', ({ pack, games, senses }) => {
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
  for (const sense of [...expansion.senses, ...shoppingExpansion.senses, ...travelExpansion.senses, ...diningExpansion.senses, ...householdExpansion.senses, ...workStudyExpansion.senses, ...leisureExpansion.senses, ...healthExpansion.senses, ...moneyExpansion.senses, ...newsExpansion.senses, ...introductionsExpansion.senses, ...housingExpansion.senses, ...storyExpansion.senses, ...weatherExpansion.senses, ...digitalExpansion.senses, ...environmentExpansion.senses, ...cookingExpansion.senses, ...sportsExpansion.senses, ...postalExpansion.senses, ...cultureExpansion.senses, ...musicExpansion.senses, ...repairsExpansion.senses, ...gardenExpansion.senses, ...clothingExpansion.senses, ...transitExpansion.senses, ...readingExpansion.senses, ...museumExpansion.senses, ...spaceExpansion.senses, ...photographyExpansion.senses, ...hikingExpansion.senses, ...coastExpansion.senses, ...bakingExpansion.senses, ...communityExpansion.senses, ...researchExpansion.senses, ...sleepExpansion.senses, ...cyclingExpansion.senses, ...theatreExpansion.senses, ...geologyExpansion.senses, ...sewingExpansion.senses, ...mathsExpansion.senses, ...tasteExpansion.senses, ...soundExpansion.senses, ...gesturesExpansion.senses, ...textureExpansion.senses, ...lightExpansion.senses, ...motionExpansion.senses, ...sizeExpansion.senses, ...matterExpansion.senses, ...birdsExpansion.senses, ...insectsExpansion.senses, ...treesExpansion.senses, ...mammalsExpansion.senses, ...marineExpansion.senses, ...reptilesExpansion.senses, ...farmExpansion.senses, ...orchardExpansion.senses, ...riversExpansion.senses, ...mountainsExpansion.senses, ...desertsExpansion.senses, ...polarExpansion.senses, ...energyExpansion.senses, ...fireExpansion.senses, ...grainsExpansion.senses, ...nutsExpansion.senses, ...dairyExpansion.senses]) expect(all.some(w => w.bur.toLowerCase() === sense.text && w.ru === sense.ru)).toBe(true);
  expect(all.filter(word => word.bur === 'pass').map(word => word.ru)).toEqual(expect.arrayContaining(['передавать мяч', 'проездной билет', 'горный перевал']));
  expect(all.filter(word => word.bur === 'focus').map(word => word.ru)).toEqual(expect.arrayContaining(['фокус ввода', 'фокус; резкость изображения']));
  expect(all.filter(word => word.bur === 'seal').map(word => word.ru)).toEqual(expect.arrayContaining(['запечатывать', 'тюлень']));
  expect(all.filter(word => word.bur === 'crop').map(word => word.ru)).toEqual(expect.arrayContaining(['обрезать', 'сельскохозяйственная культура; урожай']));
  expect(all.filter(word => word.bur === 'harvest').map(word => word.ru)).toEqual(expect.arrayContaining(['собирать урожай', 'сбор урожая; урожай']));
  expect(all.filter(word => word.bur.toLowerCase() === 'bank').map(word => word.ru)).toEqual(expect.arrayContaining(['банк', 'берег реки']));
  expect(all.filter(word => word.bur.toLowerCase() === 'peak').map(word => word.ru)).toEqual(expect.arrayContaining(['пиковое значение', 'горная вершина']));
  expect(all.filter(word => word.bur.toLowerCase() === 'current').map(word => word.ru)).toEqual(expect.arrayContaining(['течение воды', 'электрический ток']));
  const energyPhrase = offlineGetWordDetail('expression-energy-pull-plug').word;
  expect(energyPhrase.exampleBur).toContain('costs doubled');
  expect(energyPhrase.isActiveInGame).toBe(false);
  const polarPhrase = offlineGetWordDetail('expression-polar-on-ice').word;
  expect(polarPhrase.exampleBur).toContain('exhibition');
  expect(polarPhrase.isActiveInGame).toBe(false);
  const desertsPhrase = offlineGetWordDetail('expression-deserts-high-dry').word;
  expect(desertsPhrase.exampleBur).toContain('venue');
  expect(desertsPhrase.isActiveInGame).toBe(false);
  const mountainsPhrase = offlineGetWordDetail('expression-mountains-comes-down').word;
  expect(mountainsPhrase.exampleBur).toContain('cost');
  expect(mountainsPhrase.isActiveInGame).toBe(false);
  const riversPhrase = offlineGetWordDetail('expression-rivers-test').word;
  expect(riversPhrase.exampleBur).toContain('workshop');
  expect(riversPhrase.isActiveInGame).toBe(false);
  const orchardPhrase = offlineGetWordDetail('expression-orchard-low-hanging').word;
  expect(orchardPhrase.exampleBur).toContain('typos');
  expect(orchardPhrase.isActiveInGame).toBe(false);
  const marinePhrase = offlineGetWordDetail('expression-marine-whale-time').word;
  expect(marinePhrase.exampleBur).toContain('aquarium');
  expect(marinePhrase.isActiveInGame).toBe(false);
  const mammalsPhrase = offlineGetWordDetail('expression-mammals-elephant-room').word;
  expect(mammalsPhrase.exampleBur).toContain('lack of funding');
  expect(mammalsPhrase.isActiveInGame).toBe(false);
  const treesPhrase = offlineGetWordDetail('expression-trees-wood-trees').word;
  expect(treesPhrase.exampleBur).toContain('font sizes');
  expect(treesPhrase.isActiveInGame).toBe(false);
  const matterPhrase = offlineGetWordDetail('expression-matter-boil-down').word;
  expect(matterPhrase.exampleBur).toContain('cost and time');
  expect(matterPhrase.isActiveInGame).toBe(false);
  const lightPhrase = offlineGetWordDetail('expression-light-come-light').word;
  expect(lightPhrase.exampleBur).toContain('New details');
  expect(lightPhrase.isActiveInGame).toBe(false);
  const soundPhrase = offlineGetWordDetail('expression-sound-deaf-ears').word;
  expect(soundPhrase.exampleBur).toContain('quieter room');
  expect(soundPhrase.isActiveInGame).toBe(false);
  const tastePhrase = offlineGetWordDetail('expression-taste-bad-taste').word;
  expect(tastePhrase.exampleBur).toContain('rude reply');
  expect(tastePhrase.isActiveInGame).toBe(false);
  const mathsPhrase = offlineGetWordDetail('expression-maths-square-one').word;
  expect(mathsPhrase.exampleBur).toContain('design');
  expect(mathsPhrase.isActiveInGame).toBe(false);
  const sewingPhrase = offlineGetWordDetail('expression-sewing-take-in').word;
  expect(sewingPhrase.exampleBur).toContain('jacket');
  expect(sewingPhrase.isActiveInGame).toBe(false);
  const geologyPhrase = offlineGetWordDetail('expression-geology-set-stone').word;
  expect(geologyPhrase.exampleBur).toContain('exhibition date');
  expect(geologyPhrase.isActiveInGame).toBe(false);
  const coastPhrase = offlineGetWordDetail('expression-coast-same-boat').word;
  expect(coastPhrase.exampleBur).toContain('last bus');
  expect(coastPhrase.isActiveInGame).toBe(false);
  const hikingPhrase = offlineGetWordDetail('expression-hiking-woods').word;
  expect(hikingPhrase.exampleBur).toContain('funding');
  expect(hikingPhrase.isActiveInGame).toBe(false);
  const photoPhrase = offlineGetWordDetail('expression-photo-get-picture').word;
  expect(photoPhrase.exampleBur).toContain('tripod');
  expect(photoPhrase.isActiveInGame).toBe(false);
  const transitPhrase = offlineGetWordDetail('expression-transit-crossroads').word;
  expect(transitPhrase.exampleBur).toContain('retrain');
  expect(transitPhrase.isActiveInGame).toBe(false);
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
  expect(englishExpressions).toHaveLength(546);
  expect(new Set(englishExpressions.map(x => x.id)).size).toBe(546);
  expect(new Set(expressionTopics.map(topic => topic.id)).size).toBe(expressionTopics.length);
  expect(new Set(englishExpressions.map(item => item.text.toLowerCase())).size).toBe(englishExpressions.length);
  const practices = englishBook.chapters.flatMap(chapter => chapter.practice ?? []);
  expect(new Set(practices.map(set => set.id)).size).toBe(practices.length);
  for (const topic of expressionTopics) {
    const chapter = englishBook.chapters.find(ch => ch.id === topic.chapter)!;
    const practice = chapter.practice!.find(set => set.questions.some(q => q.id === topic.items[0].id + '-practice'))!;
    const total = topic.items.length + (topic.situations?.length ?? 0);
    expect(practice.questions).toHaveLength(total);
    for (const item of topic.items) {
      expect(searchText(chapter)).toContain(item.text.toLowerCase());
      const q = practice.questions.find(q => q.id === item.id + '-practice')!;
      for (const answer of item.answers) expect(isCorrect(q, answer.toUpperCase() + '!'), item.id).toBe(true);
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

it('keeps old and new topic results independent in the same chapter, with separate reading anchors', () => {
  const owner = 'weather-reader';
  const chapter = englishBook.chapters.find(ch => ch.id === 'en-11')!;
  const legacy = chapter.practice!.find(set => set.id === 'en-11-expressions')!;
  const weather = chapter.practice!.find(set => set.id === 'en-11-weather-forecast-expressions')!;
  expect(legacy.questions).toHaveLength(10);
  expect(weather.questions).toHaveLength(10);
  expect(legacy.title).not.toBe(weather.title);
  expect(legacy.questions.some(q => weather.questions.some(other => other.id === q.id))).toBe(false);
  const oldSection = 'en-11-travel-departure';
  saveBookProgress(book => ({ ...book, chapters: { 'en-11': {
    bookmark: true, best: .8, latest: .6, wrong: ['en-11-q2'], section: oldSection,
    practice: { [legacy.id]: { best: .9, latest: .7, wrong: [legacy.questions[0].id] } },
  } } }), owner);
  const before = readBookProgress(owner).chapters['en-11'];
  expect(before.section).toBe(oldSection);
  recordPracticeResult(chapter.id, weather.id, 9, 10, [weather.questions[0].id, legacy.questions[0].id], owner);
  const after = readBookProgress(owner).chapters['en-11'];
  expect(after.practice?.[legacy.id]).toEqual(before.practice?.[legacy.id]);
  expect(after.practice?.[weather.id]).toEqual({ best: .9, latest: .9, wrong: [weather.questions[0].id] });
  expect(after).toMatchObject({ bookmark: true, best: .8, latest: .6, wrong: ['en-11-q2'], section: oldSection });
  expect(after.read).not.toBe(true);
  const newSection = 'en-11-weather-forecast-roleplay';
  saveBookProgress(book => ({ ...book, chapters: { ...book.chapters, 'en-11': { ...book.chapters['en-11'], section: newSection } } }), owner);
  expect(readBookProgress(owner).chapters['en-11'].section).toBe(newSection);
  expect(readBookProgress(owner).chapters['en-11'].practice).toEqual(after.practice);
  expect(readBookProgress('different-weather-reader').chapters['en-11']).toBeUndefined();
});
