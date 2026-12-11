import './libraryCollectionPicker.css';
import type { LibraryCollection } from '../hooks/useLibraryShelf';

export function LibraryCollectionPicker({ label, value, onChange }: {
  label: string;
  value: LibraryCollection;
  onChange: (value: LibraryCollection) => void;
}) {
  return <div className="library-collections" role="group" aria-label={label}>
    {([['all', 'Все'], ['saved', 'На потом'], ['recent', 'Недавние']] as const).map(([id, title]) =>
      <button type="button" key={id} aria-pressed={value === id} onClick={() => onChange(id)}>{title}</button>)}
  </div>;
}
