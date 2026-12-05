import { afterEach, expect, test, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, within, waitFor } from '@testing-library/react';
import { GameScreen } from './GameScreen';
import { api } from '../services/api';
import type { GameStore } from '../store/gameStore';
const auth = vi.hoisted(() => ({ state: {user:null}, refreshUser: vi.fn() }));
vi.mock('../store/authStore', () => ({useAuth: () => auth}));
vi.mock('../utils/analytics', () => ({trackAnalyticsEventNonBlocking: vi.fn()}));
vi.mock('canvas-confetti', () => ({ default: vi.fn() }));
afterEach(() => { cleanup(); localStorage.clear(); vi.restoreAllMocks(); });
function renderDailyGame() {
  vi.spyOn(api,'getLevelDifficultyThresholds').mockRejectedValue(new Error('optional'));
  vi.spyOn(api,'trackActivity').mockResolvedValue({} as never);
  vi.spyOn(api,'getDailyWordToday').mockResolvedValue({
    sessionId:'daily-session', date:'2026-10-24', gridSize:2,
    grid:[['А','Б'],['А','А']], words:[{bur:'АБА',rus:'Отец'}],
    wordPlacements:[{bur:'АБА',rus:'Отец',path:[{r:0,c:0},{r:0,c:1},{r:1,c:1}]}],
    timeLimitSeconds:120,
  } as never);
  const store = {state:{gameMode:'daily',settings:{timerEnabled:false}},navigate:vi.fn(),goBack:vi.fn(),
    replaceScreen:vi.fn(),completeEndlessLevel:vi.fn(),recordRoundPlayed:vi.fn(),addToLeaderboard:vi.fn(),
    selectEndlessLevel:vi.fn(),navigateToLevelEditor:vi.fn(),updateSettings:vi.fn()} as unknown as GameStore;
  render(<GameScreen store={store}/>);
  return store;
}

test('daily game displays targets and restarts the daily session', async () => {
  renderDailyGame();
  expect(await screen.findByText('Отец')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Начать уровень заново' }));
  await waitFor(() => expect(api.getDailyWordToday).toHaveBeenCalledTimes(2));
});

test.each([false, true])('finishes by taps and reviews translations after saving (retry=%s)', async retry => {
  const submit = vi.spyOn(api, 'submitDailyWord').mockResolvedValue({ earnedStars: 3, validFoundWords: [], missedWords: [] } as never);
  if (retry) submit.mockRejectedValueOnce({ statusCode: 503 });
  vi.spyOn(api, 'getDailyWordTodayLeaderboard').mockResolvedValue({ entries: [] } as never);
  vi.spyOn(api, 'getLeaderboard').mockResolvedValue({ entries: [] } as never);
  const store = renderDailyGame();
  await screen.findByText('Отец');
  fireEvent.click(screen.getByRole('button', { name: 'По буквам' }));
  const cells = within(screen.getByRole('group', { name: 'Игровое поле' })).getAllByRole('button');
  const check = screen.getByRole('button', { name: 'Проверить слово' });
  fireEvent.click(cells[0]);
  fireEvent.click(cells[3]); // diagonal
  expect(check).toBeDisabled();
  fireEvent.click(cells[1]);
  fireEvent.click(cells[0]); // backtrack
  expect(check).toBeDisabled();
  fireEvent.click(screen.getByRole('button', { name: 'Сбросить выделение' }));
  for (const index of [0, 1, 3]) fireEvent.click(cells[index]);
  fireEvent.click(check);
  if (retry) {
    fireEvent.click(await screen.findByRole('button', { name: 'Повторить сохранение' }));
    expect(submit.mock.calls[0][0]).toEqual(submit.mock.calls[1][0]);
  }
  const results = await screen.findByRole('dialog', { name: 'Результат игры' }, { timeout: 3500 });
  fireEvent.click(within(results).getByRole('button', { name: 'Повторить слова раунда' }));
  const cards = within(await screen.findByRole('dialog', { name: 'Слова раунда' }));
  fireEvent.click(cards.getByRole('button', { name: 'АБА. Показать перевод' }));
  expect(cards.getByRole('button', { name: 'Отец. Показать слово' })).toBeInTheDocument();
  fireEvent.click(cards.getByRole('button', { name: 'Закрыть' }));
  expect(results).toBeInTheDocument();
  expect(submit).toHaveBeenCalledTimes(retry ? 2 : 1);
  expect(submit).toHaveBeenCalledWith(expect.objectContaining({ sessionId: 'daily-session', foundWords: ['АБА'] }));
  expect(store.recordRoundPlayed).toHaveBeenCalledTimes(1);
});
