import { useLibraryView } from './useLibraryView';

export type LibraryCollection = 'all' | 'saved' | 'recent';
export const libraryCollection = (value: string): LibraryCollection => value === 'saved' || value === 'recent' ? value : 'all';

const defaults = { saved: '[]', recent: '[]' };
const recentLimit = 24;
function readIds(value: string): string[] {
  try {
    const ids: unknown = JSON.parse(value);
    return Array.isArray(ids) ? [...new Set(ids.filter((id): id is string => typeof id === 'string' && id.length > 0))] : [];
  } catch { return []; }
}

// Shelves describe browsing only; they never mark a lesson or game as completed.
export function useLibraryShelf(name: string) {
  const [view, update] = useLibraryView('shelf:' + name, defaults);
  const saved = readIds(view.saved);
  const recent = readIds(view.recent).slice(0, recentLimit);
  return {
    saved,
    recent,
    toggleSaved: (id: string) => update({ saved: JSON.stringify(saved.includes(id) ? saved.filter(item => item !== id) : [...saved, id]) }),
    remember: (id: string) => update({ recent: JSON.stringify([id, ...recent.filter(item => item !== id)].slice(0, recentLimit)) }),
  };
}
