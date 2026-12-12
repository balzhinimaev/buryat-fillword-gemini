import type { ExpressionTopic } from './expressions';

// Original teaching material; editorial references: docs/theatre-content-20261212.md.
export const theatreTopics: ExpressionTopic[] = [
  {
    "id": "theatre-performance",
    "chapter": "en-24",
    "title": "Театр: роли, реквизит и реакция публики",
    "body": "Theatre — театр: здание или театральное искусство в зависимости от контекста. Theatre — обычное британское написание; theater — обычное американское. Go to the theatre — пойти в театр. Curtain в этой теме — театральный занавес: the curtain rises — занавес поднимается. В быту curtain может быть оконной шторой. Costume — сценический костюм, а не обязательно повседневный suit. Уже знакомые stage, rehearsal, rehearse, performance, cast и backstage помогают рассказать о постановке без новых повторяющихся карточек.\n\nActor — актёр; это слово может относиться к исполнителю любого пола. Actress — актриса; слово существует и употребляется, но некоторые женщины предпочитают название actor. Playwright — драматург, автор пьес. Обратите внимание на написание: playwright, не playwrite. Script — письменный текст пьесы или сценарий с репликами и указаниями. В театральном контексте lines — реплики роли: learn your lines — выучить свои реплики. Это не просьба запомнить нарисованные линии.\n\nSpotlight — прожектор, направляющий яркий пучок света на определённую часть сцены. Scenery здесь — декорации, изображающие место действия; слово обычно неисчисляемое: The scenery is impressive, some scenery, не a scenery и не sceneries. В описании поездки scenery может означать пейзаж, но в этой теме речь о сцене. Prop — отдельный предмет реквизита, которым пользуются в постановке: a letter, a cup or a suitcase. Props — множественное число. Costume надевают; prop используют как предмет; scenery создаёт обстановку. Границы некоторых предметов зависят от постановки, поэтому сравнивайте понятные примеры: костюм исполнителя, письмо в его руке, нарисованный лес на заднем плане.\n\nPremiere — первое публичное представление пьесы или первый показ фильма, а не любая репетиция. Для последующих первых показов в новом месте возможны уточнения: a London premiere. Understudy — исполнитель, который учит чужую роль, чтобы при необходимости заменить основного актёра. Это не синоним неопытного актёра и не обязательно менее важная работа. Our understudy knows all the lines — наш дублёр знает все реплики.\n\nBreak a leg! — неформальное пожелание удачи, особенно перед выступлением. Это идиома, а не пожелание травмы; нейтральная замена — Good luck! Take a bow — поклониться, принимая аплодисменты: The actors took a bow. Здесь bow /baʊ/ означает поклон; уже знакомый bow /bəʊ/ «бант» — другое значение с другим произношением. В новой теме отдельная карточка bow не добавляется. Take — took — taken; для рассказа о вчерашнем поклоне нужен took. Bring the house down — вызвать бурные аплодисменты или смех у зрителей. Дом при этом не разрушают. The final song brought the house down — финальная песня вызвала бурный восторг зрителей. Bring — brought — brought.\n\nBehind the scenes — за кулисами, а переносно — вне поля зрения публики: A lot of work happens behind the scenes. Выражение само по себе не означает нечестность или тайный сговор; оно может описывать обычную работу команды. In the spotlight — в центре внимания. В буквальном сценическом описании человек может стоять в луче прожектора; в новости о человеке или проекте выражение часто переносное. Being in the spotlight не гарантирует похвалу: внимание может быть и критическим. Уже знакомое steal the show можно повторить, не создавая вторую карточку.\n\nСравните: The actor stood in the spotlight — актёр стоял в свете прожектора; The new project is in the spotlight — новый проект в центре внимания. В рассказе о спектакле соедините Past Simple и описание результата: The actors took a bow, and the final song brought the house down. В пропусках вписывайте только недостающее слово. Для собственной версии диалога назовите один предмет реквизита и опишите реакцию публики. Основная тема — B1; образные выражения можно дополнительно обсуждать на B2.",
    "items": [
      {
        "id": "expression-theatre-learn-lines",
        "text": "learn your lines",
        "ru": "выучить свои реплики",
        "example": [
          "I need to learn my lines before the rehearsal.",
          "Мне нужно выучить свои реплики до репетиции."
        ],
        "note": "Lines в театре — реплики роли. Местоимение зависит от исполнителя: I learn my lines, she learns her lines.",
        "prompt": "I need to learn my ___. — Дополните сочетание «выучить свои реплики» существительным во множественном числе.",
        "answers": [
          "lines"
        ]
      },
      {
        "id": "expression-theatre-take-bow",
        "text": "take a bow",
        "ru": "поклониться публике в ответ на аплодисменты",
        "example": [
          "The actors took a bow after the performance.",
          "После спектакля актёры поклонились публике."
        ],
        "note": "Take — took — taken. Bow /baʊ/ здесь — поклон, не bow /bəʊ/ «бант». В сочетании нужен a.",
        "prompt": "The actors took a ___. — Дополните сочетание «поклонились публике».",
        "answers": [
          "bow"
        ]
      },
      {
        "id": "expression-theatre-break-leg",
        "text": "break a leg",
        "ru": "ни пуха ни пера; удачи перед выступлением",
        "example": [
          "Your performance starts soon. Break a leg!",
          "Твоё выступление скоро начнётся. Ни пуха ни пера!"
        ],
        "note": "Неформальное пожелание удачи, особенно исполнителю перед выходом. Не буквальное пожелание травмы. Нейтрально: Good luck!",
        "prompt": "Break a ___! — Дополните идиоматическое пожелание удачи перед выступлением.",
        "answers": [
          "leg"
        ]
      },
      {
        "id": "expression-theatre-behind-scenes",
        "text": "behind the scenes",
        "ru": "за кулисами; вне поля зрения публики",
        "example": [
          "The team worked hard behind the scenes.",
          "Команда много работала за кулисами."
        ],
        "note": "Может описывать и театр, и подготовительную работу, которую публика не видит. Само выражение не означает нечестность.",
        "prompt": "The team worked hard behind the ___. — Дополните выражение «за кулисами».",
        "answers": [
          "scenes"
        ]
      },
      {
        "id": "expression-theatre-in-spotlight",
        "text": "in the spotlight",
        "ru": "в центре внимания",
        "example": [
          "The new playwright is in the spotlight after the premiere.",
          "После премьеры новый драматург оказался в центре внимания."
        ],
        "note": "Переносное значение — привлекать внимание; оно бывает положительным или критическим. Буквально spotlight — прожектор.",
        "prompt": "The new playwright is in the ___. — Дополните выражение «в центре внимания» словом, буквально обозначающим прожектор.",
        "answers": [
          "spotlight"
        ]
      },
      {
        "id": "expression-theatre-house-down",
        "text": "bring the house down",
        "ru": "вызвать бурный восторг или смех публики",
        "example": [
          "The final song brought the house down.",
          "Финальная песня вызвала бурный восторг зрителей."
        ],
        "note": "Идиома о сильной положительной реакции публики, не о разрушении здания. Формы bring — brought — brought.",
        "prompt": "The final song brought the house ___. — Дополните идиому о бурном восторге публики.",
        "answers": [
          "down"
        ]
      }
    ],
    "rolePlay": {
      "title": "Диалог: перед премьерой",
      "task": "Прочитайте разговор по ролям. В своей версии замените предмет реквизита и событие, привлёкшее внимание. Используйте learn my lines, behind the scenes и break a leg. После воображаемого спектакля расскажите, как исполнители поклонились публике. Это самостоятельная речевая практика без автоматической оценки произношения.",
      "dialogue": [
        [
          "Maya: Is tonight the premiere of the new play?",
          "Майя: Сегодня вечером премьера новой пьесы?"
        ],
        [
          "Leo: Yes. I am the understudy, so I had to learn all my lines too.",
          "Лео: Да. Я дублёр, поэтому мне тоже пришлось выучить все свои реплики."
        ],
        [
          "Maya: What is that letter for? Is it part of the scenery?",
          "Майя: Для чего это письмо? Оно часть декораций?"
        ],
        [
          "Leo: No, it is a prop. The painted forest is the scenery. The team has done a lot of work behind the scenes.",
          "Лео: Нет, это предмет реквизита. Нарисованный лес — декорации. Команда проделала большую работу за кулисами."
        ],
        [
          "Maya: The new playwright is in the spotlight already. I hope the audience enjoys the play. Break a leg!",
          "Майя: Новый драматург уже в центре внимания. Надеюсь, зрителям понравится пьеса. Ни пуха ни пера!"
        ],
        [
          "Leo: Thanks! After the performance, the whole cast will come out and take a bow.",
          "Лео: Спасибо! После спектакля весь актёрский состав выйдет и поклонится публике."
        ]
      ]
    },
    "situations": [
      {
        "id": "theatre-scenery-countability",
        "type": "choice",
        "prompt": "Выберите грамматически правильное предложение «Декорации впечатляют».",
        "options": [
          "The sceneries are impressive.",
          "The scenery is impressive.",
          "A scenery is impressive."
        ],
        "answer": "The scenery is impressive.",
        "explanation": "В этом значении scenery неисчисляемое. Хотя по-русски «декорации» — множественное число, по-английски нужен is; не a scenery и не sceneries."
      },
      {
        "id": "theatre-dialogue-prop",
        "type": "choice",
        "prompt": "В диалоге какой предмет Лео называет prop?",
        "options": [
          "Нарисованный лес на заднем плане.",
          "Письмо, используемое в спектакле.",
          "Костюм драматурга."
        ],
        "answer": "Письмо, используемое в спектакле.",
        "explanation": "Письмо — отдельный предмет реквизита, prop. Нарисованный лес создаёт место действия: scenery. Костюм — costume; в диалоге костюм драматурга не упоминается."
      },
      {
        "id": "theatre-idiom-result",
        "type": "choice",
        "prompt": "Рецензент пишет: “The final song brought the house down.” Какой результат он описывает?",
        "options": [
          "После песни здание разрушилось.",
          "Песня осталась незамеченной.",
          "Песня вызвала бурный восторг публики."
        ],
        "answer": "Песня вызвала бурный восторг публики.",
        "explanation": "Bring the house down — идиома о бурных аплодисментах или смехе. В рецензии на песню это описание восторженной реакции, а не аварии."
      },
      {
        "id": "theatre-past-order",
        "type": "order",
        "prompt": "Соберите «После спектакля актёры поклонились публике». Начните с The actors и используйте Past Simple.",
        "tokens": [
          "performance.",
          "a",
          "actors",
          "after",
          "took",
          "the",
          "bow",
          "The"
        ],
        "answer": "The actors took a bow after the performance.",
        "explanation": "Take a bow — поклониться публике; Past Simple от take — took. After the performance обозначает время. Артикль a относится к bow, а the — к performance."
      }
    ]
  }
];
