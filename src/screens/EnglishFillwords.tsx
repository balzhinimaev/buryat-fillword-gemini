import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, ChevronRight, Grid3X3, Layers3, Star } from 'lucide-react';
import { COURSE_CATALOG } from '../courses/catalog';
import type { CourseLesson } from '../courses/model';
import { fillwordChapters } from '../courses/englishFillwords';
import { useBackButton } from '../hooks/useTelegram';
import { api, type CampaignOverviewResponse } from '../services/api';
import type { GameStore } from '../store/gameStore';
import './englishFillwords.css';

const plurals = new Intl.PluralRules('ru');
function puzzleDetail(puzzle: CourseLesson) {
  const count = puzzle.words.reduce((sum, word) => sum + COURSE_CATALOG['en-ru'].tokenize(word.text).length, 0);
  const numberWithUnit = (n: number, one: string, few: string, many: string) => {
    const form = plurals.select(n);
    return n + ' ' + (form === 'one' ? one : form === 'few' ? few : many);
  };
  return numberWithUnit(puzzle.words.length, 'слово', 'слова', 'слов') + ' · ' + numberWithUnit(count, 'буква', 'буквы', 'букв');
}

export default function EnglishFillwords({ store, canEdit }: { store: GameStore; canEdit?: boolean }) {
  const { state, goBack, navigate, openFillwordChapter, selectCategory } = store;
  const [overview, setOverview] = useState<CampaignOverviewResponse>();
  const [unavailable, setUnavailable] = useState(false);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const chapters = fillwordChapters;
  const chapter = state.currentScreen !== 'levels' && chapters.find(item => item.id === state.fillwordChapterId);
  const module = chapter && state.currentScreen === 'fillwordTopics' && chapter.modules.find(item => item.id === state.fillwordModuleId);
  const title = module ? module.title : chapter ? chapter.title : 'Филлворды по главам';
  useBackButton(goBack);
  useEffect(() => {
    let active = true;
    api.getCampaignOverview().then(data => { if (active) setOverview(data); })
      .catch(() => { if (active) setUnavailable(true); });
    return () => { active = false; };
  }, [chapters]);
  useEffect(() => {
    titleRef.current?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [title]);
  const progress = new Map(overview?.modules?.flatMap(group => group.levels.map(level => [level.slug, level.earnedStars ?? 0] as const)));
  const card = (id: string, name: string, detail: string, slugs: string[], open: () => void) => {
    const stars = slugs.reduce((sum, slug) => sum + (progress.get(slug) ?? 0), 0);
    const Icon = module ? Grid3X3 : chapter ? Layers3 : BookOpen;
    return <button type="button" className="fillword-choice" key={id} onClick={open}>
      <Icon className="fillword-choice-icon" size={21} aria-hidden="true" />
      <span className="fillword-choice-text"><strong>{name}</strong><small>{detail}</small>
        {overview && <span className="fillword-stars"><Star size={13} aria-hidden="true" />{stars} / {slugs.length * 3}<span className="sr-only"> звёзд</span></span>}
      </span>
      <ChevronRight size={18} aria-hidden="true" />
    </button>;
  };
  return <main className="fillword-library">
    <header><button type="button" className="fillword-back" onClick={goBack}><ArrowLeft size={18} aria-hidden="true" />Назад</button></header>
    <p className="fillword-path">{chapter ? [chapter.level, module ? 'Глава «' + chapter.title + '»' : 'Глава', module && 'Модуль'].filter(Boolean).join(' / ') : 'Английский'}</p>
    <h1 ref={titleRef} tabIndex={-1}>{title}</h1>
    {canEdit && !chapter && <button className="fillword-back" onClick={() => navigate('englishCatalogEditor')}>Редактировать каталог</button>}
    {unavailable && <p role="status">Не удалось загрузить звёзды. Филлворды можно открыть.</p>}
    {module ? <section aria-label="Филлворды модуля"><h2>Выберите филлворд</h2><div className="fillword-choices">
      {module.puzzles.map(item => card(item.id, item.title, puzzleDetail(item), [item.id], () => selectCategory(item.id)))}
    </div></section> : chapter ? <section aria-label="Модули главы"><h2>Выберите модуль</h2><div className="fillword-choices">
      {chapter.modules.map(item => card(item.id, item.title, item.puzzles.map(p => p.title).join(' · '),
        item.puzzles.map(p => p.id), () => openFillwordChapter(chapter.id, item.id)))}
    </div></section> : <>
      {(['A1', 'A2', 'B1', 'B2'] as const).map(level => <section key={level} aria-labelledby={'fillword-' + level}>
        <h2 id={'fillword-' + level}>{level}</h2><div className="fillword-choices">
          {chapters.filter(item => item.level === level).map(item => card(item.id, item.title, item.modules.map(m => m.title).join(' · '),
            item.modules.flatMap(m => m.puzzles.map(p => p.id)), () => openFillwordChapter(item.id)))}
        </div></section>)}
      {state.screenHistory.at(-1) !== 'gameMode' && <button className="fillword-back" type="button" onClick={() => navigate('gameMode')}>Другие режимы игры <ArrowRight size={17} aria-hidden="true" /></button>}
    </>}
  </main>;
}
