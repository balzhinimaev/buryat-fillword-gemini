import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { b2Units } from '../../../data/books/en-ru/b2';
import type { GameStore } from '../../../store/gameStore';
import { readBookProgress, saveBookProgress } from '../bookProgress';
import B2Lesson from './B2Lesson';
import { blank, lessons } from './progress';

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.restoreAllMocks();
  localStorage.clear();
});

it.each(lessons.filter((lesson) => lesson !== 'check'))(
  'opens %s practice without restoring its old countdown',
  (lesson) => {
    vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
    const unit = b2Units[0],
      key = unit.id + '.' + lesson;
    saveBookProgress((p) => ({
      ...p,
      b2: {
        activities: {
          [key]: {
            ...blank(),
            text: 'My saved draft.',
            timer: { remaining: 240, endsAt: Date.now() + 240000 },
          },
        },
      },
    }));
    const store = {
      state: { selectedBookChapter: 'b2-' + unit.id, selectedBookPractice: lesson },
    } as GameStore;
    render(<B2Lesson store={store} />);
    expect(screen.queryByRole('timer', { name: 'Оставшееся время' })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Запустить таймер' })).not.toBeInTheDocument();
    expect(readBookProgress().b2?.activities[key].timer).toBeUndefined();
    expect(readBookProgress().b2?.activities[key].text).toBe('My saved draft.');
    if (lesson === 'writing') expect(screen.getByRole('textbox')).toHaveValue('My saved draft.');
  },
);

it('keeps a paused module test timer and its draft in the same English profile and allows finishing after the deadline', () => {
  vi.useFakeTimers();
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
  vi.setSystemTime(new Date('2026-04-01T10:00:00Z'));
  const unit = b2Units[0];
  const store = {
    state: { selectedBookChapter: 'b2-' + unit.id, selectedBookPractice: 'check' },
  } as GameStore;
  saveBookProgress((p) => ({ ...p, chapters: { 'en-01': { best: 1 } } }));
  const click = (name: string) => fireEvent.click(screen.getByRole('button', { name }));
  const timer = () => screen.getByRole('timer', { name: 'Оставшееся время' });
  render(<B2Lesson store={store} />);
  click('Запустить таймер');
  act(() => vi.advanceTimersByTime(6000));
  click('Пауза');
  expect(timer()).toHaveTextContent('11:54');
  fireEvent.change(screen.getByRole('textbox'), { target: { value: unit.transfer.model } });
  cleanup();
  act(() => vi.advanceTimersByTime(30000));
  render(<B2Lesson store={store} />);
  expect(timer()).toHaveTextContent('11:54');
  expect(screen.getByRole('textbox')).toHaveValue(unit.transfer.model);
  click('Продолжить отсчёт');
  act(() => vi.advanceTimersByTime(720000));
  expect(timer()).toHaveTextContent('0:00');
  expect(readBookProgress().b2?.activities[unit.id + '.check'].submitted).toBe(false);
  unit.check.questions.forEach((question, i) => {
    const group = screen.getByRole('group', { name: i + 1 + '. ' + question.prompt });
    fireEvent.click(within(group).getByLabelText(question.answer));
  });
  click('Проверить результат');
  expect(screen.getByRole('heading', { name: 'Зачтено' })).toBeInTheDocument();
  expect(readBookProgress().chapters['en-01'].best).toBe(1);
  expect(readBookProgress('another-learner').b2).toBeUndefined();
});

it('opens the first pending final after all module checks are passed', () => {
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
  const activities = Object.fromEntries(
    b2Units.map((unit) => [
      unit.id + '.check',
      {
        ...blank(),
        submitted: true,
        passed: true,
        answers: unit.check.questions.map((question) => question.answer),
        text: unit.transfer.model,
      },
    ]),
  );
  saveBookProgress((p) => ({ ...p, b2: { activities } }));
  const open = vi.fn();
  const store = {
    state: { selectedBookChapter: 'b2-' + b2Units[0].id, selectedBookPractice: 'check' },
    navigateToBookChapter: open,
  } as unknown as GameStore;
  render(<B2Lesson store={store} />);
  fireEvent.click(screen.getByRole('button', { name: 'Финал B2 · Чтение' }));
  expect(open).toHaveBeenCalledWith('b2-final', 'reading');
});
