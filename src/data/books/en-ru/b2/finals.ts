import { q, target as t, type FinalSource, type FinalSpeaking, type FinalWriting } from './types';
export const finalReading: FinalSource[] = [
  {
    title: 'Кому подходит новый читальный зал?',
    text: `Proposal from the university: The unused ground floor could become a quiet reading room. The budget covers movable desks or better sound insulation, but not both. A pilot upstairs last term attracted many students during exams. Attendance fell sharply once exams ended. The university argues that even occasional demand justifies providing a quiet room, since students who live in shared accommodation have few alternatives.

Letter from the access group: We welcome a ground-floor room, but the pilot upstairs tells us little about demand among students who cannot use stairs. Movable desks would help us run workshops outside exam season. Still, a space described as quiet must actually protect readers from noise. Before ordering furniture, test how much sound comes through the wall during an evening rehearsal next door. If ordinary conversation is already difficult to hear, we would reconsider the insulation budget.`,
    questions: [
      q(
        'Почему авторы письма сомневаются в полноте данных пилота?',
        'Он исключил часть возможных посетителей',
        'В пилоте не было экзаменов',
        'Он проходил в репетиционном зале',
        'Наверх могли попасть не все.',
      ),
      q(
        'Как университет обосновывает проект?',
        'Некоторым студентам негде читать в тишине',
        'Зал будет постоянно полным',
        'Мебель достанется бесплатно',
        'Даже эпизодический спрос важен для конкретной группы.',
      ),
      q(
        'При каком результате группа пересмотрит бюджет?',
        'Если репетиция мешает слышать обычный разговор',
        'Если столы легко передвигаются',
        'Если посещаемость на экзаменах растёт',
        'Это проверка звуковой изоляции.',
      ),
      q(
        'Какая рекомендация согласуется с обоими текстами?',
        'Оценить шум перед выбором между мебелью и изоляцией',
        'Сразу потратить весь бюджет на мебель',
        'Закрыть проект после экзаменов',
        'Ограниченный бюджет требует проверки до решения.',
      ),
    ],
  },
  {
    title: 'Одна ли картина у отчёта и письма?',
    text: `Pilot report: A mobile repair team visited five neighbourhoods. The number of appliances that people brought in increased every week. Organisers call this evidence of growing trust. However, the report counts visits rather than households. Some repairs needed a second appointment when spare parts arrived. Charging a small fee next term would allow the team to purchase parts in advance.

Volunteer letter: Trust may well be growing, but the queue also grew after our second electrician left. A fee might discourage people with small problems, precisely the ones we can fix quickly. I would try booking short inspections separately before introducing a fee. We should record whether visitors are returning to collect an appliance or bringing something new. If separating appointments cuts waiting time but leaves us unable to afford parts, I would reconsider a modest charge.`,
    questions: [
      q(
        'Почему число посещений нельзя приравнять к числу семей?',
        'Одно устройство могли принести и забрать в разные дни',
        'Пять районов имеют одну семью',
        'Все ремонты были бесплатны навсегда',
        'Отчёт считает визиты.',
      ),
      q(
        'В чём стороны согласны?',
        'Рост доверия возможен',
        'Плата уже обязательна',
        'Очередь точно вызвана доверием',
        'Волонтёр допускает объяснение отчёта.',
      ),
      q(
        'Какую альтернативу волонтёр хочет проверить?',
        'Отдельную запись на короткий осмотр',
        'Закрытие мастерской',
        'Платную запись только для старых клиентов',
        'Предлагается разделить типы визитов.',
      ),
      q(
        'При каком условии волонтёр готов пересмотреть плату?',
        'Ожидание сократится, но денег на детали всё равно мало',
        'Электрик вернётся немедленно',
        'Число районов станет больше',
        'Это явно оговорено в последнем предложении.',
      ),
    ],
  },
];
export const finalListening: FinalSource[] = [
  {
    title: 'Переговоры о вечернем автобусе',
    text: `Interview. The chair asked why passengers rarely used the last bus. The driver said the timetable looked convenient on paper, but the cinema often finished ten minutes after the bus had gone. Moving the service later would help those passengers. The hospital representative disagreed with a permanent change. Staff ending an early evening shift already waited long enough, she said. The driver accepted that point and suggested testing the later bus on Fridays only.

Update from the operator. They have agreed to a four-week trial. It will cover Friday evenings, unless the hospital announces a major event that requires the original timetable. Ticket sales will be compared with the same four Fridays last year. The chair also wants brief interviews with people who still do not use the bus. A rise in sales alone would not reveal whose journey had become harder.`,
    questions: [
      q(
        'Почему водитель предлагает сдвиг?',
        'Кино заканчивается после отправления',
        'В автобусе не хватает мест',
        'Больница закрывается по пятницам',
        'Проблема — несовпадение времени.',
      ),
      q(
        'Что беспокоит представительницу больницы?',
        'Сотрудники будут дольше ждать',
        'Нельзя купить билет',
        'Испытание длится год',
        'Она говорит о конце ранней вечерней смены.',
      ),
      q(
        'Когда сохранится исходное расписание?',
        'При особом мероприятии больницы',
        'Каждую пятницу',
        'Если идёт фильм',
        'Unless вводит исключение.',
      ),
      q(
        'Зачем опрашивать тех, кто не ездит?',
        'Продажи не показывают, кому стало неудобнее',
        'У них больше билетов',
        'Чтобы отменить сравнение',
        'Это второй источник данных.',
      ),
    ],
  },
  {
    title: 'Переезд общественной кухни',
    text: `A cook explained that moving the community kitchen to the sports centre would give volunteers better equipment. She warned that the larger oven took longer to heat, so opening the doors earlier would not by itself mean serving lunch earlier. A visitor welcomed the accessible entrance but pointed out that the centre was further from the bus stop. He suggested keeping takeaway collection at the old building.

Here is the decision. For six Saturdays, meals will be cooked at the centre, and a volunteer will take a limited number of portions back to the old building. Those portions must be reserved by Thursday evening. Walk-in visitors can still eat at the centre. Organisers will measure how many portions are left at each site and ask visitors about the journey. They will decide where to operate permanently only after reviewing both sets of results.`,
    questions: [
      q(
        'Почему раннее открытие не гарантирует ранний обед?',
        'Печь дольше разогревается',
        'Повара приезжают на автобусе',
        'Центр закрыт утром',
        'Предостережение относится к оборудованию.',
      ),
      q(
        'Какие преимущества и недостатки видит посетитель?',
        'Вход доступнее, остановка дальше',
        'Еда дешевле, печь меньше',
        'Обед позже, меню короче',
        'В его реплике два противоположных аспекта.',
      ),
      q(
        'Для чего нужна бронь к вечеру четверга?',
        'Для порции в прежнем здании',
        'Для любого посещения центра',
        'Для поездки на автобусе',
        'Walk-in visitors по-прежнему едят в центре.',
      ),
      q(
        'От чего зависит постоянный выбор?',
        'От остатков порций и отзывов о дороге',
        'Только от размера печи',
        'Только от числа волонтёров',
        'Решение примут после проверки обоих наборов данных.',
      ),
    ],
  },
];
export const finalWriting: FinalWriting[] = [
  {
    title: 'Рекомендация организаторам',
    brief: `An evening festival has two possible venues. The hall costs £180 and ends at 9 pm. The garden costs £100, closes at 8 pm and has no rain cover. A late message from the band says its singer cannot arrive before 7.30. The treasurer prefers the garden. An accessibility volunteer notes that both entrances have ramps, but only the hall has an accessible toilet.`,
    prompt:
      'Напишите организаторам рекомендацию на 180–220 слов. Сравните площадки, ответьте на довод казначея, учтите позднее сообщение и предложите следующий шаг.',
    facts: [
      t('Сопоставьте площадки.', /garden/i),
      t('Учтите альтернативу в зале.', /hall|indoor/i),
      t('Учтите ограничение выступления.', /singer|band|7[.: ]?30|half past seven/i),
      t('Учтите доступность или непогоду.', /toilet|accessib|rain|weather/i),
    ],
    register: /dear|committee|recommend|suggest|proposal|regards/i,
    model: `Dear committee members, I recommend booking the hall for our evening festival, although I understand why the garden initially seemed more attractive. Paying one hundred pounds instead of one hundred and eighty would leave more money for publicity. However, the latest message from the singer changes the value of those savings.

If the band starts at half past seven, a garden audience will hear at most half an hour before the gates close. In the hall the musicians could perform for considerably longer. The entrance ramps are welcome at both sites, but only the hall has an accessible toilet. That matters for an event which people are expected to attend for the whole evening.

I suggest asking the hall manager to include a short sound check in the booking price. We could also invite a local group to open the evening while the singer is travelling. If the manager cannot offer any flexibility, we should discuss a shorter programme with the band before committing our budget. Please let the volunteers know the decision by Friday so that they can publish one accurate timetable for everyone.`,
  },
  {
    title: 'Ответ редактору районной газеты',
    brief: `A letter claims a tool library should stop lending equipment overnight because three drills came back damaged last month. The lending log shows two were already marked as faulty before collection. Evening borrowers say daytime-only loans would exclude people who work full time. The coordinator offers a one-month inspection trial, but only on Fridays.`,
    prompt:
      'Напишите редактору 180–220 слов. Уточните, что доказывает журнал, признайте разумное возражение, предложите проверку и объясните её ограничение.',
    facts: [
      t('Сошлитесь на записи о неисправности.', /log|fault|already damaged|already broken/i),
      t('Объясните влияние на работающих людей.', /work|shift|employment/i),
      t('Опишите проверку с ограничением по дням.', /friday/i),
      t('Предложите наблюдение или сравнение.', /inspect|check|compar|record/i),
    ],
    register: /dear|editor|readers|recommend|suggest|regards/i,
    model: `Dear Editor, the recent letter about overnight borrowing raises a reasonable concern. A damaged drill may be expensive to replace, and a broken tool could put the next borrower at risk. However, three returns do not establish that three people damaged equipment during the night. The library log already described faults in two of the drills before collection.

A daytime restriction would have a serious consequence for neighbours who work regular shifts. They might be able to collect a tool in the evening, but they would have no opportunity to use it before returning it. I would therefore support a trial of inspections at collection and return. A volunteer and the borrower could record the condition together and keep a copy of the record.

The coordinator can currently offer this service only on Fridays. Friday borrowers may use tools for different jobs from those who borrow during the week. Before we apply the findings to everyone, I suggest comparing the types of tool and the length of each loan. If the evidence then points to a particular risk, we can address that risk while keeping useful equipment available to working residents.`,
  },
];
export const finalSpeaking: FinalSpeaking[] = [
  {
    title: 'Публичные консультации',
    brief:
      'Город выбирает между вечерней встречей в здании и онлайн-обсуждением. Очная встреча заканчивается после последнего автобуса, а интернет доступен не всем. Выберите позицию, запишите выступление на 1–2 минуты с причиной, примером и возражением. Затем ответьте на два голосовых вопроса.',
    subject: [
      t('Разберите доступность и сравните форматы.', /internet|online|travel|bus|in person|transport/i),
      t('Назовите потребности участников.', /people|resident|worker|participant|neighbou?r/i),
    ],
    routes: [
      {
        label: 'Предпочитаю встречу в здании',
        questions: [
          'Some residents would miss the last bus. How would your proposal include them?',
          'We can pay for transport only once. How would you judge whether that money helped?',
        ],
        cues: [
          t('Предложите решение для дороги домой.', /bus|transport|lift|ride|taxi|earlier|recording|online/i),
          t('Как проверить эффект?', /count|feedback|survey|ask|measure|compar|attendance/i),
        ],
      },
      {
        label: 'Предпочитаю онлайн-обсуждение',
        questions: [
          'What about residents without a reliable connection? Give us a practical alternative.',
          'How would you find out whether those residents actually had a say?',
        ],
        cues: [
          t('Назовите доступную альтернативу.', /phone|library|paper|call|in person|centre|center/i),
          t('Предложите способ проверки участия.', /ask|feedback|survey|measure|count|interview|compar/i),
        ],
      },
    ],
  },
  {
    title: 'Бюджет для школьного клуба',
    brief:
      'Клуб выбирает новую камеру или поездки на встречи с другими командами. Камера нужна круглый год, а билеты доступны только в этом месяце. Выберите расход, обоснуйте его за 1–2 минуты и ответьте на два возражения.',
    subject: [
      t('Сопоставьте расходы или сроки.', /budget|cost|money|ticket|month|year/i),
      t('Объясните пользу участникам.', /member|student|team|learn|skill|club/i),
    ],
    routes: [
      {
        label: 'Купить камеру',
        questions: [
          'Members who wanted to travel feel left out. What could you offer them this term?',
          'Suppose the camera is used by only two people. What would you change?',
        ],
        cues: [
          t('Предложите способ встретиться или поучаствовать.', /meet|online|visit|train|workshop|invite/i),
          t('Расскажите, как расширить использование.', /share|training|booking|teach|schedule|workshop/i),
        ],
      },
      {
        label: 'Оплатить поездки',
        questions: [
          'What can members who cannot travel gain from the visits?',
          'The fares have gone up. How would you revise your plan without excluding those members?',
        ],
        cues: [
          t('Как передать полученный опыт?', /share|record|report|online|notes|present/i),
          t('Что изменить в бюджете или поездках?', /fewer|nearer|local|discount|budget|train|cheaper|fund/i),
        ],
      },
    ],
  },
];
