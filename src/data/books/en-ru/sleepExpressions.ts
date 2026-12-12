import type { ExpressionTopic } from './expressions';

// Original teaching material; editorial references: docs/sleep-content-20261212.md.
export const sleepTopics: ExpressionTopic[] = [
  {
    "id": "sleep-routine",
    "chapter": "en-23",
    "title": "Сон и привычки: задремать, проснуться, обдумать",
    "body": "Bedtime — обычное время ложиться спать: It's past my bedtime — уже позже того времени, когда я обычно ложусь. Mattress — матрас, на котором лежат; duvet — мягкое одеяло с пуховым или синтетическим наполнителем. Duvet — обычное британское слово; в американской речи для похожей вещи часто используют comforter. Уже знакомые pillow «подушка» и blanket «одеяло» можно повторить без новых карточек. Alarm в этой теме — будильник или его сигнал: set an alarm for seven — поставить будильник на семь. В другом контексте alarm может означать сигнал тревоги; здесь речь не об опасности.\n\nNap — короткий сон, особенно днём: have a nap или take a nap. Оба сочетания правильные. Sleepy — сонный, хотящий спать: I feel sleepy. Это не совсем то же самое, что tired «уставший»: человек может устать, но ещё не хотеть спать. Awake здесь — прилагательное «не спящий»: I am awake, stay awake. Не говорите I am wake, если имеете в виду своё состояние. Wake up — проснуться, а get up — встать с постели; это не всегда происходит одновременно.\n\nDream здесь — сон, сновидение: I had a strange dream. В другом контексте a dream может быть мечтой; в этом филлворде дано значение, связанное со сном. Nightmare — пугающий, неприятный сон: I had a nightmare. В переносном смысле a nightmare бывает очень неприятной ситуацией, но упражнение со словом закрепляет именно сон. Yawn — зевать, часто от сонливости или скуки; snore — храпеть во сне. Сравните: I yawned during the film и I could hear someone snoring. Одна фраза о зевоте не сообщает, что человек уже уснул.\n\nOversleep — проспать, проснуться позже, чем собирался: I overslept and missed the bus. Формы oversleep — overslept — overslept. Sleep in — спать утром дольше обычного: We can sleep in on Sunday. Формы sleep — slept — slept. Sleep in часто описывает запланированный поздний подъём, но само по себе не доказывает, что человек сделал это намеренно. Oversleep прямо указывает на сон дольше намеченного; оно не обязательно означает много часов сна. Для точного рассказа уточните: I planned to get up at seven, but I woke up at nine.\n\nDoze off — задремать, начать засыпать, особенно непреднамеренно: I dozed off on the sofa. Объект не нужен: I dozed off, не I dozed it off. Toss and turn — ворочаться в постели, особенно когда не удаётся уснуть: I tossed and turned last night. Оба глагола меняются во времени. Это описание движения, а не утверждение, что человек крепко спал. A light sleeper — человек с чутким сном, которого легко разбудить: I'm a light sleeper. Light здесь не про вес или включённый свет; перед sleeper в единственном числе нужен a.\n\nSleep on it — отложить решение до следующего дня, чтобы всё обдумать: Let me sleep on it. I'll answer tomorrow. Здесь it обозначает предложение или вопрос, а не предмет, на котором нужно спать. Это ещё не согласие и не отказ. Нейтрально: Let me think about it until tomorrow. Hit the sack — разговорное «отправиться спать»: I'm tired. I'm going to hit the sack. Здесь никто не ударяет мешок. Нейтрально: go to bed. Выражение уместно в непринуждённом разговоре, а не как универсальная замена во всех стилях.\n\nРасскажите о вчерашнем вечере с Past Simple: I set an alarm, but I overslept. I felt sleepy at breakfast. Set — set — set, feel — felt — felt. Для обычной привычки нужен Present Simple: I usually set an alarm. Не смешивайте «когда лёг», «когда уснул», «когда проснулся» и «когда встал». Тема даёт повседневную лексику A2 и дополнительную разговорную практику B1; идиомы можно осваивать постепенно.",
    "items": [
      {
        "id": "expression-sleep-doze-off",
        "text": "doze off",
        "ru": "задремать",
        "example": [
          "I dozed off on the sofa.",
          "Я задремал на диване."
        ],
        "note": "Начать засыпать, особенно непреднамеренно. Dozed off — прошедшее время; прямой объект не нужен.",
        "prompt": "I dozed ___ on the sofa. — Дополните фразовый глагол «задремал».",
        "answers": [
          "off"
        ]
      },
      {
        "id": "expression-sleep-sleep-in",
        "text": "sleep in",
        "ru": "спать утром дольше обычного",
        "example": [
          "We can sleep in on Sunday.",
          "В воскресенье мы можем поспать подольше."
        ],
        "note": "Sleep in — позже обычного; oversleep — дольше, чем намеревались. Sleep in часто бывает запланированным, но намерение определяется контекстом.",
        "prompt": "We can sleep ___ on Sunday. — Впишите частицу: «поспать утром дольше обычного».",
        "answers": [
          "in"
        ]
      },
      {
        "id": "expression-sleep-toss-turn",
        "text": "toss and turn",
        "ru": "ворочаться в постели",
        "example": [
          "I tossed and turned last night.",
          "Прошлой ночью я ворочался в постели."
        ],
        "note": "Двигаться и переворачиваться, особенно когда не удаётся уснуть. В Past Simple меняются оба глагола: tossed and turned.",
        "prompt": "I tossed and ___ last night. — Дополните «ворочался», используя Past Simple.",
        "answers": [
          "turned"
        ]
      },
      {
        "id": "expression-sleep-sleep-on",
        "text": "sleep on it",
        "ru": "отложить решение до завтра, чтобы обдумать",
        "example": [
          "Let me sleep on it. I will answer tomorrow.",
          "Дай мне обдумать это до завтра. Я отвечу завтра."
        ],
        "note": "It обозначает обсуждаемый вопрос. Фраза не означает согласие; нейтрально: Let me think about it until tomorrow.",
        "prompt": "Let me sleep ___ it. — Я хочу обдумать это и решить завтра; впишите предлог.",
        "answers": [
          "on"
        ]
      },
      {
        "id": "expression-sleep-hit-sack",
        "text": "hit the sack",
        "ru": "отправиться спать (разговорное)",
        "example": [
          "I am tired. I am going to hit the sack.",
          "Я устал. Собираюсь отправиться спать."
        ],
        "note": "Неформальная идиома, не буквальный удар по мешку. Нейтрально: go to bed. Также встречается hit the hay.",
        "prompt": "I am going to hit the ___. — Дополните разговорную идиому «отправиться спать».",
        "answers": [
          "sack",
          "hay"
        ]
      },
      {
        "id": "expression-sleep-light-sleeper",
        "text": "a light sleeper",
        "ru": "человек с чутким сном",
        "example": [
          "I am a light sleeper; quiet noises wake me up.",
          "У меня чуткий сон: даже тихие звуки меня будят."
        ],
        "note": "Light здесь означает «легко просыпающийся», а не лёгкий по весу. A sleeper — исчисляемое существительное: I am a light sleeper.",
        "prompt": "I am a ___ sleeper; quiet noises wake me up. — У меня чуткий сон; впишите прилагательное.",
        "answers": [
          "light"
        ]
      }
    ],
    "rolePlay": {
      "title": "Диалог: вечерние планы и поздний подъём",
      "task": "Прочитайте разговор по ролям. В своей версии замените время будильника и занятие на воскресенье. Используйте doze off, sleep in и sleep on it. Объясните, почему поздний подъём в субботу был нежелательным, а воскресный можно запланировать. Это самостоятельная речевая практика без автоматической оценки произношения.",
      "dialogue": [
        [
          "Maya: You look sleepy. Did you go to bed late?",
          "Майя: Ты выглядишь сонным. Ты поздно лёг?"
        ],
        [
          "Leo: Yes. I dozed off on the sofa, then went to bed. I set an alarm for seven, but I overslept.",
          "Лео: Да. Я задремал на диване, а потом лёг в постель. Поставил будильник на семь, но проспал."
        ],
        [
          "Maya: We have no plans on Sunday morning, so we can sleep in. Shall we visit the museum in the afternoon?",
          "Майя: На воскресное утро у нас нет планов, так что можно поспать подольше. Сходим в музей после обеда?"
        ],
        [
          "Leo: Let me sleep on it. I will tell you tomorrow.",
          "Лео: Дай мне обдумать это до завтра. Завтра скажу."
        ],
        [
          "Maya: Of course. I am a light sleeper, so please keep the TV quiet tonight.",
          "Майя: Конечно. У меня чуткий сон, поэтому сегодня вечером, пожалуйста, сделай телевизор потише."
        ],
        [
          "Leo: No problem. I am going to hit the sack now. Good night!",
          "Лео: Без проблем. Я сейчас собираюсь спать. Спокойной ночи!"
        ]
      ]
    },
    "situations": [
      {
        "id": "sleep-late-intention",
        "type": "choice",
        "prompt": "Лео собирался проснуться в семь, но проснулся в девять и опоздал. Какой глагол прямо передаёт «проспал дольше, чем собирался»?",
        "options": [
          "He overslept.",
          "He yawned.",
          "He set an alarm."
        ],
        "answer": "He overslept.",
        "explanation": "Overslept — Past Simple от oversleep. Yawned означает «зевнул», а set an alarm — «поставил будильник». Sleep in само по себе лишь описывает подъём позже обычного."
      },
      {
        "id": "sleep-decision-meaning",
        "type": "choice",
        "prompt": "В диалоге Лео отвечает на приглашение: “Let me sleep on it.” Что уже известно о его решении?",
        "options": [
          "Он уже согласился пойти в музей.",
          "Он хочет обдумать предложение до завтра.",
          "Он просит разрешения поспать в музее."
        ],
        "answer": "Он хочет обдумать предложение до завтра.",
        "explanation": "В данном контексте sleep on it означает отложить решение до следующего дня и обдумать вопрос. Ответ пока не является ни согласием, ни отказом."
      },
      {
        "id": "sleep-awake-state",
        "type": "choice",
        "prompt": "Скажите «Я уже не сплю, но ещё в постели», описывая состояние, а не привычку.",
        "options": [
          "I am wake, but I am still in bed.",
          "I am sleepy, so I am already out of bed.",
          "I am awake, but I am still in bed."
        ],
        "answer": "I am awake, but I am still in bed.",
        "explanation": "Awake здесь — прилагательное после am. Wake — глагол, поэтому am wake не подходит. Можно проснуться, но ещё не встать: wake up и get up различаются."
      },
      {
        "id": "sleep-past-order",
        "type": "order",
        "prompt": "Соберите «Вчера я задремал на диване», начав с I и поставив yesterday в конец.",
        "tokens": [
          "sofa",
          "off",
          "yesterday.",
          "I",
          "the",
          "dozed",
          "on"
        ],
        "answer": "I dozed off on the sofa yesterday.",
        "explanation": "Dozed off — задремал, Past Simple. On the sofa — на диване. Здесь off входит во фразовый глагол, а on вводит место действия."
      }
    ]
  }
];
