import type { Model } from 'vosk-browser';
import type { Recording } from './progress';

let loading: Promise<Model> | undefined;
let users = 0;
let idle: ReturnType<typeof setTimeout>;
async function localModel() {
  if (!loading)
    loading = import('vosk-browser')
      .then(
        ({ Model }) =>
          new Promise<Model>((resolve, reject) => {
            const url = new URL(import.meta.env.BASE_URL + 'speech/en-us/model.tar.gz', document.baseURI);
            const model = new Model(url.href, -1);
            let settled = false;
            const timer = setTimeout(fail, 240000);
            function fail() {
              if (settled) return;
              settled = true;
              clearTimeout(timer);
              model.terminate();
              reject(new Error('Не удалось загрузить модель речи. Проверьте соединение и повторите.'));
            }
            model.on('load', (event) => {
              if (event.event !== 'load') return;
              clearTimeout(timer);
              if (event.result) {
                settled = true;
                resolve(model);
              } else fail();
            });
            model.on('error', fail);
          }),
      )
      .catch((err) => {
        loading = undefined;
        throw err;
      });
  return loading;
}

export async function transcribe(
  blob: Blob,
  signal: AbortSignal,
  onProgress: (percent: number) => void,
): Promise<Recording> {
  if (blob.size > 18 * 1024 * 1024) throw new Error('Выберите запись до 18 МБ и до двух с половиной минут.');
  const audio = await new OfflineAudioContext(1, 1, 16000).decodeAudioData(await blob.arrayBuffer());
  if (signal.aborted) throw new DOMException('Отменено', 'AbortError');
  if (audio.duration < 1 || audio.duration > 151)
    throw new Error('Длина записи должна быть от 1 до 150 секунд.');
  const samples = audio.numberOfChannels === 1 ? audio.getChannelData(0) : new Float32Array(audio.length);
  if (audio.numberOfChannels > 1) {
    for (let channel = 0; channel < audio.numberOfChannels; channel++) {
      const track = audio.getChannelData(channel);
      for (let i = 0; i < track.length; i++) samples[i] += track[i] / audio.numberOfChannels;
    }
  }
  clearTimeout(idle);
  users++;
  try {
    const model = await localModel();
    if (signal.aborted) throw new DOMException('Отменено', 'AbortError');
    const recognizer = new model.KaldiRecognizer(audio.sampleRate);
    recognizer.setWords(true);
    try {
      return await new Promise<Recording>((resolve, reject) => {
        const words: string[] = [];
        let offset = 0,
          finalSent = false,
          finished = false,
          confidence = 0,
          first = Infinity,
          last = 0;
        let timer: ReturnType<typeof setTimeout>;
        function end(error?: Error) {
          if (finished) return;
          finished = true;
          clearTimeout(timer);
          signal.removeEventListener('abort', cancel);
          if (error) reject(error);
          else if (words.length < 2 || confidence / words.length < 0.48)
            reject(
              new Error(
                'Английскую речь не удалось разобрать. Попробуйте более тихое место и запишите ещё раз.',
              ),
            );
          else
            resolve({
              text: words.join(' '),
              seconds: Math.max(0.1, last - first),
              confidence: confidence / words.length,
            });
        }
        function cancel() {
          end(new DOMException('Отменено', 'AbortError'));
        }
        function next() {
          if (finished) return;
          clearTimeout(timer);
          timer = setTimeout(() => end(new Error('Обработка прервалась. Попробуйте ещё раз.')), 60000);
          onProgress(Math.floor((100 * offset) / samples.length));
          if (offset >= samples.length) {
            finalSent = true;
            recognizer.retrieveFinalResult();
            return;
          }
          const slice = samples.subarray(offset, offset + 16000);
          offset += slice.length;
          recognizer.acceptWaveformFloat(slice, audio.sampleRate);
        }
        signal.addEventListener('abort', cancel, { once: true });
        recognizer.on('error', () => end(new Error('Не удалось распознать запись. Попробуйте ещё раз.')));
        recognizer.on('partialresult', next);
        recognizer.on('result', (msg) => {
          if (msg.event !== 'result') return;
          for (const word of msg.result.result ?? []) {
            words.push(word.word);
            confidence += word.conf;
            first = Math.min(first, word.start);
            last = Math.max(last, word.end);
          }
          if (finalSent) end();
          else next();
        });
        next();
      });
    } finally {
      recognizer.remove();
    }
  } finally {
    users--;
    if (!users)
      idle = setTimeout(() => {
        const model = loading;
        loading = undefined;
        void model?.then((m) => m.terminate()).catch(() => {});
      }, 60000);
  }
}
