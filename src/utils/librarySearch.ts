export const normaliseSearch = (text: string) => text.normalize('NFC').toLowerCase()
  .replace(/ё/g, 'е').replace(/[’‘]/g, "'").replace(/\s+/g, ' ').trim();
export const searchTerms = (query: string) => normaliseSearch(query).split(' ').filter(Boolean);
export const matchesTerms = (text: string, terms: string[]) => terms.every(term => normaliseSearch(text).includes(term));

export function searchExcerpt(text: string, query: string, length = 140) {
  text = text.normalize('NFC').replace(/\s+/g, ' ').trim();
  const terms = searchTerms(query);
  const first = terms.map(term => normaliseSearch(text).indexOf(term)).filter(index => index >= 0);
  const start = first.length ? Math.max(0, Math.min(...first) - 35) : 0;
  return (start ? '…' : '') + text.slice(start, start + length).trim() + (text.length > start + length ? '…' : '');
}
