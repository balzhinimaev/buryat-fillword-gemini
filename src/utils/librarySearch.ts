export const normaliseSearch = (text: string) => text.normalize('NFC').toLowerCase()
  .replace(/ё/g, 'е').replace(/[’‘]/g, "'").replace(/\s+/g, ' ').trim();
export const searchTerms = (query: string) => normaliseSearch(query).split(' ').filter(Boolean);
export const matchesTerms = (text: string, terms: string[]) => terms.every(term => normaliseSearch(text).includes(term));
export const compareLibraryTitles = new Intl.Collator('ru', { numeric: true, sensitivity: 'base' }).compare;

// Map normalized matches back to display text, including е/ё, curly quotes and Unicode case folding.
// Text is rendered by React, never interpreted as HTML or a regular expression.
export function searchHighlights(text: string, query: string): { text: string; match: boolean }[] {
  const source = text.normalize('NFC').replace(/\s+/g, ' ').trim();
  const terms = searchTerms(query);
  if (!terms.length) return [{ text: source, match: false }];
  let normalized = '';
  const offsets: { start: number; end: number }[] = [];
  let position = 0;
  for (const character of source) {
    const folded = character === ' ' ? ' ' : normaliseSearch(character);
    for (let i = 0; i < folded.length; i++) offsets.push({ start: position, end: position + character.length });
    normalized += folded;
    position += character.length;
  }
  const ranges: { start: number; end: number }[] = [];
  for (const term of new Set(terms)) {
    let start = normalized.indexOf(term);
    while (start >= 0) {
      ranges.push({ start: offsets[start].start, end: offsets[start + term.length - 1].end });
      start = normalized.indexOf(term, start + 1);
    }
  }
  const merged: typeof ranges = [];
  for (const range of ranges.sort((a, b) => a.start - b.start)) {
    const previous = merged.at(-1);
    if (previous && range.start <= previous.end) previous.end = Math.max(previous.end, range.end);
    else merged.push({ ...range });
  }
  const parts: { text: string; match: boolean }[] = [];
  let cursor = 0;
  for (const range of merged) {
    if (range.start > cursor) parts.push({ text: source.slice(cursor, range.start), match: false });
    parts.push({ text: source.slice(range.start, range.end), match: true });
    cursor = range.end;
  }
  if (cursor < source.length) parts.push({ text: source.slice(cursor), match: false });
  return parts;
}

export function searchExcerpt(text: string, query: string, length = 140) {
  text = text.normalize('NFC').replace(/\s+/g, ' ').trim();
  const terms = searchTerms(query);
  const first = terms.map(term => normaliseSearch(text).indexOf(term)).filter(index => index >= 0);
  const start = first.length ? Math.max(0, Math.min(...first) - 35) : 0;
  return (start ? '…' : '') + text.slice(start, start + length).trim() + (text.length > start + length ? '…' : '');
}
