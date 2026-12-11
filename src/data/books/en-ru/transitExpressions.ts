import type { ExpressionTopic } from './expressions';

// Original teaching material; editorial references: docs/transit-content-20261211.md.
export const transitTopics: ExpressionTopic[] = [
  {
    "id": "transit-everyday",
    "chapter": "en-23",
    "title": "Городской транспорт: маршрут, пересадки и выражения",
    "body": "Commuter — человек, который регулярно ездит между домом и работой; не любой разовый пассажир. Tram — трамвай. Subway в американском английском обычно означает метро; в британском может означать подземный пешеходный переход. В Британии о метро часто говорят underground; название зависит от города. Carriage — пассажирский вагон в британском английском; в США обычно car. Terminus — конечная остановка или станция маршрута, не любая остановка. Pass здесь — проездной билет, например a monthly pass, а не глагол «передавать мяч»: старое значение остаётся в словаре. Fare — стоимость проезда; pass — документ или право на поездки, а не цена. Условия проездного проверяют у перевозчика.\n\nEscalator — эскалатор, ramp — пандус или наклонный въезд, turnstile — турникет. Ramp и escalator не взаимозаменяемы; наличие пандуса само по себе ещё не описывает доступность всего маршрута. Diversion здесь — объезд перекрытой дороги, британское слово; в США обычно detour. Roundabout — круговой перекрёсток, crossing здесь — пешеходный переход: a pedestrian crossing. Эти слова называют разные части маршрута. Знакомые platform, timetable, fare и connection помогают уточнить платформу, расписание, цену и пересадку.\n\nRush hour — час пик, не обязательно ровно 60 минут. Change trains — пересесть на другой поезд: change trains at Central. Get around the city — передвигаться по городу. Способ поездки: by bus, by tram, by train, но on foot; конкретное местонахождение: on the bus. Уже знакомые get on/get off относятся к автобусу или поезду, get in/get out of — к машине или такси. Take a shortcut — сократить путь: take–took–taken. Give someone a lift — подвезти кого-либо, британское выражение; американское give someone a ride. Человек — дополнение: give me/her/them a lift. Lift в этом выражении не означает «лифт».\n\nПовторите вежливое уточнение: Where do I change trains? → Could you tell me where I change trains? Внутри косвенного вопроса порядок слов как в утверждении: where the terminus is, не where is the terminus. Be at a crossroads в разговоре о жизненном решении означает «стоять перед важным выбором». Crossroads сохраняет s: a crossroads. Это не обычное название пешеходного перехода. Нейтральная замена — need to make an important decision. Идиома и специальная лексика — дополнительная практика, а не обязательный список слов B1.",
    "items": [
      {
        "id": "expression-transit-rush-hour",
        "text": "rush hour",
        "ru": "час пик",
        "example": [
          "The tram is crowded during rush hour.",
          "В час пик в трамвае много людей."
        ],
        "note": "Rush hour — время наиболее интенсивных поездок, обычно утром или вечером; оно не обязательно длится ровно час. During rush hour / in the rush hour — в час пик.",
        "prompt": "The tram is crowded during rush ___. — В час пик в трамвае много людей.",
        "answers": [
          "hour"
        ]
      },
      {
        "id": "expression-transit-change-trains",
        "text": "change trains",
        "ru": "пересаживаться на другой поезд",
        "example": [
          "We need to change trains at Central.",
          "Нам нужно пересесть на другой поезд на станции Central."
        ],
        "note": "Обычное сочетание без артикля: change trains. Место пересадки вводится через at. Это не замена самих поездов и не смена платформы без пересадки.",
        "prompt": "We need to ___ trains at Central. — Нам нужно пересесть на другой поезд на станции Central; используйте change trains.",
        "answers": [
          "change"
        ]
      },
      {
        "id": "expression-transit-get-around",
        "text": "get around",
        "ru": "передвигаться; добираться в разные места",
        "example": [
          "It is easy to get around the city by tram.",
          "По городу удобно передвигаться на трамвае."
        ],
        "note": "Здесь get around — перемещаться по городу, а не обходить правило. By tram — вид транспорта без артикля; on foot — пешком. Не путайте get around с get on — сесть в транспорт.",
        "prompt": "It is easy to get ___ the city by tram. — По городу удобно передвигаться на трамвае; дополните get around.",
        "answers": [
          "around"
        ]
      },
      {
        "id": "expression-transit-shortcut",
        "text": "take a shortcut",
        "ru": "идти или ехать более коротким путём",
        "example": [
          "We took a shortcut through the park.",
          "Мы сократили путь, пройдя через парк."
        ],
        "note": "Shortcut — более короткий путь. Take–took–taken. Короткий путь не обязательно самый быстрый: он может быть закрыт или неудобен.",
        "prompt": "We ___ a shortcut through the park yesterday. — Мы вчера сократили путь через парк; впишите Past Simple от take.",
        "answers": [
          "took"
        ]
      },
      {
        "id": "expression-transit-give-lift",
        "text": "give someone a lift",
        "ru": "подвезти кого-либо (брит.)",
        "example": [
          "Can you give me a lift to the station?",
          "Можешь подвезти меня до станции?"
        ],
        "note": "Британское give someone a lift, американское give someone a ride. Lift здесь не лифт и не действие поднимания. После give — человек: give her a lift.",
        "prompt": "Can you give ___ a lift to the station? — Можешь подвезти её до станции; замените Anna местоимением.",
        "answers": [
          "her"
        ]
      },
      {
        "id": "expression-transit-crossroads",
        "text": "be at a crossroads",
        "ru": "быть на перепутье; стоять перед важным выбором",
        "example": [
          "I am at a crossroads: should I keep this job or retrain?",
          "Я на перепутье: остаться на этой работе или переучиться?"
        ],
        "note": "Образная фраза о важном решении. Нейтрально: need to make an important decision. Crossroads оканчивается на s даже после a; буквальный перекрёсток — другой контекст. Не путайте с crossing — переходом.",
        "prompt": "I am at a ___. — Я на перепутье перед важным выбором; дополните идиому be at a crossroads.",
        "answers": [
          "crossroads"
        ]
      }
    ],
    "rolePlay": {
      "title": "Диалог: добраться до музея с пересадкой",
      "task": "Прочитайте разговор по ролям. В своей версии замените место назначения и станцию пересадки, попросите уточнить маршрут через Could you tell me… и назовите вид транспорта с by. Объясните, почему подземный переход и метро могут называться subway в разных вариантах английского. Это самостоятельная речевая практика без автоматической оценки произношения.",
      "dialogue": [
        [
          "Nina: Could you tell me how to get to the museum by train?",
          "Нина: Не подскажете, как доехать до музея на поезде?"
        ],
        [
          "Sam: Take the green line and change trains at Central.",
          "Сэм: Поезжайте по зелёной линии и пересядьте на станции Central."
        ],
        [
          "Nina: Where is the ramp to the platform? I have a suitcase.",
          "Нина: Где пандус к платформе? У меня чемодан."
        ],
        [
          "Sam: It is next to the ticket office. Follow the signs for the ramp.",
          "Сэм: Рядом с билетной кассой. Идите по указателям к пандусу."
        ],
        [
          "Nina: Thanks. Is it usually crowded during rush hour?",
          "Нина: Спасибо. В час пик обычно много людей?"
        ],
        [
          "Sam: Yes. Your train will be quieter if you travel after nine.",
          "Сэм: Да. В вашем поезде будет меньше людей, если поедете после девяти."
        ]
      ]
    },
    "situations": [
      {
        "id": "transit-subway-context",
        "type": "choice",
        "prompt": "В британском городе указатель “Pedestrian subway” ведёт под оживлённой дорогой. Куда он направляет?",
        "options": [
          "На посадку в вагон метро.",
          "В подземный пешеходный переход.",
          "К конечной остановке трамвая."
        ],
        "answer": "В подземный пешеходный переход.",
        "explanation": "В британском английском subway может означать подземный переход. Pedestrian прямо указывает на пешеходов; американское значение «метро» сюда не подходит."
      },
      {
        "id": "transit-indirect-question",
        "type": "choice",
        "prompt": "Вы вежливо спрашиваете, где конечная станция. Выберите правильный косвенный вопрос.",
        "options": [
          "Could you tell me where is the terminus?",
          "Could you tell me where does the terminus is?",
          "Could you tell me where the terminus is?"
        ],
        "answer": "Could you tell me where the terminus is?",
        "explanation": "После Could you tell me внутри where-вопроса сохраняется порядок утверждения: the terminus is. Прямой вопрос — Where is the terminus?"
      },
      {
        "id": "transit-crossroads-context",
        "type": "choice",
        "prompt": "“I am at a crossroads: should I keep this job or retrain?” Что хочет сказать человек?",
        "options": [
          "Нужно принять важное решение о будущем.",
          "Он обязательно стоит у пешеходного перехода.",
          "Он уже решил сменить работу."
        ],
        "answer": "Нужно принять важное решение о будущем.",
        "explanation": "В этом контексте at a crossroads — перед важным выбором. Фраза не означает, что решение уже принято, и не указывает местонахождение."
      },
      {
        "id": "transit-lift-order",
        "type": "order",
        "prompt": "Соберите просьбу «Можешь подвезти меня до станции?»",
        "tokens": [
          "station?",
          "a",
          "Can",
          "lift",
          "to",
          "give",
          "the",
          "me",
          "you"
        ],
        "answer": "Can you give me a lift to the station?",
        "explanation": "Can стоит перед подлежащим you. После give сначала человек me, затем a lift; to the station обозначает пункт назначения."
      }
    ]
  }
];
