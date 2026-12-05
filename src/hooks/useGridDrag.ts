import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react';

export function extendGridPath(path: number[], cell: number, columns: number, trace = false, blocked?: (cell: number) => boolean): number[] {
  const last = path.at(-1);
  if (last === undefined) return blocked?.(cell) ? path : [cell];
  if (last === cell) return path;

  const rows = Math.floor(cell / columns) - Math.floor(last / columns);
  const cols = cell % columns - last % columns;
  if (rows && cols) return path;
  const distance = Math.abs(rows) + Math.abs(cols);
  if (!trace && distance !== 1) return path;

  const step = Math.sign(rows) * columns + Math.sign(cols);
  let next = path;
  for (let i = 1; i <= distance; i++) {
    const crossed = last + i * step;
    if (blocked?.(crossed)) break;
    if (next.at(-2) === crossed) next = next.slice(0, -1);
    else if (next.includes(crossed)) break;
    else next = [...next, crossed];
  }
  return next;
}

type Stroke = { id: number; path: number[]; lastHit: number | null; x: number; y: number };
type GridEvent = PointerEvent<HTMLDivElement>;

interface DragOptions {
  blocked?: (cell: number) => boolean;
  onAdvance?: () => void;
  onInterrupt?: () => void;
}

export function useGridDrag(columns: number, { blocked, onAdvance, onInterrupt }: DragOptions = {}) {
  const [path, setPath] = useState<number[]>([]);
  const stroke = useRef<Stroke | null>(null);
  const cancel = useCallback(() => {
    stroke.current = null;
    setPath(previous => previous.length ? [] : previous);
  }, []);

  useEffect(() => {
    const interrupt = () => { cancel(); onInterrupt?.(); };
    const hide = () => { if (document.hidden) interrupt(); };
    window.addEventListener('blur', interrupt);
    document.addEventListener('visibilitychange', hide);
    return () => {
      window.removeEventListener('blur', interrupt);
      document.removeEventListener('visibilitychange', hide);
    };
  }, [cancel, onInterrupt]);

  function start(event: GridEvent) {
    if (event.button !== 0 || event.isPrimary === false || stroke.current) return;
    const button = (event.target as Element).closest<HTMLButtonElement>('button[data-grid-cell]');
    if (!button || button.disabled) return;
    const cell = Number(button.dataset.gridCell);
    const path = [cell];
    stroke.current = { id: event.pointerId, path, lastHit: cell, x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture?.(event.pointerId);
    setPath(path);
    onAdvance?.();
  }

  function sample(board: HTMLDivElement, active: Stroke, point: { clientX: number; clientY: number }) {
    if (point.clientX === active.x && point.clientY === active.y) return;
    active.x = point.clientX;
    active.y = point.clientY;
    const hit = document.elementFromPoint(point.clientX, point.clientY);
    const cell = hit?.closest<HTMLElement>('[data-grid-cell]');
    if (cell && board.contains(cell)) {
      const index = Number(cell.dataset.gridCell);
      // Only interpolate a straight run that starts at the last accepted letter.
      active.path = extendGridPath(active.path, index, columns, active.lastHit === active.path.at(-1), blocked);
      active.lastHit = index;
    } else if (hit !== board) {
      active.lastHit = null;
    }
  }

  function move(event: GridEvent) {
    const active = stroke.current;
    if (!active || active.id !== event.pointerId) return;
    const before = active.path;
    for (const point of event.nativeEvent.getCoalescedEvents?.() ?? []) sample(event.currentTarget, active, point);
    sample(event.currentTarget, active, event);
    if (before === active.path) return;
    setPath(active.path);
    if (active.path.length > before.length) onAdvance?.();
  }

  function finish(event: GridEvent) {
    const active = stroke.current;
    if (!active || active.id !== event.pointerId) return null;
    sample(event.currentTarget, active, event);
    cancel();
    return active.path;
  }

  function cancelPointer(event: GridEvent) {
    if (stroke.current && stroke.current.id === event.pointerId) {
      cancel();
      onInterrupt?.();
    }
  }

  return { path, start, move, finish, cancel, cancelPointer };
}
