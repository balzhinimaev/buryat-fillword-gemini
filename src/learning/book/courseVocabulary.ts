import type { BookChapter } from './model';

const topics: Record<string, string[]> = {
  'en-01': ['identity'], 'en-03': ['shopping'], 'en-04': ['leisure'], 'en-05': ['directions'],
  'en-06': ['work'], 'en-07': ['shopping'], 'en-08': ['leisure'],
  'en-09': ['money'], 'en-10': ['transport'], 'en-11': ['stay'], 'en-12': ['nature'],
  'en-13': ['health'], 'en-14': ['study'], 'en-15': ['leisure'], 'en-16': ['opinions'],
  'en-17': ['work'], 'en-18': ['services'], 'en-19': ['study'], 'en-20': ['animals'],
  'en-21': ['transport'], 'en-22': ['services'], 'en-23': ['opinions'], 'en-24': ['study', 'work'],
};
export function chapterVocabulary(chapter: BookChapter) {
  return [...(chapter.vocabulary ? [chapter.vocabulary] : []), ...(topics[chapter.id] ?? [])];
}
