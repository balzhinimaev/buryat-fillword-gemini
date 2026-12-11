import { useState } from 'react';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { GrammarPractice } from './GrammarPractice';
import type { BookQuestion } from './model';

afterEach(cleanup);
const question: BookQuestion = {
  id: 'order', type: 'order', prompt: 'Соберите фразу',
  tokens: ['we', 'say', 'we', 'can'], answer: 'we say we can', explanation: 'Объяснение порядка.',
};
const setup = (questions = [question]) => {
  const onResult = vi.fn();
  render(<GrammarPractice questions={questions} onResult={onResult} />);
  const group = screen.getByRole('group', { name: '1. Соберите фразу' });
  return { onResult, group, ...controls(group) };
};
function controls(group: HTMLElement) {
  const bank = within(group).getByRole('group', { name: 'Слова для предложения' });
  const answer = within(group).getByRole('group', { name: 'Ваше предложение' });
  const tokens = within(bank).getAllByRole('button');
  const chosen = () => within(answer).queryAllByRole('button');
  const check = () => within(group).getByRole('button', { name: 'Проверить ответ' });
  return { bank, answer, tokens, chosen, check };
}
// Native buttons translate keyboard activation to click. jsdom does not synthesize
// that browser default: focus explicitly, then dispatch its activation click.
function activate(button: HTMLElement) { button.focus(); fireEvent.click(button); }

it('removes the middle occurrence without its suffix and appends that exact token again', () => {
  const { tokens, chosen, group, check, onResult } = setup();
  tokens.forEach(activate);
  activate(chosen()[1]);
  expect(chosen().map(b => b.textContent)).toEqual(['we×', 'we×', 'can×']);
  expect(tokens[1]).toBeEnabled();
  expect(tokens[0]).toBeDisabled();
  expect(tokens[2]).toBeDisabled();
  expect(chosen()[1]).toHaveFocus();
  expect(check()).toBeDisabled();
  fireEvent.click(check());
  expect(onResult).not.toHaveBeenCalled();
  activate(tokens[1]);
  expect(chosen().map(b => b.textContent)).toEqual(['we×', 'we×', 'can×', 'say×']);
  expect(within(group).getByText('Собрано 4 из 4')).toBeInTheDocument();
  activate(check());
  expect(onResult).toHaveBeenCalledExactlyOnceWith(0, 1, ['order']);
});

it('keeps duplicate words distinct, clears/rebuilds, locks every edit and records once', () => {
  const { tokens, chosen, group, check, onResult } = setup();
  activate(tokens[2]); activate(tokens[1]); activate(tokens[0]);
  activate(chosen()[0]);
  expect(tokens[2]).toBeEnabled();
  expect(tokens[0]).toBeDisabled();
  expect(chosen().map(b => b.getAttribute('data-chosen'))).toEqual(['1', '0']);
  const clear = within(group).getByRole('button', { name: 'Очистить всё' });
  activate(clear);
  expect(chosen()).toHaveLength(0);
  expect(tokens[0]).toHaveFocus();
  expect(clear).toBeDisabled();
  expect(check()).toBeDisabled();
  expect(within(group).getByText('Собрано 0 из 4')).toBeInTheDocument();
  tokens.forEach(activate);
  activate(check());
  expect(onResult).toHaveBeenCalledExactlyOnceWith(1, 1, []);
  [...tokens, ...chosen(), clear, within(group).getByRole('button', { name: 'Убрать последнее слово' })].forEach(button => {
    expect(button).toBeDisabled(); fireEvent.click(button);
  });
  expect(onResult).toHaveBeenCalledTimes(1);
  expect(chosen()).toHaveLength(4);
  expect(group.querySelector('.book-feedback')).toHaveFocus();
  activate(within(group).getByRole('button', { name: 'К результату' }));
  expect(screen.getByRole('heading', { name: 'Проверка пройдена' }).parentElement).toHaveFocus();
});

it('keeps focus in this question through selection, undo, last removal and feedback/next', () => {
  const { tokens, chosen, group, check } = setup([question, { ...question, id: 'second', prompt: 'Другое предложение' }]);
  activate(tokens[0]);
  expect(tokens[1]).toHaveFocus();
  activate(tokens[1]);
  activate(within(group).getByRole('button', { name: 'Убрать последнее слово' }));
  expect(chosen()[0]).toHaveFocus();
  activate(chosen()[0]);
  expect(tokens[0]).toHaveFocus();
  tokens.forEach(activate);
  expect(check()).toHaveFocus();
  activate(check());
  expect(group.querySelector('.book-feedback')).toHaveFocus();
  activate(within(group).getByRole('button', { name: 'Следующее задание' }));
  expect(screen.getByRole('group', { name: '2. Другое предложение' })).toHaveFocus();
});

it('retains edited order in hidden sets, does not steal picker focus, and resets on owner/chapter remount', () => {
  function Harness() {
    const [set, setSet] = useState(0);
    const [scope, setScope] = useState(0);
    return <>
      <button onClick={() => setSet(1 - set)}>Набор</button>
      <button onClick={() => setScope(scope + 1)}>Другой аккаунт или глава</button>
      <div key={scope}>
        {[0, 1].map(n => <div key={n} hidden={set !== n}>
          <GrammarPractice headingId={'set-' + n} questions={[question]} onResult={() => {}} />
        </div>)}
      </div>
    </>;
  }
  render(<Harness />);
  const group = screen.getByRole('group', { name: '1. Соберите фразу' });
  const { tokens, chosen } = controls(group);
  tokens.forEach(activate);
  activate(chosen()[1]);
  const picker = screen.getByRole('button', { name: 'Набор' });
  activate(picker);
  expect(picker).toHaveFocus();
  expect(group).not.toBeVisible();
  expect(controls(screen.getByRole('group', { name: '1. Соберите фразу' })).chosen()).toHaveLength(0);
  activate(picker);
  expect(picker).toHaveFocus();
  expect(chosen().map(b => b.getAttribute('data-chosen'))).toEqual(['0', '2', '3']);
  const reset = screen.getByRole('button', { name: 'Другой аккаунт или глава' });
  activate(reset);
  expect(reset).toHaveFocus();
  expect(group).not.toBeInTheDocument();
  expect(controls(screen.getByRole('group', { name: '1. Соберите фразу' })).chosen()).toHaveLength(0);
});
