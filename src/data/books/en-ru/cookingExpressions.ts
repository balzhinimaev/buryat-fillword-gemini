import type { ExpressionTopic } from './expressions';

// Original teaching material; editorial references: docs/cooking-content-20261211.md.
export const cookingTopics: ExpressionTopic[] = [
  {
    "id": "cooking-recipe",
    "chapter": "en-09",
    "title": "Готовим по рецепту: предметы, количество и действия",
    "body": "Recipe — рецепт блюда, а receipt — чек: эти похожие слова не взаимозаменяемы. Saucepan — кастрюля с длинной ручкой; colander — дуршлаг для сливания воды; grater — тёрка; whisk здесь существительное «венчик», а spatula — кухонная лопатка. Это исчисляемые слова: a recipe, two saucepans, a whisk. В рецепте flour, water и rice обычно неисчисляемы: a little flour, some water, a cup of rice. A few carrots — несколько морковок; a little water — немного воды. Slice — нарезать ломтиками, grate — натереть, stir — помешивать, knead — месить тесто. В knead начальная k не произносится. Simmer — готовить жидкость или блюдо в жидкости при слабом нагреве, чуть ниже точки кипения; это не сильное бурление. Drain — слить жидкость или дать ей стечь. Cook from scratch означает готовить из основных продуктов, а не из готовой смеси или полуфабриката; это не требование выращивать всё самостоятельно. Follow a recipe — следовать рецепту. Chop up — нарезать на кусочки; stir in — добавить и вмешать. Chop the carrots up / chop up the carrots, но chop them up; stir it in. Bring to the boil — довести до кипения (брит.); bring to a boil — обычный американский вариант. Boil over — убежать через край при кипении: довести до кипения и дать убежать — разные события. В короткой инструкции часто нет you: Slice the carrots. Для порядка используйте first, then, finally. Термины кухни — тематическое расширение главы об исчисляемости, а не обязательный список A2.",
    "items": [
      {
        "id": "expression-cooking-from-scratch",
        "text": "from scratch",
        "ru": "с нуля; из основных продуктов (о готовке)",
        "example": [
          "We made the soup from scratch instead of using a ready-made mix.",
          "Мы приготовили суп из основных продуктов, а не из готовой смеси."
        ],
        "note": "В готовке from scratch обычно означает без готовой смеси или готового блюда. В других занятиях — начать с самого начала. Это не буквальная царапина.",
        "prompt": "We made the soup from ___. — Мы приготовили суп с нуля; дополните from scratch.",
        "answers": [
          "scratch"
        ]
      },
      {
        "id": "expression-cooking-follow-recipe",
        "text": "follow a recipe",
        "ru": "следовать рецепту",
        "example": [
          "Follow the recipe and add a little water.",
          "Следуйте рецепту и добавьте немного воды."
        ],
        "note": "Recipe — исчисляемое: a recipe, two recipes. Follow the recipe — следовать конкретному рецепту. Receipt означает чек, не рецепт.",
        "prompt": "Follow the ___ and add a little water. — Следуйте рецепту и добавьте немного воды.",
        "answers": [
          "recipe"
        ]
      },
      {
        "id": "expression-cooking-chop-up",
        "text": "chop up",
        "ru": "нарезать на кусочки",
        "example": [
          "These carrots are for the soup. Please chop them up.",
          "Эта морковь для супа. Пожалуйста, нарежьте её на кусочки."
        ],
        "note": "Chop up the carrots / chop the carrots up, но chop them up. Up подчёркивает разрезание на кусочки; slice — нарезать ломтиками.",
        "prompt": "Please chop them ___. — Нарежьте их на кусочки; дополните chop up.",
        "answers": [
          "up"
        ]
      },
      {
        "id": "expression-cooking-stir-in",
        "text": "stir in",
        "ru": "добавить, перемешивая; вмешать",
        "example": [
          "Add the milk slowly and stir it in.",
          "Медленно добавьте молоко и вмешайте его."
        ],
        "note": "Stir in the milk / stir the milk in, но stir it in. Stir описывает перемешивание, stir in — введение ингредиента в смесь при перемешивании.",
        "prompt": "Add the milk and stir it ___. — Добавьте молоко и вмешайте его; дополните stir in.",
        "answers": [
          "in"
        ]
      },
      {
        "id": "expression-cooking-bring-to-boil",
        "text": "bring to the boil",
        "ru": "довести до кипения (брит.)",
        "example": [
          "Bring the water to the boil, then reduce the heat.",
          "Доведите воду до кипения, затем убавьте нагрев."
        ],
        "note": "Bring the water to the boil — британский вариант; bring the water to a boil — обычный американский. Объект water стоит после bring. Формы bring–brought–brought.",
        "prompt": "Bring the water to ___ boil. — Впишите артикль: допустимы британский и американский варианты.",
        "answers": [
          "the",
          "a"
        ]
      },
      {
        "id": "expression-cooking-boil-over",
        "text": "boil over",
        "ru": "убежать через край при кипении",
        "example": [
          "The milk boiled over while I was looking for a spoon.",
          "Молоко убежало, пока я искал ложку."
        ],
        "note": "The milk boiled over — жидкость при кипении перелилась через край; это не просто «закипело». Здесь нет прямого дополнения. Переносное значение о сильных эмоциях изучается отдельно.",
        "prompt": "The milk boiled ___. — Молоко убежало через край; дополните boil over.",
        "answers": [
          "over"
        ]
      }
    ],
    "rolePlay": {
      "title": "Диалог: вместе читаем рецепт супа",
      "task": "Прочитайте разговор по ролям. В своей версии замените овощ, назовите нужную утварь и объясните три действия с first, then и finally. Используйте a few с предметами и a little с веществом. Это самостоятельная речевая тренировка: автоматические задания проверяют текстовые ответы, а не произношение.",
      "dialogue": [
        [
          "Mia: Shall we make the soup from scratch?",
          "Мия: Приготовим суп из основных продуктов?"
        ],
        [
          "Leo: Yes. This recipe needs a few carrots and a little rice.",
          "Лео: Да. Для этого рецепта нужны несколько морковок и немного риса."
        ],
        [
          "Mia: I have a saucepan and a colander. Should I slice the carrots?",
          "Мия: У меня есть кастрюля и дуршлаг. Нарезать морковь ломтиками?"
        ],
        [
          "Leo: The recipe says to chop them up and rinse the rice.",
          "Лео: В рецепте сказано нарезать морковь на кусочки и промыть рис."
        ],
        [
          "Mia: Then we bring the water to the boil and add them, right?",
          "Мия: Затем доводим воду до кипения и добавляем их, верно?"
        ],
        [
          "Leo: Right. After that, reduce the heat and let the soup simmer.",
          "Лео: Верно. После этого убавляем нагрев и оставляем суп вариться на слабом огне."
        ]
      ]
    },
    "situations": [
      {
        "id": "cooking-quantity",
        "type": "choice",
        "prompt": "Выберите нейтральную фразу «Добавьте несколько морковок и немного воды».",
        "options": [
          "Add a little carrots and a few water.",
          "Add a few carrots and a little water.",
          "Add much carrots and many water."
        ],
        "answer": "Add a few carrots and a little water.",
        "explanation": "Carrots — множественное исчисляемое: a few. Water в этом значении неисчисляемое: a little."
      },
      {
        "id": "cooking-stir-pronoun",
        "type": "order",
        "prompt": "Соберите инструкцию «Медленно вмешайте его» о молоке.",
        "tokens": [
          "slowly.",
          "in",
          "Stir",
          "it"
        ],
        "answer": "Stir it in slowly.",
        "explanation": "У stir in местоимение it стоит между глаголом и частицей; slowly описывает способ действия."
      },
      {
        "id": "cooking-recipe-receipt",
        "type": "choice",
        "prompt": "Друг просит список ингредиентов и инструкции для вашего супа. Что ему нужно?",
        "options": [
          "A receipt.",
          "A restaurant bill.",
          "A recipe."
        ],
        "answer": "A recipe.",
        "explanation": "Recipe — рецепт блюда. Receipt — чек, подтверждающий оплату; bill — счёт к оплате."
      },
      {
        "id": "cooking-simmer-boil",
        "type": "choice",
        "prompt": "После доведения супа до кипения рецепт требует simmer. Как это понять?",
        "options": [
          "Продолжить готовить при слабом нагреве, чуть ниже точки кипения.",
          "Дать жидкости убежать через край.",
          "Слить всю жидкость через дуршлаг."
        ],
        "answer": "Продолжить готовить при слабом нагреве, чуть ниже точки кипения.",
        "explanation": "Simmer описывает мягкий нагрев в жидкости. Boil over — убежать через край, drain — слить жидкость."
      }
    ]
  },
  {
    "id": "cooking-taste",
    "chapter": "en-10",
    "title": "Способы готовки, вкус и образные выражения",
    "body": "Roast — запекать мясо или овощи, bake — печь, особенно хлеб, пироги и печенье. Оба слова могут описывать приготовление сухим жаром в духовке; выбор зависит и от привычного сочетания: roast vegetables, bake bread, bake a potato. Steam — готовить на пару, fry — жарить в масле или жире. Preheat — заранее разогреть духовку; heat up — подогреть или сделать горячим. Season здесь глагол «приправлять», а не существительное «время года». Season to taste — приправить по вкусу. Tender — мягкий и легко жующийся; crispy — хрустящий; raw — сырой, без тепловой обработки; ripe — спелый. Ripe описывает зрелость плода, а не готовность после нагревания: ripe не равно cooked. Bland — пресный, без выраженного вкуса; bitter — горький, а не кислый. После taste в значении впечатления нужно прилагательное: The soup tastes bland. Способ действия выражает наречие: Taste the soup carefully — осторожно попробуйте суп. Сравнение: crispier than before; степень достаточности: tender enough, но enough salt. Too bitter — слишком горький, а не просто очень горький. Whip up — быстро приготовить; leave out — не включить ингредиент: leave it out. В конце есть необязательные образные выражения: spill the beans — раскрыть секрет, а не просыпать фасоль; too many cooks spoil the broth — пословица о том, что несогласованное вмешательство множества людей может испортить общее дело. Она не доказывает, что командная работа всегда хуже. Нейтрально: let us agree on who does what. Идиомы и специальная лексика расширяют тему; они не обозначены как обязательные слова A2.",
    "items": [
      {
        "id": "expression-cooking-heat-up",
        "text": "heat up",
        "ru": "подогреть; сделать горячим",
        "example": [
          "We can heat up the soup for lunch.",
          "Можно подогреть суп к обеду."
        ],
        "note": "Heat up the soup / heat the soup up, но heat it up. Preheat the oven означает заранее разогреть духовку до нужной температуры.",
        "prompt": "Please heat it ___. — Подогрейте суп; дополните heat up.",
        "answers": [
          "up"
        ]
      },
      {
        "id": "expression-cooking-season-to-taste",
        "text": "season to taste",
        "ru": "приправить по вкусу",
        "example": [
          "Season the soup to taste before serving it.",
          "Приправьте суп по вкусу перед подачей."
        ],
        "note": "Season — приправлять; объект ставится после глагола: season the soup to taste. To taste означает в соответствии со своим вкусом, а не «чтобы попробовать».",
        "prompt": "Season the soup to ___. — Приправьте суп по вкусу.",
        "answers": [
          "taste"
        ]
      },
      {
        "id": "expression-cooking-whip-up",
        "text": "whip up",
        "ru": "быстро приготовить (разговорное)",
        "example": [
          "I can whip up a quick sauce while the pasta cooks.",
          "Я могу быстро приготовить соус, пока варятся макароны."
        ],
        "note": "В разговоре о еде whip up — быстро приготовить; это не обязательно взбивание венчиком. Whip up a sauce / whip a sauce up / whip it up. В других контекстах оборот может означать вызывать сильные чувства.",
        "prompt": "I can whip ___ a quick sauce. — Я могу быстро приготовить соус; дополните whip up.",
        "answers": [
          "up"
        ]
      },
      {
        "id": "expression-cooking-leave-out",
        "text": "leave out",
        "ru": "не включать; не добавлять",
        "example": [
          "I do not like chilli, so I will leave it out.",
          "Я не люблю перец чили, поэтому не буду его добавлять."
        ],
        "note": "Leave out the chilli / leave the chilli out, но leave it out. Здесь ингредиент не включают, а не вынимают из готового блюда. Формы leave–left–left.",
        "prompt": "I will leave it ___. — Я не буду добавлять этот ингредиент; дополните leave out.",
        "answers": [
          "out"
        ]
      },
      {
        "id": "expression-cooking-spill-beans",
        "text": "spill the beans",
        "ru": "раскрыть секрет; проболтаться",
        "example": [
          "Please do not spill the beans about the surprise dinner.",
          "Пожалуйста, не проболтайтесь об ужине-сюрпризе."
        ],
        "note": "Разговорная идиома о раскрытии секретной информации, не инструкция с фасолью. Нейтрально: reveal the secret. Формы spilled и spilt обе возможны.",
        "prompt": "Do not spill the ___. — Не раскрывайте секрет; дополните идиому.",
        "answers": [
          "beans"
        ]
      },
      {
        "id": "expression-cooking-too-many-cooks",
        "text": "too many cooks spoil the broth",
        "ru": "у семи нянек дитя без глазу; слишком много несогласованных помощников портят дело",
        "example": [
          "Everyone changed the plan at once. Too many cooks spoil the broth.",
          "Все одновременно меняли план. Слишком много несогласованных помощников испортили дело."
        ],
        "note": "Пословица об избытке вмешательства в одно дело, не правило о любом сотрудничестве. Вариант too many cooks spoil the soup тоже встречается. Нейтральная просьба: Let us agree on who does what.",
        "prompt": "Too many cooks spoil the ___. — Дополните пословицу; допустимы варианты с broth и soup.",
        "answers": [
          "broth",
          "soup"
        ]
      }
    ],
    "rolePlay": {
      "title": "Диалог: обсуждаем блюдо и ужин-сюрприз",
      "task": "Прочитайте диалог по ролям. В своей версии выберите способ готовки овощей, опишите текстуру и предложите изменить один ингредиент. Используйте прилагательное после taste и enough после прилагательного. Объясните spill the beans нейтральными словами. Это самостоятельная речевая тренировка без автоматической оценки произношения.",
      "dialogue": [
        [
          "Leo: Shall we roast the vegetables or steam them?",
          "Лео: Запечём овощи или приготовим их на пару?"
        ],
        [
          "Mia: Let us roast them. I like crispy edges and a tender centre.",
          "Мия: Давай запечём. Мне нравятся хрустящие края и мягкая середина."
        ],
        [
          "Leo: I will preheat the oven. Could you whip up a sauce?",
          "Лео: Я заранее разогрею духовку. Можешь быстро приготовить соус?"
        ],
        [
          "Mia: Sure. This one tastes a little bland. I will season it to taste.",
          "Мия: Конечно. Этот соус немного пресный. Я приправлю его по вкусу."
        ],
        [
          "Leo: Please leave the chilli out. And do not spill the beans about tonight.",
          "Лео: Пожалуйста, не добавляй чили. И не проболтайся о сегодняшнем вечере."
        ],
        [
          "Mia: I will keep the dinner a surprise. We can check whether the vegetables are tender enough later.",
          "Мия: Я сохраню ужин в секрете. Позже проверим, достаточно ли овощи мягкие."
        ]
      ]
    },
    "situations": [
      {
        "id": "cooking-taste-adjective",
        "type": "choice",
        "prompt": "Выберите фразу «Суп на вкус пресный»: нужно описать впечатление, а не действие повара.",
        "options": [
          "The soup tastes blandly.",
          "The soup tastes bland.",
          "The soup tastes blandness."
        ],
        "answer": "The soup tastes bland.",
        "explanation": "Taste здесь связывает суп с его свойством, поэтому после него прилагательное bland, не наречие blandly."
      },
      {
        "id": "cooking-tender-enough",
        "type": "order",
        "prompt": "Соберите утверждение «Овощи достаточно мягкие».",
        "tokens": [
          "enough.",
          "vegetables",
          "tender",
          "The",
          "are"
        ],
        "answer": "The vegetables are tender enough.",
        "explanation": "Enough стоит после прилагательного: tender enough. Перед существительным порядок другой: enough vegetables."
      },
      {
        "id": "cooking-raw-ripe",
        "type": "choice",
        "prompt": "Помидор созрел на растении, но его ещё не нагревали. Какая пара слов подходит?",
        "options": [
          "Ripe and raw.",
          "Unripe and cooked.",
          "Baked and fried."
        ],
        "answer": "Ripe and raw.",
        "explanation": "Ripe — спелый; raw — без тепловой обработки. Зрелость плода и способ его приготовления — разные признаки."
      },
      {
        "id": "cooking-beans-meaning",
        "type": "choice",
        "prompt": "Друг говорит “Do not spill the beans” об ужине-сюрпризе. Как передать смысл нейтрально?",
        "options": [
          "Do not add beans to the soup.",
          "Do not drain the beans.",
          "Do not reveal the secret."
        ],
        "answer": "Do not reveal the secret.",
        "explanation": "В контексте сюрприза spill the beans — раскрыть секрет. Это не просьба убрать фасоль из рецепта."
      }
    ]
  }
];
