import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { useBackButton } from '../hooks/useTelegram';
import { apiRequest } from '../services/api';
import { checkCatalog, type Catalog, type Draft } from '../courses/fillwords/catalog';
import { refreshCatalog } from '../courses/englishFillwords';
import StructureEditor from '../courses/fillwords/StructureEditor';
import './englishFillwords.css';
import './englishCatalogEditor.css';

const base = '/courses/en-ru/fillwords/admin/';
interface HistoryEntry { version: number; publishedAt: string }
function message(error: unknown) {
  return String((error as { message?: string })?.message || 'Не удалось связаться с сервером');
}
function download(catalog: Catalog, revision: number) {
  const blob = new Blob([JSON.stringify({ revision, catalog }, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob), link = document.createElement('a');
  link.href = url; link.download = 'en-ru-fillwords-r' + revision + '.json';
  document.body.append(link); link.click(); link.remove(); window.setTimeout(() => URL.revokeObjectURL(url), 30000);
}
export default function EnglishCatalogEditor({ onBack }: { onBack: () => void }) {
  const [draft, setDraft] = useState<Draft>(), [local, setLocal] = useState<Catalog>();
  const [history, setHistory] = useState<HistoryEntry[]>([]), [version, selectVersion] = useState(0);
  const [busy, setBusy] = useState(false), [error, setError] = useState(''), [notice, setNotice] = useState('');
  const pending = useRef(false), alive = useRef(true);
  const edited = !!draft && local !== draft.catalog;
  const back = () => { if (!pending.current && (!edited || window.confirm('Выйти и потерять несохранённые правки?'))) onBack(); };
  useBackButton(back);
  const perform = useCallback(async (action: () => Promise<void>) => {
    if (pending.current) return;
    pending.current = true; setBusy(true); setError(''); setNotice('');
    try { await action(); } catch (e) { if (alive.current) setError(message(e)); }
    finally { pending.current = false; if (alive.current) setBusy(false); }
  }, []);
  const receive = useCallback((next: Draft) => {
    if (alive.current) { setDraft(next); setLocal(next.catalog); }
  }, []);
  const refreshHistory = useCallback(async () => {
    const entries = await apiRequest<HistoryEntry[]>(base + 'history');
    if (alive.current) { setHistory(entries); selectVersion(entries[0]?.version || 0); }
  }, []);
  const load = useCallback(async () => {
    receive(await apiRequest<Draft>(base + 'draft'));
    await refreshHistory();
  }, [receive, refreshHistory]);
  useEffect(() => {
    alive.current = true; void perform(load);
    return () => { alive.current = false; };
  }, [load, perform]);
  useEffect(() => {
    if (!edited) return;
    const warn = (event: BeforeUnloadEvent) => { event.preventDefault(); event.returnValue = ''; };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [edited]);
  function edit(update: (value: Catalog) => void) {
    if (!local) return;
    const copy = structuredClone(local);
    update(copy); setLocal(copy); setNotice('');
  }
  async function write(endpoint: string, method: string, fields: Record<string, unknown>) {
    const next = await apiRequest<Draft>(base + endpoint, { method, body: JSON.stringify({ ...fields, revision: draft!.revision }) });
    receive(next);
  }
  return <main className="fillword-library catalog-editor"><header><button className="fillword-back" disabled={busy} onClick={back}><ArrowLeft size={18} />Назад</button></header>
    <p className="fillword-path">Английский / Филлворды</p><h1>Редактор каталога</h1>
    <p aria-live="polite">{draft ? 'Опубликована версия ' + draft.version + ' · Черновик ' + draft.revision : busy ? 'Загрузка…' : ''}</p>
    {error && <p role="alert">{error}</p>}{notice && <p role="status">{notice}</p>}
    <fieldset disabled={busy}><button onClick={() => {
      if (!edited || window.confirm('Заменить местные правки серверным черновиком?')) void perform(load);
    }}>Загрузить с сервера</button>
    {draft && local && <>
      <div className="catalog-actions"><button disabled={!edited} onClick={() => void perform(async () => {
        checkCatalog(local, false); await write('draft', 'PUT', { catalog: local }); setNotice('Черновик сохранён.');
      })}>Сохранить черновик</button>
      <button disabled={edited || !draft.dirty} onClick={() => void perform(async () => {
        checkCatalog(local, true);
        if (!window.confirm('Опубликовать сохранённый черновик для игроков?')) return;
        await write('publish', 'POST', {}); setNotice('Каталог опубликован.'); void refreshCatalog(true).catch(() => {}); await refreshHistory();
      })}>Опубликовать</button></div>
      {(edited || draft.dirty) && <small>{edited ? 'Есть несохранённые правки.' : 'Сохранённый черновик ждёт публикации.'}</small>}
      <details><summary>Импорт, экспорт и история</summary>
        <button onClick={() => download(local, draft.revision)}>Скачать JSON</button>
        <label>Импорт JSON в форму<input type="file" accept=".json,application/json" onChange={event => {
          const file = event.target.files?.[0]; event.target.value = ''; if (!file) return;
          if (edited && !window.confirm('Заменить местные правки содержимым файла?')) return;
          void perform(async () => {
            if (file.size > 4000000) throw new Error('Файл превышает 4 МБ');
            const input = JSON.parse(await file.text());
            if (input?.catalog && input.revision !== draft.revision) throw new Error('Файл подготовлен по другой ревизии. Объедините правки со свежим экспортом.');
            const value = input?.catalog ?? input;
            checkCatalog(value, false); setLocal(value); setNotice('Файл загружен. Сохраните черновик после проверки.');
          });
        }} /></label>
        <label>История публикаций<select value={version} onChange={e => selectVersion(Number(e.target.value))}>
          {history.map(h => <option key={h.version} value={h.version}>Версия {h.version} · {new Date(h.publishedAt).toLocaleString('ru')}</option>)}</select></label>
        <button disabled={edited || !version} onClick={() => void perform(async () => {
          if (!window.confirm('Заменить серверный черновик версией ' + version + '?')) return;
          await write('restore', 'POST', { version }); setNotice('Версия восстановлена в черновик. Для игроков она появится после публикации.');
        })}>Восстановить в черновик</button>
      </details>
      <StructureEditor catalog={local} edit={edit} />
      {edited && <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>К сохранению</button>}
    </>}</fieldset>
  </main>;
}
