import { act, cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { useGameStore } from '../store/gameStore';
import { chooseCourse } from '../courses/progress';
import { setRuntimeCourse } from '../courses/activeCourse';
import { fillwordChapters } from '../courses/englishFillwords';
import { clearClassicDraft, readClassicDraft, saveClassicDraft } from '../courses/classicDraft';
import { readProgress, writeProgress } from '../services/courseStorage';
import { notifyOwnerChange } from '../services/progressStorage';
import { api } from '../services/api';
import { offlineGetCampaignLevel, offlineGetCampaignOverview } from '../services/offlineCampaign';
import { ThemeProvider } from '../theme/ThemeContext';
import EnglishFillwords from './EnglishFillwords';
import GameScreen from './GameScreen';

vi.mock('../store/authStore', () => ({ useAuth: () => ({ state: { user: null }, refreshUser: vi.fn() }) }));
const entries = fillwordChapters.flatMap(chapter => chapter.modules.flatMap(module => module.puzzles.map(puzzle => ({ chapter, module, puzzle }))));
const bus = entries.find(entry => entry.puzzle.id === 'bus-stop')!;
const pencil = entries.find(entry => entry.puzzle.id === 'pencil-case')!;
function Flow({ realGame = false }: { realGame?: boolean }) {
  const store = useGameStore();
  if (store.state.currentScreen === 'menu') return <button onClick={() => {
    store.updateSettings({ timerEnabled: false, hasSeenTimerOnboarding: true }, { localOnly: true });
    store.navigate('levels');
  }}>Открыть каталог</button>;
  if (store.state.currentScreen === 'game') return realGame ? <GameScreen store={store} /> : <>
    <h1>{store.state.selectedCategory}</h1><button onClick={store.goBack}>Вернуться</button>
    <button onClick={() => { clearClassicDraft(store.state.selectedCategory!); store.goBack(); }}>Завершить и вернуться</button>
  </>;
  return <EnglishFillwords store={store} />;
}
const open = (realGame = false) => {
  render(<ThemeProvider themeId="light"><Flow realGame={realGame} /></ThemeProvider>);
  fireEvent.click(screen.getByRole('button', { name: 'Открыть каталог' }));
};
const toggle = () => screen.getByRole('button', { name: 'Незавершённые филлворды' });
const card = (title: string) => screen.getByRole('button', { name: name => name.startsWith(title + ' · ') });
const search = (value: string) => fireEvent.change(screen.getByRole('searchbox'), { target: { value } });
const seed = (slug: string, count: number) => {
  offlineGetCampaignLevel(slug);
  const saved = readClassicDraft(slug)!;
  saveClassicDraft(slug, saved.board, saved.board.placedWords.slice(0, count).map(p => p.word.bur), 37);
  return readClassicDraft(slug)!;
};
beforeEach(() => {
  localStorage.clear(); chooseCourse('en-ru');
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
  vi.spyOn(api, 'getCampaignOverview').mockImplementation(async () => offlineGetCampaignOverview());
  vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')));
});
afterEach(() => { cleanup(); vi.restoreAllMocks(); vi.unstubAllGlobals(); });

it('finds unfinished games offline, composes with saved/search filters, and restores the result after returning', async () => {
  seed(bus.puzzle.id, 1); seed(pencil.puzzle.id, 2);
  const before = readProgress('classic-campaign-draft:' + bus.puzzle.id);
  const scores = readProgress('offline_campaign_levels');
  vi.mocked(api.getCampaignOverview).mockRejectedValue(new Error('offline'));
  open();
  await screen.findByText(/Не удалось загрузить звёзды/);
  expect(toggle()).toHaveTextContent('В процессе 2');
  fireEvent.click(toggle());
  expect(screen.getByRole('heading', { name: 'Найдено: 2 филлворда' })).toBeInTheDocument();
  expect(card(bus.puzzle.title)).toHaveTextContent('Продолжить · найдено 1 из 6');
  expect(screen.getByRole('progressbar', { name: 'Найденные слова: ' + bus.puzzle.title })).toHaveAttribute('value', '1');
  fireEvent.click(screen.getByRole('button', { name: 'Отложить филлворд: ' + bus.puzzle.title }));
  fireEvent.click(within(screen.getByRole('group', { name: 'Подборка филлвордов' })).getByRole('button', { name: 'На потом' }));
  search(bus.puzzle.words[0].text);
  expect(screen.getByRole('heading', { name: 'Найдено: 1 филлворд' })).toBeInTheDocument();
  fireEvent.click(card(bus.puzzle.title));
  expect(screen.getByRole('heading', { name: bus.puzzle.id })).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Вернуться' }));
  await waitFor(() => expect(card(bus.puzzle.title)).toHaveFocus());
  expect(toggle()).toHaveAttribute('aria-pressed', 'true');
  expect(screen.getByRole('searchbox')).toHaveValue(bus.puzzle.words[0].text);
  expect(readProgress('classic-campaign-draft:' + bus.puzzle.id)).toBe(before);
  expect(readProgress('offline_campaign_levels')).toBe(scores);
  fireEvent.click(screen.getByRole('button', { name: 'Снять фильтр: В процессе' }));
  expect(toggle()).toHaveAttribute('aria-pressed', 'false');
  expect(screen.getByRole('searchbox')).toHaveValue(bus.puzzle.words[0].text);
});

it('opens the actual game with the same board and found words, then returns to its unfinished card', async () => {
  const before = seed(bus.puzzle.id, 2);
  open(true); fireEvent.click(toggle()); fireEvent.click(card(bus.puzzle.title));
  await waitFor(() => expect(document.querySelectorAll('[data-r][data-c]').length).toBeGreaterThan(0));
  expect(readClassicDraft(bus.puzzle.id)).toMatchObject({ board: before.board, found: before.found });
  fireEvent.click(screen.getByLabelText('Назад'));
  await waitFor(() => expect(card(bus.puzzle.title)).toHaveFocus());
  expect(card(bus.puzzle.title)).toHaveTextContent('Продолжить · найдено 2 из 6');
});

it('removes completed drafts on return and focuses search when the old result disappears', async () => {
  seed(bus.puzzle.id, 1);
  open(); fireEvent.click(toggle()); fireEvent.click(card(bus.puzzle.title));
  fireEvent.click(screen.getByRole('button', { name: 'Завершить и вернуться' }));
  await waitFor(() => expect(screen.getByRole('searchbox')).toHaveFocus());
  expect(toggle()).toHaveTextContent('В процессе 0');
  expect(screen.getByText(/В этом разделе нет незавершённых игр/)).toBeInTheDocument();
  expect(screen.queryByRole('progressbar')).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Показать все задания' }));
  expect(toggle()).toHaveAttribute('aria-pressed', 'false');
  expect(screen.getByRole('region', { name: 'A1' })).toBeInTheDocument();
});

it('scopes unfinished games to the selected level, chapter and module while preserving stars filters', async () => {
  seed(bus.puzzle.id, 1); seed(pencil.puzzle.id, 1);
  writeProgress('offline_campaign_levels', JSON.stringify({ [bus.puzzle.id]: { stars: 2, attempts: 1 } }));
  open(); fireEvent.click(toggle());
  fireEvent.click(screen.getByRole('button', { name: 'Фильтры и вид' }));
  const progress = screen.getByRole('combobox', { name: 'Прогресс филлвордов' });
  await waitFor(() => expect(progress).toBeEnabled());
  fireEvent.click(within(screen.getByRole('group', { name: 'Уровень английского' })).getByRole('button', { name: bus.chapter.level }));
  expect(toggle()).toHaveTextContent('В процессе 1');
  fireEvent.change(progress, { target: { value: 'starred' } });
  expect(card(bus.puzzle.title)).toHaveTextContent('2 / 3');
  expect(screen.queryByRole('button', { name: name => name.startsWith(pencil.puzzle.title + ' · ') })).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Сбросить фильтры' }));
  await act(async () => { fireEvent.click(card(pencil.chapter.title)); });
  expect(toggle()).toHaveTextContent('В процессе 1');
  await act(async () => { fireEvent.click(card(pencil.module.title)); });
  expect(toggle()).toHaveTextContent('В процессе 1');
  fireEvent.click(toggle());
  expect(screen.getByRole('heading', { name: 'Найдено: 1 филлворд' })).toBeInTheDocument();
  expect(card(pencil.puzzle.title)).toHaveTextContent('Продолжить');
});

it('isolates unfinished games and the filter on account changes', async () => {
  seed(bus.puzzle.id, 1);
  open(); fireEvent.click(toggle());
  const token = `x.${btoa(JSON.stringify({ sub: 'other-draft-reader' }))}.x`;
  act(() => { localStorage.setItem('auth_tokens', JSON.stringify({ access_token: token })); setRuntimeCourse('en-ru'); notifyOwnerChange(token); });
  expect(toggle()).toHaveAttribute('aria-pressed', 'false');
  expect(toggle()).toHaveTextContent('В процессе 0');
  fireEvent.click(toggle());
  expect(screen.queryByRole('progressbar')).not.toBeInTheDocument();
  act(() => { localStorage.removeItem('auth_tokens'); setRuntimeCourse('en-ru'); notifyOwnerChange(); });
  await waitFor(() => expect(toggle()).toHaveTextContent('В процессе 1'));
  expect(toggle()).toHaveAttribute('aria-pressed', 'true');
  expect(card(bus.puzzle.title)).toHaveTextContent('Продолжить · найдено 1 из 6');
});
