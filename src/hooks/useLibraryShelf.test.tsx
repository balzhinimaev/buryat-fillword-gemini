import { act, cleanup, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { setRuntimeCourse } from '../courses/activeCourse';
import { courseStorageKey } from '../services/courseStorage';
import { notifyOwnerChange, progressKey } from '../services/progressStorage';
import { useLibraryShelf } from './useLibraryShelf';

beforeEach(() => { localStorage.clear(); notifyOwnerChange(); setRuntimeCourse('en-ru'); });
afterEach(() => { cleanup(); vi.restoreAllMocks(); });

it('retains shelves after remount and isolates both course and account switches', () => {
  const first = renderHook(() => useLibraryShelf('fillwords'));
  act(() => first.result.current.toggleSaved('bus-stop'));
  act(() => first.result.current.remember('bus-stop'));
  first.unmount();
  const next = renderHook(() => useLibraryShelf('fillwords'));
  expect(next.result.current.saved).toEqual(['bus-stop']);
  expect(next.result.current.recent).toEqual(['bus-stop']);
  act(() => { setRuntimeCourse('cs-ru'); next.rerender(); });
  expect(next.result.current.saved).toEqual([]);
  act(() => next.result.current.toggleSaved('czech-topic'));
  act(() => { setRuntimeCourse('en-ru'); next.rerender(); });
  expect(next.result.current.saved).toEqual(['bus-stop']);
  const token = `header.${btoa(JSON.stringify({ sub: 'shelf-reader' }))}.signature`;
  act(() => {
    localStorage.setItem('auth_tokens', JSON.stringify({ access_token: token }));
    setRuntimeCourse('en-ru'); notifyOwnerChange(token);
  });
  expect(next.result.current.saved).toEqual([]);
  expect(next.result.current.recent).toEqual([]);
  act(() => next.result.current.toggleSaved('pencil-case'));
  act(() => {
    localStorage.removeItem('auth_tokens'); setRuntimeCourse('en-ru'); notifyOwnerChange();
  });
  expect(next.result.current.saved).toEqual(['bus-stop']);
  expect(next.result.current.recent).toEqual(['bus-stop']);
});

it('bounds recents and moves reopened items to the front without duplicates', () => {
  const { result } = renderHook(() => useLibraryShelf('book-topics'));
  for (let n = 0; n < 30; n++) act(() => result.current.remember('section-' + n));
  expect(result.current.recent).toHaveLength(24);
  expect(result.current.recent.at(-1)).toBe('section-6');
  act(() => result.current.remember('section-10'));
  expect(result.current.recent[0]).toBe('section-10');
  expect(new Set(result.current.recent).size).toBe(24);
});

it('recovers corrupt shelf data and stays usable when storage writes fail', () => {
  localStorage.setItem(progressKey(courseStorageKey('library-view:v1:shelf:fillwords')),
    JSON.stringify({ saved: '{broken', recent: JSON.stringify([null, 'bus-stop', 9, 'bus-stop', '']) }));
  const { result } = renderHook(() => useLibraryShelf('fillwords'));
  expect(result.current.saved).toEqual([]);
  expect(result.current.recent).toEqual(['bus-stop']);
  vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('Storage full'); });
  act(() => result.current.toggleSaved('bus-stop'));
  expect(result.current.saved).toEqual(['bus-stop']);
  act(() => result.current.remember('pencil-case'));
  expect(result.current.recent).toEqual(['pencil-case', 'bus-stop']);
});
