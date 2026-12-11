import { useLibraryView } from './useLibraryView';

export type LibraryLayout = 'cards' | 'compact';
export type LibrarySort = 'course' | 'title';
const defaults = { layout: 'cards', sort: 'course' };

// Display choices persist across navigation and filter resets, but never affect learning results.
export function useLibraryDisplay(name: string) {
  const [view, update] = useLibraryView('display:' + name, defaults);
  const layout: LibraryLayout = view.layout === 'compact' ? 'compact' : 'cards';
  const sort: LibrarySort = view.sort === 'title' ? 'title' : 'course';
  return { layout, sort, update };
}
