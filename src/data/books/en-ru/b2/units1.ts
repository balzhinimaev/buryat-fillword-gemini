import { q, target as t, type Unit } from './types';
export const units1: Unit[] = [
  {
    id: 'evidence',
    title: 'Восстановить события',
    aim: 'Отделить наблюдение от догадки и объяснить, что стоит проверить.',
    reference: 'en-21',
    reading: {
      text: `At 8.40 the dispatch screen showed “delivered”. The customer, who works from home, says nobody rang the bell. A photograph shows a brown parcel beside a blue door; the customer's front door is green. The driver remembers a diversion but cannot identify the street in the picture. The depot wants to offer a refund immediately. The customer would rather have the documents back. Before deciding what went wrong, the manager has asked for the original photograph and the driver's route.`,
      questions: [
        q(
          'Что можно установить по снимку?',
          'Цвет двери отличается',
          'Водитель потерял документы',
          'Заказ принял сосед',
          'Снимок показывает дверь, но сам по себе не устанавливает адрес.',
        ),
        q(
          'Почему менеджер запрашивает маршрут?',
          'Чтобы проверить версию об ошибочном адресе',
          'Чтобы рассчитать компенсацию',
          'Чтобы доказать, что клиент лжёт',
          'Before deciding показывает, что версия ещё требует подтверждения.',
        ),
      ],
    },
    listening: {
      text: `I checked the loading bay camera. At ten past eight, a van with our logo left the depot. I thought it was the van we were looking for, but the plate is hidden behind a post. Then I noticed a second van leaving five minutes later. Both drivers used the same exit. I can send you the footage today. Please do not tell the customer we have found the driver until we have matched a plate to the delivery record.`,
      questions: [
        q(
          'Почему первая машина ещё не опознана?',
          'Не видно номера',
          'На ней чужой логотип',
          'Запись сделана вчера',
          'Логотип общий, номер скрыт.',
        ),
        q(
          'Что сотрудник готов сделать сейчас?',
          'Прислать запись',
          'Назвать водителя',
          'Вернуть деньги',
          'Он предлагает footage, но просит отложить вывод.',
        ),
      ],
    },
    rule: 'Must have + причастие выражает сильный вывод о прошлом. Might have оставляет возможность. Если у вас только косвенный признак, назовите также способ проверить версию.',
    examples: [
      ['It might have gone to the wrong address.', 'Возможно, посылку отвезли не туда.'],
      [
        'Had we checked the plate, we would know more now.',
        'Если бы мы проверили номер, сейчас знали бы больше.',
      ],
    ],
    grammar: [
      q(
        'Выберите осторожный вывод при неполных данных.',
        'It might have been another van.',
        'It must be another van yesterday.',
        'It has to being another van.',
        'Might have been — возможная версия прошлого.',
      ),
      q(
        'Что описывает отсутствующую проверку в прошлом?',
        'If they had checked the log',
        'If they have checked the log yesterday',
        'If they would checked the log',
        'В условии о несостоявшемся прошлом используется past perfect.',
      ),
    ],
    fork: {
      scene:
        'Редактор решает, публиковать ли вывод. Нужны оба независимых источника. Один источник уже согласился, второй ещё проверяет.',
      line: 'Wait until the sources confirm it.',
      readings: ['Опубликовать после одного подтверждения', 'Дождаться подтверждения от каждого'],
      clarify: 'Publish only after both sources have confirmed the story.',
      evidence: [
        /both (?:independent )?(?:sources|witnesses).{0,30}confirm|confirmation from (?:both|each)|each source.{0,24}confirm/i,
      ],
      contradicts: /one (?:source|confirmation) is enough/i,
      cases: ['Один подтвердил, второй молчит.', 'Оба независимо подтвердили.'],
      actions: ['Подождать', 'Публиковать'],
      outcomes: [0, 1],
    },
    writing: {
      prompt:
        'Напишите менеджеру короткую записку о посылке. Приведите наблюдение, осторожную гипотезу и следующую проверку.',
      facts: [
        t('Что видно у двери?', /blue|green|door|photo/i),
        t('Как проверить версию?', /route|plate|address|record/i),
      ],
      model:
        'The photograph shows a blue door, although the customer describes a green one. The driver might have stopped at a similar address. I suggest checking the route before offering a refund.',
    },
    check: {
      text: `A rehearsal ended early. A caretaker found the side door unlocked afterwards. The lighting desk kept a log: its last command was at 7.12. A witness heard a bang but saw nothing. The stage manager says the lights had already gone out when the door was opened. Two clocks in the building disagree by four minutes.`,
      questions: [
        q(
          'Какой источник даёт время команды?',
          'Журнал пульта',
          'Свидетель',
          'Дверной замок',
          'Lighting desk kept a log.',
        ),
        q(
          'Что остаётся гипотезой?',
          'Причина отключения',
          'Наличие двух часов',
          'Сам факт звука',
          'Очевидец слышал звук, но не видел причину.',
        ),
        q(
          'Как понимать had already gone out?',
          'Свет погас раньше открытия двери',
          'Свет погас при закрытии',
          'Свет горел до конца',
          'Past perfect задаёт более ранний момент.',
        ),
        q(
          'Что нужно сверить первым?',
          'Показания часов',
          'Цвет двери',
          'Число зрителей',
          'Несовпадение времени мешает построить хронологию.',
        ),
      ],
    },
    transfer: {
      prompt:
        'Объясните режиссёру, почему нельзя уверенно связать звук с отключением, и предложите проверку.',
      facts: [
        t('Упомяните услышанный звук.', /bang|noise|sound/i),
        t('Назовите проверку времени или журнала.', /clock|log|timestamp|time record/i),
      ],
      model:
        'The bang may have been unrelated because nobody saw what caused it. Compare the clocks and the lighting log before blaming the door.',
    },
  },
  {
    id: 'tradeoffs',
    title: 'Сравнить условия',
    aim: 'Выбрать подходящий вариант, объяснить компромисс и заметить исключение.',
    reading: {
      text: `Oak Studio advertises an evening photography course for £90. Students bring a camera, and the final exhibition costs another £25. Harbour Centre charges £105, including equipment and exhibition space. Its workshops meet at noon on Saturdays. Kim owns a camera and has Saturday mornings free, but starts a shift at one. She wants her pictures in a show and can spend at most £110. Neither advertisement mentions how long the Saturday workshops last.`,
      questions: [
        q(
          'Какой курс укладывается в бюджет вместе с выставкой?',
          'Harbour',
          'Oak',
          'Оба',
          'У Oak общая цена £115.',
        ),
        q(
          'Что Ким ещё нужно узнать?',
          'Во сколько заканчивается занятие Harbour',
          'Есть ли у неё камера',
          'Цену выставки Oak',
          'Начало известно, продолжительность — нет.',
        ),
      ],
    },
    listening: {
      text: `The advertised price covers the course, not travel. If you attend all four workshops, we can lend you a camera for the whole month. Missing one workshop does not affect your certificate; you just have to return the equipment between sessions. A few people assumed that the loan was a gift. It isn't. We will ask for the camera back after the exhibition. The deposit is returned when we check the equipment.`,
      questions: [
        q(
          'Что меняется при пропуске?',
          'Условия пользования камерой',
          'Право на сертификат',
          'Стоимость билета',
          'После пропуска камеру возвращают между занятиями.',
        ),
        q(
          'Когда возвращают залог?',
          'После проверки оборудования',
          'При записи',
          'После первой фотографии',
          'Залог возвращают при выполнении условия.',
        ),
      ],
    },
    rule: 'Сначала выберите критерий сравнения. Whereas сопоставляет два факта. Provided that вводит условие, без которого рекомендация перестаёт действовать.',
    examples: [
      [
        'Oak meets in the evening, whereas Harbour starts at noon.',
        'Oak занимается вечером, а Harbour — в полдень.',
      ],
      [
        'I would choose Harbour provided that it finishes before one.',
        'Я бы выбрала Harbour при условии, что занятие закончится до часа.',
      ],
    ],
    grammar: [
      q(
        'Как обозначить обязательное условие?',
        'provided that',
        'even though',
        'as a result',
        'Provided that связывает выбор с условием.',
      ),
      q(
        'Выберите сравнение двух тарифов.',
        'One includes the show, whereas the other charges extra.',
        'One includes the show, because both are included.',
        'Despite the other charges extra.',
        'Whereas соединяет две полные части.',
      ),
    ],
    fork: {
      scene: 'Организатор обещает возместить расходы двух участников. Общий предел для обоих — £80.',
      line: 'You can spend up to eighty pounds on tickets.',
      readings: ['По £80 на человека', '£80 на двоих'],
      clarify: 'The total budget for both tickets together is eighty pounds.',
      evidence: [
        /total budget|combined (?:cost|budget)|in total|between (?:you|them)|both tickets together/i,
      ],
      contradicts: /eighty (?:pounds )?(?:each|per person)/i,
      cases: ['Два билета по £50.', 'Два билета по £35.'],
      actions: ['Одобрить', 'Отклонить'],
      outcomes: [1, 0],
    },
    writing: {
      prompt: 'Посоветуйте Ким курс. Сравните полную цену и назовите условие, которое осталось проверить.',
      facts: [
        t('Сравните затраты на выставку или итоговую цену.', /exhibit|show|115|one hundred and fifteen/i),
        t('Проверьте совместимость со сменой.', /shift|finish|end time|before one/i),
      ],
      model:
        'Harbour offers better value because its price includes the exhibition. I would ask when the Saturday workshop ends. Unless you can reach your shift by one, the cheaper total will not help.',
    },
    check: {
      text: `A shared office sells a £60 pass for ten visits; unused visits expire after thirty days. A monthly pass costs £75 and includes weekend access. The ten-visit pass is valid on weekdays only. Alex needs six weekday visits and two Sundays this month. A single Sunday ticket costs £12. The office will close for repairs next month.`,
      questions: [
        q(
          'Сколько стоит первый вариант с двумя воскресеньями?',
          '£84',
          '£60',
          '£72',
          'К £60 прибавьте дважды £12.',
        ),
        q(
          'Чем полезен абонемент за £75?',
          'Включает воскресенья',
          'Никогда не истекает',
          'Покрывает ремонт',
          'Weekend access распространяется на оба воскресенья.',
        ),
        q(
          'Когда пропадают неиспользованные визиты?',
          'Через 30 дней',
          'После шестого визита',
          'Каждое воскресенье',
          'Expire after thirty days.',
        ),
        q(
          'Что могло бы изменить выбор Алекса?',
          'Отмена воскресных визитов',
          'Цвет пропуска',
          'Имя администратора',
          'Без воскресений проход за £60 уже покрывает потребность.',
        ),
      ],
    },
    transfer: {
      prompt: 'Порекомендуйте Алексу тариф и укажите, при каком изменении другой станет выгоднее.',
      facts: [
        t('Объясните роль выходных.', /sunday|weekend/i),
        t('Сопоставьте цену или экономию.', /cost|cheaper|save|£|pounds|sixty|seventy/i),
      ],
      model:
        'Choose the monthly pass because it includes Sundays and saves nine pounds. If you cancel the weekend visits, the cheaper weekday pass will cover everything.',
    },
  },
];
