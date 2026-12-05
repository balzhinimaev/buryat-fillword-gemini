import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import type { GameStore } from '../../store/gameStore';
import { BookAudio } from './BookAudio';
import { saveBookProgress } from './bookProgress';

class VoiceWorker extends EventTarget {
  postMessage = vi.fn();
  terminate = vi.fn();
}
let workers: VoiceWorker[];
const store = { state: { screenHistory: ['bookChapter'] }, goBack: vi.fn() } as unknown as GameStore;
const click = (name: string) => fireEvent.click(screen.getByRole('button', { name }));
beforeEach(() => {
  localStorage.clear();
  workers = [];
  vi.stubGlobal(
    'Worker',
    class extends VoiceWorker {
      constructor() {
        super();
        workers.push(this);
      }
    },
  );
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
  vi.stubGlobal(
    'URL',
    class extends URL {
      static createObjectURL = vi.fn(() => 'blob:recording');
      static revokeObjectURL = vi.fn();
    },
  );
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

it('edits examples from the reading position, generates on demand and invalidates a changed recording', () => {
  saveBookProgress(p => ({ ...p, last: 'en-01', chapters: { 'en-01': { section: 'en-01-s2' } } }));
  const { unmount } = render(<BookAudio store={store} />);
  expect(screen.getByRole('combobox', { name: 'Материал' })).toHaveValue('en-01-s2');
  click('Изменить текст');
  const input = screen.getByRole('textbox');
  expect(input).toHaveValue('teacher\nabout');
  fireEvent.change(input, { target: { value: 'Could I have a window seat?' } });
  expect(workers).toHaveLength(0);
  click('Создать аудио');
  expect(workers[0].postMessage).toHaveBeenCalledWith({
    text: 'Could I have a window seat?',
    voice: 'slt',
    slow: false,
  });
  act(() => {
    workers[0].dispatchEvent(new MessageEvent('message', { data: new Blob(['wav']) }));
  });
  expect(screen.getByRole('link', { name: 'Скачать WAV' })).toHaveAttribute('href', 'blob:recording');
  fireEvent.change(screen.getByRole('combobox', { name: 'Темп речи' }), { target: { value: 'slow' } });
  expect(screen.queryByRole('link', { name: 'Скачать WAV' })).toBeNull();
  unmount();
  expect(URL.revokeObjectURL).toHaveBeenCalledWith('blob:recording');
  expect(workers[0].terminate).toHaveBeenCalled();
});

it('opens audio in the selected level, keeps the original chapter numbers and allows switching levels', () => {
  saveBookProgress(p => ({ ...p, level: 'B2', last: 'en-20', lastByLevel: { B2: 'en-26' } }));
  render(<BookAudio store={{ ...store, state: { ...store.state, screenHistory: ['textbook'] } }} />);
  const chapter = screen.getByRole('combobox', { name: 'Глава' });
  const level = screen.getByRole('combobox', { name: 'Уровень' });
  expect(level).toHaveValue('B2');
  expect(chapter).toHaveValue('en-26');
  expect(screen.getAllByRole('option', { name: /^26\./ })).toHaveLength(1);
  fireEvent.change(level, { target: { value: 'A1' } });
  expect(chapter).toHaveValue('en-01');
  expect(screen.queryByRole('option', { name: /^26\./ })).toBeNull();
  expect(screen.getByRole('combobox', { name: 'Материал' })).toHaveValue('en-01-s1');
});

it('cancels work, ignores a late result and lets a failed synthesis be retried', () => {
  render(<BookAudio store={store} />);
  click('Свой текст');
  expect(screen.getByRole('button', { name: 'Создать аудио' })).toBeDisabled();
  fireEvent.change(screen.getByRole('textbox'), { target: { value: 'Good morning.' } });
  click('Создать аудио');
  click('Отменить');
  expect(workers[0].terminate).toHaveBeenCalled();
  act(() => {
    workers[0].dispatchEvent(new MessageEvent('message', { data: new Blob() }));
  });
  expect(screen.queryByRole('link')).toBeNull();
  click('Создать аудио');
  act(() => {
    workers[1].dispatchEvent(new Event('error'));
  });
  expect(screen.getByRole('alert')).toHaveTextContent('Не удалось создать аудио');
  click('Создать аудио');
  expect(workers).toHaveLength(3);
  expect(screen.getByRole('textbox')).toHaveValue('Good morning.');
});
