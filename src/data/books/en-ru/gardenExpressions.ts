import type { ExpressionTopic } from './expressions';

// Original teaching material; editorial references: docs/garden-content-20261211.md.
export const gardenTopics: ExpressionTopic[] = [
  {
    "id": "garden-care",
    "chapter": "en-16",
    "title": "Растения: части, уход и условия",
    "body": "Seed — семя, seedling — уже проросшее молодое растение, сеянец; это не синонимы. Root — корень растения, stem — стебель, leaf — лист; множественное число leaf — leaves. Petal — лепесток, а не весь цветок. Bud может быть почкой или ещё не раскрывшимся бутоном. Blossom обычно называют цветок плодового дерева или кустарника; можно говорить apple blossom, а flowers — более общее слово. Soil — почва, обычно неисчисляемое: some soil, не a soil при обозначении материала. Fertiliser — удобрение; американское написание fertilizer. В значении вещества: some fertiliser; отдельный вид или продукт может быть исчисляемым: a liquid fertiliser. Mulch — мульча, слой материала на поверхности почвы; это не обязательно удобрение. Trowel здесь — небольшой садовый совок, не строительный мастерок. Dig up — выкопать, pull up — выдернуть из земли. Они разделяются: dig the plant up / dig up the plant, но dig it up; pull them up. Plant out — высадить выращенные сеянцы на постоянное место, обычно на улицу: plant them out. Dry out — высохнуть или высушить: the soil dried out / the heat dried it out. In bloom — в цвету: the tree is in bloom, не in a bloom. Have green fingers — британское выражение об умении выращивать растения; американский вариант — have a green thumb. Это необязательная идиома, нейтрально: be good at growing plants. Для реального возможного условия используйте if + Present Simple, затем will + глагол: If the soil is dry, we will water the seedlings. После if в таком условии не нужно will. Для обычной повторяющейся зависимости возможно настоящее в обеих частях: If these seedlings get too little light, they grow slowly. Это примеры языка; условия ухода зависят от растения. Специальные слова и идиомы — дополнительная тематическая практика, не обязательный список B1.",
    "items": [
      {
        "id": "expression-garden-dig-up",
        "text": "dig up",
        "ru": "выкапывать из земли",
        "example": [
          "We dug the old shrub up yesterday.",
          "Вчера мы выкопали старый кустарник."
        ],
        "note": "Dig–dug–dug. Здесь буквальное значение: выкопать растение. Разделяемый глагол: dig the shrub up / dig up the shrub, но dig it up.",
        "prompt": "Yesterday we ___ the shrub up. — Вчера мы выкопали кустарник; впишите Past Simple от dig.",
        "answers": [
          "dug"
        ]
      },
      {
        "id": "expression-garden-pull-up",
        "text": "pull up",
        "ru": "выдёргивать из земли (о растении)",
        "example": [
          "These weeds are small. I can pull them up by hand.",
          "Эти сорняки маленькие. Я могу выдернуть их вручную."
        ],
        "note": "Pull up в этом контексте — выдернуть растение. Местоимение стоит перед up: pull them up. В рассказе о машине pull up может означать остановиться.",
        "prompt": "I can pull ___ up by hand. — Я могу выдернуть их вручную; замените weeds местоимением.",
        "answers": [
          "them"
        ]
      },
      {
        "id": "expression-garden-dry-out",
        "text": "dry out",
        "ru": "высыхать; высушивать",
        "example": [
          "The soil dried out while we were away.",
          "Почва высохла, пока нас не было."
        ],
        "note": "Dry–dried–dried. Может употребляться без объекта или с ним: the soil dried out / the heat dried it out. Dry out не означает поливать.",
        "prompt": "The soil ___ out while we were away. — Почва высохла; впишите Past Simple от dry.",
        "answers": [
          "dried"
        ]
      },
      {
        "id": "expression-garden-plant-out",
        "text": "plant out",
        "ru": "высаживать сеянцы на постоянное место",
        "example": [
          "We will plant the seedlings out when the weather is warmer.",
          "Мы высадим сеянцы, когда погода станет теплее."
        ],
        "note": "Разделяемая конструкция: plant the seedlings out / plant out the seedlings, но plant them out. После when о будущем обычно Present Simple: when the weather is warmer.",
        "prompt": "We will plant them ___. — Мы высадим их на постоянное место; дополните plant out.",
        "answers": [
          "out"
        ]
      },
      {
        "id": "expression-garden-in-bloom",
        "text": "in bloom",
        "ru": "в цвету",
        "example": [
          "The apple trees are in bloom.",
          "Яблони в цвету."
        ],
        "note": "Be in bloom описывает цветение, а не созревание плодов. Без артикля: in bloom.",
        "prompt": "The trees are in ___. — Деревья в цвету.",
        "answers": [
          "bloom"
        ]
      },
      {
        "id": "expression-garden-green-fingers",
        "text": "have green fingers",
        "ru": "уметь хорошо выращивать растения (брит.)",
        "example": [
          "My neighbour has green fingers; her seedlings always look healthy.",
          "Моя соседка умеет выращивать растения: её сеянцы всегда выглядят здоровыми."
        ],
        "note": "Британская идиома; американский вариант — have a green thumb. Нейтрально: be good at growing plants. Не про цвет рук и не про экологические убеждения.",
        "prompt": "My neighbour has green ___. — Соседка умеет выращивать растения; дополните британскую идиому.",
        "answers": [
          "fingers"
        ]
      }
    ],
    "rolePlay": {
      "title": "Диалог: договориться об уходе за сеянцами",
      "task": "Прочитайте разговор по ролям. В своей версии назовите другое растение, уточните состояние почвы и составьте условие с if + Present Simple и will. Замените seedlings местоимением в plant them out. Это самостоятельная речевая тренировка; автоматической оценки произношения здесь нет.",
      "dialogue": [
        [
          "Mia: Are these seeds or seedlings?",
          "Мия: Это семена или сеянцы?"
        ],
        [
          "Leo: Seedlings. They already have stems and leaves.",
          "Лео: Сеянцы. У них уже есть стебли и листья."
        ],
        [
          "Mia: The soil looks dry. What will we do if it dries out?",
          "Мия: Почва выглядит сухой. Что мы будем делать, если она высохнет?"
        ],
        [
          "Leo: If it dries out, we will water the seedlings.",
          "Лео: Если она высохнет, мы польём сеянцы."
        ],
        [
          "Mia: Shall we plant them out today?",
          "Мия: Высадим их сегодня?"
        ],
        [
          "Leo: Not yet. We will plant them out when the weather is warmer.",
          "Лео: Пока нет. Высадим их, когда погода станет теплее."
        ]
      ]
    },
    "situations": [
      {
        "id": "garden-seed-seedling",
        "type": "choice",
        "prompt": "На фотографии маленькое растение: видны стебель и два листа. Как назвать всё это молодое растение, выросшее из семени?",
        "options": [
          "A petal.",
          "A seedling.",
          "A seed."
        ],
        "answer": "A seedling.",
        "explanation": "Seedling — молодое растение из семени. Seed — само семя, petal — лепесток цветка."
      },
      {
        "id": "garden-leaves-plural",
        "type": "choice",
        "prompt": "Выберите правильное множественное число в подписи «На стебле три листа».",
        "options": [
          "There are three leafs on the stem.",
          "There is three leaves on the stem.",
          "There are three leaves on the stem."
        ],
        "answer": "There are three leaves on the stem.",
        "explanation": "У leaf множественное число leaves. С three leaves используется are."
      },
      {
        "id": "garden-future-condition",
        "type": "choice",
        "prompt": "Речь о возможной ситуации завтра: If the soil ___ dry, we will water the seedlings.",
        "options": [
          "is",
          "will be",
          "be"
        ],
        "answer": "is",
        "explanation": "В реальном условии о будущем после if обычно Present Simple: if the soil is dry. Will стоит в главной части."
      },
      {
        "id": "garden-plant-pronoun",
        "type": "order",
        "prompt": "Соберите предложение «Мы высадим их завтра».",
        "tokens": [
          "tomorrow.",
          "them",
          "We",
          "out",
          "plant",
          "will"
        ],
        "answer": "We will plant them out tomorrow.",
        "explanation": "Plant out разделяется; местоимение them ставится между plant и out. После will — начальная форма plant."
      }
    ]
  },
  {
    "id": "garden-growth",
    "chapter": "en-26",
    "title": "Садовые работы и переносный смысл роста",
    "body": "Rake — грабли; в отличие от русского это исчисляемое существительное в единственном числе: a rake is useful. Spade — лопата для копания. Greenhouse — теплица, flowerbed — клумба, hedge — живая изгородь, shrub — кустарник; hedge может состоять из нескольких shrubs. Prune как глагол — обрезать ветви растения: prune a shrub; существительное a prune означает чернослив и имеет другое значение. Sow — сеять: sow seeds; формы sow–sowed–sown или sowed. Transplant — пересадить растение, sprout — прорасти или дать ростки, weed как глагол — прополоть: weed a flowerbed. A weed — отдельный сорняк. Harvest — собрать урожай, а не просто посадить или дождаться цветения. Уже знакомые compost и ripe можно повторить: compost — компост, ripe — спелый. Take root в буквальном смысле — укорениться, а об идее — прижиться, начать распространяться или приниматься. Spring up — внезапно появиться: new gardens sprang up; формы spring–sprang–sprung. Bear fruit о дереве — плодоносить, а о работе — дать полезный результат: our efforts bore fruit. Здесь bear–bore–borne; не born, которое связано с рождением. Nip something in the bud — пресечь проблему в самом начале, пока она не развилась: nip the problem in the bud / nip it in the bud. Это не совет обрезать любой бутон. Branch out — заняться новым направлением: branch out into teaching. Reap the rewards — пожинать плоды, получать пользу от усилий; это выражение об успехе, а не инструкция по сбору урожая. Можно уточнить источник: reap the rewards of regular practice. Переносный смысл нельзя определять по одному слову: tree, fruit и season указывают на сад, а idea, efforts и project часто — на метафору. Нейтральные замены: become established для take root об идее, produce results для bear fruit, stop a problem early для nip it in the bud, try a new activity для branch out и benefit from effort для reap the rewards. Эти идиомы — необязательное разговорное расширение; в точном описании действий подходят буквальные глаголы.",
    "items": [
      {
        "id": "expression-garden-take-root",
        "text": "take root",
        "ru": "укорениться; прижиться (также об идее)",
        "example": [
          "The idea of a shared garden has taken root in our neighbourhood.",
          "Идея общего сада прижилась в нашем районе."
        ],
        "note": "Take–took–taken. Растение укореняется буквально; идея становится принятой, приживается. Нейтрально об идее: become established.",
        "prompt": "The idea has ___ root. — Идея прижилась; впишите причастие от take.",
        "answers": [
          "taken"
        ]
      },
      {
        "id": "expression-garden-spring-up",
        "text": "spring up",
        "ru": "внезапно появляться; быстро возникать",
        "example": [
          "Several small gardens sprang up near the flats.",
          "Возле многоквартирных домов быстро появились несколько небольших садов."
        ],
        "note": "Spring–sprang–sprung. Без прямого дополнения: gardens sprang up. Здесь spring — глагол, не существительное «весна».",
        "prompt": "Several gardens ___ up last year. — В прошлом году быстро появились несколько садов; впишите Past Simple от spring.",
        "answers": [
          "sprang"
        ]
      },
      {
        "id": "expression-garden-bear-fruit",
        "text": "bear fruit",
        "ru": "плодоносить; давать полезный результат",
        "example": [
          "Our efforts finally bore fruit: the shared garden opened.",
          "Наши усилия наконец принесли плоды: общий сад открылся."
        ],
        "note": "Bear–bore–borne. В переносном смысле — produce successful results. О дереве значение буквальное. В этом выражении fruit обычно без a и без -s.",
        "prompt": "Our efforts have ___ fruit. — Наши усилия принесли плоды; впишите причастие от bear.",
        "answers": [
          "borne"
        ]
      },
      {
        "id": "expression-garden-nip-bud",
        "text": "nip something in the bud",
        "ru": "пресечь в самом начале",
        "example": [
          "We discussed the misunderstanding early and nipped it in the bud.",
          "Мы сразу обсудили недоразумение и пресекли его развитие."
        ],
        "note": "Полная конструкция nip something in the bud: nip the problem in the bud / nip it in the bud. Nip–nipped–nipped, с удвоением p. Нейтрально: stop a problem early.",
        "prompt": "We nipped the problem in the ___. — Мы пресекли проблему в самом начале.",
        "answers": [
          "bud"
        ]
      },
      {
        "id": "expression-garden-branch-out",
        "text": "branch out",
        "ru": "пробовать новое направление деятельности",
        "example": [
          "The gardening club has branched out into teaching beginners.",
          "Садовый клуб занялся новым направлением: обучением начинающих."
        ],
        "note": "Новое направление вводится через into + существительное или -ing: branch out into teaching. Нейтрально: try a new activity. Это не обязательно расширение помещения.",
        "prompt": "The club branched out ___ teaching beginners. — Клуб начал обучать начинающих; впишите предлог.",
        "answers": [
          "into"
        ]
      },
      {
        "id": "expression-garden-reap-rewards",
        "text": "reap the rewards",
        "ru": "пожинать плоды; получать пользу от усилий",
        "example": [
          "After months of practice, she is reaping the rewards of her hard work.",
          "После нескольких месяцев практики она пожинает плоды упорного труда."
        ],
        "note": "Reap–reaped–reaped. The rewards of something — польза или положительные результаты чего-либо; это не обязательно денежная награда. Нейтрально: benefit from effort.",
        "prompt": "She is reaping the ___ of her hard work. — Она пожинает плоды своего упорного труда; впишите существительное во множественном числе.",
        "answers": [
          "rewards"
        ]
      }
    ],
    "rolePlay": {
      "title": "Диалог: рассказать о результатах общего сада",
      "task": "Прочитайте разговор по ролям. В своей версии назовите другое общее дело. Объясните один конкретный результат, затем передайте его через bear fruit. Уточните новое направление с branch out into и замените одну идиому нейтральной фразой. Это самостоятельная речевая тренировка; автоматической оценки произношения здесь нет.",
      "dialogue": [
        [
          "Sam: Has the idea of a shared garden taken root here?",
          "Сэм: Идея общего сада здесь прижилась?"
        ],
        [
          "Nina: Yes. Three new flowerbeds have appeared beside the greenhouse.",
          "Нина: Да. Рядом с теплицей появились три новые клумбы."
        ],
        [
          "Sam: So your efforts have borne fruit. What do people learn?",
          "Сэм: Значит, ваши усилия принесли плоды. Чему люди учатся?"
        ],
        [
          "Nina: They learn to sow seeds, transplant seedlings and prune shrubs.",
          "Нина: Они учатся сеять семена, пересаживать сеянцы и обрезать кустарники."
        ],
        [
          "Sam: Will the club branch out into teaching children?",
          "Сэм: Клуб начнёт обучать детей?"
        ],
        [
          "Nina: We hope so. Our first goal is to help beginners grow plants confidently.",
          "Нина: Надеемся. Наша первая цель — помочь начинающим уверенно выращивать растения."
        ]
      ]
    },
    "situations": [
      {
        "id": "garden-rake-agreement",
        "type": "choice",
        "prompt": "Вам нужны одни грабли. Выберите грамматически правильное предложение.",
        "options": [
          "These rake are useful.",
          "This rake is useful.",
          "This rake are useful."
        ],
        "answer": "This rake is useful.",
        "explanation": "Rake — исчисляемое существительное в единственном числе: this rake is. Русская форма «грабли» не задаёт английское согласование."
      },
      {
        "id": "garden-fruit-context",
        "type": "choice",
        "prompt": "В отчёте сказано: “Our efforts bore fruit: more neighbours joined the project.” Каков смысл?",
        "options": [
          "У проекта появились съедобные плоды.",
          "Работа ещё не дала никакого результата.",
          "Усилия дали полезный результат: к проекту присоединились соседи."
        ],
        "answer": "Усилия дали полезный результат: к проекту присоединились соседи.",
        "explanation": "Об efforts выражение bear fruit имеет переносный смысл — дать результат. Результат прямо назван после двоеточия."
      },
      {
        "id": "garden-sow-not-transplant",
        "type": "choice",
        "prompt": "В инструкции предлагается поместить семена в почву, а не перенести выросшее растение. Какой глагол нужен?",
        "options": [
          "Harvest the seeds.",
          "Sow the seeds.",
          "Transplant the seedlings."
        ],
        "answer": "Sow the seeds.",
        "explanation": "Sow — сеять семена. Transplant — пересаживать растения; harvest — собирать урожай. Это разные этапы."
      },
      {
        "id": "garden-nip-pronoun",
        "type": "order",
        "prompt": "Соберите предложение «Мы пресекли это в самом начале».",
        "tokens": [
          "bud.",
          "it",
          "We",
          "the",
          "in",
          "nipped"
        ],
        "answer": "We nipped it in the bud.",
        "explanation": "Объект it ставится после nipped: nip it in the bud. В прошедшем nip получает удвоенную p: nipped."
      }
    ]
  }
];
