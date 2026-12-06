import { useEffect, useRef, useState } from 'react';
import { ChevronRight, Headphones, Volume2 } from 'lucide-react';
import type { WordData } from '../types';
import { cn } from '../utils/cn';
import { shuffle } from '../utils/shuffle';
import { useTheme } from '../theme/ThemeContext';
import type { useEnglishWordAudio } from '../hooks/useEnglishWordAudio';

interface Question { word: WordData; options: string[] }
type Props = { words: WordData[]; audio: ReturnType<typeof useEnglishWordAudio> };

export function FillwordListening({ words, audio }: Props) {
  const { theme, isDark } = useTheme();
  const [questions, setQuestions] = useState<Question[]>([]);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<string>();
  const [revealed, setRevealed] = useState(false);
  const [misses, setMisses] = useState<WordData[]>([]);
  const heading = useRef<HTMLHeadingElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const question = questions[index];
  const translations = new Map(words.map(w => [w.ru.trim().toLowerCase(), w]));
  const button = cn('min-h-11 rounded-xl px-3 py-2 text-sm font-semibold', isDark ? 'bg-white/10' : 'bg-stone-100', theme.text.primary);
  const action = 'min-h-11 w-full rounded-xl px-3 py-2 text-sm font-semibold ui-accent-fill text-white';

  useEffect(() => {
    if (questions.length) heading.current?.focus({ preventScroll: true });
  }, [index, questions]);

  function start(pool: WordData[]) {
    const next = shuffle(pool).slice(0, 3).map(word => {
      const other = [...translations.values()].filter(w => w.ru.trim().toLowerCase() !== word.ru.trim().toLowerCase());
      return { word, options: shuffle([word.ru, ...shuffle(other).slice(0, 2).map(w => w.ru)]) };
    });
    setQuestions(next);
    setIndex(0);
    setPicked(undefined);
    setRevealed(false);
    setMisses([]);
    audio.play(next[0].word.bur);
  }
  function advance() {
    if (!question || picked === undefined) return;
    if (picked !== question.word.ru) setMisses(previous => [...previous, question.word]);
    const next = index + 1;
    setIndex(next);
    setPicked(undefined);
    setRevealed(false);
    if (questions[next]) audio.play(questions[next].word.bur);
    else audio.stop();
  }
  function close() {
    audio.stop();
    setQuestions([]);
    requestAnimationFrame(() => trigger.current?.focus({ preventScroll: true }));
  }
  const listen = (word: WordData) => <button type="button" className={cn(button, 'flex w-full items-center gap-2 text-left')}
    key={word.bur} aria-label={'Послушать ' + word.bur.toLowerCase()} onClick={() => audio.play(word.bur)}>
    <Volume2 size={16} aria-hidden="true" /><span lang="en">{word.bur.toLowerCase()}</span>
    <span className={cn('ml-auto text-right font-normal', theme.text.secondary)}>{word.ru}</span>
  </button>;

  if (!words.length) return null;
  return <section aria-label="Повторение слов" className={cn('relative z-10 mx-5 mb-3 space-y-2', theme.text.primary)}>
    {!questions.length ? <>
      {translations.size > 1 && <button type="button" ref={trigger} className={cn(action, 'flex items-center gap-3 text-left')}
        aria-labelledby="fillword-listening-title" aria-describedby="fillword-listening-description" onClick={() => start([...translations.values()])}>
        <Headphones size={22} aria-hidden="true" />
        <span className="flex-1"><strong id="fillword-listening-title" className="block">Аудиоблиц</strong>
          <span id="fillword-listening-description" className="block text-xs font-normal">Угадайте перевод найденных слов на слух</span></span>
        <ChevronRight size={17} aria-hidden="true" />
      </button>}
      <details>
        <summary className="cursor-pointer rounded-lg py-2 text-sm font-semibold">Слова раунда ({words.length})</summary>
        <div className="space-y-1">{words.map(listen)}</div>
      </details>
    </> : question ? <>
      <h3 ref={heading} tabIndex={-1} className="font-bold">Аудиоблиц · {index + 1} из {questions.length}</h3>
      <p className={cn('text-sm', theme.text.secondary)}>Послушайте слово и выберите перевод.</p>
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" className={cn(button, 'inline-flex items-center gap-2')} onClick={() => audio.play(question.word.bur)}>
          <Volume2 size={16} aria-hidden="true" />Послушать ещё раз
        </button>
        {!revealed && picked === undefined && <button type="button" className={cn(button, 'bg-transparent underline')} onClick={() => setRevealed(true)}>Показать слово</button>}
        {revealed && picked === undefined && <strong lang="en">{question.word.bur.toLowerCase()}</strong>}
      </div>
      <div className="grid gap-1.5" role="group" aria-label="Варианты перевода">
        {question.options.map(ru => <button key={ru} type="button" disabled={picked !== undefined}
          className={cn(button, 'border border-transparent text-left', picked !== undefined && ru === question.word.ru && 'border-emerald-500',
            picked === ru && ru !== question.word.ru && 'border-red-500')}
          onClick={() => setPicked(ru)}>{ru}</button>)}
      </div>
      {picked !== undefined && <>
        <p role="status" className="text-sm"><strong>{picked === question.word.ru ? 'Верно!' : 'Правильный ответ'}</strong> <span lang="en">{question.word.bur.toLowerCase()}</span> — {question.word.ru}.</p>
        <button type="button" className={action} onClick={advance}>{index + 1 < questions.length ? 'Следующее слово' : 'Итог блица'}</button>
      </>}
      <button type="button" className="min-h-11 text-sm underline" onClick={close}>К результату филлворда</button>
    </> : <>
      <h3 ref={heading} tabIndex={-1} className="font-bold">Верных ответов {questions.length - misses.length} из {questions.length}</h3>
      {misses.length > 0 && <>
        <p className={cn('text-sm', theme.text.secondary)}>Слова для повторения</p>
        {misses.map(listen)}
        <button type="button" className={action} onClick={() => start(misses)}>Повторить ошибки</button>
      </>}
      <button type="button" className={button} onClick={close}>К результату филлворда</button>
    </>}
    {audio.notice && <p role="status" className={cn('text-xs', theme.text.secondary)}>{audio.notice}</p>}
  </section>;
}
