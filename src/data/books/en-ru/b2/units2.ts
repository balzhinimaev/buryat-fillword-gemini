import { q, target as t, type Unit } from './types';
export const units2: Unit[] = [
  {
    id: 'negotiate',
    title: 'Договориться при изменении планов',
    aim: 'Уточнить ограничение, предложить альтернативу и подтвердить решение.',
    reference: 'en-22',
    reading: {
      text: `Four volunteers plan a workshop for Thursday. Mia can set up the equipment but has to leave at noon. Tom can teach without her, provided someone else locks the hall. The caretaker will be there until four. Last year the team moved the whole event whenever a volunteer was absent. This year they want to keep bookings whenever it is safe to do so. Their old message still says “Let us know if everyone cannot attend.” Two volunteers have interpreted it differently.`,
      questions: [
        q(
          'При каком условии Том может преподавать один?',
          'Кто-то запрёт зал',
          'Мия останется до четырёх',
          'Все отменят бронь',
          'Provided someone else locks the hall.',
        ),
        q(
          'Как изменилась цель команды?',
          'Сохранять мероприятие, когда это возможно',
          'Переносить его при каждом отказе',
          'Сократить число участников',
          'В тексте сравниваются прошлогоднее правило и новая цель.',
        ),
      ],
    },
    listening: {
      text: `I know I originally asked for the early train. My appointment has moved, so leaving early is no longer important. Getting home before six on Sunday still is. The cheap return reaches our station at five fifty, but the station bus only runs on weekdays. Could you check how long the walk takes? If it is more than ten minutes, I would rather pay for the earlier return than risk missing the handover at home.`,
      questions: [
        q(
          'Какое условие осталось обязательным?',
          'Быть дома до шести',
          'Выехать первым поездом',
          'Купить самый дешёвый билет',
          'Home before six still is — ограничение сохранилось.',
        ),
        q(
          'Почему прибытия в 17:50 может не хватить?',
          'От станции ещё нужно идти',
          'Поезд только по будням',
          'Приём перенесли на воскресенье',
          'Автобуса в воскресенье нет.',
        ),
      ],
    },
    rule: 'Could we…? смягчает предложение. Would that still work if…? проверяет предел договорённости. Neither означает «ни один из двух», either — «любой из двух» в утвердительной фразе.',
    examples: [
      ['Would that still work if Mia left at noon?', 'Получится ли, если Мия уйдёт в полдень?'],
      ['Either trainer can lead the session alone.', 'Любой из двух тренеров может провести занятие один.'],
    ],
    grammar: [
      q(
        'Уточните условие без давления.',
        'Would that still work if the bus were late?',
        'You agree already, correct!',
        'Why you are late every day?',
        'Условный вопрос даёт собеседнику возможность возразить.',
      ),
      q(
        'Как однозначно сказать «ни один из двоих не свободен»?',
        'Neither of them is free.',
        'Both of them are free.',
        'Either one is free.',
        'Neither исключает обоих.',
      ),
    ],
    fork: {
      scene: 'Для мастер-класса достаточно одного тренера. Перенос нужен только при отсутствии обоих.',
      line: 'If both trainers can’t come, move the workshop to Friday.',
      readings: ['Перенести, если не получится собрать обоих', 'Перенести, только если не придёт ни один'],
      clarify: 'One trainer is enough. Move it only if neither trainer can come.',
      evidence: [
        /(?:one|either|a single) (?:trainer|of them).{0,26}(?:enough|sufficient|alone|own)|only if (?:neither|no trainer)|only if both.{0,20}(?:absent|unavailable)|as long as (?:one|either)|on (?:his|her|their) own/i,
      ],
      contradicts:
        /both trainers (?:are (?:required|needed)|must (?:attend|come))|only if both (?:can come|attend)/i,
      cases: ['Мия заболела, Том придёт.', 'Оба тренера заболели.'],
      actions: ['Оставить четверг', 'Перенести на пятницу'],
      outcomes: [0, 1],
    },
    writing: {
      prompt:
        'Сообщите команде принятое решение. Объясните, когда занятие состоится и при каком условии вы его перенесёте.',
      facts: [
        t(
          'Поясните, достаточно ли одного преподавателя.',
          /one trainer|either|alone|on (?:his|her|their) own/i,
        ),
        t('Назовите план на случай отмены.', /friday|postpone|reschedule|move the/i),
      ],
      model:
        'One trainer is enough to teach the workshop, provided the caretaker can lock the hall. If neither trainer can attend, we will move the session to Friday and email everyone.',
    },
    check: {
      text: `A guide offers a riverside walk until 3.30. The accessible bridge closes at three for repairs. The alternative route includes steps. One guest uses a wheelchair. The guide could start thirty minutes earlier and cross before the closure, but guests must confirm by noon. An organiser suggests simply shortening the coffee break at the end.`,
      questions: [
        q(
          'Какое изменение решает главную проблему?',
          'Перейти мост до трёх',
          'Укоротить кофе после прогулки',
          'Выбрать ступени',
          'Доступный переход закрывается раньше окончания.',
        ),
        q(
          'Кто должен подтвердить раннее начало?',
          'Гости',
          'Рабочие',
          'Владелец кафе',
          'Guests must confirm by noon.',
        ),
        q(
          'Что означает closure здесь?',
          'Временное закрытие',
          'Снос навсегда',
          'Конец экскурсии',
          'Мост закрывают на ремонт.',
        ),
        q(
          'Почему предложение о кофе недостаточно?',
          'Оно не меняет момент перехода',
          'Все хотят больше кофе',
          'Кафе открыто только утром',
          'Перерыв запланирован в конце.',
        ),
      ],
    },
    transfer: {
      prompt:
        'Предложите гостям безопасное изменение плана и задайте вопрос, который позволит его утвердить.',
      facts: [
        t('Учтите доступный переход.', /bridge|wheelchair|accessible/i),
        t('Назовите срок или изменение времени.', /noon|earlier|before three|before 3/i),
      ],
      model:
        'Could we start earlier so everyone crosses the accessible bridge before three? Please confirm by noon whether the earlier start works for you.',
    },
  },
  {
    id: 'viewpoints',
    title: 'Услышать чужую позицию',
    aim: 'Восстановить аргументы двух сторон и отличить уступку от согласия.',
    reading: {
      text: `When the town proposed a car-free market square, shop owners did not all respond alike. “Fewer cars could make the market more pleasant,” wrote a florist, “but our deliveries arrive before the first bus.” A bookseller supported the proposal on condition that disability taxis could still stop by the door. The council newsletter described both letters as objections. A reporter asked to see the originals before publishing that description. Neither shopkeeper had asked the council to abandon the trial.`,
      questions: [
        q(
          'Что общего у двух писем?',
          'Оба автора допускают пробный проект с условиями',
          'Оба требуют отменить проект',
          'Обеим лавкам нужны ночные автобусы',
          'Neither had asked to abandon the trial.',
        ),
        q(
          'Зачем журналист запросил письма?',
          'Проверить, точно ли переданы позиции',
          'Сверить цены',
          'Узнать дату выборов',
          'Newsletter свёл разные оговорки к objections.',
        ),
      ],
    },
    listening: {
      text: `Host: Would a later opening time help the library? Lou: Our entrance count is low before ten, so I would try moving those hours to the evening. Pat: The count is accurate. What it misses is that a small number of people rely on the morning computers to apply for jobs. Lou: That is fair. Could we keep two mornings and measure computer use separately? Pat: I could support a trial on that basis, as long as we publish the results.`,
      questions: [
        q(
          'Какую часть аргумента Лу принимает Пэт?',
          'Число посетителей действительно мало',
          'Утренние часы бесполезны',
          'Библиотеку нужно закрыть',
          'The count is accurate признаёт данные, а не вывод.',
        ),
        q(
          'С чем согласился Пэт к концу?',
          'С ограниченной пробой и публикацией итогов',
          'С постоянным закрытием утром',
          'С подсчётом только книг',
          'Уступка зависит от условий.',
        ),
      ],
    },
    rule: 'I take your point признаёт часть аргумента. However вводит границу согласия. Передавая чужую позицию, сохраните степень уверенности: might help слабее, чем will solve.',
    examples: [
      [
        'Although she accepts the figures, she questions the conclusion.',
        'Она принимает цифры, но сомневается в выводе.',
      ],
      ['He suggested a trial rather than a permanent change.', 'Он предложил пробный период.'],
    ],
    grammar: [
      q(
        'Как сохранить осторожность “It might work”?',
        'She said it might work.',
        'She guaranteed success.',
        'She said it had failed.',
        'Модальность важна при пересказе.',
      ),
      q(
        'Какая связка выражает уступку?',
        'Even though the sample is small, it is useful.',
        'Due to the sample is small.',
        'Therefore the sample although.',
        'После even though следует полное предложение.',
      ),
    ],
    fork: {
      scene: 'Редактор разрешает опубликовать только цитату, разрешения на публикацию имени нет.',
      line: 'She agreed to be quoted in the article.',
      readings: ['Напечатать цитату с именем', 'Напечатать цитату анонимно'],
      clarify: 'You can use the quote, but keep her name out of the article.',
      evidence: [
        /anonym|without (?:using |giving )?(?:her |the )?name|keep her name out|do not (?:name|identify)|don't (?:name|identify)/i,
      ],
      contradicts: /include her (?:full )?name|give her full name/i,
      cases: ['Редактор указал полное имя.', 'Редактор указал только «сотрудница».'],
      actions: ['Разрешить публикацию', 'Вернуть на правку'],
      outcomes: [1, 0],
    },
    writing: {
      prompt:
        'Напишите краткую заметку о библиотеке. Покажите общую позицию Лу и Пэт, их разногласие и компромисс.',
      facts: [
        t('Упомяните компьютер или поиск работы.', /computer|job/i),
        t('Объясните испытание нового расписания.', /trial|test|two mornings/i),
      ],
      model:
        'Both speakers accept the low morning count. However, Pat points out that the computers are essential for job applications. Lou proposes keeping two mornings during a trial and measuring computer use separately.',
    },
    check: {
      text: `Mo wants subtitles on every club video because viewers often watch on noisy buses. Ren agrees that access matters, but says volunteers spend hours correcting automatic captions. She suggests captioning the safety guides first. Mo replies that a silent mistake in a safety guide could be serious and offers to review those captions personally. The final decision is to assess the workload after four guides.`,
      questions: [
        q(
          'Что Рен признаёт?',
          'Ценность доступности',
          'Бесполезность подписей',
          'Точность всех субтитров',
          'Ren agrees that access matters.',
        ),
        q(
          'Что ограничивает объём работы?',
          'Ручная проверка субтитров',
          'Число автобусов',
          'Длина смены водителя',
          'Volunteers spend hours correcting.',
        ),
        q(
          'Что предложил Мо?',
          'Лично проверить подписи к инструкциям',
          'Отложить безопасность',
          'Убрать звук',
          'Offers to review those captions personally.',
        ),
        q(
          'Когда заново оценят нагрузку?',
          'После четырёх инструкций',
          'Через четыре года',
          'До любых правок',
          'Последнее предложение задаёт срок.',
        ),
      ],
    },
    transfer: {
      prompt: 'Перескажите решение клуба так, чтобы никто не решил, будто Рен выступает против доступности.',
      facts: [
        t('Объясните затраты на проверку.', /time|hours|workload|effort/i),
        t('Назовите материал, с которого начнут.', /safety|guide/i),
      ],
      model:
        'Ren supports access, although reviewing captions takes time. They will start with the safety guides and assess the workload after the first four.',
    },
  },
];
