import { useEffect, useState } from 'react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import DictionaryScreen from './DictionaryScreen';
import * as api from '../services/api';
import { courseStorageKey } from '../services/courseStorage';
import { setRuntimeCourse } from '../courses/activeCourse';
import { notifyOwnerChange, progressKey } from '../services/progressStorage';
import type { GameStore } from '../store/gameStore';
vi.mock('../store/authStore', () => ({ useAuth: () => ({ state: { user: null } }) }));
const word = (i: number) => ({ _id: `w${i}`, bur: `word${i}`, ru: `translation${i}`, categoryId: 'nature' } as api.ApiWord);
const words = Array.from({ length: 101 }, (_, i) => word(i));
const stats = { learnedWords: ['WORD75'] };
let frames: Map<number, FrameRequestCallback>;
let frameId: number;
function Harness() {
  const [detail, setDetail] = useState(false);
  useEffect(() => { window.scrollTo(0, 0); }, [detail]);
  const store = { state: { stats }, goBack: vi.fn(), navigateToWord: () => setDetail(true) } as unknown as GameStore;
  return detail ? <button onClick={() => setDetail(false)}>Return</button> : <DictionaryScreen store={store} />;
}
async function flushFrames() {
  await act(async () => {
    for (let n = 0; n < 2; n++) {
      const batch = [...frames.values()]; frames.clear(); batch.forEach(fn => fn(0));
    }
  });
}
async function detailAndReturn(i: number) {
  fireEvent.click(await screen.findByRole('button', { name: new RegExp(`^word${i} translation${i}`) }));
  fireEvent.click(screen.getByRole('button', { name: 'Подробнее' }));
  await act(async () => { fireEvent.click(screen.getByRole('button', { name: 'Return' })); });
}
beforeEach(() => {
  localStorage.clear(); setRuntimeCourse('bua-ru');
  frames = new Map(); frameId = 0;
  vi.stubGlobal('requestAnimationFrame', (fn: FrameRequestCallback) => { frames.set(++frameId, fn); return frameId; });
  vi.stubGlobal('cancelAnimationFrame', (id: number) => frames.delete(id));
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
  Element.prototype.scrollIntoView = vi.fn();
  vi.spyOn(api, 'getCategories').mockResolvedValue([{ _id: 'nature', name: 'Nature', isActive: true } as api.ApiCategory]);
  vi.spyOn(api, 'getWords').mockImplementation(async params => ({ words: words.slice(params?.offset ?? 0, (params?.offset ?? 0) + (params?.limit ?? 50)), total: words.length }));
});
afterEach(() => { cleanup(); vi.restoreAllMocks(); vi.unstubAllGlobals(); localStorage.clear(); setRuntimeCourse('bua-ru'); });
it('returns to the expanded filtered learned row after the parent reset without changing stats', async () => {
  render(<Harness />);
  const category = await screen.findByRole('combobox');
  await act(async () => { fireEvent.change(category, { target: { value: 'nature' } }); });
  await act(async () => { fireEvent.change(screen.getByRole('textbox'), { target: { value: 'translation75' } }); });
  fireEvent.click(screen.getByRole('button', { name: 'Выученные' }));
  await detailAndReturn(75);
  const row = await screen.findByRole('button', { name: /^word75 translation75/ });
  await flushFrames();
  expect(row).toHaveFocus(); expect(row).toHaveAttribute('aria-expanded', 'true');
  expect(screen.getByRole('textbox')).toHaveValue('translation75');
  expect(screen.getByRole('combobox')).toHaveValue('nature');
  expect(screen.getByRole('button', { name: 'Выученные' })).toHaveAttribute('aria-pressed', 'true');
  expect(window.scrollTo).toHaveBeenLastCalledWith(0, 0);
  expect(vi.mocked(Element.prototype.scrollIntoView).mock.invocationCallOrder[0]).toBeGreaterThan(vi.mocked(window.scrollTo).mock.invocationCallOrder.at(-1)!);
  expect(stats).toEqual({ learnedWords: ['WORD75'] });
  expect(Object.keys(localStorage).every(key => key.includes('library-view'))).toBe(true);
});
it('restores more than 50 visible words, retaining pending return across a page error and retry', async () => {
  render(<Harness />);
  fireEvent.click(await screen.findByRole('button', { name: 'Показать ещё' }));
  await screen.findByText('word75');
  fireEvent.click(screen.getByRole('button', { name: /^word75 translation75/ }));
  fireEvent.click(screen.getByRole('button', { name: 'Подробнее' }));
  vi.mocked(api.getWords).mockResolvedValueOnce({ words: words.slice(0, 50), total: 101 }).mockRejectedValueOnce(new Error('offline'));
  fireEvent.click(screen.getByRole('button', { name: 'Return' }));
  await screen.findByRole('alert'); await flushFrames();
  expect(screen.getByRole('textbox')).not.toHaveFocus();
  fireEvent.click(screen.getByRole('button', { name: 'Повторить загрузку' }));
  const row = await screen.findByRole('button', { name: /^word75 translation75/ });
  await flushFrames(); expect(row).toHaveFocus();
  expect(screen.getByText('word99')).toBeInTheDocument();
  expect(screen.queryByText('word100')).not.toBeInTheDocument();
});
it('falls back for an absent anchor without chasing additional pages', async () => {
  render(<Harness />);
  await screen.findByText('word1');
  await detailAndReturn(1);
  await screen.findByText('word1');
  // Simulate deletion on the next actual return.
  fireEvent.click(screen.getByRole('button', { name: 'Подробнее' }));
  vi.mocked(api.getWords).mockResolvedValueOnce({ words: words.slice(2, 52), total: 1000 });
  fireEvent.click(screen.getByRole('button', { name: 'Return' }));
  await screen.findByText('word2'); await flushFrames();
  expect(screen.getByRole('textbox')).toHaveFocus();
  expect(api.getWords).toHaveBeenCalledTimes(3);
});
it('typing cancels pending restoration while async pages finish', async () => {
  render(<Harness />); await screen.findByText('word1');
  fireEvent.click(screen.getByRole('button', { name: /^word1 translation1$/ }));
  fireEvent.click(screen.getByRole('button', { name: 'Подробнее' }));
  let resolve!: (value: api.ApiWordsResponse) => void;
  vi.mocked(api.getWords).mockReturnValueOnce(new Promise(done => { resolve = done; }));
  fireEvent.click(screen.getByRole('button', { name: 'Return' }));
  const input = screen.getByRole('textbox'); act(() => input.focus());
  fireEvent.change(input, { target: { value: 'word3' } });
  await act(async () => resolve({ words, total: 101 })); await flushFrames();
  expect(input).toHaveFocus(); expect(Element.prototype.scrollIntoView).not.toHaveBeenCalled();
});
it('search focus without typing cancels return while the saved second page is pending', async () => {
  render(<Harness />);
  fireEvent.click(await screen.findByRole('button', { name: 'Показать ещё' }));
  fireEvent.click(await screen.findByRole('button', { name: /^word75 translation75/ }));
  fireEvent.click(screen.getByRole('button', { name: 'Подробнее' }));
  let resolve!: (value: api.ApiWordsResponse) => void;
  vi.mocked(api.getWords)
    .mockResolvedValueOnce({ words: words.slice(0, 50), total: 101 })
    .mockReturnValueOnce(new Promise(done => { resolve = done; }));
  fireEvent.click(screen.getByRole('button', { name: 'Return' }));
  await waitFor(() => expect(resolve).toBeDefined());
  const input = screen.getByRole('textbox');
  act(() => input.focus()); // Focus transition shared by click and Tab; no input change.
  expect(input).toHaveValue('');
  await act(async () => resolve({ words: words.slice(50, 100), total: 101 }));
  await screen.findByText('word75'); await flushFrames();
  expect(input).toHaveFocus();
  expect(Element.prototype.scrollIntoView).not.toHaveBeenCalled();
  const saved = JSON.parse(localStorage.getItem(progressKey(courseStorageKey('library-view:v1:dictionary')))!);
  expect(saved).toMatchObject({ anchor: '', query: '', expanded: 'w75', limit: 100 });
  cleanup(); render(<Harness />);
  await screen.findByText('word75'); await flushFrames();
  expect(Element.prototype.scrollIntoView).not.toHaveBeenCalled();
});
it('isolates owners and courses and discards late requests from the previous scope', async () => {
  let resolve!: (value: api.ApiWordsResponse) => void;
  vi.mocked(api.getWords).mockReturnValueOnce(new Promise(done => { resolve = done; }));
  const mounted = render(<Harness />);
  fireEvent.change(screen.getByRole('textbox'), { target: { value: 'old query' } });
  const token = `x.${btoa(JSON.stringify({ sub: 'second' }))}.x`;
  localStorage.setItem('auth_tokens', JSON.stringify({ access_token: token }));
  act(() => notifyOwnerChange(token));
  await screen.findByText('word0');
  await act(async () => resolve({ words: [{ ...word(0), bur: 'STALE' }], total: 1 }));
  expect(screen.queryByText('STALE')).not.toBeInTheDocument();
  expect(screen.getByRole('textbox')).toHaveValue('');
  fireEvent.change(screen.getByRole('textbox'), { target: { value: 'second query' } });
  setRuntimeCourse('en-ru'); mounted.rerender(<Harness />);
  expect(screen.getByRole('textbox')).toHaveValue('');
  await act(async () => {});
});
it('handles unavailable categories and corrupt or blocked preference storage', async () => {
  localStorage.setItem(progressKey(courseStorageKey('library-view:v1:dictionary')), JSON.stringify({ category: 'deleted', anchor: 'w1', expanded: 'w1', limit: 50 }));
  render(<Harness />); await screen.findByText('word1'); await flushFrames();
  expect(screen.getByRole('textbox')).toHaveFocus(); expect(screen.getByRole('combobox')).toHaveValue('');
  cleanup(); localStorage.setItem(progressKey(courseStorageKey('library-view:v1:dictionary')), '{invalid');
  render(<Harness />); await screen.findByText('word0');
  vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('blocked'); });
  fireEvent.change(screen.getByRole('textbox'), { target: { value: 'word1' } });
  await waitFor(() => expect(screen.getByRole('textbox')).toHaveValue('word1'));
});

it('cancels old course word and category responses, and a queued restoration frame', async () => {
  let oldWords!: (value: api.ApiWordsResponse) => void;
  let oldCategories!: (value: api.ApiCategory[]) => void;
  vi.mocked(api.getWords).mockReturnValueOnce(new Promise(done => { oldWords = done; }));
  vi.mocked(api.getCategories).mockReturnValueOnce(new Promise(done => { oldCategories = done; }));
  const mounted = render(<Harness />);
  fireEvent.change(screen.getByRole('textbox'), { target: { value: 'old course' } });
  setRuntimeCourse('en-ru'); mounted.rerender(<Harness />);
  await screen.findByText('word0');
  await act(async () => {
    oldWords({ words: [{ ...word(0), bur: 'STALE COURSE' }], total: 1 });
    oldCategories([{ _id: 'stale', name: 'STALE CATEGORY', isActive: true } as api.ApiCategory]);
  });
  expect(screen.queryByText('STALE COURSE')).not.toBeInTheDocument();
  expect(screen.queryByText('STALE CATEGORY')).not.toBeInTheDocument();
  expect(screen.getByRole('textbox')).toHaveValue('');
  await detailAndReturn(1); await screen.findByText('word1');
  cleanup(); await flushFrames();
  expect(Element.prototype.scrollIntoView).not.toHaveBeenCalled();
});

it('consumes return focus once while retaining browsing preferences on a later visit', async () => {
  const mounted = render(<Harness />);
  await detailAndReturn(1); await screen.findByText('word1'); await flushFrames();
  expect(screen.getByRole('button', { name: /^word1 translation1$/ })).toHaveFocus();
  mounted.unmount();
  vi.mocked(Element.prototype.scrollIntoView).mockClear();
  render(<Harness />); await screen.findByText('word1'); await flushFrames();
  expect(screen.getByRole('button', { name: /^word1 translation1$/ })).toHaveAttribute('aria-expanded', 'true');
  expect(Element.prototype.scrollIntoView).not.toHaveBeenCalled();
});

it('cancels a queued return when the user changes the expanded row', async () => {
  render(<Harness />);
  await detailAndReturn(1); await screen.findByText('word1');
  fireEvent.click(screen.getByRole('button', { name: /^word2 translation2$/ }));
  await flushFrames();
  expect(Element.prototype.scrollIntoView).not.toHaveBeenCalled();
  expect(screen.getByRole('button', { name: /^word2 translation2$/ })).toHaveAttribute('aria-expanded', 'true');
  const saved = JSON.parse(localStorage.getItem(progressKey(courseStorageKey('library-view:v1:dictionary')))!);
  expect(saved).toMatchObject({ anchor: '', expanded: 'w2' });
});

it('retains the saved category while categories load and when their request fails', async () => {
  const key = progressKey(courseStorageKey('library-view:v1:dictionary'));
  localStorage.setItem(key, JSON.stringify({ category: 'nature', anchor: 'w1', expanded: 'w1', limit: 50 }));
  let reject!: (reason: Error) => void;
  vi.mocked(api.getCategories).mockReturnValueOnce(new Promise((_, fail) => { reject = fail; }));
  render(<Harness />); await screen.findByText('word1'); await flushFrames();
  expect(JSON.parse(localStorage.getItem(key)!)).toMatchObject({ category: 'nature', anchor: 'w1' });
  expect(Element.prototype.scrollIntoView).not.toHaveBeenCalled();
  await act(async () => reject(new Error('offline')));
  await flushFrames();
  expect(screen.getByRole('button', { name: /^word1 translation1$/ })).toHaveFocus();
  expect(JSON.parse(localStorage.getItem(key)!)).toMatchObject({ category: 'nature', anchor: '', expanded: 'w1' });
  expect(api.getWords).toHaveBeenCalledTimes(1);
});


it.each(['en-ru', 'cs-ru'] as const)('restores an all-at-once %s catalogue without categories or extra page requests', async course => {
  setRuntimeCourse(course);
  vi.mocked(api.getCategories).mockResolvedValue([]);
  vi.mocked(api.getWords).mockResolvedValue({ words, total: words.length });
  render(<Harness />);
  fireEvent.click(await screen.findByRole('button', { name: 'Показать ещё' }));
  await detailAndReturn(75);
  const row = await screen.findByRole('button', { name: /^word75 translation75/ });
  await flushFrames();
  expect(row).toHaveFocus();
  expect(row).toHaveAttribute('aria-expanded', 'true');
  expect(screen.queryByRole('combobox')).not.toBeInTheDocument();
  expect(screen.getByText('word99')).toBeInTheDocument();
  expect(screen.queryByText('word100')).not.toBeInTheDocument();
  expect(api.getWords).toHaveBeenCalledTimes(2);
  expect(vi.mocked(api.getWords).mock.calls.every(([params]) => params?.offset === 0)).toBe(true);
});

it('bounds malformed saved limits and enables the learned filter only for explicit 1', async () => {
  localStorage.setItem(progressKey(courseStorageKey('library-view:v1:dictionary')), JSON.stringify({ limit: -12.5, learned: 2 }));
  render(<Harness />);
  await screen.findByText('word49');
  expect(screen.queryByText('word50')).not.toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Выученные' })).toHaveAttribute('aria-pressed', 'false');
  expect(api.getWords).toHaveBeenCalledTimes(1);
});
