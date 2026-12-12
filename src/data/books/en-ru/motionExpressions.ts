import type { ExpressionTopic } from './expressions';

// Original teaching material; editorial references: docs/motion-content-20261212.md.
export const motionTopics: ExpressionTopic[] = [
  {
    "id": "motion-walking",
    "chapter": "en-23",
    "title": "Движение и походка: темп, действия и идиомы",
    "body": "Walk, run и move называют движение в целом; более точный глагол помогает представить, как оно происходит. Эта тема — дополнительная практика B1–B2 с русскими пояснениями, а не обязательный перечень слов уровня. Уже знакомые stroll и sprint можно повторить без новых карточек: go for a stroll — отправиться на неспешную прогулку, sprint — бежать на короткую дистанцию с максимальной скоростью.\n\nStride — шагать широкими шагами: She strode across the square. Формы stride — strode — stridden. A stride бывает и существительным «широкий шаг», но карточка учит глагол. Wander — бродить, двигаться без определённой цели или маршрута: We wandered around the old town. Это не обязательно потеряться. Не путайте написание wander с wonder — интересоваться, задаваться вопросом. Pace в нашей карточке — темп движения: We walked at a steady pace. Для скорости бега или ходьбы употребляется at: at a slow pace. В другом контексте a pace может означать шаг, а pace как глагол — ходить взад-вперёд.\n\nCrawl — ползти: The baby crawled across the rug. О транспорте crawl может переносно означать очень медленное движение: Traffic crawled through the town. Tiptoe — идти на цыпочках, часто стараясь не шуметь: She tiptoed past the sleeping baby. Формы tiptoed и tiptoeing сохраняют e. Stagger — идти шатаясь, неустойчиво: He staggered under the weight of the heavy box. Такое движение само по себе не объясняет причину: не надо по одному глаголу делать вывод о состоянии человека.\n\nStumble — споткнуться или оступиться: I stumbled over a loose stone but did not fall. Slip — поскользнуться: She slipped on the wet floor. В первом примере мешает камень, во втором нога скользит по поверхности; в реальной ситуации оба действия могут сочетаться. Ни stumble, ни slip сами по себе не означают, что человек обязательно упал. Для падения есть fall — fell — fallen. Stumble over a stone и slip on ice показывают полезные предлоги. Формы: stumbled, slipped; в slipped и slipping удваивается p.\n\nLeap — прыгать, совершать прыжок: The cat leapt onto the wall. Допустимы leapt и leaped в прошедшем времени и причастии. Spin — вращаться, крутиться: The wheel spun quickly. Формы spin — spun — spun; spinning с двумя n. Sway — покачиваться из стороны в сторону: The branches swayed in the wind. Tilt — наклонять или наклоняться: She tilted her head to one side. Spin описывает вращение, sway — колебательное движение, tilt — изменение наклона. Это не взаимоисключающие физические процессы: предмет может вращаться и одновременно наклоняться. В наших заданиях выбирайте слово по конкретному описанию.\n\nKeep pace with someone — двигаться в одном темпе с кем-либо, не отставать: I cannot keep pace with you when you walk so fast. Keep — kept — kept. Сочетание можно использовать и о развитии: Small shops try to keep pace with changing technology. После with ставится дополнение: keep pace with them, не keep them pace with. В отличие от catch up, выражение не обязательно подразумевает, что вы сначала отстали, а затем догнали.\n\nOn the move — в движении, в разъездах: Our guide is always on the move during the summer. Это не то же самое, что moving house — переезжать в другое жильё. Get a move on — поторопиться: We need to get a move on or we will miss the bus. Это разговорная фраза; прямое Get a move on! может звучать нетерпеливо. Нейтральная просьба: Could we leave a little sooner? Drag your feet — намеренно тянуть с действием: They are dragging their feet over the decision. Здесь речь о затягивании решения, а не о буквальном шарканье. Вариант drag your heels передаёт тот же переносный смысл.\n\nTake something in your stride — спокойно справляться с трудностью, не позволять ей выбить себя из колеи: She took the last-minute change in her stride. Take — took — taken; местоимение зависит от человека: in my stride, in her stride. Это британский вариант; в американском английском обычно take something in stride без притяжательного местоимения. Идиома не значит игнорировать проблему: человек справляется с ней спокойно. Find your feet — освоиться в новой ситуации: I am still finding my feet in my new job. Find — found — found. Это процесс адаптации, не поиск обуви и не обязательное указание на умение ходить.\n\nПрочитайте диалог о первом рабочем дне городского гида. Отделите физический темп ходьбы от адаптации к новой работе. Затем замените место и причину остановки: попросите идти медленнее и объясните изменение плана. В заданиях с пропуском вводите только недостающее слово.",
    "items": [
      {
        "id": "expression-motion-keep-pace",
        "text": "keep pace with",
        "ru": "двигаться в одном темпе с; не отставать от",
        "example": [
          "I cannot keep pace with you when you walk so fast.",
          "Я не могу идти с тобой в одном темпе, когда ты идёшь так быстро."
        ],
        "note": "Дополнение стоит после with: keep pace with them. Переносно — успевать за изменениями; keep — kept — kept.",
        "prompt": "I cannot keep pace ___ you. — Я не могу идти с тобой в одном темпе.",
        "answers": [
          "with"
        ]
      },
      {
        "id": "expression-motion-on-move",
        "text": "on the move",
        "ru": "в движении; в разъездах",
        "example": [
          "Our guide is always on the move during the summer.",
          "Летом наш гид постоянно в разъездах."
        ],
        "note": "Устойчивое сочетание с the. Оно не означает само по себе переезд в новое жильё.",
        "prompt": "Our guide is always on the ___. — Наш гид постоянно в разъездах.",
        "answers": [
          "move"
        ]
      },
      {
        "id": "expression-motion-move-on",
        "text": "get a move on",
        "ru": "поторопиться",
        "example": [
          "We need to get a move on or we will miss the bus.",
          "Нам нужно поторопиться, иначе мы опоздаем на автобус."
        ],
        "note": "Разговорная фраза; Get a move on! может звучать нетерпеливо. Не пропускайте артикль a.",
        "prompt": "We need to get a move ___. — Нам нужно поторопиться.",
        "answers": [
          "on"
        ]
      },
      {
        "id": "expression-motion-drag-feet",
        "text": "drag your feet",
        "ru": "тянуть время; медлить с действием",
        "example": [
          "They are dragging their feet over the decision.",
          "Они тянут с принятием решения."
        ],
        "note": "Здесь подразумевается намеренное затягивание. Drag your heels — вариант той же идиомы; your меняется по контексту.",
        "prompt": "They are dragging their ___ over the decision. — Они намеренно тянут с принятием решения. Впишите одно слово.",
        "answers": [
          "feet",
          "heels"
        ]
      },
      {
        "id": "expression-motion-in-stride",
        "text": "take something in your stride",
        "ru": "спокойно справиться с чем-либо; не растеряться",
        "example": [
          "She took the last-minute change in her stride.",
          "Она спокойно отнеслась к изменению в последнюю минуту."
        ],
        "note": "BrE: in her stride; AmE: in stride. Take — took — taken. Не означает игнорировать трудности.",
        "prompt": "She took the change in her ___. — Она спокойно справилась с изменением.",
        "answers": [
          "stride"
        ]
      },
      {
        "id": "expression-motion-find-feet",
        "text": "find your feet",
        "ru": "освоиться; привыкнуть к новой обстановке",
        "example": [
          "I am still finding my feet in my new job.",
          "Я ещё осваиваюсь на новой работе."
        ],
        "note": "Переносный смысл — адаптация. Find — found — found; my/your/her зависит от человека.",
        "prompt": "I am still finding my ___. — Я ещё осваиваюсь на новом месте.",
        "answers": [
          "feet"
        ]
      }
    ],
    "rolePlay": {
      "title": "Диалог: первый день городского гида",
      "task": "Прочитайте по ролям. В своей версии измените место прогулки и причину остановки: попросите идти медленнее, объясните новый план и используйте одну идиому. Это самостоятельная речевая практика без автоматической оценки произношения.",
      "dialogue": [
        [
          "Zoe: It is my first day as a guide, and I am still finding my feet. Could you show me the route?",
          "Зои: Это мой первый день работы гидом, и я ещё осваиваюсь. Можешь показать мне маршрут?"
        ],
        [
          "Ben: Of course. We will walk across the square and then turn towards the river.",
          "Бен: Конечно. Мы пройдём через площадь, а затем повернём к реке."
        ],
        [
          "Zoe: Could we walk at a slower pace? I cannot keep pace with you when you stride like that.",
          "Зои: Можно идти помедленнее? Я не успеваю за тобой, когда ты так широко шагаешь."
        ],
        [
          "Ben: Certainly. Let us pause here. The riverside path is closed, so we will use the bridge instead.",
          "Бен: Конечно. Давай здесь остановимся. Дорожка вдоль реки закрыта, поэтому мы вместо неё пойдём по мосту."
        ],
        [
          "Zoe: You take these changes in your stride. I will note the new route before we move on.",
          "Зои: Ты спокойно справляешься с такими изменениями. Я запишу новый маршрут, прежде чем мы пойдём дальше."
        ],
        [
          "Ben: There is no need to rush. We have twenty minutes before the group arrives.",
          "Бен: Торопиться не нужно. До прихода группы у нас двадцать минут."
        ]
      ]
    },
    "situations": [
      {
        "id": "motion-slip-stumble",
        "type": "choice",
        "prompt": "Нога скользнула по мокрому полу; человек удержался и не упал. Какой глагол точно передаёт «поскользнулся»?",
        "options": [
          "slipped",
          "spun",
          "crawled"
        ],
        "answer": "slipped",
        "explanation": "Slip — поскользнуться. Slipped не означает обязательного падения. Spin — вращаться, crawl — ползти."
      },
      {
        "id": "motion-stride-meaning",
        "type": "choice",
        "prompt": "“She took the last-minute change in her stride.” Какой смысл передаёт идиома?",
        "options": [
          "Она обязательно проигнорировала изменение.",
          "Она спокойно справилась с неожиданным изменением.",
          "Она изменила длину своего шага."
        ],
        "answer": "Она спокойно справилась с неожиданным изменением.",
        "explanation": "Take something in your stride — спокойно справляться с трудностью. Это не буквальная походка и не обязательное игнорирование проблемы."
      },
      {
        "id": "motion-dialogue-route",
        "type": "choice",
        "prompt": "Почему Бен в диалоге предлагает идти по мосту?",
        "options": [
          "Группа уже опоздала на автобус.",
          "Зои потеряла свои записи.",
          "Дорожка вдоль реки закрыта."
        ],
        "answer": "Дорожка вдоль реки закрыта.",
        "explanation": "Бен прямо объясняет: The riverside path is closed. Маршрут меняется из-за закрытой дорожки; до прихода группы ещё двадцать минут."
      },
      {
        "id": "motion-with-order",
        "type": "order",
        "prompt": "Соберите фразу «Я не могу идти с ними в одном темпе».",
        "tokens": [
          "them.",
          "pace",
          "I",
          "with",
          "cannot",
          "keep"
        ],
        "answer": "I cannot keep pace with them.",
        "explanation": "В keep pace with дополнение идёт после with: with them. После cannot нужна начальная форма keep."
      }
    ]
  }
];
