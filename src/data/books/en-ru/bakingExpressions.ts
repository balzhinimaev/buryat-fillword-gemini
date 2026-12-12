import type { ExpressionTopic } from './expressions';

// Original teaching material; editorial references: docs/baking-content-20261212.md.
export const bakingTopics: ExpressionTopic[] = [
  {
    "id": "baking-basics",
    "chapter": "en-09",
    "title": "Выпечка: тесто, количество и образные выражения",
    "body": "Dough — плотное тесто, которое можно месить или раскатывать: bread dough. Batter — более жидкая смесь, которую обычно наливают или выкладывают ложкой: pancake batter, cake batter; в другом кулинарном контексте — кляр. Это не два названия одного и того же теста. Pastry здесь — тесто для пирогов и кондитерских изделий, обычно из муки, жира и воды: roll out the pastry. Some pastry обозначает материал, а a pastry / two pastries — отдельные небольшие изделия из такого теста. Не всякое русское «пирожное» переводится pastry. Filling — начинка внутри пирога или другой еды; знакомое icing — глазурь сверху. В The meal is filling слово filling уже прилагательное «сытный», а не название начинки.\n\nFlour — мука; в обычном рецепте это неисчисляемое слово: some flour, a little flour, 200 grams of flour. Flour и flower («цветок») звучат одинаково, но пишутся по-разному и имеют разные значения. Yeast — дрожжи: английское название вещества обычно неисчисляемое, хотя по-русски слово имеет форму множественного числа. Dry yeast is added to the flour — используется is, не are. Dough и batter в описании смеси тоже обычно неисчисляемы. Bread — хлеб как продукт; loaf — отдельная буханка или батон: a loaf of bread, two loaves of bread. Множественное число loaf — loaves, не loafs. Crumb — отдельная крошка: a crumb / some crumbs. Crust в этой теме — наружная корка хлеба, не мягкая середина. Формы вроде different flours возможны при разговоре о сортах, но для количества продукта в обычном рецепте используйте меру.\n\nOven — духовка; preheat the oven — заранее её разогреть. Sieve — сито, sift — просеивать: Sift the flour through a sieve. Знакомое colander — дуршлаг: в нём обычно сливают жидкость, а мелкое сито подходит для просеивания муки. Уже изученное knead означает «месить тесто», а bake — «выпекать»; начальная k в knead не произносится. Roll out — раскатать тесто в пласт, а не просто смешать ингредиенты: roll out the dough / roll the dough out, но roll it out. В технических новостях roll out может означать запуск продукта; значение зависит от дополнения и ситуации.\n\nLeave to rise — оставить подниматься: Leave the dough to rise. Увеличивается объём самого теста; после rise здесь не нужно дополнение. Сравните rise — rose — risen и raise — raised — raised: raise требует объекта, например raise the temperature. После let нет to: Let the dough rise, но leave the dough to rise. Не всё тесто содержит дрожжи; язык инструкции зависит от конкретного рецепта. In batches — партиями, за несколько приёмов: Bake the biscuits in batches. A batch of biscuits — одна партия печенья, не обязательно одна штука. Golden brown — золотисто-коричневый, румяный: Bake until golden brown. Это описание цвета; точное время, температуру и готовность определяют по рецепту, а не по переводу фразы.\n\nBread and butter буквально может означать хлеб с маслом, а в Our repair service is our bread and butter — основной источник заработка. Нейтральная замена: our main source of income. В этом переносном значении сочетание называет один источник средств: is, не are. Оно не означает автоматически, что работа простая или любимая. The icing on the cake — приятное дополнение к уже хорошей ситуации: The course was excellent, and the free recipe book was the icing on the cake. Книга — дополнительный плюс, а не обязательное условие успеха. В американском английском встречается the frosting on the cake. Нейтрально: an extra bonus. Не путайте с уже знакомым a piece of cake — «очень лёгкое дело».\n\nСначала опишите ингредиенты и действия буквально, затем отдельно объясните переносный смысл. Идиомы и специальная лексика — необязательное тематическое расширение A2/B1, а не обязательный список уровня. В короткой инструкции используйте повелительную форму: Sift the flour. Roll it out. Для связи шагов подойдут first, then, finally.",
    "items": [
      {
        "id": "expression-baking-roll-out",
        "text": "roll out",
        "ru": "раскатать тесто в пласт",
        "example": [
          "The pastry is ready. Roll it out.",
          "Тесто для пирога готово. Раскатайте его."
        ],
        "note": "Кулинарное значение. Roll out the pastry / roll the pastry out, но roll it out: местоимение стоит перед частицей.",
        "prompt": "The pastry is ready. Roll ___ out. — Замените the pastry местоимением.",
        "answers": [
          "it"
        ]
      },
      {
        "id": "expression-baking-leave-rise",
        "text": "leave to rise",
        "ru": "оставить подниматься (о тесте)",
        "example": [
          "Leave the dough to rise before you shape the loaf.",
          "Оставьте тесто подниматься, прежде чем придавать ему форму буханки."
        ],
        "note": "Leave the dough to rise, но let the dough rise без to. Rise описывает изменение самого теста; raise требует объекта.",
        "prompt": "Leave the dough to ___. — Выберите rise или raise: тесто должно подняться само.",
        "answers": [
          "rise"
        ]
      },
      {
        "id": "expression-baking-batches",
        "text": "in batches",
        "ru": "партиями; за несколько приёмов",
        "example": [
          "Our oven is small, so we bake the biscuits in batches.",
          "У нас маленькая духовка, поэтому мы печём печенье партиями."
        ],
        "note": "In batches — несколько групп по очереди. Одна партия — a batch of biscuits; batch не означает одну печеньку.",
        "prompt": "We bake the biscuits ___ batches. — Печём печенье партиями; впишите предлог.",
        "answers": [
          "in"
        ]
      },
      {
        "id": "expression-baking-golden-brown",
        "text": "golden brown",
        "ru": "золотисто-коричневый; румяный",
        "example": [
          "Bake the pastry until it is golden brown.",
          "Выпекайте изделие из теста до золотисто-коричневого цвета."
        ],
        "note": "Сочетание описывает цвет поверхности. Оно само по себе не задаёт точное время или температуру выпечки.",
        "prompt": "Bake until golden ___. — Дополните сочетание golden brown.",
        "answers": [
          "brown"
        ]
      },
      {
        "id": "expression-baking-bread-butter",
        "text": "bread and butter",
        "ru": "основной источник заработка",
        "example": [
          "Our repair service is our bread and butter.",
          "Ремонтные услуги — наш основной источник заработка."
        ],
        "note": "Здесь не еда, а источник дохода: our main source of income. Это не обязательно лёгкая работа.",
        "prompt": "Our repair service is our bread and ___. — Дополните идиому об основном источнике заработка.",
        "answers": [
          "butter"
        ]
      },
      {
        "id": "expression-baking-icing-cake",
        "text": "the icing on the cake",
        "ru": "приятное дополнение к уже хорошей ситуации",
        "example": [
          "The course was excellent, and the free recipe book was the icing on the cake.",
          "Курс был отличным, а бесплатная книга рецептов стала приятным дополнением."
        ],
        "note": "Не обязательная основа, а дополнительный плюс. Американский вариант — the frosting on the cake. A piece of cake означает лёгкое дело.",
        "prompt": "The course was excellent. The free book was the ___ on the cake. — Дополните идиому словом icing или его американским вариантом.",
        "answers": [
          "icing",
          "frosting"
        ]
      }
    ],
    "rolePlay": {
      "title": "Диалог: готовим хлеб и пирог",
      "task": "Прочитайте разговор по ролям. В своей версии замените начинку и количество буханок. Используйте leave to rise, roll it out и in batches. Затем расскажите о приятном дополнении к хорошему дню с the icing on the cake. Это самостоятельная речевая практика без автоматической оценки произношения.",
      "dialogue": [
        [
          "Nina: Shall we make two loaves of bread and an apple pie?",
          "Нина: Приготовим две буханки хлеба и яблочный пирог?"
        ],
        [
          "Leo: Yes. I have mixed the bread dough. Shall I leave it to rise?",
          "Лео: Да. Я замесил тесто для хлеба. Оставить его подниматься?"
        ],
        [
          "Nina: Yes. The pastry for the pie is ready too. Could you roll it out?",
          "Нина: Да. Тесто для пирога тоже готово. Можешь его раскатать?"
        ],
        [
          "Leo: Of course. Is the apple filling ready?",
          "Лео: Конечно. Яблочная начинка готова?"
        ],
        [
          "Nina: It is. The oven is small, so we will bake the loaves in batches.",
          "Нина: Готова. Духовка маленькая, поэтому будем печь буханки партиями."
        ],
        [
          "Leo: Great. I will follow the recipe and check the crust.",
          "Лео: Отлично. Я буду следовать рецепту и следить за коркой."
        ]
      ]
    },
    "situations": [
      {
        "id": "baking-batter-context",
        "type": "choice",
        "prompt": "В рецепте блинов жидкую смесь наливают на сковороду. Какое слово точнее всего описывает эту смесь?",
        "options": [
          "batter",
          "crust",
          "crumb"
        ],
        "answer": "batter",
        "explanation": "Batter — жидкое тесто, например pancake batter. Crust — корка, crumb — отдельная крошка. Dough обычно более плотное: его можно месить или раскатывать."
      },
      {
        "id": "baking-loaves-context",
        "type": "choice",
        "prompt": "Вы хотите купить две буханки хлеба. Как выразить это в обычном разговоре?",
        "options": [
          "two breads",
          "two loaves of bread",
          "two loafs of bread"
        ],
        "answer": "two loaves of bread",
        "explanation": "Bread как продукт обычно неисчисляемо. Отдельная буханка — a loaf of bread, две — two loaves of bread; loaf меняется на loaves. Breads может обозначать сорта, но здесь считают буханки."
      },
      {
        "id": "baking-icing-context",
        "type": "choice",
        "prompt": "Курс уже был отличным. Бесплатная книга стала the icing on the cake. Какова роль книги?",
        "options": [
          "Без неё курс не имел бы никакой ценности.",
          "Это дополнительный плюс к уже хорошему курсу.",
          "Получить книгу было очень лёгким заданием."
        ],
        "answer": "Это дополнительный плюс к уже хорошему курсу.",
        "explanation": "The icing on the cake улучшает уже хорошую ситуацию. Это не необходимая основа и не a piece of cake — лёгкое дело."
      },
      {
        "id": "baking-roll-order",
        "type": "order",
        "prompt": "Соберите фразу «Пожалуйста, раскатайте его перед выпечкой», начав с Please. It обозначает тесто.",
        "tokens": [
          "baking.",
          "it",
          "Please",
          "before",
          "out",
          "roll"
        ],
        "answer": "Please roll it out before baking.",
        "explanation": "В разделяемом roll out местоимение стоит между глаголом и частицей: roll it out, не roll out it. После before здесь используется форма baking."
      }
    ]
  }
];
