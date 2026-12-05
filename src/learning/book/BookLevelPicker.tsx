import { levelGuides, type StudyLevel } from './bookLevels';
import type { BookProgress } from './bookProgress';

interface Props {
  selected?: StudyLevel;
  onSelect: (level?: StudyLevel) => void;
  reading?: BookProgress['chapters'];
}

export function BookLevelPicker({ selected, onSelect, reading }: Props) {
  return <section className="book-level-picker" aria-labelledby="book-level-title">
    <header>
      <h2 id="book-level-title">{reading ? 'Прочитанные главы' : 'Уровень английского'}</h2>
      <button type="button" className="book-all-levels" aria-pressed={reading ? undefined : !selected} onClick={() => onSelect()}>
        {reading ? 'Весь самоучитель' : 'Все уровни'}
      </button>
    </header>
    <div className="book-level-options">{levelGuides.map(item => <button type="button" key={item.level}
      aria-pressed={reading ? undefined : selected === item.level} onClick={() => onSelect(item.level)}>
      <strong>{item.level}</strong><span>{item.title}</span>
      {reading && <small>{item.chapters.filter(ch => reading[ch.id]?.read).length} из {item.chapters.length} глав</small>}
    </button>)}</div>
  </section>;
}
