import { useId } from 'react';
import { X } from 'lucide-react';
import './libraryFilters.css';

export type ActiveLibraryFilter = { id: string; label: string; remove: () => void };

export function LibraryActiveFilters({ filters, onClear, focusSearch }: {
  filters: ActiveLibraryFilter[];
  onClear: () => void;
  focusSearch: () => void;
}) {
  const id = useId();
  if (!filters.length) return null;
  return <div className="library-active-filters" role="group" aria-label="Активные фильтры">
    {filters.map((filter, index) => <button key={filter.id} id={id + '-' + filter.id} type="button" className="library-filter-chip" aria-label={'Снять фильтр: ' + filter.label} onClick={() => {
      const neighbour = filters[index + 1] ?? filters[index - 1];
      filter.remove();
      requestAnimationFrame(() => {
        const next = neighbour && document.getElementById(id + '-' + neighbour.id);
        if (next) next.focus(); else focusSearch();
      });
    }}><span>{filter.label}</span><X size={15} aria-hidden="true" /></button>)}
    <button type="button" className="library-filter-reset" onClick={() => { onClear(); requestAnimationFrame(focusSearch); }}>Сбросить фильтры</button>
  </div>;
}
