import { afterEach, expect, it, vi } from 'vitest';
import { coreIds, type Catalog } from './catalog';
function fixture(): Catalog {
  return { schema: 1, course: 'en-ru', senses: [{ id: 'key', text: 'key', ru: 'ключ' }],
    chapters: [{ id: 'chapter', title: 'Глава', level: 'A2', modules: [{ id: 'unit', title: 'Замки', bookChapters: [2],
      puzzles: coreIds.map(id => ({ id, title: id, words: [{ id: id + '-key', sense: 'key' }] })) }] }] };
}
afterEach(() => { localStorage.clear(); vi.unstubAllGlobals(); vi.resetModules(); });
it('stages the public release during play, refreshes core words, and survives an invalid or unavailable server', async () => {
  const data = { version: 3, catalog: fixture() };
  const fetcher = vi.fn().mockResolvedValueOnce(Response.json(data));
  vi.stubGlobal('fetch', fetcher);
  const store = await import('../englishFillwords');
  const legacy = store.fillwordChapters;
  await store.refreshCatalog(true);
  expect(store.fillwordChapters).toBe(legacy);
  expect(store.activateCatalog()).toBe(true);
  expect(store.fillwordChapters[0].title).toBe('Глава');
  expect((await import('../english')).englishCourse.lessons[0].words).toEqual([{ id: 'greetings-key', text: 'key', ru: 'ключ' }]);
  fetcher.mockResolvedValueOnce(Response.json({ version: 4, catalog: { chapters: [] } }));
  await expect(store.refreshCatalog(true)).rejects.toThrow();
  fetcher.mockResolvedValueOnce(Response.json({ version: 2, catalog: fixture() }));
  await store.refreshCatalog(true);
  expect(store.activateCatalog()).toBe(false);
  vi.resetModules();
  const offline = await import('../englishFillwords');
  expect(offline.fillwordChapters[0].id).toBe('chapter');
  fetcher.mockRejectedValueOnce(new Error('offline'));
  await expect(offline.refreshCatalog(true)).rejects.toThrow();
  expect(offline.fillwordPuzzles).toHaveLength(coreIds.length);
});
it('keeps an existing board and elapsed time when only its translation changes', async () => {
  const { chooseCourse } = await import('../progress'); chooseCourse('en-ru');
  const data = { version: 1, catalog: fixture() };
  const fetcher = vi.fn().mockResolvedValueOnce(Response.json(data)); vi.stubGlobal('fetch', fetcher);
  const store = await import('../englishFillwords');
  await store.refreshCatalog(true); store.activateCatalog();
  const { offlineGetCampaignLevel } = await import('../../services/offlineCampaign');
  offlineGetCampaignLevel('home');
  const drafts = await import('../classicDraft');
  const old = drafts.readClassicDraft('home')!;
  drafts.saveClassicDraft('home', old.board, [], 48);
  data.catalog.senses[0].ru = 'ключ от двери'; data.version++;
  fetcher.mockResolvedValueOnce(Response.json(data));
  await store.refreshCatalog(true); store.activateCatalog();
  const next = drafts.readClassicDraft('home')!;
  expect(next.board.grid).toEqual(old.board.grid);
  expect(next.board.placedWords[0].word.ru).toBe('ключ от двери');
  expect(next.time).toBe(48);
});
it('uses the bundled library when the persisted release is corrupt', async () => {
  localStorage.setItem('catalog:en-ru:fillwords:v1', '{');
  expect((await import('../englishFillwords')).fillwordPuzzles).toHaveLength(239);
});
