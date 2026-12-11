import { Grid3X3, List } from 'lucide-react';
import type { LibraryLayout, LibrarySort } from '../hooks/useLibraryDisplay';
import './libraryDisplay.css';

export function LibraryDisplayControls({ layout, sort, recent, onLayout, onSort }: {
  layout: LibraryLayout;
  sort: LibrarySort;
  recent: boolean;
  onLayout: (layout: LibraryLayout) => void;
  onSort: (sort: LibrarySort) => void;
}) {
  return <div className="library-display">
    <div className="library-layout" role="group" aria-label="Вид каталога">
      <button type="button" aria-pressed={layout === 'cards'} onClick={() => onLayout('cards')}><Grid3X3 size={16} aria-hidden="true" />Карточки</button>
      <button type="button" aria-pressed={layout === 'compact'} onClick={() => onLayout('compact')}><List size={17} aria-hidden="true" />Список</button>
    </div>
    {recent ? <span className="library-order-note">Сначала недавние</span> : <label className="library-order">Порядок
      <select aria-label="Порядок материалов" value={sort} onChange={event => onSort(event.target.value === 'title' ? 'title' : 'course')}>
        <option value="course">По курсу</option><option value="title">По названию</option>
      </select>
    </label>}
  </div>;
}
