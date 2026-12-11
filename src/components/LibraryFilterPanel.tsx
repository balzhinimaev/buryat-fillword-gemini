import { useId, useRef, type ReactNode } from 'react';
import { ChevronDown, SlidersHorizontal } from 'lucide-react';
import { useLibraryView } from '../hooks/useLibraryView';
import './libraryFilters.css';

const defaults = { open: 0 };

export function LibraryFilterPanel({ name, summary, children }: { name: string; summary: string; children: ReactNode }) {
  const [view, update] = useLibraryView('controls:' + name, defaults);
  const open = view.open === 1;
  const id = useId();
  const toggle = useRef<HTMLButtonElement>(null);
  const close = () => { update({ open: 0 }); toggle.current?.focus(); };
  return <div className="library-filter-panel">
    <button ref={toggle} type="button" className="library-filter-toggle" aria-label="Фильтры и вид" aria-describedby={id + '-summary'} aria-expanded={open} aria-controls={id} onClick={() => update({ open: open ? 0 : 1 })}>
      <SlidersHorizontal size={18} aria-hidden="true" /><span><strong>Фильтры и вид</strong><small id={id + '-summary'}>{summary}</small></span><ChevronDown size={18} aria-hidden="true" />
    </button>
    <div id={id} className="library-filter-content" hidden={!open} onKeyDown={event => {
      if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); close(); }
    }}>
      {children}
      <button type="button" className="library-filter-done" onClick={close}>Готово</button>
    </div>
  </div>;
}
