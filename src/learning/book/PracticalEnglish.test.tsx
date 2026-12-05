import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { existsSync } from 'node:fs';
import { listeningLessons, milestones } from '../../data/books/en-ru/practical';
import { courseLessonText } from '../../data/books/courseLessonText';
import { readingLessons } from '../../data/books/en-ru/reading';
import { englishBook } from '../../data/books/en-ru';
import { englishCourse } from '../../courses/english';
import { chapterVocabulary } from './courseVocabulary';
import { LevelCheckpoint } from './PracticalEnglish';
import { readBookProgress } from './bookProgress';
import { coreChapters, examItems, examResult, masteryStatus, parseGoal } from './mastery';
import { canComplete, currentScenario, newAttempt } from './checkpoints';

beforeEach(() => localStorage.clear());
afterEach(cleanup);

describe('practical English', () => {
  it('ships every listening file and connects each vocabulary topic to the core course', () => {
    const clips = [...listeningLessons, ...milestones.flatMap(m => m.variants)];
    expect(new Set(clips.map(c => c.id)).size).toBe(15);
    for (const clip of clips) expect(existsSync('public/audio/en-practice/' + clip.id + '.mp3')).toBe(true);
    for (const chapter of englishBook.chapters) expect(existsSync('public/audio/en-practice/' + chapter.id + '.mp3')).toBe(true);
    for (const task of readingLessons) expect(task.options).toContain(task.answer);
    for (const lesson of englishCourse.lessons) {
      const copy = courseLessonText(englishCourse, lesson);
      expect(copy.intro.length).toBeGreaterThan(20);
      if (lesson.id === 'health') expect(copy.phrases).toHaveLength(3);
    }
    const topics = new Set(coreChapters.flatMap(chapterVocabulary));
    expect(topics).toEqual(new Set(englishCourse.lessons.map(l => l.id)));
    for (const m of milestones) for (const round of [0, 1]) {
      const attempt = newAttempt(round);
      const scenario = currentScenario(m, attempt);
      expect(canComplete(m, attempt)).toBe(false);
      expect(canComplete(m, { ...attempt, heard: true, reviewed: true, changeShown: true, details: scenario.details.map(d => d.accepts[0]), message: scenario.model, criteria: [true,true,true] })).toBe(true);
    }
  });
  it('resumes answers, requires the audio and rubric, and keeps earned credit during a new variant', () => {
    const level = milestones[0];
    const renderCheck = () => render(<LevelCheckpoint level={level} />);
    renderCheck();
    const [first, second] = level.variants;
    const writeDetails = (answers: string[]) => screen.getAllByRole('textbox').slice(0,answers.length).forEach((box,i) => fireEvent.change(box, { target: { value: answers[i] } }));
    writeDetails(first.details.map(d => d.accepts[0]));
    expect(screen.getByRole('button', { name: 'Проверить понимание' })).toBeDisabled();
    fireEvent.ended(document.querySelector('audio')!);
    cleanup(); renderCheck();
    fireEvent.click(screen.getByRole('button', { name: 'Проверить понимание' }));
    fireEvent.click(screen.getByRole('button', { name: 'Открыть реплику собеседника' }));
    fireEvent.change(document.querySelector('textarea')!, { target: { value: first.model } });
    expect(screen.getByRole('button', { name: 'Сохранить результат A1' })).toBeDisabled();
    screen.getAllByRole('checkbox').forEach(box => fireEvent.click(box));
    fireEvent.click(screen.getByRole('button', { name: 'Сохранить результат A1' }));
    expect(readBookProgress().goal?.checkpoints?.A1?.passedOn).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Потренироваться на другом варианте' }));
    expect(screen.getByRole('heading', { name: second.title })).toBeVisible();
    writeDetails(second.details.map(() => 'wrong'));
    fireEvent.ended(document.querySelector('audio')!);
    fireEvent.click(screen.getByRole('button', { name: 'Проверить понимание' }));
    expect(screen.getByRole('button', { name: 'Другой вариант' })).toBeVisible();
    expect(screen.queryByRole('button', { name: 'Открыть реплику собеседника' })).toBeNull();
    expect(readBookProgress().goal?.checkpoints?.A1?.passedOn).toBeTruthy();
    expect(readBookProgress('other-profile').goal).toBeUndefined();
  });
  it('keeps old 24-question attempts and their scores without marking new skills passed', () => {
    const order = Array.from({ length: 24 }, (_, i) => 'en-' + String(i + 1).padStart(2, '0') + '-a');
    const answers = order.map(id => examItems.get(id)!.answers[0]);
    const old = { order, answers };
    expect(parseGoal({ exam: { order, answers: answers.slice(0,8) } })?.exam?.answers).toHaveLength(8);
    expect(examResult({ order, answers: answers.map((a,i) => i < 19 ? a : '?') })?.passed).toBe(false);
    const goal = parseGoal({ exam: old, confirmedOn: '2026-01-01' });
    const status = masteryStatus({ chapters: {}, font: 18, goal }, new Set());
    expect(status).toMatchObject({ written: true, dialogue: true, complete: false });
    expect(goal?.checkpoints).toBeUndefined();
  });
});
