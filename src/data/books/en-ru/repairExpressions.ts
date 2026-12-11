import type { ExpressionTopic } from './expressions';

// Original teaching material; editorial references: docs/repairs-content-20261211.md.
export const repairTopics: ExpressionTopic[] = [
  {
    "id": "repair-tools",
    "chapter": "en-20",
    "title": "Инструменты: назначение, детали и сборка",
    "body": "Hammer — молоток, screwdriver — отвёртка, spanner — гаечный ключ в британском английском; в американском обычно wrench. Pliers — плоскогубцы или клещи, слово во множественном числе: these pliers are…; один инструмент можно назвать a pair of pliers. Drill здесь — дрель, не учебное упражнение; chisel — стамеска или долото, режущий инструмент для обработки материала. Nail в этом контексте — гвоздь, не ноготь. Screw — винт или шуруп; bolt — болт, nut — гайка, washer — шайба под головкой крепежа или гайкой. Washer здесь не стиральная машина, nut не орех. Hinge — петля, на которой поворачивается дверь или крышка. Назначение можно уточнить через относительное предложение: a tool that holds a part in place. Для предметов в определительном предложении подходят that или which: the screwdriver that I borrowed / the screwdriver which I borrowed. Если относительное местоимение служит дополнением, его можно опустить: the screwdriver I borrowed. Если оно подлежащее, его сохраняют: a tool that holds the part, не a tool holds the part внутри именной группы. Take apart — разобрать; put together — собрать. Оба глагола разделяются: take the chair apart / take apart the chair, но take it apart; put it together. Hold in place — удерживать в нужном положении. By hand — вручную, без a или the. Spare part — запасная деталь для замены; это не отдельный инструмент. A rule of thumb — приблизительное практическое правило, а не точная техническая норма. Идиома и специальная лексика — дополнительная тематическая практика, не обязательный словарь B1.",
    "items": [
      {
        "id": "expression-repair-take-apart",
        "text": "take apart",
        "ru": "разбирать на части",
        "example": [
          "We took the folding chair apart to replace a hinge.",
          "Мы разобрали складной стул, чтобы заменить петлю."
        ],
        "note": "Take–took–taken. Разделяемый глагол: take the chair apart / take apart the chair, но take it apart. Здесь речь о разборке предмета, не о критике.",
        "prompt": "Yesterday we ___ the chair apart. — Вчера мы разобрали стул; впишите Past Simple от take.",
        "answers": [
          "took"
        ]
      },
      {
        "id": "expression-repair-put-together",
        "text": "put together",
        "ru": "собирать из частей",
        "example": [
          "I can put the toolbox together by hand.",
          "Я могу собрать ящик для инструментов вручную."
        ],
        "note": "Put–put–put. Разделяемая конструкция: put the toolbox together / put together the toolbox, но put it together.",
        "prompt": "Can you put it ___? — Можешь собрать это из частей; дополните put together.",
        "answers": [
          "together"
        ]
      },
      {
        "id": "expression-repair-hold-place",
        "text": "hold in place",
        "ru": "удерживать в нужном положении",
        "example": [
          "This clamp holds the board in place.",
          "Этот зажим удерживает доску в нужном положении."
        ],
        "note": "Между hold и in place нужен удерживаемый предмет: hold the board in place / hold it in place. Hold–held–held.",
        "prompt": "The clamp holds the board in ___. — Зажим удерживает доску в нужном положении.",
        "answers": [
          "place"
        ]
      },
      {
        "id": "expression-repair-by-hand",
        "text": "by hand",
        "ru": "вручную",
        "example": [
          "We assembled the small model by hand.",
          "Мы собрали небольшую модель вручную."
        ],
        "note": "By hand — способом ручной работы. In your hand обозначает положение предмета в руке и не заменяет by hand.",
        "prompt": "We assembled the model ___ hand. — Мы собрали модель вручную; впишите предлог.",
        "answers": [
          "by"
        ]
      },
      {
        "id": "expression-repair-spare-part",
        "text": "spare part",
        "ru": "запасная деталь; запчасть",
        "example": [
          "The shop ordered a spare part for the drill.",
          "Магазин заказал запчасть для дрели."
        ],
        "note": "Исчисляемое сочетание: a spare part / spare parts. Spare означает запасной; part — деталь, не обязательно целый инструмент.",
        "prompt": "The shop ordered a spare ___. — Магазин заказал запасную деталь; впишите существительное.",
        "answers": [
          "part"
        ]
      },
      {
        "id": "expression-repair-rule-thumb",
        "text": "a rule of thumb",
        "ru": "приблизительное практическое правило",
        "example": [
          "As a rule of thumb, allow extra time when you use a tool for the first time.",
          "Как общее практическое правило, оставляйте дополнительное время, когда впервые пользуетесь инструментом."
        ],
        "note": "Идиома о приблизительном ориентире, основанном на опыте. Нейтрально: a rough practical guideline. Это не точное измерение и не обязательное правило.",
        "prompt": "This is only a rule of ___. — Это лишь приблизительное практическое правило.",
        "answers": [
          "thumb"
        ]
      }
    ],
    "rolePlay": {
      "title": "Диалог: выбрать инструмент и описать деталь",
      "task": "Прочитайте разговор по ролям. В своей версии замените предмет мебели и нужную деталь. Объясните назначение инструмента через that или which, попросите запчасть и замените название предмета местоимением в take it apart / put it together. Это самостоятельная речевая тренировка; автоматической оценки произношения здесь нет.",
      "dialogue": [
        [
          "Mia: Is this the screwdriver that you borrowed yesterday?",
          "Мия: Это та отвёртка, которую ты вчера взял?"
        ],
        [
          "Leo: Yes. I need it to take this small cabinet apart.",
          "Лео: Да. Она нужна мне, чтобы разобрать этот небольшой шкаф."
        ],
        [
          "Mia: Which part needs replacing?",
          "Мия: Какую деталь нужно заменить?"
        ],
        [
          "Leo: The hinge. I have already ordered a spare part.",
          "Лео: Петлю. Я уже заказал запчасть."
        ],
        [
          "Mia: Here is a clamp that can hold the board in place.",
          "Мия: Вот зажим, который может удерживать доску в нужном положении."
        ],
        [
          "Leo: Thanks. Once the new hinge arrives, we can put the cabinet together.",
          "Лео: Спасибо. Когда придёт новая петля, мы сможем собрать шкаф."
        ]
      ]
    },
    "situations": [
      {
        "id": "repair-pliers-plural",
        "type": "choice",
        "prompt": "Вы говорите об одном инструменте pliers. Какое предложение согласовано правильно?",
        "options": [
          "This pliers is new.",
          "These pliers are new.",
          "These pliers is new."
        ],
        "answer": "These pliers are new.",
        "explanation": "Pliers имеет форму множественного числа: these pliers are. С pair согласование другое: this pair of pliers is new."
      },
      {
        "id": "repair-relative-subject",
        "type": "choice",
        "prompt": "Дополните определение: A clamp is a tool ___ holds a part in place. Здесь пропуск — подлежащее относительного предложения.",
        "options": [
          "who",
          "— местоимение можно просто убрать —",
          "that"
        ],
        "answer": "that",
        "explanation": "Для инструмента подходит that или which. Здесь местоимение — подлежащее holds, поэтому опустить его нельзя; who относится к людям."
      },
      {
        "id": "repair-nut-context",
        "type": "choice",
        "prompt": "В списке крепежа написано a bolt, a nut and a washer. Что означает nut в этом списке?",
        "options": [
          "Гайка.",
          "Орех.",
          "Отвёртка."
        ],
        "answer": "Гайка.",
        "explanation": "В контексте крепежа nut — гайка, bolt — болт, washer — шайба. Значение слова выбирают по ситуации, а не только по первому переводу."
      },
      {
        "id": "repair-apart-pronoun",
        "type": "order",
        "prompt": "Соберите просьбу «Пожалуйста, разбери это на части».",
        "tokens": [
          "apart.",
          "it",
          "Please",
          "take"
        ],
        "answer": "Please take it apart.",
        "explanation": "В разделяемом take apart местоимение ставится между глаголом и частицей: take it apart, не take apart it."
      }
    ]
  },
  {
    "id": "repair-maintenance",
    "chapter": "en-18",
    "title": "Ремонт: состояние вещей и работа мастера",
    "body": "Workbench — верстак, toolbox — ящик для инструментов, ladder — переносная лестница или стремянка; stairs — ступени или лестница в здании. Clamp — зажим или струбцина. Vice — тиски в британском английском; в американском для инструмента пишут vise. У vice есть другие значения, здесь речь только об инструменте. Sandpaper — наждачная бумага, обычно неисчисляемое слово: some sandpaper / a piece of sandpaper. Tighten — затянуть или закрепить туже; loosen — ослабить. Assemble — собрать из частей, dismantle — разобрать. Worn — изношенный: a worn hinge. Это также причастие от wear; здесь слово описывает состояние. Spare — запасной: a spare screw, spare parts. Break down о машине значит сломаться; в этом употреблении глагол не требует объекта: the drill broke down. Wear out — износиться или износить: the part wore out / heavy use wore it out. Come loose — разболтаться, перестать держаться плотно; это не обязательно сломаться. In working order — в исправном состоянии, не порядок выполнения работ. Чтобы сообщить о результате, используйте пассив: the hinge was replaced yesterday. Если вы организовали ремонт, а выполнил его мастер, скажите I had the hinge replaced. Схема have + предмет + причастие: have the drill repaired; время задаёт have/had, repaired сохраняется. I repaired the drill означает, что чинил сам; I had the drill repaired в этом контексте — отдал в ремонт. Cut corners — сэкономить время или усилия за счёт необходимой работы, обычно с отрицательной оценкой качества; это не просто работать быстро. Elbow grease — физическое усилие, особенно при чистке, не название смазки. Эти идиомы — необязательное разговорное расширение; для нейтрального объяснения можно сказать skip necessary steps и hard physical work.",
    "items": [
      {
        "id": "expression-repair-break-down",
        "text": "break down",
        "ru": "ломаться; переставать работать (о механизме)",
        "example": [
          "The drill broke down during the repair.",
          "Дрель сломалась во время ремонта."
        ],
        "note": "Break–broke–broken. О неисправной машине: it broke down, без прямого дополнения. Это не разделяемое break something down в значении разбить на части.",
        "prompt": "The drill ___ down yesterday. — Дрель вчера сломалась; впишите Past Simple от break.",
        "answers": [
          "broke"
        ]
      },
      {
        "id": "expression-repair-wear-out",
        "text": "wear out",
        "ru": "изнашиваться; изнашивать",
        "example": [
          "The hinge has worn out and needs replacing.",
          "Петля износилась и нуждается в замене."
        ],
        "note": "Wear–wore–worn. The part wore out — деталь износилась; heavy use wore it out — интенсивное использование её износило. С объектом глагол разделяется.",
        "prompt": "The hinge has ___ out. — Петля износилась; впишите причастие от wear.",
        "answers": [
          "worn"
        ]
      },
      {
        "id": "expression-repair-come-loose",
        "text": "come loose",
        "ru": "разболтаться; ослабнуть (о креплении)",
        "example": [
          "One of the screws has come loose.",
          "Один из винтов разболтался."
        ],
        "note": "Come–came–come. Loose — прилагательное «неплотно закреплённый», не глагол lose — терять. Come loose сообщает об изменении состояния.",
        "prompt": "One screw has come ___. — Один винт разболтался; впишите прилагательное.",
        "answers": [
          "loose"
        ]
      },
      {
        "id": "expression-repair-working-order",
        "text": "in working order",
        "ru": "в исправном состоянии",
        "example": [
          "The technician confirmed that the drill was in working order.",
          "Мастер подтвердил, что дрель исправна."
        ],
        "note": "Be in working order — работать исправно. Здесь order описывает состояние, а не заказ или последовательность действий.",
        "prompt": "The drill is in working ___. — Дрель в исправном состоянии.",
        "answers": [
          "order"
        ]
      },
      {
        "id": "expression-repair-cut-corners",
        "text": "cut corners",
        "ru": "экономить усилия за счёт качества или необходимых действий",
        "example": [
          "They cut corners during assembly, so several screws were missing.",
          "При сборке они пренебрегли необходимыми действиями, поэтому нескольких винтов не хватало."
        ],
        "note": "Обычно неодобрительная идиома: сделать быстрее или дешевле, пропуская нужные шаги. Cut–cut–cut. Нейтрально: skip necessary steps to save time or money.",
        "prompt": "They cut ___ to finish sooner. — Они сэкономили на необходимых действиях, чтобы закончить быстрее.",
        "answers": [
          "corners"
        ]
      },
      {
        "id": "expression-repair-elbow-grease",
        "text": "elbow grease",
        "ru": "физическое усилие; работа руками",
        "example": [
          "Cleaning the old workbench took some elbow grease.",
          "Чтобы отмыть старый верстак, пришлось поработать руками."
        ],
        "note": "Неформальная идиома о физическом усилии, особенно при чистке. Обычно неисчисляемое: some elbow grease. Это не средство, которое можно купить как смазку.",
        "prompt": "Cleaning the workbench took some elbow ___. — Чтобы отмыть верстак, пришлось приложить физические усилия.",
        "answers": [
          "grease"
        ]
      }
    ],
    "rolePlay": {
      "title": "Диалог: обсудить ремонт в мастерской",
      "task": "Прочитайте разговор по ролям. В своей версии замените неисправную вещь и изношенную деталь. Различите I repaired… и I had… repaired, объясните состояние через come loose / wear out и уточните результат ремонта. Это самостоятельная речевая тренировка; автоматической оценки произношения здесь нет.",
      "dialogue": [
        [
          "Sam: Did you repair the drill yourself?",
          "Сэм: Ты сам починил дрель?"
        ],
        [
          "Leo: No, I had it repaired at a workshop. It broke down on Monday.",
          "Лео: Нет, я отдал её в мастерскую. Она сломалась в понедельник."
        ],
        [
          "Sam: What was wrong with it?",
          "Сэм: Что с ней было не так?"
        ],
        [
          "Leo: A part had worn out. The technician replaced it with a spare part.",
          "Лео: Одна деталь износилась. Мастер заменил её запчастью."
        ],
        [
          "Sam: Is it in working order now?",
          "Сэм: Теперь она исправна?"
        ],
        [
          "Leo: Yes. The technician also tightened a screw that had come loose.",
          "Лео: Да. Мастер ещё затянул винт, который разболтался."
        ]
      ]
    },
    "situations": [
      {
        "id": "repair-causative-repair",
        "type": "choice",
        "prompt": "Вы организовали ремонт дрели, но чинил её мастер. Как это выразить через have something done?",
        "options": [
          "I repaired the drill myself.",
          "I had the drill repair.",
          "I had the drill repaired."
        ],
        "answer": "I had the drill repaired.",
        "explanation": "Have + предмет + причастие означает здесь организованную для вас работу. В прошлом: had the drill repaired. I repaired it myself означает, что вы починили сами."
      },
      {
        "id": "repair-sandpaper-count",
        "type": "choice",
        "prompt": "Нужно немного наждачной бумаги. Как естественно попросить её?",
        "options": [
          "Could I have some sandpaper?",
          "Could I have a sandpaper?",
          "Could I have two sandpapers of paper?"
        ],
        "answer": "Could I have some sandpaper?",
        "explanation": "Sandpaper обычно неисчисляемое. Для количества используют some sandpaper, a piece of sandpaper или two sheets of sandpaper."
      },
      {
        "id": "repair-elbow-meaning",
        "type": "choice",
        "prompt": "Cleaning the bench took some elbow grease. Что понадобилось в этом контексте?",
        "options": [
          "Специальное масло для локтей.",
          "Физическое усилие.",
          "Запасная петля."
        ],
        "answer": "Физическое усилие.",
        "explanation": "Elbow grease — неформальная идиома про физическую работу, особенно чистку. Это не название смазочного материала."
      },
      {
        "id": "repair-passive-hinge",
        "type": "order",
        "prompt": "Соберите сообщение «Петля была заменена вчера».",
        "tokens": [
          "yesterday.",
          "replaced",
          "hinge",
          "The",
          "was"
        ],
        "answer": "The hinge was replaced yesterday.",
        "explanation": "Пассив Past Simple: was + причастие replaced. Сообщение выделяет результат; исполнитель может быть не назван."
      }
    ]
  }
];
