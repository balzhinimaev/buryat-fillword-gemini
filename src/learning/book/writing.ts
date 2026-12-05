import type { MessageFact } from '../../data/books/en-ru/applied';

export function hasEnglishReply(text: string) {
  const words = text.toLowerCase().match(/[a-z]+(?:['’-][a-z]+)*/g) ?? [];
  return new Set(words).size >= 2;
}

export function missingFacts(text: string, facts: MessageFact[]) {
  const normal = text.normalize('NFKC').replace(/[’‘]/g, "'").toLowerCase();
  return facts.filter(fact => !fact.pattern.test(fact.ignore ? normal.replace(fact.ignore, ' ') : normal)).map(fact => fact.hint);
}

const askRecipient: MessageFact = {
  hint: 'Задайте адресату вопрос или попросите уточнить деталь.',
  pattern: /\?|\b(?:i (?:wonder|would like to know)|please (?:tell|let|confirm|explain)|(?:can|could|would|will) (?:you|we|i)|let (?:me|us) know)\b/,
};
const checkpointFacts: Record<string, MessageFact[]> = {
  'a1-art': [
    { hint: 'Укажите время встречи с минутами.', pattern: /\b(10[:. ]30|1030|ten[ -]thirty|half (?:past )?ten)\b/ },
    { hint: 'Назовите новую комнату.', pattern: /\b(room (?:number |no\.? )?(?:two|2)|second room)\b/ },
  ],
  'a1-swim': [
    { hint: 'Укажите время встречи с минутами.', pattern: /\b(0?9[:. ]15|0?915|nine[ -]fifteen|quarter past nine)\b/ },
    { hint: 'Подтвердите новые ворота.', pattern: /\b(gate (?:number |no\.? )?(?:3|three)|third gate)\b/ },
  ],
  'a2-rail': [
    { hint: 'Укажите новое время отправления.', pattern: /\b((?:14|0?2)[:. ]40|1440|two[ -]forty|twenty (?:minutes )?to three)\b/ },
    { hint: 'Укажите номер новой платформы.', pattern: /\b(platform (?:number |no\.? )?(?:5|five)|fifth platform)\b/ },
    { hint: 'Уточните место встречи с Джо после прибытия.', pattern: /\b(?:(?:outside|out front|in front of|in front|by the entrance (?:of|to))\s+(?:(?:the|leeds|train|railway|rail|main)\s+)*station|station.{0,18}(?:entrance|exit|doors?|outside|out front))\b/ },
  ],
  'a2-visit': [
    { hint: 'Добавьте новое время приёма.', pattern: /\b(11[:. ]30|1130|eleven[ -]thirty|half (?:past )?eleven)\b/ },
    { hint: 'Укажите новый кабинет.', pattern: /\b(room (?:number |no\.? )?(?:eight|8)|eighth room)\b/ },
    { hint: 'Напомните Ким, где встретитесь.', pattern: /\b(bus[- ]?stop|bus shelter|bus station)\b/ },
  ],
  'b1-work': [
    { hint: 'Уточните, какую смену вы выбираете. Укажите место или вид работы.', pattern: /\b(garden(?:ing)?|librar(?:y|ian)|computer|outdoor)\w*\b/ },
    { hint: 'Упомяните, что обучение за компьютером доступно одному волонтёру.', pattern: /\b(?:(?:only |just )?(?:one|1|a single) (?:of us|trainee|place|person|member|volunteer|new|spot)|(?:only|just) (?:me|you|him|her|my friend)|(?:room|space|training|train|teach|show|place|slot) for (?:one|1)|only (?:one|1) (?:can|could|will|may))\b/ },
    askRecipient,
  ],
  'b1-housing': [
    { hint: 'Назовите выбранное жильё.', pattern: /\b(park house|market rooms?)\b/ },
    { hint: 'Укажите, за какую ночь колледж покроет разницу.', pattern: /\b(?:(?:first|1st|opening) (?:night|evening)|night (?:one|1)|night of arrival)\b/ },
    askRecipient,
  ],
};
// In the B1 tasks the learner chooses their own argument. Judge those using the published rubric.
export function writingHints(id: string, message: string) {
  if (!hasEnglishReply(message)) return ['Напишите адресату осмысленную фразу по-английски.'];
  return missingFacts(message, checkpointFacts[id] ?? []);
}
