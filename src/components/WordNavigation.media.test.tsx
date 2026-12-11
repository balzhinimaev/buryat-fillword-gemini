import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { PronunciationControl } from './PronunciationControl';
import { AudioRecorderField } from './contribution/AudioRecorderField';
import { ThemeProvider } from '../theme/ThemeContext';

afterEach(() => { cleanup(); vi.unstubAllGlobals(); });
it.each(['moderator', 'suggestion'])('%s recorder releases permission granted after word unmount', async kind => {
  let resolve!: (stream: MediaStream) => void;
  const stop = vi.fn();
  vi.stubGlobal('navigator', { mediaDevices: { getUserMedia: () => new Promise<MediaStream>(r => { resolve = r; }) } });
  const view = render(<ThemeProvider themeId="light">{kind === 'moderator'
    ? <PronunciationControl label="Слово" canEdit onSave={vi.fn()} onDelete={vi.fn()} />
    : <AudioRecorderField value={null} onChange={vi.fn()} />}</ThemeProvider>);
  fireEvent.click(screen.getByRole('button', { name: 'Записать' }));
  view.unmount();
  await act(async () => resolve({ getTracks: () => [{ stop }] } as unknown as MediaStream));
  expect(stop).toHaveBeenCalledOnce();
});
it.each(['moderator', 'suggestion'])('%s recorder stops without creating a stale draft when leaving a word', kind => {
  const stopTrack = vi.fn(); const stopRecording = vi.fn(); const change = vi.fn();
  class Recorder {
    static instances: Recorder[] = [];
    static isTypeSupported() { return true; }
    state = 'recording';
    onstop = null; ondataavailable = null;
    stream: MediaStream;
    constructor(stream: MediaStream) { this.stream = stream; Recorder.instances.push(this); }
    start() {} stop() { stopRecording(); }
  }
  vi.stubGlobal('MediaRecorder', Recorder);
  vi.stubGlobal('navigator', { mediaDevices: { getUserMedia: async () => ({ getTracks: () => [{ stop: stopTrack }] }) } });
  const view = render(<ThemeProvider themeId="light">{kind === 'moderator'
    ? <PronunciationControl label="Слово" canEdit onSave={vi.fn()} onDelete={vi.fn()} />
    : <AudioRecorderField value={null} onChange={change} />}</ThemeProvider>);
  return act(async () => {
    fireEvent.click(screen.getByRole('button', { name: 'Записать' }));
    await Promise.resolve();
    view.unmount();
    expect(stopRecording).toHaveBeenCalledOnce();
    expect(stopTrack).toHaveBeenCalledOnce();
    expect(Recorder.instances[0].onstop).toBeNull();
    expect(Recorder.instances[0].ondataavailable).toBeNull();
    expect(change).not.toHaveBeenCalled();
  });
});
it('pauses word audio when its detail subtree unmounts', async () => {
  const pause = vi.fn();
  class Audio {
    pause = pause;
    play = async () => {};
  }
  vi.stubGlobal('Audio', Audio);
  const view = render(<ThemeProvider themeId="light"><PronunciationControl label="Слово" url="/word-a.mp3" canEdit={false} onSave={vi.fn()} onDelete={vi.fn()} /></ThemeProvider>);
  await act(async () => fireEvent.click(screen.getByRole('button', { name: 'Прослушать' })));
  view.unmount();
  expect(pause).toHaveBeenCalled();
});
