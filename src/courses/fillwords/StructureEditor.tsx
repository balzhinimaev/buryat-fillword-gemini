import { useState } from 'react';
import { levels, type Catalog, type Level, type Sense, type WordClass, wordClasses } from './catalog';

type Edit = (update: (draft: Catalog) => void) => void;
const newId = (kind: string) => kind + '-' + crypto.randomUUID();
const selected = <T extends { id: string }>(items: T[], id: string) => Math.max(0, items.findIndex(item => item.id === id));
function reorder<T>(items: T[], from: number, to: number) {
  items.splice(to, 0, items.splice(from, 1)[0]);
}
function Branch<T extends { id: string; title: string }>({ name, items, index, select, create, rename, move, remove }: {
  name: string; items: T[]; index: number; select: (id: string) => void; create: () => void;
  rename: (name: string) => void; move: (from: number, to: number) => void; remove: () => void;
}) {
  const item = items[index];
  return <section><h2>{name}</h2><div className="catalog-line">
    {item && <select aria-label={name} value={item.id} onChange={e => select(e.target.value)}>
      {items.map(i => <option key={i.id} value={i.id}>{i.title || i.id}</option>)}</select>}
    <button onClick={create}>Добавить</button></div>
    {item && <><label>Название<input value={item.title} onChange={e => rename(e.target.value)} /></label>
      <div className="catalog-tools"><button disabled={index === 0} onClick={() => move(index, index - 1)}>Выше</button>
      <button disabled={index === items.length - 1} onClick={() => move(index, index + 1)}>Ниже</button>
      <button onClick={() => { if (window.confirm('Убрать «' + item.title + '» со всем содержимым из черновика?')) remove(); }}>Убрать</button></div></>}
  </section>;
}
const posNames = { noun: 'Существительное', verb: 'Глагол', adjective: 'Прилагательное', adverb: 'Наречие', other: 'Другая часть речи' };
function Dictionary({ catalog, edit, wordIds, add, id, select }: {
  catalog: Catalog; edit: Edit; wordIds: Set<string>; add?: (id: string) => void; id: string; select: (id: string) => void;
}) {
  const [query, search] = useState('');
  const [creating, create] = useState(false);
  const [text, setText] = useState(''), [ru, setRu] = useState('');
  const term = query.trim().toLowerCase();
  const results = catalog.senses.filter(s => [s.text, s.ru].some(v => v.toLowerCase().includes(term)));
  const sense = catalog.senses.find(s => s.id === id);
  const usages = sense ? catalog.chapters.flatMap(c => c.modules.flatMap(m => m.puzzles.filter(p => p.words.some(w => w.sense === id)).map(p => p.title))) : [];
  function changeSense(fields: Partial<Sense>) {
    edit(d => Object.assign(d.senses.find(s => s.id === id)!, fields));
  }
  return <section id="catalog-senses"><h2>Словарь значений</h2>
    <label>Найти слово или перевод<input type="search" value={query} onChange={e => search(e.target.value)} /></label>
    <div className="catalog-line"><select value={sense?.id || ''} aria-label="Значение" onChange={e => select(e.target.value)}>
      <option value="">Выберите значение</option>
      {sense && !results.slice(0, 60).includes(sense) && <option value={id}>{sense.text} · {sense.ru}</option>}
      {results.slice(0, 60).map(s => <option key={s.id} value={s.id}>{s.text} · {s.ru}</option>)}
    </select><button onClick={() => create(!creating)}>{creating ? 'Закрыть форму' : 'Новое значение'}</button></div>
    {results.length > 60 && <small>Показаны первые 60. Уточните поиск.</small>}
    {creating && <div className="catalog-inset"><label>Новое английское слово<input value={text} onChange={e => setText(e.target.value)} /></label>
      <label>Новый перевод<input value={ru} onChange={e => setRu(e.target.value)} /></label>
      <button disabled={!/^[A-Za-z]{2,40}$/.test(text.trim()) || !ru.trim()} onClick={() => {
        const existing = catalog.senses.find(s => s.text.toLowerCase() === text.trim().toLowerCase() && s.ru.toLowerCase() === ru.trim().toLowerCase());
        const next = existing?.id ?? newId('sense');
        if (!existing) edit(d => d.senses.push({ id: next, text: text.trim(), ru: ru.trim() }));
        select(next); search(text.trim()); create(false); setText(''); setRu('');
      }}>Сохранить значение в форме</button></div>}
    {sense && <div className="catalog-inset"><label>Английское слово<input value={sense.text} onChange={e => changeSense({ text: e.target.value })} /></label>
      <label>Русский перевод<input value={sense.ru} onChange={e => changeSense({ ru: e.target.value })} /></label>
      <label>Часть речи<select value={sense.pos || ''} onChange={e => changeSense({ pos: e.target.value as WordClass || undefined })}>
        <option value="">Не указана</option>{wordClasses.map(pos => <option key={pos} value={pos}>{posNames[pos]}</option>)}</select></label>
      <p>Используется в играх ({usages.length}){usages.length > 0 && ' · ' + usages.join(', ')}</p>
      {add && <button disabled={wordIds.has(sense.text.toLowerCase())} onClick={() => add(id)}>Добавить слово в филлворд</button>}
      {!usages.length && <button onClick={() => { edit(d => { d.senses = d.senses.filter(s => s.id !== id); }); select(''); }}>Убрать из словаря</button>}
    </div>}
  </section>;
}

export default function StructureEditor({ catalog, edit }: { catalog: Catalog; edit: Edit }) {
  const [chapterId, setChapter] = useState(''), [unitId, setUnit] = useState(''), [puzzleId, setPuzzle] = useState('');
  const [senseId, setSense] = useState('');
  const ci = selected(catalog.chapters, chapterId), chapter = catalog.chapters[ci];
  const mi = selected(chapter?.modules ?? [], unitId), unit = chapter?.modules[mi];
  const pi = selected(unit?.puzzles ?? [], puzzleId), puzzle = unit?.puzzles[pi];
  const senses = new Map(catalog.senses.map(s => [s.id, s]));
  const words = puzzle?.words.map(ref => senses.get(ref.sense)!) || [];
  const letters = words.reduce((n, w) => n + w.text.length, 0);
  return <>
    <Branch name="Глава кампании" items={catalog.chapters} index={ci} select={setChapter} create={() => {
      const id = newId('chapter'); edit(d => d.chapters.push({ id, title: 'Новая глава', level: chapter?.level ?? 'A1', modules: [] })); setChapter(id);
    }} rename={title => edit(d => { d.chapters[ci].title = title; })}
      move={(a, b) => edit(d => reorder(d.chapters, a, b))} remove={() => edit(d => d.chapters.splice(ci, 1))} />
    {chapter && <><label>Уровень главы<select value={chapter.level} onChange={e => edit(d => { d.chapters[ci].level = e.target.value as Level; })}>
      {levels.map(l => <option key={l}>{l}</option>)}</select></label>
      <Branch name="Модуль" items={chapter.modules} index={mi} select={setUnit} create={() => {
        const id = newId('module'); edit(d => d.chapters[ci].modules.push({ id, title: 'Новый модуль', bookChapters: [], puzzles: [] })); setUnit(id);
      }} rename={title => edit(d => { d.chapters[ci].modules[mi].title = title; })}
        move={(a, b) => edit(d => reorder(d.chapters[ci].modules, a, b))} remove={() => edit(d => d.chapters[ci].modules.splice(mi, 1))} /></>}
    {unit && <><label>Перенести модуль в главу<select value={chapter.id} onChange={e => {
      const id = e.target.value; edit(d => d.chapters.find(c => c.id === id)!.modules.push(d.chapters[ci].modules.splice(mi, 1)[0])); setChapter(id); setUnit(unit.id);
    }}>{catalog.chapters.map(c => <option key={c.id} value={c.id}>{c.level} · {c.title}</option>)}</select></label>
      <details><summary>Связанные главы самоучителя ({unit.bookChapters.join(', ') || 'нет'})</summary><div className="catalog-checks">
        {Array.from({ length: 28 }, (_, i) => i + 1).map(n => <label key={n}><input type="checkbox" checked={unit.bookChapters.includes(n)}
          onChange={() => edit(d => { const m = d.chapters[ci].modules[mi]; m.bookChapters = m.bookChapters.includes(n) ? m.bookChapters.filter(x => x !== n) : [...m.bookChapters, n].sort((a,b) => a-b); })} />{n}</label>)}
      </div></details>
      <Branch name="Тематический филлворд" items={unit.puzzles} index={pi} select={setPuzzle} create={() => {
        const id = newId('puzzle'); edit(d => d.chapters[ci].modules[mi].puzzles.push({ id, title: 'Новый филлворд', words: [] })); setPuzzle(id);
      }} rename={title => edit(d => { d.chapters[ci].modules[mi].puzzles[pi].title = title; })}
        move={(a, b) => edit(d => reorder(d.chapters[ci].modules[mi].puzzles, a, b))}
        remove={() => edit(d => d.chapters[ci].modules[mi].puzzles.splice(pi, 1))} /></>}
    {puzzle && <><label>Перенести филлворд в модуль<select value={unit.id} onChange={e => {
      const id = e.target.value, parent = catalog.chapters.find(c => c.modules.some(m => m.id === id))!;
      edit(d => { const target = d.chapters.flatMap(c => c.modules).find(m => m.id === id)!; target.puzzles.push(d.chapters[ci].modules[mi].puzzles.splice(pi, 1)[0]); });
      setChapter(parent.id); setUnit(id); setPuzzle(puzzle.id);
    }}>{catalog.chapters.map(c => <optgroup key={c.id} label={c.title}>{c.modules.map(m => <option key={m.id} value={m.id}>{m.title}</option>)}</optgroup>)}</select></label>
      <h2>Слова игры</h2><p>{letters} букв · поле {Math.ceil(Math.sqrt(letters))} × {Math.ceil(Math.sqrt(letters))}</p>
      <ul className="catalog-words">{puzzle.words.map((ref, i) => <li key={ref.id}>
        <button onClick={() => { setSense(ref.sense); document.getElementById('catalog-senses')?.scrollIntoView?.({ block: 'start' }); }}>{words[i].text} · {words[i].ru}</button>
        <button aria-label={'Убрать ' + words[i].text} onClick={() => edit(d => d.chapters[ci].modules[mi].puzzles[pi].words.splice(i, 1))}>Убрать</button>
      </li>)}</ul></>}
    <Dictionary id={senseId} select={setSense} catalog={catalog} edit={edit} wordIds={new Set(words.map(w => w.text.toLowerCase()))}
      add={puzzle ? sense => edit(d => d.chapters[ci].modules[mi].puzzles[pi].words.push({ id: newId('word'), sense })) : undefined} />
  </>;
}
