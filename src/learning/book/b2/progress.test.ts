import { describe, expect, it } from 'vitest';
import { existsSync, statSync } from 'node:fs';
import { b2Units } from '../../../data/books/en-ru/b2';
import {
  finalReading,
  finalListening,
  finalWriting,
  finalSpeaking,
} from '../../../data/books/en-ru/b2/finals';
import {
  assessment,
  b2Status,
  blank,
  grade,
  nextB2,
  overall,
  parseB2,
  questionsFor,
  skills,
  type Attempt,
} from './progress';
import { b2TestSeconds, parseTimer, stopped, timeLeft } from '../timing';

describe('B2 inside the English book', () => {
  it('accepts the authored models, withholds credit for missing facts and offers genuinely different retakes', () => {
    expect(b2Units).toHaveLength(8);
    for (const unit of b2Units) {
      expect(grade(unit, 'writing', { ...blank(), text: unit.writing.model }).passed, unit.id).toBe(true);
      const answers = unit.fork.outcomes.map((i) => unit.fork.actions[i]);
      expect(grade(unit, 'speaking', { ...blank(), answers, text: unit.fork.line }).passed, unit.id).toBe(
        false,
      );
      expect(grade(unit, 'speaking', { ...blank(), answers, text: unit.fork.clarify }).passed, unit.id).toBe(
        true,
      );
      expect(
        grade(unit, 'speaking', { ...blank(), answers: [...answers].reverse(), text: unit.fork.clarify })
          .passed,
        unit.id,
      ).toBe(false);
      expect(assessment(unit, 0).check.text).not.toBe(assessment(unit, 1).check.text);
      for (const round of [0, 1]) {
        const { check, transfer } = assessment(unit, round);
        expect(check.questions).toHaveLength(4);
        const run = { ...blank(round), text: transfer.model, answers: check.questions.map((q) => q.answer) };
        expect(grade(unit, 'check', run).passed, unit.id).toBe(true);
        expect(
          grade(unit, 'check', {
            ...run,
            text: 'I think we should consider that different people might choose something else instead.',
          }).passed,
          unit.id,
        ).toBe(false);
        for (const q of check.questions) expect(new Set(q.options).size).toBe(3);
      }
    }
  });

  it('retains the selected quotation, checks all four finals and ignores unearned credit on reload', () => {
    const [unit] = b2Units;
    const quotation = unit.fork.clarify;
    const run = {
      ...blank(),
      answers: unit.fork.outcomes.map((i) => unit.fork.actions[i]),
      text: 'One source is enough? No. ' + quotation,
      submitted: true,
      passed: true,
    };
    expect(grade(unit, 'speaking', run).passed).toBe(false);
    expect(grade(unit, 'speaking', { ...run, citation: quotation }).passed).toBe(true);
    expect(
      parseB2({
        activities: {
          'evidence.speaking': { ...run, citation: 'invented' },
          'final.reading': { ...blank(), submitted: true, passed: true },
        },
      })?.activities['evidence.speaking'].passed,
    ).toBe(false);
    const activities: Record<string, Attempt> = {};
    for (const u of b2Units)
      activities[u.id + '.check'] = {
        ...blank(),
        answers: u.check.questions.map((q) => q.answer),
        text: u.transfer.model,
        submitted: true,
        passed: true,
      };
    expect(b2Status(parseB2({ activities }))).toMatchObject({ modules: 8, ready: true, complete: false });
    for (const round of [0, 1]) {
      expect(finalReading[round].questions).toHaveLength(4);
      expect(finalListening[round].questions).toHaveLength(4);
      for (const exam of ['reading', 'listening'] as const) {
        const qs = questionsFor(undefined, exam, round);
        const run = {
          ...blank(round),
          heard: exam === 'listening',
          answers: qs.slice(0, 3).map((q) => q.answer),
        };
        expect(grade(undefined, exam, run).passed).toBe(true);
        if (exam === 'listening') expect(grade(undefined, exam, { ...run, heard: false }).passed).toBe(false);
        activities['final.' + exam] = { ...run, submitted: true, passed: true };
      }
      const written = { ...blank(round), text: finalWriting[round].model };
      expect(grade(undefined, 'writing', written).passed).toBe(true);
      expect(
        grade(undefined, 'writing', { ...written, text: 'I suggest it.' }).rubric?.every(
          (c) => c.score >= 0 && c.score <= 3,
        ),
      ).toBe(true);
      activities['final.writing'] = { ...written, submitted: true, passed: true };
      expect(finalSpeaking[round].routes.every((r) => r.questions.length === 2)).toBe(true);
    }
    const progress = parseB2({ activities })!;
    expect(nextB2(progress)).toBe('final.speaking');
    expect(b2Status(progress).count).toBe(11);
    expect(overall({ count: 52, total: 52 }, b2Status(progress))).toBe(98);
    expect(grade(undefined, 'speaking', { ...blank(), text: quotation }).passed).toBe(false);
    expect(skills).toHaveLength(4);
  });

  it('ships every listening source, repair and follow-up with the local English speech model', () => {
    const clips = [
      ...b2Units.flatMap((u) => ['listen', 'fork', 'repair'].map((type) => u.id + '-' + type)),
      ...[0, 1].flatMap((form) => [
        'listening-' + form,
        ...[0, 1].flatMap((route) => [0, 1].map((q) => 'oral-' + [form, route, q].join('-'))),
      ]),
    ];
    expect(new Set(clips).size).toBe(34);
    for (const clip of clips)
      expect(statSync('public/audio/en-practice/b2/' + clip + '.mp3').size).toBeGreaterThan(1000);
    expect(existsSync('public/speech/en-us/model.tar.gz')).toBe(true);
  });

  it('restores a running deadline without granting time on reload, freezes on pause and preserves expiry', () => {
    const limit = 35 * 60,
      now = 100000;
    expect(b2TestSeconds('writing', true)).toBe(limit);
    const active = { remaining: limit, endsAt: now + limit * 1000 };
    expect(timeLeft(active, limit, now + 1200)).toEqual(limit - 1);
    const paused = stopped(active, limit, now + 1200);
    expect(timeLeft(paused, limit, now + 500000)).toEqual(limit - 1);
    const restored = parseB2({
      activities: { 'final.writing': { ...blank(), timer: active, text: 'unfinished' } },
    })!;
    expect(timeLeft(restored.activities['final.writing'].timer, limit, active.endsAt + 1)).toBe(0);
    expect(restored.activities['final.writing'].text).toBe('unfinished');
    expect(parseTimer({ remaining: -2 }, limit)).toBeUndefined();
  });
});
