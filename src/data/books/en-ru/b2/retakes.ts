import { q, target as t, type Source, type ResponseTask } from './types';

export const retakes: Record<string, { check: Source; transfer: ResponseTask }> = {
  evidence: {
    check: {
      text: 'After a storm, a museum found water beneath a closed window. The morning guard remembered locking it at six. A cleaner had used a bucket nearby at seven, but did not remember spilling anything. A photograph taken at eight shows the floor was wet before the roof inspector arrived. The curator wants to blame the inspector. The camera log has a gap between six and eight.',
      questions: [
        q(
          'Что подтверждено фотографией?',
          'Пол намок до прихода инспектора',
          'Вода затекла через окно',
          'Уборщик опрокинул ведро',
          'Снимок устанавливает последовательность событий.',
        ),
        q(
          'Какое показание описывает действие, а не его результат?',
          'Охранник запер окно',
          'Уборщик пролил воду',
          'Инспектор протёр пол',
          'Закрытое окно само по себе не доказывает герметичность.',
        ),
        q(
          'Какого вывода пока недостаточно обосновали?',
          'Причиной была уборка',
          'Осмотр состоялся после восьми',
          'В записи есть перерыв',
          'Ведро означает возможность, но не подтверждает пролив.',
        ),
        q(
          'Какая проверка различит две версии?',
          'Сопоставить следы течи под рамой с маршрутом уборки',
          'Сосчитать посетителей',
          'Узнать цену зонта инспектора',
          'Следы могут связать воду с окном или уборкой.',
        ),
      ],
    },
    transfer: {
      prompt: 'Напишите куратору, какая версия опровергнута и какие следы стоит проверить.',
      facts: [
        t('Свяжите фото со временем осмотра.', /photo|picture|before.{0,30}inspect/i),
        t('Предложите проверить окно или следы уборки.', /window|frame|leak|bucket|clean/i),
      ],
      model:
        'The photograph shows that the floor was wet before the inspector arrived, so check the window frame for leaks and ask where the cleaner worked.',
    },
  },
  tradeoffs: {
    check: {
      text: 'A choir needs a room for two rehearsals. Elm Hall charges £50 each evening, including a piano. Birch Hall charges £35 per evening, plus a single £20 piano hire fee covering both dates. Elm is accessible by lift. At Birch there are three steps, but a ramp can be reserved free of charge. A member uses a wheelchair and both rehearsals must be accessible.',
      questions: [
        q(
          'Какова общая цена Birch с пианино?',
          '£90',
          '£110',
          '£70',
          'Прокат оплачивают один раз за обе даты.',
        ),
        q(
          'Что выбрать, если пандус доступен оба раза?',
          'Birch с забронированным пандусом',
          'Elm из-за экономии £10',
          'Birch без уточнений',
          'При доступном входе Birch на £10 дешевле.',
        ),
        q(
          'Какое условие нельзя заменить скидкой?',
          'Доступ на обе репетиции',
          'Бесплатный прокат',
          'Время оплаты',
          'Участник должен попасть на каждую встречу.',
        ),
        q(
          'Что изменит рекомендацию?',
          'Пандус доступен лишь в первый вечер',
          'Elm разрешает оплату картой',
          'Birch подтверждает наличие пианино',
          'Без второго доступного входа Birch не отвечает запросу.',
        ),
      ],
    },
    transfer: {
      prompt: 'Посоветуйте зал. Сопоставьте итоговые цены и назовите условие, при котором совет изменится.',
      facts: [
        t('Учтите доступность входа.', /ramp|wheelchair|access/i),
        t('Сравните затраты на две даты.', /ten pounds|£10|cheaper|save|ninety|90/i),
      ],
      model:
        'I would reserve Birch because it is ten pounds cheaper, provided that the ramp is available on both evenings. Otherwise choose Elm.',
    },
  },
  negotiate: {
    check: {
      text: 'A broadcaster will interview a researcher at ten on Tuesday. The researcher can now speak only at nine. The engineer is available at nine for audio only and at ten for video. The editor needs a verified quote by noon; the finished video is due on Thursday. The researcher can review a transcript by email before eleven, but cannot take another call this week.',
      questions: [
        q(
          'Какое ограничение самое жёсткое для разговора?',
          'Исследователь доступен только в девять',
          'Видео должно выйти до десяти',
          'Монтажёр уходит до звонка',
          'Перенести разговор на десять нельзя.',
        ),
        q(
          'Что можно сделать в девять?',
          'Записать аудио',
          'Провести видеозвонок с инженером',
          'Утвердить готовое видео',
          'В девять работает только аудиоканал.',
        ),
        q(
          'Как согласовать цитату вовремя?',
          'Отправить расшифровку по электронной почте до одиннадцати',
          'Назначить второй звонок в полдень',
          'Попросить инженера подтвердить слова',
          'Проверить формулировку может сам исследователь.',
        ),
        q(
          'Чем можно поступиться?',
          'Видеозаписью интервью',
          'Сроком проверки цитаты',
          'Доступностью исследователя',
          'Редактору сначала нужна подтверждённая цитата.',
        ),
      ],
    },
    transfer: {
      prompt: 'Подтвердите новый формат и следующий шаг для согласования цитаты.',
      facts: [
        t('Предложите аудиозапись.', /audio|record.{0,12}voice|voice record/i),
        t('Предусмотрите письменную проверку.', /transcript|email|e-mail/i),
      ],
      model:
        'We can record an audio interview at nine because that slot suits the researcher. I will email the transcript for approval before eleven.',
    },
  },
  viewpoints: {
    check: {
      text: 'A councillor says the weekly street closure made the square livelier. A baker agrees that more people came on Saturdays, but her weekday sales fell while customers were unsure when deliveries could enter. She would support another trial if clear signs listed delivery hours. The councillor proposes surveying visitors. The baker wants delivery drivers and absent customers included too.',
      questions: [
        q(
          'Что признаёт пекарь?',
          'В субботу стало больше людей',
          'Выручка выросла за всю неделю',
          'Все поняли расписание',
          'Она согласна с наблюдением, но оспаривает общий вывод.',
        ),
        q(
          'Какое условие ставит пекарь?',
          'Ясно обозначить часы доставки',
          'Отменить все ограничения',
          'Опросить только водителей',
          'Слова if clear signs ограничивают её согласие.',
        ),
        q(
          'Чей опыт пропустит опрос только на площади?',
          'Тех, кто перестал туда приходить',
          'Субботних посетителей',
          'Людей у опросчика',
          'Отсутствующие клиенты не попадут в выборку.',
        ),
        q(
          'Как честнее передать спор?',
          'Обе стороны видят посещаемость, но учитывают разные последствия',
          'Обе стороны отвергают эксперимент',
          'Пекарь сомневается в каждом наблюдении',
          'Разногласие касается последствий и условий нового испытания.',
        ),
      ],
    },
    transfer: {
      prompt: 'Кратко передайте точку согласия и условие пекаря, сохранив её позицию.',
      facts: [
        t('Назовите субботнее наблюдение.', /saturday|weekend/i),
        t('Передайте условие о доставке.', /deliver|sign/i),
      ],
      model:
        'Both noticed more visitors on Saturdays, but the baker would support another trial only if signs explained when deliveries could enter.',
    },
  },
  resolve: {
    check: {
      text: 'A printer supplied 60 invitations on time. Twelve had the wrong date despite the approved proof showing the correct one. The shop offered a discount on the next order. The event starts on Friday. Its terms promise a replacement for printing errors, with collection free of charge. The organiser can collect on Thursday but will be travelling next week.',
      questions: [
        q(
          'Какая претензия опирается на согласованный образец?',
          'У двенадцати экземпляров неверная дата',
          'Весь заказ пришёл поздно',
          'Клиент заказал шестьдесят два',
          'Согласованный образец подтверждает ошибку печати.',
        ),
        q(
          'Почему скидка не решает задачу?',
          'Нужны исправленные приглашения к событию',
          'Скидка всегда незаконна',
          'Организатор заказал другой тираж',
          'Следующая покупка не меняет даты на приглашениях.',
        ),
        q(
          'Что обещают условия?',
          'Замену при ошибке печати',
          'Доставку на дом в любой день',
          'Возврат за весь тираж',
          'Указана замена брака и бесплатный самовывоз.',
        ),
        q(
          'Какую договорённость подтвердить?',
          'Готовность двенадцати замен к четвергу',
          'Поездку организатора на следующей неделе',
          'Скидку на неопределённый заказ',
          'В четверг организатор может забрать замену.',
        ),
      ],
    },
    transfer: {
      prompt: 'Ответьте на предложение магазина и запросите конкретное исправление со сроком.',
      facts: [
        t('Назовите нужное исправление.', /reprint|replac|correct.{0,18}(?:date|invit)/i),
        t('Укажите срок получения.', /thursday|before friday/i),
      ],
      model:
        'Thank you for the offer, but we need the twelve invitations reprinted with the correct date because the event is on Friday. Can I collect them on Thursday?',
    },
  },
  mediate: {
    check: {
      text: 'The science centre says all field-trip visitors must show a booking code at reception. A school email adds that teachers hold the group code. Children arriving with their class can go straight to their teacher at the side gate. A child arriving late must take a parent to reception, where staff will contact the teacher. Parents are asking whether each child must print a code.',
      questions: [
        q(
          'Кто хранит код группы?',
          'Учитель',
          'Каждая семья',
          'Водитель автобуса',
          'Школа поясняет, кто предъявит общий код.',
        ),
        q(
          'Куда идти с классом?',
          'К учителю у боковых ворот',
          'Одному на стойку',
          'Сразу в лабораторию',
          'Для группы предусмотрено место встречи.',
        ),
        q(
          'Что меняется при опоздании?',
          'Взрослый с ребёнком идёт на стойку',
          'Ребёнок печатает новый код',
          'Поездку автоматически отменят',
          'Сотрудники сами свяжутся с учителем.',
        ),
        q(
          'Какую деталь можно опустить в ответе про печать?',
          'Название лаборатории',
          'Кто хранит код',
          'Что делать опоздавшим',
          'Название помещения не помогает семье войти.',
        ),
      ],
    },
    transfer: {
      prompt: 'Объясните родителю обычный порядок и исключение при опоздании двумя простыми предложениями.',
      facts: [
        t('Укажите, у кого код.', /teacher.{0,30}(?:code|booking)|code.{0,16}teacher/i),
        t('При опоздании направьте к сотрудникам.', /reception|front desk/i),
      ],
      model:
        'Your teacher has the group code, so meet the class at the side gate. If you arrive late, go to reception with a parent.',
    },
  },
  argument: {
    check: {
      text: 'A club plans to keep its reading room open on Sunday evenings. Twenty members said they liked the idea, but none had been asked whether they could actually attend. A volunteer can staff three trial evenings. One board member argues for opening all year immediately. Another proposes counting visits and recording why interested members stay away before deciding.',
      questions: [
        q(
          'Какой вывод поддерживает опрос?',
          'Идея интересует часть членов',
          'Все двадцать обязательно придут',
          'Волонтёр готов на год',
          'Одобрение в опросе не подтверждает посещение.',
        ),
        q(
          'Какое ограничение у предложения?',
          'Пока есть сотрудник только на три пробных вечера',
          'Открытие запрещено в воскресенье',
          'Посетителей больше двадцати',
          'Три вечера можно проверить существующими ресурсами.',
        ),
        q(
          'Что даст дополнительное объяснение цифр?',
          'Причины отсутствия заинтересованных людей',
          'Количество стульев само по себе',
          'Голосование правления год назад',
          'Причины помогают интерпретировать фактические визиты.',
        ),
        q(
          'Какой вывод допускает пересмотр?',
          'Продлить, если посещаемость и ресурсы это поддержат',
          'Открыть, поскольку идея звучит приятно',
          'Отказаться до проведения испытания',
          'У решения указаны проверяемые условия.',
        ),
      ],
    },
    transfer: {
      prompt: 'Посоветуйте, как проверить предложение. Учтите ограничение и признак успеха.',
      facts: [
        t('Учтите пробный срок или волонтёра.', /trial|volunteer|three evening/i),
        t('Назовите показатель использования.', /visit|attend|turnout|turn up/i),
      ],
      model:
        'Try three evenings because the volunteer is available for that period. Count actual visits and ask absent members what would make attending possible.',
    },
  },
  decision: {
    check: {
      text: 'A school must choose a venue for a debate. West costs £120 and seats sixty. East costs £95 and seats forty. Forty-six pupils have registered. A sponsor offers £20 only if the venue is accessible. Both halls have step-free entrances. On Wednesday six pupils withdraw. The organiser still needs two seats for the judges and cannot exceed the stated capacity.',
      questions: [
        q(
          'Сколько мест нужно до среды, включая судей?',
          '48',
          '46',
          '44',
          'Судьи занимают два дополнительных места.',
        ),
        q('Сколько мест нужно после отказов?', '42', '40', '38', '46 − 6 + 2 = 42.'),
        q(
          'Какое условие всё ещё исключает East?',
          'Вместимость',
          'Доступность входа',
          'Отсутствие спонсора',
          'Даже после изменения 42 человека не помещаются.',
        ),
        q(
          'Когда East сможет подойти?',
          'Если ещё двое учеников откажутся',
          'Если спонсор даст ещё £5',
          'Если убрать требование о пандусе',
          'При двух новых отказах ровно 40 мест хватит.',
        ),
      ],
    },
    transfer: {
      prompt: 'Обновите рекомендацию после среды и сообщите, какое изменение позволит сменить зал.',
      facts: [
        t('Объясните роль судей или 42 мест.', /judge|forty.two|42/i),
        t(
          'Назовите условие перехода в меньший зал.',
          /two more|another two|forty or fewer|at most forty|two (?:more )?(?:pupils|students).{0,14}(?:withdraw|cancel)/i,
        ),
      ],
      model:
        'West is still necessary because the judges bring the total to forty-two. If two more pupils withdraw, East would have enough seats.',
    },
  },
};
