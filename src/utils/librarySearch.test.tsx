import { cleanup, render } from '@testing-library/react';
import { afterEach, expect, it } from 'vitest';
import { SearchHighlight } from '../components/SearchHighlight';

afterEach(cleanup);

it('highlights all normalized matches without changing Russian letters or apostrophes', () => {
  const { container } = render(<SearchHighlight text="  Ёж   и ёлка. It’s fine, it’s fine. " query="еж ЕЛКА it's" />);
  expect(container).toHaveTextContent('Ёж и ёлка. It’s fine, it’s fine.');
  expect([...container.querySelectorAll('mark')].map(mark => mark.textContent)).toEqual(['Ёж', 'ёлка', 'It’s', 'it’s']);
});

it('merges overlapping matches and keeps Unicode offsets correct', () => {
  const { container, rerender } = render(<SearchHighlight text="banana" query="ana nana" />);
  expect(container).toHaveTextContent('banana');
  expect([...container.querySelectorAll('mark')].map(mark => mark.textContent)).toEqual(['anana']);
  rerender(<SearchHighlight text="İstanbul — café" query="istan cafe" />);
  expect(container).toHaveTextContent('İstanbul — café');
  expect(container.querySelector('mark')).toBeNull();
  rerender(<SearchHighlight text="İstanbul — cafe" query="cafe" />);
  expect(container.querySelector('mark')).toHaveTextContent('cafe');
});

it('treats HTML and regular-expression characters as literal text', () => {
  const { container, rerender } = render(<SearchHighlight text={'Use [a+b] <img src=x onerror=alert(1)>'} query="[a+b] <img" />);
  expect(container.querySelector('img')).toBeNull();
  expect([...container.querySelectorAll('mark')].map(mark => mark.textContent)).toEqual(['[a+b]', '<img']);
  rerender(<SearchHighlight text="Nothing lost" query="  " />);
  expect(container).toHaveTextContent('Nothing lost');
  expect(container.querySelector('mark')).toBeNull();
});
