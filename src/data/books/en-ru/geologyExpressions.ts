import type { ExpressionTopic } from './expressions';

// Original teaching material; editorial references: docs/geology-content-20261212.md.
export const geologyTopics: ExpressionTopic[] = [
  {
    "id": "geology-earth",
    "chapter": "en-24",
    "title": "Геология: от лавы и окаменелостей до идиом",
    "body": "Volcano — вулкан. Во множественном числе встречаются volcanoes и volcanos; в этом уроке используем volcanoes. Lava — лава: расплавленная порода, вышедшая на поверхность, а также порода, образовавшаяся после её остывания. Под поверхностью расплав называют magma. Eruption — извержение: a volcanic eruption. Crater — кратер, чашеобразное углубление; кратеры бывают не только вулканическими, но и ударными, поэтому слово само по себе не доказывает наличие вулкана. The crater is wide — кратер широкий.\n\nEarthquake — землетрясение. Tremor — слабое сотрясение или подземный толчок; вне геологии это слово может обозначать дрожь. A slight tremor — слабый толчок. Не путайте earthquake и eruption: землетрясение не означает, что обязательно произошло извержение.\n\nFossil — сохранившиеся в породе остатки или следы древнего организма: окаменелость может быть не только костью или раковиной, но и следом. Mineral — минерал, а rock в геологии — горная порода, обычно состоящая из одного или нескольких минералов. Granite — гранит, магматическая порода; limestone — известняк, осадочная порода. Не называйте каждый камень fossil: для этого нужны признаки древнего организма. В описании материала granite и limestone обычно неисчисляемые: a piece of granite, some limestone.\n\nErosion — эрозия: постепенное разрушение и перенос материала водой, ветром и другими природными процессами. Sediment — осадок или отложения, например песок и ил, осевшие на дне. The river carries sediment — река переносит осадочный материал. Sediment и erosion связаны, но не взаимозаменяемы: первое называет материал, второе — процесс. Lava и erosion в этих значениях обычно неисчисляемые: some lava, soil erosion; не a lava или an erosion в наших примерах. Для количества можно сказать a lava flow — поток лавы. Volcano, crater, eruption, earthquake, tremor, fossil и mineral допускают a/an и множественное число; an eruption, a fossil.\n\nA dormant volcano — спящий вулкан: сейчас он не извергается, но может снова начать извергаться. An extinct volcano — потухший вулкан, от которого новых извержений не ожидают. Dormant и extinct — не синонимы; само отсутствие извержения сегодня не позволяет выбрать extinct. В сочетании an extinct volcano артикль an относится к первому звуку слова extinct; в a dormant volcano нужен a.\n\nSet in stone — окончательно установленный, не подлежащий изменению. Часто встречается отрицание: The date is not set in stone — дата ещё может измениться. Это не надпись на настоящем камне. Scratch the surface — лишь поверхностно затронуть тему, изучить только малую её часть. We have only scratched the surface — мы лишь поверхностно затронули тему. Здесь have scratched — Present Perfect: речь о том, чего мы успели достичь к настоящему моменту. В других контекстах можно буквально поцарапать поверхность, поэтому смотрите на предмет разговора.\n\nLeave no stone unturned — приложить все усилия, тщательно проверить все возможности. We will leave no stone unturned in our search — мы проверим все возможности в наших поисках. Идиома не гарантирует успеха и не требует буквально переворачивать камни. Leave — left — left. Between a rock and a hard place — между двух огней, перед выбором из двух неприятных вариантов. Это не просто трудная задача: важно, что обе доступные возможности проблемны. We are between a rock and a hard place — мы оказались перед выбором из двух неприятных вариантов.\n\nСравните: This sample is granite — этот образец из гранита; Our plan is not set in stone — наш план ещё можно изменить. В диалоге о музейной выставке сначала найдите объяснение dormant, затем фразу о гибком сроке. В пропусках вписывайте только недостающее слово. В собственной версии разговора назовите один образец породы и один вопрос, который ещё нужно изучить. Лексика и диалог подходят для B1; оттенки идиом и их перенос в другие ситуации можно обсудить на B2.",
    "items": [
      {
        "id": "expression-geology-dormant-volcano",
        "text": "dormant volcano",
        "ru": "спящий вулкан",
        "example": [
          "A dormant volcano may erupt again.",
          "Спящий вулкан может снова начать извергаться."
        ],
        "note": "Dormant — временно неактивный; это не то же самое, что extinct. Перед dormant нужен a.",
        "prompt": "A ___ volcano may erupt again. — Впишите прилагательное «спящий», а не «потухший».",
        "answers": [
          "dormant"
        ]
      },
      {
        "id": "expression-geology-extinct-volcano",
        "text": "extinct volcano",
        "ru": "потухший вулкан",
        "example": [
          "The guide described it as an extinct volcano.",
          "Гид назвал его потухшим вулканом."
        ],
        "note": "От extinct volcano новых извержений не ожидают. Одного отсутствия извержения сегодня недостаточно для такого описания. An extinct volcano.",
        "prompt": "The guide called it an ___ volcano. — Впишите прилагательное «потухший», а не «спящий».",
        "answers": [
          "extinct"
        ]
      },
      {
        "id": "expression-geology-set-stone",
        "text": "set in stone",
        "ru": "окончательно установленный; не подлежащий изменению",
        "example": [
          "The exhibition date is not set in stone.",
          "Дату выставки ещё можно изменить."
        ],
        "note": "Обычно с be; отрицание not меняет смысл: решение ещё не окончательное. Set — set — set.",
        "prompt": "The date is not set in ___. — Дополните идиому о дате, которую ещё можно изменить.",
        "answers": [
          "stone"
        ]
      },
      {
        "id": "expression-geology-scratch-surface",
        "text": "scratch the surface",
        "ru": "лишь поверхностно затронуть тему",
        "example": [
          "We have only scratched the surface of this topic.",
          "Мы лишь поверхностно затронули эту тему."
        ],
        "note": "Здесь не о повреждении предмета: изучена только малая часть темы. Scratched — форма прошедшего времени и причастия.",
        "prompt": "We have only scratched the ___. — Дополните идиому «лишь поверхностно затронули тему».",
        "answers": [
          "surface"
        ]
      },
      {
        "id": "expression-geology-stone-unturned",
        "text": "leave no stone unturned",
        "ru": "приложить все усилия; проверить все возможности",
        "example": [
          "We will leave no stone unturned in our search for the missing notes.",
          "Мы проверим все возможности, разыскивая пропавшие записи."
        ],
        "note": "Обещает тщательные усилия, но не гарантирует результат. После will используется leave, не left.",
        "prompt": "We will leave no stone ___. — Дополните идиому «проверим все возможности».",
        "answers": [
          "unturned"
        ]
      },
      {
        "id": "expression-geology-rock-hard-place",
        "text": "between a rock and a hard place",
        "ru": "между двух огней; перед выбором из двух неприятных вариантов",
        "example": [
          "Cancel now or pay a fee we cannot afford: we are between a rock and a hard place.",
          "Отменить сейчас или заплатить непосильный сбор: мы оказались перед выбором из двух неприятных вариантов."
        ],
        "note": "Нужны две нежелательные возможности, а не просто трудная задача. Сохраните оба a: a rock и a hard place.",
        "prompt": "We are between a rock and a ___ place. — Дополните идиому о двух неприятных вариантах.",
        "answers": [
          "hard"
        ]
      }
    ],
    "rolePlay": {
      "title": "Диалог: готовим геологическую выставку",
      "task": "Прочитайте разговор по ролям. В своей версии замените образец породы и срок выставки. Объясните различие dormant и extinct, затем используйте not set in stone и scratch the surface. Это самостоятельная речевая практика без автоматической оценки произношения.",
      "dialogue": [
        [
          "Maya: Shall we put this fossil next to the piece of granite?",
          "Майя: Поставим эту окаменелость рядом с куском гранита?"
        ],
        [
          "Leo: Yes, but they need separate labels. A fossil is evidence of ancient life; granite is a type of rock.",
          "Лео: Да, но им нужны отдельные подписи. Окаменелость — свидетельство древней жизни, а гранит — вид горной породы."
        ],
        [
          "Maya: This label says “dormant volcano”. Does that mean it can never erupt again?",
          "Майя: На этой подписи написано «спящий вулкан». Значит, он больше никогда не может извергнуться?"
        ],
        [
          "Leo: No. A dormant volcano may erupt again. An extinct volcano is not expected to.",
          "Лео: Нет. Спящий вулкан может снова извергнуться. От потухшего вулкана этого не ожидают."
        ],
        [
          "Maya: We have only scratched the surface of the topic. Must we finish the display by Friday?",
          "Майя: Мы лишь поверхностно затронули эту тему. Нам обязательно закончить оформление стенда к пятнице?"
        ],
        [
          "Leo: No, the date is not set in stone. Let us check the labels carefully before we open the exhibition.",
          "Лео: Нет, дату ещё можно изменить. Давай внимательно проверим подписи, прежде чем открывать выставку."
        ]
      ]
    },
    "situations": [
      {
        "id": "geology-material-countability",
        "type": "choice",
        "prompt": "Выберите грамматически правильный вариант «Это кусок гранита».",
        "options": [
          "This is a granite.",
          "This is a piece of granite.",
          "This is a piece of granites."
        ],
        "answer": "This is a piece of granite.",
        "explanation": "В описании материала granite обычно неисчисляемое. Для одного образца говорим a piece of granite. В специальных классификациях возможны другие употребления, но здесь речь о куске материала."
      },
      {
        "id": "geology-dialogue-dormant",
        "type": "choice",
        "prompt": "Как Лео объясняет dormant volcano в диалоге?",
        "options": [
          "Это вулкан, который больше никогда не сможет извергнуться.",
          "Это кратер, обязательно возникший от удара метеорита.",
          "Это спящий вулкан, который может снова извергнуться."
        ],
        "answer": "Это спящий вулкан, который может снова извергнуться.",
        "explanation": "Dormant означает временно неактивный: may erupt again. Это не extinct, от которого новых извержений не ожидают. Crater обозначает углубление, а не состояние вулкана."
      },
      {
        "id": "geology-idiom-dilemma",
        "type": "choice",
        "prompt": "Какая ситуация лучше всего передаёт between a rock and a hard place?",
        "options": [
          "Вы можете выбрать любой из двух одинаково удобных сроков.",
          "Отменить выставку — разочаровать гостей; перенести её — заплатить непосильную аренду.",
          "Вы изучили только первый абзац большой темы."
        ],
        "answer": "Отменить выставку — разочаровать гостей; перенести её — заплатить непосильную аренду.",
        "explanation": "Идиома подчёркивает выбор между двумя неприятными возможностями. Два удобных срока — не дилемма; поверхностное изучение темы можно описать как scratch the surface."
      },
      {
        "id": "geology-date-order",
        "type": "order",
        "prompt": "Соберите «Дата не окончательная; её ещё можно изменить». Начните с The date и используйте идиому set in stone.",
        "tokens": [
          "stone.",
          "not",
          "date",
          "in",
          "The",
          "set",
          "is"
        ],
        "answer": "The date is not set in stone.",
        "explanation": "Be set in stone — быть окончательно установленным. The date is — единственное число; not стоит после is. Отрицание означает, что дата ещё может измениться, как в диалоге о выставке."
      }
    ]
  }
];
