import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import EnglishCatalogEditor from './EnglishCatalogEditor';
import { coreIds, type Draft } from '../courses/fillwords/catalog';
import { apiRequest } from '../services/api';

vi.mock('../services/api', () => ({ apiRequest: vi.fn() }));
vi.mock('../courses/englishFillwords', () => ({ refreshCatalog: () => Promise.resolve() }));
afterEach(() => { cleanup(); vi.restoreAllMocks(); });
it('edits a named chapter, preserves local input on conflict and publishes only the saved revision', async () => {
  const draft: Draft = { revision: 1, version: 1, dirty: false, catalog: {
    schema: 1, course: 'en-ru', senses: [{ id: 'key', text: 'key', ru: 'ключ' }],
    chapters: [{ id: 'first', level: 'A1', title: 'Глава', modules: [{ id: 'm', title: 'Модуль', bookChapters: [1],
      puzzles: coreIds.map(id => ({ id, title: id, words: [{ id: id + '-word', sense: 'key' }] })) }] }],
  } };
  let fail = true;
  vi.spyOn(window, 'confirm').mockReturnValue(true);
  vi.mocked(apiRequest).mockImplementation(async (path, opts) => {
    if (path.endsWith('history')) return [{ version: draft.version, publishedAt: new Date().toISOString() }];
    if (!opts) return structuredClone(draft);
    const input = JSON.parse(String(opts.body)); expect(input.revision).toBe(draft.revision);
    if (opts.method === 'PUT') {
      if (fail) { fail = false; throw { statusCode: 409, message: 'Конфликт версий' }; }
      draft.catalog = input.catalog; draft.dirty = true;
    } else { draft.version++; draft.dirty = false; }
    draft.revision++; return structuredClone(draft);
  });
  render(<EnglishCatalogEditor onBack={() => {}} />);
  const title = (await screen.findAllByLabelText('Название'))[0];
  fireEvent.change(title, { target: { value: 'Семья и жильё' } });
  const save = screen.getByRole('button', { name: 'Сохранить черновик' });
  const publish = screen.getByRole('button', { name: 'Опубликовать' });
  expect(publish).toBeDisabled();
  fireEvent.click(save);
  await screen.findByText('Конфликт версий'); expect(title).toHaveValue('Семья и жильё');
  fireEvent.click(save); await screen.findByText('Черновик сохранён.');
  expect(draft.catalog.chapters[0].id).toBe('first'); expect(draft.catalog.chapters[0].title).toBe('Семья и жильё');
  fireEvent.click(publish); await screen.findByText('Каталог опубликован.');
  await waitFor(() => expect(publish).toBeDisabled()); expect(draft.version).toBe(2);
});
