import type { ExpressionTopic } from './expressions';

// Original teaching material; editorial references: docs/environment-content-20261211.md.
export const environmentTopics: ExpressionTopic[] = [
  {
    "id": "environment-everyday",
    "chapter": "en-09",
    "title": "Бережные привычки: вещи, отходы и количество",
    "body": "Litter — мусор, оставленный на улице или в природе; rubbish — обычное британское слово для мусора, близкое к американским garbage и trash. Waste здесь означает отходы, а не действие «тратить впустую». В этих значениях litter, rubbish и waste обычно неисчисляемы: some rubbish, a piece of litter, too much waste. Bin — контейнер или ведро для отходов, его можно посчитать: two bins. Reusable — пригодный для многократного использования, disposable — одноразовый. Reuse — использовать вещь повторно; recycle — переработать материал для нового использования. Повторно наполнить ту же бутылку — reuse, а не обязательно recycle. Compost — компост из разложившихся органических остатков; landfill — полигон для захоронения отходов; sorting — сортировка. Biodegradable означает, что материал способен разлагаться под действием живых организмов; это не обещание быстрого разложения в любых условиях и не автоматическое разрешение выбросить вещь в природе или положить в любой компост. Условия приёма отходов нужно уточнять по местным правилам. Less waste, но fewer disposable cups: waste неисчисляемое, cups — множественное исчисляемое. Cut down on waste — сократить количество отходов; изученное cut back on близко по смыслу. Switch the light off / switch off the light, но switch it off. Аналогично throw it away и use it up: местоимение внутри разделяемого глагола. Dispose of it не разделяется и само по себе не означает переработку. Turn over a new leaf — необязательная идиома о перемене поведения к лучшему, не о листе дерева. Новая тематическая лексика расширяет главу об исчисляемости; её не нужно считать обязательным списком уровня A2.",
    "items": [
      {
        "id": "expression-environment-throw-away",
        "text": "throw away",
        "ru": "выбросить ненужную вещь",
        "example": [
          "This jar is useful. Do not throw it away.",
          "Эта банка пригодится. Не выбрасывайте её."
        ],
        "note": "Throw away the jar / throw the jar away, но throw it away. Формы throw–threw–thrown. Оборот означает выбросить, а не обязательно переработать.",
        "prompt": "Do not throw it ___. — Не выбрасывайте эту вещь; дополните throw away.",
        "answers": [
          "away"
        ]
      },
      {
        "id": "expression-environment-cut-down-on",
        "text": "cut down on",
        "ru": "сократить потребление или количество",
        "example": [
          "We are trying to cut down on disposable cups.",
          "Мы стараемся использовать меньше одноразовых стаканчиков."
        ],
        "note": "Cut down on something — сократить употребление или количество; cut back on близко по смыслу. Не путайте с cut a tree down — срубить дерево. Формы cut–cut–cut.",
        "prompt": "We want to cut down ___ waste. — Мы хотим сократить количество отходов; впишите предлог.",
        "answers": [
          "on"
        ]
      },
      {
        "id": "expression-environment-switch-off",
        "text": "switch off",
        "ru": "выключить устройство или свет",
        "example": [
          "The light is still on. Please switch it off.",
          "Свет всё ещё включён. Пожалуйста, выключите его."
        ],
        "note": "Switch off the light / switch the light off, но switch it off. Нейтральный синоним turn it off. Switch off не означает unplug — вынуть вилку из розетки.",
        "prompt": "Please switch it ___. — Пожалуйста, выключите свет.",
        "answers": [
          "off"
        ]
      },
      {
        "id": "expression-environment-use-up",
        "text": "use up",
        "ru": "использовать полностью; израсходовать остаток",
        "example": [
          "We used up the old paper before opening a new pack.",
          "Мы израсходовали старую бумагу, прежде чем открыть новую пачку."
        ],
        "note": "Use up подчёркивает, что запас закончился: use up the paper / use the paper up / use it up. Reuse означает использовать повторно, а не обязательно израсходовать всё.",
        "prompt": "We used ___ the old paper. — Мы израсходовали всю старую бумагу; дополните use up.",
        "answers": [
          "up"
        ]
      },
      {
        "id": "expression-environment-dispose-of",
        "text": "dispose of",
        "ru": "избавиться от ненужного; утилизировать",
        "example": [
          "Ask the collection centre how to dispose of the old battery.",
          "Уточните в пункте приёма, как утилизировать старую батарейку."
        ],
        "note": "Более формальное выражение. Дополнение идёт после of: dispose of it, не dispose it of. Способ обращения с отходами нужно уточнять отдельно: dispose of не равнозначно recycle.",
        "prompt": "Ask how to dispose ___ the old battery. — Уточните, как утилизировать старую батарейку.",
        "answers": [
          "of"
        ]
      },
      {
        "id": "expression-environment-new-leaf",
        "text": "turn over a new leaf",
        "ru": "изменить своё поведение к лучшему",
        "example": [
          "I used to waste paper, but I have turned over a new leaf.",
          "Раньше я тратил бумагу впустую, но теперь изменил свои привычки к лучшему."
        ],
        "note": "Идиома о решении вести себя лучше после прежних ошибок, а не о переворачивании листа. Нейтрально: change my habits for the better. Необязательное разговорное расширение.",
        "prompt": "I have turned over a new ___. — Я изменил поведение к лучшему; дополните идиому.",
        "answers": [
          "leaf"
        ]
      }
    ],
    "rolePlay": {
      "title": "Диалог: меньше одноразовых вещей в клубе",
      "task": "Прочитайте разговор по ролям. В своей версии замените стаканчики другой вещью, сравните reuse и recycle и предложите одно изменение. Используйте less с отходами и fewer с предметами. Это самостоятельная речевая тренировка: автоматические задания проверяют текстовые ответы, а не произношение.",
      "dialogue": [
        [
          "Mia: There is too much rubbish after every meeting.",
          "Мия: После каждой встречи остаётся слишком много мусора."
        ],
        [
          "Leo: We could cut down on disposable cups and bring reusable ones.",
          "Лео: Мы могли бы использовать меньше одноразовых стаканчиков и приносить многоразовые."
        ],
        [
          "Mia: Good idea. Can we reuse these jars instead of throwing them away?",
          "Мия: Хорошая идея. Можно использовать эти банки повторно, а не выбрасывать их?"
        ],
        [
          "Leo: Yes. For anything we cannot reuse, let us check the local recycling rules.",
          "Лео: Да. А для всего, что нельзя использовать повторно, давай проверим местные правила переработки."
        ],
        [
          "Mia: I will read the labels on the bins. Fewer cups should mean less waste.",
          "Мия: Я прочитаю надписи на контейнерах. Меньше стаканчиков — значит, должно быть меньше отходов."
        ],
        [
          "Leo: And I will switch the lights off when we leave.",
          "Лео: А я выключу свет, когда мы уйдём."
        ]
      ]
    },
    "situations": [
      {
        "id": "environment-less-fewer",
        "type": "choice",
        "prompt": "Выберите нейтральное предложение: «Нам нужно меньше одноразовых стаканчиков и меньше отходов».",
        "options": [
          "We need fewer disposable cups and less waste.",
          "We need less disposable cups and fewer waste.",
          "We need fewer disposable cups and many waste."
        ],
        "answer": "We need fewer disposable cups and less waste.",
        "explanation": "Cups можно посчитать, поэтому fewer cups. Waste в значении отходов неисчисляемое: less waste."
      },
      {
        "id": "environment-switch-pronoun",
        "type": "order",
        "prompt": "Соберите просьбу «Не могли бы вы выключить его?» о свете.",
        "tokens": [
          "off?",
          "you",
          "it",
          "Could",
          "switch"
        ],
        "answer": "Could you switch it off?",
        "explanation": "У разделяемого switch off местоимение it стоит между глаголом и частицей. После could — начальная форма switch."
      },
      {
        "id": "environment-reuse-recycle",
        "type": "choice",
        "prompt": "Вы вымыли стеклянную банку и снова храните в ней крупу, не перерабатывая материал. Как точнее назвать действие?",
        "options": [
          "We sent the jar to landfill.",
          "We reused the jar.",
          "We recycled the glass into a new material."
        ],
        "answer": "We reused the jar.",
        "explanation": "Reuse — использовать ту же вещь повторно. Recycle означает переработать отходы для нового использования."
      },
      {
        "id": "environment-biodegradable-meaning",
        "type": "choice",
        "prompt": "На упаковке написано biodegradable, но больше ничего об условиях разложения не сказано. Что означает само слово?",
        "options": [
          "Упаковка мгновенно исчезает в любой среде.",
          "Упаковку принимают в любом домашнем компосте.",
          "Материал способен разлагаться под действием живых организмов."
        ],
        "answer": "Материал способен разлагаться под действием живых организмов.",
        "explanation": "Biodegradable не уточняет сроки и условия и не равно compostable in every system. Правила приёма и условия разложения проверяют отдельно."
      }
    ]
  },
  {
    "id": "environment-protection",
    "chapter": "en-18",
    "title": "Природа: охрана, изменения и результат",
    "body": "Habitat — естественная среда обитания вида; wildlife — дикие животные и растения, обычно неисчисляемое слово. Species — биологический вид: одна и та же форма для единственного и множественного числа. One species is endangered, но several species are endangered. Biodiversity — разнообразие живых организмов, ecosystem — экосистема, где организмы взаимодействуют между собой и с окружающей средой. Conservation — охрана природы и сохранение ресурсов. Endangered означает «под угрозой исчезновения»; extinct — «уже вымерший» о виде. Вид не становится extinct лишь потому, что его не заметили во время одной прогулки. Renewable описывает возобновляемые ресурсы или источники энергии, но само слово не означает «без любого воздействия на природу». Pollution — загрязнение окружающей среды. Conserve water — бережно расходовать воду, conserve habitats — сохранять места обитания; restore a habitat — восстановить его прежнее состояние. Die out — постепенно исчезнуть; phase out — постепенно прекратить использование или выпуск. В пассиве внимание на объекте действия: Disposable cups are being phased out — отказ идёт сейчас; they have been phased out — процесс завершён к настоящему моменту. Для исполнителя нужен by: The habitat is being restored by volunteers. Без by исполнителя не нужно выдумывать. Make a difference — оказать заметное влияние; do your bit — внести свой вклад в общее дело. In the long run относится к более отдалённому результату, а не к длительному бегу. A drop in the ocean — очень малая часть по сравнению с необходимым; американский вариант a drop in the bucket. Такая оценка масштаба не означает, что вклад равен нулю. Последние обороты — необязательное разговорное расширение с нейтральными заменами; специальные термины не являются обязательным списком уровня B1.",
    "items": [
      {
        "id": "expression-environment-die-out",
        "text": "die out",
        "ru": "вымереть; постепенно исчезнуть",
        "example": [
          "Some species could die out if their habitats disappear.",
          "Некоторые виды могут вымереть, если исчезнут их места обитания."
        ],
        "note": "Die out описывает исчезновение вида, обычая или традиции и здесь не принимает прямого дополнения. Could die out — возможность, не утверждение, что вид уже вымер. Форма на -ing: dying out.",
        "prompt": "Some species could die ___. — Некоторые виды могут вымереть; дополните die out.",
        "answers": [
          "out"
        ]
      },
      {
        "id": "expression-environment-phase-out",
        "text": "phase out",
        "ru": "постепенно прекратить использование или выпуск",
        "example": [
          "The club is phasing out disposable cups.",
          "Клуб постепенно отказывается от одноразовых стаканчиков."
        ],
        "note": "Phase out подчёркивает поэтапное прекращение. Phase them out — с местоимением внутри; cups are being phased out — текущий процесс в пассиве, не обязательно уже завершённый.",
        "prompt": "Disposable cups are being phased ___. — От одноразовых стаканчиков постепенно отказываются.",
        "answers": [
          "out"
        ]
      },
      {
        "id": "expression-environment-make-difference",
        "text": "make a difference",
        "ru": "оказать влияние; изменить ситуацию",
        "example": [
          "Restoring this habitat can make a difference to local wildlife.",
          "Восстановление этого места обитания может помочь местной дикой природе."
        ],
        "note": "В этом положительном контексте — помочь изменить ситуацию. Make a difference to something/someone; нейтрально: have an effect on. Не обещает решить все проблемы сразу.",
        "prompt": "This change can make a ___. — Это изменение может повлиять на ситуацию; дополните make a difference.",
        "answers": [
          "difference"
        ]
      },
      {
        "id": "expression-environment-do-bit",
        "text": "do your bit",
        "ru": "внести свой вклад в общее дело",
        "example": [
          "Everyone can do their bit to keep the river clean.",
          "Каждый может внести свой вклад в чистоту реки."
        ],
        "note": "Разговорный оборот о посильном вкладе в общую задачу. Притяжательное слово зависит от человека: I do my bit, you do your bit. Нейтрально: contribute / help.",
        "prompt": "I want to do ___ bit. — Я хочу внести свой вклад; впишите притяжательное слово к I.",
        "answers": [
          "my"
        ]
      },
      {
        "id": "expression-environment-long-run",
        "text": "in the long run",
        "ru": "в долгосрочной перспективе; со временем",
        "example": [
          "In the long run, restoring the wetland could help local wildlife.",
          "В долгосрочной перспективе восстановление водно-болотного угодья могло бы помочь местной дикой природе."
        ],
        "note": "О более отдалённом результате; нейтрально: over a longer period. Это не физический бег. In the short run — в краткосрочной перспективе; сроки должны быть ясны из контекста.",
        "prompt": "In the long ___, the change could help. — В долгосрочной перспективе изменение могло бы помочь; дополните оборот.",
        "answers": [
          "run"
        ]
      },
      {
        "id": "expression-environment-drop-ocean",
        "text": "a drop in the ocean",
        "ru": "капля в море; очень малая часть необходимого",
        "example": [
          "One bag of litter was a drop in the ocean compared with what remained.",
          "Один мешок мусора был каплей в море по сравнению с тем, что ещё оставалось."
        ],
        "note": "Британская идиома о малом масштабе по сравнению с потребностью. В американском английском часто a drop in the bucket. Нейтрально: a very small amount compared with what is needed; это не буквально нулевой вклад.",
        "prompt": "It is a drop in the ___. — Это капля в море; допустимы изученные британский и американский варианты.",
        "answers": [
          "ocean",
          "bucket"
        ]
      }
    ],
    "rolePlay": {
      "title": "Диалог: что меняется в речном парке",
      "task": "Прочитайте разговор по ролям. В своей версии замените парк другим местом, назовите исполнителя через by и различите текущий процесс и завершённый результат. Используйте endangered, do your bit и in the long run. Это самостоятельная речевая тренировка: текстовая практика не оценивает устную речь автоматически.",
      "dialogue": [
        [
          "Mia: What is being done to protect the wildlife here?",
          "Мия: Что здесь делают для охраны дикой природы?"
        ],
        [
          "Leo: The river habitat is being restored by local volunteers.",
          "Лео: Местные волонтёры сейчас восстанавливают среду обитания у реки."
        ],
        [
          "Mia: The sign says one species is endangered. Has it already died out?",
          "Мия: На табличке сказано, что один вид под угрозой исчезновения. Он уже вымер?"
        ],
        [
          "Leo: No. Endangered means it is at risk; extinct means it has died out.",
          "Лео: Нет. Endangered означает, что вид под угрозой; extinct — что он вымер."
        ],
        [
          "Mia: I would like to do my bit. Can I join the litter collection this weekend?",
          "Мия: Я хотела бы внести свой вклад. Можно присоединиться к сбору мусора в эти выходные?"
        ],
        [
          "Leo: Yes. In the long run, regular work like this can make a difference.",
          "Лео: Да. В долгосрочной перспективе такая регулярная работа может изменить ситуацию."
        ]
      ]
    },
    "situations": [
      {
        "id": "environment-species-number",
        "type": "choice",
        "prompt": "Речь о нескольких видах. Выберите правильное согласование.",
        "options": [
          "Several species is endangered.",
          "Several species are endangered.",
          "Several specie are endangered."
        ],
        "answer": "Several species are endangered.",
        "explanation": "Species имеет одинаковую форму в единственном и множественном числе. Several задаёт множественное число, поэтому are."
      },
      {
        "id": "environment-phase-progress",
        "type": "choice",
        "prompt": "“Disposable cups are being phased out.” Что подтверждено предложением?",
        "options": [
          "Использование стаканчиков уже полностью прекращено.",
          "Использование стаканчиков увеличивается.",
          "Постепенный отказ от стаканчиков идёт сейчас."
        ],
        "answer": "Постепенный отказ от стаканчиков идёт сейчас.",
        "explanation": "Are being + причастие — процесс в пассиве. Have been phased out описывало бы завершённое прекращение к настоящему моменту."
      },
      {
        "id": "environment-restoration-agent",
        "type": "order",
        "prompt": "Соберите: «Местные волонтёры сейчас восстанавливают среду обитания». Начните с The habitat и используйте пассив.",
        "tokens": [
          "volunteers.",
          "being",
          "The",
          "by",
          "restored",
          "habitat",
          "local",
          "is"
        ],
        "answer": "The habitat is being restored by local volunteers.",
        "explanation": "Объект действия The habitat становится подлежащим. Is being restored — текущий процесс; by local volunteers называет исполнителя."
      },
      {
        "id": "environment-endangered-extinct",
        "type": "choice",
        "prompt": "В отчёте сказано: “This species is endangered.” Как передать смысл без усиления?",
        "options": [
          "Этот вид находится под угрозой исчезновения.",
          "Этот вид уже вымер.",
          "Этому виду ничего не угрожает."
        ],
        "answer": "Этот вид находится под угрозой исчезновения.",
        "explanation": "Endangered — под угрозой, extinct — уже вымерший. Нельзя заменять риск завершённым результатом."
      }
    ]
  }
];
