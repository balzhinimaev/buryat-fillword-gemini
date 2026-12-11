import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import DictionaryScreen from './DictionaryScreen';
import * as api from '../services/api';
import type { GameStore } from '../store/gameStore';
vi.mock('../store/authStore', () => ({ useAuth: () => ({ state: { user: null } }) }));
beforeEach(() => localStorage.clear());
afterEach(() => { cleanup(); vi.restoreAllMocks(); });
const store = { state: { stats: { learnedWords: [] } }, goBack: vi.fn(), navigateToWord: vi.fn() } as unknown as GameStore;
it('keeps the current category when the previous request finishes late', async () => {
  let rejectOld!: (error: Error) => void;
  const old = new Promise<api.ApiWordsResponse>((_, reject) => { rejectOld = reject; });
  vi.spyOn(api, 'getCategories').mockResolvedValue([{ _id: 'nature', name: 'Природа', emoji: '🌿', isActive: true } as api.ApiCategory]);
  const words = vi.spyOn(api, 'getWords').mockReturnValueOnce(old).mockRejectedValueOnce(new Error('Current category failed'));
  render(<DictionaryScreen store={store} />);
  fireEvent.change(await screen.findByRole('combobox', { name: 'Категория слов' }), { target: { value: 'nature' } });
  await screen.findByText('Current category failed');
  await act(async () => { rejectOld(new Error('Stale category error')); await old.catch(() => {}); });
  expect(screen.queryByText('Stale category error')).not.toBeInTheDocument();
  expect(screen.getByText('Current category failed')).toBeInTheDocument();
  words.mockResolvedValueOnce({ words: [], total: 0 });
  await act(async () => { fireEvent.click(screen.getByRole('button', { name: /Повторить/ })); });
  expect(screen.queryByText('Current category failed')).not.toBeInTheDocument();
  expect(words).toHaveBeenLastCalledWith(expect.objectContaining({ categoryId: 'nature', offset: 0 }));
});

it('finds words beyond the loaded page and recovers from interrupted search', async () => {
  const word = (bur: string, ru: string) => ({ _id: bur, bur, ru } as api.ApiWord);
  const first = Array.from({ length: 50 }, (_, index) => word(`а${index}`, 'первый'));
  vi.spyOn(api, 'getCategories').mockResolvedValue([]);
  const requests = vi.spyOn(api, 'getWords')
    .mockResolvedValueOnce({ words: first, total: 51 })
    .mockRejectedValueOnce(new Error('offline'))
    .mockResolvedValueOnce({ words: [word('уһан', 'Вода')], total: 51 });
  render(<DictionaryScreen store={store} />);
  await screen.findByText('Слов в списке · 51');
  fireEvent.change(screen.getByRole('textbox'), { target: { value: ' ВОДА ' } });
  await screen.findByRole('alert');
  expect(screen.queryByText('Слов не найдено')).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Повторить загрузку' }));
  const row = await screen.findByRole('button', { name: /уһан Вода/ });
  expect(requests).toHaveBeenLastCalledWith(expect.objectContaining({ offset: 50 }));
  fireEvent.click(row);
  expect(row).toHaveAttribute('aria-expanded', 'true');
  fireEvent.change(screen.getByRole('textbox'), { target: { value: 'xxx' } });
  fireEvent.click(await screen.findByRole('button', { name: 'Сбросить фильтры' }));
  expect(screen.getByRole('textbox')).toHaveValue('');
  expect(screen.getByRole('button', { name: 'Показать ещё' })).toBeVisible();
  expect(requests).toHaveBeenCalledTimes(3);
});
