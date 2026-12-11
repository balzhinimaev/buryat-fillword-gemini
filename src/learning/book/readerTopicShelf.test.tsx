import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { setRuntimeCourse } from '../../courses/activeCourse';
import { englishBook } from '../../data/books/en-ru';
import { useGameStore } from '../../store/gameStore';
import { ThemeProvider } from '../../theme/ThemeContext';
import { readBookProgress, saveBookProgress } from './bookProgress';
import EnglishBookScreen from './EnglishBookScreen';

function Flow() {
  const store = useGameStore();
  return store.state.currentScreen === 'menu'
    ? <button onClick={() => store.navigate('textbook')}>Открыть самоучитель</button>
    : <EnglishBookScreen store={store} />;
}

const open = () => {
  render(<ThemeProvider themeId="light"><Flow /></ThemeProvider>);
  fireEvent.click(screen.getByRole('button', { name: 'Открыть самоучитель' }));
};

beforeEach(() => {
  localStorage.clear();
  setRuntimeCourse('en-ru');
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
  vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')));
});
afterEach(() => { cleanup(); vi.restoreAllMocks(); vi.unstubAllGlobals(); });

it('saves and removes a topic in the reader, syncing the catalog without changing chapter bookmarks or results', async () => {
  const chapter = englishBook.chapters[0];
  const section = chapter.sections[0];
  saveBookProgress(progress => ({ ...progress, chapters: { [chapter.id]: {
    read: false, bookmark: true, best: .8, latest: .6, wrong: [chapter.questions[0].id],
    practice: { [chapter.practice![0].id]: { best: .9, latest: .7, wrong: [chapter.practice![0].questions[0].id] } },
  } } }));
  open();
  fireEvent.click(screen.getByRole('button', { name: 'Темы' }));
  fireEvent.click(screen.getByRole('button', { name: 'Открыть тему: ' + section.title }));
  await waitFor(() => expect(document.getElementById(section.id)).toHaveFocus());
  const before = readBookProgress();
  const save = screen.getByRole('button', { name: 'Отложить тему: ' + section.title });
  expect(save).toHaveAttribute('aria-pressed', 'false');
  save.focus();
  fireEvent.click(save);
  expect(screen.getByRole('button', { name: 'Убрать из отложенных: ' + section.title })).toHaveAttribute('aria-pressed', 'true');
  expect(save).toHaveFocus();
  expect(screen.getByRole('button', { name: 'Отложить тему: ' + chapter.sections[1].title })).toHaveAttribute('aria-pressed', 'false');
  expect(readBookProgress()).toEqual(before);

  fireEvent.click(screen.getByRole('button', { name: 'К оглавлению' }));
  fireEvent.click(within(screen.getByRole('group', { name: 'Подборка тем' })).getByRole('button', { name: 'На потом' }));
  cleanup();
  open();
  expect(document.querySelectorAll('.book-topic-card')).toHaveLength(1);
  fireEvent.click(screen.getByRole('button', { name: 'Открыть тему: ' + section.title }));
  const remove = screen.getByRole('button', { name: 'Убрать из отложенных: ' + section.title });
  expect(remove).toHaveAttribute('aria-pressed', 'true');
  fireEvent.click(remove);
  expect(screen.getByRole('button', { name: 'Отложить тему: ' + section.title })).toHaveAttribute('aria-pressed', 'false');
  expect(screen.getByRole('button', { name: 'Убрать закладку' })).toHaveAttribute('aria-pressed', 'true');
  expect(readBookProgress().chapters).toEqual(before.chapters);

  fireEvent.click(screen.getByRole('button', { name: 'К оглавлению' }));
  expect(screen.queryByRole('button', { name: 'Открыть тему: ' + section.title })).not.toBeInTheDocument();
  expect(screen.getByText(/Отложенных тем пока нет/)).toBeInTheDocument();
  await waitFor(() => expect(screen.getByRole('searchbox')).toHaveFocus());
  expect(readBookProgress().chapters).toEqual(before.chapters);
});
