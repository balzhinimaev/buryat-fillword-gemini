import { useEffect, useId, useRef, useState } from 'react';
import { ArrowLeft, BookOpen } from 'lucide-react';
import { englishBook } from '../../data/books/en-ru';
import { BookTable } from './BookTable';
import './practiceRuleReview.css';

const rules = new Map(englishBook.chapters.flatMap(chapter => chapter.sections.map(section =>
  [section.id, { section, chapterTitle: chapter.title }] as const)));

export function PracticeRuleReview({ sectionIds }: { sectionIds: string[] }) {
  const [activeId, setActiveId] = useState<string>();
  const id = useId();
  const heading = useRef<HTMLHeadingElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const linkedRules = [...new Set(sectionIds)].flatMap(sectionId => {
    const rule = rules.get(sectionId);
    return rule ? [rule] : [];
  });
  const active = linkedRules.find(rule => rule.section.id === activeId);
  const close = () => {
    setActiveId(undefined);
    trigger.current?.focus({ preventScroll: true });
    trigger.current?.scrollIntoView?.({ block: 'nearest' });
  };

  useEffect(() => {
    if (activeId) {
      heading.current?.focus({ preventScroll: true });
      heading.current?.scrollIntoView?.({ block: 'nearest' });
    }
  }, [activeId]);

  if (!linkedRules.length) return null;
  return <div className="book-rule-review" onKeyDown={event => {
    if (event.key === 'Escape' && active) { event.preventDefault(); event.stopPropagation(); close(); }
  }}>
    <div className="book-rule-links"><span>Повторить правило:</span>{linkedRules.map(({ section }) =>
      <button className="book-text-button" type="button" key={section.id}
        aria-expanded={activeId === section.id} aria-controls={`${id}-${section.id}`}
        onClick={event => {
          trigger.current = event.currentTarget;
          if (activeId === section.id) close(); else setActiveId(section.id);
        }}><BookOpen size={16} aria-hidden="true" />{section.title}</button>
    )}</div>
    {linkedRules.map(({ section, chapterTitle }) => <section key={section.id} id={`${id}-${section.id}`}
      className="book-rule-preview" hidden={activeId !== section.id} aria-labelledby={`${id}-${section.id}-title`}>
      {activeId === section.id && <>
        <p className="book-small book-muted">{chapterTitle}</p>
        <h3 id={`${id}-${section.id}-title`} ref={heading} tabIndex={-1}>{section.title}</h3>
        <p>{section.body}</p>
        {section.table && <BookTable table={section.table} caption={section.title} />}
        <div className="book-examples">{section.examples.map(([en, ru]) =>
          <div key={en}><p lang="en">{en}</p><p className="book-muted">{ru}</p></div>
        )}</div>
        <button type="button" className="book-button" onClick={close}><ArrowLeft size={16} aria-hidden="true" />Вернуться к ответу</button>
      </>}
    </section>)}
  </div>;
}
