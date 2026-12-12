import type { ExpressionTopic } from './expressions';

// Original teaching material; editorial references: docs/size-content-20261212.md.
export const sizeTopics: ExpressionTopic[] = [
  {
    "id": "size-space",
    "chapter": "en-10",
    "title": "Размеры и пространство: измерения, сравнения и идиомы",
    "body": "Big и small дают общую оценку размера. Чтобы сравнить предметы и понять, поместится ли вещь на полке, нужны точные измерения и описание свободного места. Эта тема — дополнительная практика B1–B2 с русскими пояснениями, а не обязательный словарь уровня. Уже знакомое capacity означает вместимость: The tank has a capacity of twenty litres.\n\nWidth — ширина, length — длина, height — высота, depth — глубина. Например: Check the width and height of the doorway before moving the wardrobe. Для шкафа depth обычно измеряется от передней стороны к задней, для водоёма — от поверхности ко дну; ось измерения зависит от предмета. Length может описывать и длительность: the length of a lesson. Вопрос о расстоянии от одного края до другого: What is its width? О глубине: How deep is it? Сопоставьте существительные и прилагательные: width — wide, length — long, height — high, depth — deep. Человек обычно tall, а не high: How tall are you?\n\nПосле числа и единицы измерения ставим прилагательное: The shelf is eighty centimetres wide. Здесь centimetres во множественном числе. Перед существительным в составном определении единица остаётся в единственном числе: an eighty-centimetre-wide shelf. Британские metre/centimetre и американские meter/centimeter отличаются написанием, но не величиной единицы. В ширине, высоте и глубине не меняйте единицы местами и указывайте, какую сторону измеряете.\n\nShallow — неглубокий, мелкий: a shallow bowl, a shallow pond. Narrow — узкий: a narrow corridor. Это разные характеристики: миска может быть широкой и неглубокой, а проход — узким и высоким. Сравнение: shallower, narrower; a shallower bowl, a narrower doorway. Small не сообщает, какое именно измерение мало. В карточках shallow и narrow описывают физический размер; переносные значения зависят от контекста.\n\nSpacious — просторный, с большим количеством свободного места: a spacious kitchen. Cramped — тесный, где мало места для движения: The room felt cramped with two desks in it. Даже большая комната может стать тесной после расстановки мебели. Bulky — громоздкий, занимающий много места или неудобный для переноски: a bulky suitcase. Это не обязательно тяжёлый: a bulky but lightweight box. Compact — компактный, занимающий мало места благодаря близкому или удобному расположению частей: a compact desk. Он не обязательно самый маленький по каждому измерению. Сравните: more spacious, more cramped, bulkier, more compact.\n\nEnormous — огромный, tiny — крошечный. Эти слова усиливают оценку размера: an enormous hall, a tiny drawer. Их значение зависит от того, с чем мы сравниваем предмет; это не точные единицы измерения. Обычные усилители: absolutely enormous, really tiny. Чтобы сообщить размеры без оценочных слов, используйте число и единицу: The drawer is ten centimetres deep. Enough ставится после прилагательного, но перед существительным: wide enough, enough space. Too narrow значит «слишком узкий для данной цели», а не просто «очень узкий».\n\nMake room for — освободить или выделить место для кого-либо или чего-либо: We moved a chair to make room for the new desk. Room здесь неисчисляемое «место», не отдельная комната: make room, не make a room. В буквальном a room — «комната» артикль уместен. Уже знакомое take up здесь можно повторить в другом значении: The old desk takes up too much space — старый стол занимает слишком много места. В спортивной теме take up jogging означало начать заниматься бегом; контекст помогает выбрать нужное значение.\n\nFill up — наполнить до полного объёма или наполниться: Please fill the bottle up with water; The room filled up quickly. Существительное можно поставить до или после up: fill up the bottle / fill the bottle up. Местоимение стоит внутри: fill it up, не fill up it. Не путайте с fill in a form — заполнить анкету. Elbow room — место, чтобы свободно двигаться: There is not enough elbow room at this desk. Буквально локти помогают представить тесноту, но выражение не задаёт точного расстояния. Возможен и переносный смысл свободы действий.\n\nA tight squeeze — ситуация, когда кто-то или что-то едва помещается: Getting the wardrobe through the doorway will be a tight squeeze. Это не «крепкое объятие» в данном контексте. Room for manoeuvre — возможность изменить план или выбрать способ действия: The deadline leaves us little room for manoeuvre. Здесь речь о свободе решений, а не о площади комнаты. В американском написании — room for maneuver. In a nutshell — вкратце, в двух словах: In a nutshell, we need a smaller desk. Идиома просит или даёт краткое изложение главного, а не буквальное помещение вещей в ореховую скорлупу.\n\nПрочитайте диалог о выборе стола для общей комнаты. Назовите измерение, объясните, почему старый стол неудобен, и предложите более компактный вариант. В своей версии измените предмет и размеры. В заданиях с пропуском вводите только недостающее слово.",
    "items": [
      {
        "id": "expression-size-make-room",
        "text": "make room for",
        "ru": "освободить; выделить место для",
        "example": [
          "We moved a chair to make room for the new desk.",
          "Мы передвинули стул, чтобы освободить место для нового стола."
        ],
        "note": "Room в значении «место» неисчисляемое: make room for, без a. Make — made — made.",
        "prompt": "We moved a chair to make ___ for the new desk. — Мы передвинули стул, чтобы освободить место для нового стола.",
        "answers": [
          "room"
        ]
      },
      {
        "id": "expression-size-fill-up",
        "text": "fill up",
        "ru": "наполнить до полного объёма; наполниться",
        "example": [
          "Please fill the bottle up with water.",
          "Пожалуйста, наполни бутылку водой."
        ],
        "note": "Fill up the bottle / fill the bottle up; с местоимением только fill it up. With указывает, чем наполняют.",
        "prompt": "Please fill the bottle ___ with water. — Пожалуйста, наполни бутылку водой до полного объёма.",
        "answers": [
          "up"
        ]
      },
      {
        "id": "expression-size-elbow-room",
        "text": "elbow room",
        "ru": "место для свободного движения; простор",
        "example": [
          "There is not enough elbow room at this desk.",
          "За этим столом недостаточно места, чтобы свободно двигаться."
        ],
        "note": "Неисчисляемое сочетание без a. Может также обозначать свободу действий; не точная мера расстояния.",
        "prompt": "There is not enough ___ room at this desk. — За этим столом не развернуться. Дополните устойчивое выражение.",
        "answers": [
          "elbow"
        ]
      },
      {
        "id": "expression-size-tight-squeeze",
        "text": "a tight squeeze",
        "ru": "едва хватает места; с трудом помещается",
        "example": [
          "Getting the wardrobe through the doorway will be a tight squeeze.",
          "Шкаф с трудом пройдёт через дверной проём."
        ],
        "note": "Здесь squeeze — теснота, не объятие. A tight squeeze описывает, как трудно вместиться или протиснуться.",
        "prompt": "Getting the wardrobe through the doorway will be a tight ___. — Шкаф с трудом пройдёт через дверной проём.",
        "answers": [
          "squeeze"
        ]
      },
      {
        "id": "expression-size-manoeuvre",
        "text": "room for manoeuvre",
        "ru": "свобода действий; возможность для манёвра",
        "example": [
          "The deadline leaves us little room for manoeuvre.",
          "Крайний срок оставляет нам мало свободы действий."
        ],
        "note": "BrE manoeuvre, AmE maneuver. Здесь room неисчисляемое; речь о выборе действий, а не о комнате.",
        "prompt": "The deadline leaves us little room for ___. — Крайний срок оставляет нам мало возможности для манёвра. Допустимо британское или американское написание.",
        "answers": [
          "manoeuvre",
          "maneuver"
        ]
      },
      {
        "id": "expression-size-nutshell",
        "text": "in a nutshell",
        "ru": "вкратце; в двух словах",
        "example": [
          "In a nutshell, we need a smaller desk.",
          "В двух словах, нам нужен стол поменьше."
        ],
        "note": "Идиома вводит краткое изложение главного. В сочетании сохраняется артикль a.",
        "prompt": "In a ___, we need a smaller desk. — В двух словах, нам нужен стол поменьше.",
        "answers": [
          "nutshell"
        ]
      }
    ],
    "rolePlay": {
      "title": "Диалог: стол для общей комнаты",
      "task": "Прочитайте по ролям. В своей версии замените предмет мебели и его размеры, объясните неудобство и предложите решение. Используйте одно сравнение и одно устойчивое выражение. Это самостоятельная речевая практика без автоматической оценки произношения.",
      "dialogue": [
        [
          "Lena: This desk is too bulky. The room feels cramped with it beside the sofa.",
          "Лена: Этот стол слишком громоздкий. Из-за него рядом с диваном в комнате тесно."
        ],
        [
          "Noah: Let us check its width first. It is one hundred and forty centimetres wide.",
          "Ноа: Давай сначала проверим его ширину. Она составляет сто сорок сантиметров."
        ],
        [
          "Lena: This compact model is only one hundred centimetres wide. Is its drawer deep enough for our folders?",
          "Лена: Эта компактная модель всего сто сантиметров в ширину. Достаточно ли глубокий у неё ящик для наших папок?"
        ],
        [
          "Noah: Yes, I checked. We can move the lamp to make room for it.",
          "Ноа: Да, я проверил. Мы можем передвинуть лампу, чтобы освободить для него место."
        ],
        [
          "Lena: Good. Then we will have more elbow room when we work together.",
          "Лена: Хорошо. Тогда у нас будет больше места для движения, когда мы работаем вместе."
        ],
        [
          "Noah: In a nutshell, the smaller desk will suit us better. Let us check the price next.",
          "Ноа: В двух словах, стол поменьше подойдёт нам лучше. Давай теперь посмотрим цену."
        ]
      ]
    },
    "situations": [
      {
        "id": "size-shallow-meaning",
        "type": "choice",
        "prompt": "У миски небольшое расстояние от края до дна, но она широкая. Как описать именно небольшую глубину?",
        "options": [
          "shallow",
          "narrow",
          "bulky"
        ],
        "answer": "shallow",
        "explanation": "Shallow описывает небольшую глубину. Narrow — небольшую ширину; bulky — громоздкость. Широкая миска может быть неглубокой."
      },
      {
        "id": "size-room-meaning",
        "type": "choice",
        "prompt": "“The deadline leaves us little room for manoeuvre.” Что означает выражение в этом предложении?",
        "options": [
          "Рабочая комната слишком маленькая.",
          "Крайний срок ограничивает возможность менять план.",
          "В комнате осталось мало мебели."
        ],
        "answer": "Крайний срок ограничивает возможность менять план.",
        "explanation": "Room for manoeuvre — свобода выбора действий. Здесь ограничивает срок, а не площадь помещения. AmE: maneuver."
      },
      {
        "id": "size-dialogue-width",
        "type": "choice",
        "prompt": "Чем новая модель стола в диалоге отличается по ширине от старой?",
        "options": [
          "Она на 40 сантиметров шире.",
          "Оба стола одинаковой ширины.",
          "Она на 40 сантиметров уже."
        ],
        "answer": "Она на 40 сантиметров уже.",
        "explanation": "Старый стол — 140 сантиметров, новый — 100. Новый стол на 40 сантиметров уже: forty centimetres narrower."
      },
      {
        "id": "size-fill-order",
        "type": "order",
        "prompt": "Соберите просьбу «Пожалуйста, наполни её водой» (it — бутылка).",
        "tokens": [
          "water.",
          "up",
          "Please",
          "with",
          "it",
          "fill"
        ],
        "answer": "Please fill it up with water.",
        "explanation": "В fill up местоимение it ставится между глаголом и up. With water указывает, чем наполнить бутылку."
      }
    ]
  }
];
