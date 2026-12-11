import type { ExpressionTopic } from './expressions';

// Original teaching material; editorial references: docs/weather-content-20261211.md.
export const weatherTopics: ExpressionTopic[] = [
  {
    "id": "weather-forecast",
    "chapter": "en-11",
    "title": "Погода: осадки, прогноз и изменения",
    "body": "Описывайте то, что происходит сейчас, отдельно от прогноза. Drizzle — мелкая морось, downpour — сильный ливень, а shower — отдельный, обычно короткий период дождя, не обязательно слабого: в прогнозе это не «душ». Breeze — лёгкий ветер, gust — отдельный порыв. Lightning — молния, которую видят, thunder — гром, который слышат; оба обычно неисчисляемы. Frost — мороз или заморозки, fog — туман, mist — обычно менее плотная дымка, hail — град. Sleet в британском употреблении — мокрый снег или дождь со снегом; в американском часто так называют ледяные крупинки. Weather обычно неисчисляемое: some bad weather, не a weather. It is raining описывает процесс; it is going to rain может быть прогнозом по видимым тучам, а I think it will clear up — мнением о будущем. Это смысловые ориентиры, не запрет других естественных форм. Названия редких осадков — дополнительная лексика, а не обязательный список A2. Сравните выражения и разыграйте диалог, затем выберите формулировку по ситуации.",
    "items": [
      {
        "id": "expression-cloud-over",
        "text": "cloud over",
        "ru": "затягиваться облаками (о небе)",
        "example": [
          "The sky is clouding over, so I am taking an umbrella.",
          "Небо затягивается облаками, поэтому я беру зонт."
        ],
        "note": "Здесь cloud over описывает изменение неба, а не человека. Подлежащее the sky; форма -ing: clouding. В другом контексте лицо может cloud over — помрачнеть.",
        "prompt": "The sky is clouding ___. — Небо затягивается облаками.",
        "answers": [
          "over"
        ]
      },
      {
        "id": "expression-weather-clear-up",
        "text": "clear up",
        "ru": "проясняться (о погоде)",
        "example": [
          "I think it will clear up this afternoon.",
          "Думаю, во второй половине дня прояснится."
        ],
        "note": "В погодном контексте облака и дождь уходят. It will clear up — без дополнения. Clear the room up относится к уборке; clear up a misunderstanding — к прояснению недоразумения.",
        "prompt": "I think it will clear ___. — Думаю, погода прояснится.",
        "answers": [
          "up"
        ]
      },
      {
        "id": "expression-pour-down",
        "text": "pour down",
        "ru": "лить как из ведра (о дожде)",
        "example": [
          "It is pouring down, so we are staying inside.",
          "Дождь льёт как из ведра, поэтому мы остаёмся внутри."
        ],
        "note": "It is pouring down — идёт сильный дождь. Down здесь часть погодного оборота; можно также сказать it is pouring или it is raining heavily. Это не название мелкой мороси.",
        "prompt": "It is pouring ___. — Дождь льёт как из ведра; закончите pour down.",
        "answers": [
          "down"
        ]
      },
      {
        "id": "expression-weather-warm-up",
        "text": "warm up",
        "ru": "теплеть; становиться теплее",
        "example": [
          "It should warm up after sunrise.",
          "После восхода солнца должно потеплеть."
        ],
        "note": "В этом примере it — погода, а should выражает ожидаемое изменение, не обязанность. Warm up также может означать согреться или размяться; значение задаёт контекст.",
        "prompt": "It should warm ___ after sunrise. — После восхода должно потеплеть.",
        "answers": [
          "up"
        ]
      },
      {
        "id": "expression-weather-cool-down",
        "text": "cool down",
        "ru": "становиться прохладнее; остывать",
        "example": [
          "It usually cools down after sunset.",
          "После захода солнца обычно становится прохладнее."
        ],
        "note": "Здесь речь о снижении температуры воздуха: it cools down. Если сказать cool down человеку, оборот может означать «успокойся»; это другое значение.",
        "prompt": "It usually cools ___ after sunset. — После заката обычно становится прохладнее.",
        "answers": [
          "down"
        ]
      },
      {
        "id": "expression-weather-brighten-up",
        "text": "brighten up",
        "ru": "проясняться; становиться солнечнее",
        "example": [
          "The weather brightened up, and we could see the hills.",
          "Погода прояснилась, и мы смогли увидеть холмы."
        ],
        "note": "В погодном контексте становится светлее и менее облачно. Это не обещает высокой температуры. О человеке brighten up может означать повеселеть.",
        "prompt": "The weather brightened ___. — Стало светлее и солнечнее.",
        "answers": [
          "up"
        ]
      }
    ],
    "rolePlay": {
      "title": "Диалог: прогноз перед выходом",
      "task": "Прочитайте разговор по ролям. В своей версии замените осадки и время. Один участник описывает небо сейчас, другой делает прогноз с going to или will и объясняет решение. Назовите один признак, который можно увидеть, и один звук. Это самостоятельная речевая тренировка: автоматические задания проверяют текст, а не произношение или устный ответ.",
      "dialogue": [
        [
          "Mia: What is the weather like outside?",
          "Мия: Какая погода на улице?"
        ],
        [
          "Leo: There is a light breeze, but the sky is clouding over.",
          "Лео: Дует лёгкий ветерок, но небо затягивается облаками."
        ],
        [
          "Mia: Look at those dark clouds. It is going to rain.",
          "Мия: Посмотри на эти тёмные тучи. Сейчас пойдёт дождь."
        ],
        [
          "Leo: The forecast says showers this morning. I think it will clear up later.",
          "Лео: По прогнозу утром кратковременные дожди. Думаю, позже прояснится."
        ],
        [
          "Mia: I can hear thunder now. Shall we wait inside?",
          "Мия: Сейчас я слышу гром. Подождём внутри?"
        ],
        [
          "Leo: Yes. We can check the forecast again after lunch.",
          "Лео: Да. После обеда можно снова посмотреть прогноз."
        ]
      ]
    },
    "situations": [
      {
        "id": "weather-shower-context",
        "type": "choice",
        "prompt": "В прогнозе написано: “Heavy showers this afternoon.” Как понять showers здесь?",
        "options": [
          "Душевые кабины будут закрыты после обеда.",
          "Во второй половине дня ожидаются кратковременные сильные дожди.",
          "Весь день будет непрерывная слабая морось."
        ],
        "answer": "Во второй половине дня ожидаются кратковременные сильные дожди.",
        "explanation": "В прогнозе shower — отдельный период дождя. Heavy показывает его интенсивность; короткий дождь не обязательно слабый."
      },
      {
        "id": "weather-uncountable",
        "type": "choice",
        "prompt": "Вы ожидаете плохую погоду завтра. Выберите нейтральную грамматически правильную фразу.",
        "options": [
          "We expect a bad weather tomorrow.",
          "We expect bad weathers tomorrow.",
          "We expect some bad weather tomorrow."
        ],
        "answer": "We expect some bad weather tomorrow.",
        "explanation": "Weather в обычном описании условий неисчисляемое: some bad weather. Не нужен a и не добавляется -s."
      },
      {
        "id": "weather-visible-forecast",
        "type": "order",
        "prompt": "Глядя на тучи, соберите прогноз: «Сейчас пойдёт дождь».",
        "tokens": [
          "rain.",
          "going",
          "It",
          "to",
          "is"
        ],
        "answer": "It is going to rain.",
        "explanation": "It is going to + начальная форма rain. Видимые сейчас тучи поддерживают прогноз; это не сообщение о том, что дождь уже идёт."
      },
      {
        "id": "weather-lightning-thunder",
        "type": "choice",
        "prompt": "Что естественно сказать о молнии и громе?",
        "options": [
          "We saw lightning and heard thunder.",
          "We heard lightning and saw thunder.",
          "We saw a thunder and heard a lightning."
        ],
        "answer": "We saw lightning and heard thunder.",
        "explanation": "Молнию видят, гром слышат. Lightning и thunder обычно неисчисляемые; один видимый разряд можно назвать a flash of lightning."
      }
    ]
  },
  {
    "id": "weather-plans",
    "chapter": "en-16",
    "title": "Погода и планы: условия и переносный смысл",
    "body": "Сопоставляйте прогноз с конкретным планом. Overcast — пасмурный, humid — влажный об воздухе, chilly — прохладный; humid не означает, что обязательно идёт дождь. Slippery — скользкий, soaked — промокший насквозь. Heatwave — период сильной жары, blizzard — сильная метель, drought — засуха, thaw — оттепель. Puddle — лужа, rainbow — радуга, shelter — укрытие от непогоды; take shelter означает укрыться. Длительная drought не равна одному сухому дню. Для возможного будущего: If it clears up, we will go out. После if в таком условии обычно Present Simple. Для воображаемой ситуации: If it were warmer, we would eat outside; Past Simple здесь не сообщает о прошлом. Weather permitting оставляет условие «если позволит погода», а come rain or shine подчёркивает обещание независимо от обстоятельств. Не смешивайте их. Погодные идиомы — необязательное разговорное дополнение; они могут описывать ситуацию, в которой настоящих облаков или грозы нет. Сначала сформулируйте мысль нейтрально, затем подберите выражение по смыслу.",
    "items": [
      {
        "id": "expression-weather-permitting",
        "text": "weather permitting",
        "ru": "если позволит погода",
        "example": [
          "We will have lunch outside, weather permitting.",
          "Если позволит погода, мы пообедаем на улице."
        ],
        "note": "Оборот оставляет погодное условие: if the weather is good enough. Это не безусловное обещание. Его можно поставить в начале или конце предложения; permitting пишется с двойным t.",
        "prompt": "We will eat outside, weather ___. — Мы поедим на улице, если позволит погода.",
        "answers": [
          "permitting"
        ]
      },
      {
        "id": "expression-come-rain-shine",
        "text": "come rain or shine",
        "ru": "при любых обстоятельствах; в любую погоду",
        "example": [
          "I will be at your concert, come rain or shine.",
          "Я приду на твой концерт при любых обстоятельствах."
        ],
        "note": "Устойчивое выражение подчёркивает решимость или обещание. Оно может относиться к любым трудностям, не только к дождю. Нейтрально: whatever happens.",
        "prompt": "I will be there, come rain or ___. — Я буду там при любых обстоятельствах.",
        "answers": [
          "shine"
        ]
      },
      {
        "id": "expression-silver-lining",
        "text": "every cloud has a silver lining",
        "ru": "в любой неприятной ситуации можно найти что-то хорошее",
        "example": [
          "Our picnic was cancelled, but we discovered a lovely cafe. Every cloud has a silver lining.",
          "Наш пикник отменили, зато мы открыли для себя чудесное кафе. Нет худа без добра."
        ],
        "note": "Пословица помогает увидеть положительную сторону неприятности. Нейтрально: there is something good in this situation. Это не прогноз погоды и не гарантия удачного исхода; в примере речь о небольшом изменении планов.",
        "prompt": "Every cloud has a silver ___. — Нет худа без добра; закончите пословицу.",
        "answers": [
          "lining"
        ]
      },
      {
        "id": "expression-storm-teacup",
        "text": "a storm in a teacup",
        "ru": "буря в стакане воды; шум из-за пустяка",
        "example": [
          "The argument about the picnic cups was a storm in a teacup.",
          "Спор о стаканчиках для пикника был бурей в стакане воды."
        ],
        "note": "Британская идиома о чрезмерном волнении из-за незначительного дела. В американском английском также говорят a tempest in a teapot. Такая оценка может обесценить чужую проблему; нейтрально: a lot of fuss about a minor issue.",
        "prompt": "It was a storm in a ___. — Это была буря в стакане воды; используйте британский вариант.",
        "answers": [
          "teacup"
        ]
      },
      {
        "id": "expression-caught-rain",
        "text": "be caught in the rain",
        "ru": "попасть под дождь",
        "example": [
          "We got caught in the rain and arrived home soaked.",
          "Мы попали под дождь и пришли домой промокшими насквозь."
        ],
        "note": "Be/get caught in the rain описывает ситуацию, когда дождь застал вас снаружи. Caught — форма catch: catch–caught–caught. Это не catch a cold: попадание под дождь само по себе не означает «простудиться».",
        "prompt": "We got ___ in the rain. — Мы попали под дождь; впишите форму catch.",
        "answers": [
          "caught"
        ]
      },
      {
        "id": "expression-wrap-up-warm",
        "text": "wrap up warm",
        "ru": "тепло одеться; закутаться",
        "example": [
          "Wrap up warm before you go out; it is chilly.",
          "Тепло оденься перед выходом: на улице прохладно."
        ],
        "note": "Устойчивое разговорное wrap up warm означает тепло одеться, а не завернуть подарок. Также возможно wrap up warmly. В другом контексте wrap up a meeting — завершить встречу.",
        "prompt": "Wrap up ___ before you go out. — Тепло оденься перед выходом.",
        "answers": [
          "warm",
          "warmly"
        ]
      }
    ],
    "rolePlay": {
      "title": "Диалог: прогулка или запасной план",
      "task": "Разыграйте обсуждение прогулки. Назовите погодное условие с if, запасное занятие и одну воображаемую ситуацию с would. Затем объясните, меняется ли обещание при замене weather permitting на come rain or shine. Это самостоятельная речевая тренировка без автоматической оценки устной речи; проверяемые задания находятся в отдельной практике этой темы.",
      "dialogue": [
        [
          "Mia: Shall we have lunch in the park, weather permitting?",
          "Мия: Пообедаем в парке, если позволит погода?"
        ],
        [
          "Leo: If it clears up, we will go. Otherwise, we can eat at home.",
          "Лео: Если прояснится, пойдём. Иначе можно поесть дома."
        ],
        [
          "Mia: It is chilly today. If it were warmer, we would eat outside now.",
          "Мия: Сегодня прохладно. Если бы было теплее, мы бы сейчас поели на улице."
        ],
        [
          "Leo: We got caught in the rain yesterday. My coat was soaked.",
          "Лео: Вчера мы попали под дождь. Моё пальто промокло насквозь."
        ],
        [
          "Mia: Then let us check the forecast before we decide.",
          "Мия: Тогда давай посмотрим прогноз, прежде чем решать."
        ],
        [
          "Leo: Good idea. We can still meet at home, come rain or shine.",
          "Лео: Хорошая мысль. Мы всё равно можем встретиться дома при любой погоде."
        ]
      ]
    },
    "situations": [
      {
        "id": "weather-conditional-plan",
        "type": "choice",
        "prompt": "Организатор обещает пикник только при подходящей погоде. Какой оборот передаёт именно это условие?",
        "options": [
          "Come rain or shine.",
          "A storm in a teacup.",
          "Weather permitting."
        ],
        "answer": "Weather permitting.",
        "explanation": "Weather permitting означает if the weather is good enough. Come rain or shine, напротив, подчёркивает независимость от обстоятельств."
      },
      {
        "id": "weather-real-condition",
        "type": "choice",
        "prompt": "Выберите стандартное первое условное предложение: «Если прояснится, мы поедим на улице».",
        "options": [
          "If it clears up, we will eat outside.",
          "If it will clear up, we eat outside.",
          "If it clears up, we will to eat outside."
        ],
        "answer": "If it clears up, we will eat outside.",
        "explanation": "Для возможного будущего: if + Present Simple, затем will + глагол без to. Это условие, не косвенный вопрос о прогнозе."
      },
      {
        "id": "weather-imagined-condition",
        "type": "order",
        "prompt": "Сейчас прохладно. Соберите воображаемую ситуацию: «Если бы было теплее, мы бы поели на улице».",
        "tokens": [
          "would",
          "warmer,",
          "outside.",
          "If",
          "eat",
          "it",
          "we",
          "were"
        ],
        "answer": "If it were warmer, we would eat outside.",
        "explanation": "If it were warmer задаёт воображаемое условие сейчас, would eat — результат. Здесь were не описывает прошлую погоду."
      },
      {
        "id": "weather-idiom-not-forecast",
        "type": "choice",
        "prompt": "Пикник отменили, зато друзья открыли для себя уютное кафе. Один говорит: “Every cloud has a silver lining.” Что он имеет в виду?",
        "options": [
          "Погода точно улучшится через час.",
          "В неприятной ситуации нашлась положительная сторона.",
          "Отменённый пикник обязательно состоится сегодня."
        ],
        "answer": "В неприятной ситуации нашлась положительная сторона.",
        "explanation": "Пословица подчёркивает найденный плюс: новое кафе. Она не обещает улучшения погоды или отмены решения организаторов."
      }
    ]
  }
];
