import { act, cleanup, renderHook } from '@testing-library/react';
import { afterEach, expect, it } from 'vitest';
import { useGameStore } from './gameStore';
import { setRuntimeCourse } from '../courses/activeCourse';

afterEach(() => { cleanup(); localStorage.clear(); setRuntimeCourse('bua-ru'); });
it('unwinds A → B → C exactly once to the dictionary and original word context', () => {
  const { result } = renderHook(useGameStore);
  act(() => result.current.navigate('dictionary'));
  for (const id of ['A', 'B', 'C', 'C']) act(() => result.current.navigateToWord(id));
  expect(result.current.state.screenHistory).toEqual(['menu', 'dictionary', 'wordDetail', 'wordDetail']);
  for (const id of ['B', 'A', null]) {
    act(() => result.current.goBack());
    expect(result.current.state.selectedWordId).toBe(id);
    expect(result.current.state.currentScreen).toBe(id ? 'wordDetail' : 'dictionary');
  }
  act(() => result.current.goBack());
  expect(result.current.state.currentScreen).toBe('menu');
  expect(result.current.state.wordHistory).toEqual([]);
});
it('preserves cycles and non-dictionary sources, including screen replacement', () => {
  const { result } = renderHook(useGameStore);
  act(() => result.current.navigate('profile'));
  for (const id of ['A', 'B', 'A']) act(() => result.current.navigateToWord(id));
  act(() => result.current.navigateToLoreArticle('lore'));
  act(() => result.current.replaceScreen('wordDetail'));
  expect(result.current.state.selectedWordId).toBe('A');
  for (const id of ['B', 'A', null]) {
    act(() => result.current.goBack());
    expect(result.current.state.selectedWordId).toBe(id);
  }
  expect(result.current.state.currentScreen).toBe('profile');
});
it('keeps screen detours and menu/reset stacks aligned', () => {
  const { result } = renderHook(useGameStore);
  act(() => result.current.navigateToWord('A'));
  act(() => result.current.navigate('settings'));
  act(() => result.current.goBack());
  expect(result.current.state).toMatchObject({ currentScreen: 'wordDetail', selectedWordId: 'A' });
  act(() => result.current.navigate('menu'));
  expect(result.current.state.wordHistory).toEqual([]);
  act(() => result.current.navigateToWord('B'));
  act(() => result.current.resetProgress());
  expect(result.current.state).toMatchObject({ screenHistory: [], wordHistory: [], selectedWordId: null });
});
it('does not persist or restore word history across owner/course remounts', () => {
  const view = renderHook(useGameStore);
  act(() => view.result.current.navigateToWord('A'));
  act(() => view.result.current.navigateToWord('B'));
  expect(Object.values(localStorage).some(value => value.includes('wordHistory'))).toBe(false);
  view.unmount();
  localStorage.setItem('auth_tokens', JSON.stringify({ access_token: `x.${btoa(JSON.stringify({sub:'other'}))}.x` }));
  setRuntimeCourse('en-ru');
  const next = renderHook(useGameStore);
  expect(next.result.current.state).toMatchObject({ currentScreen: 'menu', screenHistory: [], wordHistory: [], selectedWordId: null });
  next.unmount();
  localStorage.removeItem('auth_tokens'); setRuntimeCourse('bua-ru');
  const original = renderHook(useGameStore);
  expect(original.result.current.state).toMatchObject({ currentScreen: 'menu', screenHistory: [], wordHistory: [] });
  act(() => original.result.current.goBack());
  expect(original.result.current.state.selectedWordId).toBeNull();
});

it('restores word context across A → lore → B and replacement pops', () => {
  const { result } = renderHook(useGameStore);
  act(() => result.current.navigate('dictionary'));
  act(() => result.current.navigateToWord('A'));
  act(() => result.current.navigateToLoreArticle('lore'));
  act(() => result.current.navigateToWord('B'));
  expect(result.current.state.screenHistory).toEqual(['menu', 'dictionary', 'wordDetail', 'loreArticle']);
  expect(result.current.state.wordHistory).toEqual([null, null, 'A', 'A']);
  act(() => result.current.goBack());
  expect(result.current.state).toMatchObject({ currentScreen: 'loreArticle', selectedWordId: 'A' });
  act(() => result.current.goBack());
  expect(result.current.state).toMatchObject({ currentScreen: 'wordDetail', selectedWordId: 'A' });
  act(() => result.current.navigateToWord('B'));
  act(() => result.current.replaceScreen('wordDetail'));
  expect(result.current.state).toMatchObject({ selectedWordId: 'A', screenHistory: ['menu', 'dictionary'], wordHistory: [null, null] });
  act(() => result.current.goBack());
  expect(result.current.state).toMatchObject({ currentScreen: 'dictionary', selectedWordId: null });
});
