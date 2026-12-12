import type { ExpressionTopic } from './expressions';

// Original teaching material; editorial references: docs/maths-content-20261212.md.
export const mathsTopics: ExpressionTopic[] = [
  {
    "id": "maths-geometry",
    "chapter": "en-24",
    "title": "Математика и геометрия: от дробей до идиом",
    "body": "В этой теме объясняем простые расчёты и различаем буквальные и переносные значения. Mathematics — математика; в британском английском обычно maths, в американском — math. Несмотря на конечную -s, maths согласуется с глаголом в единственном числе: Maths is useful. Новые термины — дополнительная тематическая лексика B1, а идиомы — практика B1–B2, не обязательный перечень слов для уровня.\n\nTriangle — треугольник: a triangle has three sides. Square — квадрат, фигура с четырьмя равными сторонами и четырьмя прямыми углами. В другом контексте square может означать городскую площадь; здесь речь о геометрии. Rectangle — прямоугольник: противоположные стороны равны, все четыре угла прямые. В математическом определении квадрат — частный случай прямоугольника, поэтому не утверждайте, что у любого rectangle соседние стороны обязательно разной длины. Circle переводят как окружность или круг в зависимости от контекста: draw a circle — нарисуйте окружность; colour in the circle — закрасьте круг. Для самой границы можно уточнить the circumference.\n\nRadius — радиус: отрезок от центра окружности до её точки или его длина. Diameter — диаметр: отрезок между двумя точками окружности, проходящий через центр, или его длина. The radius is three centimetres, so the diameter is six centimetres — радиус равен трём сантиметрам, значит, диаметр равен шести. Диаметр вдвое больше радиуса, а не наоборот. Множественное число radius — radii или radiuses; у diameter обычное diameters. Centimetre — британское написание, centimeter — американское.\n\nFraction — обыкновенная дробь, например 3/4. Numerator — числитель над чертой, denominator — знаменатель под чертой: in three quarters, the numerator is three and the denominator is four. В такой записи знаменатель не может равняться нулю. Читаем 1/2 как one half, 1/3 — one third, 2/3 — two thirds, 3/4 — three quarters или three fourths. При числителе больше единицы название доли обычно во множественном числе. Decimal здесь существительное «десятичная дробь»: 0.75 is a decimal. В английской записи используется decimal point — десятичная точка: 0.75 можно прочитать zero point seven five; цифры после точки называем по отдельности. В русском тексте то же число обычно записывается 0,75. A fraction of вне расчёта часто означает лишь небольшую часть: a fraction of the cost — малая часть стоимости. Это не обещание конкретного процента скидки.\n\nQuotient — частное, результат деления: the quotient of twelve and three is four. Equation — математическое равенство, часто уравнение с неизвестным: solve the equation x + 3 = 7 — решите уравнение, x равно 4. Знак = читаем equals или is equal to. Two plus three equals five. Не путайте equation с выражением без знака равенства, например x + 3. Слово quotient не обозначает ни числитель, ни знаменатель.\n\nAdd up — складывать числа: add up the prices / add the prices up. С местоимением только add them up. Ещё add up означает «сходиться, выглядеть правдоподобно»: His story does not add up — в его рассказе что-то не сходится. Это может быть несоответствие фактов, а не арифметическая ошибка. Round up — округлять вверх, round down — округлять вниз; обязательно уточняйте разряд: round 4.2 up to the next whole number — получить 5; round 4.8 down to the previous whole number — получить 4. Это заданное направление, а не обычное округление до ближайшего числа: round 4.2 to the nearest whole number даёт 4. Также round the number up / round it up; round the number down / round it down. В других контекстах round up может означать собрать людей или животных, но здесь считаем.\n\nBack to square one — снова в исходной точке, начинать заново после неудачи: The design failed the test, so we are back to square one. Это не требование нарисовать квадрат и не просто небольшая правка; нейтрально: start again from the beginning. Put two and two together — сопоставить известные факты и догадаться: I saw the wet umbrellas and put two and two together: it was raining outside. Идиома не о сложении 2 + 2; догадка может требовать проверки. Формы put — put — put. Нейтральная замена: work out what happened from the clues.\n\nПрочитайте диалог о деталях для макета. Объясните, почему для 4.2 метра материала нужно купить пять метров, а не четыре, и назовите радиус и диаметр круглой детали. В заданиях с пропуском вписывайте только недостающее слово. Затем расскажите о своём простом расчёте и отдельно приведите пример идиомы, не связанный с математикой.",
    "items": [
      {
        "id": "expression-maths-add-up",
        "text": "add up",
        "ru": "складывать; сходиться, выглядеть правдоподобно",
        "example": [
          "The prices are on the list. Could you add them up?",
          "Цены указаны в списке. Не могли бы вы их сложить?"
        ],
        "note": "Add the prices up / add up the prices, но add them up. His story does not add up — в рассказе что-то не сходится: переносное значение.",
        "prompt": "Could you add these prices ___? — Дополните просьбу сложить цены.",
        "answers": [
          "up"
        ]
      },
      {
        "id": "expression-maths-round-up",
        "text": "round up",
        "ru": "округлять вверх",
        "example": [
          "Round 4.2 up to the next whole number: five.",
          "Округлите 4,2 вверх до следующего целого числа: пяти."
        ],
        "note": "Направление задано явно: вверх до целого. Это не округление до ближайшего числа, которое для 4.2 даёт 4. Round it up, не round up it.",
        "prompt": "Round 4.2 ___ to the next whole number to get 5. — Округлите вверх.",
        "answers": [
          "up"
        ]
      },
      {
        "id": "expression-maths-round-down",
        "text": "round down",
        "ru": "округлять вниз",
        "example": [
          "Round 4.8 down to the previous whole number: four.",
          "Округлите 4,8 вниз до предыдущего целого числа: четырёх."
        ],
        "note": "Вниз до целого: 4.8 становится 4. Уточняйте разряд; round it down — местоимение между глаголом и частицей.",
        "prompt": "Round 4.8 ___ to the previous whole number to get 4. — Округлите вниз.",
        "answers": [
          "down"
        ]
      },
      {
        "id": "expression-maths-fraction-of",
        "text": "a fraction of",
        "ru": "лишь малая часть чего-либо",
        "example": [
          "The model cost a fraction of the price of the full-size machine.",
          "Макет обошёлся лишь в малую часть цены полноразмерной машины."
        ],
        "note": "В этом употреблении fraction — малая часть; выражение не задаёт точную долю или процент. В математике a fraction — дробь.",
        "prompt": "The model cost a ___ of the price of the full-size machine. — Лишь малую часть цены.",
        "answers": [
          "fraction"
        ]
      },
      {
        "id": "expression-maths-square-one",
        "text": "back to square one",
        "ru": "снова в исходной точке; начинать заново",
        "example": [
          "The design failed the test, so we are back to square one.",
          "Конструкция не прошла проверку, поэтому мы снова начинаем с нуля."
        ],
        "note": "Идиома о возвращении к началу после неудачи. Square здесь часть устойчивого образа, а не фигура, которую надо начертить.",
        "prompt": "The plan failed. We are back to square ___. — Дополните идиому о возвращении к началу.",
        "answers": [
          "one"
        ]
      },
      {
        "id": "expression-maths-two-together",
        "text": "put two and two together",
        "ru": "сопоставить факты и догадаться",
        "example": [
          "I saw the wet umbrellas and put two and two together: it was raining outside.",
          "Я увидел мокрые зонты, сопоставил факты и догадался: на улице идёт дождь."
        ],
        "note": "Переносное значение: сделать вывод по известным фактам. Это не вычисление 2 + 2 и не гарантия верной догадки. Put — put — put.",
        "prompt": "I put two and two ___ and guessed what had happened. — Я сопоставил факты и догадался.",
        "answers": [
          "together"
        ]
      }
    ],
    "rolePlay": {
      "title": "Диалог: рассчитываем материалы для макета",
      "task": "Прочитайте по ролям. В своей версии измените радиус и длину материала; назовите новый диаметр и объясните округление. Затем придумайте ситуацию для back to square one вне математики. Это самостоятельная речевая практика без автоматической оценки произношения.",
      "dialogue": [
        [
          "Maya: The model needs a circle with a radius of three centimetres. What is its diameter?",
          "Майя: Для макета нужен круг радиусом три сантиметра. Какой у него диаметр?"
        ],
        [
          "Leo: Six centimetres. We also need a rectangle and two triangles. Could you add up the prices?",
          "Лео: Шесть сантиметров. Ещё нам нужны прямоугольник и два треугольника. Можешь сложить цены?"
        ],
        [
          "Maya: Of course. The strip is sold in whole metres. We need 4.2 metres, so should we buy four?",
          "Майя: Конечно. Полосу продают целыми метрами. Нам нужно 4,2 метра, значит, купим четыре?"
        ],
        [
          "Leo: No, round it up to five. Four metres would not be enough.",
          "Лео: Нет, округли вверх до пяти. Четырёх метров не хватит."
        ],
        [
          "Maya: I see. This model will cost a fraction of the price of a full-size version.",
          "Майя: Понятно. Этот макет обойдётся лишь в малую часть цены полноразмерного варианта."
        ],
        [
          "Leo: Yes. Let us test the design before we buy more materials. If it fails completely, we will be back to square one.",
          "Лео: Да. Давай проверим конструкцию, прежде чем покупать ещё материалы. Если она окажется совсем неудачной, придётся начинать заново."
        ]
      ]
    },
    "situations": [
      {
        "id": "maths-fraction-parts",
        "type": "choice",
        "prompt": "В дроби 3/4 какие числа называются numerator и denominator?",
        "options": [
          "Numerator: 4; denominator: 3.",
          "Numerator: 3; denominator: 4.",
          "Numerator: 3; denominator: 0."
        ],
        "answer": "Numerator: 3; denominator: 4.",
        "explanation": "Numerator — числитель над чертой, denominator — знаменатель под чертой. В 3/4 это 3 и 4; знаменатель обыкновенной дроби не равен нулю."
      },
      {
        "id": "maths-dialogue-rounding",
        "type": "choice",
        "prompt": "Почему в диалоге Лео предлагает купить пять метров полосы при потребности 4.2 метра?",
        "options": [
          "4.2 всегда округляется до ближайшего целого 5.",
          "Четырёх метров хватит, потому что 4.2 меньше 4.",
          "Полосу продают целыми метрами; нужно округлить вверх, чтобы материала хватило."
        ],
        "answer": "Полосу продают целыми метрами; нужно округлить вверх, чтобы материала хватило.",
        "explanation": "Round up задаёт направление вверх. При округлении 4.2 до ближайшего целого получилось бы 4, но в этой покупке четыре метра не покрывают потребность 4.2 метра."
      },
      {
        "id": "maths-idiom-inference",
        "type": "choice",
        "prompt": "Какое предложение использует put two and two together переносно?",
        "options": [
          "I saw the wet umbrellas and put two and two together: it was raining outside.",
          "Two plus two equals four.",
          "The numerator is two and the denominator is four."
        ],
        "answer": "I saw the wet umbrellas and put two and two together: it was raining outside.",
        "explanation": "Мокрые зонты — подсказка, по которой говорящий делает вывод о дожде. Идиома означает сопоставить факты, а не выполнить сложение или назвать части дроби."
      },
      {
        "id": "maths-pronoun-order",
        "type": "order",
        "prompt": "Соберите просьбу «Не могли бы вы их сложить?», заменив the prices местоимением them.",
        "tokens": [
          "up?",
          "them",
          "Could",
          "add",
          "you"
        ],
        "answer": "Could you add them up?",
        "explanation": "В вопросе Could стоит перед you. У разделяемого add up местоимение them обязательно между глаголом и частицей: add them up."
      }
    ]
  }
];
