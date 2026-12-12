import type { ExpressionTopic } from './expressions';

// Original teaching material; editorial references: docs/sound-content-20261212.md.
export const soundTopics: ExpressionTopic[] = [
  {
    "id": "sound-listening",
    "chapter": "en-23",
    "title": "Звуки вокруг нас: слышать, описывать и уточнять",
    "body": "Звуки можно описывать по источнику, характеру и громкости. Здесь новые слова помогают рассказать о комнате, улице или записи, а выражения — попросить собеседника говорить иначе и понять переносный смысл. Это дополнительная практика B1–B2, не обязательный перечень слов уровня. Уже знакомые echo, ring a bell и music to your ears не получают повторных карточек.\n\nWhisper — шептать: Please whisper; the baby is asleep. Murmur — говорить очень тихо, бормотать: She murmured a reply. Murmur не обязательно означает именно шёпот. Оба слова могут быть существительными, но карточки этой темы тренируют глаголы. Rustle — шелестеть или шуршать, как листья, бумага или ткань: The leaves rustled in the wind. Rattle — дребезжать, издавать серию коротких ударов: The loose window rattled. Squeak — издавать короткий высокий звук: The wheel squeaks. Creak — скрипеть при движении или нагрузке: The old stairs creaked. Не устанавливайте жёсткое правило «дверь только creaks»: одна и та же вещь может squeak или creak в зависимости от звука.\n\nBuzz — жужжать, например о пчеле: A bee buzzed past the window. Hiss — шипеть, издавать звук, похожий на длинное s: Steam hissed from the kettle. Hum — ровно гудеть, а о человеке также напевать с закрытым ртом: The fridge hummed; she hummed a tune. Roar — реветь, издавать громкий глубокий звук: The engine roared. Эти слова не закреплены за одним источником: buzz может описывать устройство, roar — двигатель или толпу. Перевод выбирайте по контексту. У hum удваивается m: hummed, humming; у buzz сохраняется zz: buzzed, buzzing.\n\nVolume в этой теме — громкость: Turn the volume down, please. В других контекстах это объём или том книги. Не путайте громкость с высотой звука: a high-pitched sound — высокий звук, a loud sound — громкий. Звук может быть высоким, но тихим. Deafening — оглушительный, очень громкий: a deafening roar. Это прилагательное, а не действие. Deafening silence — отдельное переносное сочетание об особенно заметном отсутствии ответа или реакции; оно не означает физически громкую тишину.\n\nSound — общее название звука; noise часто означает нежелательный, неприятный или громкий звук. Make a noise — шуметь или издать звук: Please do not make a noise; the recording has started. Возможны также make noise и make a lot of noise. Вариант с a часто говорит об отдельном звуке или о шуме в данной ситуации. Это сочетание с make, не do. Не всякий звук обязательно мешает, и noise не всегда описывает очень большую громкость.\n\nSpeak up здесь значит говорить громче: Could you speak up, please? В другом контексте — открыто высказаться; speak up for someone — выступить в чью-либо поддержку. В просьбе о громкости нет дополнения: не speak it up. Формы speak — spoke — spoken. Keep your voice down — говорить тише, не повышать голос. Меняйте your по человеку: I kept my voice down. Формы keep — kept — kept. С please и Could you просьба звучит мягче; само выражение не означает «говорить медленнее». Loud and clear — громко и отчётливо, а переносно — совершенно ясно: I can hear you loud and clear; the message was loud and clear. Во втором случае необязательно кто-то кричал.\n\nAs quiet as a mouse — очень тихо, тише мыши: She was as quiet as a mouse while the baby slept. Это образное сравнение, а не буквальное измерение шума. Fall on deaf ears — остаться без внимания: Our request for a quieter room fell on deaf ears. Здесь просьбу проигнорировали, а не обязательно не расслышали. Формы fall — fell — fallen. Нейтральная альтернатива: Our request was ignored. Идиома не описывает слух конкретного человека и не позволяет судить о его состоянии. Сравните с Could you speak up?: там собеседника действительно плохо слышно, и ему предлагают повысить громкость.\n\nПрочитайте диалог о записи интервью. Назовите источник каждого шума и просьбу, которая помогает разговору. В пропусках вводите только недостающее слово. Затем опишите три звука в знакомом месте и составьте две вежливые просьбы: одну о большей, другую о меньшей громкости.",
    "items": [
      {
        "id": "expression-sound-speak-up",
        "text": "speak up",
        "ru": "говорить громче",
        "example": [
          "Could you speak up, please? I cannot hear you over the traffic.",
          "Не могли бы вы говорить громче? Из-за транспорта я вас не слышу."
        ],
        "note": "Здесь просьба повысить громкость, не замедлить речь. В другом контексте speak up — открыто высказаться.",
        "prompt": "Could you speak ___, please? — Говорите, пожалуйста, громче; используйте speak up.",
        "answers": [
          "up"
        ]
      },
      {
        "id": "expression-sound-voice-down",
        "text": "keep your voice down",
        "ru": "говорить тише; не повышать голос",
        "example": [
          "Could you keep your voice down? The baby is asleep.",
          "Не могли бы вы говорить тише? Ребёнок спит."
        ],
        "note": "Your/my/his выбирается по человеку. Keep — kept — kept. Просьба касается громкости, не скорости речи.",
        "prompt": "Could you keep your voice ___? — Не могли бы вы говорить тише?",
        "answers": [
          "down"
        ]
      },
      {
        "id": "expression-sound-make-noise",
        "text": "make a noise",
        "ru": "шуметь; издать звук",
        "example": [
          "Please do not make a noise; the recording has started.",
          "Пожалуйста, не шумите: запись началась."
        ],
        "note": "Сочетание с make, не do. Также возможны make noise и make a lot of noise.",
        "prompt": "Please do not ___ a noise. — Пожалуйста, не шумите; впишите make или do.",
        "answers": [
          "make"
        ]
      },
      {
        "id": "expression-sound-loud-clear",
        "text": "loud and clear",
        "ru": "громко и отчётливо; совершенно ясно",
        "example": [
          "I can hear you loud and clear now.",
          "Теперь я слышу вас громко и отчётливо."
        ],
        "note": "В the message was loud and clear выражение может обозначать ясность смысла, а не громкость голоса.",
        "prompt": "I can hear you loud and ___. — Я слышу вас громко и отчётливо.",
        "answers": [
          "clear"
        ]
      },
      {
        "id": "expression-sound-quiet-mouse",
        "text": "as quiet as a mouse",
        "ru": "очень тихий; тише мыши",
        "example": [
          "She was as quiet as a mouse while the baby slept.",
          "Она вела себя тише мыши, пока ребёнок спал."
        ],
        "note": "Образное сравнение с as … as. Оно не означает, что рядом действительно есть мышь.",
        "prompt": "She was as quiet as a ___. — Она вела себя тише мыши.",
        "answers": [
          "mouse"
        ]
      },
      {
        "id": "expression-sound-deaf-ears",
        "text": "fall on deaf ears",
        "ru": "остаться без внимания; быть проигнорированным",
        "example": [
          "Our request for a quieter room fell on deaf ears.",
          "Наша просьба о более тихой комнате осталась без внимания."
        ],
        "note": "Идиома о проигнорированной просьбе, не о слухе человека. Прошедшее время fall — fell; нейтрально was ignored.",
        "prompt": "Our request ___ on deaf ears. — Наша просьба осталась без внимания; используйте Past Simple от fall.",
        "answers": [
          "fell"
        ]
      }
    ],
    "rolePlay": {
      "title": "Диалог: записываем интервью без лишнего шума",
      "task": "Прочитайте по ролям. В своей версии замените источники шума и место записи. Попросите одного человека говорить громче, другого — тише, затем подтвердите, что хорошо слышно. Это самостоятельная речевая практика без автоматической оценки произношения.",
      "dialogue": [
        [
          "Maya: The window rattles, and the fridge is humming. Can we record in the next room?",
          "Майя: Окно дребезжит, а холодильник гудит. Можем записать в соседней комнате?"
        ],
        [
          "Leo: Yes. The traffic is deafening in here. Let us move.",
          "Лео: Да. Здесь оглушительный шум транспорта. Давай перейдём."
        ],
        [
          "Maya: This is better. Could you speak up, please? You do not need to whisper.",
          "Майя: Здесь лучше. Не мог бы ты говорить громче? Не нужно шептать."
        ],
        [
          "Leo: Is this loud enough? I have turned the microphone volume up a little.",
          "Лео: Так достаточно громко? Я немного увеличил громкость микрофона."
        ],
        [
          "Maya: Yes, I can hear you loud and clear. Could everyone else keep their voices down, please?",
          "Майя: Да, я слышу тебя громко и отчётливо. Остальные, не могли бы вы говорить тише?"
        ],
        [
          "Leo: Great. Please do not make a noise; we are starting the interview now.",
          "Лео: Отлично. Пожалуйста, не шумите: мы начинаем интервью."
        ]
      ]
    },
    "situations": [
      {
        "id": "sound-volume-pitch",
        "type": "choice",
        "prompt": "Тонкий писк едва слышен. Как описать высоту и громкость, не смешивая их?",
        "options": [
          "The sound is high-pitched but quiet.",
          "The sound is deafening because it is high-pitched.",
          "The sound must be loud because it squeaks."
        ],
        "answer": "The sound is high-pitched but quiet.",
        "explanation": "High-pitched описывает высоту, quiet — малую громкость. Высокий звук не обязан быть громким или оглушительным."
      },
      {
        "id": "sound-ignored-request",
        "type": "choice",
        "prompt": "“Our request for a quieter room fell on deaf ears.” Что сообщает идиома?",
        "options": [
          "Просьбу удовлетворили немедленно.",
          "Просьба осталась без внимания.",
          "Авторы установили, что сотрудник плохо слышит."
        ],
        "answer": "Просьба осталась без внимания.",
        "explanation": "Fall on deaf ears означает, что к просьбе не прислушались. Идиома не даёт сведений о состоянии слуха сотрудника."
      },
      {
        "id": "sound-dialogue-whisper",
        "type": "choice",
        "prompt": "Зачем Майя говорит Лео “Could you speak up?” после перехода в другую комнату?",
        "options": [
          "Чтобы он говорил медленнее.",
          "Чтобы он продолжал шептать ещё тише.",
          "Чтобы он говорил громче, а не шептал."
        ],
        "answer": "Чтобы он говорил громче, а не шептал.",
        "explanation": "В диалоге Майя прямо добавляет You do not need to whisper. Speak up в этом контексте касается громкости."
      },
      {
        "id": "sound-voice-order",
        "type": "order",
        "prompt": "Соберите вежливую просьбу «Не могли бы вы говорить тише?».",
        "tokens": [
          "down?",
          "voice",
          "Could",
          "keep",
          "your",
          "you"
        ],
        "answer": "Could you keep your voice down?",
        "explanation": "После Could you стоит начальная форма keep; сочетание keep your voice down просит снизить громкость речи."
      }
    ]
  }
];
