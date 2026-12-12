import type { ExpressionTopic } from './expressions';

// Original teaching material; editorial references: docs/hiking-content-20261212.md.
export const hikingTopics: ExpressionTopic[] = [
  {
    "id": "hiking-navigation",
    "chapter": "en-23",
    "title": "Поход: маршрут, возвращение и переносный смысл",
    "body": "Тема дополняет знакомые hike, tent, torch, slope, landmark и shelter без повторных карточек. Compass — компас. Trail — тропа или пеший маршрут; footpath — дорожка или тропинка для пешеходов. Ridge — узкий вытянутый горный гребень или хребет, а summit — вершина горы: along the ridge, at the summit. Ascent — подъём или восхождение, descent — спуск: a steep ascent / a long descent. Это существительные; глаголы — ascend и descend. Descent здесь не «происхождение», а summit не встреча руководителей. В описании маршрута a two-hour ascent означает «двухчасовой подъём»: hour в таком определении остаётся в единственном числе.\n\nRucksack — рюкзак; слово особенно характерно для британского английского, backpack также широко употребляется. Headlamp здесь — налобный фонарь; в других контекстах это автомобильная фара. Британский вариант для налобного фонаря — head torch. Waterproof — водонепроницаемый: a waterproof jacket; это не то же самое, что water-resistant («водостойкий», выдерживающий воздействие воды лишь в определённой степени). Blister — наполненный жидкостью волдырь, например водяная мозоль от трения: a blister on my heel. Это не любая сухая мозоль. Campsite — место для установки палаток или территория кемпинга; в американском английском часто отдельная площадка внутри campground. Специальные слова по интересам дополняют B1, а не задают обязательный словарь уровня.\n\nTurn back — повернуть обратно: We turned back before the summit. В этом значении глаголу не нужен прямой объект; точку возврата добавляют через to: turn back to the campsite. Retrace your steps — вернуться тем же путём: We retraced our steps to the bridge. Your меняется по лицу: I retraced my steps, we retraced our steps. Это точнее, чем просто turn back: retrace указывает на уже пройденный путь. Lose your way — заблудиться: I lost my way / we lost our way. Прошедшая форма lose — lost; loose — другое слово («свободный, незакреплённый»). Знакомые set off и keep up with можно использовать в разговоре о походе; новые карточки для них не создаются.\n\nStick to — придерживаться чего-либо, не менять выбранное: stick to the marked path, stick to the plan. To здесь предлог: объект остаётся после него, stick to it, а не stick it to. Последнее сочетание относится к другой конструкции. Если план зависит от погоды, подойдёт First Conditional: If it rains, we will turn back. После if в таком условии используется Present Simple rains, а результат — will + turn без to; не If it will rain. Обратный порядок тоже возможен: We will turn back if it rains.\n\nOff the beaten track — вдали от обычных туристических маршрутов, в малопосещаемом месте; в американском английском часто off the beaten path. Это характеристика места, а не команда сойти с отмеченной тропы. Our campsite is off the beaten track, but a marked footpath leads to it. Out of the woods — идиома «выйти из затруднений; быть вне опасности». Она часто встречается с отрицанием и yet: The project is not out of the woods yet — у проекта ещё остались серьёзные проблемы. При обсуждении проекта речь не о лесе. Для буквального выхода из леса можно сказать We have left the forest. Значение выбирают по контексту, не по отдельному слову woods.",
    "items": [
      {
        "id": "expression-hiking-turn-back",
        "text": "turn back",
        "ru": "повернуть обратно",
        "example": [
          "If it rains, we will turn back.",
          "Если пойдёт дождь, мы повернём обратно."
        ],
        "note": "В значении «повернуть обратно» turn back не требует прямого объекта. После if — rains, в результате — will turn без to.",
        "prompt": "If it rains, we will turn ___. — Мы повернём обратно; дополните turn back.",
        "answers": [
          "back"
        ]
      },
      {
        "id": "expression-hiking-retrace-steps",
        "text": "retrace your steps",
        "ru": "вернуться тем же путём",
        "example": [
          "We retraced our steps to the bridge.",
          "Мы вернулись к мосту тем же путём."
        ],
        "note": "Устойчивое сочетание с притяжательным словом: retrace my / your / our steps. Прошедшая форма retraced.",
        "prompt": "We retraced ___ steps to the bridge. — Мы вернулись тем же путём; выберите притяжательное слово для we.",
        "answers": [
          "our"
        ]
      },
      {
        "id": "expression-hiking-lose-way",
        "text": "lose your way",
        "ru": "заблудиться; сбиться с пути",
        "example": [
          "I lost my way near the campsite.",
          "Я заблудился рядом с кемпингом."
        ],
        "note": "Lose — lost — lost. Притяжательное слово соответствует человеку: I lost my way, they lost their way. Loose не форма lose.",
        "prompt": "Yesterday I ___ my way near the campsite. — Вчера я заблудился; поставьте lose в Past Simple.",
        "answers": [
          "lost"
        ]
      },
      {
        "id": "expression-hiking-stick-to",
        "text": "stick to",
        "ru": "придерживаться; не отходить от",
        "example": [
          "Stick to the marked path until you reach the campsite.",
          "Не сходите с отмеченной тропы, пока не дойдёте до кемпинга."
        ],
        "note": "Stick to the path / stick to it: объект идёт после предлога to. Для плана то же сочетание означает «придерживаться плана».",
        "prompt": "Stick ___ the marked path. — Придерживайтесь отмеченной тропы; впишите предлог.",
        "answers": [
          "to"
        ]
      },
      {
        "id": "expression-hiking-beaten-track",
        "text": "off the beaten track",
        "ru": "вдали от обычных туристических маршрутов",
        "example": [
          "Our campsite is off the beaten track, but a marked footpath leads to it.",
          "Наш кемпинг находится в стороне от обычных туристических маршрутов, но к нему ведёт отмеченная тропа."
        ],
        "note": "Идиома описывает малопосещаемое место, а не указание покинуть тропу. Распространённый американский вариант — off the beaten path.",
        "prompt": "Our campsite is off the beaten ___. — В стороне от обычных туристических маршрутов; впишите последнее слово идиомы.",
        "answers": [
          "track",
          "path"
        ]
      },
      {
        "id": "expression-hiking-woods",
        "text": "out of the woods",
        "ru": "вне опасности; с основными трудностями позади",
        "example": [
          "The project has funding now, but it is not out of the woods yet.",
          "У проекта теперь есть финансирование, но основные трудности ещё не позади."
        ],
        "note": "Идиома об окончании трудного периода. Not out of the woods yet означает, что проблемы ещё остаются; буквальный лес не обязателен.",
        "prompt": "The project is not out of the ___ yet. — У проекта ещё остались серьёзные проблемы; дополните идиому.",
        "answers": [
          "woods"
        ]
      }
    ],
    "rolePlay": {
      "title": "Диалог: выбрать путь к кемпингу",
      "task": "Прочитайте разговор по ролям. В своей версии замените место ночёвки и условие изменения планов. Используйте stick to и First Conditional; объясните, почему off the beaten track не означает просьбу сойти с тропы. Это самостоятельная речевая практика без автоматической оценки произношения.",
      "dialogue": [
        [
          "Nina: Is the campsite far from the main road?",
          "Нина: Кемпинг далеко от главной дороги?"
        ],
        [
          "Leo: Yes, it is off the beaten track, but a marked footpath leads to it.",
          "Лео: Да, он в стороне от обычных туристических маршрутов, но к нему ведёт отмеченная тропа."
        ],
        [
          "Nina: Then let us stick to that path. I lost my way here last year.",
          "Нина: Тогда давай придерживаться этой тропы. В прошлом году я здесь заблудилась."
        ],
        [
          "Leo: Did you retrace your steps to the bridge?",
          "Лео: Ты вернулась к мосту тем же путём?"
        ],
        [
          "Nina: Yes. This time I have a compass and a waterproof jacket in my rucksack.",
          "Нина: Да. В этот раз у меня в рюкзаке компас и непромокаемая куртка."
        ],
        [
          "Leo: Good. If it rains, we will turn back before the ascent.",
          "Лео: Хорошо. Если пойдёт дождь, мы повернём обратно до начала подъёма."
        ]
      ]
    },
    "situations": [
      {
        "id": "hiking-track-context",
        "type": "choice",
        "prompt": "В диалоге Лео говорит о кемпинге: It is off the beaten track, but a marked footpath leads to it. Что он имеет в виду?",
        "options": [
          "Нужно сойти с отмеченной тропы.",
          "Кемпинг малопосещаемый, но к нему ведёт отмеченная тропа.",
          "Тропа закрыта для пешеходов."
        ],
        "answer": "Кемпинг малопосещаемый, но к нему ведёт отмеченная тропа.",
        "explanation": "Off the beaten track характеризует расположение вдали от привычных маршрутов. Лео прямо говорит, что к месту ведёт отмеченная тропа; он не предлагает с неё сходить."
      },
      {
        "id": "hiking-woods-context",
        "type": "choice",
        "prompt": "Коллега говорит: The project has funding, but it is not out of the woods yet. Что он сообщает о проекте?",
        "options": [
          "Проект нужно перенести из леса в город.",
          "Все основные проблемы проекта уже решены.",
          "Финансирование появилось, но серьёзные трудности ещё остаются."
        ],
        "answer": "Финансирование появилось, но серьёзные трудности ещё остаются.",
        "explanation": "Not out of the woods yet — ещё не преодолеть трудности. Отрицание not и yet показывают, что проблема не закончилась; реальный лес здесь не имеется в виду."
      },
      {
        "id": "hiking-pronoun-position",
        "type": "choice",
        "prompt": "Замените the marked path местоимением, сохранив конструкцию Stick to the marked path.",
        "options": [
          "Stick to it.",
          "Stick it to.",
          "Stick to its."
        ],
        "answer": "Stick to it.",
        "explanation": "To в stick to — предлог. Дополнение остаётся после него: stick to it. Its — притяжательное слово; здесь нужно объектное it."
      },
      {
        "id": "hiking-conditional-order",
        "type": "order",
        "prompt": "Соберите фразу «Если пойдёт дождь, мы повернём обратно», начав с If.",
        "tokens": [
          "back.",
          "rains,",
          "will",
          "If",
          "turn",
          "we",
          "it"
        ],
        "answer": "If it rains, we will turn back.",
        "explanation": "First Conditional: if + Present Simple rains, затем will + начальная форма turn. Между частями нужна запятая, потому что условие стоит первым."
      }
    ]
  }
];
