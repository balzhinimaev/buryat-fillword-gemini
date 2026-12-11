import type { ExpressionTopic } from './expressions';

// Original teaching material; editorial references: docs/digital-content-20261211.md.
export const digitalTopics: ExpressionTopic[] = [
  {
    "id": "digital-files",
    "chapter": "en-23",
    "title": "Цифровая жизнь: экран, регистрация и доступ",
    "body": "Browser — браузер, а tab — отдельная вкладка в нём; cursor — курсор или указатель на экране. Inbox — папка входящих сообщений, spam — нежелательные сообщения, thumbnail — маленькое изображение для предварительного просмотра. Password — пароль, device — устройство, permission — разрешение на конкретный доступ или действие. Recovery здесь означает восстановление доступа к аккаунту, а не выздоровление. Reset a password — задать пароль заново; формы reset–reset–reset. Sync — синхронизировать данные между устройствами. Синхронизация может переносить и удаления, поэтому sync не равнозначно уже изученному back up — сделать резервную копию. Sign up for a service — зарегистрироваться; log in to your account — войти в существующий аккаунт. Не создавайте в речи новый аккаунт, когда имеете в виду обычный вход. Fill in a form и fill a form in — заполнить форму; с местоимением fill it in. Американский вариант fill out a form тоже употребляется. Zoom in on an image — увеличить изображение, zoom out — уменьшить масштаб и увидеть больше вокруг. Opt in to email updates означает выбрать получение писем, opt out of them — отказаться от участия или получения. В этих сочетаниях in и out не заменяют предлоги to и of. Отказ от рассылки сам по себе не означает удаления аккаунта. Технические слова — тематическое расширение, а не обязательный список уровня B1. Прочитайте примеры, затем выберите действие по ситуации.",
    "items": [
      {
        "id": "expression-digital-sign-up",
        "text": "sign up",
        "ru": "зарегистрироваться; записаться",
        "example": [
          "I signed up for the course and then logged in to my account.",
          "Я записался на курс, а затем вошёл в свой аккаунт."
        ],
        "note": "Sign up for a course/service — зарегистрироваться или записаться; log in — войти в уже созданный аккаунт. Здесь sign up не разделяется: I signed up for the course.",
        "prompt": "I signed ___ for the online course. — Я зарегистрировался на онлайн-курс.",
        "answers": [
          "up"
        ]
      },
      {
        "id": "expression-digital-fill-in",
        "text": "fill in",
        "ru": "заполнить форму",
        "example": [
          "Here is the form. Could you fill it in?",
          "Вот форма. Не могли бы вы её заполнить?"
        ],
        "note": "Fill in the form / fill the form in, но fill it in. Также употребляется fill out the form / fill it out, особенно в американском английском. Это не fill someone in — сообщить человеку недостающие сведения.",
        "prompt": "Please fill it ___. — Заполните форму; допустимы изученные варианты fill in и fill out.",
        "answers": [
          "in",
          "out"
        ]
      },
      {
        "id": "expression-digital-zoom-in",
        "text": "zoom in",
        "ru": "увеличить масштаб изображения",
        "example": [
          "Zoom in on the photo to read the small label.",
          "Увеличьте фотографию, чтобы прочитать маленькую надпись."
        ],
        "note": "Zoom in увеличивает масштаб, поэтому видна меньшая часть изображения, но крупнее. Объект после on: zoom in on the photo.",
        "prompt": "Zoom ___ on the photo to make the label larger. — Увеличьте масштаб фотографии.",
        "answers": [
          "in"
        ]
      },
      {
        "id": "expression-digital-zoom-out",
        "text": "zoom out",
        "ru": "уменьшить масштаб изображения",
        "example": [
          "Zoom out to see the whole map.",
          "Уменьшите масштаб, чтобы увидеть всю карту."
        ],
        "note": "Zoom out уменьшает масштаб и позволяет увидеть более широкую область. Это не закрытие вкладки и не удаление изображения.",
        "prompt": "Zoom ___ to see the whole map. — Уменьшите масштаб карты.",
        "answers": [
          "out"
        ]
      },
      {
        "id": "expression-digital-opt-in",
        "text": "opt in",
        "ru": "выбрать участие; согласиться на получение",
        "example": [
          "I opted in to weekly email updates.",
          "Я согласился получать еженедельные письма с новостями."
        ],
        "note": "Opt in to something — самостоятельно выбрать участие или получение. Здесь in to пишется как два слова: in относится к opt in, to вводит выбранную услугу.",
        "prompt": "I opted ___ to weekly email updates. — Я согласился получать еженедельные письма.",
        "answers": [
          "in"
        ]
      },
      {
        "id": "expression-digital-opt-out",
        "text": "opt out",
        "ru": "отказаться от участия или получения",
        "example": [
          "You can opt out of these emails at any time.",
          "Вы можете отказаться от этих писем в любое время."
        ],
        "note": "Opt out of something — отказаться от участия или прекратить его. Opt out of emails не означает автоматически закрыть аккаунт; нужно назвать, от чего именно вы отказываетесь.",
        "prompt": "You can opt out ___ these emails. — Можно отказаться от этих писем; впишите предлог.",
        "answers": [
          "of"
        ]
      }
    ],
    "rolePlay": {
      "title": "Диалог: открыть изображение и настроить письма",
      "task": "Прочитайте разговор по ролям. В своей версии замените фотографию другим файлом и назовите нужное действие: зарегистрироваться, войти или восстановить доступ. Используйте zoom in / zoom out и объясните выбор писем через opt in / opt out. Это самостоятельная речевая тренировка: автоматические задания оценивают текстовые ответы, а не произношение.",
      "dialogue": [
        [
          "Mia: Do I need to sign up again on this device?",
          "Мия: На этом устройстве нужно зарегистрироваться заново?"
        ],
        [
          "Leo: No, you already have an account. Just log in with your password.",
          "Лео: Нет, у тебя уже есть аккаунт. Просто войди со своим паролем."
        ],
        [
          "Mia: I can see a thumbnail in my inbox, but the label is tiny.",
          "Мия: Я вижу миниатюру во входящих, но надпись очень мелкая."
        ],
        [
          "Leo: Open the photo in a new tab and zoom in on the label.",
          "Лео: Открой фотографию в новой вкладке и увеличь надпись."
        ],
        [
          "Mia: That worked. Can I opt out of the weekly emails?",
          "Мия: Получилось. Можно отказаться от еженедельных писем?"
        ],
        [
          "Leo: Yes. Open the email settings. You can keep your account without receiving those emails.",
          "Лео: Да. Открой настройки писем. Можно сохранить аккаунт и не получать эти письма."
        ]
      ]
    },
    "situations": [
      {
        "id": "digital-existing-account",
        "type": "choice",
        "prompt": "У вас уже есть аккаунт, а сейчас нужно открыть его на другом устройстве. Какую инструкцию выбрать?",
        "options": [
          "Sign up for a new account.",
          "Log in to your existing account.",
          "Opt out of weekly emails."
        ],
        "answer": "Log in to your existing account.",
        "explanation": "Log in — войти в существующий аккаунт. Sign up создаёт регистрацию, opt out относится к отказу от указанной услуги или участия."
      },
      {
        "id": "digital-fill-pronoun",
        "type": "order",
        "prompt": "Соберите вежливую просьбу «Не могли бы вы заполнить её?» о форме.",
        "tokens": [
          "in?",
          "you",
          "it",
          "Could",
          "fill"
        ],
        "answer": "Could you fill it in?",
        "explanation": "У разделяемого fill in местоимение it ставится между глаголом и частицей. После could нужна начальная форма fill."
      },
      {
        "id": "digital-sync-backup",
        "type": "choice",
        "prompt": "Сервис синхронизирует файлы, включая их удаление, между устройствами. Что из этого следует?",
        "options": [
          "Sync всегда означает независимую резервную копию.",
          "Sync — другое название выхода из аккаунта.",
          "Синхронизация сама по себе не гарантирует отдельную резервную копию."
        ],
        "answer": "Синхронизация сама по себе не гарантирует отдельную резервную копию.",
        "explanation": "Sync поддерживает согласованность данных и может переносить удаления. Back up означает сделать резервную копию; это другая задача."
      },
      {
        "id": "digital-opt-out-scope",
        "type": "choice",
        "prompt": "“You have opted out of weekly emails.” Что подтверждено этим сообщением?",
        "options": [
          "Вы отказались от еженедельных писем.",
          "Ваш аккаунт удалён.",
          "Ваш пароль изменён."
        ],
        "answer": "Вы отказались от еженедельных писем.",
        "explanation": "Opt out of weekly emails касается именно писем. Ни удаление аккаунта, ни смена пароля в сообщении не указаны."
      }
    ]
  },
  {
    "id": "digital-repair",
    "chapter": "en-25",
    "title": "Цифровая жизнь: описать сбой и проверить причину",
    "body": "Описывайте наблюдение отдельно от предполагаемой причины. Freeze — зависнуть и перестать отвечать: freeze–froze–frozen. Crash — аварийно завершить работу; это не доказывает потерю файлов. Glitch — обычно небольшой технический сбой, outage — перерыв в работе сервиса или снабжения. Bandwidth — пропускная способность канала, то есть объём передаваемых данных за единицу времени; latency — задержка передачи. Высокая bandwidth не гарантирует низкую latency. Toggle — переключить между двумя состояниями; cache — кэш, временно сохранённые данные; clipboard — буфер обмена для скопированного или вырезанного; screenshot — снимок экрана. Reconnect — подключиться заново, troubleshoot — выявлять и устранять неполадки. Это словарь для описания действий, а не универсальная инструкция по ремонту. The app froze — наблюдение в прошлом. It might have crashed — предположение о прошлом: might have + третья форма. It must have frozen выражает сильный вывод по признакам, а не обязанность; must not обычно выражает запрет, тогда как невозможность здесь передают через cannot/can’t have. Если причина ещё не установлена, We cannot rule it out оставляет её возможной. Rule it out — исключить вариант; sort it out — разобраться с проблемой. Оба оборота разделяются с местоимением. Go down здесь означает, что сервис перестал работать; cut out — что устройство внезапно перестало работать. Up and running описывает рабочее состояние системы, back on track — возвращение дела к нормальному ходу. Идиомы необязательны: в техническом сообщении можно сказать working again или progressing normally again. Не выдавайте предположение за установленный диагноз.",
    "items": [
      {
        "id": "expression-digital-go-down",
        "text": "go down",
        "ru": "перестать работать (о системе или сервисе)",
        "example": [
          "The website went down during the lesson.",
          "Сайт перестал работать во время урока."
        ],
        "note": "В цифровом контексте go down означает стать недоступным или перестать работать. Формы go–went–gone. Это не download — скачать файл.",
        "prompt": "The website ___ down during the lesson. — Сайт перестал работать; поставьте go в Past Simple.",
        "answers": [
          "went"
        ]
      },
      {
        "id": "expression-digital-cut-out",
        "text": "cut out",
        "ru": "внезапно перестать работать (об устройстве)",
        "example": [
          "The microphone kept cutting out during the call.",
          "Во время звонка микрофон постоянно переставал работать."
        ],
        "note": "Cut out без дополнения описывает внезапную остановку оборудования; kept cutting out — повторяющиеся сбои. Это не cut something out — вырезать или исключить что-то. Формы cut–cut–cut.",
        "prompt": "The microphone kept cutting ___. — Микрофон постоянно переставал работать.",
        "answers": [
          "out"
        ]
      },
      {
        "id": "expression-digital-rule-out",
        "text": "rule out",
        "ru": "исключить возможную причину или вариант",
        "example": [
          "We cannot rule out a connection problem yet.",
          "Мы пока не можем исключить проблему с подключением."
        ],
        "note": "Rule out a problem / rule a problem out, но rule it out. Cannot rule it out значит «это всё ещё возможно», а не «это точно причина».",
        "prompt": "We cannot rule ___ out yet. — Пока нельзя исключить это; замените a connection problem местоимением.",
        "answers": [
          "it"
        ]
      },
      {
        "id": "expression-digital-sort-out",
        "text": "sort out",
        "ru": "разобраться с проблемой; устранить её",
        "example": [
          "There is a problem with the sound. We will sort it out.",
          "Есть проблема со звуком. Мы с ней разберёмся."
        ],
        "note": "Sort out the problem / sort the problem out, но sort it out. В данном контексте это решение проблемы, не сортировка предметов по группам.",
        "prompt": "We will sort it ___. — Мы разберёмся с этой проблемой.",
        "answers": [
          "out"
        ]
      },
      {
        "id": "expression-digital-up-running",
        "text": "be up and running",
        "ru": "работать; быть в рабочем состоянии",
        "example": [
          "The service is up and running again.",
          "Сервис снова работает."
        ],
        "note": "Оборот описывает систему, устройство или организацию, которые уже функционируют. Нейтрально: be working / be operational. Again уточняет восстановление после перерыва; без again речь может идти о первом запуске.",
        "prompt": "The service is up and ___ again. — Сервис снова работает.",
        "answers": [
          "running"
        ]
      },
      {
        "id": "expression-digital-back-track",
        "text": "be back on track",
        "ru": "снова идти по плану; вернуться к нормальному ходу",
        "example": [
          "After the connection was restored, our lesson was back on track.",
          "После восстановления соединения наш урок снова пошёл по плану."
        ],
        "note": "Идиома о возвращении дела к нормальному ходу. Нейтрально: be progressing normally again. Рабочий сервер может быть up and running, но проект ещё не обязательно back on track: могут оставаться другие задержки.",
        "prompt": "Our lesson is back on ___. — Наш урок снова идёт по плану.",
        "answers": [
          "track"
        ]
      }
    ],
    "rolePlay": {
      "title": "Диалог: выяснить причину прерванного урока",
      "task": "Разыграйте обращение за помощью. Один участник описывает наблюдаемый сбой и время, другой высказывает предположение с might have и уточняет, какую причину пока нельзя исключить. Завершите разговор двумя разными итогами: система работает, а занятие вернулось к плану. Это самостоятельная речевая тренировка без автоматической оценки устной речи.",
      "dialogue": [
        [
          "Sam: The app froze during the lesson, and the microphone kept cutting out.",
          "Сэм: Приложение зависло во время урока, а микрофон постоянно переставал работать."
        ],
        [
          "Nina: It might have been a connection problem. Did the website go down too?",
          "Нина: Возможно, была проблема с подключением. Сайт тоже перестал работать?"
        ],
        [
          "Sam: Yes, but I do not know why. I took a screenshot of the error message.",
          "Сэм: Да, но я не знаю почему. Я сделал снимок экрана с сообщением об ошибке."
        ],
        [
          "Nina: We cannot rule out a service outage yet. I will check its status and help you troubleshoot.",
          "Нина: Пока нельзя исключить перерыв в работе сервиса. Я проверю его состояние и помогу разобраться с неполадками."
        ],
        [
          "Sam: The service is up and running again. I can reconnect now.",
          "Сэм: Сервис снова работает. Теперь я могу подключиться заново."
        ],
        [
          "Nina: Good. Let us check the sound so we can get the lesson back on track.",
          "Нина: Хорошо. Давай проверим звук, чтобы вернуть урок к нормальному ходу."
        ]
      ]
    },
    "situations": [
      {
        "id": "digital-bandwidth-latency",
        "type": "choice",
        "prompt": "Канал передаёт большой объём данных, но отклик запаздывает. Как точнее описать эти разные свойства?",
        "options": [
          "High bandwidth always means low latency.",
          "High bandwidth and high latency can occur together.",
          "Bandwidth and latency mean exactly the same thing."
        ],
        "answer": "High bandwidth and high latency can occur together.",
        "explanation": "Bandwidth описывает пропускную способность, latency — задержку. Они связаны с качеством соединения, но одно не гарантирует другого."
      },
      {
        "id": "digital-might-have",
        "type": "choice",
        "prompt": "Вы не уверены в причине остановки приложения. Выберите грамматически правильное предположение о прошлом.",
        "options": [
          "The app might have froze.",
          "The app must not freeze yesterday.",
          "The app might have frozen."
        ],
        "answer": "The app might have frozen.",
        "explanation": "После might have нужна третья форма: freeze–froze–frozen. Might сохраняет неопределённость; это не установленная причина."
      },
      {
        "id": "digital-rule-pronoun",
        "type": "order",
        "prompt": "Соберите фразу «Пока мы не можем исключить это».",
        "tokens": [
          "out",
          "cannot",
          "yet.",
          "We",
          "it",
          "rule"
        ],
        "answer": "We cannot rule it out yet.",
        "explanation": "Rule out разделяется с местоимением: rule it out. Cannot здесь означает, что оснований исключить вариант пока нет, а не доказывает этот вариант."
      },
      {
        "id": "digital-restored-meaning",
        "type": "choice",
        "prompt": "Сервер уже работает, но из-за других задержек занятие ещё не вернулось к плану. Выберите точное описание.",
        "options": [
          "The server is up and running, but the lesson is not back on track yet.",
          "The lesson is back on track, so the server must still be down.",
          "Up and running means the server is still unavailable."
        ],
        "answer": "The server is up and running, but the lesson is not back on track yet.",
        "explanation": "Up and running описывает работоспособность. Back on track — нормальный ход занятия или проекта; восстановление сервера само по себе этого не гарантирует."
      }
    ]
  }
];
