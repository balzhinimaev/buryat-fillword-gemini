import type { ExpressionTopic } from './expressions';

// Original teaching material; editorial references: docs/space-content-20261211.md.
export const spaceTopics: ExpressionTopic[] = [
  {
    "id": "space-observation",
    "chapter": "en-23",
    "title": "Космос: наблюдения и образные выражения",
    "body": "Telescope — телескоп; смотреть в него — look through a telescope. Planet — планета, не звезда. Constellation — созвездие: видимый с Земли рисунок звёзд; они не обязательно находятся близко друг к другу. Galaxy — галактика, огромная система звёзд, газа и пыли, связанных гравитацией. The Milky Way — Млечный Путь, наша галактика. Comet — комета, небольшое тело из льда, пыли и каменистого материала, которое движется вокруг Солнца и может образовывать хвост при приближении к нему. Meteor в астрономическом описании — метеор, световой след при входе космического вещества в атмосферу; разговорное shooting star не означает настоящую падающую звезду. Meteoroid — само небольшое тело в космосе, а meteorite — его фрагмент, достигший поверхности. Комета и метеор — не одно и то же.\n\nRocket — ракета; astronaut — космонавт, человек, подготовленный к космическим полётам. Satellite — спутник: он может быть естественным (the Moon) или искусственным (a weather satellite). Orbit здесь — существительное «орбита»; to orbit — глагол «обращаться по орбите». Gravity — притяжение между телами; в этом значении слово неисчисляемое. Невесомость на орбите не означает отсутствия гравитации: корабль и люди в нём находятся в свободном падении. Eclipse — затмение; a lunar eclipse — лунное затмение, a solar eclipse — солнечное. Термины служат дополнительным расширением темы, а не обязательным списком B1.\n\nLook up at something — поднять взгляд на что-либо: look up at the stars / look up at them. Это не то же самое, что look a word up («найти слово в справочнике»): здесь at вводит объект взгляда, а up задаёт направление. With the naked eye — невооружённым глазом, без телескопа или другого увеличивающего прибора: видимость зависит от объекта и условий. In orbit — на орбите, без артикля в этом сочетании; in orbit around Earth — на орбите вокруг Земли. Count down — вести обратный отсчёт: count down from ten to zero. Существительное countdown пишется слитно. После can и might идёт начальная форма без to: We can see Jupiter; we might see a meteor. Can здесь сообщает о возможности наблюдения, а might — о неуверенном предположении; это не гарантия и не точный процент.\n\nOver the moon — разговорное «на седьмом небе от счастья»: I was over the moon when I saw Saturn. Нейтрально: very happy / delighted. Out of this world — разговорное «потрясающий, необыкновенно хороший»: The view was out of this world; нейтрально amazing / excellent. Эти выражения описывают эмоции и оценку, а не реальный полёт или внеземное происхождение. Уже знакомое once in a blue moon означает «крайне редко», а не счастье и не точный астрономический интервал; его карточка не дублируется.",
    "items": [
      {
        "id": "expression-space-look-up",
        "text": "look up at",
        "ru": "поднять взгляд на",
        "example": [
          "Look up at the stars above the trees.",
          "Поднимите взгляд на звёзды над деревьями."
        ],
        "note": "Look up at + предмет взгляда: look up at them. Здесь up — направление, at вводит объект; это не поиск сведений в справочнике.",
        "prompt": "Look up ___ the stars. — Поднимите взгляд на звёзды; впишите предлог.",
        "answers": [
          "at"
        ]
      },
      {
        "id": "expression-space-naked-eye",
        "text": "with the naked eye",
        "ru": "невооружённым глазом",
        "example": [
          "We can see Jupiter with the naked eye tonight.",
          "Сегодня вечером мы можем увидеть Юпитер невооружённым глазом."
        ],
        "note": "With the naked eye — без телескопа или другого увеличивающего прибора; the входит в сочетание. Пример описывает конкретные условия, а не обещает постоянную видимость.",
        "prompt": "We can see Jupiter with the ___ eye. — Мы видим Юпитер без телескопа; дополните with the naked eye.",
        "answers": [
          "naked"
        ]
      },
      {
        "id": "expression-space-in-orbit",
        "text": "in orbit",
        "ru": "на орбите",
        "example": [
          "The satellite is in orbit around Earth.",
          "Спутник находится на орбите вокруг Земли."
        ],
        "note": "In orbit — устойчивое сочетание без артикля. Around вводит тело, вокруг которого движется спутник. Это не означает отсутствие гравитации.",
        "prompt": "The satellite is ___ orbit around Earth. — Спутник на орбите вокруг Земли; впишите предлог.",
        "answers": [
          "in"
        ]
      },
      {
        "id": "expression-space-count-down",
        "text": "count down",
        "ru": "вести обратный отсчёт",
        "example": [
          "The team counted down from ten to zero.",
          "Команда вела обратный отсчёт от десяти до нуля."
        ],
        "note": "Count down — глагол из двух слов, countdown — существительное. Направление задают from ten to zero; прошедшая форма counted down.",
        "prompt": "The team counted ___ from ten to zero. — Команда вела обратный отсчёт; дополните count down.",
        "answers": [
          "down"
        ]
      },
      {
        "id": "expression-space-over-moon",
        "text": "over the moon",
        "ru": "на седьмом небе от счастья",
        "example": [
          "I was over the moon when I saw Saturn through the telescope.",
          "Я был на седьмом небе от счастья, когда увидел Сатурн в телескоп."
        ],
        "note": "Разговорная идиома выражает сильную радость, а не положение в космосе. Нейтрально: very happy / delighted. Не путайте с once in a blue moon — крайне редко.",
        "prompt": "I was over the ___. — Я был на седьмом небе от счастья; дополните over the moon.",
        "answers": [
          "moon"
        ]
      },
      {
        "id": "expression-space-out-world",
        "text": "out of this world",
        "ru": "потрясающий; необыкновенно хороший",
        "example": [
          "The view through the telescope was out of this world.",
          "Вид в телескоп был потрясающим."
        ],
        "note": "Разговорная восторженная оценка: amazing / excellent. Идиома не утверждает, что вещь или впечатление буквально имеют внеземное происхождение.",
        "prompt": "The view was out of this ___. — Вид был потрясающим; дополните out of this world.",
        "answers": [
          "world"
        ]
      }
    ],
    "rolePlay": {
      "title": "Диалог: вечер у телескопа",
      "task": "Прочитайте разговор по ролям. В своей версии замените планету, скажите, что видно без прибора, и используйте might для возможного, но не гарантированного наблюдения. Завершите одной образной оценкой и её нейтральным вариантом. Это самостоятельная речевая практика без автоматической оценки произношения.",
      "dialogue": [
        [
          "Mira: Can we see Jupiter with the naked eye tonight?",
          "Мира: Сегодня вечером мы можем увидеть Юпитер невооружённым глазом?"
        ],
        [
          "Sam: Yes. Look up at that bright point above the trees.",
          "Сэм: Да. Подними взгляд на ту яркую точку над деревьями."
        ],
        [
          "Mira: Can we use the telescope to see more detail?",
          "Мира: Можно посмотреть в телескоп, чтобы увидеть больше деталей?"
        ],
        [
          "Sam: Of course. Later, we might see a meteor, but I cannot promise that.",
          "Сэм: Конечно. Позже мы, возможно, увидим метеор, но я не могу этого обещать."
        ],
        [
          "Mira: I was over the moon when I saw Saturn here last week.",
          "Мира: Я была на седьмом небе от счастья, когда на прошлой неделе увидела здесь Сатурн."
        ],
        [
          "Sam: So was I. The view was out of this world.",
          "Сэм: Я тоже. Вид был потрясающим."
        ]
      ]
    },
    "situations": [
      {
        "id": "space-might-observation",
        "type": "choice",
        "prompt": "В диалоге Сэм говорит: We might see a meteor. Что он сообщает?",
        "options": [
          "Наблюдение возможно, но не гарантировано.",
          "Метеор обязательно появится.",
          "Метеор уже упал на поверхность."
        ],
        "answer": "Наблюдение возможно, но не гарантировано.",
        "explanation": "Might выражает возможность, а не обещание. Сэм прямо добавляет, что не может этого гарантировать. Meteor не означает найденный на земле meteorite."
      },
      {
        "id": "space-moon-meaning",
        "type": "choice",
        "prompt": "Мира говорит: I was over the moon when I saw Saturn. Что она имеет в виду?",
        "options": [
          "Она находилась над поверхностью Луны.",
          "Она была очень рада.",
          "Она видела Сатурн крайне редко."
        ],
        "answer": "Она была очень рада.",
        "explanation": "Over the moon — очень счастливый. Once in a blue moon означает «крайне редко»; это другая идиома. Здесь Мира наблюдала Сатурн с Земли."
      },
      {
        "id": "space-lookup-context",
        "type": "choice",
        "prompt": "Вы просите человека поднять взгляд на звёзды, а не найти сведения о них в справочнике. Выберите точную реплику.",
        "options": [
          "Look the stars up.",
          "Look up at the stars.",
          "Look up the word stars."
        ],
        "answer": "Look up at the stars.",
        "explanation": "Look up at задаёт направление взгляда и его объект. Look something up означает поиск сведений; look up the word — поиск слова."
      },
      {
        "id": "space-might-order",
        "type": "order",
        "prompt": "Соберите «Сегодня вечером мы, возможно, увидим метеор». Используйте might.",
        "tokens": [
          "tonight.",
          "meteor",
          "We",
          "see",
          "a",
          "might"
        ],
        "answer": "We might see a meteor tonight.",
        "explanation": "После модального might нужна начальная форма see без to и без -s. A meteor — один метеор; tonight задаёт время."
      }
    ]
  }
];
