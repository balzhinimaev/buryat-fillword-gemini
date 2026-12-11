import { useEffect } from 'react';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import WordDetailScreen from './WordDetailScreen';
import { ThemeProvider } from '../theme/ThemeContext';
import { useGameStore, type GameStore } from '../store/gameStore';
import * as api from '../services/api';

const auth = vi.hoisted(() => ({ authenticated: false }));
const back = vi.hoisted(() => ({ current: () => {} }));
vi.mock('../hooks/useTelegram', () => ({ useBackButton: (fn: () => void) => { back.current = fn; } }));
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
beforeEach(() => { auth.authenticated = false; localStorage.clear(); vi.spyOn(window, 'scrollTo').mockImplementation(() => {}); });
afterEach(() => { cleanup(); localStorage.clear(); vi.restoreAllMocks(); });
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
    act(() => back.current());
    await screen.findAllByText(`translation${id}`);
  }
  act(() => back.current());
  expect(screen.getByText('source:dictionary')).toBeInTheDocument();
  expect(store.state.selectedWordId).toBeNull();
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
