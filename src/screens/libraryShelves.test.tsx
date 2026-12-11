import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { useGameStore } from '../store/gameStore';
import { setRuntimeCourse } from '../courses/activeCourse';
import { fillwordChapters } from '../courses/englishFillwords';
import { englishBook } from '../data/books/en-ru';
import { api } from '../services/api';
import { offlineGetCampaignOverview } from '../services/offlineCampaign';
import { readProgress, writeProgress } from '../services/courseStorage';
import { readBookProgress, saveBookProgress } from '../learning/book/bookProgress';
import EnglishBookScreen from '../learning/book/EnglishBookScreen';
import { ThemeProvider } from '../theme/ThemeContext';
import EnglishFillwords from './EnglishFillwords';

function Flow({ book = false }: { book?: boolean }) {
  const store = useGameStore();
  if (store.state.currentScreen === 'menu') return <button onClick={() => store.navigate(book ? 'textbook' : 'levels')}>Открыть</button>;
  if (store.state.currentScreen === 'game') return <><h1>{store.state.selectedCategory}</h1><button onClick={store.goBack}>Вернуться из игры</button></>;
  return book ? <EnglishBookScreen store={store} /> : <EnglishFillwords store={store} />;
}
const open = (book = false) => {
  render(<ThemeProvider themeId="light"><Flow book={book} /></ThemeProvider>);
  fireEvent.click(screen.getByRole('button', { name: 'Открыть' }));
  if (!book) openFilters();
};
const openFilters = () => {
  const toggle = screen.getByRole('button', { name: 'Фильтры и вид' });
  if (toggle.getAttribute('aria-expanded') === 'false') fireEvent.click(toggle);
};
const search = (value: string) => fireEvent.change(screen.getByRole('searchbox'), { target: { value } });
const pick = (label: string, value: string) => fireEvent.click(within(screen.getByRole('group', { name: label })).getByRole('button', { name: value }));
const clickText = (text: string) => fireEvent.click(screen.getByRole('button', { name: name => name.startsWith(text + ' · ') }));
const back = () => fireEvent.click(screen.getByRole('button', { name: 'Назад' }));
const returnToTopics = () => fireEvent.click(screen.getByRole('button', { name: 'К оглавлению' }));
beforeEach(() => {
  localStorage.clear(); setRuntimeCourse('en-ru');
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
  vi.spyOn(api, 'getCampaignOverview').mockImplementation(async () => offlineGetCampaignOverview());
  vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')));
});
afterEach(() => { cleanup(); vi.restoreAllMocks(); vi.unstubAllGlobals(); });

it('saves a game inside a module, finds it at the root after remount, and removes it without changing stars', async () => {
  const chapter = fillwordChapters[0];
  const module = chapter.modules[0];
  const puzzle = module.puzzles[0];
  writeProgress('offline_campaign_levels', JSON.stringify({ [puzzle.id]: { stars: 2, attempts: 1 } }));
  const before = readProgress('offline_campaign_levels');
  open(); clickText(chapter.title); clickText(module.title);
  fireEvent.click(screen.getByRole('button', { name: 'Отложить филлворд: ' + puzzle.title }));
  expect(screen.getByRole('heading', { name: module.title })).toBeInTheDocument();
  expect(readProgress('offline_campaign_levels')).toBe(before);
  back(); back(); cleanup(); open();
  pick('Подборка филлвордов', 'На потом');
  const results = screen.getByRole('region', { name: 'Результаты поиска филлвордов' });
  expect(results.querySelectorAll('.fillword-choice')).toHaveLength(1);
  expect(within(results).getByRole('button', { name: name => name.startsWith(puzzle.title + ' · ') })).toBeInTheDocument();
  const progress = screen.getByRole('combobox', { name: 'Прогресс филлвордов' });
  await waitFor(() => expect(progress).toBeEnabled());
  fireEvent.change(progress, { target: { value: 'starred' } });
  search(puzzle.words[0].text);
  expect(within(results).getByRole('button', { name: name => name.startsWith(puzzle.title + ' · ') })).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Убрать из отложенных: ' + puzzle.title }));
  expect(within(results).queryByRole('button', { name: name => name.startsWith(puzzle.title + ' · ') })).toBeNull();
  await waitFor(() => expect(screen.getByRole('searchbox')).toHaveFocus());
  expect(readProgress('offline_campaign_levels')).toBe(before);
});

it('lists recent games newest first, retains selection after a game and works without campaign progress', async () => {
  vi.mocked(api.getCampaignOverview).mockRejectedValue(new Error('offline'));
  const puzzles = fillwordChapters.flatMap(ch => ch.modules.flatMap(mod => mod.puzzles));
  const first = puzzles.find(p => p.id === 'bus-stop')!;
  const second = puzzles.find(p => p.id === 'pencil-case')!;
  open();
  await screen.findByText(/Не удалось загрузить звёзды/);
  openFilters();
  fireEvent.change(screen.getByRole('combobox', { name: 'Порядок материалов' }), { target: { value: 'title' } });
  for (const puzzle of [first, second]) {
    search(puzzle.title); clickText(puzzle.title);
    expect(screen.getByRole('heading', { name: puzzle.id })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Вернуться из игры' }));
  }
  search(''); pick('Подборка филлвордов', 'Недавние');
  const ids = () => [...document.querySelectorAll('.fillword-choice')].map(card => card.id);
  expect(ids()).toEqual(['fillword-card-' + second.id, 'fillword-card-' + first.id]);
  clickText(first.title);
  fireEvent.click(screen.getByRole('button', { name: 'Вернуться из игры' }));
  expect(ids()).toEqual(['fillword-card-' + first.id, 'fillword-card-' + second.id]);
  await waitFor(() => expect(document.getElementById('fillword-card-' + first.id)).toHaveFocus());
  expect(within(screen.getByRole('group', { name: 'Подборка филлвордов' })).getByRole('button', { name: 'Недавние' })).toHaveAttribute('aria-pressed', 'true');
  expect(readProgress('offline_campaign_levels')).toBeNull();
});

it('keeps topic shelves separate from chapter bookmarks and results, restoring the exact saved topic', async () => {
  saveBookProgress(p => ({ ...p, chapters: { 'en-01': { read: true, bookmark: true, best: .8 } } }));
  const before = readBookProgress();
  const chapter = englishBook.chapters.find(ch => ch.id === 'en-11')!;
  const section = chapter.sections.find(item => item.id === 'en-11-weather-forecast')!;
  open(true); fireEvent.click(screen.getByRole('button', { name: 'Темы' })); search(section.title);
  fireEvent.click(screen.getByRole('button', { name: 'Отложить тему: ' + section.title }));
  expect(readBookProgress()).toEqual(before);
  search(''); pick('Подборка тем', 'На потом'); cleanup(); open(true);
  const selected = screen.getByRole('button', { name: 'Открыть тему: ' + section.title });
  expect(document.querySelectorAll('.book-topic-card')).toHaveLength(1);
  fireEvent.click(selected);
  await waitFor(() => expect(document.getElementById(section.id)).toHaveFocus());
  expect(readBookProgress().chapters[chapter.id]?.read).not.toBe(true);
  expect(readBookProgress().chapters[chapter.id]?.best).toBeUndefined();
  expect(readBookProgress().chapters['en-01']).toEqual(before.chapters['en-01']);
  returnToTopics();
  await waitFor(() => expect(screen.getByRole('button', { name: 'Открыть тему: ' + section.title })).toHaveFocus());
  pick('Подборка тем', 'Недавние');
  expect(screen.getByRole('button', { name: 'Открыть тему: ' + section.title })).toBeInTheDocument();
  pick('Подборка тем', 'На потом');
  fireEvent.click(screen.getByRole('button', { name: 'Убрать из отложенных: ' + section.title }));
  expect(screen.queryByRole('button', { name: 'Открыть тему: ' + section.title })).toBeNull();
  await waitFor(() => expect(screen.getByRole('searchbox')).toHaveFocus());
  fireEvent.click(screen.getByRole('button', { name: 'Показать все темы' }));
  expect(document.querySelectorAll('.book-topic-card')).toHaveLength(12);
});

it('sorts recent topics and composes saved topics with the selected level and query', async () => {
  const first = englishBook.chapters[0].sections[0];
  const otherChapter = englishBook.chapters.find(ch => ch.level === 'B2')!;
  const second = otherChapter.sections[0];
  open(true); fireEvent.click(screen.getByRole('button', { name: 'Темы' }));
  for (const section of [first, second]) {
    search(section.title);
    fireEvent.click(screen.getByRole('button', { name: 'Отложить тему: ' + section.title }));
    fireEvent.click(screen.getByRole('button', { name: 'Открыть тему: ' + section.title }));
    returnToTopics();
  }
  openFilters();
  fireEvent.change(screen.getByRole('combobox', { name: 'Порядок материалов' }), { target: { value: 'title' } });
  search(''); pick('Подборка тем', 'Недавние');
  expect([...document.querySelectorAll('.book-topic-card')].map(card => card.id)).toEqual(['book-topic-' + second.id, 'book-topic-' + first.id]);
  pick('Подборка тем', 'На потом');
  fireEvent.click(within(screen.getByRole('region', { name: 'Уровень английского' })).getByRole('button', { name: /^B2/ }));
  expect(document.querySelectorAll('.book-topic-card')).toHaveLength(1);
  search('not-a-real-topic');
  expect(document.querySelectorAll('.book-topic-card')).toHaveLength(0);
  search(second.title);
  expect(screen.getByRole('button', { name: 'Открыть тему: ' + second.title })).toBeInTheDocument();
});
