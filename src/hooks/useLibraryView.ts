import { useEffect, useState } from 'react';
import { courseStorageKey } from '../services/courseStorage';
import { progressKey, PROGRESS_OWNER_EVENT } from '../services/progressStorage';

type View = Record<string, string | number>;

// Navigation preferences are separate from learning results, scoped to the course and account.
export function useLibraryView<T extends View>(name: string, defaults: T) {
  const key = progressKey(courseStorageKey('library-view:v1:' + name));
  const read = (): T => {
    const value = { ...defaults };
    try {
      const saved = JSON.parse(localStorage.getItem(key) || 'null');
      for (const field of Object.keys(defaults) as (keyof T)[]) {
        if (typeof saved?.[field] === typeof defaults[field] &&
          (typeof saved[field] !== 'number' || Number.isFinite(saved[field]))) value[field] = saved[field];
      }
    } catch { /* Browsing still works with blocked or corrupt storage. */ }
    return value;
  };
  const [snapshot, setSnapshot] = useState(() => ({ key, value: read() }));
  const value = snapshot.key === key ? snapshot.value : read();
  useEffect(() => {
    const refresh = () => setSnapshot(current => ({ ...current, key: '' }));
    window.addEventListener(PROGRESS_OWNER_EVENT, refresh);
    return () => window.removeEventListener(PROGRESS_OWNER_EVENT, refresh);
  }, []);
  const update = (patch: Partial<T>) => {
    const next = { ...value, ...patch };
    setSnapshot({ key, value: next });
    try { localStorage.setItem(key, JSON.stringify(next)); } catch { /* Keep this view in memory. */ }
  };
  return [value, update] as const;
}
