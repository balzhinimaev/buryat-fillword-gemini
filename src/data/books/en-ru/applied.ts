export interface MessageFact { hint: string; pattern: RegExp; ignore?: RegExp }
export interface SpokenLine { id: string; text: string }
export interface DialoguePath {
  intent: string;
  openingModel?: string;
  reply: SpokenLine;
  clarification?: { question: string; options: string[]; answer: string; clue: string };
  questionTask: string;
  questionModel: string;
  closing: SpokenLine;
  finalTask: string;
  facts: MessageFact[];
  finalModel: string;
}
export interface DialogueCase {
  title: string; scene: string; opening: SpokenLine;
  question: string; options: [string, string, string]; answer: string; clue: string;
  task: string; model: string; paths: DialoguePath[];
}
export interface AppliedLesson {
  id: string; level: 'A2' | 'B1'; title: string; chapter: string;
  outcome: string; versions: [DialogueCase, DialogueCase];
}
const line = (id: string, text: string): SpokenLine => ({ id, text });
function afternoonHour(hint: string, n: number, word: string): MessageFact {
  const hour = `(?:${n + 12}[:.]?00|0?${n}(?:[:.]00)?|${word})`;
  return {
    hint,
    // A reference such as “half past two” has different minutes.
    ignore: new RegExp(String.raw`\b(?:past|to)\s+${word}\b`, 'gi'),
    pattern: new RegExp(String.raw`(?:^|[^\w:.])${hour}(?:\s*p\.?m\.?)?\b(?![:.]\d|[- ](?:fifteen|thirty|forty|twenty|ten|five)|\s*(?:a\.?m\b|in the morning))`, 'i'),
  };
}
const fact = (hint: string, pattern: RegExp): MessageFact => ({ hint, pattern });

export const appliedLessons: AppliedLesson[] = [
  { id: 'talk-a2', level: 'A2', title: 'Как поддержать разговор', chapter: 'en-13',
    outcome: 'Отреагируйте на неожиданный ответ, задайте свой вопрос и договоритесь о встрече.',
    versions: [
      { title: 'Что делать в субботу?', scene: 'Вы позвали Сэма в кино. Прослушайте его ответ и решите, что предложить.',
        opening: line('social-film', 'I would love to go to the cinema with you, but my sister is visiting on Saturday. She is only here for the weekend, so I would like to spend some time with her, too.'),
        question: 'Почему Сэм пока не подтвердил встречу?', options: ['Он уже видел фильм', 'К нему приезжает сестра', 'Он работает в субботу'], answer: 'К нему приезжает сестра',
        clue: 'Послушайте, как Сэм заканчивает фразу после but.',
        task: 'Ответьте Сэму по-английски. Покажите, что поняли причину, и сделайте предложение.',
        model: 'It would be nice to meet your sister. Would she like to come with us?',
        paths: [
          { intent: 'Пригласить сестру', reply: line('social-film-sister', 'Thanks! She would like that. She likes funny films, but she has to leave before dinner.'),
            questionTask: 'Уточните, когда или где удобно встретиться втроём.', questionModel: 'What time would be good for both of you?',
            closing: line('social-film-rail', 'How about two o’clock in the afternoon? Let’s meet at the station and walk there together.'),
            finalTask: 'Подтвердите время и место встречи в сообщении Сэму.',
            facts: [afternoonHour('Сверьте с записью время встречи на вокзале.', 2, 'two'),fact('Уточните место, откуда вы пойдёте вместе.', /\b(station|railway terminal)\b/i)],
            finalModel: 'Great! See you both at the station at two.' },
          { intent: 'Предложить другой день', openingModel: 'Of course, enjoy the weekend with your sister! Could we go another day?', reply: line('social-film-later', 'Another day would be great. My sister goes home on Sunday night. I finish work early on Monday.'),
            questionTask: 'Спросите, где или когда встретиться после работы.', questionModel: 'Where shall we meet after work on Monday?',
            closing: line('social-film-cafe', 'Let’s meet on Monday at the café next to the cinema. I can buy the tickets on my way.'),
            finalTask: 'Подтвердите день и место встречи.',
            facts: [fact('Уточните день после выходных.', /\bmon(day)?\b/i), fact('Назовите место, в котором вы встретитесь.', /\b(?:caf[eé]|coffee\s?shop)(?![a-zé])/i)],
            finalModel: 'Monday works for me. See you at the café by the cinema!' },
        ] },
      { title: 'Прогулка после занятия', scene: 'Вы предложили Ане пойти в парк после курса. У неё есть встречное условие.',
        opening: line('social-park', 'A walk sounds lovely! I have to collect my cousin from the library after class, though. It is his first visit here, and he doesn’t know the way to my house.'),
        question: 'Зачем Ане нужно зайти в библиотеку?', options: ['Вернуть книгу', 'Поработать', 'Встретить двоюродного брата'], answer: 'Встретить двоюродного брата',
        clue: 'Обратите внимание, кого она упоминает после collect.',
        task: 'Отреагируйте на её планы и предложите, как провести время вместе.',
        model: 'Why don’t we all go together? Does your cousin like walking?',
        paths: [
          { intent: 'Позвать брата на прогулку', reply: line('social-park-cousin', 'Good idea! He enjoys walking, but he gets tired if we go too far. He has never seen the lake.'),
            questionTask: 'Задайте вопрос, который поможет выбрать короткий маршрут.', questionModel: 'Where could we start a short walk to the lake?',
            closing: line('social-park-bridge', 'Let’s start at the bridge at three. The lake is only ten minutes from there.'),
            finalTask: 'Сообщите брату время и место начала прогулки.',
            facts: [afternoonHour('Назовите время встречи у моста.', 3, 'three'),fact('Назовите место начала прогулки.', /\bbridge\b/i)],
            finalModel: 'Meet us at the bridge at three. We can walk to the lake together.' },
          { intent: 'Погулять в другой день', openingModel: 'I hope your cousin has a good visit. Would tomorrow work for a walk?', reply: line('social-park-later', 'I can go tomorrow instead. I have a music lesson in the morning, but my afternoon is free.'),
            questionTask: 'Уточните место или время для новой встречи.', questionModel: 'Where can we meet in the afternoon?',
            closing: line('social-park-museum', 'Tomorrow at four would be perfect. I’ll wait outside the museum.'),
            finalTask: 'Напишите Ане, во сколько и у какого здания увидитесь.',
            facts: [afternoonHour('Добавьте согласованное время.', 4, 'four'),fact('Уточните здание, у которого вас будут ждать.', /\bmuseum\b/i)],
            finalModel: 'See you outside the museum at four tomorrow!' },
        ] },
    ] },
  { id: 'brief-b1', level: 'B1', title: 'Понять новость и пересказать главное', chapter: 'en-19',
    outcome: 'Прослушайте местную новость и передайте человеку сведения, от которых зависят его планы.',
    versions: [
      { title: 'Изменился маршрут автобуса', scene: 'Друг ездит на работу на автобусе № 8 утром. Он пропустил выпуск местного радио. Выясните, что ему важно знать.',
        opening: line('news-bus', 'Good morning. Here is some travel news for people who use the number eight bus. From Monday, buses travelling towards the city centre will no longer stop outside the market in the morning. Workers are repairing the pavement there, and the space is too narrow for people to wait safely. The temporary stop will be outside the library, a short walk along King Street. Please remember that this change only affects journeys into the centre before ten in the morning. If you are travelling home in the afternoon, use your usual stop at the market. The ticket price has not changed. The bus company expects the work to take two weeks, but that date depends on the weather. It will put a new notice in the library window when the market stop is ready to open again.'),
        question: 'Какая информация нужна другу для утренней поездки?', options: ['Ему нужен более дорогой билет', 'Посадка в центр временно в другом месте', 'Рейс отменили на весь день'], answer: 'Посадка в центр временно в другом месте',
        clue: 'Прослушайте начало до слов temporary stop. Что именно изменилось?',
        task: 'Передайте другу суть своими словами по-английски. Он хочет понять, меняется ли его обычная поездка.',
        model: 'Your bus still runs, but the morning stop into town is moving while they repair the pavement.',
        paths: [{ intent: 'Уточнить поездку друга', reply: line('news-bus-question', 'I normally catch it at half past eight. Someone said it was the same in both directions. What about coming home after work?'),
          clarification: { question: 'Что другу важно уточнить?', options: ['Сколько теперь стоит билет', 'Где выйти после работы', 'Когда закончится ремонт'], answer: 'Где выйти после работы', clue: 'Послушайте его последний вопрос. О какой части дня он спрашивает?' },
          questionTask: 'Ответьте про обратную дорогу и уточните у друга важную деталь поездки.', questionModel: 'Your afternoon stop is the same. Are you going into town on Monday morning?',
          closing: line('news-bus-confirm', 'Yes, Monday morning. Could you text me which day the change starts and where to wait? I will save your message.'),
          finalTask: 'Напишите другу, с какого дня действует изменение и где утром ждать автобус.',
          facts: [fact('Укажите день начала изменения.', /\bmon(day)?\b/i),fact('Назовите здание у новой остановки.', /\blibrary\b/i)],
          finalModel: 'From Monday, wait outside the library for the morning bus into town. You can still get off at the market after work.' }],
      }, { title: 'Новые правила в бассейне', scene: 'Сосед хочет поплавать в субботу утром. Он слышал, что бассейн закроют. Прослушайте объявление и помогите ему решить, стоит ли идти.',
        opening: line('news-pool', 'There has been some confusion about this weekend at Northside Pool. A swimming competition is taking place on Saturday morning, but the building is not closing. The large pool will be used by the teams until lunchtime. Visitors can use the small pool as usual, including families with young children. If you want to swim lengths in the large pool, the first public session begins at two in the afternoon. You must book that session online before you arrive, even if you have a membership card. This is because the staff need to know how many swimmers to expect after the competition. You do not need to book for the small pool. Spectators should enter through the side door, while swimmers should continue to use the main entrance. The normal timetable returns on Sunday.'),
        question: 'Как новость меняет планы человека, который хочет плавать в большом бассейне?', options: ['Нужно выбрать дневной сеанс', 'Придётся ждать до понедельника', 'Вход только для участников соревнований'], answer: 'Нужно выбрать дневной сеанс',
        clue: 'Послушайте, что говорят после слов swim lengths in the large pool.',
        task: 'Объясните соседу своими словами, что будет открыто в субботу утром и какие у него есть варианты.',
        model: 'The building is open. You can use the small pool in the morning, or wait until the afternoon for the large one.',
        paths: [{ intent: 'Уточнить, как попасть на сеанс', reply: line('news-pool-question', 'I would rather wait for the large pool. I already have a membership card. Can I just turn up at the desk?'),
          clarification: { question: 'На что рассчитывает сосед?', options: ['Что ему разрешат плавать с командой', 'Что малый бассейн можно забронировать', 'Что с картой можно прийти без брони'], answer: 'Что с картой можно прийти без брони', clue: 'Послушайте, что он хочет сделать после слов membership card.' },
          questionTask: 'Объясните правило для владельца карты и задайте уточняющий вопрос.', questionModel: 'Members have to book too. Do you have access to the pool website?',
          closing: line('news-pool-confirm', 'Yes, I have my phone. Please send me the start time and tell me how to reserve my place.'),
          finalTask: 'Напишите соседу время первого сеанса в большом бассейне и способ бронирования.',
          facts: [afternoonHour('Сообщите время первого сеанса.', 2, 'two'),fact('Укажите, как забронировать место.', /\b(online|on the (?:pool.?s? )?(?:web\s?site|internet)|via the (?:web\s?site|internet)|on their site)\b/i)],
          finalModel: 'The first public session is at two in the afternoon. Book online before you go, even with your membership card.' }],
      },
    ] },
];
