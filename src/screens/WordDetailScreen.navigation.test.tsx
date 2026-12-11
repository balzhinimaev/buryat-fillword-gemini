import { useEffect } from 'react';
import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import WordDetailScreen from './WordDetailScreen';
import { ThemeProvider } from '../theme/ThemeContext';
import { useGameStore, type GameStore } from '../store/gameStore';
import * as api from '../services/api';

const auth = vi.hoisted(() => ({ authenticated: false }));
const handlers = new Set<() => void>();
let visible = false;
function nativeBack() {
  expect(visible).toBe(true);
  expect(handlers.size).toBe(1);
  act(() => [...handlers][0]());
}
vi.mock('../store/authStore', () => ({ useAuth: () => ({ state: { isAuthenticated: auth.authenticated, user: { _id: 'tester', role: 'user' } } }) }));
vi.mock('../services/prefetch', () => ({ warmAudio: vi.fn() }));
vi.mock('../components/lore/WordLoreCard', () => ({ WordLoreCard: () => null }));
const detail = (id: string): api.ApiWordDetailResponse => ({
  word: { _id: id, bur: `word${id}`, ru: `translation${id}`, status: 'verified', synonyms: [], antonyms: [], sources: [], categoryId: null, relatedWords: [], contributor: { id: 'author', name: 'Author' }, viewCount: 0, lookupCount: 0, verificationScore: 0, isActiveInGame: false, difficulty: 1, createdAt: '', updatedAt: '', tags: [], comments: [], upvotes: [], downvotes: [] },
  otherTranslations: [{ _id: 'B', bur: 'wordB', ru: 'alternative B' }],
  relatedWords: [{ _id: 'C', bur: 'wordC', ru: 'related C', tags: [], difficulty: 1, status: 'verified' }],
  commentsCount: 0, votesUp: 0, votesDown: 0,
});
let store: GameStore;
function Harness() {
  const current = useGameStore();
  useEffect(() => { store = current; });
  return <ThemeProvider themeId="light">{current.state.currentScreen === 'wordDetail'
    ? <WordDetailScreen store={current} /> : <div>source:{current.state.currentScreen}</div>}</ThemeProvider>;
}
beforeEach(() => {
  handlers.clear(); visible = false;
  vi.stubGlobal('Telegram', { WebApp: { BackButton: {
    onClick: (fn: () => void) => handlers.add(fn), offClick: (fn: () => void) => handlers.delete(fn),
    show: () => { visible = true; }, hide: () => { visible = false; },
  } } });
  auth.authenticated = false; localStorage.clear(); vi.spyOn(window, 'scrollTo').mockImplementation(() => {}); });
afterEach(() => { cleanup(); localStorage.clear(); vi.restoreAllMocks(); vi.unstubAllGlobals(); });
it('opens alternate meanings and related words, then hardware Back restores A and its source', async () => {
  vi.spyOn(api, 'getWordDetail').mockImplementation(async id => detail(id));
  render(<Harness />);
  act(() => { store.navigate('dictionary'); store.navigateToWord('A'); });
  await screen.findAllByText('translationA');
  fireEvent.click(screen.getByRole('button', { name: /alternative B/ }));
  await screen.findAllByText('translationB');
  expect(screen.queryByText('translationA')).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: /related C/ }));
  await screen.findAllByText('translationC');
  for (const id of ['B', 'A']) {
    nativeBack();
    await screen.findAllByText(`translation${id}`);
  }
  nativeBack();
  expect(screen.getByText('source:dictionary')).toBeInTheDocument();
  expect(store.state.selectedWordId).toBeNull();
  expect(visible).toBe(false);
  expect(handlers.size).toBe(0);
});
it('isolates pending A/B responses from C, including a late rejection', async () => {
  const pending = new Map<string, { resolve: (value: api.ApiWordDetailResponse) => void; reject: (error: Error) => void }>();
  vi.spyOn(api, 'getWordDetail').mockImplementation(id => new Promise((resolve, reject) => pending.set(id, { resolve, reject })));
  render(<Harness />);
  for (const id of ['A', 'B', 'C']) act(() => store.navigateToWord(id));
  await act(async () => pending.get('C')!.resolve(detail('C')));
  await screen.findAllByText('translationC');
  await act(async () => pending.get('B')!.resolve(detail('B')));
  await act(async () => pending.get('A')!.reject(new Error('stale A')));
  expect(screen.queryByText('translationB')).not.toBeInTheDocument();
  expect(screen.queryByText('stale A')).not.toBeInTheDocument();
  expect(screen.getAllByText('translationC').length).toBeGreaterThan(0);
  const calls = vi.mocked(api.getWordDetail).mock.calls.length;
  act(() => store.navigateToWord('C'));
  expect(api.getWordDetail).toHaveBeenCalledTimes(calls);
});

it('clears comment drafts and suggestion UI on a hop; late comment refresh cannot replace the next word', async () => {
  auth.authenticated = true;
  vi.spyOn(api, 'getStoredTokens').mockReturnValue({ access_token: 'fixture', refresh_token: 'fixture' });
  vi.spyOn(api, 'getWordDetail').mockImplementation(async id => detail(id));
  let finish!: () => void;
  const add = vi.spyOn(api, 'addComment').mockImplementation(() => new Promise(resolve => { finish = () => resolve({} as Awaited<ReturnType<typeof api.addComment>>); }));
  const a = 'aaaaaaaaaaaaaaaaaaaaaaaa'; const b = 'bbbbbbbbbbbbbbbbbbbbbbbb';
  render(<Harness />);
  act(() => store.navigateToWord(a));
  const input = await screen.findByPlaceholderText('Напишите комментарий…');
  expect(screen.getByLabelText('Карточка слова')).toHaveFocus();
  input.focus();
  fireEvent.change(input, { target: { value: 'draft A' } });
  fireEvent.click(screen.getByRole('button', { name: /Предложить свою озвучку/ }));
  fireEvent.keyDown(input, { key: 'Enter' });
  expect(add).toHaveBeenCalledWith(a, 'draft A');
  act(() => store.navigateToWord(b));
  expect(screen.queryByDisplayValue('draft A')).not.toBeInTheDocument();
  expect(await screen.findByPlaceholderText('Напишите комментарий…')).toHaveValue('');
  expect(screen.getByLabelText('Карточка слова')).toHaveFocus();
  screen.getByPlaceholderText('Напишите комментарий…').focus();
  expect(screen.getByRole('button', { name: /Предложить свою озвучку/ })).toBeInTheDocument();
  await act(async () => finish());
  expect(screen.getByPlaceholderText('Напишите комментарий…')).toHaveFocus();
  expect(screen.queryByText(`translation${a}`)).not.toBeInTheDocument();
  expect(screen.getAllByText(`translation${b}`).length).toBeGreaterThan(0);
});

it('uses the same word history for accessible main and sticky Back controls', async () => {
  vi.spyOn(api, 'getWordDetail').mockImplementation(async id => detail(id));
  render(<Harness />);
  act(() => { store.navigate('dictionary'); store.navigateToWord('A'); });
  await screen.findAllByText('translationA');
  fireEvent.click(screen.getByRole('button', { name: /alternative B/ }));
  await screen.findAllByText('translationB');
  const mainBack = within(screen.getByRole('banner')).getByRole('button', { name: 'Назад' });
  expect(mainBack).toHaveClass('min-w-[44px]', 'min-h-[44px]');
  fireEvent.click(mainBack);
  await screen.findAllByText('translationA');
  fireEvent.scroll(window, { target: { scrollY: 400 } });
  fireEvent.scroll(window, { target: { scrollY: 200 } });
  const stickyBack = screen.getAllByRole('button', { name: 'Назад' }).find(button => !button.closest('header'));
  expect(stickyBack).toBeDefined();
  fireEvent.click(stickyBack!);
  expect(screen.getByText('source:dictionary')).toBeInTheDocument();
  expect(handlers.size).toBe(0);
});

it.each(['loading', 'error'])('supports Telegram native Back while word detail is %s', async state => {
  const request = vi.spyOn(api, 'getWordDetail');
  if (state === 'loading') request.mockReturnValue(new Promise(() => {}));
  else request.mockRejectedValue(new Error('offline'));
  render(<Harness />);
  act(() => { store.navigate('dictionary'); store.navigateToWord('A'); });
  if (state === 'error') await screen.findByText('offline');
  nativeBack();
  expect(screen.getByText('source:dictionary')).toBeInTheDocument();
  expect(visible).toBe(false);
  expect(handlers.size).toBe(0);
});


it.each(['success', 'error'])('ignores a pending B %s after Back remounts A', async outcome => {
  let resolveB!: (value: api.ApiWordDetailResponse) => void;
  let rejectB!: (reason: Error) => void;
  vi.spyOn(api, 'getWordDetail').mockImplementation(id => id === 'B'
    ? new Promise((resolve, reject) => { resolveB = resolve; rejectB = reject; })
    : Promise.resolve(detail(id)));
  render(<Harness />);
  act(() => store.navigateToWord('A'));
  await screen.findAllByText('translationA');
  act(() => store.navigateToWord('B'));
  nativeBack();
  await screen.findAllByText('translationA');
  await act(async () => {
    if (outcome === 'success') resolveB(detail('B'));
    else rejectB(new Error('late B failure'));
  });
  expect(screen.queryByText('late B failure')).not.toBeInTheDocument();
  expect(screen.queryByText('translationB')).not.toBeInTheDocument();
  expect(screen.getAllByText('translationA').length).toBeGreaterThan(0);
});

it('focuses the loaded heading once and cancels focus when leaving the word', async () => {
  const frames = new Map<number, FrameRequestCallback>();
  let next = 0;
  vi.stubGlobal('requestAnimationFrame', (callback: FrameRequestCallback) => { frames.set(++next, callback); return next; });
  vi.stubGlobal('cancelAnimationFrame', (id: number) => frames.delete(id));
  vi.spyOn(api, 'getWordDetail').mockImplementation(async id => detail(id));
  render(<Harness />);
  act(() => store.navigateToWord('A'));
  await screen.findAllByText('translationA');
  act(() => { for (const [id, callback] of frames) { frames.delete(id); callback(0); } });
  expect(screen.getByRole('heading', { name: 'Worda', level: 1 })).toHaveFocus();
  act(() => store.navigateToWord('B'));
  await screen.findAllByText('translationB');
  nativeBack();
  await screen.findAllByText('translationA');
  act(() => { for (const [id, callback] of frames) { frames.delete(id); callback(0); } });
  expect(screen.getByRole('heading', { name: 'Worda', level: 1 })).toHaveFocus();
});


it('keeps a pending vote targeted at A without changing B', async () => {
  auth.authenticated = true;
  vi.spyOn(api, 'getStoredTokens').mockReturnValue({ access_token: 'fixture', refresh_token: 'fixture' });
  const fetch = vi.spyOn(api, 'getWordDetail').mockImplementation(async id => ({ ...detail(id), votesUp: 17 }));
  let finish!: () => void;
  const vote = vi.spyOn(api, 'voteWord').mockImplementation(() => new Promise(resolve => {
    finish = () => resolve({} as Awaited<ReturnType<typeof api.voteWord>>);
  }));
  const a = 'aaaaaaaaaaaaaaaaaaaaaaaa'; const b = 'bbbbbbbbbbbbbbbbbbbbbbbb';
  render(<Harness />);
  act(() => store.navigateToWord(a));
  fireEvent.click(await screen.findByRole('button', { name: '17' }));
  expect(vote).toHaveBeenCalledWith({ wordId: a, type: 'upvote' });
  act(() => store.navigateToWord(b));
  await screen.findAllByText(`translation${b}`);
  await act(async () => finish());
  expect(fetch).toHaveBeenLastCalledWith(a);
  expect(screen.queryByText(`translation${a}`)).not.toBeInTheDocument();
  expect(screen.getAllByText(`translation${b}`).length).toBeGreaterThan(0);
});
