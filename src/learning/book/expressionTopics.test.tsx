import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { englishBook } from '../../data/books/en-ru';
import { expressionTopics, withExpressions } from '../../data/books/en-ru/expressions';
import { setRuntimeCourse } from '../../courses/activeCourse';
import { useGameStore } from '../../store/gameStore';
import { PracticeHub } from './PracticeHub';
import { readBookProgress } from './bookProgress';

const chapter = englishBook.chapters.find(ch => ch.id === 'en-11')!;
const weather = chapter.practice!.find(set => set.id === 'en-11-weather-forecast-expressions')!;
const travel = chapter.practice!.find(set => set.id === 'en-11-expressions')!;
function Harness() {
  const store = useGameStore();
  return <PracticeHub chapter={chapter} store={store} initialSet={weather.id} />;
}
beforeEach(() => {
  localStorage.clear(); setRuntimeCourse('en-ru');
  vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')));
});
afterEach(() => { cleanup(); vi.unstubAllGlobals(); });

it('opens the new topic directly and keeps unfinished answers separate when switching topics', () => {
  render(<Harness />);
  const weatherButton = screen.getByRole('button', { name: new RegExp(weather.title) });
  const travelButton = screen.getByRole('button', { name: /Фразы в контексте/ });
  expect(weatherButton).toHaveAttribute('aria-pressed', 'true');
  const firstWeather = () => within(screen.getByRole('group', { name: `1. ${weather.questions[0].prompt}` })).getByRole('textbox');
  fireEvent.change(firstWeather(), { target: { value: 'over' } });
  fireEvent.click(travelButton);
  expect(screen.queryByRole('group', { name: `1. ${weather.questions[0].prompt}` })).not.toBeInTheDocument();
  const firstTravel = () => within(screen.getByRole('group', { name: `1. ${travel.questions[0].prompt}` })).getByRole('textbox');
  expect(firstTravel()).toHaveValue('');
  fireEvent.change(firstTravel(), { target: { value: 'time' } });
  fireEvent.click(weatherButton);
  expect(firstWeather()).toHaveValue('over');
  fireEvent.click(travelButton);
  expect(firstTravel()).toHaveValue('time');
  const ids = Array.from(document.querySelectorAll('[id]'), node => node.id);
  expect(new Set(ids).size).toBe(ids.length);
  expect(readBookProgress().chapters['en-11']?.practice).toBeUndefined();
});

it('keeps every practice ID and question set stable when topic order changes', () => {
  const originalOrder = [...expressionTopics];
  const baseChapters = englishBook.chapters.map(ch => ({ ...ch, sections: ch.sections.slice(0, 5),
    practice: ch.practice?.filter(set => !set.id.endsWith('-expressions')) }));
  const before = withExpressions(baseChapters);
  try {
    expressionTopics.reverse();
    const after = withExpressions(baseChapters);
    for (const previous of before) {
      const current = after.find(ch => ch.id === previous.id)!;
      expect(current.practice).toHaveLength(previous.practice!.length);
      for (const set of previous.practice!) expect(current.practice!.find(item => item.id === set.id)).toEqual(set);
      for (const section of previous.sections) expect(current.sections.find(item => item.id === section.id)).toEqual(section);
    }
  } finally { expressionTopics.splice(0, expressionTopics.length, ...originalOrder); }
});
