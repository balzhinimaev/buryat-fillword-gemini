import { API_BASE } from '../config/apiBase';
import { englishCourse } from './english';
import { fillwordChapters as bundled } from './englishFillwordFallback';
import { checkCatalog, type Catalog, type Release } from './fillwords/catalog';

const key = 'catalog:en-ru:fillwords:v1';
export let fillwordChapters = bundled;
export let fillwordModules = bundled.flatMap(c => c.modules);
export let fillwordPuzzles = fillwordModules.flatMap(m => m.puzzles);
let activeVersion = 0;
let latest: Release | undefined;
let checking: Promise<void> | undefined;
let nextCheck = 0;

export function projectCatalog(catalog: Catalog): typeof bundled {
  const senses = new Map(catalog.senses.map(s => [s.id, s]));
  return catalog.chapters.map(c => ({ ...c, modules: c.modules.map(m => ({ ...m,
    puzzles: m.puzzles.map(p => ({ id: p.id, title: p.title, words: p.words.map(ref => {
      const { text, ru } = senses.get(ref.sense)!;
      return { id: ref.id, text, ru };
    }) })),
  })) }));
}
function accept(input: Release) {
  if (!input || !Number.isSafeInteger(input.version) || input.version <= (latest?.version ?? 0)) return false;
  checkCatalog(input.catalog, true);
  latest = input;
  return true;
}
export function activateCatalog() {
  if (!latest || latest.version <= activeVersion) return false;
  const chapters = projectCatalog(latest.catalog);
  fillwordChapters = chapters;
  fillwordModules = chapters.flatMap(c => c.modules);
  fillwordPuzzles = fillwordModules.flatMap(m => m.puzzles);
  const games = new Map(fillwordPuzzles.map(p => [p.id, p]));
  englishCourse.lessons = englishCourse.lessons.map(lesson => ({ ...lesson, words: games.get(lesson.id)!.words }));
  activeVersion = latest.version;
  return true;
}
try {
  const raw = localStorage.getItem(key);
  if (raw && accept(JSON.parse(raw))) activateCatalog();
} catch { /* The bundled first release also works on a new offline installation. */ }

async function fetchRelease() {
  const version = latest?.version;
  const response = await fetch(API_BASE + '/courses/en-ru/fillwords/catalog', {
    cache: 'no-cache', signal: AbortSignal.timeout(12000),
    headers: version ? { 'If-None-Match': '"en-fillwords-v1-' + version + '"' } : {},
  });
  if (response.status !== 304) {
    if (!response.ok) throw new Error('Каталог временно недоступен');
    const data = await response.json();
    if (accept(data)) {
      try { localStorage.setItem(key, JSON.stringify(data)); } catch { /* Keep the release in memory if storage is full. */ }
    }
  }
  nextCheck = Date.now() + 30000;
}
// Download and activation are separate so a response arriving during play cannot change the active board.
export function refreshCatalog(force = false): Promise<void> {
  if (checking) return checking;
  if (!force && Date.now() < nextCheck) return Promise.resolve();
  checking = fetchRelease().finally(() => { checking = undefined; });
  return checking;
}
