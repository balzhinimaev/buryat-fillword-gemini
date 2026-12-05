import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { existsSync } from 'node:fs';
import { appliedLessons } from '../../data/books/en-ru/applied';
import { listeningLessons, listeningVariations, milestones } from '../../data/books/en-ru/practical';
import type { GameStore } from '../../store/gameStore';
import { AppliedChapter } from './AppliedChapter';
import { LevelCheckpoint, ListeningPractice } from './PracticalEnglish';
import { blankRun, nextActivity, parseApplied, responseIssue, reviewDate } from './appliedProgress';
import { readBookProgress, type BookProgress } from './bookProgress';
import { canComplete, newAttempt, parseCheckpoints } from './checkpoints';
import { writingHints } from './writing';

const store = { state: {}, goBack: vi.fn() } as unknown as GameStore;
const typeReply = (value: string) => fireEvent.change(screen.getByRole('textbox'), { target: { value } });
const click = (name: string) => fireEvent.click(screen.getByRole('button', { name }));
beforeEach(() => {
  localStorage.clear();
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
});
afterEach(() => { cleanup(); vi.restoreAllMocks(); });

describe('practice in a new situation', () => {
  it('ships every branch with playable assets and an accepted final example', () => {
    const ids = new Set<string>();
    for (const lesson of appliedLessons) for (const v of lesson.versions) {
      ids.add(v.opening.id);
      for (const [i, path] of v.paths.entries()) {
        ids.add(path.reply.id); ids.add(path.closing.id);
        expect(responseIssue(v, { ...blankRun(), step: 2, path: i, responses: ['', '', path.finalModel] })).toEqual([]);
      }
    }
    expect(ids.size).toBe(16);
    for (const v of Object.values(listeningVariations)) if (v) ids.add(v.id);
    for (const id of ids) expect(existsSync('public/audio/en-practice/' + id + '.mp3'), id).toBe(true);
    const film = appliedLessons[0].versions[0];
    for (const time of ['2:30','two fifteen','three','2 am','half past two']) {
      expect(responseIssue(film, { ...blankRun(), step: 2, responses: ['', '', 'See you at the station at ' + time] })).toHaveLength(1);
    }
    for (const time of ['2pm','14:00','two o’clock']) {
      expect(responseIssue(film, { ...blankRun(), step: 2, responses: ['', '', 'See you at the station at ' + time] })).toEqual([]);
    }
  });

  it('continues the chosen conversation with its own reply, saves drafts and opens a different situation', () => {
    const lesson = appliedLessons[0], scenario = lesson.versions[0], path = scenario.paths[1];
    const open = () => render(<AppliedChapter lesson={lesson} store={store} />);
    open();
    fireEvent.click(screen.getByLabelText(scenario.options[0]));
    expect(screen.getByText(scenario.clue)).toBeVisible();
    expect(screen.queryByRole('textbox')).toBeNull();
    fireEvent.click(screen.getByLabelText(scenario.answer));
    fireEvent.click(screen.getByLabelText(path.intent));
    typeReply('How about Monday instead?');
    expect(screen.getByText(path.openingModel!)).toBeInTheDocument();
    click('Послушать ответ');
    expect(document.querySelector('audio')?.src).toContain(path.reply.id);
    typeReply('Where do you want to meet?');
    cleanup(); open();
    expect(screen.getByRole('textbox')).toHaveValue('Where do you want to meet?');
    click('Послушать ответ');
    typeReply('See you on Monday!');
    click('Проверить детали сообщения');
    expect(screen.getByText(path.facts[1].hint)).toBeVisible();
    typeReply(path.finalModel);
    click('Проверить детали сообщения');
    expect(screen.getByRole('heading', { name: 'Ситуация пройдена' })).toBeVisible();
    const snapshot = readBookProgress();
    const finished = snapshot.applied![lesson.id].first!.finishedAt!;
    expect(nextActivity(snapshot, reviewDate(finished) - 1)).toBeUndefined();
    expect(nextActivity(snapshot, reviewDate(finished))).toMatchObject({ chapter: lesson.id, target: 'transfer' });
    expect(readBookProgress('other-profile').applied).toBeUndefined();
    click('Открыть новую ситуацию');
    expect(document.querySelector('audio')?.src).toContain(lesson.versions[1].opening.id);
    fireEvent.click(screen.getByLabelText(lesson.versions[1].answer));
    expect(nextActivity(readBookProgress(), finished)).toMatchObject({ chapter: lesson.id, target: 'transfer' });
    cleanup(); open();
    expect(screen.getByRole('heading', { name: lesson.versions[1].title })).toBeVisible();
  });

  it('requires understanding the follow-up in both B1 news situations', () => {
    for (const scenario of appliedLessons[1].versions) {
      const path = scenario.paths[0], question = path.clarification!;
      const run = { ...blankRun(), step: 1 };
      run.responses[1] = path.questionModel;
      expect(responseIssue(scenario, { ...run, detail: question.options.find(o => o !== question.answer) })).toEqual([question.clue]);
      expect(responseIssue(scenario, { ...run, detail: question.answer })).toEqual([]);
    }
    expect(parseApplied({ 'talk-a2': { transfer: { ...blankRun(), step: 3 } } })).toEqual({});
    const progress: BookProgress = { chapters: {}, font: 18, goal: { checkpoints: { A2: { ...newAttempt(), heard: true, updatedAt: 12 } }, exam: { order: ['q'], answers: [], updatedAt: 11 } } };
    expect(nextActivity(progress)).toMatchObject({ chapter: 'en-14', target: 'resume-checkpoint' });
    progress.goal!.exam!.updatedAt = 13;
    expect(nextActivity(progress)?.label).toContain('зачёт');
  });

  it('resets the A1 listening choice and player when practising different details', () => {
    const first = listeningLessons[0], second = listeningVariations[first.id]!;
    render(<ListeningPractice lesson={first} />);
    fireEvent.ended(document.querySelector('audio')!);
    fireEvent.click(screen.getByLabelText(first.answer));
    click('Попробовать с другими деталями');
    expect(document.querySelector('audio')?.src).toContain(second.id);
    expect(screen.getByLabelText(second.answer)).toBeDisabled();
    fireEvent.ended(document.querySelector('audio')!);
    fireEvent.click(screen.getByLabelText(second.answer));
    expect(screen.getByRole('status')).toHaveTextContent(second.explain);
  });
});

describe('meaningful checkpoint feedback', () => {
  it('accepts a short factual reply, rejects filler and identifies the missing detail', () => {
    const level = milestones[1], scenario = level.variants[0];
    const valid = 'Train delayed. Leaving at 14:40 from platform five. Meet outside Leeds station.';
    const attempt = { ...newAttempt(), heard: true, reviewed: true, details: scenario.details.map(d => d.accepts[0]), changeShown: true, message: valid, criteria: [true,true,true] };
    expect(canComplete(level, attempt)).toBe(true);
    expect(writingHints(scenario.id, valid.replace('five', 'four'))).toEqual(['Укажите номер новой платформы.']);
    expect(writingHints(scenario.id, valid.replace('Leeds station','the shop'))).toHaveLength(1);
    expect(canComplete(level, { ...attempt, message: 'cat '.repeat(12) })).toBe(false);
    for (const milestone of milestones) for (const variant of milestone.variants) expect(writingHints(variant.id, 'cat dog').length).toBeGreaterThan(0);
    const historical = { ...attempt, message: 'Old accepted wording', submitted: true, passedOn: '2026-02-01' };
    expect(parseCheckpoints({ A2: historical })?.A2?.submitted).toBe(true);
  });

  it('keeps correct details, resumes the correction and waits for the learner to submit it', () => {
    const level = milestones[1], scenario = level.variants[0];
    const open = () => render(<LevelCheckpoint level={level} />);
    open();
    fireEvent.ended(document.querySelector('audio')!);
    screen.getAllByRole('textbox').forEach((box, i) => fireEvent.change(box, { target: { value: i === 2 ? '3' : scenario.details[i].accepts[0] } }));
    click('Проверить понимание');
    expect(screen.getByText(scenario.details[2].hint)).toBeVisible();
    expect(screen.getAllByRole('textbox')[0]).toHaveAttribute('readonly');
    fireEvent.change(screen.getAllByRole('textbox')[2], { target: { value: '5' } });
    cleanup(); open();
    expect(screen.queryByText('Обсудите ситуацию')).toBeNull();
    click('Проверить исправления');
    expect(screen.getByText('Обсудите ситуацию')).toBeVisible();
  });
});
