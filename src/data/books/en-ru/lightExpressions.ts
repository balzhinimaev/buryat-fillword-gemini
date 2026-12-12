import type { ExpressionTopic } from './expressions';

// Original teaching material; editorial references: docs/light-content-20261212.md.
export const lightTopics: ExpressionTopic[] = [
  {
    "id": "light-visibility",
    "chapter": "en-23",
    "title": "Свет, тень и видимость: описания и идиомы",
    "body": "Свет можно описать точнее, чем просто light или dark. Эта тема — дополнительная практика B1–B2 с русскими пояснениями, а не обязательный перечень слов уровня. Уже знакомые sunlight, shadow и shade повторяются в контексте без новых карточек. A shadow — отбрасываемая тень с очертаниями: The lamp casts a shadow on the wall. Shade — место, защищённое от прямого солнечного света: Let us sit in the shade. В этом значении shade обычно неисчисляемое; a shade of blue — уже другое значение, оттенок синего.\n\nGlare — неприятно яркий, ослепительный свет: The glare from the screen makes reading uncomfortable. В этом значении слово обычно неисчисляемое. A glare может также означать сердитый взгляд, но не это значение дано в новой карточке. Glow — мягкое, ровное свечение: the warm glow of a lamp. Gleam — проблеск или отблеск: a gleam of light on the metal handle. Эти слова не являются строгими единицами измерения: выбирайте их по характеру света и впечатлению наблюдателя. Beam — луч, направленная полоса света: a beam of sunlight. Ray of light тоже означает луч света; в выражении a ray of hope используется ray.\n\nReflection в нашей карточке — отражение, изображение в зеркале, воде или на другой поверхности: I can see my reflection in the window. Не путайте изображение с отбрасываемой тенью: a reflection in the mirror и a shadow on the wall. Brightness — яркость, здесь неисчисляемое: Turn down the brightness of the screen. Для настройки устройства естественно the brightness или screen brightness; не нужно добавлять a перед brightness в этом значении.\n\nDim — тусклый или слабо освещённый: a dim lamp / a dim room. Dazzling — ослепительно яркий: dazzling sunlight. Brightness и dazzling связаны, но dazzling подчёркивает впечатление очень сильного света. Сравнение dim — dimmer — dimmest; в dimmer удваивается m. После is или seems используем прилагательное: The room seems dim. Слово dim бывает и глаголом «приглушать свет», однако новая карточка учит прилагательное.\n\nTransparent — прозрачный: через материал можно ясно видеть предметы, например through transparent glass. Opaque — непрозрачный: через него не проходит свет. An opaque screen в этом контексте — непрозрачная перегородка, а не обязательно электронный экран. Transparent не значит бесцветный: цветное стекло тоже бывает прозрачным. Если материал пропускает свет, но через него нельзя ясно различить предметы, его можно описать словом translucent — полупрозрачный. Это пояснение границы значений, не дополнительная карточка. В переносном смысле transparent может означать открытый и понятный, opaque — трудный для понимания; в филлворде используются физические свойства.\n\nFlicker — мерцать, нерегулярно менять яркость: The candle flame flickered. Sparkle — сверкать множеством маленьких ярких вспышек или бликов: The snow sparkled in the sunlight. Flicker не обязательно означает неисправность, а sparkle — не обязательно электрический свет. Формы прошедшего времени: flickered, sparkled. Не путайте sparkle с искрой как отдельным предметом: a spark.\n\nLight up — осветить или осветиться: The lantern lit up the room. Формы light — lit/lighted — lit/lighted; в наших примерах используется lit. В переходной конструкции местоимение ставится между частями: light it up, не light up it. Her face lit up when she saw her friend — лицо озарилось радостью; это переносное описание выражения лица, а не буквальное свечение кожи.\n\nIn the dark может означать «в темноте», но keep someone in the dark about something — держать человека в неведении: They kept us in the dark about the change. Come to light — обнаружиться, стать известным: New details came to light during the discussion. Формы come — came — come. Это не «выйти к лампе»: известной становится информация. See the light — наконец понять или осознать что-либо: After the explanation, I finally saw the light. Формы see — saw — seen. Эта идиома передаёт понимание; сама по себе она не доказывает правильность вывода.\n\nA ray of hope — луч надежды: The reply gave us a ray of hope. Это положительный повод надеяться, а не гарантия успеха. In broad daylight — средь бела дня, при полном дневном свете: We found the missing sign in broad daylight. Broad здесь не означает ширину луча. Выражение часто подчёркивает, что действие происходило открыто, когда всё хорошо видно. Для простого нейтрального указания времени подойдут during the day или in daylight. Уже знакомое shed light on — прояснить — можно повторить из темы об исследованиях; новая карточка для него не создаётся.\n\nПрочитайте диалог о подготовке выставки. Отделите наблюдения об освещении от новых сведений о расписании. Затем поменяйте помещение и проблему в своей версии: попросите изменить яркость, опишите отражение и употребите одну идиому. В заданиях с пропуском вводите только недостающее слово.",
    "items": [
      {
        "id": "expression-light-light-up",
        "text": "light up",
        "ru": "осветить; осветиться",
        "example": [
          "The lantern lit up the room.",
          "Фонарь осветил комнату."
        ],
        "note": "С местоимением: light it up. Формы lit/lighted допустимы; здесь используется lit. О лице light up может означать «озариться радостью».",
        "prompt": "The lantern lit ___ the room. — Фонарь осветил комнату.",
        "answers": [
          "up"
        ]
      },
      {
        "id": "expression-light-dark",
        "text": "keep someone in the dark",
        "ru": "держать кого-либо в неведении",
        "example": [
          "They kept us in the dark about the change.",
          "Они держали нас в неведении об изменении."
        ],
        "note": "About вводит тему. Здесь речь об отсутствии информации, не об освещении. Keep — kept — kept.",
        "prompt": "They kept us in the ___ about the change. — Нас держали в неведении об изменении.",
        "answers": [
          "dark"
        ]
      },
      {
        "id": "expression-light-come-light",
        "text": "come to light",
        "ru": "обнаружиться; стать известным",
        "example": [
          "New details came to light during the discussion.",
          "Во время обсуждения обнаружились новые подробности."
        ],
        "note": "Информация становится известной: come — came — come. Это не указание двигаться к источнику света.",
        "prompt": "New details came to ___. — Обнаружились новые подробности.",
        "answers": [
          "light"
        ]
      },
      {
        "id": "expression-light-see-light",
        "text": "see the light",
        "ru": "наконец понять; осознать",
        "example": [
          "After the explanation, I finally saw the light.",
          "После объяснения я наконец всё понял."
        ],
        "note": "Здесь see обозначает понимание, а не зрение. Формы see — saw — seen.",
        "prompt": "After the explanation, I finally saw the ___. — После объяснения я наконец всё понял.",
        "answers": [
          "light"
        ]
      },
      {
        "id": "expression-light-hope",
        "text": "a ray of hope",
        "ru": "луч надежды",
        "example": [
          "The reply gave us a ray of hope.",
          "Ответ дал нам луч надежды."
        ],
        "note": "Положительный повод надеяться, не обещание успеха. В этом устойчивом выражении используется ray.",
        "prompt": "The reply gave us a ___ of hope. — Ответ дал нам луч надежды.",
        "answers": [
          "ray"
        ]
      },
      {
        "id": "expression-light-daylight",
        "text": "in broad daylight",
        "ru": "средь бела дня; при полном дневном свете",
        "example": [
          "We found the missing sign in broad daylight.",
          "Мы нашли пропавшую табличку средь бела дня."
        ],
        "note": "Broad усиливает daylight: всё происходит при полном дневном свете. Для нейтрального времени суток можно сказать during the day.",
        "prompt": "We found the sign in ___ daylight. — Мы нашли табличку средь бела дня.",
        "answers": [
          "broad"
        ]
      }
    ],
    "rolePlay": {
      "title": "Диалог: готовим свет для выставки",
      "task": "Прочитайте по ролям. В своей версии измените помещение и проблему: сравните освещение, попросите изменить яркость и используйте одну идиому. Это самостоятельная речевая практика без автоматической оценки произношения.",
      "dialogue": [
        [
          "Maya: The glare from this lamp makes the label hard to read. Could we turn down the brightness?",
          "Майя: Из-за ослепительного света этой лампы трудно читать этикетку. Можно уменьшить яркость?"
        ],
        [
          "Leo: Yes. The lamp has a softer glow now. Can you still see a reflection in the glass?",
          "Лео: Да. Теперь лампа светит мягче. Ты всё ещё видишь отражение в стекле?"
        ],
        [
          "Maya: Yes, but I can read the label now. Did any new details about the opening time come to light?",
          "Майя: Да, но теперь я могу прочитать этикетку. Стали известны новые подробности о времени открытия?"
        ],
        [
          "Leo: The organiser confirmed that we open at ten. We were in the dark about the time until this morning.",
          "Лео: Организатор подтвердил, что мы открываемся в десять. До сегодняшнего утра мы не знали точного времени."
        ],
        [
          "Maya: Good. The small lantern can light up the corner. Let us test it before the visitors arrive.",
          "Майя: Хорошо. Маленький фонарь может осветить угол. Давай проверим его до прихода посетителей."
        ],
        [
          "Leo: It flickered when I tried it, so let us use the other lamp for now.",
          "Лео: Когда я его проверял, он мерцал, поэтому пока давай используем другую лампу."
        ]
      ]
    },
    "situations": [
      {
        "id": "light-shadow-reflection",
        "type": "choice",
        "prompt": "Вы видите собственное изображение в зеркале. Какое слово обозначает именно это изображение?",
        "options": [
          "shadow",
          "reflection",
          "brightness"
        ],
        "answer": "reflection",
        "explanation": "Reflection — отражённое изображение. Shadow — отбрасываемая тень; brightness — яркость."
      },
      {
        "id": "light-transparent-colour",
        "type": "choice",
        "prompt": "Через синее стекло можно ясно видеть предметы. Какое утверждение верно?",
        "options": [
          "Оно обязательно opaque, потому что цветное.",
          "Оно обязательно бесцветное, если пропускает свет.",
          "Оно может быть transparent, даже если имеет цвет."
        ],
        "answer": "Оно может быть transparent, даже если имеет цвет.",
        "explanation": "Transparent описывает прозрачность, а не отсутствие цвета. Opaque означает, что материал не пропускает свет."
      },
      {
        "id": "light-dialogue-time",
        "type": "choice",
        "prompt": "О чём участники диалога были in the dark до сегодняшнего утра?",
        "options": [
          "О точном времени открытия выставки.",
          "О цвете стекла.",
          "О том, где находится выключатель."
        ],
        "answer": "О точном времени открытия выставки.",
        "explanation": "Лео говорит, что организатор подтвердил открытие в десять. In the dark about the time означает отсутствие сведений о времени, не темноту в комнате."
      },
      {
        "id": "light-pronoun-order",
        "type": "order",
        "prompt": "Соберите фразу «Этот фонарь может осветить его», заменив the corner местоимением it.",
        "tokens": [
          "up.",
          "can",
          "This",
          "it",
          "lantern",
          "light"
        ],
        "answer": "This lantern can light it up.",
        "explanation": "В переходном light up местоимение стоит между глаголом и частицей: light it up. После can используется начальная форма light."
      }
    ]
  }
];
