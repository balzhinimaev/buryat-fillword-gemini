import type { ExpressionTopic } from './expressions';

// Original teaching material; editorial references: docs/sports-content-20261211.md.
export const sportsTopics: ExpressionTopic[] = [
  {
    "id": "sports-training",
    "chapter": "en-15",
    "title": "Тренировки и участие: глагол вместе с продолжением",
    "body": "Coach здесь — спортивный тренер, athlete — спортсмен или спортсменка. Referee следит за правилами матча; teammate играет в вашей команде, opponent — соперник, spectator — зритель. Зритель не обязательно болеет за одну из команд. Stamina — выносливость; в этом значении слово неисчисляемое: improve your stamina, без a. Sprint — бежать на короткую дистанцию с максимальной скоростью; jog — бегать трусцой; stretch — растягивать мышцы, делать растяжку. Compete — соревноваться: compete in a tournament, compete against another team. Qualify for the final — пройти отбор в финал; это не значит уже выиграть финал. Work out здесь означает тренироваться, а не вычислять ответ: I work out twice a week. Существительное workout пишется слитно. Take up — начать регулярно заниматься: take up tennis, take up jogging. Give up — бросить занятие или прекратить попытки: give up training, give up trying. После take up и give up для действия нужна форма -ing, а после decide — to + начальная форма: I decided to take up jogging. Enjoy training, не enjoy to train. Take part in означает участвовать; go in for в британском разговорном английском может означать увлекаться занятием или участвовать в соревновании. У cheer on дополнение можно разделить: cheer on the team / cheer the team on, но cheer them on. Это подбадривать участников, а не cheer up — поднимать настроение. Warm up и cool down уже встречались в погодной теме; в спорте они могут описывать разминку и спокойное завершение тренировки. Keep up with также уже изучалось: здесь это не отставать от другого участника. Новые значения этих оборотов объясняются в контексте без дублирования карточек. Спортивные термины — тематическое расширение, а не обязательный список слов B1.",
    "items": [
      {
        "id": "expression-sports-work-out",
        "text": "work out",
        "ru": "тренироваться; заниматься физическими упражнениями",
        "example": [
          "I work out with a coach twice a week.",
          "Я тренируюсь с тренером два раза в неделю."
        ],
        "note": "Здесь work out — физическая тренировка, без прямого дополнения. Work something out — вычислить или разобраться — другое значение. A workout — существительное «тренировка».",
        "prompt": "I work ___ twice a week. — Я тренируюсь два раза в неделю; дополните work out.",
        "answers": [
          "out"
        ]
      },
      {
        "id": "expression-sports-take-up",
        "text": "take up",
        "ru": "начать регулярно заниматься чем-либо",
        "example": [
          "I decided to take up jogging this spring.",
          "Я решил начать бегать трусцой этой весной."
        ],
        "note": "Take up + название занятия или -ing: take up tennis / jogging. Решение: decide to take up. Формы take–took–taken. Другие значения take up, например занимать время, зависят от контекста.",
        "prompt": "I decided to take ___ jogging. — Я решил начать бегать трусцой; дополните take up.",
        "answers": [
          "up"
        ]
      },
      {
        "id": "expression-sports-give-up",
        "text": "give up",
        "ru": "бросить занятие; прекратить попытки",
        "example": [
          "He gave up playing tennis when his schedule changed.",
          "Он перестал играть в теннис, когда изменилось его расписание."
        ],
        "note": "Give up playing — прекратить занятие; give up trying — перестать пытаться. После up для действия нужна форма -ing. Формы give–gave–given. Выражение само по себе не оценивает, было ли решение правильным.",
        "prompt": "He gave up ___ tennis. — Он перестал играть в теннис; поставьте play в нужную форму.",
        "answers": [
          "playing"
        ]
      },
      {
        "id": "expression-sports-take-part-in",
        "text": "take part in",
        "ru": "принимать участие в",
        "example": [
          "Our team will take part in a local tournament.",
          "Наша команда примет участие в местном турнире."
        ],
        "note": "Take part in + событие. Part здесь без a. Участие не означает победу. Не путайте с take someone’s part — встать на чью-либо сторону.",
        "prompt": "Our team will take part ___ the tournament. — Наша команда примет участие в турнире.",
        "answers": [
          "in"
        ]
      },
      {
        "id": "expression-sports-go-in-for",
        "text": "go in for",
        "ru": "увлекаться занятием; участвовать в соревновании (брит.)",
        "example": [
          "I do not really go in for competitive sports; I prefer walking.",
          "Я не особенно увлекаюсь соревновательными видами спорта; предпочитаю ходьбу."
        ],
        "note": "Разговорный британский оборот: заниматься или увлекаться чем-либо; также участвовать в состязании. Здесь говорится о предпочтении. Нейтрально: I am not very interested in competitive sports. Конструкция не разделяется.",
        "prompt": "I do not really go in ___ competitive sports. — Я не особенно увлекаюсь соревновательными видами спорта.",
        "answers": [
          "for"
        ]
      },
      {
        "id": "expression-sports-cheer-on",
        "text": "cheer on",
        "ru": "подбадривать участников; болеть за них",
        "example": [
          "Our teammates are playing today. Let us cheer them on.",
          "Наши товарищи по команде сегодня играют. Давайте их поддержим."
        ],
        "note": "Cheer the team on / cheer on the team, но cheer them on. Это поддержка участника криками или ободрением. Cheer someone up — поднять настроение, другое выражение.",
        "prompt": "Let us cheer them ___. — Давайте поддержим участников; дополните cheer on.",
        "answers": [
          "on"
        ]
      }
    ],
    "rolePlay": {
      "title": "Диалог: выбрать занятие и присоединиться к команде",
      "task": "Прочитайте разговор по ролям. В своей версии замените вид спорта и частоту занятий, назовите тренера или товарища по команде и объясните решение с decide to. Используйте take up + название занятия или -ing и take part in + событие. Это самостоятельная речевая тренировка: текстовые задания проверяют ответы, а не произношение.",
      "dialogue": [
        [
          "Mia: I have decided to take up jogging. Do you train with a coach?",
          "Мия: Я решила начать бегать трусцой. Ты тренируешься с тренером?"
        ],
        [
          "Leo: Yes. I work out twice a week, and I enjoy training with my teammates.",
          "Лео: Да. Я тренируюсь два раза в неделю, и мне нравится заниматься с товарищами по команде."
        ],
        [
          "Mia: I want to improve my stamina, but I do not really go in for competitions.",
          "Мия: Я хочу улучшить выносливость, но не особенно увлекаюсь соревнованиями."
        ],
        [
          "Leo: That is fine. You can train with us without entering a race.",
          "Лео: Это нормально. Можно тренироваться с нами, не записываясь на забег."
        ],
        [
          "Mia: Will any of your teammates take part in the race on Sunday?",
          "Мия: Кто-нибудь из твоих товарищей по команде примет участие в воскресном забеге?"
        ],
        [
          "Leo: Yes. You can come as a spectator and cheer them on.",
          "Лео: Да. Можешь прийти как зритель и поддержать их."
        ]
      ]
    },
    "situations": [
      {
        "id": "sports-verb-pattern",
        "type": "choice",
        "prompt": "Выберите правильное предложение «Я решил начать бегать трусцой».",
        "options": [
          "I decided taking up jog.",
          "I decided to take up jogging.",
          "I decided to take up to jog."
        ],
        "answer": "I decided to take up jogging.",
        "explanation": "После decide нужен инфинитив с to; после take up действие выражается формой -ing: jogging."
      },
      {
        "id": "sports-cheer-pronoun",
        "type": "order",
        "prompt": "Соберите фразу «Сегодня мы можем поддержать их» о команде.",
        "tokens": [
          "on",
          "today.",
          "can",
          "them",
          "We",
          "cheer"
        ],
        "answer": "We can cheer them on today.",
        "explanation": "В разделяемом cheer on местоимение them ставится между глаголом и частицей."
      },
      {
        "id": "sports-qualification",
        "type": "choice",
        "prompt": "The team has qualified for the final. Что уже известно?",
        "options": [
          "Команда уже выиграла финал.",
          "Команда смотрела финал как зритель.",
          "Команда прошла отбор и получила право играть в финале."
        ],
        "answer": "Команда прошла отбор и получила право играть в финале.",
        "explanation": "Qualify for — пройти отбор. Победа в финале этим предложением не утверждается."
      },
      {
        "id": "sports-workout-meaning",
        "type": "choice",
        "prompt": "В расписании спортсмена: “I work out twice a week.” Какой смысл здесь у work out?",
        "options": [
          "Тренироваться.",
          "Вычислять результат задачи.",
          "Уходить с работы."
        ],
        "answer": "Тренироваться.",
        "explanation": "В спортивном расписании work out означает физическую тренировку. Work something out может означать вычислить или разобраться, но это другая конструкция и ситуация."
      }
    ]
  },
  {
    "id": "sports-results",
    "chapter": "en-17",
    "title": "Матч и прогресс: результат, длительность и спортивные образы",
    "body": "Stadium — стадион. Pitch в британском английском — поле для футбола и некоторых других игр; field — обычное американское соответствие. Это отдельное значение, не прежнее «кратко представлять идею». Court — площадка для тенниса или баскетбола, track — беговая дорожка. Racket — ракетка; встречается и написание racquet. Jersey здесь — спортивная майка или футболка команды. Victory — победа, defeat — поражение, draw — ничья, medal — медаль, tournament — турнир, score — счёт. A two-all draw — ничья 2:2; в американском английском также a tie. Глаголы: win a match / win a medal, но beat an opponent. Формы win–won–won, beat–beat–beaten. В игре можно score a goal — забить гол; goal не обязательно равен одному очку в любом виде спорта, поэтому уточняйте правила и счёт по контексту. Для завершённого результата удобно Present Perfect Simple: She has won three medals this season. Для деятельности, которая шла до настоящего момента, часто нужен Present Perfect Continuous: She has been training for two months. For задаёт длительность, since — начальную точку: for two months / since October. Continuous также может описывать недавно закончившуюся деятельность с видимым результатом; он не гарантирует, что человек тренируется прямо сейчас. С законченным yesterday нужен Past Simple: We won yesterday. Fair play — честная игра по правилам. Be in the running for a medal — ещё иметь шанс получить медаль, а не уже завоевать её. Далее необязательные идиомы: a level playing field — равные условия и шансы, не обещание одинаковых результатов; throw in the towel — признать поражение и прекратить попытки; the ball is in your court — следующий шаг за вами; give it your best shot — постараться как можно лучше. Эти спортивные образы применимы и к работе или учёбе. Для нейтральной речи подойдут equal opportunities, stop trying, it is your turn to act и try your best. Get the ball rolling уже изучалось в теме совместной работы; здесь его можно повторить, не создавая новую карточку. Идиомы — дополнительная лексика, а не обязательное условие освоения B1.",
    "items": [
      {
        "id": "expression-sports-fair-play",
        "text": "fair play",
        "ru": "честная игра; соблюдение правил и равных условий",
        "example": [
          "The referee reminded both teams about fair play.",
          "Судья напомнил обеим командам о честной игре."
        ],
        "note": "В спорте fair play — честное соблюдение правил без несправедливого преимущества. Это не обещание ничьей или победы. Обычно без артикля: fair play matters.",
        "prompt": "The referee reminded us about fair ___. — Судья напомнил о честной игре.",
        "answers": [
          "play"
        ]
      },
      {
        "id": "expression-sports-in-running",
        "text": "be in the running",
        "ru": "сохранять шанс на победу или получение чего-либо",
        "example": [
          "After two rounds, our team is still in the running for a medal.",
          "После двух раундов у нашей команды ещё есть шанс завоевать медаль."
        ],
        "note": "In the running for + приз, должность или результат: ещё иметь шанс. Идиома не означает буквальный бег и не утверждает победу. Out of the running — уже не претендовать на результат.",
        "prompt": "Our team is still in the ___ for a medal. — У команды ещё есть шанс завоевать медаль.",
        "answers": [
          "running"
        ]
      },
      {
        "id": "expression-sports-throw-towel",
        "text": "throw in the towel",
        "ru": "признать поражение; прекратить попытки",
        "example": [
          "After several unsuccessful bids, the club threw in the towel and stopped trying to host the event.",
          "После нескольких неудачных заявок клуб признал поражение и перестал добиваться права провести мероприятие."
        ],
        "note": "Неформальная идиома о прекращении попыток из-за неуспеха. Это не просто перерыв и не буквальное действие с полотенцем. Формы throw–threw–thrown; нейтрально: stop trying.",
        "prompt": "The club threw in the ___. — Клуб признал поражение и прекратил попытки; дополните идиому.",
        "answers": [
          "towel"
        ]
      },
      {
        "id": "expression-sports-level-playing-field",
        "text": "a level playing field",
        "ru": "равные условия; равные шансы на успех",
        "example": [
          "Everyone has access to the same equipment, which helps create a level playing field.",
          "Всем доступно одинаковое оборудование, что помогает создать равные условия."
        ],
        "note": "Идиома о справедливых условиях, не о ровной поверхности. Равные условия не гарантируют одинаковый результат. Нейтрально: equal opportunities / fair conditions.",
        "prompt": "The same rules for everyone help create a level playing ___. — Общие правила помогают создать равные условия.",
        "answers": [
          "field"
        ]
      },
      {
        "id": "expression-sports-ball-court",
        "text": "the ball is in your court",
        "ru": "следующий шаг за вами; теперь вам действовать",
        "example": [
          "We have sent you two possible dates. The ball is in your court now.",
          "Мы отправили вам две возможные даты. Теперь следующий шаг за вами."
        ],
        "note": "Идиома о том, от кого зависит следующее действие. Притяжательное слово меняется: the ball is in their court. Это не обязательно обвинение; нейтрально: It is your turn to decide.",
        "prompt": "We have sent our proposal. The ball is in your ___. — Мы отправили предложение; теперь следующий шаг за вами.",
        "answers": [
          "court"
        ]
      },
      {
        "id": "expression-sports-best-shot",
        "text": "give it your best shot",
        "ru": "постараться как можно лучше; приложить все усилия",
        "example": [
          "The other team is strong, but we will give it our best shot.",
          "Другая команда сильная, но мы постараемся как можно лучше."
        ],
        "note": "Разговорная идиома о максимальном старании, а не обещание победы и не буквальный бросок. Местоимение согласуется с человеком: I will give it my best shot; we will give it our best shot. Нейтрально: try your best.",
        "prompt": "We will give it our best ___. — Мы приложим все усилия; дополните идиому.",
        "answers": [
          "shot"
        ]
      }
    ],
    "rolePlay": {
      "title": "Диалог: обсудить прогресс и следующий шаг",
      "task": "Прочитайте диалог по ролям. В своей версии измените длительность тренировок, число сыгранных матчей и предложенные даты. Различайте have been training и have won; используйте for с длительностью и since с начальной точкой. Объясните одну идиому нейтральными словами. Это самостоятельная речевая тренировка; автоматической оценки устной речи здесь нет.",
      "dialogue": [
        [
          "Nina: How long have you been training for the tournament?",
          "Нина: Как давно вы тренируетесь к турниру?"
        ],
        [
          "Sam: We have been training for two months, and we have won three practice matches.",
          "Сэм: Мы тренируемся уже два месяца и выиграли три тренировочных матча."
        ],
        [
          "Nina: Are you still in the running for a medal?",
          "Нина: У вас ещё есть шанс завоевать медаль?"
        ],
        [
          "Sam: Yes. Our last match ended in a draw, so we still have a chance.",
          "Сэм: Да. Наш последний матч закончился вничью, поэтому шанс ещё есть."
        ],
        [
          "Nina: Let us get the ball rolling on the next practice match. Shall I suggest two dates?",
          "Нина: Давайте начнём подготовку к следующему тренировочному матчу. Предложить две даты?"
        ],
        [
          "Sam: I have already sent two dates to the other coach. The ball is in their court now.",
          "Сэм: Я уже отправил две даты другому тренеру. Теперь следующий шаг за другой стороной."
        ]
      ]
    },
    "situations": [
      {
        "id": "sports-win-beat",
        "type": "choice",
        "prompt": "Выберите правильную фразу «Мы выиграли матч и обыграли сильного соперника».",
        "options": [
          "We beat the match and won a strong opponent.",
          "We won the match and beat a strong opponent.",
          "We won the match and beaten a strong opponent."
        ],
        "answer": "We won the match and beat a strong opponent.",
        "explanation": "Win a match — выиграть матч; beat an opponent — обыграть соперника. В Past Simple: won и beat; beaten — причастие для форм с have."
      },
      {
        "id": "sports-training-duration",
        "type": "order",
        "prompt": "Соберите «Мы тренируемся уже два месяца» с Present Perfect Continuous.",
        "tokens": [
          "two",
          "been",
          "months.",
          "We",
          "training",
          "for",
          "have"
        ],
        "answer": "We have been training for two months.",
        "explanation": "Have been + -ing подчёркивает деятельность до настоящего момента. For two months — длительность; since требует начальной точки."
      },
      {
        "id": "sports-result-duration",
        "type": "choice",
        "prompt": "Впишите связку: “We have been training ___ October, and we have won three matches ___ then.”",
        "options": [
          "for / for",
          "since / for",
          "since / since"
        ],
        "answer": "since / since",
        "explanation": "October и then обозначают начальные точки: since October, since then. Have won three matches сообщает число завершённых результатов, а не длительность."
      },
      {
        "id": "sports-fair-chance",
        "type": "choice",
        "prompt": "Что означает a level playing field, когда речь об условиях турнира?",
        "options": [
          "У участников равные условия и шансы, но результаты могут различаться.",
          "Все матчи обязательно заканчиваются вничью.",
          "Каждому участнику заранее гарантирована медаль."
        ],
        "answer": "У участников равные условия и шансы, но результаты могут различаться.",
        "explanation": "Идиома обозначает справедливые условия. Она не обещает ничью, медаль или одинаковые результаты."
      }
    ]
  }
];
