import type { ExpressionTopic } from './expressions';

// Original teaching material; editorial references: docs/reading-content-20261211.md.
export const readingTopics: ExpressionTopic[] = [
  {
    "id": "reading-library",
    "chapter": "en-23",
    "title": "Библиотека: выдача книг и способы чтения",
    "body": "Librarian — библиотекарь; library — библиотека, не книжный магазин (bookshop/bookstore). Borrower — тот, кто берёт вещь на время; в библиотеке это читатель, взявший книгу. Borrow a book from the library — взять книгу в библиотеке; lend a book to someone — дать книгу кому-либо на время. Направление передачи разное: I borrow, the library lends. Renewal здесь — продление срока пользования: request a renewal / renew a library book. Это не покупка новой книги и не гарантия продления: условия зависят от библиотеки. Уже знакомое overdue означает «просроченный»; a book is due back on Friday — книгу нужно вернуть в пятницу. On loan — выданный или взятый во временное пользование, не обязательно просроченный.\n\nBookmark здесь — физическая закладка в книге, bookshelf — книжная полка; множественное число bookshelves. Manuscript — рукопись или авторский текст до публикации: современный manuscript может быть электронным, не только написанным от руки. Glossary объясняет термины; index указывает, на каких страницах искать темы или имена. Не путайте index с table of contents — оглавлением, которое перечисляет разделы в порядке книги. Preface — предисловие о замысле или подготовке книги. Appendix — приложение с дополнительными материалами в конце книги или документа; здесь не анатомический термин. Excerpt — отрывок из более длинного произведения, а anthology — сборник произведений, например an anthology of poems. В антологии могут быть полные стихотворения: anthology не обязательно состоит только из отрывков. Уже знакомые catalogue и edition используются в своём прежнем значении; новые карточки для них не создаются.\n\nLeaf through a book — быстро перелистывать, прочитывая немного; leaf–leafed–leafed. Dip into a book — читать отдельные части время от времени, без обязательного движения от начала до конца. Это не финансовое dip into your savings: значение определяется дополнением. Оба глагола в этих значениях не разделяются: leaf through it / dip into it. Look up a word — найти слово в справочнике: look up the word / look the word up, но только look it up с местоимением. Look it up in the glossary — найти его в словаре терминов; look it up in the index — найти, где оно упоминается. Не путайте look up со знакомым look into a problem — исследовать проблему.\n\nRead from cover to cover — прочитать всё от начала до конца; это не значит «быстро пролистать» или «запомнить каждое слово». Read пишется одинаково в настоящем и прошедшем времени, но произносится /riːd/ в настоящем и /red/ в прошедшем. Lose yourself in a book — так увлечься чтением, что перестать замечать окружающее. Возвратное местоимение зависит от подлежащего: I lost myself, she lost herself. Нейтрально: become completely absorbed in a book. Не путайте с lose a book — потерять саму книгу; формы lose–lost–lost. Образное выражение и специальные названия частей книги — дополнительная практика, а не обязательный список слов B1.",
    "items": [
      {
        "id": "expression-reading-leaf-through",
        "text": "leaf through",
        "ru": "бегло перелистывать",
        "example": [
          "I leafed through the anthology before borrowing it.",
          "Я бегло просмотрел антологию, прежде чем взять её в библиотеке."
        ],
        "note": "Leaf through — быстро перелистывать, читая лишь немного. Не означает прочитать всё. Формы leaf–leafed–leafed; с местоимением leaf through it, не leaf it through.",
        "prompt": "I leafed ___ the anthology. — Я бегло просмотрел антологию; дополните leaf through.",
        "answers": [
          "through"
        ]
      },
      {
        "id": "expression-reading-dip-into",
        "text": "dip into a book",
        "ru": "читать отдельные части книги",
        "example": [
          "This anthology is a book you can dip into whenever you have a few minutes.",
          "Эту антологию можно читать отдельными частями, когда есть несколько свободных минут."
        ],
        "note": "Dip into a book — читать небольшие части, не обязательно подряд. Не разделяется: dip into it. В dip into your savings тот же глагол означает потратить часть сбережений, а не читать.",
        "prompt": "You can dip ___ this anthology. — Эту антологию можно читать отдельными частями; дополните dip into.",
        "answers": [
          "into"
        ]
      },
      {
        "id": "expression-reading-look-up",
        "text": "look up",
        "ru": "искать сведения в справочнике",
        "example": [
          "The term was unfamiliar, so I looked it up in the glossary.",
          "Термин был незнакомым, поэтому я нашёл его в словаре терминов."
        ],
        "note": "Look up здесь — искать конкретные сведения. С существительным look up the term / look the term up; с местоимением только look it up. Look into — исследовать проблему, другое значение.",
        "prompt": "The term was unfamiliar, so I looked ___ up. — Термин был незнакомым, поэтому я нашёл его в справочнике; замените the term местоимением.",
        "answers": [
          "it"
        ]
      },
      {
        "id": "expression-reading-on-loan",
        "text": "on loan",
        "ru": "во временном пользовании; выданный на время",
        "example": [
          "This copy is on loan to another reader until Friday.",
          "Этот экземпляр выдан другому читателю до пятницы."
        ],
        "note": "On loan — вещь дана или взята на время; to указывает получателя, from — источник. Статус on loan не означает, что срок возврата уже пропущен. Здесь loan не денежный кредит.",
        "prompt": "This copy is on ___. — Этот экземпляр выдан на время; дополните on loan.",
        "answers": [
          "loan"
        ]
      },
      {
        "id": "expression-reading-cover-to-cover",
        "text": "read from cover to cover",
        "ru": "прочитать целиком от начала до конца",
        "example": [
          "I read the book from cover to cover last weekend.",
          "В прошлые выходные я прочитал книгу от начала до конца."
        ],
        "note": "From cover to cover означает полностью, от начала до конца; не просто просмотреть. Написание read в Past Simple не меняется, но произношение — /red/. Фраза не обещает запоминания всех деталей.",
        "prompt": "I read the book from ___ to cover. — Я прочитал книгу от начала до конца; дополните from cover to cover.",
        "answers": [
          "cover"
        ]
      },
      {
        "id": "expression-reading-lose-yourself",
        "text": "lose yourself in a book",
        "ru": "полностью погрузиться в чтение",
        "example": [
          "She lost herself in a book and did not notice the rain.",
          "Она погрузилась в чтение и не заметила дождя."
        ],
        "note": "Образное выражение о полной увлечённости, не о потере книги. Нейтрально: become completely absorbed in a book. Местоимение согласуется с человеком: I lost myself, she lost herself.",
        "prompt": "She lost ___ in a book. — Она полностью погрузилась в чтение; впишите возвратное местоимение для she.",
        "answers": [
          "herself"
        ]
      }
    ],
    "rolePlay": {
      "title": "Диалог: выбрать антологию и уточнить срок возврата",
      "task": "Прочитайте разговор по ролям. В своей версии замените название или тип книги и день возврата. Уточните, можно ли продлить срок пользования, и объясните разницу между borrow и lend. Назовите, где искать объяснение термина, а где — страницу с упоминанием темы. Это самостоятельная речевая практика без автоматической оценки произношения.",
      "dialogue": [
        [
          "Nina: Could I borrow this anthology until Friday?",
          "Нина: Можно взять эту антологию до пятницы?"
        ],
        [
          "Librarian: Yes. This copy is available; the other one is on loan.",
          "Библиотекарь: Да. Этот экземпляр свободен, другой выдан читателю."
        ],
        [
          "Nina: Thank you. Can I request a renewal if I need more time?",
          "Нина: Спасибо. Можно попросить продлить срок, если мне понадобится больше времени?"
        ],
        [
          "Librarian: Yes, unless another reader has reserved it. Please ask before Friday.",
          "Библиотекарь: Да, если другой читатель её не забронировал. Пожалуйста, обратитесь до пятницы."
        ],
        [
          "Nina: I leafed through it and found an unfamiliar term. Is there a glossary?",
          "Нина: Я бегло просмотрела книгу и встретила незнакомый термин. В ней есть словарь терминов?"
        ],
        [
          "Librarian: Yes, at the back. You can look it up there.",
          "Библиотекарь: Да, в конце. Можете найти его там."
        ]
      ]
    },
    "situations": [
      {
        "id": "reading-borrow-direction",
        "type": "choice",
        "prompt": "Вы берёте книгу в библиотеке на две недели. Какая реплика правильно описывает вашу роль?",
        "options": [
          "I lend a book from the library.",
          "I borrow a book from the library.",
          "I borrow a book to the library."
        ],
        "answer": "I borrow a book from the library.",
        "explanation": "Borrow something from someone — взять что-то у кого-то на время. Lend something to someone — дать на время: The library lends a book to me."
      },
      {
        "id": "reading-reference-tool",
        "type": "choice",
        "prompt": "Вы хотите узнать, на какой странице книги упоминается конкретная тема. Какой раздел предназначен для такого поиска?",
        "options": [
          "Preface — предисловие.",
          "Glossary — пояснения терминов.",
          "Index — алфавитный указатель."
        ],
        "answer": "Index — алфавитный указатель.",
        "explanation": "Index связывает темы и имена с номерами страниц. Glossary объясняет значения терминов; preface знакомит с замыслом или подготовкой книги."
      },
      {
        "id": "reading-loan-status",
        "type": "choice",
        "prompt": "В каталоге написано “On loan; due back next Friday”. Что это означает?",
        "options": [
          "Книга выдана на время, вернуть её нужно в следующую пятницу.",
          "Книга уже просрочена и обязательно потеряна.",
          "Книгу продали навсегда."
        ],
        "answer": "Книга выдана на время, вернуть её нужно в следующую пятницу.",
        "explanation": "On loan обозначает временную выдачу. Due back указывает срок возврата. Статус сам по себе не означает overdue, потерю или продажу."
      },
      {
        "id": "reading-lookup-order",
        "type": "order",
        "prompt": "Соберите «Пожалуйста, найди это в словаре терминов». Используйте местоимение it внутри look up.",
        "tokens": [
          "glossary.",
          "up",
          "Please",
          "the",
          "it",
          "in",
          "look"
        ],
        "answer": "Please look it up in the glossary.",
        "explanation": "Look up разделяется: местоимение it стоит между look и up. In the glossary указывает, в каком справочном разделе искать."
      }
    ]
  }
];
