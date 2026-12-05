import type { GameStore } from '../../store/gameStore';
import { activeCourseId } from '../../courses/activeCourse';
import { useTheme } from '../../theme/ThemeContext';
import { useBookProgress } from './bookProgress';
import { englishBook } from '../../data/books/en-ru';
import { appliedLessons } from '../../data/books/en-ru/applied';
import { AppliedChapter } from './AppliedChapter';
import { BookAudio } from './BookAudio';
import { BookHome } from './BookHome';
import { CourseGoal } from './CourseGoal';
import { BookChapter } from './BookChapter';
import B2Lesson from './b2/B2Lesson';
import { b2Units } from '../../data/books/en-ru/b2';
import './book.css';
import './b2/b2.css';
export default function EnglishBookScreen({ store }: { store: GameStore }) {
  const { isDark, themeId } = useTheme();
  const { owner } = useBookProgress();
  const chapter = englishBook.chapters.find(ch => ch.id === store.state.selectedBookChapter);
  const b2 = store.state.selectedBookChapter === 'b2-final' || b2Units.some(u => 'b2-' + u.id === store.state.selectedBookChapter);
  const applied = appliedLessons.find(l => l.id === store.state.selectedBookChapter);
  if (activeCourseId() !== 'en-ru') return <div className="english-book" data-book-theme={themeId} data-tone={isDark ? 'dark' : 'light'}><main className="book-layout"><h1>Самоучитель английского</h1><p>Эта книга доступна в английском курсе.</p><button type="button" className="book-button" onClick={() => store.replaceScreen('menu')}>К моим курсам</button></main></div>;
  return <div className="english-book" data-book-theme={themeId} data-tone={isDark ? 'dark' : 'light'}>{store.state.currentScreen === 'bookAudio' ? <BookAudio key={owner} store={store} /> : store.state.currentScreen === 'courseGoal' ? <CourseGoal key={owner} store={store} /> : store.state.currentScreen === 'bookChapter' && b2 ? <B2Lesson key={owner + store.state.selectedBookChapter + store.state.selectedBookPractice} store={store} /> : store.state.currentScreen === 'bookChapter' && applied
    ? <AppliedChapter key={owner + applied.id} lesson={applied} store={store} /> : store.state.currentScreen === 'bookChapter' && chapter
    ? <BookChapter key={`${owner}:${chapter.id}`} chapter={chapter} store={store} />
    : <BookHome key={owner} store={store} />}</div>;
}
