import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { englishBook } from '../../data/books/en-ru';
import { GrammarPractice } from './GrammarPractice';
import type { BookQuestion } from './model';
import { PracticeRuleReview } from './PracticeRuleReview';

const chapter = englishBook.chapters[0];
const rule = chapter.sections.find(section => section.table)!;
const otherChapter = englishBook.chapters[1];
const otherRule = otherChapter.sections[2];
const panelFor = (button: HTMLElement) => {
  const id = button.getAttribute('aria-controls');
  expect(id).toBeTruthy();
  const panel = document.getElementById(id!);
  expect(panel).not.toBeNull();
  return panel!;
};

afterEach(() => { cleanup(); vi.restoreAllMocks(); });

describe('inline practice rule review', () => {
  it('shows the complete referenced rule and returns focus after closing or Escape', () => {
    render(<PracticeRuleReview sectionIds={[rule.id, 'missing-rule', otherRule.id]} />);
    expect(screen.getAllByRole('button')).toHaveLength(2);
    const first = screen.getByRole('button', { name: rule.title });
    const second = screen.getByRole('button', { name: otherRule.title });
    expect(first).toHaveAttribute('aria-expanded', 'false');
    expect(second).toHaveAttribute('aria-expanded', 'false');

    fireEvent.click(first);
    const panel = panelFor(first);
    expect(first).toHaveAttribute('aria-expanded', 'true');
    expect(panel).toHaveAccessibleName(rule.title);
    expect(within(panel).getByRole('heading', { name: rule.title, level: 3 })).toHaveFocus();
    expect(panel).toHaveTextContent(chapter.title);
    expect(within(panel).getByText(rule.body)).toBeInTheDocument();
    expect(within(panel).getByRole('table', { name: rule.title })).toBeInTheDocument();
    for (const [en, ru] of rule.examples) {
      expect(within(panel).getByText(en, { selector: 'p' })).toHaveAttribute('lang', 'en');
      expect(within(panel).getByText(ru, { selector: 'p' })).toBeInTheDocument();
    }
    expect(panel).not.toHaveAttribute('data-book-section');
    fireEvent.click(within(panel).getByRole('button', { name: 'Вернуться к ответу' }));
    expect(first).toHaveFocus();
    expect(first).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByRole('heading', { name: rule.title, level: 3 })).not.toBeInTheDocument();

    fireEvent.click(second);
    const secondPanel = panelFor(second);
    expect(secondPanel).toHaveTextContent(otherChapter.title);
    const heading = within(secondPanel).getByRole('heading', { name: otherRule.title, level: 3 });
    expect(heading).toHaveFocus();
    fireEvent.keyDown(heading, { key: 'Escape' });
    expect(second).toHaveFocus();
    expect(second).toHaveAttribute('aria-expanded', 'false');
  });

  it('keeps simultaneous review instances independent without duplicate reader IDs', () => {
    render(<><PracticeRuleReview sectionIds={[rule.id, otherRule.id]} /><PracticeRuleReview sectionIds={[rule.id]} /></>);
    const [first, second] = screen.getAllByRole('button', { name: rule.title });
    fireEvent.click(first);
    const firstPanel = panelFor(first);
    fireEvent.click(second);
    const secondPanel = panelFor(second);
    expect(firstPanel).not.toBe(secondPanel);
    expect(first.getAttribute('aria-controls')).not.toBe(second.getAttribute('aria-controls'));
    const ids = Array.from(document.querySelectorAll('[id]'), node => node.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(document.getElementById(rule.id)).toBeNull();
    expect(document.getElementById(otherRule.id)).toBeNull();

    fireEvent.keyDown(within(secondPanel).getByRole('heading', { level: 3 }), { key: 'Escape' });
    expect(second).toHaveFocus();
    expect(second).toHaveAttribute('aria-expanded', 'false');
    expect(first).toHaveAttribute('aria-expanded', 'true');
    expect(firstPanel).toBeInTheDocument();

    const other = screen.getByRole('button', { name: otherRule.title });
    fireEvent.click(other);
    expect(first).toHaveAttribute('aria-expanded', 'false');
    expect(other).toHaveAttribute('aria-expanded', 'true');
    expect(within(panelFor(other)).getByRole('heading', { name: otherRule.title, level: 3 })).toHaveFocus();
  });

  it('omits unavailable rules without rendering unusable review controls', () => {
    const { container } = render(<PracticeRuleReview sectionIds={['missing-rule']} />);
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
    expect(container).toBeEmptyDOMElement();
  });
});

it('preserves checked input, partial word order and the completed result when reviewing rules', () => {
  const questions: BookQuestion[] = [
    { id: 'preview-input', type: 'input', prompt: 'Введите приветствие', answers: ['hello'], explanation: 'Приветствие введено верно.', sectionIds: [rule.id] },
    { id: 'preview-order', type: 'order', prompt: 'Соберите фразу', tokens: ['today', 'hello'], answer: 'hello today', explanation: 'Порядок слов проверен.', sectionIds: [otherRule.id] },
  ];
  const onResult = vi.fn();
  render(<GrammarPractice questions={questions} onResult={onResult} />);
  const inputGroup = screen.getByRole('group', { name: '1. Введите приветствие' });
  const orderGroup = screen.getByRole('group', { name: '2. Соберите фразу' });
  const input = within(inputGroup).getByRole('textbox');
  fireEvent.change(input, { target: { value: 'hello' } });
  fireEvent.click(within(inputGroup).getByRole('button', { name: 'Проверить ответ' }));
  fireEvent.click(within(orderGroup).getByRole('button', { name: 'hello' }));

  const review = within(inputGroup).getByRole('button', { name: rule.title });
  fireEvent.click(review);
  const panel = panelFor(review);
  expect(within(inputGroup).getByRole('status')).not.toContainElement(panel);
  expect(onResult).not.toHaveBeenCalled();
  fireEvent.keyDown(within(panel).getByRole('heading', { level: 3 }), { key: 'Escape' });
  expect(review).toHaveFocus();
  expect(input).toHaveValue('hello');
  expect(input).toBeDisabled();
  expect(within(inputGroup).getByText(questions[0].explanation)).toBeInTheDocument();
  expect(within(orderGroup).getByRole('button', { name: 'hello' })).toBeDisabled();
  expect(within(orderGroup).getByRole('button', { name: 'today' })).toBeEnabled();
  expect(screen.getByText('Проверено 1 из 2. Правильно: 1.')).toBeInTheDocument();

  fireEvent.click(within(orderGroup).getByRole('button', { name: 'today' }));
  fireEvent.click(within(orderGroup).getByRole('button', { name: 'Проверить ответ' }));
  expect(onResult).toHaveBeenCalledExactlyOnceWith(2, 2, []);
  const completedReview = within(orderGroup).getByRole('button', { name: otherRule.title });
  fireEvent.click(completedReview);
  fireEvent.click(within(panelFor(completedReview)).getByRole('button', { name: 'Вернуться к ответу' }));
  expect(completedReview).toHaveFocus();
  expect(screen.getByText('Проверено 2 из 2. Правильно: 2.')).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Проверка пройдена' })).toBeInTheDocument();
  expect(onResult).toHaveBeenCalledTimes(1);
});
