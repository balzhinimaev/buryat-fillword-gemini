import { q, target as t, type Unit } from './types';
export const units4: Unit[] = [
  {
    id: 'argument',
    title: 'Защитить точку зрения',
    aim: 'Связать тезис с доказательством и ответить на сильное возражение.',
    reading: {
      text: `A manager reports that teams with flexible starting times finished more projects last year. She argues that every team should adopt the policy. A team leader likes the idea but points out that the flexible teams were also the most experienced. She suggests comparing the same team before and after the change. Another colleague says that even a successful trial would not settle how the help desk should cover its first hour. They agree on the goal of a fair test, but they disagree about what the figures already prove.`,
      questions: [
        q(
          'Какое есть альтернативное объяснение результата?',
          'Опыт команд',
          'Более длинный год',
          'Меньше клиентов везде',
          'Меняются сразу два фактора.',
        ),
        q(
          'Что остаётся отдельной практической задачей?',
          'Обслуживание в первый час',
          'Выбор цвета формы',
          'Подсчёт лет опыта',
          'Даже хороший эксперимент не составляет график дежурств.',
        ),
      ],
    },
    listening: {
      text: `My main reason for supporting remote meetings is access. Last month two colleagues joined from towns where the last bus leaves before our meetings end. I admit we lost part of the discussion when somebody's connection failed. That is a reason to circulate notes, not a reason to exclude distant members. If the chair gives online participants a turn before closing each item, I think we can keep both access and a fair debate. We should ask those members whether that actually happens.`,
      questions: [
        q(
          'На чём основан главный довод?',
          'Доступности участия',
          'Дешёвом интернете',
          'Полном отсутствии проблем',
          'Два коллеги иначе пропустили бы встречу.',
        ),
        q(
          'Что автор предлагает проверять?',
          'Получают ли удалённые участники слово',
          'Первый автобус',
          'Возраст председателя',
          'Спросить нужно тех, кого касается изменение.',
        ),
      ],
    },
    rule: 'Сильный ответ на возражение сначала признаёт его разумную часть. Even if допускает условие, nevertheless возвращает к вашему выводу. Иллюстрируйте причину наблюдаемым примером.',
    examples: [
      [
        'Even if attendance rises, we still need evidence about quality.',
        'Даже при росте посещаемости нужны данные о качестве.',
      ],
      [
        'One objection is cost. A limited trial would reduce that risk.',
        'Есть возражение о цене. Ограниченная проба снизит риск.',
      ],
    ],
    grammar: [
      q(
        'Что показывает concession?',
        'Admittedly, the trial is small.',
        'Therefore all trials fail.',
        'As a result, however because.',
        'Admittedly вводит признание ограничения.',
      ),
      q(
        'Выберите аккуратное обобщение.',
        'The results suggest a possible link.',
        'The results prove it for every workplace.',
        'The results must prove nothing ever.',
        'Один набор данных ограничивает силу вывода.',
      ),
    ],
    fork: {
      scene: 'Команда разрешает эксперимент только на месяц, после этого требуется новое решение.',
      line: 'We support flexible hours from May.',
      readings: ['Новый график станет постоянным', 'В мае разрешён только пробный период'],
      clarify: 'We support a one-month trial; review it before making the change permanent.',
      evidence: [
        /one.month trial|trial (?:only |lasting )?(?:for )?(?:one|a) month|only (?:during|for|in) may|until the end of may|review.{0,30}before.{0,25}permanent/i,
      ],
      contradicts: /permanent (?:from|starting in) may/i,
      cases: ['Продлить на весь год без обсуждения.', 'Испытать в мае и обсудить итоги.'],
      actions: ['Согласовано', 'Нужно новое решение'],
      outcomes: [1, 0],
    },
    writing: {
      prompt:
        'Напишите команде аргумент за или против гибкого графика. Признайте ограничение данных и предложите справедливую проверку.',
      facts: [
        t('Укажите возможное влияние опыта.', /experienc|senior/i),
        t('Предложите способ сравнения.', /before|after|compar|trial|pilot/i),
      ],
      model:
        'The figures are encouraging, although experience may explain part of the difference. I support a trial with the same team before and after the change. That comparison would help us decide whether to extend flexible hours.',
    },
    check: {
      text: `A student union wants to replace printed notices with an app. Its survey reached 220 students through the app; 90% preferred digital notices. A cleaner says evening students often read the printed board after the office closes. The union treasurer proposes keeping one board for a term and counting visits. Removing every board now would save money immediately, but the survey did not reach students who never installed the app.`,
      questions: [
        q(
          'Чья позиция недопредставлена?',
          'Людей без приложения',
          'Казначея',
          'Всех пользователей приложения',
          'Ответить могли пользователи приложения.',
        ),
        q(
          'Почему 90% недостаточно для общего вывода?',
          'Выборка зависела от способа связи',
          'Ответов ровно сто',
          'Вопрос был о погоде',
          'Выборка исключила часть аудитории.',
        ),
        q(
          'Что позволяет пробный период?',
          'Измерить пользование доской',
          'Гарантировать экономию',
          'Отменить все вечерние занятия',
          'Казначей предлагает наблюдение.',
        ),
        q(
          'Какой реальный плюс у немедленного перехода?',
          'Быстрая экономия',
          'Доступ для всех доказан',
          'Бумага станет бесплатной',
          'Текст явно признаёт финансовое преимущество.',
        ),
      ],
    },
    transfer: {
      prompt: 'Ответьте казначею. Сопоставьте экономию с ограничением опроса и предложите проверку.',
      facts: [
        t('Объясните ограничение опроса.', /app|sample|survey/i),
        t('Укажите, какие данные собрать.', /count|visit|measure|board use/i),
      ],
      model:
        'The app survey misses students who never installed it. Although removing boards saves money, we should count visits to one board for a term before deciding.',
    },
  },
  {
    id: 'decision',
    title: 'Принять и объяснить решение',
    aim: 'Совместить условия из нескольких источников и изменить вывод при появлении новой информации.',
    reading: {
      text: `Two placements are open at a science museum. The outreach team travels to schools twice a week. Travel is paid back after each visit, but trainees buy their own ticket first. The archive placement is based in one building and starts later. Both offer a mentor. Only outreach trainees lead a short public activity. Lee wants to practise public speaking but cannot pay a large sum in advance. The museum sometimes buys tickets directly for volunteers, although the advertisement does not say whether trainees qualify.`,
      questions: [
        q(
          'Какая позиция лучше подходит для публичных выступлений?',
          'Outreach',
          'Archive',
          'Обе обещают одинаковые выступления',
          'Только outreach включает public activity.',
        ),
        q(
          'Что Ли следует уточнить до выбора?',
          'Может ли музей купить билеты заранее',
          'Есть ли наставник вообще',
          'Цвет архива',
          'Затруднение связано с авансированием поездок.',
        ),
      ],
    },
    listening: {
      text: `There has been a change since we published the placement leaflet. We can now buy train tickets for trainees if the school confirms the date a week in advance. Bus tickets still have to be claimed afterwards. One school usually confirms too late, so we are arranging a shared lift for that visit. The archive team can also offer one presentation at the end of term, although it will be to staff rather than to the public. Which audience would you feel more comfortable starting with?`,
      questions: [
        q(
          'При каком условии музей покупает билет на поезд?',
          'Дата подтверждена за неделю',
          'Стажёр уже работал в архиве',
          'Поездка только на автобусе',
          'If связывает покупку с подтверждением школы.',
        ),
        q(
          'Как изменилось предложение архива?',
          'Можно выступить перед сотрудниками',
          'Нужно ездить в школы',
          'Будут ежедневные публичные лекции',
          'Одно выступление для staff в конце срока.',
        ),
      ],
    },
    rule: 'Сначала назовите исходный выбор, затем новую деталь и её последствие. In light of… указывает основание пересмотра. I would be willing to… выражает согласие на условие без безусловного обещания.',
    examples: [
      [
        'In light of the new travel policy, outreach is realistic.',
        'С учётом новых правил поездок outreach стал реальным вариантом.',
      ],
      [
        'I would be willing to travel if tickets were booked in advance.',
        'Я готова ездить, если билеты будут бронировать заранее.',
      ],
    ],
    grammar: [
      q(
        'Где выбор остаётся условным?',
        'I would accept provided the dates are confirmed.',
        'I accept whatever happens.',
        'I accepted yesterday without conditions.',
        'Provided обозначает границу согласия.',
      ),
      q(
        'Что вводит основание для пересмотра?',
        'In light of the new information',
        'In spite the inform',
        'As soon the reason',
        'In light of + существительное.',
      ),
    ],
    fork: {
      scene:
        'Менеджер даёт разрешение только на расходы, которые одобрены до покупки. Квитанция подтверждает сумму, но не заменяет согласование.',
      line: 'We cover approved travel expenses.',
      readings: ['Одобрить расход можно после поездки', 'Согласование обязательно до покупки'],
      clarify: 'Get approval before you buy the ticket. A receipt alone is not enough.',
      evidence: [/approv.{0,18}before.{0,22}(?:buy|book|pay|purchas)|in advance|prior approval|pre.approv/i],
      contradicts: /approval (?:afterwards|after (?:purchase|the trip)) is (?:fine|enough)/i,
      cases: [
        'Одобрение получено на следующий день после покупки.',
        'Согласовали маршрут, затем купили билет.',
      ],
      actions: ['Возместить', 'Запросить исключение'],
      outcomes: [1, 0],
    },
    writing: {
      prompt:
        'Напишите координатору о выборе стажировки. Объясните цель и попросите подтвердить одно условие поездок.',
      facts: [
        t('Укажите желаемую аудиторию.', /public|staff|audience|school/i),
        t('Уточните оплату или бронирование.', /ticket|travel|advance|reimburs/i),
      ],
      model:
        'I would prefer outreach because I want to practise speaking to the public. Could you confirm which school visits qualify for advance tickets? If one school confirms late, I would be willing to share the lift.',
    },
    check: {
      text: `A theatre offers two trainee roles. Stage trainees work evenings and learn lighting; front-desk trainees work mornings and handle complaints. Noor wants technical experience but must catch the last bus at ten. An email adds that stage shifts finish at 9.40 except on opening nights, when a taxi is booked for trainees. Front-desk trainees may observe one lighting rehearsal, but they do not operate the desk. Noor needs written confirmation of transport before accepting.`,
      questions: [
        q(
          'Где Нур получает практику со светом?',
          'На сцене',
          'На стойке каждый день',
          'В обеих ролях поровну',
          'Наблюдать репетицию и работать за пультом — разные вещи.',
        ),
        q(
          'Когда предусмотрено такси?',
          'В дни премьер',
          'Каждый вечер',
          'Только утром',
          'Except on opening nights уточняет обычный режим.',
        ),
        q(
          'Что нужно до согласия?',
          'Письменное подтверждение транспорта',
          'Покупка осветительной установки',
          'Опыт работы с жалобами',
          'Последняя фраза задаёт условие.',
        ),
        q(
          'Как сформулировать решение точно?',
          'Принять сценическую роль при подтверждении транспорта',
          'Согласиться только на утренние смены за пультом',
          'Отказаться, потому что такси никогда нет',
          'Выбор должен сочетать цель и ограничение.',
        ),
      ],
    },
    transfer: {
      prompt: 'Ответьте театру от лица Нур. Свяжите техническую цель с условием о возвращении домой.',
      facts: [
        t('Назовите желаемую работу.', /light|stage|technical/i),
        t('Уточните транспорт.', /taxi|transport|last bus/i),
      ],
      model:
        'I would like the stage placement because I want to work with lighting. Could you confirm in writing that a taxi is arranged on opening nights?',
    },
  },
];
