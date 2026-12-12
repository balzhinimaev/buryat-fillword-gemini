import type { ExpressionTopic } from './expressions';

// Original teaching material; editorial references: docs/cycling-content-20261212.md.
export const cyclingTopics: ExpressionTopic[] = [
  {
    "id": "cycling-bicycle",
    "chapter": "en-23",
    "title": "Велосипед: детали, движение и образные выражения",
    "body": "Bicycle — велосипед; в разговоре часто говорят bike. Cyclist — человек, который едет на велосипеде или занимается велоспортом. Helmet — шлем: wear a helmet. Handlebars — руль велосипеда; английское слово обычно имеет форму множественного числа: These handlebars are wide. Это не две отдельные рулевые системы, а одна деталь с двумя ручками. Spoke — спица колеса: a broken spoke. Bell здесь — велосипедный звонок: ring the bell. В другом контексте bell может быть колоколом. Уже знакомые wheel, saddle, brake, chain, tyre и pump можно повторить без новых карточек.\n\nGear в этой теме — передача механизма: a low gear, change gear. В британском английском обычное сочетание change gear, в американском — change gears или shift gears. Gear в значении «снаряжение» обычно неисчисляемое: cycling gear, без a. Поэтому I bought some cycling gear и I changed gear описывают разные вещи. Kickstand — откидная подножка, которая удерживает стоящий велосипед; это не pedal «педаль», на которую нажимают при езде.\n\nSteer — управлять направлением движения: steer a bicycle. Это не полный синоним ride: ride a bicycle означает ехать на велосипеде, а steer подчёркивает выбор направления. Overtake — обгонять: догнать движущегося впереди и выйти вперёд. Формы overtake — overtook — overtaken. В американской речи в этом значении часто используют pass. Pass может также означать просто «проехать мимо», поэтому контекст важен. Uphill и downhill здесь — наречия направления: cycle uphill, ride downhill. Предлог to перед ними не нужен. Downhill не всегда означает высокую скорость, а uphill — не обязательно большое расстояние. В сочетании an uphill road слово uphill уже описывает дорогу как прилагательное.\n\nPump up в этой теме — накачать воздухом: pump up a tyre / pump a tyre up. Tyre — британское написание, tire — американское. С местоимением порядок только pump it up, не pump up it. Другое значение pump someone up — воодушевить; в примере с шиной речь именно о воздухе. Slow down — замедлиться: We slowed down near the bridge. Pick up speed — набрать скорость: The cyclist picked up speed. В этом сочетании speed не требует a; оно описывает увеличение скорости, но само по себе не говорит, насколько быстро человек ехал в конце.\n\nBack in the saddle — снова заниматься привычным делом после перерыва: After a year away from teaching, I am back in the saddle. Буквально saddle — седло, но идиома может быть о работе, спорте или другом занятии. Фраза не доказывает, что человек вернулся именно к верховой езде или полностью восстановил прежнюю форму. Обычно нужен be: I am back in the saddle. Reinvent the wheel — заново изобретать то, для чего уже есть готовое решение, часто напрасно тратя усилия. Русский аналог — «изобретать велосипед», но английская идиома содержит wheel, не bicycle. Нейтрально: use an existing solution instead of creating the same thing again. Это оценка ненужного повторения, а не утверждение, что всякое новое решение бесполезно.\n\nСравните буквальный рассказ и переносный смысл: I got back on my bicycle — я снова сел на велосипед; I am back in the saddle at work — я снова в деле на работе. В рассказе о вчерашней поездке используйте Past Simple: I changed gear, slowed down and overtook another cyclist. В задании на пропуск вписывайте только недостающее слово. Для собственной версии рассказа назовите одну деталь велосипеда, направление движения и изменение скорости. Тема расширяет лексику B1; знакомые слова и короткие фразы можно повторять уже на A2.",
    "items": [
      {
        "id": "expression-cycling-pump-up",
        "text": "pump up",
        "ru": "накачать воздухом",
        "example": [
          "The tyre is soft. I need to pump it up.",
          "Шина слабо накачана. Мне нужно её подкачать."
        ],
        "note": "Разделяемый фразовый глагол: pump up the tyre / pump the tyre up, но только pump it up. Tyre (BrE) = tire (AmE).",
        "prompt": "I need to pump it ___. — Дополните фразовый глагол «накачать шину воздухом».",
        "answers": [
          "up"
        ]
      },
      {
        "id": "expression-cycling-slow-down",
        "text": "slow down",
        "ru": "замедлиться; снизить скорость",
        "example": [
          "We slowed down near the bridge.",
          "Мы снизили скорость возле моста."
        ],
        "note": "Здесь глагол описывает движение. Slowed down — Past Simple; предмет после него не обязателен.",
        "prompt": "We slowed ___ near the bridge. — Дополните фразовый глагол «снизили скорость».",
        "answers": [
          "down"
        ]
      },
      {
        "id": "expression-cycling-pick-up-speed",
        "text": "pick up speed",
        "ru": "набрать скорость",
        "example": [
          "The cyclist picked up speed.",
          "Велосипедист набрал скорость."
        ],
        "note": "Pick up speed — увеличить скорость, не обязательно стать очень быстрым. В этом сочетании speed без артикля.",
        "prompt": "The cyclist picked up ___. — Дополните устойчивое сочетание «набрал скорость»: нужно существительное.",
        "answers": [
          "speed"
        ]
      },
      {
        "id": "expression-cycling-change-gear",
        "text": "change gear",
        "ru": "переключить передачу",
        "example": [
          "I changed gear before the hill.",
          "Я переключил передачу перед подъёмом."
        ],
        "note": "Change gear обычно в BrE; change gears и shift gears — варианты AmE. Здесь gear означает передачу, не снаряжение.",
        "prompt": "I changed ___ before the hill. — Впишите «передачу»; допустим британский или американский вариант числа.",
        "answers": [
          "gear",
          "gears"
        ]
      },
      {
        "id": "expression-cycling-back-saddle",
        "text": "back in the saddle",
        "ru": "снова в деле после перерыва",
        "example": [
          "After a year away from teaching, I am back in the saddle.",
          "После годового перерыва в преподавании я снова в деле."
        ],
        "note": "Идиома не требует настоящего седла. В полном предложении: I am back in the saddle. Нейтрально: I am teaching again.",
        "prompt": "I am back in the ___. — Дополните идиому «снова в деле после перерыва».",
        "answers": [
          "saddle"
        ]
      },
      {
        "id": "expression-cycling-reinvent-wheel",
        "text": "reinvent the wheel",
        "ru": "изобретать велосипед; заново делать уже придуманное",
        "example": [
          "We can use the existing plan; there is no need to reinvent the wheel.",
          "Мы можем использовать готовый план; незачем изобретать велосипед."
        ],
        "note": "В английской идиоме wheel «колесо», не bicycle. Обычно подразумевается ненужное повторение уже сделанной работы.",
        "prompt": "There is no need to reinvent the ___. — Дополните английскую идиому «изобретать велосипед».",
        "answers": [
          "wheel"
        ]
      }
    ],
    "rolePlay": {
      "title": "Диалог: вернуться к велопрогулкам",
      "task": "Прочитайте разговор по ролям. В своей версии замените длительность перерыва и маршрут. Используйте pump it up, change gear и slow down. Объясните, где back in the saddle и reinvent the wheel имеют переносный смысл. Это самостоятельная речевая практика без автоматической оценки произношения.",
      "dialogue": [
        [
          "Maya: It is good to see you back on your bicycle. How long has it been?",
          "Майя: Приятно видеть тебя снова на велосипеде. Сколько времени прошло?"
        ],
        [
          "Leo: About six months. I am glad to be back in the saddle, but this tyre is soft.",
          "Лео: Около шести месяцев. Рад снова вернуться к этому занятию, но эта шина слабо накачана."
        ],
        [
          "Maya: There is a pump in the garage. You can pump it up there. Shall we use last year's route?",
          "Майя: В гараже есть насос. Там можно её подкачать. Поедем по прошлогоднему маршруту?"
        ],
        [
          "Leo: Yes. We already have a good route, so there is no need to reinvent the wheel.",
          "Лео: Да. У нас уже есть хороший маршрут, так что незачем изобретать велосипед."
        ],
        [
          "Maya: I usually change gear before that long hill and slow down near the bridge.",
          "Майя: Я обычно переключаю передачу перед тем длинным подъёмом и снижаю скорость возле моста."
        ],
        [
          "Leo: That sounds good. I will get my helmet and check the bicycle before we leave.",
          "Лео: Хорошо. Я возьму шлем и проверю велосипед перед выездом."
        ]
      ]
    },
    "situations": [
      {
        "id": "cycling-gear-meaning",
        "type": "choice",
        "prompt": "Как перевести gear в “I bought some cycling gear”, если речь о покупке вещей для велоспорта?",
        "options": [
          "Одна передача механизма.",
          "Велосипедное снаряжение.",
          "Направление движения."
        ],
        "answer": "Велосипедное снаряжение.",
        "explanation": "Some cycling gear — снаряжение для велоспорта, неисчисляемое значение. В change gear слово относится к передаче механизма. Контекст меняет смысл."
      },
      {
        "id": "cycling-dialogue-idiom",
        "type": "choice",
        "prompt": "В диалоге Лео говорит: “There is no need to reinvent the wheel.” Почему?",
        "options": [
          "Велосипеду не нужны колёса.",
          "Маршрут обязательно нужно полностью изменить.",
          "Подходящий маршрут уже есть; незачем придумывать такой же заново."
        ],
        "answer": "Подходящий маршрут уже есть; незачем придумывать такой же заново.",
        "explanation": "Reinvent the wheel здесь — напрасно повторять уже сделанную работу. Реплика относится к маршруту, а не к устройству колёс."
      },
      {
        "id": "cycling-overtake-past",
        "type": "choice",
        "prompt": "Вчера вы догнали другого велосипедиста и выехали вперёд. Выберите Past Simple от overtake.",
        "options": [
          "I overtook another cyclist.",
          "I overtaken another cyclist.",
          "I overtake another cyclist."
        ],
        "answer": "I overtook another cyclist.",
        "explanation": "Overtake — overtook — overtaken. Для простого рассказа о вчерашнем событии нужен overtook. Overtaken — причастие; overtake — начальная форма или Present Simple."
      },
      {
        "id": "cycling-pronoun-order",
        "type": "order",
        "prompt": "Соберите «Мне нужно её накачать», заменив the tyre местоимением it. Начните с I.",
        "tokens": [
          "up.",
          "it",
          "need",
          "I",
          "pump",
          "to"
        ],
        "answer": "I need to pump it up.",
        "explanation": "После need используется to + глагол. Pump up разделяется, и местоимение it обязательно стоит между pump и up: pump it up, не pump up it."
      }
    ]
  }
];
