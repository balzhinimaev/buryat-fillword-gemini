import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { useGameStore } from '../store/gameStore';
import { chooseCourse, completedLessons } from '../courses/progress';
import { englishCourse } from '../courses/english';
import { fillwordChapters, fillwordModules, fillwordPuzzles } from '../courses/englishFillwords';
import { englishBook } from '../data/books/en-ru';
import { writeDraft } from '../courses/draft';
import { generateFillwordBoard } from '../courses/fillwordBoard';
import { writeProgress } from '../services/courseStorage';
import { readClassicDraft, saveClassicDraft } from '../courses/classicDraft';
import { offlineGetCampaignLevel, offlineGetCampaignOverview, offlineStartCampaignLevel, offlineSubmitCampaignLevel } from '../services/offlineCampaign';
import EnglishFillwords from './EnglishFillwords';
import GameScreen from './GameScreen';
import { BookChapter } from '../learning/book/BookChapter';
import { ThemeProvider } from '../theme/ThemeContext';

vi.mock('../store/authStore', () => {
  const auth = { state: { user: null }, refreshUser: vi.fn() };
  return { useAuth: () => auth };
});

beforeEach(() => {
  localStorage.clear();
  chooseCourse('en-ru');
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
});
const originalHitTest = document.elementFromPoint;
afterEach(() => { cleanup(); vi.restoreAllMocks(); Object.defineProperty(document, 'elementFromPoint', { configurable: true, value: originalHitTest }); });

function Flow() {
  const store = useGameStore();
  if (store.state.currentScreen === 'game') return <button onClick={store.goBack}>Игра {store.state.selectedCategory}</button>;
  if (store.state.currentScreen === 'menu') return <button onClick={() => store.navigate('levels')}>Каталог</button>;
  return <EnglishFillwords store={store} />;
}

it('opens a chapter, a module and a specific puzzle, then retraces the same path', async () => {
  render(<Flow />);
  const click = (name: string | RegExp) => fireEvent.click(screen.getByRole('button', { name }));
  click('Каталог');
  const city = within(screen.getByRole('region', {name:'A2'})).getByRole('button', {name:/^Город /});
  fireEvent.click(city);
  expect(screen.getByRole('heading', {name:'Город'})).toBeInTheDocument();
  click(/^Транспорт /);
  expect(screen.getByRole('heading', {name:'Транспорт'})).toBeInTheDocument();
  expect(screen.getByRole('button', {name:/^Купить билет на поезд/})).toBeInTheDocument();
  click(/^На автобусной остановке/);
  click('Игра bus-stop');
  expect(screen.getByRole('heading', {name:'Транспорт'})).toBeInTheDocument();
  await screen.findAllByText('звёзд');
  click('Назад');
  expect(screen.getByRole('heading', {name:'Город'})).toBeInTheDocument();
  click('Назад');
  expect(screen.getByRole('heading', {name:'Филлворды по главам'})).toBeInTheDocument();
});

it('keeps every vocabulary puzzle and makes every new subtopic playable with a resumable board', () => {
  const ids = new Set(fillwordPuzzles.map(p => p.id));
  expect(ids.size).toBe(fillwordPuzzles.length);
  expect(new Set(fillwordModules.map(m => m.id)).size).toBe(fillwordModules.length);
  for (const level of ['A1', 'A2', 'B1', 'B2'])
    expect(fillwordChapters.filter(chapter => chapter.level === level).length).toBeGreaterThanOrEqual(5);
  for (const chapter of fillwordChapters) {
    // Narrow expansion chapters can legitimately contain a single module.
    expect(chapter.modules.length).toBeGreaterThan(0);
    for (const module of chapter.modules) expect(module.puzzles.length).toBeGreaterThan(1);
  }
  for (const ch of englishBook.chapters)
    expect(fillwordModules.some(module => module.bookChapters.includes(Number(ch.id.slice(3))))).toBe(true);
  for (const lesson of englishCourse.lessons) expect(fillwordPuzzles.find(p => p.id === lesson.id)?.words).toEqual(lesson.words);
  for (const puzzle of fillwordPuzzles) {
    const level = offlineGetCampaignLevel(puzzle.id);
    expect(level.name).toBe(puzzle.title);
    const count = puzzle.words.reduce((sum, word) => sum + word.text.length, 0);
    expect(level.grid?.flat().filter(Boolean)).toHaveLength(count);
    expect(level.wordPlacements).toHaveLength(puzzle.words.length);
    const cells = new Set(level.wordPlacements!.flatMap(word => word.path.map(({ r, c }) => r + ',' + c)));
    expect(cells.size).toBe(count);
    for (const word of level.wordPlacements!) {
      expect(word.path.map(({ r, c }) => level.grid![r][c]).join('')).toBe(word.bur);
    }
    expect(readClassicDraft(puzzle.id)?.board.grid).toEqual(level.grid);
  }
  for (const slug of ['bus-stop','transport']) {
    const level = offlineGetCampaignLevel(slug);
    const session = offlineStartCampaignLevel(slug);
    const result = offlineSubmitCampaignLevel(slug, { sessionId: session.sessionId, timeSeconds: 30, foundWords: level.words.map(w => w.bur) });
    expect(result.earnedStars).toBe(3);
    expect(readClassicDraft(slug)).toBeNull();
  }
  const transit = offlineGetCampaignOverview().modules!.find(m => m.id === 'transit')!;
  expect(transit.earnedStars).toBe(6);
  expect(completedLessons(undefined, englishCourse)).toEqual(['transport']);
});

it('plays the named subtopic from a reading chapter, then returns through its module to the reader', async () => {
  function BookFlow() {
    const store = useGameStore();
    if (store.state.currentScreen === 'bookChapter')
      return <BookChapter chapter={englishBook.chapters[9]} store={store} />;
    if (store.state.currentScreen === 'fillwordTopics') return <EnglishFillwords store={store} />;
    if (store.state.currentScreen === 'game') return <GameScreen store={store} />;
    return <button onClick={() => {
      store.updateSettings({ timerEnabled: false, hasSeenTimerOnboarding: true }, { localOnly: true });
      store.navigateToBookChapter('en-10');
    }}>Открыть книгу</button>;
  }
  render(<ThemeProvider themeId="light"><BookFlow /></ThemeProvider>);
  fireEvent.click(screen.getByRole('button', {name:'Открыть книгу'}));
  const modules = screen.getByRole('region', {name:'Модули с филлвордами'});
  fireEvent.click(within(modules).getByRole('button', {name:'Транспорт'}));
  fireEvent.click(screen.getByRole('button', {name:/^На автобусной остановке/}));
  await waitFor(() => expect(document.querySelectorAll('[data-r]').length).toBeGreaterThan(0));
  expect(readClassicDraft('bus-stop')?.board.placedWords).toHaveLength(6);
  fireEvent.click(screen.getByLabelText('Назад'));
  expect(screen.getByRole('heading', {name:'Транспорт'})).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', {name:'Назад'}));
  expect(screen.getByRole('heading', {name:englishBook.chapters[9].title})).toBeInTheDocument();
});

it.each([
  { module: 'Школьные принадлежности', title: 'Собрать пенал', slug: 'pencil-case', letters: 32, label: '32 буквы' },
  { module: 'На уроке', title: 'Прочитать школьное расписание', slug: 'school-subjects', letters: 36, label: '36 букв' },
])('renders only the $letters playable cells when opening «$title» from the catalogue', async puzzle => {
  function CampaignFlow() {
    const store = useGameStore();
    if (store.state.currentScreen === 'game') return <GameScreen store={store} />;
    if (store.state.currentScreen === 'menu') return <button onClick={() => {
      store.updateSettings({ timerEnabled: false, hasSeenTimerOnboarding: true }, { localOnly: true });
      store.navigate('levels');
    }}>Кампания</button>;
    return <EnglishFillwords store={store} />;
  }
  render(<ThemeProvider themeId="light"><CampaignFlow /></ThemeProvider>);
  const click = (name: string | RegExp) => fireEvent.click(screen.getByRole('button', { name }));
  click('Кампания');
  click(/^Школьный день /);
  click(new RegExp('^' + puzzle.module + ' '));
  const card = screen.getByRole('button', { name: new RegExp('^' + puzzle.title) });
  expect(card).toHaveTextContent(puzzle.label);
  fireEvent.click(card);
  await waitFor(() => expect(document.querySelectorAll('[data-r][data-c]')).toHaveLength(puzzle.letters));
  const board = readClassicDraft(puzzle.slug)!.board;
  const edge = [...document.querySelectorAll<HTMLElement>('[data-r="5"]')];
  expect(edge.map(el => Number(el.dataset.c))).toEqual(puzzle.letters === 36 ? [0, 1, 2, 3, 4, 5] : [2, 3]);
  for (const word of board.placedWords) {
    for (const { r, c } of word.path) {
      const tile = document.querySelector<HTMLElement>('[data-r="' + r + '"][data-c="' + c + '"]')!;
      vi.spyOn(tile, 'getBoundingClientRect').mockReturnValue(new DOMRect(c * 40, r * 40, 40, 40));
      expect(tile.textContent).toBe(board.grid[r][c]);
      expect(tile.style.gridColumn).toBe(String(c + 1));
      expect(tile.style.gridRow).toBe(String(r + 1));
    }
  }
  const target = board.placedWords.find(item => item.path.some(cell => cell.r === 5))!;
  const [first, ...rest] = target.path;
  const start = document.querySelector<HTMLElement>('[data-r="' + first.r + '"][data-c="' + first.c + '"]')!;
  const grid = screen.getByRole('group', { name: 'Игровое поле' });
  // Pointer capture delivers movement to the board; jsdom needs an explicit hit-test stub.
  const hit = vi.fn((x: number, y: number) => document.querySelector<HTMLElement>(`[data-r="${Math.floor(y / 40)}"][data-c="${Math.floor(x / 40)}"]`));
  Object.defineProperty(document, 'elementFromPoint', { configurable: true, value: hit });
  fireEvent(start, new MouseEvent('pointerdown', { bubbles: true, button: 0, clientX: first.c * 40 + 20, clientY: first.r * 40 + 20 }));
  for (const { r, c } of rest) {
    fireEvent(grid, new MouseEvent('pointermove', { bubbles: true, clientX: c * 40 + 20, clientY: r * 40 + 20 }));
  }
  const last = target.path.at(-1)!;
  fireEvent(grid, new MouseEvent('pointerup', { bubbles: true, clientX: last.c * 40 + 20, clientY: last.r * 40 + 20 }));
  await waitFor(() => expect(readClassicDraft(puzzle.slug)?.found).toContain(target.word.bur));
});

it('resumes an already started board from the earlier generator with its found words', () => {
  offlineGetCampaignLevel('greetings');
  const board = readClassicDraft('greetings')!.board;
  expect(board.grid.flat()).toContain('');
  const previousBoard = { ...board, grid: board.grid.map(row => row.map(letter => letter || 'X')) };
  const found = [board.placedWords[0].word.bur];
  saveClassicDraft('greetings', previousBoard, found, 24);
  expect(offlineGetCampaignLevel('greetings').grid).toEqual(previousBoard.grid);
  expect(readClassicDraft('greetings')).toMatchObject({ board: previousBoard, found, time: 24 });
});

it.each(['classic', 'seed'])('carries only retained spellings into an updated %s board', format => {
  const lesson = englishCourse.lessons.find(item => item.id === 'city')!;
  const oldWords = [['city', 'город'], ['street', 'улица'], ['school', 'школа'], ['bridge', 'мост'], ['train', 'поезд'], ['park', 'парк']]
    .map(([text, ru], i) => ({ id: 'city-' + (i + 1), text, ru }));
  if (format === 'classic') {
    const board = generateFillwordBoard(oldWords.map(w => ({ bur: w.text.toUpperCase(), ru: w.ru })), Array.from);
    writeProgress('classic-campaign-draft:city', JSON.stringify({
      content: JSON.stringify(oldWords), board, found: ['PARK', 'TRAIN'], time: 23,
    }));
  } else {
    writeDraft({ ...lesson, words: oldWords }, 42, ['city-6', 'city-5'], 'guest', englishCourse);
  }
  writeProgress('offline_campaign_levels', JSON.stringify({ city: { stars: 2, attempts: 1 } }));
  const level = offlineGetCampaignLevel('city');
  expect(level.words.map(w => w.bur)).toContain('STATION');
  expect(level.words.map(w => w.bur)).not.toContain('TRAIN');
  expect(level.currentStars).toBe(2);
  expect(readClassicDraft('city')).toMatchObject({ found: ['PARK'], time: format === 'classic' ? 23 : 0 });
  expect(offlineGetCampaignLevel('city').grid).toEqual(level.grid);
  const session = offlineStartCampaignLevel('city');
  expect(offlineSubmitCampaignLevel('city', {
    sessionId: session.sessionId, timeSeconds: 30, foundWords: level.words.map(w => w.bur),
  }).earnedStars).toBe(3);
  expect(readClassicDraft('city')).toBeNull();
});

it('shows existing headline stars under publication and a separate on-site reporting puzzle', () => {
  writeProgress('offline_campaign_levels', JSON.stringify({ 'write-headline': { stars: 3, attempts: 1 } }));
  const groups = offlineGetCampaignOverview().modules!;
  const reporting = groups.find(module => module.id === 'reporting')!;
  const editing = groups.find(module => module.id === 'editing')!;
  expect(reporting.levels.map(l => l.slug)).toEqual(['interview-witness', 'report-from-scene']);
  expect(editing.levels.find(l => l.slug === 'write-headline')?.earnedStars).toBe(3);
  expect(reporting.earnedStars).toBe(0);
  expect(editing.earnedStars).toBe(3);
});
