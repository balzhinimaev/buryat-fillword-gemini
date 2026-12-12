import type { ExpressionTopic } from './expressions';

// Original teaching material; editorial references: docs/gestures-content-20261212.md.
export const gesturesTopics: ExpressionTopic[] = [
  {
    "id": "gestures-body-language",
    "chapter": "en-23",
    "title": "Жесты, мимика и взгляд: наблюдать и уточнять",
    "body": "Жесты и выражения лица помогают описывать сцену, но не дают готового перевода чужих мыслей. В этой теме мы называем видимое движение, уточняем смысл словами и различаем буквальные сочетания и идиомы. Это дополнительная практика B1–B2, а не обязательный список слов уровня. Уже знакомое catch someone's eye можно повторить в новом контексте; отдельная карточка для него не добавляется.\n\nNod — кивать: She nodded when I asked if she was ready. В этом примере человек подтверждает готовность, но значение жеста зависит от ситуации и культурных привычек. Shrug — пожимать плечами: He shrugged and said, “I am not sure.” Здесь слова уточняют неуверенность. Формы с удвоением: nod — nodded — nodding; shrug — shrugged — shrugging. Не путайте nod с shake your head — качать головой из стороны в сторону.\n\nWink — подмигивать, обычно ненадолго закрывая один глаз: She winked at her friend after the joke. Blink — моргать: I blinked in the bright light. Blink сам по себе не означает попытку передать тайный знак. Frown — хмуриться, сдвигать брови: He frowned at the instructions. Причиной может быть недовольство, беспокойство или сосредоточенность; по одному движению нельзя уверенно выбрать причину. Grin — широко улыбаться: She grinned when she saw the surprise. Формы grin — grinned — grinning. Широкая улыбка описывает выражение лица, а не доказывает конкретное чувство.\n\nGaze — долго смотреть, например задумчиво или с восхищением: We gazed at the stars. Glance — бросить короткий взгляд: I glanced at the clock. Stare — пристально смотреть, уставиться: He stared at the empty screen. Для объекта взгляда во всех трёх примерах нужен at. Stare at someone может звучать как описание назойливого разглядывания; само слово не означает обязательно злость. Squint в этой карточке — щуриться: She squinted in the sunlight. У слова есть и другие значения, но здесь речь о частично прикрытых глазах при попытке лучше видеть.\n\nGesture — жест, выразительное движение: She made a gesture towards the door. Это исчисляемое существительное: a gesture, two gestures. Wave здесь — махать рукой: He waved at us from the bus. Не путайте эту глагольную карточку с существительным a wave — волна. Make eye contact with someone — встретиться взглядом с человеком, когда оба смотрят друг другу в глаза. Eye contact обычно употребляется без a: We made eye contact. Это не требование смотреть непрерывно. Привычки и комфорт людей различаются; отсутствие зрительного контакта само по себе не доказывает невнимательность или нечестность.\n\nAt a glance — с одного взгляда, сразу: I could see at a glance that the room was empty. Выражение описывает быстрое восприятие, а не гарантирует, что любой поспешный вывод верен. Сравните glance at the list — быстро взглянуть на список и understand the layout at a glance — сразу понять расположение. В задании на пропуск вводите только недостающее слово, не всё выражение.\n\nShrug something off — отмахнуться от чего-либо, не придавать значения: She shrugged off the rude comment and continued. Здесь не обязательно было движение плечами. Фразовый глагол разделяемый: shrug off a comment или shrug a comment off; с местоимением — shrug it off, не shrug off it. Это описание реакции, а не совет игнорировать любые замечания. В других контекстах shrug off может означать избавиться от чего-либо неприятного; выбирайте значение по ситуации.\n\nSee eye to eye with someone on/about something — сходиться во мнениях: We do not see eye to eye on the ending. Это не то же самое, что make eye contact: можно смотреть друг другу в глаза и не соглашаться. Формы see — saw — seen. Keep a straight face — удержаться от улыбки или смеха, сохранить серьёзное лицо: I tried to keep a straight face during the funny scene. Это не команда держать голову прямо. Формы keep — kept — kept; нейтральная замена — not laugh or smile.\n\nПрочитайте диалог о репетиции. Отделите наблюдения от предположений: что именно сделала актриса и что она сама объяснила? Затем опишите три движения, не приписывая человеку мысли, и составьте две реплики об одинаковых или разных мнениях. В своей версии диалога замените сцену и причину заминки.",
    "items": [
      {
        "id": "expression-gestures-eye-contact",
        "text": "make eye contact",
        "ru": "встретиться взглядом; установить зрительный контакт",
        "example": [
          "We made eye contact before the scene began.",
          "Перед началом сцены мы встретились взглядом."
        ],
        "note": "Eye contact — без a; с человеком: with someone. Это не синоним согласия во мнениях.",
        "prompt": "We made eye ___ before the scene began. — Перед началом сцены мы встретились взглядом.",
        "answers": [
          "contact"
        ]
      },
      {
        "id": "expression-gestures-at-glance",
        "text": "at a glance",
        "ru": "с одного взгляда; сразу",
        "example": [
          "I could see at a glance that the room was empty.",
          "Я с одного взгляда понял, что комната пуста."
        ],
        "note": "At a glance описывает быстрое восприятие. Glance at something — быстро взглянуть на что-либо.",
        "prompt": "I could see at a ___ that the room was empty. — Я понял с одного взгляда, что комната пуста.",
        "answers": [
          "glance"
        ]
      },
      {
        "id": "expression-gestures-stare-at",
        "text": "stare at",
        "ru": "пристально смотреть на; уставиться на",
        "example": [
          "Please do not stare at the other passengers.",
          "Пожалуйста, не разглядывайте пристально других пассажиров."
        ],
        "note": "Перед объектом нужен at. Stare описывает долгий пристальный взгляд, а не обязательно злость.",
        "prompt": "Please do not stare ___ the other passengers. — Не разглядывайте пристально других пассажиров.",
        "answers": [
          "at"
        ]
      },
      {
        "id": "expression-gestures-shrug-off",
        "text": "shrug off",
        "ru": "отмахнуться от; не придавать значения",
        "example": [
          "She shrugged off the rude comment and continued her rehearsal.",
          "Она не придала значения грубому замечанию и продолжила репетицию."
        ],
        "note": "Shrugged — с двумя g. С местоимением: shrug it off. Буквально пожимать плечами необязательно.",
        "prompt": "She shrugged ___ the rude comment. — Она не придала значения грубому замечанию.",
        "answers": [
          "off"
        ]
      },
      {
        "id": "expression-gestures-eye-to-eye",
        "text": "see eye to eye",
        "ru": "сходиться во мнениях",
        "example": [
          "We do not see eye to eye on the ending, but we can discuss it.",
          "Мы не сходимся во мнениях о концовке, но можем её обсудить."
        ],
        "note": "С человеком — with, по вопросу — on/about. Это согласие во мнениях, не зрительный контакт.",
        "prompt": "We do not see eye to ___ on the ending. — Мы не сходимся во мнениях о концовке.",
        "answers": [
          "eye"
        ]
      },
      {
        "id": "expression-gestures-straight-face",
        "text": "keep a straight face",
        "ru": "сохранить серьёзное лицо; удержаться от смеха",
        "example": [
          "It was hard to keep a straight face during the funny scene.",
          "Во время смешной сцены было трудно удержаться от смеха."
        ],
        "note": "Идиома означает не улыбаться и не смеяться, а не держать голову прямо. Keep — kept — kept.",
        "prompt": "It was hard to keep a ___ face during the funny scene. — Было трудно удержаться от смеха.",
        "answers": [
          "straight"
        ]
      }
    ],
    "rolePlay": {
      "title": "Диалог: репетируем короткую сцену",
      "task": "Прочитайте по ролям. В своей версии замените сцену и причину заминки. Назовите наблюдаемый жест, задайте уточняющий вопрос и обсудите разногласие. Это самостоятельная речевая практика без автоматической оценки произношения.",
      "dialogue": [
        [
          "Maya: You frowned at the script. Is something unclear?",
          "Майя: Ты нахмурилась, глядя на сценарий. Что-то непонятно?"
        ],
        [
          "Nina: Yes. I was trying to find my next line, not showing disapproval.",
          "Нина: Да. Я пыталась найти следующую реплику, а не выражала неодобрение."
        ],
        [
          "Maya: Let us make eye contact before the next scene. I will nod when I am ready.",
          "Майя: Давай перед следующей сценой встретимся взглядом. Я кивну, когда буду готова."
        ],
        [
          "Nina: All right. I glanced at the ending. I think the last joke should stay.",
          "Нина: Хорошо. Я быстро просмотрела концовку. Думаю, последнюю шутку стоит оставить."
        ],
        [
          "Maya: We do not see eye to eye on that yet. Let us try both versions.",
          "Майя: В этом мы пока не сходимся во мнениях. Давай попробуем оба варианта."
        ],
        [
          "Nina: Good idea. I will try to keep a straight face this time; yesterday I could not stop grinning.",
          "Нина: Хорошая мысль. На этот раз постараюсь сохранить серьёзное лицо: вчера я не могла перестать улыбаться."
        ]
      ]
    },
    "situations": [
      {
        "id": "gestures-glance-gaze",
        "type": "choice",
        "prompt": "Человек на секунду посмотрел на часы и снова повернулся к вам. Какой глагол точно передаёт краткость взгляда?",
        "options": [
          "He gazed at the clock for several minutes.",
          "He glanced at the clock.",
          "He stared at the clock for a long time."
        ],
        "answer": "He glanced at the clock.",
        "explanation": "Glance означает короткий быстрый взгляд. Gaze и stare обычно описывают более длительное действие."
      },
      {
        "id": "gestures-contact-agreement",
        "type": "choice",
        "prompt": "“We made eye contact, but we did not see eye to eye on the ending.” Как понять фразу?",
        "options": [
          "Мы встретились взглядом, но не сошлись во мнениях о концовке.",
          "Мы согласились с концовкой, не глядя друг на друга.",
          "Мы одинаково оценили концовку и обязательно рассмеялись."
        ],
        "answer": "Мы встретились взглядом, но не сошлись во мнениях о концовке.",
        "explanation": "Make eye contact — встретиться взглядом. See eye to eye — соглашаться; отрицание did not сообщает о разногласии."
      },
      {
        "id": "gestures-dialogue-frown",
        "type": "choice",
        "prompt": "Почему Нина нахмурилась в диалоге?",
        "options": [
          "Она решила исключить последнюю шутку.",
          "Она показывала неодобрение игры Майи.",
          "Она пыталась найти следующую реплику."
        ],
        "answer": "Она пыталась найти следующую реплику.",
        "explanation": "Нина сама объясняет причину: I was trying to find my next line. Один жест frown не позволяет уверенно заключить, что человек выражает неодобрение."
      },
      {
        "id": "gestures-shrug-order",
        "type": "order",
        "prompt": "Соберите фразу «Она не придала этому значения» с местоимением it.",
        "tokens": [
          "off.",
          "it",
          "She",
          "shrugged"
        ],
        "answer": "She shrugged it off.",
        "explanation": "В разделяемом фразовом глаголе shrug off местоимение it ставится между глаголом и частицей. Прошедшая форма — shrugged с двумя g."
      }
    ]
  }
];
