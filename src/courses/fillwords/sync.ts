import { activateCatalog, refreshCatalog } from '../englishFillwords';

export function followCatalog(onChange: () => void) {
  let open = true;
  const apply = () => { if (open && activateCatalog()) onChange(); };
  const sync = () => {
    apply();
    void refreshCatalog().then(apply).catch(() => {});
  };
  const visible = () => { if (!document.hidden) sync(); };
  sync();
  window.addEventListener('online', sync);
  document.addEventListener('visibilitychange', visible);
  const interval = window.setInterval(visible, 60000);
  return () => {
    open = false;
    window.removeEventListener('online', sync);
    document.removeEventListener('visibilitychange', visible);
    window.clearInterval(interval);
  };
}
