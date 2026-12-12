import type { ExpressionTopic } from './expressions';

// Original teaching material; editorial references: docs/taste-content-20261212.md.
export const tasteTopics: ExpressionTopic[] = [
  {
    "id": "taste-smell",
    "chapter": "en-10",
    "title": "Запахи и вкусы: от ощущений до идиом",
    "body": "В этой теме описываем запахи и вкусы, а затем переносим знакомые образы в разговор о впечатлениях. Термины и идиомы — дополнительная практика B1–B2, а не обязательный словарь уровня. Уже знакомые sweet, salty, bitter, savoury и bland не получают повторных карточек: используйте их вместе с новой лексикой.\n\nAroma — обычно приятный, заметный аромат еды или напитка: the aroma of freshly baked bread. Scent часто называют приятный природный запах: the scent of roses. Но слово не всегда о приятном: a dog follows a scent — собака идёт по запаховому следу. Fragrance подчёркивает приятный аромат, часто цветов или парфюмерии; это слово также может обозначать парфюмерный продукт. Odour — запах, нередко неприятный, но не обязательно: a faint odour — слабый запах. Stench — именно сильный неприятный запах, зловоние. Не переводите все пять слов как взаимозаменяемые нейтральные «запахи». Для нейтрального общего названия подходит smell. Британское odour соответствует американскому odor.\n\nSniff — нюхать, коротко втягивая воздух носом: She sniffed the rose — она понюхала розу. Этот глагол также может означать шмыгать носом; смысл зависит от контекста. Smell может обозначать как восприятие, так и свойство источника: I can smell coffee — я чувствую запах кофе; the coffee smells good — кофе хорошо пахнет. После smell в значении «пахнуть» и taste в значении «быть на вкус» обычно нужно прилагательное: smells fragrant, tastes sour. The soup tastes good описывает вкус супа, а the cook is tasting the soup — действие повара, который его пробует.\n\nFlavour — вкус еды или напитка: a delicate flavour — нежный вкус. Американское написание flavor. Aftertaste — послевкусие, сохраняющееся после еды или питья; оно бывает приятным или неприятным. Sour — кислый, например lemon juice tastes sour. Bitter — горький, например unsweetened cocoa tastes bitter. Это разные характеристики, а не синонимы. Savoury означает несладкий, а не обязательно солёный. Pungent описывает сильный, резкий запах или вкус, часто чеснока, лука или сыра; слово не обязательно означает «испорченный». Fragrant — приятно пахнущий, ароматный: fragrant herbs. Stale — утративший свежесть; stale bread — чёрствый хлеб. Это не точный синоним rotten или mouldy. Описание запаха и вкуса само по себе не подтверждает безопасность продукта.\n\nGive off — выделять, испускать запах, свет, тепло или газ: The flowers give off a sweet scent. Это не только о неприятном запахе. Возможны give off a scent и give a scent off; местоимение ставится между частями: give it off. Формы give — gave — given. An acquired taste — то, что начинает нравиться не сразу, а после знакомства или нескольких попыток. Для разных людей это может быть еда, музыка или стиль: Strong blue cheese can be an acquired taste. Выражение не означает, что всем обязательно понравится один и тот же продукт. Перед acquired используется an: слово начинается с гласного звука.\n\nMake your mouth water — вызывать аппетит: The smell of fresh bread makes my mouth water — от запаха свежего хлеба у меня слюнки текут. После make + дополнение идёт начальная форма без to: makes my mouth water, не makes my mouth to water. Make согласуется с подлежащим: the smell makes, the smells make. Smell a rat — заподозрить обман или неладное: I smelt a rat when the seller refused to show me the receipt. В этой идиоме речь не о настоящей крысе, а подозрение ещё не доказывает обман. Прошедшее время smell — smelt или smelled; smelled обычно в американском английском, оба варианта употребляются в британском.\n\nLeave a bad taste in your mouth — оставить неприятный осадок: The rude reply left a bad taste in my mouth. Это переносное впечатление от события, а не обязательно горечь после еды. Меняйте your по говорящему: in my mouth, in her mouth; формы leave — left — left. Turn your nose up at something — презрительно отвергать что-то, считать недостаточно хорошим: He turned his nose up at the simple meal. Это оценочное, нередко критическое описание, не нейтральное «отказаться». Вежливый отказ из-за аллергии или сытости сам по себе не выражает такого отношения. Нейтрально: decline something / decide not to try something. Не теряйте at перед дополнением.\n\nВ диалоге герои описывают сыр и хлеб. Разделите буквальное послевкусие и неприятный осадок от поведения человека. В заданиях с пропуском вводите только недостающее слово. Затем опишите знакомое блюдо двумя прилагательными и придумайте отдельную ситуацию для одной идиомы вне разговора о еде.",
    "items": [
      {
        "id": "expression-taste-give-off",
        "text": "give off",
        "ru": "выделять; испускать (запах, тепло, свет)",
        "example": [
          "The flowers give off a sweet scent.",
          "Цветы источают сладкий аромат."
        ],
        "note": "Give off не только о запахах: give off heat/light. С местоимением give it off. Формы give — gave — given.",
        "prompt": "The flowers give ___ a sweet scent. — Цветы источают аромат.",
        "answers": [
          "off"
        ]
      },
      {
        "id": "expression-taste-acquired-taste",
        "text": "an acquired taste",
        "ru": "то, что начинает нравиться не сразу",
        "example": [
          "Strong blue cheese can be an acquired taste.",
          "Выраженный вкус голубого сыра может понравиться не сразу."
        ],
        "note": "О еде и других предпочтениях: вкус может развиться со временем, но не обязан. Перед acquired нужен an, а не a.",
        "prompt": "Strong blue cheese can be an ___ taste. — К нему иногда нужно привыкнуть, чтобы он понравился.",
        "answers": [
          "acquired"
        ]
      },
      {
        "id": "expression-taste-mouth-water",
        "text": "make your mouth water",
        "ru": "вызывать аппетит; слюнки текут",
        "example": [
          "The smell of fresh bread makes my mouth water.",
          "От запаха свежего хлеба у меня слюнки текут."
        ],
        "note": "Make + дополнение + начальная форма без to: makes my mouth water. Местоимение выбираем по тому, кто чувствует аппетит.",
        "prompt": "The smell of fresh bread makes my mouth ___. — От запаха свежего хлеба у меня слюнки текут.",
        "answers": [
          "water"
        ]
      },
      {
        "id": "expression-taste-smell-rat",
        "text": "smell a rat",
        "ru": "заподозрить обман или неладное",
        "example": [
          "I smelt a rat when the seller refused to show me the receipt.",
          "Я заподозрил неладное, когда продавец отказался показать чек."
        ],
        "note": "Не о животном: подозрение, а не доказанный факт. Прошедшее время — smelt или smelled.",
        "prompt": "The seller would not show me the receipt, so I smelt a ___. — Я заподозрил неладное.",
        "answers": [
          "rat"
        ]
      },
      {
        "id": "expression-taste-bad-taste",
        "text": "leave a bad taste in your mouth",
        "ru": "оставить неприятный осадок",
        "example": [
          "The rude reply left a bad taste in my mouth.",
          "Грубый ответ оставил у меня неприятный осадок."
        ],
        "note": "Переносное впечатление от события. Left — прошедшая форма leave; my/her/our меняется по тому, кто испытывает чувство.",
        "prompt": "The rude reply left a bad taste in my ___. — Грубый ответ оставил неприятный осадок.",
        "answers": [
          "mouth"
        ]
      },
      {
        "id": "expression-taste-nose-up",
        "text": "turn your nose up at",
        "ru": "презрительно отвергать; воротить нос от",
        "example": [
          "He turned his nose up at the simple meal.",
          "Он презрительно отверг простую еду."
        ],
        "note": "Оценочное описание пренебрежения, не любого отказа. At обязательно перед объектом; местоимение соответствует человеку: his nose.",
        "prompt": "He turned his nose up ___ the simple meal. — Он воротил нос от простой еды.",
        "answers": [
          "at"
        ]
      }
    ],
    "rolePlay": {
      "title": "Диалог: пробуем сыр и обсуждаем впечатления",
      "task": "Прочитайте по ролям. В своей версии замените блюдо и опишите его запах, вкус и послевкусие. Отдельно приведите пример неприятного впечатления с leave a bad taste in your mouth. Это самостоятельная речевая практика без автоматической оценки произношения.",
      "dialogue": [
        [
          "Maya: The bread smells wonderful. That aroma makes my mouth water.",
          "Майя: Хлеб чудесно пахнет. От этого аромата у меня слюнки текут."
        ],
        [
          "Leo: Try it with this cheese. It has a pungent smell and a strong flavour.",
          "Лео: Попробуй его с этим сыром. У него резкий запах и насыщенный вкус."
        ],
        [
          "Maya: The aftertaste is strong too. I am not sure I like it yet.",
          "Майя: Послевкусие тоже сильное. Пока не уверена, что мне нравится."
        ],
        [
          "Leo: It can be an acquired taste. You do not have to finish it; there is a milder cheese as well.",
          "Лео: К нему иногда нужно привыкнуть. Не обязательно доедать; есть и более мягкий по вкусу сыр."
        ],
        [
          "Maya: Thank you. At another shop, someone laughed at my choice. That left a bad taste in my mouth.",
          "Майя: Спасибо. В другом магазине кто-то посмеялся над моим выбором. Это оставило неприятный осадок."
        ],
        [
          "Leo: That was unkind. People like different flavours. Shall we try the milder one?",
          "Лео: Это было недоброжелательно. Людям нравятся разные вкусы. Попробуем более мягкий?"
        ]
      ]
    },
    "situations": [
      {
        "id": "taste-sour-bitter",
        "type": "choice",
        "prompt": "Как точно назвать кислый вкус лимонного сока, не путая его с горечью какао?",
        "options": [
          "The lemon juice tastes sour.",
          "The lemon juice tastes bitter.",
          "The lemon juice tastes fragrant."
        ],
        "answer": "The lemon juice tastes sour.",
        "explanation": "Sour — кислый, bitter — горький. Fragrant описывает приятный запах, а не кислый вкус. После tastes здесь нужно прилагательное."
      },
      {
        "id": "taste-dialogue-bad-taste",
        "type": "choice",
        "prompt": "Что оставило у Майи bad taste in my mouth в конце диалога?",
        "options": [
          "Только сильное послевкусие сыра.",
          "Насмешка над её выбором в другом магазине.",
          "Аромат свежего хлеба."
        ],
        "answer": "Насмешка над её выбором в другом магазине.",
        "explanation": "В конце Майя говорит о неприятном впечатлении от чужого поведения. Ранее aftertaste описывает буквальное послевкусие сыра; это разные употребления образа вкуса."
      },
      {
        "id": "taste-polite-refusal",
        "type": "choice",
        "prompt": "В какой ситуации turn your nose up at точно передаёт пренебрежение, а не просто отказ?",
        "options": [
          "Гость с аллергией благодарит и вежливо отказывается от орехов.",
          "Гость сыт и просит оставить десерт на потом.",
          "Гость презрительно отвергает угощение, считая его недостаточно изысканным."
        ],
        "answer": "Гость презрительно отвергает угощение, считая его недостаточно изысканным.",
        "explanation": "Turn your nose up at подразумевает, что человек считает предложение недостойным себя. Аллергия или сытость сами по себе не означают пренебрежения."
      },
      {
        "id": "taste-mouth-water-order",
        "type": "order",
        "prompt": "Соберите фразу «От запаха у меня слюнки текут».",
        "tokens": [
          "water.",
          "mouth",
          "makes",
          "The",
          "my",
          "smell"
        ],
        "answer": "The smell makes my mouth water.",
        "explanation": "The smell — единственное число, поэтому makes. После make + дополнение my mouth идёт water без to: makes my mouth water."
      }
    ]
  }
];
