import { useCallback, useEffect, useRef, useState } from 'react';
import type { SpeechRequest } from '../learning/book/bookAudio.worker';

import recordings from '../data/englishFillwordRecordings.json';

const recorded = new Set(recordings);

export function useEnglishWordAudio() {
  const [notice, setNotice] = useState('');
  const clips = useRef(new Map<string, string>());
  const worker = useRef<Worker | null>(null);
  const generatingWord = useRef<string | null>(null);
  const cancel = useRef<(() => void) | null>(null);

  const stop = useCallback(() => {
    cancel.current?.();
    cancel.current = null;
    setNotice('');
  }, []);

  useEffect(() => {
    const cache = clips.current;
    return () => {
      cancel.current?.();
      worker.current?.terminate();
      worker.current = null;
      for (const url of cache.values()) URL.revokeObjectURL(url);
      cache.clear();
    };
  }, []);

  const play = useCallback((word: string) => {
    const text = word.toLowerCase();
    if (text === generatingWord.current) return;
    stop();
    let active = true;
    let pendingWorker: Worker | null = null;
    let player: HTMLAudioElement | undefined;

    cancel.current = () => {
      active = false;
      generatingWord.current = null;
      player?.pause();
      if (pendingWorker) {
        pendingWorker.terminate();
        worker.current = null;
      }
    };
    function playClip(url: string, fallback?: () => void) {
      if (!active) return;
      setNotice('');
      const clip = new Audio(url);
      player = clip;
      const failed = () => {
        if (!active || player !== clip) return;
        player = undefined;
        clip.onerror = null;
        if (fallback) fallback();
        else setNotice('Не удалось воспроизвести запись. Попробуйте ещё раз.');
      };
      clip.onerror = failed;
      void clip.play().catch((error: unknown) => {
        if (!active || player !== clip) return;
        if (error instanceof DOMException && error.name === 'NotAllowedError') {
          setNotice('Запись готова. Нажмите на динамик ещё раз.');
        } else {
          failed();
        }
      });
    }
    function generate() {
      if (!active) return;
      generatingWord.current = text;
      setNotice('Готовим произношение…');
      const fail = () => {
        if (!active) return;
        pendingWorker?.terminate();
        worker.current = pendingWorker = null;
        generatingWord.current = null;
        setNotice('Не удалось загрузить озвучку. Попробуйте ещё раз.');
      };
      try {
        const current = worker.current ?? new Worker(new URL('../learning/book/bookAudio.worker.ts', import.meta.url), { type: 'module' });
        worker.current = pendingWorker = current;
        current.onerror = fail;
        current.onmessage = ({ data }: MessageEvent<Blob | null>) => {
          if (!active) return;
          if (!data) return fail();
          current.onerror = current.onmessage = null;
          pendingWorker = null;
          generatingWord.current = null;
          const url = URL.createObjectURL(data);
          clips.current.set(text, url);
          playClip(url);
        };
        current.postMessage({ text, voice: 'slt', slow: false } satisfies SpeechRequest);
      } catch {
        fail();
      }
    }
    const cached = clips.current.get(text);
    if (cached) return playClip(cached);
    if (recorded.has(text)) {
      return playClip(import.meta.env.BASE_URL + 'audio/en-fillwords/' + encodeURIComponent(text) + '.mp3', generate);
    }
    generate();
  }, [stop]);

  return { play, stop, notice };
}
