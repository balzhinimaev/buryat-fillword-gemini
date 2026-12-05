import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { useGameStore } from '../store/gameStore';
import { chooseCourse, completedLessons } from '../courses/progress';
import { englishCourse } from '../courses/english';
import { fillwordChapters, fillwordModules, fillwordPuzzles } from '../courses/englishFillwords';
import { englishBook } from '../data/books/en-ru';
import { readClassicDraft } from '../courses/classicDraft';
import { offlineGetCampaignLevel, offlineGetCampaignOverview, offlineStartCampaignLevel, offlineSubmitCampaignLevel } from '../services/offlineCampaign';
import EnglishFillwords from './EnglishFillwords';
import GameScreen from './GameScreen';
import { BookChapter } from '../learning/book/BookChapter';
import { ThemeProvider } from '../theme/ThemeContext';

vi.mock('../store/authStore', () => ({ useAuth: () => ({ state: { user: null }, refreshUser: vi.fn() }) }));

beforeEach(() => {
  localStorage.clear();
  chooseCourse('en-ru');
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
});
afterEach(() => { cleanup(); vi.restoreAllMocks(); });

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
  expect(screen.getByRole('button', {name:/Купить билет на поезд/})).toBeInTheDocument();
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
  for (const chapter of fillwordChapters) {
    expect(chapter.modules.length).toBeGreaterThan(1);
    for (const module of chapter.modules) expect(module.puzzles.length).toBeGreaterThan(1);
  }
  for (const ch of englishBook.chapters)
    expect(fillwordModules.some(module => module.bookChapters.includes(Number(ch.id.slice(3))))).toBe(true);
  for (const lesson of englishCourse.lessons) expect(fillwordPuzzles.find(p => p.id === lesson.id)?.words).toEqual(lesson.words);
  for (const puzzle of fillwordPuzzles) {
    const level = offlineGetCampaignLevel(puzzle.id);
    expect(level.name).toBe(puzzle.title);
    expect(level.wordPlacements).toHaveLength(puzzle.words.length);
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
