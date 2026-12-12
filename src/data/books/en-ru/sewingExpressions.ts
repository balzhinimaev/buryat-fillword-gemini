import type { ExpressionTopic } from './expressions';

// Original teaching material; editorial references: docs/sewing-content-20261212.md.
export const sewingTopics: ExpressionTopic[] = [
  {
    "id": "sewing-alterations",
    "chapter": "en-23",
    "title": "Шитьё и ремонт одежды: от инструментов до пословиц",
    "body": "В этой теме продолжаем разговор об одежде: уже знакомые needle — швейная игла, thread — нитки, stitch — стежок и seam — соединительный шов помогают объяснять новую лексику. Thimble — напёрсток: он защищает палец, которым проталкивают иглу. Pin — булавка для временного скрепления ткани; это не needle, через ушко которой продевают нить. Button здесь — пуговица, а не кнопка на экране. A button is missing — не хватает пуговицы. Scissors — ножницы; в английском это форма множественного числа: These scissors are sharp. Чтобы посчитать инструмент, скажите a pair of scissors; тогда A pair of scissors is on the table.\n\nSpool — катушка, на которую намотаны нитки: a spool of thread. Bobbin — шпулька; в обычной швейной машине она содержит нижнюю нить. Слова могут пересекаться по значению, поэтому различайте конкретные детали по устройству машины, а не только по размеру. Ribbon — узкая лента для завязок или украшения: a blue ribbon. Embroidery — вышивка или процесс вышивания: She enjoys embroidery. В этом значении обычно без a; для одного образца можно сказать a piece of embroidery.\n\nSew — шить, соединять ткань иглой и нитью; формы sew — sewed — sewn/sewed. I sewed a button on yesterday — вчера я пришил пуговицу. Уже знакомое sew on можно повторить без новой словарной карточки. Knit — вязать спицами или на вязальной машине, соединяя петли: knit a scarf. Начальная k не произносится. Формы прошедшего времени и причастия: knitted или knit. Не подменяйте knit словом sew: соединение деталей иглой и образование вязаного полотна — разные действия. Tailor — портной, который шьёт, ремонтирует или подгоняет одежду. Здесь это существительное: The tailor can alter the jacket. Pattern в нашей теме — выкройка, образец для изготовления вещи: a sewing pattern. В другом контексте pattern может быть узором или закономерностью, поэтому перевод выбирают по смыслу.\n\nThread a needle — вдеть нитку в иголку. Здесь thread — глагол, а a needle — дополнение. Сравните: I need some thread — мне нужны нитки; Can you thread the needle? — можешь вдеть нитку в иголку? Take in в разговоре о посадке означает ушить, сделать одежду уже: take in the jacket / take the jacket in. С местоимением только take it in. Не путайте с другим значением take in — понять информацию. Let out — расставить, сделать одежду шире: let out the skirt / let the skirt out, но let it out. Возможность переделки зависит от запаса ткани и конструкции вещи. Too loose — слишком свободный: можно попросить take it in. Too tight — слишком тесный: спросите, можно ли let it out. Укоротить вещь — не то же самое, что ушить её по ширине. Take — took — taken; let — let — let.\n\nOn pins and needles — как на иголках, в тревожном или нетерпеливом ожидании события. I was on pins and needles while I waited for the results — я был как на иголках, пока ждал результатов. Это переносное описание ожидания, не инструкция садиться на булавки. Отдельное сочетание pins and needles без on может обозначать покалывание в онемевшей части тела: I have pins and needles in my foot. В нашей идиоме важно on. Нейтральная замена: nervous while waiting.\n\nBursting at the seams — переполненный, «трещащий по швам»: The workshop is bursting at the seams — мастерская переполнена. Образ швов может относиться к комнате без всякого буквального повреждения одежды. Нейтрально: extremely full. A stitch in time saves nine — пословица о своевременном действии: небольшая проблема, решённая сразу, не перерастёт в большую. Здесь in time означает вовремя, пока не поздно; nine — часть устойчивого образа, а не обещание сэкономить ровно девять стежков. Пословицу можно применить и к ремонту, и к проверке ошибки в документе; нейтрально: deal with a small problem before it gets worse.\n\nПрочитайте диалог в мастерской и объясните, почему куртку нужно take in, а юбку — let out. В пропусках вписывайте только недостающее слово. Затем составьте свою просьбу портному: назовите вещь, опишите посадку и уточните возможность переделки. Бытовой разговор предназначен для B1; оттенки идиом и пословицы — дополнительная практика B2, а не обязательный список слов для уровня.",
    "items": [
      {
        "id": "expression-sewing-thread-needle",
        "text": "thread a needle",
        "ru": "вдеть нитку в иголку",
        "example": [
          "Could you thread a needle for me?",
          "Не могли бы вы вдеть мне нитку в иголку?"
        ],
        "note": "Thread здесь глагол; существительное thread означает нить. A needle — швейная игла, не булавка pin.",
        "prompt": "Could you thread a ___? — Впишите «иголку» в просьбу вдеть нитку.",
        "answers": [
          "needle"
        ]
      },
      {
        "id": "expression-sewing-take-in",
        "text": "take in",
        "ru": "ушивать; делать одежду уже",
        "example": [
          "This jacket is too loose. Could you take it in?",
          "Эта куртка слишком свободная. Не могли бы вы её ушить?"
        ],
        "note": "Значение определяется одеждой: сделать уже, не укоротить. Take the jacket in / take in the jacket, но take it in.",
        "prompt": "The jacket is too loose. Please take it ___. — Ушейте куртку, сделайте её уже.",
        "answers": [
          "in"
        ]
      },
      {
        "id": "expression-sewing-let-out",
        "text": "let out",
        "ru": "расставлять; делать одежду шире",
        "example": [
          "The skirt is too tight. Can you let it out?",
          "Юбка слишком тесная. Можно её расставить?"
        ],
        "note": "Let the skirt out / let out the skirt, но let it out. Здесь увеличить ширину одежды; формы let — let — let.",
        "prompt": "The skirt is too tight. Can you let it ___? — Можно сделать юбку шире?",
        "answers": [
          "out"
        ]
      },
      {
        "id": "expression-sewing-pins-needles",
        "text": "on pins and needles",
        "ru": "как на иголках; в тревожном или нетерпеливом ожидании",
        "example": [
          "I was on pins and needles while I waited for the results.",
          "Я был как на иголках, пока ждал результатов."
        ],
        "note": "Идиома об ожидании события. Не путайте с pins and needles в значении покалывания в онемевшей части тела.",
        "prompt": "I was on pins and ___ while I waited. — Дополните идиому «был как на иголках».",
        "answers": [
          "needles"
        ]
      },
      {
        "id": "expression-sewing-bursting-seams",
        "text": "bursting at the seams",
        "ru": "переполненный; трещащий по швам",
        "example": [
          "The workshop is bursting at the seams with donated clothes.",
          "Мастерская переполнена пожертвованной одеждой."
        ],
        "note": "С be: is bursting at the seams. О помещении означает extremely full; настоящие швы не обязаны лопаться.",
        "prompt": "The workshop is bursting at the ___. — Дополните идиому о переполненной мастерской.",
        "answers": [
          "seams"
        ]
      },
      {
        "id": "expression-sewing-stitch-time",
        "text": "a stitch in time saves nine",
        "ru": "небольшая проблема, решённая вовремя, избавляет от большой",
        "example": [
          "Fix the small tear now: a stitch in time saves nine.",
          "Зашей небольшой разрыв сейчас: своевременная починка избавит от более серьёзной работы."
        ],
        "note": "Пословица о своевременном действии; не буквальный расчёт девяти стежков. In time — пока не поздно; saves согласуется с a stitch.",
        "prompt": "A stitch in time saves ___. — Дополните пословицу о своевременном действии.",
        "answers": [
          "nine"
        ]
      }
    ],
    "rolePlay": {
      "title": "Диалог: подгоняем одежду в мастерской",
      "task": "Прочитайте разговор по ролям. В своей версии замените куртку и юбку другими вещами. Объясните too loose / too tight, используйте take it in / let it out и предложите решить небольшую проблему сразу. Это самостоятельная речевая практика без автоматической оценки произношения.",
      "dialogue": [
        [
          "Maya: This jacket is too loose, and one button is missing. Could you take it in?",
          "Майя: Эта куртка слишком свободная, и на ней не хватает пуговицы. Не могли бы вы её ушить?"
        ],
        [
          "Leo: Yes. I can take it in and sew a new button on. Pass me the spool of thread, please.",
          "Лео: Да. Я могу её ушить и пришить новую пуговицу. Передай мне катушку ниток, пожалуйста."
        ],
        [
          "Maya: Here you are. Can you let this skirt out as well? It is too tight.",
          "Майя: Вот, держи. А эту юбку можно расставить? Она слишком тесная."
        ],
        [
          "Leo: Let me check the seams. There is enough extra fabric, so I can let it out a little.",
          "Лео: Дай проверю швы. Запаса ткани достаточно, поэтому я могу немного её расставить."
        ],
        [
          "Maya: There is a small tear in the lining too. The workshop is bursting at the seams; should I bring it back next week?",
          "Майя: В подкладке ещё небольшой разрыв. Мастерская переполнена; мне принести юбку снова на следующей неделе?"
        ],
        [
          "Leo: No, we can mend that now. A stitch in time saves nine.",
          "Лео: Нет, мы можем зашить его сейчас. Своевременная починка избавит от более серьёзной работы."
        ]
      ]
    },
    "situations": [
      {
        "id": "sewing-scissors-agreement",
        "type": "choice",
        "prompt": "Выберите правильное предложение «Эти ножницы острые».",
        "options": [
          "These scissors are sharp.",
          "This scissors is sharp.",
          "These scissors is sharp."
        ],
        "answer": "These scissors are sharp.",
        "explanation": "Scissors — форма множественного числа: these scissors are. Для одного инструмента можно сказать a pair of scissors is, но здесь pair отсутствует."
      },
      {
        "id": "sewing-dialogue-fit",
        "type": "choice",
        "prompt": "Почему Лео предлагает разные переделки для куртки и юбки?",
        "options": [
          "Куртку и юбку нужно только укоротить.",
          "Куртка слишком свободная: take in. Юбка слишком тесная: let out.",
          "Куртка слишком тесная: take in. Юбка слишком свободная: let out."
        ],
        "answer": "Куртка слишком свободная: take in. Юбка слишком тесная: let out.",
        "explanation": "Take in делает одежду уже, let out — шире. В диалоге портной сначала проверяет запас ткани юбки; сам запрос ещё не гарантирует, что переделка возможна."
      },
      {
        "id": "sewing-proverb-context",
        "type": "choice",
        "prompt": "Какой совет лучше всего передаёт a stitch in time saves nine вне швейной мастерской?",
        "options": [
          "Ждите, пока небольшая ошибка превратится в большую.",
          "Любое действие обязательно экономит ровно девять минут.",
          "Исправьте небольшую ошибку в таблице сейчас, пока она не исказила весь отчёт."
        ],
        "answer": "Исправьте небольшую ошибку в таблице сейчас, пока она не исказила весь отчёт.",
        "explanation": "Пословица советует устранять маленькую проблему вовремя. Она применима не только к одежде и не обещает точной численной экономии."
      },
      {
        "id": "sewing-pronoun-order",
        "type": "order",
        "prompt": "Соберите просьбу «Не могли бы вы её ушить?». Замените the jacket местоимением it и используйте take in.",
        "tokens": [
          "in?",
          "you",
          "it",
          "Could",
          "take"
        ],
        "answer": "Could you take it in?",
        "explanation": "В вопросе Could стоит перед you. У разделяемого take in местоимение it обязательно между глаголом и частицей: take it in, не take in it."
      }
    ]
  }
];
