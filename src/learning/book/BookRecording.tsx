import { useRef, useState } from 'react';
import { audioPath } from '../../data/books/en-ru/practical';

export function BookRecording({ id, label, onListened }: { id: string; label: string; onListened?: () => void }) {
  const audio = useRef<HTMLAudioElement>(null);
  const [speed, setSpeed] = useState(1);
  const [failed, setFailed] = useState(false);
  return <div className="book-recording" data-b2={id.startsWith('b2/') || undefined}>
    <audio ref={audio} controls preload="metadata" aria-label={label} src={audioPath(id)} onEnded={onListened} onError={() => setFailed(true)} onCanPlay={() => setFailed(false)} />
    {id.startsWith('b2/') && <div className="b2-speed" role="group" aria-label="Скорость воспроизведения"><span aria-hidden="true">Скорость</span>{[0.8, 1].map(rate=>
      <button type="button" aria-label={rate===1?'Обычная скорость':'Медленнее · 0,8×'} key={rate} aria-pressed={speed === rate} onClick={()=>{
        if (audio.current) { audio.current.playbackRate = rate; setSpeed(rate); }
      }}>{rate === 1 ? '1×' : '0,8×'}</button>)}</div>}
    {failed && <p role="alert">Запись не загрузилась. <a href={audioPath(id)} download>Скачать MP3</a> или <button type="button" className="book-button" onClick={() => audio.current?.load()}>Повторить загрузку</button></p>}
  </div>;
}
