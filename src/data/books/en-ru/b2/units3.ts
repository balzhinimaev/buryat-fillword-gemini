import { q, target as t, type Unit } from './types';
export const units3: Unit[] = [
  {
    id: 'resolve',
    title: 'Добиться решения письменно',
    aim: 'Сформулировать претензию, сослаться на условия и ответить на встречное предложение.',
    reading: {
      text: `The invoice lists a repair fee of £48 and a collection fee of £12. The customer had carried the radio to the shop in person. The receipt confirms that it was handed over at the counter, but it does not say how it came back. A reply from the shop offers a voucher worth £12. The customer plans to move away and would prefer money. The original terms allow refunds for services charged in error. They say nothing about replacing refunds with vouchers.`,
      questions: [
        q(
          'Что подтверждено квитанцией?',
          'Радио сдали у стойки',
          'Магазин привёз радио обратно',
          'Ремонт стоил £12',
          'Handed over at the counter относится к сдаче.',
        ),
        q(
          'Почему ваучер мало полезен клиенту?',
          'Клиент переезжает',
          'У него истёк срок',
          'Он меньше спорной суммы',
          'Сумма та же, но клиент вряд ли придёт снова.',
        ),
      ],
    },
    listening: {
      text: `Thanks for your message. I have found the duplicate entry. We can put twelve pounds back on the card you used, but the card provider may take five working days to show it. There is no need to bring the radio back. If you have closed that account, please reply to this message and we will arrange a different method. The voucher in yesterday's email was an option, not the only remedy.`,
      questions: [
        q(
          'Что магазин уже установил?',
          'Списание продублировали',
          'Счёт закрыт',
          'Радио неисправно',
          'I have found the duplicate entry.',
        ),
        q(
          'В каком случае нужен ответ клиента?',
          'Если исходный счёт закрыт',
          'Перед каждым возвратом',
          'Если радио работает',
          'If you have closed that account задаёт условие.',
        ),
      ],
    },
    rule: 'Начните с проверяемого факта и назовите конкретное действие. I was charged… уместнее, чем You always… . Could you confirm whether… сохраняет прямой порядок слов в косвенном вопросе.',
    examples: [
      [
        'Could you confirm whether the refund has been issued?',
        'Подтвердите, пожалуйста, оформлен ли возврат.',
      ],
      [
        'I appreciate the offer. However, a voucher would be difficult for me to use.',
        'Спасибо за предложение. Однако мне было бы трудно воспользоваться ваучером.',
      ],
    ],
    grammar: [
      q(
        'Выберите косвенный вопрос.',
        'Could you tell me when the payment will arrive?',
        'Could you tell me when will the payment arrive?',
        'Tell me when does arrive the payment.',
        'После tell me сохраняем порядок подлежащее — сказуемое.',
      ),
      q(
        'Как вежливо сослаться на квитанцию?',
        'According to my receipt, the fee was charged twice.',
        'You people always steal money.',
        'Although my receipt the fee twice.',
        'Фраза указывает источник и конкретную проблему.',
      ),
    ],
    fork: {
      scene: 'Менеджер согласовал возврат только платы за доставку. Сам товар исправен и остаётся у клиента.',
      line: 'Please refund the charge on this order.',
      readings: ['Вернуть всю стоимость заказа', 'Вернуть только плату за доставку'],
      clarify: 'Refund only the delivery fee. The customer is keeping the item.',
      evidence: [
        /only (?:the )?(?:delivery|shipping|postage)|(?:delivery|shipping|postage) (?:fee|charge|cost) only|just (?:the )?(?:delivery|postage|shipping)/i,
      ],
      contradicts: /refund the (?:entire|whole|full) (?:order|purchase)/i,
      cases: ['Система вернула стоимость товара и доставки.', 'Система вернула только доставку.'],
      actions: ['Принять возврат', 'Исправить сумму'],
      outcomes: [1, 0],
    },
    writing: {
      prompt:
        'Ответьте на предложение ваучера. Обозначьте спорную строку, объясните неудобство и попросите вернуть деньги на карту.',
      facts: [
        t('О какой сумме или услуге речь?', /twelve|12|collection/i),
        t('Какой способ возврата нужен?', /card|original payment/i),
      ],
      model:
        'Thank you for looking into the collection fee. According to the receipt, I delivered the radio myself. As I am moving away, could you return the twelve pounds to my original card instead of issuing a voucher?',
    },
    check: {
      text: `A gym renewed an annual plan after receiving a cancellation request. The rules require notice by email fourteen days before renewal. The member's email is dated sixteen days before renewal, but the reply from reception came only twelve days before. The manager offers a free month. The member is moving abroad. The contract refers to the date the request reaches the gym, not the date a reply is sent.`,
      questions: [
        q(
          'Какая дата имеет значение по договору?',
          'Получение письма залом',
          'Ответ администратора',
          'Дата отъезда',
          'Читайте последнюю фразу.',
        ),
        q(
          'Что ещё поможет решить спор?',
          'Подтверждение доставки письма',
          'Вес багажа',
          'Цена разового занятия',
          'Дата отправки сама по себе не доказывает момент получения.',
        ),
        q(
          'Почему бесплатный месяц неудобен?',
          'Клиент переезжает за границу',
          'Месяц уже истёк',
          'Зал закрывается',
          'Контекст важнее номинальной цены.',
        ),
        q(
          'Какой тон продуктивнее?',
          'Сослаться на срок и попросить проверку',
          'Приписать злой умысел',
          'Угрожать публикацией сразу',
          'Проверяемая просьба позволяет решить конкретный спор.',
        ),
      ],
    },
    transfer: {
      prompt: 'Составьте ответ менеджеру: назовите срок и попросите проверить получение письма.',
      facts: [
        t('Укажите срок уведомления.', /fourteen|14|two weeks/i),
        t('Попросите проверить получение.', /receiv|deliver|inbox|arrival/i),
      ],
      model:
        'Your rules require fourteen days of notice. Could you check when the cancellation email reached your inbox before renewing the plan?',
    },
  },
  {
    id: 'mediate',
    title: 'Объяснить сложное простыми словами',
    aim: 'Соединить два источника и отобрать сведения для конкретного адресата.',
    reading: {
      text: `Notice on the makerspace door: “Visitors may enter with a member during opening hours. Protective glasses are compulsory in the machine room.” Email from the coordinator: “For the next two Tuesdays our lift is being serviced. Anyone who needs step-free access should use the courtyard entrance. The doorbell there rings in my office, which is empty after six.” A new visitor wants to watch a demonstration at 6.30 on Tuesday and uses a wheelchair. The public notice describes the usual arrangements accurately but does not cover the temporary exception.`,
      questions: [
        q(
          'Какая деталь отсутствует в объявлении на двери?',
          'Временный вход через двор',
          'Необходимость очков',
          'Правило сопровождения',
          'Временное исключение содержится в письме.',
        ),
        q(
          'Что надо согласовать заранее для визита в 18:30?',
          'Кто откроет вход со двора',
          'Цвет очков',
          'Цена лифта',
          'Звонок идёт в пустой после шести кабинет.',
        ),
      ],
    },
    listening: {
      text: `The booking page tells everyone to print a ticket. That advice is left over from our old system. A barcode on a phone is fine at the front entrance. The side entrance has an older scanner that cannot read screens, though. If your visitor plans to use that entrance, email me the booking number by midday and I will put their name on the paper list. Please do not send me a photograph of the whole ticket; the number is enough.`,
      questions: [
        q(
          'Где достаточно экрана телефона?',
          'У главного входа',
          'У любого входа',
          'Только у бокового',
          'У бокового старый сканер.',
        ),
        q(
          'Что нужно передать к полудню?',
          'Номер брони',
          'Фото всего билета',
          'Название телефона',
          'В конце говорящий уточняет минимально нужные данные.',
        ),
      ],
    },
    rule: 'Пересказ для адресата начинается с его задачи. That means… переводит правило в действие. Unless вводит исключение. Сохраняйте в пересказе сроки и отрицания.',
    examples: [
      [
        'The scanner is offline. That means you should bring the code on paper.',
        'Сканер отключён. Поэтому принесите код на бумаге.',
      ],
      [
        'Use the front door unless you need step-free access.',
        'Войдите через главный вход, кроме случая, когда нужен вход без ступенек.',
      ],
    ],
    grammar: [
      q(
        'Перефразируйте prior to arrival.',
        'before you arrive',
        'as soon as you leave',
        'after you have arrived',
        'Prior to означает before.',
      ),
      q(
        'Как передать ограничение “members only” без потери смысла?',
        'You need to be a member to enter.',
        'Members can usually invite anyone alone.',
        'Everyone should become a member afterwards.',
        'Требование действует в момент входа.',
      ),
    ],
    fork: {
      scene:
        'Инструкция для новичка: файл должен дойти до координатора до полудня. Поставить отправку в очередь недостаточно.',
      line: 'Get the file to us by noon.',
      readings: ['Достаточно начать отправку к полудню', 'Файл уже должен быть получен к полудню'],
      clarify: 'The file must reach our inbox by noon, even if you send it earlier.',
      evidence: [
        /(?:reach|arrive in|be in) (?:our |the )?inbox|(?:received|downloaded) by noon|receive (?:it|the file) by/i,
      ],
      contradicts: /sending (?:it )?by noon is enough/i,
      cases: ['Отправили в 11:58, получили в 12:07.', 'Получили в 11:59.'],
      actions: ['Зачесть вовремя', 'Считать опозданием'],
      outcomes: [1, 0],
    },
    writing: {
      prompt:
        'Напишите новичку короткую инструкцию о визите во вторник. Объедините постоянное правило и временную договорённость.',
      facts: [
        t('Как найти доступный вход?', /courtyard|step.free/i),
        t('Кто или когда откроет?', /six|6|arrange|meet you|someone/i),
      ],
      model:
        'Come with a member and bring protective glasses if you enter the machine room. On Tuesday use the courtyard entrance because the lift is closed. Let us arrange for someone to meet you after six.',
    },
    check: {
      text: `Website: “All visitors receive a badge at reception. Keep it visible throughout the visit.” Team message: “Reception is moving this Friday. Morning visitors should collect badges at the café; after lunch the usual desk will reopen. The café takes cash for drinks, but badges are free.” Your colleague arrives at ten on Friday and is worried about having no cash.`,
      questions: [
        q(
          'Куда направить коллегу в десять?',
          'В кафе',
          'За обычную стойку',
          'В банк',
          'Для утренних гостей временное место — кафе.',
        ),
        q(
          'Нужны ли деньги для пропуска?',
          'Нет',
          'Да, только наличные',
          'Только после обеда',
          'Платными являются напитки.',
        ),
        q(
          'Какое правило продолжает действовать?',
          'Носить пропуск на виду',
          'Менять пропуск после обеда',
          'Покупать напиток',
          'Временное сообщение меняет место выдачи.',
        ),
        q(
          'Что можно опустить в инструкции для этого визита?',
          'Как платить за напиток',
          'Где получить пропуск',
          'Что пропуск бесплатный',
          'Цель адресата — попасть на объект.',
        ),
      ],
    },
    transfer: {
      prompt: 'Объясните коллеге маршрут и снимите беспокойство о деньгах, сохранив правило о пропуске.',
      facts: [
        t('Укажите место выдачи.', /caf[eé]/i),
        t('Объясните, нужен ли платёж.', /free|no cash|no money|do not need|don't need/i),
        t('Напомните о пропуске.', /badge|pass/i),
      ],
      model:
        'Collect your badge at the café when you arrive. It is free, so you need no cash. Keep the badge visible while you are inside.',
    },
  },
];
