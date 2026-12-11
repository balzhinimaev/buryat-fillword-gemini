import { useEffect } from 'react';
import { act, cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { useGameStore } from '../store/gameStore';
import { setRuntimeCourse } from '../courses/activeCourse';
import { fillwordChapters } from '../courses/englishFillwords';
import { englishBook } from '../data/books/en-ru';
import { api } from '../services/api';
import { offlineGetCampaignOverview } from '../services/offlineCampaign';
import { readProgress, writeProgress } from '../services/courseStorage';
import { notifyOwnerChange } from '../services/progressStorage';
import { readBookProgress, saveBookProgress } from '../learning/book/bookProgress';
import EnglishBookScreen from '../learning/book/EnglishBookScreen';
import { ThemeProvider } from '../theme/ThemeContext';
import EnglishFillwords from './EnglishFillwords';

const entries = fillwordChapters.flatMap(chapter => chapter.modules.flatMap(module => module.puzzles.map(puzzle => ({ chapter, module, puzzle }))));
const budget = entries.find(entry => entry.puzzle.words.some(word => word.text.toLowerCase() === 'budget'))!;
function Flow({ book = false }: { book?: boolean }) {
  const store = useGameStore();
  useEffect(() => { window.scrollTo(0, 0); }, [store.state.currentScreen]);
  if (store.state.currentScreen === 'menu') return <button onClick={() => store.navigate(book ? 'textbook' : 'levels')}>Открыть</button>;
  if (store.state.currentScreen === 'game') return <><h1>{store.state.selectedCategory}</h1><button onClick={store.goBack}>Вернуться из игры</button></>;
  if (book) return <EnglishBookScreen store={store} />;
  return <EnglishFillwords store={store} />;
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
const resultCard = (title: string) => within(screen.getByRole('region', { name: 'Результаты поиска филлвордов' })).getByRole('button', { name: name => name.startsWith(title + ' · ') });
beforeEach(() => {
  localStorage.clear(); setRuntimeCourse('en-ru');
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
  vi.spyOn(api, 'getCampaignOverview').mockImplementation(async () => offlineGetCampaignOverview());
  vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')));
});
afterEach(() => { cleanup(); vi.restoreAllMocks(); vi.unstubAllGlobals(); });

it('previews each level, reveals its remaining chapters and supports a single-level view', async () => {
  open();
  const group = screen.getByRole('region', { name: 'A1' });
  const a1 = fillwordChapters.filter(chapter => chapter.level === 'A1');
  expect(group.querySelectorAll('.fillword-choice')).toHaveLength(6);
  fireEvent.click(within(group).getByRole('button', { name: /^Все главы A1/ }));
  expect(group.querySelectorAll('.fillword-choice')).toHaveLength(a1.length);
  await waitFor(() => expect(document.getElementById('fillword-card-' + a1[6].id)).toHaveFocus());
  fireEvent.click(within(screen.getByRole('group', { name: 'Уровень английского' })).getByRole('button', { name: 'B2' }));
  expect(screen.queryByRole('region', { name: 'A1' })).toBeNull();
  expect(screen.getByRole('region', { name: 'B2' }).querySelectorAll('.fillword-choice')).toHaveLength(fillwordChapters.filter(ch => ch.level === 'B2').length);
});

it('finds games by English words and Russian translations, including е/ё, and clears an empty search', async () => {
  open();
  await waitFor(() => expect(screen.getByRole('combobox', { name: 'Прогресс филлвордов' })).toBeEnabled());
  search('  BUDGET  ');
  expect(resultCard(budget.puzzle.title)).toBeInTheDocument();
  const target = entries.find(entry => entry.puzzle.words.some(word => word.ru.includes('ё')))!;
  const translation = target.puzzle.words.find(word => word.ru.includes('ё'))!.ru;
  search(translation.toUpperCase().replace(/Ё/g, 'Е'));
  expect(resultCard(target.puzzle.title)).toBeInTheDocument();
  search('no-such-word-965');
  expect(screen.getByRole('heading', { name: 'Подходящих филлвордов нет' })).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Показать все задания' }));
  expect(screen.getByRole('searchbox')).toHaveFocus();
  expect(screen.getByRole('searchbox')).toHaveValue('');
  expect(screen.getByRole('region', { name: 'A1' })).toBeInTheDocument();
});

it('combines word, level and stars and restores the same result after a game without changing earned progress', async () => {
  writeProgress('offline_campaign_levels', JSON.stringify({ [budget.puzzle.id]: { stars: 2, attempts: 1 } }));
  const before = readProgress('offline_campaign_levels');
  open(); search('budget');
  fireEvent.click(within(screen.getByRole('group', { name: 'Уровень английского' })).getByRole('button', { name: budget.chapter.level }));
  const progress = screen.getByRole('combobox', { name: 'Прогресс филлвордов' });
  await waitFor(() => expect(progress).toBeEnabled());
  fireEvent.change(progress, { target: { value: 'starred' } });
  expect(screen.getByRole('heading', { name: 'Найдено: 1 филлворд' })).toBeInTheDocument();
  fireEvent.click(resultCard(budget.puzzle.title));
  expect(screen.getByRole('heading', { name: budget.puzzle.id })).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Вернуться из игры' }));
  await waitFor(() => expect(resultCard(budget.puzzle.title)).toHaveFocus());
  expect(screen.getByRole('searchbox')).toHaveValue('budget');
  expect(screen.getByRole('combobox', { name: 'Прогресс филлвордов' })).toHaveValue('starred');
  expect(readProgress('offline_campaign_levels')).toBe(before);
  fireEvent.change(screen.getByRole('combobox', { name: 'Прогресс филлвордов' }), { target: { value: 'unplayed' } });
  expect(screen.queryByText(budget.puzzle.title)).toBeNull();
});

it('does not lose access to games when progress is unavailable', async () => {
  vi.mocked(api.getCampaignOverview).mockRejectedValue(new Error('offline'));
  open(); search('budget');
  expect(await screen.findByText(/Не удалось загрузить звёзды/)).toBeInTheDocument();
  expect(screen.getByRole('combobox', { name: 'Прогресс филлвордов' })).toBeDisabled();
  fireEvent.click(resultCard(budget.puzzle.title));
  expect(screen.getByRole('heading', { name: budget.puzzle.id })).toBeInTheDocument();
});

it('keeps chapter searches separate from the parent catalogue', async () => {
  open();
  fireEvent.click(within(screen.getByRole('group', { name: 'Уровень английского' })).getByRole('button', { name: budget.chapter.level }));
  fireEvent.click(screen.getByText(budget.chapter.title).closest('button')!);
  expect(screen.getByRole('heading', { name: budget.chapter.title })).toBeInTheDocument();
  search('no-such-word-965');
  await act(async () => { fireEvent.click(screen.getByRole('button', { name: 'Назад' })); });
  expect(screen.getByRole('searchbox')).toHaveValue('');
  expect(within(screen.getByRole('group', { name: 'Уровень английского' })).getByRole('button', { name: budget.chapter.level })).toHaveAttribute('aria-pressed', 'true');
  expect(screen.getByText(budget.chapter.title).closest('button')).toHaveFocus();
});

it('keeps preferences and stars separate on an account change', async () => {
  writeProgress('offline_campaign_levels', JSON.stringify({ [budget.puzzle.id]: { stars: 3, attempts: 1 } }));
  open(); search('budget');
  await waitFor(() => expect(resultCard(budget.puzzle.title)).toHaveTextContent('3 / 3'));
  const token = `header.${btoa(JSON.stringify({ sub: 'other-library-owner' }))}.signature`;
  act(() => { localStorage.setItem('auth_tokens', JSON.stringify({ access_token: token })); notifyOwnerChange(token); });
  expect(screen.getByRole('searchbox')).toHaveValue('');
  search('budget');
  await waitFor(() => expect(resultCard(budget.puzzle.title)).toHaveTextContent('0 / 3'));
});

it('shows topics in manageable batches and keeps them within the selected book level', async () => {
  open(true);
  fireEvent.click(screen.getByRole('button', { name: 'Темы' }));
  const topics = screen.getByRole('region', { name: 'Темы и выражения' });
  expect(within(topics).getAllByRole('button', { name: /^Открыть тему:/ })).toHaveLength(12);
  const old = readBookProgress();
  fireEvent.click(within(topics).getByRole('button', { name: 'Показать ещё 12 тем' }));
  expect(within(topics).getAllByRole('button', { name: /^Открыть тему:/ })).toHaveLength(24);
  await waitFor(() => expect(within(topics).getAllByRole('button', { name: /^Открыть тему:/ })[12]).toHaveFocus());
  expect(readBookProgress()).toEqual(old);
  fireEvent.click(within(screen.getByRole('region', { name: 'Уровень английского' })).getByRole('button', { name: /^B2/ }));
  expect(topics.querySelectorAll('.book-level').length).toBeGreaterThan(0);
  for (const badge of topics.querySelectorAll('.book-level')) expect(badge).toHaveTextContent('B2');
});

it('opens the actual matching topic, focuses it and returns to the saved search without completing a lesson', async () => {
  saveBookProgress(p => ({ ...p, chapters: { 'en-01': { read: true, best: .8 } } }));
  const chapter = englishBook.chapters.find(ch => ch.id === 'en-11')!;
  const section = chapter.sections.find(item => item.id === 'en-11-weather-forecast')!;
  expect(section).toBeDefined();
  open(true); fireEvent.click(screen.getByRole('button', { name: 'Темы' }));
  search(section.title);
  const result = screen.getByRole('button', { name: 'Открыть тему: ' + section.title });
  fireEvent.click(result);
  await waitFor(() => expect(document.getElementById(section.id)).toHaveFocus());
  expect(readBookProgress().chapters['en-11']?.read).not.toBe(true);
  expect(readBookProgress().chapters['en-11']?.best).toBeUndefined();
  expect(readBookProgress().chapters['en-01']).toMatchObject({ read: true, best: .8 });
  fireEvent.click(screen.getByRole('button', { name: 'К оглавлению' }));
  expect(screen.getByRole('searchbox')).toHaveValue(section.title);
  expect(screen.getByRole('button', { name: 'Темы' })).toHaveAttribute('aria-current', 'page');
  await waitFor(() => expect(screen.getByRole('button', { name: 'Открыть тему: ' + section.title })).toHaveFocus());
});

it('offers a way out of a level-restricted empty search', () => {
  open(true);
  fireEvent.click(within(screen.getByRole('region', { name: 'Уровень английского' })).getByRole('button', { name: /^A1/ }));
  search('weather permitting');
  expect(screen.queryByRole('button', { name: /^Открыть тему:/ })).toBeNull();
  fireEvent.click(screen.getByRole('button', { name: 'Искать на всех уровнях' }));
  expect(screen.getAllByRole('button', { name: /^Открыть тему:/ }).length).toBeGreaterThan(0);
  expect(screen.getByRole('searchbox')).toHaveValue('weather permitting');
});

it('restores the exact chapter card and scroll target with search, level and bookmark filters intact', async () => {
  const chapter = englishBook.chapters[3];
  saveBookProgress(p => ({ ...p, level: 'A1', chapters: { [chapter.id]: { bookmark: true } } }));
  const scroll = vi.fn();
  const original = HTMLElement.prototype.scrollIntoView;
  HTMLElement.prototype.scrollIntoView = scroll;
  try {
    open(true); search(chapter.title);
    fireEvent.change(screen.getByRole('combobox', { name: 'Показать' }), { target: { value: 'bookmarks' } });
    const id = 'book-chapter-' + chapter.id;
    fireEvent.click(document.getElementById(id)!);
    scroll.mockClear();
    fireEvent.click(screen.getByRole('button', { name: 'К оглавлению' }));
    const card = document.getElementById(id)!;
    await waitFor(() => expect(card).toHaveFocus());
    expect(scroll.mock.invocationCallOrder.at(-1)).toBeGreaterThan(vi.mocked(window.scrollTo).mock.invocationCallOrder.at(-1)!);
    expect(scroll).toHaveBeenCalledWith({ block: 'center' });
    expect(scroll.mock.contexts).toContain(card);
    expect(screen.getByRole('searchbox')).toHaveValue(chapter.title);
    expect(screen.getByRole('combobox', { name: 'Показать' })).toHaveValue('bookmarks');
    expect(readBookProgress().level).toBe('A1');
    fireEvent.click(card);
    act(() => { saveBookProgress(p => ({ ...p, chapters: { ...p.chapters, [chapter.id]: { ...p.chapters[chapter.id], bookmark: false } } })); });
    fireEvent.click(screen.getByRole('button', { name: 'К оглавлению' }));
    expect(document.getElementById(id)).toBeNull();
    await waitFor(() => expect(screen.getByRole('searchbox')).toHaveFocus());
    expect(scroll.mock.contexts.at(-1)).toBe(screen.getByRole('searchbox'));
    expect(screen.getByRole('combobox', { name: 'Показать' })).toHaveValue('bookmarks');
  } finally { HTMLElement.prototype.scrollIntoView = original; }
});

it('does not restore another account or course chapter anchor', async () => {
  const chapter = englishBook.chapters[3];
  open(true);
  fireEvent.click(document.getElementById('book-chapter-' + chapter.id)!);
  fireEvent.click(screen.getByRole('button', { name: 'К оглавлению' }));
  await waitFor(() => expect(document.getElementById('book-chapter-' + chapter.id)).toHaveFocus());
  cleanup(); setRuntimeCourse('cs-ru');
  expect(readProgress('library-view:v1:book')).toBeNull();
  setRuntimeCourse('en-ru');
  const token = `header.${btoa(JSON.stringify({ sub: 'chapter-anchor-owner' }))}.signature`;
  localStorage.setItem('auth_tokens', JSON.stringify({ access_token: token })); notifyOwnerChange(token);
  setRuntimeCourse('en-ru'); open(true);
  expect(document.getElementById('book-chapter-' + chapter.id)).not.toHaveFocus();
  expect(readProgress('library-view:v1:book')).toBeNull();
});

it('cancels pending catalogue restoration when navigating away before the frame', () => {
  const request = vi.spyOn(window, 'requestAnimationFrame').mockReturnValue(912);
  const cancel = vi.spyOn(window, 'cancelAnimationFrame');
  open(true);
  expect(request).toHaveBeenCalled();
  fireEvent.click(document.getElementById('book-chapter-' + englishBook.chapters[0].id)!);
  expect(cancel).toHaveBeenCalledWith(912);
});
