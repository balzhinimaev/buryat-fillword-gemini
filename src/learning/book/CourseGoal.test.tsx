import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { setRuntimeCourse } from '../../courses/activeCourse';
import { englishCourse } from '../../courses/english';
import { englishBook } from '../../data/books/en-ru';
import { saveQuizResult } from '../../services/textbook';
import { ThemeProvider } from '../../theme/ThemeContext';
import EnglishBookScreen from './EnglishBookScreen';
import { appliedLessons } from '../../data/books/en-ru/applied';
import { useGameStore, type GameStore } from '../../store/gameStore';
import { readBookProgress, saveBookProgress } from './bookProgress';
import { createExam, examItems, examMinimum, examResult, masteryStatus, mixedSets, parseGoal } from './mastery';
import { milestones } from '../../data/books/en-ru/practical';
import { newAttempt } from './checkpoints';
import { CourseGoal } from './CourseGoal';

function GoalFlow() {
  const store = useGameStore();
  if (['courseGoal', 'bookChapter'].includes(store.state.currentScreen)) return <EnglishBookScreen store={store} />;
  return <button onClick={() => store.navigate('courseGoal')}>Мой прогресс</button>;
}
const store = { navigateToBookChapter: vi.fn(), navigateToTextbookUnit: vi.fn(), goBack: vi.fn() } as unknown as GameStore;
beforeEach(() => {
  localStorage.clear(); setRuntimeCourse('en-ru');
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
});
afterEach(() => { cleanup(); vi.restoreAllMocks(); });
function prepare() {
  saveBookProgress(p => ({ ...p, chapters: Object.fromEntries(englishBook.chapters.map(ch => [ch.id, {
    best: .8, practice: Object.fromEntries((ch.practice ?? []).map(set => [set.id, { best: .8 }])),
  }])) }));
  saveBookProgress(p => ({ ...p, goal: { checkpoints: Object.fromEntries(milestones.map(m => {
    const scenario = m.variants[0];
    return [m.level, { ...newAttempt(), heard: true, reviewed: true, changeShown: true, message: scenario.model, submitted: true,
      details: scenario.details.map(d => d.accepts[0]), criteria: [true, true, true], passedOn: '2026-01-01' }];
  })) } }));
  englishCourse.lessons.forEach(lesson => saveQuizResult(lesson.id, 5, 6));
}

describe('English course progress', () => {
  it('only credits passed assessments and opens the recommended check', () => {
    saveBookProgress(p => ({ ...p, chapters: Object.fromEntries(englishBook.chapters.map(ch => [ch.id, { read: true, best: .6 }])) }));
    render(<CourseGoal store={store} />);
    expect(screen.getByText('Пройдено проверок: 0 из 64')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Открыть занятие' }));
    expect(store.navigateToBookChapter).toHaveBeenCalledWith('en-01', 'base');
    expect(screen.queryByRole('button', { name: 'Начать зачёт' })).toBeNull();
  });

  it('credits course and level checks, saves the exam between visits and credits the independently graded dialogue', () => {
    prepare();
    saveQuizResult('family', 0, 6);
    render(<CourseGoal store={store} />);
    expect(screen.getByText('Пройдено проверок: 50 из 64')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Начать зачёт' }));
    function answer(i: number) {
      const exam = readBookProgress().goal!.exam!;
      const item = examItems.get(exam.order[i])!;
      fireEvent.change(within(screen.getByRole('region', {name:'Письменный зачёт'})).getByRole('textbox'), { target: { value: i < examMinimum ? item.answers[0] : 'ошибка' } });
      fireEvent.click(screen.getByRole('button', { name: i === 21 ? 'Завершить зачёт' : 'Принять ответ' }));
    }
    fireEvent.change(within(screen.getByRole('region', {name:'Письменный зачёт'})).getByRole('textbox'), { target: { value: 'unfinished answer' } });
    cleanup(); render(<CourseGoal store={store} />);
    expect(within(screen.getByRole('region', {name:'Письменный зачёт'})).getByRole('textbox')).toHaveValue('unfinished answer');
    answer(0); cleanup(); render(<CourseGoal store={store} />);
    expect(screen.getByText('Задание 2 из 22')).toBeInTheDocument();
    cleanup();
    const exam = readBookProgress().goal!.exam!;
    const answers = exam.order.slice(0, -1).map((id, i) => i < examMinimum ? examItems.get(id)!.answers[0] : 'ошибка');
    saveBookProgress(p => ({ ...p, goal: { ...p.goal, exam: { ...exam, answers } } }));
    render(<ThemeProvider themeId="light"><GoalFlow /></ThemeProvider>);
    const click = (name: string) => fireEvent.click(screen.getByRole('button', { name }));
    const reply = (value: string) => fireEvent.change(screen.getByRole('textbox'), { target: { value } });
    click('Мой прогресс');
    answer(21);
    expect(screen.getByText('Зачёт сдан · 18 из 22')).toBeInTheDocument();
    expect(screen.getByText('Пройдено проверок: 51 из 64')).toBeInTheDocument();
    click('Начать диалог');
    const scene = appliedLessons.find(lesson => lesson.id === 'talk-a2')!.versions[0];
    const branch = scene.paths[0];
    fireEvent.click(screen.getByLabelText(scene.answer));
    reply(scene.model);
    click('Послушать ответ');
    reply(branch.questionModel);
    click('Послушать ответ');
    reply('Let us meet somewhere.');
    click('Проверить детали сообщения');
    expect(readBookProgress().applied?.['talk-a2']?.first?.finishedAt).toBeUndefined();
    reply(branch.finalModel);
    click('Проверить детали сообщения');
    click('Посмотреть прогресс курса');
    expect(screen.getByText('Пройдено проверок: 52 из 64')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Ступень B1 освоена' })).toBeInTheDocument();
    expect(readBookProgress().goal?.confirmedOn).toBeUndefined();
    cleanup(); render(<CourseGoal store={store} />);
    expect(screen.getByRole('heading', { name: 'Ступень B1 освоена' })).toBeInTheDocument();
  });

  it('covers every core chapter, changes every prompt on retry and validates stored attempts', () => {
    const exam = createExam();
    const retry = createExam(exam);
    expect(retry.order.some(id => exam.order.includes(id))).toBe(false);
    expect(new Set(exam.order.map(id => examItems.get(id)?.chapter)).size).toBe(22);
    expect(examResult(exam)).toBeUndefined();
    expect(parseGoal({ exam, reward: 'private note' })).toEqual({ exam });
    exam.answers = exam.order.map((id, i) => i < examMinimum - 1 ? examItems.get(id)!.answers[0] : '???');
    expect(examResult(exam)).toMatchObject({ passed: false, score: 17 });
    expect(parseGoal({ exam, confirmedOn: new Date().toISOString() })?.confirmedOn).toBeUndefined();
    expect(parseGoal({ exam: { ...exam, order: exam.order.map(() => exam.order[0]) } })?.exam).toBeUndefined();
    prepare();
    const snapshot = readBookProgress();
    const words = new Set(englishCourse.lessons.map(lesson => lesson.id));
    expect(masteryStatus(snapshot, new Set()).ready).toBe(false);
    const set = mixedSets[0];
    delete snapshot.chapters[set.chapter].practice![set.set.id];
    expect(masteryStatus(snapshot, words).ready).toBe(false);
  });
});
