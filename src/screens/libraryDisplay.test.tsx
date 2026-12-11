import { act, cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { useGameStore } from '../store/gameStore';
import { setRuntimeCourse } from '../courses/activeCourse';
import { fillwordChapters } from '../courses/englishFillwords';
import { englishBook } from '../data/books/en-ru';
import { api } from '../services/api';
import { offlineGetCampaignOverview } from '../services/offlineCampaign';
import { notifyOwnerChange } from '../services/progressStorage';
import { readProgress, writeProgress } from '../services/courseStorage';
import { readBookProgress, saveBookProgress } from '../learning/book/bookProgress';
import { ThemeProvider } from '../theme/ThemeContext';
import EnglishBookScreen from '../learning/book/EnglishBookScreen';
import EnglishFillwords from './EnglishFillwords';

const chapter = fillwordChapters.find(ch => ch.title === 'Город')!;
const module = chapter.modules.find(mod => mod.title === 'Транспорт')!;

function Flow({ book = false, direct = false }: { book?: boolean; direct?: boolean }) {
  const store = useGameStore();
  if (store.state.currentScreen === 'menu') return <button onClick={() => store.navigate(direct ? 'bookChapter' : book ? 'textbook' : 'levels')}>Открыть</button>;
  if (direct && store.state.currentScreen === 'bookChapter') return <><h1>Исходный урок</h1><button onClick={() => store.openFillwordChapter(chapter.id, module.id)}>Закрепить в игре</button></>;
  if (store.state.currentScreen === 'game') return <><h1>{store.state.selectedCategory}</h1><button onClick={store.goBack}>Вернуться из игры</button></>;
  return book ? <EnglishBookScreen store={store} /> : <EnglishFillwords store={store} />;
}
const open = (props: { book?: boolean; direct?: boolean } = {}) => {
  render(<ThemeProvider themeId="light"><Flow {...props} /></ThemeProvider>);
  fireEvent.click(screen.getByRole('button', { name: 'Открыть' }));
  if (!props.book && !props.direct) openFilters();
};
const openFilters = () => {
  const toggle = screen.getByRole('button', { name: 'Фильтры и вид' });
  if (toggle.getAttribute('aria-expanded') === 'false') fireEvent.click(toggle);
};
const search = (value: string) => fireEvent.change(screen.getByRole('searchbox'), { target: { value } });
const sortByTitle = () => { openFilters(); fireEvent.change(screen.getByRole('combobox', { name: 'Порядок материалов' }), { target: { value: 'title' } }); };
const compact = () => { openFilters(); fireEvent.click(within(screen.getByRole('group', { name: 'Вид каталога' })).getByRole('button', { name: 'Список' })); };
const clickCard = (title: string) => fireEvent.click(screen.getByRole('button', { name: name => name.startsWith(title + ' · ') }));
beforeEach(() => {
  localStorage.clear(); notifyOwnerChange(); setRuntimeCourse('en-ru');
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
  vi.spyOn(api, 'getCampaignOverview').mockImplementation(async () => offlineGetCampaignOverview());
  vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')));
});
afterEach(() => { cleanup(); vi.restoreAllMocks(); vi.unstubAllGlobals(); });

it('keeps sorted compact browsing through games, filter resets and reopening without changing stars', async () => {
  writeProgress('offline_campaign_levels', JSON.stringify({ 'bus-stop': { stars: 2, attempts: 1 } }));
  const before = readProgress('offline_campaign_levels');
  open(); compact(); sortByTitle();
  fireEvent.click(within(screen.getByRole('group', { name: 'Уровень английского' })).getByRole('button', { name: 'A2' }));
  const titles = [...screen.getByRole('region', { name: 'A2' }).querySelectorAll('strong')].map(item => item.textContent!);
  expect(titles).toEqual([...titles].sort((a, b) => a.localeCompare(b, 'ru', { numeric: true, sensitivity: 'base' })));
  clickCard(chapter.title); clickCard(module.title); clickCard('На автобусной остановке');
  expect(screen.getByRole('heading', { name: 'bus-stop' })).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Вернуться из игры' }));
  await waitFor(() => expect(document.getElementById('fillword-card-bus-stop')).toHaveFocus());
  search('missing-word-123');
  fireEvent.click(screen.getByRole('button', { name: 'Сбросить фильтры' }));
  expect(screen.getByRole('main')).toHaveAttribute('data-layout', 'compact');
  expect(screen.getByRole('combobox', { name: 'Порядок материалов' })).toHaveValue('title');
  cleanup(); open();
  expect(screen.getByRole('main')).toHaveAttribute('data-layout', 'compact');
  expect(screen.getByRole('combobox', { name: 'Порядок материалов' })).toHaveValue('title');
  expect(readProgress('offline_campaign_levels')).toBe(before);
  await waitFor(() => expect(screen.getByRole('combobox', { name: 'Прогресс филлвордов' })).toBeEnabled());
});

it('jumps to ancestors without returning to descendants and restores the root selection', async () => {
  open();
  fireEvent.click(within(screen.getByRole('group', { name: 'Уровень английского' })).getByRole('button', { name: 'A2' }));
  clickCard(chapter.title); clickCard(module.title);
  const crumbs = () => within(screen.getByRole('navigation', { name: 'Путь по филлвордам' }));
  fireEvent.click(crumbs().getByRole('button', { name: 'A2 · Город' }));
  expect(screen.getByRole('heading', { name: 'Город' })).toBeInTheDocument();
  await waitFor(() => expect(document.getElementById('fillword-card-' + module.id)).toHaveFocus());
  clickCard(module.title);
  fireEvent.click(crumbs().getByRole('button', { name: 'Все главы' }));
  expect(screen.getByRole('heading', { name: 'Филлворды по главам' })).toBeInTheDocument();
  await waitFor(() => expect(document.getElementById('fillword-card-' + chapter.id)).toHaveFocus());
  expect(within(screen.getByRole('group', { name: 'Уровень английского' })).getByRole('button', { name: 'A2' })).toHaveAttribute('aria-pressed', 'true');
  fireEvent.click(screen.getByRole('button', { name: 'Назад' }));
  expect(screen.getByRole('button', { name: 'Открыть' })).toBeInTheDocument();
});

it.each(['Все главы', 'A2 · Город'])('keeps the original reader as the back destination after a direct game entry via %s', async label => {
  open({ direct: true });
  fireEvent.click(screen.getByRole('button', { name: 'Закрепить в игре' }));
  fireEvent.click(within(screen.getByRole('navigation', { name: 'Путь по филлвордам' })).getByRole('button', { name: label }));
  fireEvent.click(screen.getByRole('button', { name: 'Назад' }));
  expect(screen.getByRole('heading', { name: 'Исходный урок' })).toBeInTheDocument();
  await act(async () => {});
});

it('shows why a game matched and keeps display preferences private to each account', async () => {
  open(); compact(); sortByTitle(); search('BUDGET');
  const preview = document.querySelector('.fillword-word-preview')!;
  expect(preview).toHaveTextContent(/budget — бюджет/i);
  expect(preview.querySelector('mark')).toHaveTextContent(/budget/i);
  expect(screen.getByRole('searchbox')).toHaveValue('BUDGET');
  const token = `header.${btoa(JSON.stringify({ sub: 'other-display-reader' }))}.signature`;
  await act(async () => { localStorage.setItem('auth_tokens', JSON.stringify({ access_token: token })); setRuntimeCourse('en-ru'); notifyOwnerChange(token); });
  expect(screen.getByRole('main')).toHaveAttribute('data-layout', 'cards');
  openFilters();
  expect(screen.getByRole('combobox', { name: 'Порядок материалов' })).toHaveValue('course');
  await act(async () => { localStorage.removeItem('auth_tokens'); setRuntimeCourse('en-ru'); notifyOwnerChange(); });
  expect(screen.getByRole('main')).toHaveAttribute('data-layout', 'compact');
  expect(screen.getByRole('combobox', { name: 'Порядок материалов' })).toHaveValue('title');
  await act(async () => {});
});

it('keeps sorted compact topics after reader return and tab changes without changing lesson results', async () => {
  saveBookProgress(p => ({ ...p, chapters: { 'en-01': { read: true, best: .8 } } }));
  const before = readBookProgress().chapters['en-01'];
  open({ book: true });
  fireEvent.click(screen.getByRole('button', { name: 'Темы' }));
  compact(); sortByTitle();
  const titles = [...document.querySelectorAll('.book-topic-card strong')].map(item => item.textContent!);
  const expected = englishBook.chapters.flatMap(ch => ch.sections.map(section => section.title)).sort((a, b) => a.localeCompare(b, 'ru', { numeric: true, sensitivity: 'base' })).slice(0, 12);
  expect(titles).toEqual(expected);
  search('weather permitting');
  const card = screen.getAllByRole('button', { name: /^Открыть тему:/ })[0];
  const name = card.getAttribute('aria-label')!;
  expect(card.querySelector('mark')).not.toBeNull();
  fireEvent.click(card);
  fireEvent.click(screen.getByRole('button', { name: 'К оглавлению' }));
  await waitFor(() => expect(screen.getByRole('button', { name })).toHaveFocus());
  expect(document.querySelector('.book-topic-list')).toHaveAttribute('data-layout', 'compact');
  expect(screen.getByRole('combobox', { name: 'Порядок материалов' })).toHaveValue('title');
  fireEvent.click(screen.getByRole('button', { name: 'Главы' }));
  fireEvent.click(screen.getByRole('button', { name: 'Темы' }));
  expect(document.querySelector('.book-topic-list')).toHaveAttribute('data-layout', 'compact');
  cleanup(); open({ book: true });
  expect(screen.getByRole('combobox', { name: 'Порядок материалов' })).toHaveValue('title');
  expect(readBookProgress().chapters['en-01']).toEqual(before);
  await act(async () => {});
});
