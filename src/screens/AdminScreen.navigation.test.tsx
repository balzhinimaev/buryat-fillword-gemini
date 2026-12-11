import { useEffect } from 'react';
import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import AdminScreen from './AdminScreen';
import { ThemeProvider } from '../theme/ThemeContext';
import { useGameStore, type GameStore } from '../store/gameStore';

vi.mock('../services/api', async importOriginal => ({
  ...await importOriginal<typeof import('../services/api')>(),
  api: {
    getWordsStats: async () => null,
    getProjectStats: async () => null,
    getAnalyticsDaily: async () => [],
    getAnalyticsAdminEngagement: async () => null,
    getLevelDifficultyThresholds: async () => null,
    getWords: async () => ({ words: [{ _id: 'B', bur: 'wordB', ru: 'translationB' }], total: 1 }),
  },
}));
let store: GameStore;
function Harness() {
  const current = useGameStore();
  useEffect(() => { store = current; });
  return <ThemeProvider themeId="light">{current.state.currentScreen === 'admin'
    ? <AdminScreen store={current} /> : <div>screen:{current.state.currentScreen}</div>}</ThemeProvider>;
}
afterEach(() => { cleanup(); localStorage.clear(); vi.restoreAllMocks(); });
it.each([null, 'A'])('opens an admin word and returns directly to admin (prior context %s)', async prior => {
  render(<Harness />);
  if (prior) act(() => store.navigateToWord(prior));
  act(() => store.navigate('admin'));
  const word = await screen.findByText('wordB');
  // The pending row has view, approve and reject controls in that order.
  const row = word.closest('.p-3')!;
  fireEvent.click(within(row as HTMLElement).getAllByRole('button')[0]);
  expect(store.state).toMatchObject({ currentScreen: 'wordDetail', selectedWordId: 'B' });
  expect(store.state.screenHistory).toEqual(prior ? ['menu', 'wordDetail', 'admin'] : ['menu', 'admin']);
  act(() => store.goBack());
  expect(store.state).toMatchObject({ currentScreen: 'admin', selectedWordId: prior });
  await screen.findByText('wordB');
  act(() => store.goBack());
  expect(store.state).toMatchObject({ currentScreen: prior ? 'wordDetail' : 'menu', selectedWordId: prior });
});
