import type { ExpressionTopic } from './expressions';

// Original teaching material; editorial references: docs/community-content-20261212.md.
export const communityTopics: ExpressionTopic[] = [
  {
    "id": "community-support",
    "chapter": "en-24",
    "title": "Благотворительность: сбор средств и взаимопомощь",
    "body": "Charity в этой теме — благотворительная организация: a local charity, two charities. Без артикля charity также означает благотворительность как деятельность: give money to charity. Это не название любой компании. Donation — пожертвование деньгами или вещами: make a donation to a charity. Donor здесь — жертвователь: a regular donor. В медицинском контексте donor может обозначать донора крови или органа, но это отдельное значение. Уже знакомое donate — глагол: donate books to a charity; в новой теме его не нужно учить как ещё одну карточку.\n\nFundraiser — мероприятие, на котором собирают средства: We are holding a fundraiser on Saturday. Это может быть, например, продажа подержанных книг. То же слово может обозначать человека, который занимается сбором средств; подсказку даёт контекст. Sponsor — человек или организация, финансово поддерживающие мероприятие или участника. Спонсорство иногда связано с рекламой, но это не обязательная часть каждого употребления. Pledge — серьёзное обещание, здесь обещание пожертвовать: a pledge of fifty pounds. Обещание ещё не означает, что деньги получены. Сравните: We have received a pledge — нам пообещали взнос; We have received a donation — мы получили пожертвование.\n\nProceeds — выручка от продажи или мероприятия: The proceeds from the book sale will go to a local charity. В этом значении слово имеет форму множественного числа: The proceeds are for the charity, не is. Оно не означает автоматически чистую прибыль: gross proceeds — вся выручка до вычетов, net proceeds — сумма после соответствующих вычетов. Если нужно объяснить, вычитаются ли расходы, уточните это отдельно. Generosity — щедрость, обычно неисчисляемое слово: Thank you for your generosity. Community здесь — местное сообщество, люди, живущие в одном районе: our local community. Это не обязательно формальная организация. Appeal — обращение к людям с просьбой о помощи: an appeal for donations. В другом контексте appeal может означать обжалование решения или привлекательность; в объявлении о сборе средств значение уточняется словами for donations.\n\nContribute — вносить вклад: contribute money to a project, contribute your time. Вклад бывает не только денежным. Voluntary — добровольный: a voluntary donation не обязательна. Voluntary work часто означает неоплачиваемую работу по собственной инициативе. Существительное volunteer — волонтёр — уже знакомо. Не путайте добровольность с отсутствием правил у мероприятия: предложение помочь и конкретные обязанности обсуждают отдельно.\n\nLend a hand — помочь делом: Could you lend us a hand with the tables? Это не просьба отдать руку. Время глагола меняется: lend — lent — lent. Нейтрально: help us. Pitch in — подключиться к общему делу: Everyone pitched in with the preparations. После with можно назвать работу; pitch in with the packing — помочь с упаковкой. Сочетание не означает бросить что-либо внутрь. Raise money — собрать средства: raise money for a charity. Здесь raise требует дополнения money; rise money неверно. For a good cause — ради благого дела: We are selling books for a good cause. Cause здесь — общественно полезное дело, а не причина поломки. Выражение передаёт оценку говорящего; само по себе оно не объясняет, кому и как пойдут средства.\n\nPull together — сообща работать ради результата: We need to pull together to finish on time. Нейтрально: work together. Не путайте с pull yourself together — взять себя в руки, справиться с эмоциями. Go the extra mile — приложить больше усилий, чем ожидается: She went the extra mile and delivered the books herself. Здесь нет буквальной дополнительной мили; нейтрально: make an extra effort. Это похвала усилию, а не указание, что все обязаны работать сверх договорённости. Уже знакомые make a difference и do your bit можно использовать для повторения без новых карточек: даже небольшой вклад может помочь общему делу.\n\nСоставьте короткое объявление по трём пунктам: цель, действие, адресат помощи. Затем предложите конкретную помощь через Could I help with…? или попросите её через Could you lend us a hand with…? Отдельно назовите то, что обещано, и то, что уже получено. Специальная лексика и идиомы — необязательное тематическое расширение A2/B1, а не обязательный список уровня.",
    "items": [
      {
        "id": "expression-community-lend-hand",
        "text": "lend a hand",
        "ru": "помочь делом",
        "example": [
          "Could you lend us a hand with the tables?",
          "Можете помочь нам со столами?"
        ],
        "note": "Разговорная просьба о практической помощи: lend someone a hand with something. Прошедшая форма — lent. Нейтрально: help.",
        "prompt": "Could you lend us a ___ with the tables? — Дополните идиому о помощи словом «рука».",
        "answers": [
          "hand"
        ]
      },
      {
        "id": "expression-community-pitch-in",
        "text": "pitch in",
        "ru": "подключиться к общему делу; помочь",
        "example": [
          "Everyone pitched in with the preparations.",
          "Все подключились к подготовке."
        ],
        "note": "Неформальное выражение. Дело можно назвать через with: pitch in with the preparations. Это не буквальное бросание предмета.",
        "prompt": "Everyone pitched ___ with the preparations. — Все подключились к подготовке; впишите частицу.",
        "answers": [
          "in"
        ]
      },
      {
        "id": "expression-community-raise-money",
        "text": "raise money",
        "ru": "собирать средства",
        "example": [
          "We are raising money for a local charity.",
          "Мы собираем средства для местной благотворительной организации."
        ],
        "note": "Raise money for someone/something. Raise требует объекта money; rise money неверно. Собирать средства можно разными способами.",
        "prompt": "We are raising money ___ a local charity. — Впишите предлог перед получателем помощи.",
        "answers": [
          "for"
        ]
      },
      {
        "id": "expression-community-good-cause",
        "text": "for a good cause",
        "ru": "ради благого дела",
        "example": [
          "The neighbours are selling books for a good cause.",
          "Соседи продают книги ради благого дела."
        ],
        "note": "Cause здесь — общественно полезное дело. В объявлении всё равно нужно уточнить цель и адресата помощи.",
        "prompt": "We are selling books for a good ___. — Дополните сочетание «ради благого дела».",
        "answers": [
          "cause"
        ]
      },
      {
        "id": "expression-community-pull-together",
        "text": "pull together",
        "ru": "действовать сообща; объединить усилия",
        "example": [
          "We need to pull together to finish on time.",
          "Нам нужно действовать сообща, чтобы закончить вовремя."
        ],
        "note": "Здесь — work together. Pull yourself together означает другое: взять себя в руки, справиться с эмоциями.",
        "prompt": "We need to pull ___. — Нужно действовать сообща; дополните pull together.",
        "answers": [
          "together"
        ]
      },
      {
        "id": "expression-community-extra-mile",
        "text": "go the extra mile",
        "ru": "приложить больше усилий, чем ожидается",
        "example": [
          "Maya went the extra mile and delivered the books herself.",
          "Майя сделала больше, чем от неё ожидали: сама доставила книги."
        ],
        "note": "Идиома о дополнительном усилии, а не расстоянии. Go — went — gone. Нейтрально: make an extra effort.",
        "prompt": "Maya went the ___ mile and delivered the books herself. — Впишите «дополнительный» в идиому.",
        "answers": [
          "extra"
        ]
      }
    ],
    "rolePlay": {
      "title": "Диалог: готовим благотворительную продажу книг",
      "task": "Прочитайте разговор по ролям. В своей версии замените книги другой вещью, назовите цель сбора средств и предложите конкретную помощь. Используйте raise money, lend a hand и pitch in. После диалога объясните разницу между pledge и donation. Это самостоятельная речевая практика без автоматической оценки произношения.",
      "dialogue": [
        [
          "Nina: Shall we hold a book sale to raise money for the local charity?",
          "Нина: Устроим продажу книг, чтобы собрать средства для местной благотворительной организации?"
        ],
        [
          "Leo: Good idea. Could you lend me a hand with the tables?",
          "Лео: Хорошая идея. Можешь помочь мне со столами?"
        ],
        [
          "Nina: Of course. Two neighbours have offered to pitch in with the preparations too.",
          "Нина: Конечно. Двое соседей тоже предложили помочь с подготовкой."
        ],
        [
          "Leo: Great. We have a pledge of fifty pounds from a sponsor, but we have not received the money yet.",
          "Лео: Отлично. Спонсор обещал пожертвовать пятьдесят фунтов, но денег мы ещё не получили."
        ],
        [
          "Nina: Let us record the pledge separately from the donations we have already received.",
          "Нина: Давай запишем обещанный взнос отдельно от пожертвований, которые мы уже получили."
        ],
        [
          "Leo: Agreed. I will write a notice explaining who the proceeds are for.",
          "Лео: Согласен. Я напишу объявление с объяснением, для кого предназначена выручка."
        ]
      ]
    },
    "situations": [
      {
        "id": "community-pledge-context",
        "type": "choice",
        "prompt": "Спонсор обещал пожертвовать 50 фунтов, но пока не перевёл деньги. Как точно описать то, что уже есть?",
        "options": [
          "We have received the donation.",
          "We have received a pledge of fifty pounds.",
          "We have spent the proceeds."
        ],
        "answer": "We have received a pledge of fifty pounds.",
        "explanation": "Pledge — обещание. Оно ещё не подтверждает получение денег. We have received the donation означало бы, что само пожертвование уже получено; spent — что средства потрачены."
      },
      {
        "id": "community-proceeds-context",
        "type": "choice",
        "prompt": "Выручка от продажи книг предназначена благотворительной организации. Какая фраза верна без уточнения расходов?",
        "options": [
          "The proceeds is for the charity.",
          "The proceeds are always the profit after costs.",
          "The proceeds are for the charity."
        ],
        "answer": "The proceeds are for the charity.",
        "explanation": "Proceeds — выручка, грамматически множественное число: are. Само слово не гарантирует, что расходы уже вычтены. При необходимости уточняют gross proceeds или net proceeds."
      },
      {
        "id": "community-fundraiser-context",
        "type": "choice",
        "prompt": "В приглашении написано: “Our fundraiser starts at noon in the community hall.” Что здесь означает fundraiser?",
        "options": [
          "Мероприятие по сбору средств.",
          "Уже полученное пожертвование.",
          "Обещание помочь позднее."
        ],
        "answer": "Мероприятие по сбору средств.",
        "explanation": "В приглашении fundraiser — событие, которое начинается в указанном месте и в указанное время. То же слово может обозначать человека, собирающего средства, но этот контекст описывает мероприятие."
      },
      {
        "id": "community-hand-order",
        "type": "order",
        "prompt": "Соберите вежливую просьбу «Не могли бы вы нам помочь?», начав с Could.",
        "tokens": [
          "hand?",
          "us",
          "Could",
          "a",
          "you",
          "lend"
        ],
        "answer": "Could you lend us a hand?",
        "explanation": "В вопросе Could стоит перед you, затем начальная форма lend. Получатель помощи us идёт перед a hand: lend us a hand. Это идиома, а не буквальное одалживание руки."
      }
    ]
  }
];
