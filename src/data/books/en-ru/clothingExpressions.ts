import type { ExpressionTopic } from './expressions';

// Original teaching material; editorial references: docs/clothing-content-20261211.md.
export const clothingTopics: ExpressionTopic[] = [
  {
    "id": "clothing-fit",
    "chapter": "en-10",
    "title": "Ткани, посадка и выражения об одежде",
    "body": "Cotton — хлопок или хлопчатобумажная ткань, wool — шерсть или шерстяная ткань, silk — шёлк, linen — лён или льняная ткань, denim — джинсовая ткань. Fabric — общее слово «ткань, текстильный материал». Linen здесь называет материал, а в уже знакомом bed linen — постельное бельё; значения не заменяют друг друга. Названия материалов обычно неисчисляемые: some cotton, a wool sweater, a shirt made of linen. Для разных видов ткани можно сказать different fabrics. Sleeve — рукав, cuff — манжета, collar здесь — воротник, а не ошейник. Hem — подгиб или подшитый край, seam — шов, соединяющий детали. Zip — британское название застёжки-молнии, американское — zipper. Fit говорит о размере и посадке: this jacket fits me. Suit говорит о том, что вещь человеку идёт: blue suits you. Match — сочетаться по цвету или стилю: these shoes match your bag. Это разные оценки; вещь может подходить по размеру, но не нравиться по цвету. Для сравнения: this sleeve is longer; this fabric is softer. Too + прилагательное означает избыток: too tight — слишком тесный; прилагательное + enough — достаточность: long enough — достаточно длинный. Put on — надеть, take off — снять, а wear описывает ношение: I am wearing a coat. Put on и take off разделяются: put the coat on / put on the coat, но put it on; take it off. Take–took–taken. Уже знакомое try on означает примерять. Dress up — нарядиться для особого случая; dress up as a pirate — переодеться пиратом. Fit like a glove — идеально сидеть по размеру и форме, а не обязательно быть тесным. Roll up your sleeves буквально — закатать рукава, переносно — приготовиться усердно работать; нейтрально get ready to work hard. Wear your heart on your sleeve — открыто показывать чувства, не обязательно быть влюблённым. Местоимения согласуются с человеком: she wears her heart on her sleeve. Нейтральная замена — show your feelings openly. Идиомы и специальная лексика — дополнительная практика, не обязательный список B1.",
    "items": [
      {
        "id": "expression-clothing-put-on",
        "text": "put on",
        "ru": "надевать (одежду)",
        "example": [
          "It is cold outside. Put your coat on.",
          "На улице холодно. Надень пальто."
        ],
        "note": "Действие надевания, не состояние wear. Разделяемый глагол: put on your coat / put your coat on, но put it on. Формы put–put–put.",
        "prompt": "Put ___ on before you leave. — Надень его перед выходом; замените coat местоимением.",
        "answers": [
          "it"
        ]
      },
      {
        "id": "expression-clothing-take-off",
        "text": "take off",
        "ru": "снимать (одежду)",
        "example": [
          "I took my wet jacket off.",
          "Я снял мокрую куртку."
        ],
        "note": "Take–took–taken. В этом контексте — снять одежду; о самолёте take off означает взлететь. Местоимение внутри: take it off.",
        "prompt": "I ___ my wet jacket off yesterday. — Я вчера снял мокрую куртку; впишите Past Simple от take.",
        "answers": [
          "took"
        ]
      },
      {
        "id": "expression-clothing-dress-up",
        "text": "dress up",
        "ru": "наряжаться; надевать праздничную одежду",
        "example": [
          "We dressed up for the concert.",
          "Мы нарядились на концерт."
        ],
        "note": "Dress up for an occasion — нарядиться по случаю; dress up as someone — переодеться кем-либо. Не означает просто надеть любую одежду.",
        "prompt": "We dressed ___ for the concert. — Мы нарядились на концерт.",
        "answers": [
          "up"
        ]
      },
      {
        "id": "expression-clothing-fit-glove",
        "text": "fit like a glove",
        "ru": "идеально подходить по размеру и форме",
        "example": [
          "This jacket fits like a glove; I can move comfortably.",
          "Эта куртка сидит как влитая: мне удобно двигаться."
        ],
        "note": "Сравнение с перчаткой означает точную посадку, не чрезмерную тесноту. Нейтрально: fit perfectly. С jacket в Present Simple: fits.",
        "prompt": "This jacket fits like a ___. — Эта куртка сидит как влитая.",
        "answers": [
          "glove"
        ]
      },
      {
        "id": "expression-clothing-roll-sleeves",
        "text": "roll up your sleeves",
        "ru": "закатать рукава; приготовиться усердно работать",
        "example": [
          "We rolled up our sleeves and started sorting the donated clothes.",
          "Мы засучили рукава и начали сортировать пожертвованную одежду."
        ],
        "note": "Буквальный или переносный смысл определяется контекстом. Your меняется по лицу: we rolled up our sleeves. Нейтрально: get ready to work hard.",
        "prompt": "We rolled up ___ sleeves and got to work. — Мы засучили рукава и взялись за дело; впишите притяжательное местоимение для we.",
        "answers": [
          "our"
        ]
      },
      {
        "id": "expression-clothing-heart-sleeve",
        "text": "wear your heart on your sleeve",
        "ru": "открыто показывать свои чувства",
        "example": [
          "She wears her heart on her sleeve; everyone can tell when she is excited.",
          "Она не скрывает чувств: все сразу видят, когда она взволнована."
        ],
        "note": "Идиома о заметных чувствах, не только о любви. Для she нужны her heart и her sleeve; wear–wore–worn. Нейтрально: show your feelings openly.",
        "prompt": "She wears her heart on her ___. — Она открыто показывает свои чувства; дополните идиому.",
        "answers": [
          "sleeve"
        ]
      }
    ],
    "rolePlay": {
      "title": "Диалог: выбрать куртку по размеру и ткани",
      "task": "Прочитайте разговор по ролям. В своей версии замените ткань и цвет, сравните длину рукавов и объясните разницу между fits me и suits me. Используйте too или enough и местоимение в take it off. Это самостоятельная речевая практика без автоматической оценки произношения.",
      "dialogue": [
        [
          "Mia: Is this jacket made of wool or cotton?",
          "Мия: Эта куртка из шерсти или хлопка?"
        ],
        [
          "Leo: Cotton. Would you like to try it on?",
          "Лео: Из хлопка. Хочешь примерить?"
        ],
        [
          "Mia: Yes. This sleeve is too short. Is the next size longer?",
          "Мия: Да. Этот рукав слишком короткий. У следующего размера рукава длиннее?"
        ],
        [
          "Leo: It is. Take this one off and try the blue jacket.",
          "Лео: Да. Сними эту и примерь синюю куртку."
        ],
        [
          "Mia: This one fits like a glove. Does the colour suit me?",
          "Мия: Эта сидит как влитая. Мне идёт этот цвет?"
        ],
        [
          "Leo: Yes, and it matches your scarf.",
          "Лео: Да, и он сочетается с твоим шарфом."
        ]
      ]
    },
    "situations": [
      {
        "id": "clothing-fit-suit",
        "type": "choice",
        "prompt": "Куртка удобна и точно подходит по размеру, но её цвет вам не идёт. Выберите точное описание.",
        "options": [
          "The jacket matches me, but the colour does not fit me.",
          "The jacket fits me, but the colour does not suit me.",
          "The jacket suits my size, but the colour does not wear me."
        ],
        "answer": "The jacket fits me, but the colour does not suit me.",
        "explanation": "Fit описывает размер и посадку; suit — насколько вещь или цвет человеку идут. Match сравнивает сочетаемость вещей."
      },
      {
        "id": "clothing-enough",
        "type": "choice",
        "prompt": "Рукава доходят до запястий; длины достаточно. Дополните: The sleeves are ___.",
        "options": [
          "enough long",
          "too short",
          "long enough"
        ],
        "answer": "long enough",
        "explanation": "Enough ставится после прилагательного: long enough. Too short означает «слишком короткие», что противоречит условию."
      },
      {
        "id": "clothing-heart-meaning",
        "type": "choice",
        "prompt": "She wears her heart on her sleeve. Что эта идиома говорит о человеке?",
        "options": [
          "Она открыто показывает чувства.",
          "Она обязательно в кого-то влюблена.",
          "Она всегда носит одежду с сердечками."
        ],
        "answer": "Она открыто показывает чувства.",
        "explanation": "Выражение означает, что чувства заметны окружающим. Любовь и рисунок на одежде из него не следуют."
      },
      {
        "id": "clothing-put-pronoun",
        "type": "order",
        "prompt": "Соберите просьбу «Пожалуйста, надень это сейчас».",
        "tokens": [
          "now.",
          "it",
          "Please",
          "on",
          "put"
        ],
        "answer": "Please put it on now.",
        "explanation": "Put on разделяется; местоимение it находится между put и on."
      }
    ]
  },
  {
    "id": "clothing-care",
    "chapter": "en-18",
    "title": "Уход за одеждой, ремонт и пассивный залог",
    "body": "Striped — полосатый, checked — клетчатый, plain — однотонный, без узора; checked shirt не означает, что рубашку проверили. Tight — тесный или плотно облегающий, loose — свободный, не облегающий. Loose — прилагательное, а lose — глагол «терять». Lining — подкладка. Shrink — сесть, уменьшиться в размере: shrink–shrank–shrunk; my sweater shrank. Fade здесь — выцветать, а не музыкальное затухание; a faded shirt — выцветшая рубашка. Mend — починить, например зашить разрыв. Stitch — отдельный стежок, seam — шов, где соединены детали ткани; needle — швейная игла, thread — нитка или нитки для шитья. Thread как материал обычно неисчисляемое: some thread, a piece of thread. Повторите знакомые laundry, detergent, stain, rinse и iron: стирка, моющее средство, пятно, полоскать и гладить. Конкретный уход выбирают по ярлыку вещи; языковые примеры не заменяют его. Wash out — отстираться или отстирать: the stain washed out / I washed it out; выцветание и удаление пятна — разные процессы. Sew on — пришить: sew a button on / sew on a button, но sew it on. Sew–sewed–sewn; также встречается sewed как причастие. Turn inside out — вывернуть наизнанку: turn the shirt inside out / turn it inside out. Zip up — застегнуть на молнию: zip it up; button up — застегнуть на пуговицы: button it up. Не подменяйте эти действия одним словом close, когда важно назвать застёжку. Wear thin буквально может описывать истончившуюся от носки ткань; о patience — терпение иссякает, а об избитой шутке — она перестаёт смешить. Нейтрально: become less patient или stop being funny. Wear–wore–worn. В пассиве важно действие над вещью: the hem was shortened, the button has been sewn on. Для Present Perfect Passive: has/have + been + причастие. Сравните I mended the shirt — я сам зашил рубашку; the shirt was mended — рубашку починили, исполнитель не назван; I had the shirt mended — я организовал её починку, обычно другим человеком. Старое значение linen «бельё» и collar «ошейник» остаётся в словаре; выбирайте перевод по контексту. Специальные слова и образные выражения — необязательное тематическое расширение.",
    "items": [
      {
        "id": "expression-clothing-wash-out",
        "text": "wash out",
        "ru": "отстирываться; удалять стиркой (пятно)",
        "example": [
          "The stain washed out, but the fabric faded.",
          "Пятно отстиралось, но ткань выцвела."
        ],
        "note": "Без объекта: the stain washed out. С объектом: I washed the stain out / I washed it out. Удаление пятна не тождественно сохранению цвета ткани.",
        "prompt": "The stain washed ___. — Пятно отстиралось; дополните wash out.",
        "answers": [
          "out"
        ]
      },
      {
        "id": "expression-clothing-sew-on",
        "text": "sew on",
        "ru": "пришивать (например, пуговицу)",
        "example": [
          "The button has been sewn on again.",
          "Пуговицу снова пришили."
        ],
        "note": "Sew–sewed–sewn; причастие sewed тоже возможно. Разделяемый глагол: sew the button on / sew it on. Has been sewn on — пассив, пуговица не шьёт сама.",
        "prompt": "The button has been ___ on again. — Пуговицу снова пришили; впишите причастие от sew.",
        "answers": [
          "sewn",
          "sewed"
        ]
      },
      {
        "id": "expression-clothing-inside-out",
        "text": "turn inside out",
        "ru": "выворачивать наизнанку",
        "example": [
          "I turned the shirt inside out to check the seam.",
          "Я вывернул рубашку наизнанку, чтобы проверить шов."
        ],
        "note": "Предмет ставится после turn: turn the shirt inside out / turn it inside out. Inside out — внутренней стороной наружу, не задом наперёд.",
        "prompt": "Turn it inside ___. — Выверни это наизнанку.",
        "answers": [
          "out"
        ]
      },
      {
        "id": "expression-clothing-zip-up",
        "text": "zip up",
        "ru": "застёгивать на молнию",
        "example": [
          "Can you zip your jacket up?",
          "Можешь застегнуть куртку на молнию?"
        ],
        "note": "Британское zip, американское zipper — названия застёжки. Глагол zip up разделяется: zip your jacket up / zip it up. Zip–zipped–zipped.",
        "prompt": "Can you zip ___ up? — Можешь застегнуть её на молнию; замените jacket местоимением.",
        "answers": [
          "it"
        ]
      },
      {
        "id": "expression-clothing-button-up",
        "text": "button up",
        "ru": "застёгивать на пуговицы",
        "example": [
          "He buttoned up his shirt before the meeting.",
          "Он застегнул рубашку перед встречей."
        ],
        "note": "Button здесь глагол. Возможны button up the shirt / button the shirt up, но button it up. Речь о пуговицах, не о молнии.",
        "prompt": "He ___ up his shirt. — Он застегнул рубашку; впишите Past Simple от button.",
        "answers": [
          "buttoned"
        ]
      },
      {
        "id": "expression-clothing-wear-thin",
        "text": "wear thin",
        "ru": "истончаться; иссякать или надоедать (переносно)",
        "example": [
          "After another delay, my patience was wearing thin.",
          "После очередной задержки моё терпение стало иссякать."
        ],
        "note": "Об одежде возможно буквальное истончение; о patience — терпение заканчивается; о joke — шутка надоедает. Нейтрально о человеке: become less patient.",
        "prompt": "My patience is wearing ___. — Моё терпение иссякает.",
        "answers": [
          "thin"
        ]
      }
    ],
    "rolePlay": {
      "title": "Диалог: обсудить починку рубашки",
      "task": "Разыграйте разговор в мастерской. Назовите ткань и проблему, спросите о результате через has been + причастие и уточните желаемую длину рукава. Затем перескажите ситуацию с I had the shirt mended. Это самостоятельная речевая практика без записи и автоматической оценки произношения.",
      "dialogue": [
        [
          "Mia: Can you mend this linen shirt? A button has come off.",
          "Мия: Можете починить эту льняную рубашку? Оторвалась пуговица."
        ],
        [
          "Leo: Yes. Do you have the button?",
          "Лео: Да. Пуговица у вас есть?"
        ],
        [
          "Mia: Here it is. Has the seam under the sleeve been repaired?",
          "Мия: Вот она. Шов под рукавом уже починили?"
        ],
        [
          "Leo: Yes, it has. I will sew the button on next.",
          "Лео: Да. Теперь пришью пуговицу."
        ],
        [
          "Mia: Thank you. Please leave the sleeves as they are; they are long enough.",
          "Мия: Спасибо. Пожалуйста, оставьте рукава как есть: их длины достаточно."
        ],
        [
          "Leo: Of course. The shirt will be ready this afternoon.",
          "Лео: Конечно. Рубашка будет готова сегодня после обеда."
        ]
      ]
    },
    "situations": [
      {
        "id": "clothing-shrink",
        "type": "choice",
        "prompt": "После стирки свитер стал меньше. Выберите правильный Past Simple от shrink.",
        "options": [
          "My sweater shrinked.",
          "My sweater shrunked.",
          "My sweater shrank."
        ],
        "answer": "My sweater shrank.",
        "explanation": "Основные формы: shrink–shrank–shrunk. Shrank — Past Simple; have/has shrunk — Present Perfect."
      },
      {
        "id": "clothing-loose",
        "type": "choice",
        "prompt": "Рубашка свободно сидит, не облегает. Выберите правильное описание.",
        "options": [
          "The shirt is loose.",
          "The shirt is lose.",
          "The shirt is loss."
        ],
        "answer": "The shirt is loose.",
        "explanation": "Loose — прилагательное «свободный, не облегающий». Lose — глагол «терять», loss — существительное «потеря»."
      },
      {
        "id": "clothing-commissioned",
        "type": "choice",
        "prompt": "Вы отдали рубашку в мастерскую, и мастер её починил. Как подчеркнуть, что вы организовали починку, а не шили сами?",
        "options": [
          "I mended the shirt myself.",
          "I had the shirt mended.",
          "I had mended the shirt myself."
        ],
        "answer": "I had the shirt mended.",
        "explanation": "Have something done обозначает организованную услугу. I mended / I had mended говорят о действии самого подлежащего; myself дополнительно это подчёркивает."
      },
      {
        "id": "clothing-passive",
        "type": "order",
        "prompt": "Соберите «Пуговицу пришили» с Present Perfect Passive.",
        "tokens": [
          "on.",
          "been",
          "The",
          "sewn",
          "has",
          "button"
        ],
        "answer": "The button has been sewn on.",
        "explanation": "Пассив: has + been + причастие sewn. On остаётся частью фразового глагола sew on."
      }
    ]
  }
];
