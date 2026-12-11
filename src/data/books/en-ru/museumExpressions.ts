import type { ExpressionTopic } from './expressions';

// Original teaching material; editorial references: docs/museum-content-20261211.md.
export const museumTopics: ExpressionTopic[] = [
  {
    "id": "museum-discovery",
    "chapter": "en-18",
    "title": "Музей: описать экспонат и его историю",
    "body": "Curator — куратор музейной коллекции: специалист, отвечающий за подбор, изучение или представление предметов, а не обязательно экскурсовод (guide). Exhibit здесь — отдельный экспонат; an exhibition — выставка. В американском английском an exhibit также может обозначать целую выставку. Artefact — предмет, созданный человеком, особенно имеющий исторический интерес; американское написание artifact. Природный камень сам по себе не artefact. Replica — точная копия предмета, не оригинал; точность копирования не означает тот же возраст или материал. Admission здесь — плата за вход: Admission is free / the admission fee. Не путайте с другим значением «признание». Cloakroom здесь — гардероб для пальто и вещей; американский вариант coat check. В британском английском cloakroom может также означать уборную: смотрите на контекст и указатели.\n\nSculpture — скульптура или искусство её создания: a sculpture — отдельное произведение. Plinth — постамент, основание статуи. Canvas здесь — холст: oil on canvas означает «масло, холст»; a canvas может обозначать отдельный холст или картину. Pottery — керамические изделия или гончарное дело; в значении изделий это неисчисляемое слово: some pottery / a piece of pottery, не a pottery. A pottery может обозначать гончарную мастерскую — другое значение. Engraving здесь — гравюра, оттиск с поверхности, на которой вырезан рисунок; не обязательно рисунок карандашом. Restoration — реставрация, возвращение предмету прежнего состояния; не создание новой копии. Уже знакомые exhibition, gallery, portrait и masterpiece используются без новых карточек-дублей.\n\nOn display — выставленный для обозрения: The sculpture is on display. Не обещает продажу, разрешение трогать или статус оригинала. Date back to указывает время происхождения: This engraving dates back to 1750. О существующем предмете обычно говорят в Present Simple, даже если дата в прошлом; не is dated back to. Пассив строится иначе: The engraving was made in 1750; the sculpture was restored last year. В was restored действие совершили над предметом. Не путайте by с указанием материала: restored by a specialist — отреставрирована специалистом; made of stone — сделана из камня.\n\nShow someone around — показать человеку место: show us around the gallery; британский вариант show someone round. Формы show–showed–shown. Catch someone's eye в описании экспоната — привлечь внимание: The sculpture caught my eye. Формы catch–caught–caught; нейтрально attract someone's attention. Take a closer look at something — рассмотреть внимательнее: изучить детали, а не обязательно приблизиться вплотную или прикоснуться. Bring history to life — сделать прошлое ярким и наглядным с помощью рассказа или демонстрации; bring–brought–brought. Нейтрально: make history vivid and engaging. Специальные музейные слова и образные выражения — дополнительное расширение темы, а не обязательный словарь уровня B1.",
    "items": [
      {
        "id": "expression-museum-on-display",
        "text": "on display",
        "ru": "выставленный для обозрения",
        "example": [
          "The replica is on display near the entrance.",
          "Копия выставлена у входа."
        ],
        "note": "On display — предмет доступен для обозрения. Это не означает, что он продаётся или что его можно трогать. Display здесь без артикля.",
        "prompt": "The replica is on ___. — Копия выставлена для обозрения; дополните on display.",
        "answers": [
          "display"
        ]
      },
      {
        "id": "expression-museum-date-back",
        "text": "date back to",
        "ru": "датироваться; относиться к определённому времени",
        "example": [
          "This engraving dates back to the eighteenth century.",
          "Эта гравюра относится к восемнадцатому веку."
        ],
        "note": "Date back to + время происхождения: dates back to 1750. Для существующего предмета обычно Present Simple. Не пассив: не is dated back to. The engraving was made in 1750 — другая, пассивная конструкция.",
        "prompt": "The engraving dates back ___ 1750. — Гравюра относится к 1750 году; впишите предлог.",
        "answers": [
          "to"
        ]
      },
      {
        "id": "expression-museum-show-around",
        "text": "show someone around",
        "ru": "показать кому-либо место; провести экскурсию",
        "example": [
          "The curator showed us around the gallery.",
          "Куратор показал нам галерею."
        ],
        "note": "Show someone around a place — провести человека по месту и показать его. Дополнение-человек стоит после show: show us around. В британском английском также show someone round. Формы show–showed–shown.",
        "prompt": "The curator showed ___ around. — Куратор провёл для нас экскурсию; впишите объектное местоимение для we.",
        "answers": [
          "us"
        ]
      },
      {
        "id": "expression-museum-catch-eye",
        "text": "catch someone's eye",
        "ru": "привлечь чьё-либо внимание",
        "example": [
          "A small sculpture caught my eye.",
          "Маленькая скульптура привлекла моё внимание."
        ],
        "note": "В этом контексте catch someone’s eye — выделиться и привлечь внимание. Нейтрально: attract someone’s attention. В другом контексте можно поймать чей-то взгляд, чтобы обратиться. Формы catch–caught–caught.",
        "prompt": "A small sculpture ___ my eye. — Скульптура привлекла моё внимание; используйте Past Simple от catch.",
        "answers": [
          "caught"
        ]
      },
      {
        "id": "expression-museum-closer-look",
        "text": "take a closer look",
        "ru": "рассмотреть внимательнее",
        "example": [
          "Let us take a closer look at the engraving.",
          "Давайте внимательнее рассмотрим гравюру."
        ],
        "note": "Take a closer look at something — рассмотреть что-либо внимательнее. At вводит предмет. Это предложение изучить детали, а не разрешение трогать экспонат.",
        "prompt": "Let us take a closer look ___ the engraving. — Давайте внимательнее рассмотрим гравюру; впишите предлог.",
        "answers": [
          "at"
        ]
      },
      {
        "id": "expression-museum-history-life",
        "text": "bring history to life",
        "ru": "сделать историю живой и наглядной",
        "example": [
          "The guide brought history to life through stories about everyday objects.",
          "Рассказы экскурсовода о повседневных предметах сделали историю живой и наглядной."
        ],
        "note": "Образное bring something to life делает рассказ или прошлое более ярким и ощутимым; это не буквальное оживление людей. Нейтрально: make history vivid and engaging. Формы bring–brought–brought.",
        "prompt": "The guide brought history to ___. — Экскурсовод сделал историю живой и наглядной; дополните bring history to life.",
        "answers": [
          "life"
        ]
      }
    ],
    "rolePlay": {
      "title": "Диалог: оригинал, копия и история экспоната",
      "task": "Прочитайте разговор по ролям. В своей версии замените экспонат и век, уточните, оригинал это или копия. Скажите, что привлекло ваше внимание, и опишите одно действие с предметом в пассиве: was made / was restored. Это самостоятельная речевая практика без автоматической оценки произношения.",
      "dialogue": [
        [
          "Mira: This sculpture caught my eye. Is it an original?",
          "Мира: Эта скульптура привлекла моё внимание. Это оригинал?"
        ],
        [
          "Guide: No, this is a replica. The original is being restored.",
          "Экскурсовод: Нет, это копия. Оригинал сейчас реставрируют."
        ],
        [
          "Mira: When was the original made?",
          "Мира: Когда был создан оригинал?"
        ],
        [
          "Guide: It dates back to the eighteenth century. This replica was made last year.",
          "Экскурсовод: Он относится к восемнадцатому веку. Эту копию сделали в прошлом году."
        ],
        [
          "Mira: Could you show us around the pottery exhibition next?",
          "Мира: Не могли бы вы потом показать нам выставку керамики?"
        ],
        [
          "Guide: Of course. The objects on display tell us about daily life in the past.",
          "Экскурсовод: Конечно. Выставленные предметы рассказывают нам о повседневной жизни в прошлом."
        ]
      ]
    },
    "situations": [
      {
        "id": "museum-original-replica",
        "type": "choice",
        "prompt": "В диалоге оригинал реставрируют, а перед посетителем стоит replica. Какой вывод верен?",
        "options": [
          "Перед посетителем копия, а не оригинал.",
          "Перед посетителем обязательно оригинал XVIII века.",
          "Replica означает, что предмет продаётся."
        ],
        "answer": "Перед посетителем копия, а не оригинал.",
        "explanation": "Replica — копия. Возраст оригинала не становится возрастом копии: в диалоге копию сделали в прошлом году."
      },
      {
        "id": "museum-dating",
        "type": "choice",
        "prompt": "Вы читаете подпись к сохранившейся гравюре: она относится к 1750 году. Выберите правильное предложение с date back to.",
        "options": [
          "This engraving is dated back to 1750.",
          "This engraving dates back to 1750.",
          "This engraving dates back at 1750."
        ],
        "answer": "This engraving dates back to 1750.",
        "explanation": "Date back to + время происхождения. Здесь Present Simple и предлог to, без пассивного is. Альтернатива с другим глаголом: It was made in 1750."
      },
      {
        "id": "museum-pottery-count",
        "type": "choice",
        "prompt": "Как назвать один керамический предмет, не имея в виду гончарную мастерскую?",
        "options": [
          "A pottery.",
          "A piece of pottery.",
          "A piece of potteries."
        ],
        "answer": "A piece of pottery.",
        "explanation": "Pottery в значении керамических изделий неисчисляемое. Для одного изделия: a piece of pottery. A pottery может обозначать мастерскую, но не один предмет."
      },
      {
        "id": "museum-passive-order",
        "type": "order",
        "prompt": "Соберите «Скульптуру отреставрировали в прошлом году». Используйте пассив.",
        "tokens": [
          "last",
          "restored",
          "The",
          "year.",
          "was",
          "sculpture"
        ],
        "answer": "The sculpture was restored last year.",
        "explanation": "Над скульптурой совершили действие: was + причастие restored. Last year задаёт завершённое прошлое время; исполнитель здесь не указан."
      }
    ]
  }
];
