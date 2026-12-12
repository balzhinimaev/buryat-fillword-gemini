import type { ExpressionTopic } from './expressions';

// Original teaching material; editorial references: docs/texture-content-20261212.md.
export const textureTopics: ExpressionTopic[] = [
  {
    "id": "texture-surfaces",
    "chapter": "en-10",
    "title": "Поверхности и текстуры: на ощупь и в переносном смысле",
    "body": "Чтобы описать предмет, недостаточно назвать цвет. Texture — текстура, фактура: то, как поверхность или материал ощущается при прикосновении, а иногда и выглядит. A rough texture — шероховатая фактура; different textures — разные текстуры. Эта тема даёт дополнительную практику B1–B2, а не обязательный список слов уровня. Уже знакомые slippery — скользкий и flexible — гибкий можно использовать для сравнения; новые карточки для них не создаются.\n\nRough здесь — шероховатый: The unfinished wood feels rough. Smooth — гладкий, без заметных неровностей: The polished stone feels smooth. Гладкое не обязательно мягкое: камень может быть одновременно smooth и hard. После feels в описании свойства нужен adjective: It feels smooth, не It feels smoothly. Сравнение: rougher, smoother; more/less для длинных прилагательных, например more velvety. To the touch — на ощупь: The cloth is soft to the touch. Выражение не означает «для прикосновения».\n\nSticky — липкий, прилипающий: The label left a sticky mark. Bumpy — неровный, с бугорками: The path has a bumpy surface. Gritty — зернистый, с ощутимыми крупинками: There is a gritty layer of sand on the table. Gritty не обязательно означает крупные бугры. Bumpy и rough могут описывать одну поверхность с разных сторон; это не строгая техническая классификация. После удаления песка стол может снова стать smooth.\n\nSilky — шелковистый, гладкий и мягкий: This fabric feels silky. Это описание ощущения, а не гарантия состава: silky fabric не обязательно сделана из silk. Velvety — бархатистый, мягкий на ощупь: The leaf has a velvety surface. Fluffy — пушистый, с мягким ворсом или воздушной структурой: a fluffy towel. В другом контексте fluffy может описывать лёгкую выпечку, но в этой карточке речь прежде всего о пушистой поверхности. As smooth as silk — гладкий как шёлк; также о чём-либо, что проходит без затруднений. В The negotiations were as smooth as silk речь об отсутствии затруднений в переговорах, а не о ткани. Сравните с нейтральным описанием действия: The negotiations went smoothly.\n\nCoarse — грубый по фактуре, не тонкий и не гладкий: a coarse fabric. Не путайте написание coarse с course — курс: в обычном произношении они звучат одинаково. Stiff — жёсткий, плохо гнущийся: The new leather is stiff. Brittle — хрупкий, легко ломающийся: The old plastic is brittle. Это разные свойства: stiff говорит о сопротивлении сгибанию, brittle — о склонности ломаться. Нельзя заключить из одного слова stiff, что предмет обязательно легко сломается. Для описания товара полезно сочетать признаки: smooth but stiff, soft and fluffy.\n\nSmooth over a disagreement — сгладить разногласие, сделать его менее серьёзным или заметным: They tried to smooth over the disagreement before the meeting. Это не обработка поверхности наждачной бумагой и не обещание, что причины конфликта устранены. Фразовый глагол разделяемый: smooth over a problem / smooth a problem over; с местоимением — smooth it over, не smooth over it. Для физического выравнивания поверхности выбирайте буквальный глагол по действию, например sand the wood — шлифовать дерево.\n\nGo through a rough patch — переживать трудный период: Our team is going through a rough patch. Речь не о шершавом участке ткани. Patch — период или участок в зависимости от контекста; вся фраза здесь сообщает о трудностях, но не устанавливает срок их окончания. Формы go — went — gone. Have a soft spot for someone/something — питать слабость, особую симпатию: I have a soft spot for handmade toys. Это не мягкое место на предмете; после for можно назвать человека или вещь. Формы have — had — had.\n\nTake the rough with the smooth — принимать и трудности, и приятные стороны ситуации: Running a workshop is rewarding, but you have to take the rough with the smooth. Здесь the rough и the smooth — не две ткани, а неприятные и приятные стороны опыта. Это идиома, а не требование терпеть любые условия. Формы take — took — taken. В заданиях на пропуски вводите только недостающее слово.\n\nПрочитайте диалог о выборе материала для игрушки. Назовите отдельно свойства образцов и чувства участников. Затем замените игрушку другим предметом, сравните две фактуры и объясните выбор. Используйте одно буквальное описание с to the touch и одну идиому; не делайте вывод о составе материала только по слову silky.",
    "items": [
      {
        "id": "expression-texture-touch",
        "text": "to the touch",
        "ru": "на ощупь",
        "example": [
          "This cloth is soft to the touch.",
          "Эта ткань мягкая на ощупь."
        ],
        "note": "Описывает ощущение при прикосновении: adjective + to the touch.",
        "prompt": "This cloth is soft to the ___. — Эта ткань мягкая на ощупь.",
        "answers": [
          "touch"
        ]
      },
      {
        "id": "expression-texture-silk",
        "text": "as smooth as silk",
        "ru": "гладкий как шёлк",
        "example": [
          "The polished stone was as smooth as silk.",
          "Отполированный камень был гладким как шёлк."
        ],
        "note": "Сравнение описывает гладкость, не состав и не мягкость предмета. Может переносно описывать отсутствие затруднений.",
        "prompt": "The stone was as smooth as ___. — Камень был гладким как шёлк.",
        "answers": [
          "silk"
        ]
      },
      {
        "id": "expression-texture-smooth-over",
        "text": "smooth over",
        "ru": "сгладить (разногласие, неприятную ситуацию)",
        "example": [
          "We tried to smooth over the disagreement.",
          "Мы попытались сгладить разногласие."
        ],
        "note": "С местоимением: smooth it over. Выражение не гарантирует устранения причин разногласия.",
        "prompt": "We tried to smooth ___ the disagreement. — Мы попытались сгладить разногласие.",
        "answers": [
          "over"
        ]
      },
      {
        "id": "expression-texture-rough-patch",
        "text": "go through a rough patch",
        "ru": "переживать трудный период",
        "example": [
          "Our team is going through a rough patch.",
          "Наша команда переживает трудный период."
        ],
        "note": "Здесь rough patch — трудный период, не шероховатая поверхность. Go — went — gone.",
        "prompt": "Our team is going through a rough ___. — Наша команда переживает трудный период.",
        "answers": [
          "patch"
        ]
      },
      {
        "id": "expression-texture-soft-spot",
        "text": "have a soft spot for",
        "ru": "питать слабость к; испытывать особую симпатию к",
        "example": [
          "I have a soft spot for handmade toys.",
          "Я питаю слабость к игрушкам ручной работы."
        ],
        "note": "For вводит человека или вещь. Это симпатия, а не физическая мягкость.",
        "prompt": "I have a soft ___ for handmade toys. — Я питаю слабость к игрушкам ручной работы.",
        "answers": [
          "spot"
        ]
      },
      {
        "id": "expression-texture-rough-smooth",
        "text": "take the rough with the smooth",
        "ru": "принимать и трудности, и приятные стороны",
        "example": [
          "In this job, you have to take the rough with the smooth.",
          "В этой работе приходится принимать и трудности, и приятные стороны."
        ],
        "note": "The rough и the smooth обозначают неприятные и приятные стороны опыта. Take — took — taken.",
        "prompt": "You have to take the rough with the ___. — Приходится принимать и трудности, и приятные стороны.",
        "answers": [
          "smooth"
        ]
      }
    ],
    "rolePlay": {
      "title": "Диалог: выбираем ткань для игрушки",
      "task": "Прочитайте по ролям. В своей версии замените игрушку и материалы. Сравните фактуры, объясните выбор и используйте одну идиому. Это самостоятельная речевая практика без автоматической оценки произношения.",
      "dialogue": [
        [
          "Maya: This sample feels coarse. Is the other one softer to the touch?",
          "Майя: Этот образец грубый на ощупь. Другой мягче?"
        ],
        [
          "Leo: Yes, it is fluffy and soft. The backing is stiff, though.",
          "Лео: Да, он пушистый и мягкий. Но основа жёсткая."
        ],
        [
          "Maya: Let us choose it for the toy rabbit. I have a soft spot for handmade toys.",
          "Майя: Давай выберем его для игрушечного кролика. Я питаю слабость к игрушкам ручной работы."
        ],
        [
          "Leo: Me too. Our workshop is going through a rough patch: two orders were cancelled.",
          "Лео: Я тоже. Наша мастерская переживает трудный период: два заказа отменили."
        ],
        [
          "Maya: I hope things improve. Did you manage to smooth over the disagreement about the next design?",
          "Майя: Надеюсь, дела наладятся. Удалось сгладить разногласие насчёт следующего дизайна?"
        ],
        [
          "Leo: We talked calmly and agreed to compare two samples tomorrow. We still need to choose one.",
          "Лео: Мы спокойно поговорили и договорились завтра сравнить два образца. Ещё нужно выбрать один."
        ]
      ]
    },
    "situations": [
      {
        "id": "texture-stiff-brittle",
        "type": "choice",
        "prompt": "Образец описан только словом stiff. Какой вывод обоснован?",
        "options": [
          "Он обязательно легко ломается.",
          "Он плохо гнётся.",
          "Он обязательно пушистый."
        ],
        "answer": "Он плохо гнётся.",
        "explanation": "Stiff описывает жёсткость и сопротивление сгибанию. Brittle — склонность легко ломаться; одно свойство не доказывает другое."
      },
      {
        "id": "texture-silky-composition",
        "type": "choice",
        "prompt": "На этикетке написано “a silky texture”. Что это сообщает?",
        "options": [
          "Материал обязательно состоит из натурального шёлка.",
          "Поверхность обязательно липкая.",
          "Материал имеет шелковистую фактуру; состав нужно уточнить отдельно."
        ],
        "answer": "Материал имеет шелковистую фактуру; состав нужно уточнить отдельно.",
        "explanation": "Silky описывает ощущение гладкости и мягкости, а не гарантирует наличие silk в составе."
      },
      {
        "id": "texture-dialogue-patch",
        "type": "choice",
        "prompt": "Почему Лео говорит, что мастерская is going through a rough patch?",
        "options": [
          "Два заказа отменили.",
          "Ткань оказалась шероховатой.",
          "Мастерская получила два новых заказа."
        ],
        "answer": "Два заказа отменили.",
        "explanation": "Лео прямо называет причину трудного периода: two orders were cancelled. Rough patch здесь — идиома о ситуации, а не фактура ткани."
      },
      {
        "id": "texture-smooth-order",
        "type": "order",
        "prompt": "Соберите фразу «Мы попытались сгладить это» с местоимением it.",
        "tokens": [
          "over.",
          "it",
          "tried",
          "We",
          "to",
          "smooth"
        ],
        "answer": "We tried to smooth it over.",
        "explanation": "В разделяемом фразовом глаголе smooth over местоимение it стоит между глаголом и частицей: smooth it over."
      }
    ]
  }
];
