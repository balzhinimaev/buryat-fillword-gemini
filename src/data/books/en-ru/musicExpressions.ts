import type { ExpressionTopic } from './expressions';

// Original teaching material; editorial references: docs/music-content-20261211.md.
export const musicTopics: ExpressionTopic[] = [
  {
    "id": "music-making",
    "chapter": "en-23",
    "title": "Музыка: песни, репетиции и фразовые глаголы",
    "body": "Melody — мелодия, а lyrics — слова песни. Lyrics в этом значении обычно множественное число: the lyrics are clear. Chorus здесь — припев, повторяющаяся часть песни; choir — хор, группа певцов. Слово chorus бывает и названием группы исполнителей, поэтому смысл выбираем по контексту. Ballad — баллада: повествовательная песня, а в современной популярной музыке часто медленная песня о любви. Не каждая ballad обязательно медленная. Single здесь — сингл, отдельный музыкальный релиз с одной основной песней; у него могут быть дополнительные треки. Это не значение single room — одноместный номер. Duet — произведение или выступление двух исполнителей; они могут петь или играть на инструментах. Accompanist — аккомпаниатор, музыкант, сопровождающий исполнение другого артиста. Rehearse — уже знакомое «репетировать»: rehearse a song, без обязательного for. Rehearsal — репетиция, уже знакомое существительное. Audition — прослушивание для отбора, а не обычная репетиция. Soloist исполняет сольную партию; conductor руководит исполнением, orchestra — оркестр, choir — хор. Listen to music означает намеренно слушать, hear music — слышать; после listen перед объектом нужен to, после hear — нет. Sing along — подпевать: sing along with the vocalist или sing along to a recording. Tune up — настраивать инструмент перед игрой: tune the guitar up / tune up the guitar, но tune it up. In tune — с верной высотой нот, out of tune — с неверной: это не оценка громкости или темпа. Get into music в этом контексте — увлечься музыкой, не войти внутрь помещения; выражение не разделяется: get into it. Music to your ears — приятная новость, а не обязательно музыка. Эта идиома и менее частотные слова — дополнительное тематическое расширение, не обязательный словарь уровня B1.",
    "items": [
      {
        "id": "expression-music-sing-along",
        "text": "sing along",
        "ru": "подпевать",
        "example": [
          "We sang along with the choir during the chorus.",
          "Мы подпевали хору во время припева."
        ],
        "note": "Sing–sang–sung. Sing along with + исполнитель; sing along to + песня или запись. Это подпевать уже звучащему исполнению, не обязательно петь соло.",
        "prompt": "We ___ along with the choir yesterday. — Вчера мы подпевали хору; впишите Past Simple от sing.",
        "answers": [
          "sang"
        ]
      },
      {
        "id": "expression-music-tune-up",
        "text": "tune up",
        "ru": "настраивать музыкальный инструмент",
        "example": [
          "Please tune the guitar up before we rehearse.",
          "Пожалуйста, настрой гитару перед репетицией."
        ],
        "note": "В музыкальном контексте tune up — настроить инструмент. Разделяемый глагол: tune up the guitar / tune the guitar up, но tune it up. Это не сделать звук громче.",
        "prompt": "Please tune it ___. — Пожалуйста, настрой инструмент; используйте tune up.",
        "answers": [
          "up"
        ]
      },
      {
        "id": "expression-music-in-tune",
        "text": "in tune",
        "ru": "чисто; с правильной высотой нот",
        "example": [
          "The soloist sang in tune throughout the duet.",
          "Солист пел чисто на протяжении всего дуэта."
        ],
        "note": "In tune описывает правильную высоту нот. Sing in tune — петь чисто; be in tune — быть настроенным, например об инструменте. Не путайте с in time — в ритм.",
        "prompt": "The soloist sang in ___. — Солист пел чисто, не фальшивя; дополните in tune.",
        "answers": [
          "tune"
        ]
      },
      {
        "id": "expression-music-out-of-tune",
        "text": "out of tune",
        "ru": "фальшиво; с неправильной высотой нот",
        "example": [
          "The piano is out of tune and needs tuning.",
          "Пианино расстроено и нуждается в настройке."
        ],
        "note": "Out of tune может описывать инструмент или пение: play / sing out of tune. Речь о высоте нот, а не о слишком быстром исполнении. Нейтрально: the notes are not at the correct pitch.",
        "prompt": "The piano is ___ of tune. — Пианино расстроено; дополните out of tune.",
        "answers": [
          "out"
        ]
      },
      {
        "id": "expression-music-get-into",
        "text": "get into",
        "ru": "увлечься; заинтересоваться",
        "example": [
          "I got into jazz after hearing that duet.",
          "Я увлёкся джазом, услышав тот дуэт."
        ],
        "note": "Здесь get into + музыка или занятие значит заинтересоваться. Не разделяется: get into it. Past Simple — got; причастие в британском обычно got, в американском часто gotten.",
        "prompt": "I ___ into jazz last year. — Я увлёкся джазом в прошлом году; впишите Past Simple от get.",
        "answers": [
          "got"
        ]
      },
      {
        "id": "expression-music-music-ears",
        "text": "music to your ears",
        "ru": "приятная новость; то, что приятно слышать",
        "example": [
          "The news that we could use the rehearsal room was music to my ears.",
          "Новость о том, что нам можно пользоваться репетиционной комнатой, была для меня очень приятной."
        ],
        "note": "Идиома о приятной информации, не обязательно о музыке. Меняйте местоимение: music to my / your / her ears. Нейтрально: very welcome news.",
        "prompt": "The good news was music to my ___. — Это была очень приятная для меня новость.",
        "answers": [
          "ears"
        ]
      }
    ],
    "rolePlay": {
      "title": "Диалог: подготовиться к прослушиванию",
      "task": "Прочитайте разговор по ролям. В своей версии замените инструмент и музыкальный стиль. Объясните разницу между репетицией и прослушиванием, попросите настроить инструмент и расскажите, как увлеклись музыкой. Это самостоятельная речевая тренировка; автоматической оценки произношения здесь нет.",
      "dialogue": [
        [
          "Mia: Are we rehearsing our duet today, or is this the audition?",
          "Мия: Сегодня мы репетируем наш дуэт или уже проходим прослушивание?"
        ],
        [
          "Leo: Just a rehearsal. The audition for the choir is on Friday.",
          "Лео: Только репетиция. Прослушивание в хор будет в пятницу."
        ],
        [
          "Mia: My guitar is out of tune. I will tune it up first.",
          "Мия: Моя гитара расстроена. Сначала я её настрою."
        ],
        [
          "Leo: Good idea. I know the lyrics and can sing along during the chorus.",
          "Лео: Хорошая мысль. Я знаю слова и могу подпевать во время припева."
        ],
        [
          "Mia: I got into folk music last year. We can use this room for free, too.",
          "Мия: Я увлеклась народной музыкой в прошлом году. Ещё нам можно пользоваться этой комнатой бесплатно."
        ],
        [
          "Leo: That is music to my ears. Let us start with the melody.",
          "Лео: Это очень приятная новость. Давай начнём с мелодии."
        ]
      ]
    },
    "situations": [
      {
        "id": "music-lyrics-or-melody",
        "type": "choice",
        "prompt": "Вы хотите прочитать слова песни, а не сыграть её мелодию. Что нужно найти?",
        "options": [
          "The melody.",
          "The lyrics.",
          "The conductor."
        ],
        "answer": "The lyrics.",
        "explanation": "Lyrics — слова песни. Melody — мелодия, а conductor в музыкальном контексте — дирижёр."
      },
      {
        "id": "music-tuning-pronoun",
        "type": "choice",
        "prompt": "Замените the guitar местоимением: Please tune up the guitar.",
        "options": [
          "Please tune up it.",
          "Please tune into it.",
          "Please tune it up."
        ],
        "answer": "Please tune it up.",
        "explanation": "Tune up разделяется, поэтому местоимение ставится между глаголом и частицей: tune it up. Tune into — другая конструкция."
      },
      {
        "id": "music-audition-purpose",
        "type": "choice",
        "prompt": "Певец исполняет короткую песню перед комиссией, чтобы попасть в хор. Как точнее назвать эту встречу?",
        "options": [
          "An audition.",
          "An encore.",
          "An ordinary rehearsal with no selection."
        ],
        "answer": "An audition.",
        "explanation": "Audition — пробное выступление для отбора. Rehearsal — репетиция, а encore — дополнительный номер в конце концерта."
      },
      {
        "id": "music-listen-to",
        "type": "order",
        "prompt": "Соберите фразу «Я люблю слушать музыку» с enjoy и listen.",
        "tokens": [
          "music.",
          "enjoy",
          "to",
          "I",
          "listening"
        ],
        "answer": "I enjoy listening to music.",
        "explanation": "После enjoy действие выражается формой -ing. Listen требует to перед объектом: listening to music."
      }
    ]
  },
  {
    "id": "music-live",
    "chapter": "en-19",
    "title": "Концерты: впечатления и пересказ разговора",
    "body": "Gig — разговорное название концерта или выступления, особенно современной группы. Headliner — главный исполнитель в программе; обычно он выступает ближе к концу, но само слово не гарантирует точное расписание. Stage — сцена, backstage — за кулисами: wait backstage, без обязательного предлога. Encore — дополнительный номер на бис после основной программы. Applause — аплодисменты, но в английском это обычно неисчисляемое слово: loud applause, не an applause. Acoustic в музыкальном контексте описывает естественное, не электронное звучание; акустический инструмент на концерте всё же могут подзвучивать микрофоном. Instrumental означает без пения: an instrumental piece. Vocalist — певец, вокалист. Catchy melody — легко запоминающаяся мелодия. Tempo — темп исполнения; harmony — сочетание одновременно звучащих нот, не просто скорость музыки. Tickets sold out значит, что все билеты раскупили, а не что концерт отменили. Turn up the music — прибавить громкость; с местоимением turn it up. Уже знакомое turn down означает убавить. Be on tour — быть на гастролях; take the stage — выйти на сцену для выступления. При пересказе разделяйте say и tell: She said the band was on tour; She told me the band was on tour. У tell здесь нужно дополнение me, а у say адресата добавляют через to. Если пересказываем слова из прошлого с переносом точки отсчёта, is часто становится was; если положение всё ещё актуально, иногда сохраняют is. Просьба «Turn it up, please» превращается в He asked me to turn it up. Косвенный вопрос имеет порядок утверждения: She asked whether the gig was sold out, не whether was the gig sold out. Strike a chord with someone — вызвать отклик или напомнить о близком опыте; здесь это не буквальное взятие аккорда. Face the music — принять критику или последствия своего поступка, не просто посмотреть на сцену. Идиомы даны как необязательная разговорная практика; рядом приведены нейтральные варианты.",
    "items": [
      {
        "id": "expression-music-sell-out",
        "text": "sell out",
        "ru": "полностью распродаваться; быть раскупленным",
        "example": [
          "Tickets for the gig sold out in an hour.",
          "Билеты на концерт раскупили за час."
        ],
        "note": "Sell–sold–sold. Tickets sold out / the gig is sold out означает, что билетов больше нет в продаже; это не сообщение об отмене. У выражения есть другие значения, здесь рассматривается продажа билетов.",
        "prompt": "Tickets ___ out in an hour. — Билеты раскупили за час; впишите Past Simple от sell.",
        "answers": [
          "sold"
        ]
      },
      {
        "id": "expression-music-turn-up",
        "text": "turn up",
        "ru": "прибавить (громкость)",
        "example": [
          "The recording is too quiet. Could you turn it up?",
          "Запись слишком тихая. Не мог бы ты сделать погромче?"
        ],
        "note": "В этом контексте turn up меняет громкость: turn up the music / turn the music up, но turn it up. У turn up есть и значение «появиться»; его выбирают по другому контексту.",
        "prompt": "Could you turn it ___? — Сделай запись погромче; используйте turn up.",
        "answers": [
          "up"
        ]
      },
      {
        "id": "expression-music-on-tour",
        "text": "be on tour",
        "ru": "быть на гастролях",
        "example": [
          "She said the orchestra was on tour.",
          "Она сказала, что оркестр на гастролях."
        ],
        "note": "On tour — серия выступлений в разных местах; не обязательно в разных странах. Здесь Past Simple was передаёт is при пересказе слов из прошлого.",
        "prompt": "The orchestra is on ___. — Оркестр на гастролях.",
        "answers": [
          "tour"
        ]
      },
      {
        "id": "expression-music-take-stage",
        "text": "take the stage",
        "ru": "выйти на сцену для выступления",
        "example": [
          "The headliner took the stage at nine.",
          "Главный исполнитель вышел на сцену в девять."
        ],
        "note": "Устойчивое сочетание с the: take the stage. Формы take–took–taken. Нейтрально: come on stage to perform; это не забрать сцену как предмет.",
        "prompt": "The headliner ___ the stage at nine. — Главный исполнитель вышел на сцену в девять; впишите Past Simple от take.",
        "answers": [
          "took"
        ]
      },
      {
        "id": "expression-music-strike-chord",
        "text": "strike a chord",
        "ru": "вызвать отклик; затронуть близкие чувства или воспоминания",
        "example": [
          "The ballad about leaving home struck a chord with me.",
          "Баллада об отъезде из дома вызвала у меня отклик."
        ],
        "note": "Идиома: strike a chord with someone — найти отклик, например напомнить о личном опыте. Формы strike–struck–struck. Нейтрально: feel personally meaningful to someone.",
        "prompt": "The ballad ___ a chord with me. — Баллада вызвала у меня отклик; впишите Past Simple от strike.",
        "answers": [
          "struck"
        ]
      },
      {
        "id": "expression-music-face-music",
        "text": "face the music",
        "ru": "принять критику или последствия своего поступка",
        "example": [
          "I missed the rehearsal without warning and had to face the music.",
          "Я пропустил репетицию без предупреждения и должен был принять последствия."
        ],
        "note": "Идиома о неприятных последствиях или критике за свой поступок, не о направлении взгляда. Нейтрально: accept the consequences of what you did.",
        "prompt": "I had to face the ___. — Мне пришлось отвечать за свой поступок; дополните идиому.",
        "answers": [
          "music"
        ]
      }
    ],
    "rolePlay": {
      "title": "Диалог: обсудить концерт и передать чужие слова",
      "task": "Прочитайте разговор по ролям. Замените группу и время начала. Передайте слова организатора с said или told me, отличите распроданные билеты от отмены концерта и объясните, почему песня вам запомнилась. Это самостоятельная речевая тренировка; автоматической оценки произношения здесь нет.",
      "dialogue": [
        [
          "Nina: What did the organiser say before the gig?",
          "Нина: Что организатор сказал перед концертом?"
        ],
        [
          "Sam: She said it was sold out and told me the headliner would take the stage at nine.",
          "Сэм: Она сказала, что все билеты распроданы, и сообщила мне, что главный исполнитель выйдет на сцену в девять."
        ],
        [
          "Nina: Luckily, we bought our tickets last week. I heard the vocalist was on tour with a new band.",
          "Нина: Хорошо, что мы купили билеты на прошлой неделе. Я слышала, что вокалист гастролирует с новой группой."
        ],
        [
          "Sam: Yes. They played an acoustic ballad with a slower tempo, and it struck a chord with me.",
          "Сэм: Да. Они сыграли акустическую балладу в более медленном темпе, и она вызвала у меня отклик."
        ],
        [
          "Nina: The chorus was catchy. Did they come back for an encore?",
          "Нина: Припев легко запоминался. Они вернулись, чтобы сыграть на бис?"
        ],
        [
          "Sam: They did. There was loud applause, and the final piece was instrumental.",
          "Сэм: Да. Были громкие аплодисменты, а финальное произведение было инструментальным."
        ]
      ]
    },
    "situations": [
      {
        "id": "music-sold-out-status",
        "type": "choice",
        "prompt": "На странице концерта написано Sold out. Что это сообщает?",
        "options": [
          "Концерт обязательно отменён.",
          "Все билеты проданы.",
          "Вход бесплатный."
        ],
        "answer": "Все билеты проданы.",
        "explanation": "Sold out сообщает об отсутствии билетов в продаже. Для отмены используют cancelled; sold out этого не означает."
      },
      {
        "id": "music-reported-request",
        "type": "choice",
        "prompt": "Передайте просьбу «Turn it up, please» через He asked me…",
        "options": [
          "He asked me turn it up.",
          "He asked me to turned it up.",
          "He asked me to turn it up."
        ],
        "answer": "He asked me to turn it up.",
        "explanation": "Просьба в косвенной речи: ask + адресат + to + начальная форма. Местоимение остаётся внутри turn it up."
      },
      {
        "id": "music-music-idiom",
        "type": "choice",
        "prompt": "I forgot the tickets and now I have to face the music. Что говорящий имеет в виду?",
        "options": [
          "Придётся принять последствия своей ошибки.",
          "Нужно повернуться лицом к сцене.",
          "Нужно настроить инструмент."
        ],
        "answer": "Придётся принять последствия своей ошибки.",
        "explanation": "Face the music — принять критику или последствия своего поступка. Буквальный перевод про музыку здесь не подходит."
      },
      {
        "id": "music-reported-question",
        "type": "order",
        "prompt": "Соберите косвенный вопрос «Она спросила, на гастролях ли группа».",
        "tokens": [
          "tour.",
          "the",
          "asked",
          "was",
          "She",
          "band",
          "on",
          "whether"
        ],
        "answer": "She asked whether the band was on tour.",
        "explanation": "В косвенном вопросе после whether нужен порядок утверждения: the band was. Здесь was передаёт is при пересказе из прошлого."
      }
    ]
  }
];
