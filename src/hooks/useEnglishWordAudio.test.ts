import { act, renderHook } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { useEnglishWordAudio } from './useEnglishWordAudio';

afterEach(() => { vi.unstubAllGlobals(); vi.useRealTimers(); });

function setupAudio() {
  const workers: VoiceWorker[] = [];
  class VoiceWorker {
    constructor() { workers.push(this); }
    terminate = vi.fn();
    postMessage = vi.fn();
    onmessage?: (message: { data: Blob | null }) => void;
  }
  const play = vi.fn(() => Promise.resolve());
  const pause = vi.fn();
  vi.stubGlobal('Worker', VoiceWorker);
  const urls: string[] = [];
  vi.stubGlobal('Audio', class {
    constructor(url: string) { urls.push(url); }
    play = play;
    pause = pause;
  });
  vi.stubGlobal('URL', class extends URL {
    static createObjectURL = vi.fn(() => 'blob:voice');
    static revokeObjectURL = vi.fn();
  });
  const hook = renderHook(useEnglishWordAudio);
  return { ...hook, workers, play, pause, urls };
}

it('generates on demand, ignores superseded words, and replays cached speech after a blocked autoplay', async () => {
  const { result, workers, play, pause, unmount } = setupAudio();
  act(() => result.current.play('AIRLOCK'));
  act(() => result.current.play('AIRLOCK'));
  expect(workers).toHaveLength(1);
  act(() => result.current.play('BOOKCASETEST'));
  expect(workers[0].terminate).toHaveBeenCalledOnce();
  act(() => workers[0].onmessage?.({ data: new Blob() }));
  expect(play).not.toHaveBeenCalled();
  expect(workers[1].postMessage).toHaveBeenCalledWith({ text: 'bookcasetest', voice: 'slt', slow: false });
  play.mockRejectedValueOnce(new DOMException('Playback requires a gesture', 'NotAllowedError'));
  await act(async () => { workers[1].onmessage?.({ data: new Blob() }); });
  expect(result.current.notice).toContain('Нажмите на динамик');
  act(() => result.current.play('BOOKCASETEST'));
  expect(play).toHaveBeenCalledTimes(2);
  expect(workers[1].postMessage).toHaveBeenCalledTimes(1);
  expect(result.current.notice).toBe('');
  unmount();
  expect(pause).toHaveBeenCalled();
  expect(URL.revokeObjectURL).toHaveBeenCalledWith('blob:voice');
  expect(workers[1].terminate).toHaveBeenCalledOnce();
});

it('uses the recorded voice first and generates the word if its file cannot be played', async () => {
  const { result, workers, urls, play, unmount } = setupAudio();
  play.mockRejectedValueOnce(new DOMException('Missing recording', 'NotSupportedError'));
  await act(async () => { result.current.play('KEY'); });
  expect(urls[0]).toMatch(/audio\/en-fillwords\/key\.mp3$/);
  expect(workers[0].postMessage).toHaveBeenCalledWith({ text: 'key', voice: 'slt', slow: false });
  act(() => workers[0].onmessage?.({ data: null }));
  expect(result.current.notice).toContain('Не удалось');
  act(() => result.current.play('KEY'));
  expect(play).toHaveBeenCalledTimes(2);
  expect(result.current.notice).toBe('');
  unmount();
});
