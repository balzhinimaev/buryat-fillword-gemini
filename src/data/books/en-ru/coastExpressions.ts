import type { ExpressionTopic } from './expressions';

// Original teaching material; editorial references: docs/coast-content-20261212.md.
export const coastTopics: ExpressionTopic[] = [
  {
    "id": "coast-seaside",
    "chapter": "en-23",
    "title": "Море: приливы, находки и переносный смысл",
    "body": "Coast — морское побережье, более широкая прибрежная область: a town on the coast. Shore — берег вдоль моря, озера или широкой реки: on the shore of a lake. Для озера используйте shore, а не coast. Beach — пляж, участок берега с песком или галькой; не любой coast является пляжем. Cliff — крутой обрыв или отвесная скала, не обязательно у моря. Pebble — отдельный небольшой камень, часто сглаженный водой: a pebble / some pebbles. Знакомое sand означает песок и в обычном описании материала неисчисляемо: some sand, не a sand.\n\nTide — регулярный подъём и понижение уровня моря: прилив и отлив. High tide — полная вода, момент наивысшего уровня; low tide — малая вода, момент наинизшего уровня. В обычной речи их часто переводят как «прилив» и «отлив», но процесс прибывания воды — the tide is coming in, а убывания — the tide is going out. At high tide / at low tide употребляются без a. Current здесь — существительное «течение воды»: a strong current. Это не прилагательное «нынешний» и не просто волна; направление течения и высота воды — разные характеристики. Время приливов зависит от места и даты: языковой пример не заменяет местное расписание.\n\nHarbour — гавань, защищённая акватория, где могут стоять суда; американское написание harbor. Pier — сооружение, выступающее от берега в воду: пирс или пристань; оно может служить и для прогулок, не только для швартовки. Lighthouse — маяк. Lifeboat — спасательная лодка или катер, а также шлюпка на судне; это не life jacket («спасательный жилет»). Seaweed — морские водоросли, обычно неисчисляемое слово: some seaweed, a piece of seaweed. Seashell — морская раковина: a seashell / two seashells. Тематическая лексика расширяет B1 по интересам, а не задаёт обязательный словарь уровня.\n\nWash ashore — оказаться на берегу, будучи вынесенным водой: Seaweed washed ashore after the storm. Wash здесь не означает мытьё. Возможна переходная конструкция The waves washed seaweed ashore и пассив Seaweed was washed ashore. Ashore — наречие «на берег», поэтому после него не добавляют to: washed ashore, не washed to ashore. Глагол wash up в других контекстах связан с мытьём посуды или рук; значение выбирают по ситуации.\n\nIn the same boat — идиома «в одинаковом трудном положении»: We both missed the last bus, so we are in the same boat. Нейтрально: We have the same problem. Настоящая лодка не нужна; речь о затруднении, а не просто о любых общих интересах. Make waves — привлекать внимание своими действиями, вызывать волнение или нарушать привычный порядок. Her proposal made waves in the team означает, что предложение вызвало заметную реакцию, а не обязательно получило всеобщее одобрение. Make — made — made; нейтральная замена зависит от контекста: cause a stir / challenge the usual way of doing things.\n\nPlain sailing — лёгкое, беспроблемное течение дела; в американском английском часто smooth sailing. After the software update, everything was plain sailing — после обновления всё пошло без затруднений. Это переносный смысл, не прогноз волнения моря. It was not all plain sailing означает, что не всё шло гладко. Эти идиомы — необязательное разговорное дополнение; сначала освойте прямые описания побережья и нейтральные способы сообщать о трудностях.",
    "items": [
      {
        "id": "expression-coast-high-tide",
        "text": "high tide",
        "ru": "полная вода; наивысший уровень прилива",
        "example": [
          "At high tide, the water reaches the harbour wall.",
          "При полной воде вода достигает стены гавани."
        ],
        "note": "High tide — наивысший уровень воды, а не весь процесс её прибывания. В сочетании at high tide артикль не нужен.",
        "prompt": "At ___ tide, the sea reaches its highest level. — Впишите high или low: речь о наивысшем уровне воды.",
        "answers": [
          "high"
        ]
      },
      {
        "id": "expression-coast-low-tide",
        "text": "low tide",
        "ru": "малая вода; наинизший уровень отлива",
        "example": [
          "At low tide, we can see seaweed beside the pier.",
          "При отливе рядом с пирсом видны морские водоросли."
        ],
        "note": "Low tide — наинизший уровень воды. The tide is going out описывает процесс убывания; это не точный синоним момента low tide.",
        "prompt": "At ___ tide, the sea reaches its lowest level. — Впишите high или low: речь о наинизшем уровне воды.",
        "answers": [
          "low"
        ]
      },
      {
        "id": "expression-coast-wash-ashore",
        "text": "wash ashore",
        "ru": "быть вынесенным водой на берег",
        "example": [
          "Seaweed washed ashore after the storm.",
          "После шторма на берег вынесло морские водоросли."
        ],
        "note": "Wash ashore описывает перенос водой. Ashore уже означает «на берег»: предлог to перед ним не нужен. Прошедшая форма — washed.",
        "prompt": "Seaweed washed ___. — Водоросли вынесло на берег; используйте наречие из wash ashore.",
        "answers": [
          "ashore"
        ]
      },
      {
        "id": "expression-coast-same-boat",
        "text": "in the same boat",
        "ru": "в одинаковом трудном положении",
        "example": [
          "We both missed the last bus, so we are in the same boat.",
          "Мы оба опоздали на последний автобус, так что оказались в одинаковом трудном положении."
        ],
        "note": "Идиома о разделяемой трудности. Нейтрально: We have the same problem. Это не обязательно люди в настоящей лодке.",
        "prompt": "We both missed the last bus. We are in the same ___. — Дополните идиому об одинаковом трудном положении.",
        "answers": [
          "boat"
        ]
      },
      {
        "id": "expression-coast-make-waves",
        "text": "make waves",
        "ru": "вызывать заметную реакцию; нарушать привычный порядок",
        "example": [
          "Her proposal made waves in the team.",
          "Её предложение вызвало бурную реакцию в команде."
        ],
        "note": "Не обязательно похвала или успех: действия привлекают внимание и могут вызывать недовольство. Прошедшая форма make — made.",
        "prompt": "Yesterday her proposal ___ waves in the team. — Поставьте make в Past Simple.",
        "answers": [
          "made"
        ]
      },
      {
        "id": "expression-coast-plain-sailing",
        "text": "plain sailing",
        "ru": "лёгкое, беспроблемное течение дела",
        "example": [
          "After the software update, everything was plain sailing.",
          "После обновления программы всё пошло без затруднений."
        ],
        "note": "Переносный смысл — всё идёт гладко. Американский вариант smooth sailing. Not all plain sailing — не всё шло гладко.",
        "prompt": "After the update, everything was ___ sailing. — Всё шло гладко; дополните plain sailing или его американский вариант.",
        "answers": [
          "plain",
          "smooth"
        ]
      }
    ],
    "rolePlay": {
      "title": "Диалог: прогулка у гавани",
      "task": "Прочитайте разговор по ролям. В своей версии замените место встречи и предметы на берегу. Используйте at low tide и wash ashore, затем объясните переносный смысл in the same boat. Это самостоятельная речевая практика без автоматической оценки произношения.",
      "dialogue": [
        [
          "Nina: Shall we meet by the lighthouse after lunch?",
          "Нина: Встретимся у маяка после обеда?"
        ],
        [
          "Leo: Yes. At low tide, we can see seaweed beside the pier.",
          "Лео: Да. При отливе рядом с пирсом видны морские водоросли."
        ],
        [
          "Nina: Some seashells washed ashore after the storm.",
          "Нина: После шторма на берег вынесло несколько морских раковин."
        ],
        [
          "Leo: I saw them too. Do you know when the last bus leaves?",
          "Лео: Я тоже их видел. Ты знаешь, когда отправляется последний автобус?"
        ],
        [
          "Nina: No. I have not checked the timetable either. We are in the same boat.",
          "Нина: Нет. Я тоже ещё не посмотрела расписание. Мы в одинаковом затруднении."
        ],
        [
          "Leo: Then let us check it before we walk along the coast.",
          "Лео: Тогда давай посмотрим его, прежде чем пойдём гулять вдоль побережья."
        ]
      ]
    },
    "situations": [
      {
        "id": "coast-shore-context",
        "type": "choice",
        "prompt": "Вы описываете берег озера, не моря. Какое слово подходит в We sat on the ___ of the lake?",
        "options": [
          "shore",
          "coast",
          "current"
        ],
        "answer": "shore",
        "explanation": "Shore — берег моря, озера или широкой реки. Coast относится к морскому побережью. Current в этой теме означает течение воды."
      },
      {
        "id": "coast-boat-context",
        "type": "choice",
        "prompt": "В диалоге оба ещё не посмотрели расписание. Что Нина имеет в виду, говоря We are in the same boat?",
        "options": [
          "Они вместе плывут на спасательном катере.",
          "У обоих одно и то же затруднение.",
          "Они уже узнали время отправления."
        ],
        "answer": "У обоих одно и то же затруднение.",
        "explanation": "In the same boat здесь — переносное выражение: оба не знают расписание. Наличие настоящей лодки не следует из контекста."
      },
      {
        "id": "coast-sailing-context",
        "type": "choice",
        "prompt": "Коллега сообщает о запуске программы: It was not all plain sailing. Что он имеет в виду?",
        "options": [
          "Запуск прошёл совсем без трудностей.",
          "Не всё шло гладко: возникали трудности.",
          "Программу запускали только на парусной лодке."
        ],
        "answer": "Не всё шло гладко: возникали трудности.",
        "explanation": "Plain sailing — беспроблемный ход дела; not all отрицает полное отсутствие трудностей. Это не означает, что весь запуск провалился."
      },
      {
        "id": "coast-ashore-order",
        "type": "order",
        "prompt": "Соберите фразу «После шторма водоросли вынесло на берег», начав с Seaweed.",
        "tokens": [
          "storm.",
          "ashore",
          "Seaweed",
          "the",
          "washed",
          "after"
        ],
        "answer": "Seaweed washed ashore after the storm.",
        "explanation": "Seaweed — подлежащее, washed — Past Simple, ashore — направление «на берег». Перед ashore не нужен to; after the storm указывает время."
      }
    ]
  }
];
