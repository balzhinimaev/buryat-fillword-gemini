import { File, OpenFile, PreopenDirectory, WASI } from '@bjorn3/browser_wasi_shim';
import engineUrl from '@echogarden/flite-wasi/flite.wasm?url';

export interface SpeechRequest {
  text: string;
  voice: 'slt' | 'rms';
  slow: boolean;
}

let engine: WebAssembly.Module | undefined;

self.onmessage = async ({ data }: MessageEvent<SpeechRequest>) => {
  try {
    if (!engine) {
      const response = await fetch(engineUrl);
      if (!response.ok) throw new Error('Voice download failed');
      engine = await WebAssembly.compile(await response.arrayBuffer());
    }
    const source = data.text
      .replace(/([^.!?\s])\s*\n/g, '$1. ')
      .replace(/[‘’]/g, "'")
      .replace(/[“”]/g, '"')
      .replace(/[—–]/g, ', ');
    const output = new File([]);
    const directory = new PreopenDirectory(
      '.',
      new Map([
        ['input.txt', new File(new TextEncoder().encode(source))],
        ['audio.wav', output],
      ]),
    );
    const args = [
      'flite',
      '-voice',
      data.voice,
      '--setf',
      'duration_stretch=' + (data.slow ? '1.3' : '1'),
      '-f',
      'input.txt',
      '-o',
      'audio.wav',
    ];
    const wasi = new WASI(
      args,
      [],
      [new OpenFile(new File([])), new OpenFile(new File([])), new OpenFile(new File([])), directory],
      { debug: false },
    );
    const instance = await WebAssembly.instantiate(engine, { wasi_snapshot_preview1: wasi.wasiImport });
    const status = wasi.start(instance as Parameters<WASI['start']>[0]);
    if (status !== 0 || output.data.length <= 44) throw new Error('Empty recording');
    self.postMessage(new Blob([new Uint8Array(output.data)], { type: 'audio/wav' }));
  } catch {
    self.postMessage(null);
  }
};
