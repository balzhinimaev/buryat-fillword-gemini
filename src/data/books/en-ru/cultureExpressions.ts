import type { ExpressionTopic } from './expressions';

// Original teaching material; editorial references: docs/culture-content-20261211.md.
export const cultureTopics: ExpressionTopic[] = [
  {
    "id": "culture-books",
    "chapter": "en-20",
    "title": "Книги: жанр, экранизация и разговор без спойлеров",
    "body": "Novel — роман, а не любой рассказ; жанр — genre. Paperback — книга в мягкой обложке, hardback — книга в твёрдом переплёте; формат не говорит о жанре. Fiction в значении «художественная литература» обычно неисчисляемое: I read fiction, не a fiction. Nonfiction, также non-fiction, — нехудожественная литература о реальных событиях и фактах; сюда относится biography, биография. Это название категории, а не гарантия безошибочности каждой книги. Sequel продолжает предыдущую историю, а adaptation перерабатывает произведение, например превращает роман в фильм. Screenplay — сценарий фильма, не сам роман. A spoiler раскрывает сюжетную деталь до того, как читатель или зритель узнал её сам. Cliffhanger здесь — обрыв повествования в напряжённый момент с неясным исходом; это не синоним любого неожиданного поворота. Чтобы уточнить книгу, используйте относительное предложение: This is the novel that I recommended. Здесь that — дополнение, поэтому возможно This is the novel I recommended; лишнее it в конце не нужно. В The author who wrote it lives here слово who — подлежащее, его нельзя просто убрать. Для людей подходит who, для вещей which; в ограничительных предложениях без запятых возможно и that. Be based on указывает основу: the film is based on a novel. Be set in указывает место или время действия: the story is set in Prague; это не место съёмок. Come out здесь — выйти в свет или на экраны; формы come–came–come. Give away the ending — раскрыть концовку; с местоимением give it away, а не give away it. A page-turner — разговорная похвала увлекательной книге, от которой трудно оторваться. Don't judge a book by its cover — пословица о том, что нельзя судить только по внешности; её применяют не только к книгам. Пословица и образные выражения — дополнительная практика, а не обязательный список слов уровня B1.",
    "items": [
      {
        "id": "expression-culture-based-on",
        "text": "be based on",
        "ru": "быть основанным на",
        "example": [
          "The adaptation is based on a short novel.",
          "Экранизация основана на коротком романе."
        ],
        "note": "Be based on + источник: based on a novel / real events. Это не обещание, что все детали сохранены. Форму be выбираем по времени: is based / was based.",
        "prompt": "The film is based ___ a novel. — Фильм основан на романе.",
        "answers": [
          "on"
        ]
      },
      {
        "id": "expression-culture-set-in",
        "text": "be set in",
        "ru": "происходить в определённом месте или времени (о сюжете)",
        "example": [
          "The story is set in Prague in the 1920s.",
          "Действие истории происходит в Праге в 1920-е годы."
        ],
        "note": "Be set in описывает место или время действия. Filmed in — снято в определённом месте; эти места могут не совпадать. Set–set–set.",
        "prompt": "The story is ___ in Prague. — Действие истории происходит в Праге; дополните be set in.",
        "answers": [
          "set"
        ]
      },
      {
        "id": "expression-culture-come-out",
        "text": "come out",
        "ru": "выходить в свет; выходить на экраны",
        "example": [
          "The sequel came out last autumn.",
          "Продолжение вышло прошлой осенью."
        ],
        "note": "Здесь come out означает стать доступным читателям или зрителям. Формы come–came–come. С законченным временем last autumn употребляем Past Simple.",
        "prompt": "The sequel ___ out last autumn. — Продолжение вышло прошлой осенью; впишите прошедшую форму come.",
        "answers": [
          "came"
        ]
      },
      {
        "id": "expression-culture-give-away",
        "text": "give away",
        "ru": "раскрывать секрет или сюжетную деталь",
        "example": [
          "Please do not give away the ending.",
          "Пожалуйста, не раскрывай концовку."
        ],
        "note": "Give away the ending / give the ending away, но give it away. В контексте сюжета это раскрыть информацию, а не отдать вещь бесплатно. Формы give–gave–given.",
        "prompt": "Please do not give the ending ___. — Пожалуйста, не раскрывай концовку.",
        "answers": [
          "away"
        ]
      },
      {
        "id": "expression-culture-page-turner",
        "text": "a page-turner",
        "ru": "увлекательная книга, от которой трудно оторваться",
        "example": [
          "This paperback is a real page-turner.",
          "Эта книга в мягкой обложке так увлекает, что от неё трудно оторваться."
        ],
        "note": "Разговорное исчисляемое существительное с дефисом: a page-turner. Нейтрально: a very engaging book. Здесь речь о книге, не о человеке, переворачивающем ноты.",
        "prompt": "This novel is a real ___. — Вставьте page-turner целиком: книга, от которой трудно оторваться.",
        "answers": [
          "page-turner",
          "page turner"
        ]
      },
      {
        "id": "expression-culture-judge-cover",
        "text": "don't judge a book by its cover",
        "ru": "не суди о книге по обложке; не суди по внешности",
        "example": [
          "The cover looks dull, but do not judge a book by its cover.",
          "Обложка выглядит скучно, но не суди о книге по обложке."
        ],
        "note": "Пословица применяется и к книгам, и к людям или вещам. Нейтрально: appearance does not tell you everything. Она не запрещает оценивать оформление; она предостерегает от вывода о целом только по внешнему виду.",
        "prompt": "Do not judge a book by its ___. — Не суди о книге по обложке.",
        "answers": [
          "cover"
        ]
      }
    ],
    "rolePlay": {
      "title": "Диалог: посоветовать книгу без спойлеров",
      "task": "Прочитайте разговор по ролям. В своей версии замените жанр и место действия. Уточните книгу через that или which, различите sequel и adaptation и попросите не раскрывать концовку. Это самостоятельная речевая тренировка; произношение автоматически не оценивается.",
      "dialogue": [
        [
          "Nina: Is this the novel that you recommended? I found a paperback copy.",
          "Нина: Это тот роман, который ты советовал? Я нашла экземпляр в мягкой обложке."
        ],
        [
          "Sam: Yes. It is a page-turner, and the story is set in Prague.",
          "Сэм: Да. От него трудно оторваться, и действие происходит в Праге."
        ],
        [
          "Nina: Is the new film a sequel?",
          "Нина: Новый фильм — это продолжение?"
        ],
        [
          "Sam: No, it is an adaptation based on the same novel. It came out last month.",
          "Сэм: Нет, это экранизация того же романа. Она вышла в прошлом месяце."
        ],
        [
          "Nina: Please do not give away the ending. I have only read the first chapter.",
          "Нина: Пожалуйста, не раскрывай концовку. Я прочитала только первую главу."
        ],
        [
          "Sam: No spoilers. Tell me what you think when you finish it.",
          "Сэм: Никаких спойлеров. Расскажи, что думаешь, когда дочитаешь."
        ]
      ]
    },
    "situations": [
      {
        "id": "culture-relative-object",
        "type": "choice",
        "prompt": "Выберите правильное уточнение: «Это тот роман, который я рекомендовал».",
        "options": [
          "This is the novel that I recommended it.",
          "This is the novel that I recommended.",
          "This is the novel who I recommended."
        ],
        "answer": "This is the novel that I recommended.",
        "explanation": "That заменяет дополнение novel внутри придаточного, поэтому второе it лишнее. Для вещи подходит that или which, а не who."
      },
      {
        "id": "culture-set-versus-filmed",
        "type": "choice",
        "prompt": "The story is set in Rome, but the film was made in Prague. Где происходят события сюжета?",
        "options": [
          "В Праге.",
          "Обязательно и в Риме, и в Праге.",
          "В Риме."
        ],
        "answer": "В Риме.",
        "explanation": "Is set in называет место действия истории. Место создания фильма может быть другим."
      },
      {
        "id": "culture-sequel-versus-adaptation",
        "type": "choice",
        "prompt": "Роман превратили в фильм, сохранив основную историю. Как точнее назвать этот фильм?",
        "options": [
          "An adaptation.",
          "A sequel.",
          "A biography in every case."
        ],
        "answer": "An adaptation.",
        "explanation": "Adaptation перерабатывает существующее произведение. Sequel продолжает предыдущую историю; экранизация не обязательно является продолжением."
      },
      {
        "id": "culture-give-pronoun",
        "type": "order",
        "prompt": "Соберите просьбу «Не раскрывай это» с give away.",
        "tokens": [
          "it",
          "away.",
          "not",
          "Do",
          "give"
        ],
        "answer": "Do not give it away.",
        "explanation": "С местоимением разделяемый give away требует give it away. После do not нужна начальная форма give."
      }
    ]
  },
  {
    "id": "culture-films",
    "chapter": "en-15",
    "title": "Кино: впечатления и рекомендации",
    "body": "Subtitle — отдельный субтитр; обычно говорим watch a film with subtitles. Dubbing — дубляж: исходную речь заменяют записанной речью на другом языке; субтитры показывают текст на экране. Cast — актёрский состав, director — режиссёр, не обязательно исполнитель главной роли. Soundtrack — звуковая дорожка фильма, включая звук и музыку; тем же словом называют изданную отдельно музыку из фильма. Screening здесь — показ фильма, не медицинское обследование. Review — рецензия или отзыв о произведении; critic — человек, который оценивает искусство, а не сама критика. Predictable — предсказуемый; это оценка того, легко ли угадать развитие событий. Believable — правдоподобный: вымышленный персонаж может быть believable, не будучи реальным человеком. Overrated означает, что, по мнению говорящего, произведение хвалят больше, чем оно заслуживает; это оценка, а не установленный факт. Masterpiece — шедевр, сильная похвала. Связывайте оценку с причиной: I found the plot predictable, but the characters were believable. После enjoy и recommend при обозначении действия употребляем -ing: I enjoyed watching it; I recommend watching it with subtitles. Кому рекомендуем: I recommend this film to you. Worth watching значит «стоит посмотреть», без to; также worth reading / worth seeing. После prefer возможна пара -ing: I prefer watching films to reading reviews. После would rather нужна начальная форма: I would rather watch it at home. Live up to expectations — оправдать ожидания; выражение не разделяется: live up to them. Steal the show — затмить остальных, стать самой яркой частью фильма или события; формы steal–stole–stolen. On the edge of your seat — с напряжённым интересом ждать, что будет дальше; это не обязательно буквальная поза. Sit through — досмотреть или досидеть до конца, часто несмотря на скуку или большую длительность; формы sit–sat–sat. Grow on someone — постепенно нравиться всё больше: it grew on me, не I grew on it; формы grow–grew–grown. Эти идиомы — необязательное разговорное расширение; для нейтрального отзыва достаточно say what you liked and why — скажите, что понравилось и почему.",
    "items": [
      {
        "id": "expression-culture-worth-watching",
        "text": "worth watching",
        "ru": "стоит посмотреть",
        "example": [
          "The film is worth watching for its soundtrack alone.",
          "Фильм стоит посмотреть хотя бы ради его звукового сопровождения."
        ],
        "note": "После worth для действия нужна форма -ing: worth watching / worth seeing, не worth to watch. Высказывание передаёт рекомендацию говорящего.",
        "prompt": "The film is worth ___. — Фильм стоит посмотреть; используйте форму от watch.",
        "answers": [
          "watching"
        ]
      },
      {
        "id": "expression-culture-live-expectations",
        "text": "live up to expectations",
        "ru": "оправдать ожидания",
        "example": [
          "The sequel did not live up to my expectations.",
          "Продолжение не оправдало моих ожиданий."
        ],
        "note": "Live up to + expectations / reputation. Выражение не разделяется: live up to them. После did not нужен live, не lived.",
        "prompt": "The sequel did not live ___ to my expectations. — Продолжение не оправдало моих ожиданий.",
        "answers": [
          "up"
        ]
      },
      {
        "id": "expression-culture-steal-show",
        "text": "steal the show",
        "ru": "затмить остальных; стать самым ярким участником",
        "example": [
          "The actor in the smallest role stole the show.",
          "Актёр с самой маленькой ролью затмил всех остальных."
        ],
        "note": "Образная похвала самой яркой части события или выступления. Здесь нет буквальной кражи. Формы steal–stole–stolen; нейтрально: was the highlight.",
        "prompt": "The actor ___ the show. — Актёр затмил остальных; впишите прошедшую форму steal.",
        "answers": [
          "stole"
        ]
      },
      {
        "id": "expression-culture-edge-seat",
        "text": "on the edge of your seat",
        "ru": "в напряжённом ожидании; с захватывающим интересом",
        "example": [
          "The final scene kept me on the edge of my seat.",
          "Финальная сцена держала меня в напряжённом ожидании."
        ],
        "note": "Идиома о сильной вовлечённости, не только о положении тела. Меняйте притяжательное местоимение: my / your / her seat. Нейтрально: very excited to see what would happen.",
        "prompt": "The final scene kept me on the edge of my ___. — Финальная сцена держала меня в напряжённом ожидании.",
        "answers": [
          "seat"
        ]
      },
      {
        "id": "expression-culture-sit-through",
        "text": "sit through",
        "ru": "досидеть до конца; досмотреть, часто через силу",
        "example": [
          "We sat through the whole screening, although it was very long.",
          "Мы досмотрели весь показ, хотя он был очень долгим."
        ],
        "note": "Часто подчёркивает скуку или усилие, но главное — остаться до конца. Sit through it, не sit it through. Формы sit–sat–sat.",
        "prompt": "We ___ through the whole screening. — Мы досмотрели весь показ; впишите прошедшую форму sit.",
        "answers": [
          "sat"
        ]
      },
      {
        "id": "expression-culture-grow-on",
        "text": "grow on someone",
        "ru": "постепенно начинать нравиться кому-либо",
        "example": [
          "The soundtrack was strange at first, but it grew on me.",
          "Сначала звуковое сопровождение казалось странным, но постепенно оно мне понравилось."
        ],
        "note": "Подлежащее — то, что начинает нравиться: it grows on me. Человек стоит после on. Grow–grew–grown; нейтрально: I began to like it more.",
        "prompt": "The soundtrack grew ___ me. — Постепенно звуковое сопровождение мне понравилось.",
        "answers": [
          "on"
        ]
      }
    ],
    "rolePlay": {
      "title": "Диалог: обсудить фильм и посоветовать просмотр",
      "task": "Прочитайте разговор по ролям, затем замените впечатление о сюжете и актёре. Обоснуйте оценку, используйте worth + -ing и recommend + -ing. Различайте субтитры и дубляж. Это самостоятельная речевая тренировка без автоматической оценки произношения.",
      "dialogue": [
        [
          "Sam: Is the film worth watching? I read a review that called it a masterpiece.",
          "Сэм: Фильм стоит посмотреть? Я прочитал рецензию, в которой его назвали шедевром."
        ],
        [
          "Nina: I enjoyed watching it, but the plot was predictable. One actor stole the show.",
          "Нина: Мне понравился просмотр, но сюжет был предсказуемым. Один актёр затмил всех остальных."
        ],
        [
          "Sam: Did it live up to your expectations?",
          "Сэм: Он оправдал твои ожидания?"
        ],
        [
          "Nina: Not completely. The soundtrack grew on me, though, and the characters were believable.",
          "Нина: Не полностью. Но звуковое сопровождение постепенно мне понравилось, и персонажи были правдоподобными."
        ],
        [
          "Sam: Would you recommend the dubbed version?",
          "Сэм: Ты бы посоветовала дублированную версию?"
        ],
        [
          "Nina: I recommend watching it with subtitles if you want to hear the original voices.",
          "Нина: Советую смотреть с субтитрами, если хочешь услышать оригинальные голоса."
        ]
      ]
    },
    "situations": [
      {
        "id": "culture-worth-ing",
        "type": "choice",
        "prompt": "Как грамматически правильно сказать «Фильм стоит посмотреть»?",
        "options": [
          "The film is worth to watch.",
          "The film is worth watching.",
          "The film is worth watch."
        ],
        "answer": "The film is worth watching.",
        "explanation": "После worth при обозначении действия употребляется -ing: worth watching. Инфинитив с to здесь не подходит."
      },
      {
        "id": "culture-recommend-ing",
        "type": "choice",
        "prompt": "Выберите правильную рекомендацию с recommend + действие.",
        "options": [
          "I recommend to watch it with subtitles.",
          "I recommend watch it with subtitles.",
          "I recommend watching it with subtitles."
        ],
        "answer": "I recommend watching it with subtitles.",
        "explanation": "При непосредственном дополнении-действии нужен recommend + -ing. Также возможно I recommend that you watch it ... ."
      },
      {
        "id": "culture-grow-subject",
        "type": "choice",
        "prompt": "Сначала музыка не понравилась, но потом мнение изменилось к лучшему. Как выразить это через grow on?",
        "options": [
          "The soundtrack grew on me.",
          "I grew on the soundtrack.",
          "The soundtrack grew me on."
        ],
        "answer": "The soundtrack grew on me.",
        "explanation": "Подлежащее — музыка, которая стала нравиться. Тот, кому она понравилась, стоит после on: on me."
      },
      {
        "id": "culture-prefer-ing",
        "type": "order",
        "prompt": "Соберите «Я предпочитаю смотреть фильмы, а не читать рецензии».",
        "tokens": [
          "films",
          "reading",
          "I",
          "to",
          "prefer",
          "reviews.",
          "watching"
        ],
        "answer": "I prefer watching films to reading reviews.",
        "explanation": "Prefer + -ing + to + -ing сопоставляет два действия. Здесь to — предлог, поэтому после него reading, а не read."
      }
    ]
  }
];
