import type { BookChapter, BookQuestion, BookReference } from '../../../learning/book/model';

export interface Expression {
  id: string;
  text: string;
  ru: string;
  example: [string, string];
  note: string;
  prompt: string;
  answers: string[];
}
interface ExpressionTopic {
  id: string;
  chapter: string;
  title: string;
  body: string;
  items: Expression[];
  situations?: BookQuestion[];
  rolePlay?: { title: string; task: string; dialogue: [string, string][] };
}
const entry = (id: string, text: string, ru: string, en: string, translation: string, note: string, prompt: string, ...answers: string[]): Expression =>
  ({ id: 'expression-' + id, text, ru, example: [en, translation], note, prompt, answers });

// Original Russian explanations and bilingual examples. Editorial sources: docs/*content*-20261210.md.
export const expressionTopics: ExpressionTopic[] = [
  { id: 'polite-phrases', chapter: 'en-07', title: 'Вежливые фразы на каждый день',
    body: 'Готовая фраза помогает начать разговор, но её нужно выбирать по ситуации. Просьба, благодарность и ответ на благодарность выполняют разные задачи. Сначала прочитайте пример, затем закройте перевод и произнесите свою реплику. В заданиях вписывайте только пропущенное слово, сохраняя смысл подсказки.',
    items: [
      entry('excuse-me', 'excuse me', 'извините (чтобы обратиться)', 'Excuse me, is this seat free?', 'Извините, это место свободно?', 'Excuse me привлекает внимание или сопровождает небольшое вмешательство; это не ответ на благодарность.', '___ me, is this seat free? — Извините, это место свободно?', 'excuse'),
      entry('say-again', 'say that again', 'повторить сказанное', 'Can you say that again, please?', 'Можете повторить, пожалуйста?', 'Can you… please? — вежливая просьба. Please не меняет порядок слов в вопросе.', 'Can you say that ___, please? — Повторите, пожалуйста.', 'again'),
      entry('speak-slowly', 'speak more slowly', 'говорить медленнее', 'Please speak more slowly. I am learning English.', 'Пожалуйста, говорите медленнее. Я учу английский.', 'Slowly описывает действие speak; more slowly означает «медленнее», а не «громче».', 'Please speak more ___. — Пожалуйста, говорите медленнее.', 'slowly'),
      entry('welcome', "you're welcome", 'пожалуйста (ответ на благодарность)', "Thanks for the map! — You're welcome.", 'Спасибо за карту! — Пожалуйста.', 'Please сопровождает просьбу, а you’re welcome отвечает на thanks. Не путайте эти два значения русского «пожалуйста».', "Thanks for your help! — You're ___.", 'welcome'),
      entry('here-you-are', 'here you are', 'вот, держите', 'Here you are: two tickets for tonight.', 'Вот, держите: два билета на сегодня вечером.', 'Here you are естественно, когда вы передаёте вещь. В этой ситуации буквальное «вы здесь» не передаёт смысл.', 'Here you ___: your ticket. — Вот ваш билет.', 'are'),
      entry('go-ahead', 'go ahead', 'давайте; можно (разрешение)', 'Can I open the window? — Yes, go ahead.', 'Можно открыть окно? — Да, конечно.', 'Go ahead в ответ на просьбу означает разрешение действовать, а не указание идти вперёд.', 'Can I use this chair? — Sure, go ___.', 'ahead'),
    ] },
  { id: 'digital-phrasal-verbs', chapter: 'en-23', title: 'Фразовые глаголы: цифровые дела',
    body: 'Учите глагол вместе с частицей и конкретным значением. У разделяемых конструкций местоимение ставится внутри: back it up. У look into части не разделяются: look into it. Log in и log out описывают вход и выход; существительные login и logout пишутся слитно. В упражнениях нужен пропуск, а не перевод всего предложения.',
    items: [
      entry('log-in', 'log in', 'войти в аккаунт', 'Log in to your account to read the message.', 'Войдите в аккаунт, чтобы прочитать сообщение.', 'Log in — глагол из двух слов; login — существительное. Аккаунт можно указать через to: log in to your account.', 'Please log ___ to your account. — Войдите в аккаунт.', 'in'),
      entry('log-out', 'log out', 'выйти из аккаунта', 'Log out before you leave the shared computer.', 'Выйдите из аккаунта, прежде чем отойти от общего компьютера.', 'Log out означает завершить сеанс аккаунта. Выключение экрана само по себе этого не означает.', 'Remember to log ___. — Не забудьте выйти из аккаунта.', 'out'),
      entry('back-up', 'back up', 'создать резервную копию', 'This file matters. Back it up today.', 'Этот файл важен. Сделайте его резервную копию сегодня.', 'В значении копирования back up разделяется: back the file up / back up the file, но back it up.', 'Back ___ up today. — Сделайте его резервную копию сегодня; вместо file используйте местоимение.', 'it'),
      entry('set-up', 'set up', 'настроить; подготовить к работе', 'We set up the printer before the lesson.', 'Мы настроили принтер до урока.', 'Set up разделяется: set the printer up / set up the printer, но set it up. Здесь речь о настройке устройства.', 'Please set it ___. — Пожалуйста, настройте это.', 'up'),
      entry('plug-in', 'plug in', 'подключить к розетке или разъёму', 'The charger is on the desk. Plug it in.', 'Зарядное устройство на столе. Подключите его.', 'В конструкции plug something in местоимение стоит перед in: plug it in, не plug in it.', 'Plug ___ in. — Подключите его; замените charger местоимением.', 'it'),
      entry('look-into', 'look into', 'разобраться; изучить проблему', 'Our team will look into the connection problem.', 'Наша команда разберётся с проблемой подключения.', 'Look into не разделяется: look into the problem / look into it. Здесь look — не просьба посмотреть внутрь предмета.', 'We will look ___ it. — Мы разберёмся с этим.', 'into'),
    ] },
  { id: 'study-collocations', chapter: 'en-24', title: 'Устойчивые сочетания для учёбы и работы',
    body: 'Сочетаемость — это привычный выбор слов рядом друг с другом. Русское «делать» не всегда переводится make или do: сроки соблюдают с meet, а на детали обращают внимание с pay. Запоминайте сочетание целиком, затем меняйте время и подлежащее в собственном примере. В каждом задании русская подсказка уточняет требуемый смысл.',
    items: [
      entry('make-progress', 'make progress', 'делать успехи', 'You are making progress with your pronunciation.', 'Вы делаете успехи в произношении.', 'Progress в этом значении неисчисляемое: make progress, без a и без окончания -s.', 'You are making ___. — Вы делаете успехи. Впишите существительное.', 'progress'),
      entry('meet-deadline', 'meet a deadline', 'уложиться в срок', 'We need to meet the deadline on Friday.', 'Нам нужно уложиться в срок к пятнице.', 'Meet a deadline — выполнить работу вовремя. Miss a deadline, наоборот, означает пропустить срок.', 'We must ___ the deadline, not miss it. — Нужно уложиться в срок.', 'meet'),
      entry('pay-attention', 'pay attention', 'обращать внимание', 'Please pay attention to the final example.', 'Пожалуйста, обратите внимание на последний пример.', 'Для предмета внимания нужен to: pay attention to something. Attention здесь употребляется без артикля.', 'Pay attention ___ the example. — Обратите внимание на пример.', 'to'),
      entry('take-notes', 'take notes', 'делать записи', 'I take notes during each lesson.', 'Я делаю записи на каждом уроке.', 'Take notes означает записывать главное. Notes — записи, а не музыкальные ноты в данной ситуации.', 'I take ___ during the lesson. — Я делаю записи на уроке.', 'notes'),
      entry('keep-promise', 'keep a promise', 'сдержать обещание', 'He kept his promise and sent the notes.', 'Он сдержал обещание и прислал записи.', 'Keep a promise — выполнить обещанное; break a promise — нарушить обещание. После his артикль не нужен.', 'He kept his ___. — Он сдержал своё обещание.', 'promise'),
      entry('raise-question', 'raise a question', 'поднять вопрос для обсуждения', 'She raised a question about the schedule.', 'Она подняла вопрос о расписании.', 'Raise a question вводит тему для обсуждения. Глагол raise требует дополнения; rise значит «подниматься» самостоятельно.', 'She ___ a question about the schedule. — Она подняла вопрос о расписании; используйте Past Simple от raise.', 'raised'),
    ] },
  { id: 'conversation-idioms', chapter: 'en-26', title: 'Разговорные идиомы: смысл важнее букв',
    body: 'Идиома выражает переносный смысл, который нельзя получить простым переводом всех слов. Эти выражения — дополнительная разговорная лексика, а не обязательный список уровня B2. В официальном письме часто понятнее нейтральное выражение. Сопоставьте идиому с ситуацией и объясните смысл своими словами, прежде чем использовать её в разговоре.',
    items: [
      entry('break-ice', 'break the ice', 'помочь начать непринуждённое общение', 'A short introduction helped us break the ice.', 'Короткое знакомство помогло нам преодолеть неловкость.', 'Разговорная идиома о снятии первоначальной неловкости между незнакомыми людьми; лёд здесь не буквальный.', 'A friendly question helped us break the ___. — Вопрос помог преодолеть неловкость знакомства.', 'ice'),
      entry('piece-cake', 'a piece of cake', 'очень лёгкое дело', 'After that practice, the puzzle was a piece of cake.', 'После той тренировки головоломка оказалась очень лёгкой.', 'Разговорная оценка лёгкой задачи. Не используйте её, чтобы обесценить трудность, с которой столкнулся другой человек.', 'The puzzle was a piece of ___. — Головоломка оказалась очень лёгкой.', 'cake'),
      entry('same-page', 'be on the same page', 'одинаково понимать ситуацию; быть согласными', 'Let us check that we are on the same page about the plan.', 'Давайте проверим, одинаково ли мы понимаем план.', 'Идиома про согласованное понимание, а не номер страницы. Уточните, в чём согласны: about the plan.', 'We are on the same ___. — Мы одинаково понимаем ситуацию.', 'page'),
      entry('under-weather', 'under the weather', 'неважно себя чувствовать', 'Sam stayed at home because he felt under the weather.', 'Сэм остался дома, потому что неважно себя чувствовал.', 'Неформальное выражение о недомогании. Это не описание погоды и не название конкретной болезни.', 'He feels under the ___. — Он неважно себя чувствует.', 'weather'),
      entry('blue-moon', 'once in a blue moon', 'крайне редко', 'We use that old printer once in a blue moon.', 'Мы пользуемся тем старым принтером крайне редко.', 'Разговорная идиома означает очень редкую повторяемость. Она не задаёт точный промежуток времени.', 'We use it once in a blue ___. — Мы пользуемся этим крайне редко.', 'moon'),
      entry('call-day', 'call it a day', 'закончить работу на сегодня', 'We have finished the main task. Let us call it a day.', 'Мы закончили основное задание. Давайте на сегодня завершим работу.', 'Выражение предлагает прекратить работу сейчас. В данном примере речь о конце рабочего дня, а не о дате; в другом контексте выражение может обозначать окончательное прекращение деятельности.', 'Let us call it a ___. — Давайте на сегодня завершим работу.', 'day'),
    ] },
  { id: 'shopping-phrases', chapter: 'en-10', title: 'В магазине: примерка, наличие и возврат',
    body: 'Сравнивая покупки, уточняйте не только цену, но и размер, наличие и условия возврата. Refund — возврат денег, exchange — обмен товара: это разные просьбы. On sale без контекста не всегда означает скидку. Прочитайте примеры, затем разыграйте покупку и возврат: назовите вещь, объясните проблему и вежливо попросите нужное действие. После пропусков выберите реплику по ситуации и соберите вопрос из слов.',
    items: [
      entry('try-on', 'try on', 'примерять одежду', 'I like this jacket. Can I try it on?', 'Мне нравится эта куртка. Можно её примерить?', 'Try on разделяется: try on the jacket / try the jacket on, но try it on. Местоимение it нельзя ставить после on.', 'Can I try ___ on? — Можно её примерить? Замените jacket местоимением.', 'it'),
      entry('take-back', 'take back', 'возвращать товар в магазин', 'The shoes are too small. I will take them back.', 'Туфли слишком малы. Я верну их в магазин.', 'Здесь take back — вернуть покупку. Местоимение стоит перед back: take them back. В другом контексте take back может значить взять свои слова обратно.', 'I will take them ___. — Я верну их в магазин.', 'back'),
      entry('out-of-stock', 'out of stock', 'нет в наличии', 'The blue jacket is out of stock, but the green one is available.', 'Синей куртки нет в наличии, но зелёная есть.', 'Out of stock описывает отсутствие товара у продавца; in stock означает наличие. Это не синоним closed: сам магазин может работать.', 'The blue jacket is out of ___. — Синей куртки нет в наличии.', 'stock'),
      entry('on-sale', 'on sale', 'в продаже; со скидкой (по контексту)', 'These shoes are on sale: they were eighty pounds and now cost sixty.', 'Эти туфли продаются со скидкой: раньше они стоили восемьдесят фунтов, а теперь — шестьдесят.', 'On sale может означать «доступен для покупки» или «со скидкой», особенно в американском английском. Tickets go on sale on Monday — билеты поступят в продажу в понедельник; скидка не обещана.', 'Tickets go on ___ on Monday. — Билеты поступят в продажу в понедельник; о скидке речи нет.', 'sale'),
      entry('keep-receipt', 'keep the receipt', 'сохранить чек', 'Keep the receipt in case you need to return the bag.', 'Сохраните чек на случай, если понадобится вернуть сумку.', 'Receipt — чек, подтверждающий покупку. Не путайте с recipe — рецептом блюда. В receipt буква p не произносится.', 'Keep the ___. — Сохраните чек; не рецепт блюда.', 'receipt'),
      entry('get-refund', 'get a refund', 'получить возврат денег', 'The charger does not work. Could I get a refund, please?', 'Зарядное устройство не работает. Можно вернуть деньги, пожалуйста?', 'A refund — возврат денег, а не замена товара. Could I get a refund? — вежливая просьба, которая сама по себе не утверждает право на возврат.', 'Could I get a ___, please? — Можно вернуть деньги? Впишите существительное после a.', 'refund'),
    ],
    situations: [
      { id: 'shopping-money-not-exchange', type: 'choice', prompt: 'Товар неисправен. Вы хотите деньги обратно, а не замену. Выберите просьбу.',
        options: ['Could I exchange it for another one?', 'Could I get a refund, please?', 'Could I try it on?'], answer: 'Could I get a refund, please?',
        explanation: 'Refund означает возврат денег. Exchange просит обменять товар, а try on — примерить одежду.' },
      { id: 'shopping-sale-context', type: 'choice', prompt: 'Объявление: “Tickets go on sale on Monday.” Что оно сообщает?',
        options: ['В понедельник билеты поступят в продажу.', 'В понедельник билеты обязательно подешевеют.', 'В понедельник билетов уже не будет.'], answer: 'В понедельник билеты поступят в продажу.',
        explanation: 'Go on sale здесь — поступить в продажу. Чтобы сделать вывод о скидке, нужна дополнительная информация о снижении цены.' },
      { id: 'shopping-try-pronoun', type: 'order', prompt: 'Соберите просьбу «Можно это примерить?». Местоимение должно стоять между try и on.',
        tokens: ['on?', 'it', 'Can', 'try', 'I'], answer: 'Can I try it on?',
        explanation: 'Try on — разделяемый фразовый глагол. С местоимением используйте try it on, не try on it.' },
    ] },
  { id: 'shopping-value', chapter: 'en-19', title: 'Цена, качество и вежливое уточнение',
    body: 'Разговор о цене требует выбора тона. Shop around предлагает сравнить продавцов; value for money оценивает пользу за потраченные деньги, а не только низкую цену. Идиомы ниже — необязательное разговорное дополнение, а не официальный список уровня B1. В обращении в поддержку лучше назвать проблему и задать нейтральный вопрос. В косвенном вопросе после whether сохраняйте порядок подлежащее — сказуемое: whether it is, не whether is it.',
    items: [
      entry('shop-around', 'shop around', 'сравнивать предложения перед покупкой', 'Shop around before you choose a repair service.', 'Сравните предложения, прежде чем выбрать ремонтную мастерскую.', 'Shop around — сравнивать цены и качество у разных продавцов или исполнителей. Это не просто ходить за покупками и не shop the price around.', 'Shop ___ before you buy. — Сравните предложения перед покупкой.', 'around'),
      entry('value-money', 'good value for money', 'хорошее соотношение цены и качества', 'This coat is good value for money: it is warm and lasts for years.', 'У этого пальто хорошее соотношение цены и качества: оно тёплое и служит годами.', 'Good value for money не обязательно означает самый дешёвый вариант. Value здесь — польза относительно цены. В американском английском также говорят good value for the money.', 'This coat is good value ___ money. — У пальто хорошее соотношение цены и качества.', 'for'),
      entry('arm-leg', 'cost an arm and a leg', 'стоить целое состояние', 'The express delivery cost an arm and a leg, so next time I will choose standard delivery.', 'Экспресс-доставка стоила целое состояние, поэтому в следующий раз я выберу обычную доставку.', 'Неформальная идиома о высокой цене, не буквальная цена частей тела. Нейтрально: be very expensive. У cost в этом значении Past Simple тоже cost.', 'It cost an arm and a ___. — Это стоило целое состояние.', 'leg'),
      entry('rip-off', 'a rip-off', 'неоправданно дорогая покупка; обдираловка', 'Ten pounds for a small bottle of water? That is a rip-off.', 'Десять фунтов за маленькую бутылку воды? Это обдираловка.', 'A rip-off — резко отрицательная разговорная оценка. Вежливее уточнить: Could you explain this extra charge, please? Существительное пишется с дефисом; глагол rip someone off — отдельно.', 'That is a ___. — Это обдираловка. Впишите разговорное существительное с дефисом.', 'rip-off'),
      entry('moneys-worth', "get your money's worth", 'получить пользу, оправдывающую затраты', "I use these boots every day, so I am getting my money's worth.", 'Я ношу эти ботинки каждый день, так что покупка себя оправдывает.', "Меняйте your по владельцу: I got my money's worth. Это про пользу за уплаченную цену, а не обещание вернуть деньги; для возврата денег используйте get a refund.", "I got my money's ___. — Покупка себя оправдала.", 'worth'),
      entry('under-warranty', 'under warranty', 'на гарантии', 'Could you tell me whether the printer is still under warranty?', 'Не могли бы вы сказать, действует ли ещё гарантия на принтер?', 'Under warranty — с действующей гарантией. После whether в косвенном вопросе нужен прямой порядок слов: whether the printer is, не whether is the printer. Условия ремонта определяются гарантией.', 'Could you tell me whether it is still under ___? — Не могли бы вы сказать, действует ли ещё гарантия?', 'warranty'),
    ],
    situations: [
      { id: 'shopping-neutral-complaint', type: 'choice', prompt: 'В счёте появилась неожиданная доплата. Выберите нейтральное начало обращения в поддержку.',
        options: ['You are ripping me off!', 'It costs an arm and a leg!', 'Could you explain this extra charge, please?'], answer: 'Could you explain this extra charge, please?',
        explanation: 'Нейтральный вопрос просит объяснить доплату. Rip-off выражает резкое обвинение, а cost an arm and a leg лишь оценивает цену как очень высокую.' },
      { id: 'shopping-worth-meaning', type: 'choice', prompt: 'О много раз использованном абонементе говорят: “I got my money’s worth.” Какой смысл передан?',
        options: ['Мне вернули всю стоимость абонемента.', 'Полученная польза оправдала потраченные деньги.', 'Я обязательно купил самый дешёвый абонемент.'], answer: 'Полученная польза оправдала потраченные деньги.',
        explanation: 'Get your money’s worth описывает пользу от покупки. Это не возврат денег и не утверждение, что цена была самой низкой.' },
      { id: 'shopping-indirect-warranty', type: 'order', prompt: 'Соберите вежливое уточнение «Не могли бы вы сказать, действует ли ещё гарантия?» для предмета, названного it.',
        tokens: ['warranty?', 'is', 'you', 'whether', 'tell', 'under', 'it', 'Could', 'me', 'still'], answer: 'Could you tell me whether it is still under warranty?',
        explanation: 'После Could you tell me whether используйте прямой порядок it is. Under warranty означает, что гарантия действует.' },
    ] },
  { id: 'travel-departure', chapter: 'en-11', title: 'В дорогу: расписание, посадка и заселение',
    body: 'Сначала узнайте время отправления, затем договоритесь о поездке и заселении. Расписание обычно описывается Present Simple: The shuttle leaves at six. После when о будущем используйте настоящее время: We will check in when we arrive. On time — по расписанию, без опоздания; in time — достаточно рано, чтобы успеть что-то сделать. Разыграйте три реплики: во сколько вы выезжаете, на какой транспорт садитесь и когда заселяетесь. В пропусках нужно только одно слово.',
    items: [
      entry('set-off', 'set off', 'отправляться в путь', 'We are setting off at six to catch the early train.', 'Мы выезжаем в шесть, чтобы успеть на ранний поезд.', 'Set off здесь — начать поездку. Past Simple тоже set off: We set off yesterday. Другие значения, например срабатывание сигнализации, определяются контекстом.', 'We are setting ___ at six. — Мы выезжаем в шесть; используйте set off.', 'off'),
      entry('get-on', 'get on', 'садиться в автобус, поезд или самолёт', 'Get on the train at platform three.', 'Садитесь на поезд на третьей платформе.', 'В обычном описании поездки: get on a bus/train/plane, но get in a car/taxi. Это не правило о любом транспорте без исключений; учите сочетание с конкретным видом транспорта.', 'Get ___ the train. — Садитесь в поезд.', 'on'),
      entry('get-off', 'get off', 'выходить из автобуса, поезда или самолёта', 'We need to get off the bus at the next stop.', 'Нам нужно выйти из автобуса на следующей остановке.', 'Get off the bus — выйти из автобуса; get out of the taxi — выйти из такси. После get off перед названием транспорта дополнительный of не нужен.', 'Get ___ the bus at the next stop. — Выходите из автобуса на следующей остановке.', 'off'),
      entry('check-in', 'check in', 'регистрироваться на рейс; оформлять заселение', 'We will check in at the hotel after three.', 'Мы оформим заселение в гостиницу после трёх.', 'Check in — глагол из двух слов. At the hotel уточняет место. Check-in с дефисом — существительное или определение: a check-in desk. Регистрация на рейс не равна посадке в самолёт.', 'We will check ___ at the hotel. — Мы оформим заселение в гостиницу.', 'in'),
      entry('on-time', 'on time', 'вовремя; точно по расписанию', 'The train was due at ten and arrived on time.', 'Поезд ожидался в десять и прибыл по расписанию.', 'On time сравнивает фактическое время с назначенным. In time означает, что времени хватило для следующего действия. Не переводите русское «вовремя» всегда одним и тем же выражением.', 'The train arrived ___ time, exactly as scheduled. — Поезд прибыл точно по расписанию.', 'on'),
      entry('in-time', 'in time', 'заблаговременно; так, чтобы успеть', 'We arrived in time to catch the last shuttle.', 'Мы приехали достаточно рано, чтобы успеть на последний шаттл.', 'In time to + глагол: in time to catch the train. In time for + существительное: in time for breakfast. Это не обязательно точное совпадение с расписанием.', 'We arrived in time ___ catch the shuttle. — Мы приехали так, чтобы успеть на шаттл.', 'to'),
    ],
    situations: [
      { id: 'travel-two-times', type: 'choice', prompt: '“The train left on time. We reached the platform in time to catch it.” Какой смысл передан?',
        options: ['Поезд ушёл по расписанию, а мы успели на него.', 'Поезд опоздал, а мы не успели на него.', 'Мы обязательно пришли ровно в минуту отправления.'], answer: 'Поезд ушёл по расписанию, а мы успели на него.',
        explanation: 'On time — по расписанию; in time to catch it — достаточно рано для посадки. Наше точное время прибытия не указано.' },
      { id: 'travel-taxi-preposition', type: 'choice', prompt: 'Такси остановилось. Вы приглашаете друга сесть внутрь. Выберите обычную реплику для этой ситуации.',
        options: ['Get off the taxi.', 'Get on the taxi.', 'Get in the taxi.'], answer: 'Get in the taxi.',
        explanation: 'С легковым автомобилем и такси обычно говорят get in. Get on употребляется, например, с bus, train и plane.' },
      { id: 'travel-hotel-arrival', type: 'choice', prompt: 'Вы впервые подходите к стойке гостиницы с подтверждением брони. Выберите подходящую просьбу.',
        options: ['I would like to check out, please.', 'I would like to check in, please.', 'I would like to get off, please.'], answer: 'I would like to check in, please.',
        explanation: 'Check in — оформить прибытие и заселение. Check out — завершить проживание и оформить выезд; get off относится здесь к транспорту.' },
      { id: 'travel-when-arrive', type: 'order', prompt: 'Соберите: «Мы оформим заселение, когда приедем». После when речь о будущем, но нужен Present Simple.',
        tokens: ['arrive.', 'in', 'when', 'will', 'We', 'we', 'check'], answer: 'We will check in when we arrive.',
        explanation: 'В придаточном времени о будущем используется when we arrive, не when we will arrive.' },
    ] },
  { id: 'travel-backup', chapter: 'en-16', title: 'Поездка: встреча, выезд и запасной план',
    body: 'Если планы меняются, назовите условие и предложите действие: If there are no vacancies, we will try a hostel. Vacancy в гостинице — свободный номер, а не вакансия на работу. A twin room — номер с двумя отдельными кроватями. Accommodation в обычном значении «жильё на время поездки» неисчисляемое: some accommodation / a place to stay, не an accommodation. Luggage также неисчисляемое: two bags / two pieces of luggage. Идиомы hit the road и miss the boat — необязательное разговорное дополнение; они не обозначают официальный уровень сложности B1. Составьте свой план Б: где остановиться и кто встретит вас, если поезд опоздает.',
    items: [
      entry('check-out', 'check out', 'оформлять выезд из гостиницы', 'We need to check out of the hotel by eleven.', 'Нам нужно выехать из гостиницы не позднее одиннадцати.', 'Check out of + гостиница: check out of the hotel. By eleven означает не позднее одиннадцати, а не обязательно ровно в одиннадцать. Глагол пишется раздельно.', 'We need to check ___ by eleven. — Нам нужно оформить выезд не позднее одиннадцати.', 'out'),
      entry('pick-up', 'pick up', 'забирать; подвозить, заезжая за человеком', 'Could you pick me up at the station?', 'Не могли бы вы забрать меня с вокзала?', 'Pick someone up в этой ситуации — заехать за человеком. С местоимением порядок фиксирован: pick me up, не pick up me. Значение «поднять» возможно в другом контексте.', 'Could you pick ___ up? — Не могли бы вы забрать меня? Впишите местоимение.', 'me'),
      entry('drop-off', 'drop off', 'подвозить и высаживать', 'The driver will drop us off outside the hotel.', 'Водитель высадит нас у гостиницы.', 'Drop someone off — довезти и высадить. С местоимением: drop us off. Pick us up, наоборот, описывает момент, когда за нами заезжают.', 'The driver will drop us ___. — Водитель высадит нас.', 'off'),
      entry('travel-light', 'travel light', 'путешествовать налегке', 'I travel light, so one small bag is enough.', 'Я путешествую налегке, поэтому одной небольшой сумки достаточно.', 'Travel light — брать мало багажа, а не путешествовать при свете. Здесь устойчивое сочетание с light, не lightly. Luggage обычно неисчисляемое: little luggage, не a luggage.', 'I travel ___. — Я путешествую налегке; используйте travel light.', 'light'),
      entry('hit-road', 'hit the road', 'отправляться в путь (разговорное)', 'It is getting late. Let us hit the road.', 'Уже поздно. Давайте отправляться в путь.', 'Неформальное выражение о начале пути или уходе. Нейтральный вариант: leave / set off. Hit the road не означает, что нужно ударить по дороге.', 'Let us hit the ___. — Давайте отправляться в путь.', 'road'),
      entry('miss-boat', 'miss the boat', 'упустить возможность, промедлив', 'We waited too long to book the cheap rooms and missed the boat.', 'Мы слишком долго откладывали бронирование недорогих номеров и упустили возможность.', 'В этом контексте miss the boat — упустить шанс из-за промедления, а не опоздать на реальную лодку. Нейтрально: miss an opportunity. Если речь действительно о судне, возможен буквальный смысл.', 'We missed the ___. — Мы упустили возможность, промедлив; используйте идиому miss the boat.', 'boat'),
    ],
    situations: [
      { id: 'travel-pick-pronoun', type: 'order', prompt: 'Соберите вежливую просьбу «Не могли бы вы забрать меня с вокзала?».',
        tokens: ['up', 'station?', 'me', 'Could', 'at', 'pick', 'you', 'the'], answer: 'Could you pick me up at the station?',
        explanation: 'Местоимение me ставится между pick и up. At the station уточняет место встречи.' },
      { id: 'travel-missed-opportunity', type: 'choice', prompt: 'Недорогие номера закончились, пока вы откладывали бронь. Друг говорит: “We missed the boat.” Что он имеет в виду?',
        options: ['Мы опоздали на обязательную поездку на лодке.', 'Мы упустили возможность из-за промедления.', 'Мы уже успешно забронировали номер.'], answer: 'Мы упустили возможность из-за промедления.',
        explanation: 'Контекст бронирования задаёт переносный смысл: возможность была, но ею не воспользовались вовремя.' },
      { id: 'travel-backup-condition', type: 'choice', prompt: 'Нужно сказать: «Если свободных номеров не будет, мы попробуем остановиться в хостеле». Выберите стандартную конструкцию первого условного предложения.',
        options: ['If there will be no vacancies, we try a hostel.', 'If there are no vacancies, we will try a hostel.', 'If there are no vacancies, we will to try a hostel.'], answer: 'If there are no vacancies, we will try a hostel.',
        explanation: 'Для реального будущего условия: if + Present Simple, затем will + начальная форма без to. Vacancies здесь — свободные номера.' },
      { id: 'travel-uncountable-accommodation', type: 'choice', prompt: 'В обычном британском английском вы ищете жильё на время поездки. Выберите нейтральное предложение.',
        options: ['We need an accommodation for two nights.', 'We need some accommodation for two nights.', 'We need two accommodation for two nights.'], answer: 'We need some accommodation for two nights.',
        explanation: 'Accommodation в этом значении обычно неисчисляемое. Можно сказать some accommodation, a room или a place to stay. Американское accommodations — отдельный вариант употребления.' },
    ] },
  { id: 'restaurant-order', chapter: 'en-09', title: 'В кафе: заказ, количество и счёт',
    body: 'Начните со столика, затем назовите блюдо и уточните детали заказа. Water обычно неисчисляемое: some water; ёмкости можно считать: a jug of water, two glasses of water. В ресторанной речи two coffees означает две порции кофе — это не отменяет различия между веществом и порцией. Savoury значит «несладкий», а не обязательно «острый»; для остроты используйте spicy или mild. Разыграйте диалог ниже, меняя блюдо и напиток, затем проверьте себя в заданиях.',
    items: [
      entry('table-for-two', 'a table for two', 'столик на двоих', 'Could we have a table for two, please?', 'Можно нам столик на двоих, пожалуйста?', 'For two указывает число гостей, а не число столов. Для времени добавьте at: a table for two at seven. Could we have…? смягчает просьбу.', 'A table ___ two, please. — Столик на двоих, пожалуйста.', 'for'),
      entry('eat-out', 'eat out', 'есть вне дома, в кафе или ресторане', 'We eat out on Fridays instead of cooking at home.', 'По пятницам мы едим в кафе или ресторане вместо того, чтобы готовить дома.', 'Eat out означает поесть в заведении, а не обязательно на улице. Для еды на открытом воздухе используйте eat outside.', 'We eat ___ on Fridays. — По пятницам мы ужинаем в ресторане, а не дома.', 'out'),
      entry('to-go', 'to go', 'навынос', 'Could I have a coffee to go, please?', 'Можно кофе навынос, пожалуйста?', 'To go часто используют в американском английском. В британском также говорят a takeaway coffee. Здесь to go описывает заказ навынос, а не намерение куда-то пойти.', 'A coffee to ___, please. — Кофе навынос, пожалуйста; используйте to go.', 'go'),
      entry('on-side', 'on the side', 'отдельно от основного блюда (о соусе или гарнире)', 'Could I have the dressing on the side, please?', 'Можно заправку отдельно, пожалуйста?', 'В заказе on the side просит подать добавку отдельно, например в маленькой миске, а не смешивать её с блюдом. В других контекстах выражение может обозначать дополнительную или тайную деятельность.', 'Could I have the dressing on the ___? — Можно заправку отдельно?', 'side'),
      entry('tap-water', 'tap water', 'водопроводная вода', 'Could we have a jug of tap water, please?', 'Можно нам кувшин водопроводной воды, пожалуйста?', 'Tap water указывает источник воды. Still water — негазированная, sparkling water — газированная. Still не означает обязательно tap; стоимость и возможность подачи нужно уточнять у заведения.', 'A jug of ___ water, please. — Кувшин водопроводной воды, пожалуйста.', 'tap'),
      entry('split-bill', 'split the bill', 'разделить счёт между участниками', 'There are four of us. Shall we split the bill equally?', 'Нас четверо. Разделим счёт поровну?', 'Split the bill — поделить оплату. Equally явно означает поровну. Если каждый оплачивает свой заказ, уточните это отдельно: Could we each pay for what we ordered? Выражение само по себе не требует отдельных чеков.', 'Shall we ___ the bill equally? — Разделим счёт поровну? Используйте split the bill.', 'split'),
    ],
    rolePlay: {
      title: 'Диалог: столик, блюдо и напиток',
      task: 'Разыграйте разговор за гостя и сотрудника кафе. Затем замените число гостей, блюдо и напиток; сохраните просьбу подать заправку отдельно. Объясните, почему a jug можно посчитать, а water без обозначения порции обычно нельзя. Это устная самостоятельная тренировка без автоматической оценки; задания с проверкой находятся в «Фразах в контексте».',
      dialogue: [
        ['Guest: Could we have a table for two, please?', 'Гость: Можно нам столик на двоих, пожалуйста?'],
        ['Server: Of course. Here are the menus.', 'Сотрудник кафе: Конечно. Вот меню.'],
        ['Guest: I would like the grilled vegetables, with the dressing on the side, please.', 'Гость: Я бы хотел овощи на гриле, с заправкой отдельно, пожалуйста.'],
        ['Server: Certainly. Would you like still or sparkling water?', 'Сотрудник кафе: Конечно. Вам негазированную или газированную воду?'],
        ['Guest: A jug of tap water, please.', 'Гость: Кувшин водопроводной воды, пожалуйста.'],
        ['Server: Of course. I will bring it with your meal.', 'Сотрудник кафе: Конечно. Я принесу его вместе с вашим блюдом.'],
      ],
    },
    situations: [
      { id: 'dining-separate-dressing', type: 'choice', prompt: 'Гость просит: “Could I have the dressing on the side?” Что нужно сделать?',
        options: ['Смешать заправку с салатом заранее.', 'Подать заправку отдельно от салата.', 'Не подавать заказ вообще.'], answer: 'Подать заправку отдельно от салата.',
        explanation: 'В контексте заказа on the side означает отдельно от основного блюда. Гость просит заправку, но не хочет заранее смешивать её с салатом.' },
      { id: 'dining-water-quantity', type: 'choice', prompt: 'Вы заказываете один кувшин воды. Выберите нейтральную полную просьбу.',
        options: ['Could we have a jug of water, please?', 'Could we have a jug water, please?', 'Could we have a water of jug, please?'], answer: 'Could we have a jug of water, please?',
        explanation: 'Ёмкость + of + вещество: a jug of water. Считаем кувшины, а не water как вещество. В разговорном заказе a water иногда означает порцию воды, но это другая конструкция.' },
      { id: 'dining-split-equally', type: 'choice', prompt: 'Друг предлагает: “Shall we split the bill equally?” Какое решение он предлагает?',
        options: ['Один человек оплачивает всё за всех.', 'Каждый платит только за свои блюда независимо от суммы.', 'Все платят равные доли общей суммы.'], answer: 'Все платят равные доли общей суммы.',
        explanation: 'Слово equally уточняет, что доли равные. Оплата каждым только своего заказа — другой способ разделить расходы.' },
      { id: 'dining-table-request', type: 'order', prompt: 'Соберите вежливую просьбу «Можно нам столик на двоих?».',
        tokens: ['two?', 'table', 'we', 'for', 'Could', 'a', 'have'], answer: 'Could we have a table for two?',
        explanation: 'Could + подлежащее + have без to. A table for two — один столик для двух человек.' },
    ] },
  { id: 'restaurant-requests', chapter: 'en-14', title: 'Просьбы, состав блюд и разговорные идиомы',
    body: 'Для вежливой просьбы подойдёт Could you + глагол без to. О предпочтении и аллергии говорят по-разному: not my cup of tea значит «не по вкусу», а I am allergic to… прямо сообщает об аллергии. Vegetarian не равно vegan: вегетарианское блюдо может содержать молоко или яйца. Название блюда или пометка vegan не заменяют уточнения конкретного ингредиента. Dig in и идиомы ниже — необязательное разговорное дополнение; их наличие здесь не означает, что вся эта лексика входит в официальный список A2. Сначала отработайте нейтральные просьбы.',
    items: [
      entry('help-yourself', 'help yourself', 'угощайтесь; берите сами', 'There is bread on the table. Help yourself to some.', 'На столе есть хлеб. Угощайтесь.', 'Приглашение самостоятельно взять еду: help yourself to something. Обращаясь к нескольким людям, скажите help yourselves. Здесь help не означает помощь в выполнении работы.', 'Help yourself ___ some bread. — Угощайтесь хлебом; добавьте предлог.', 'to'),
      entry('allergic-to', 'be allergic to', 'иметь аллергию на', 'I am allergic to peanuts. Does this sauce contain peanuts?', 'У меня аллергия на арахис. В этом соусе есть арахис?', 'После allergic нужен to: allergic to peanuts. Это сообщение об аллергии, а не о нелюбимом вкусе. Уточняйте конкретный ингредиент; идиома not my cup of tea такого смысла не передаёт.', 'I am allergic ___ peanuts. — У меня аллергия на арахис.', 'to'),
      entry('send-back', 'send back', 'отправить обратно; вернуть блюдо', 'The soup is cold. I would like to send it back, please.', 'Суп холодный. Я бы хотел вернуть его на кухню, пожалуйста.', 'Send back разделяется: send the soup back / send back the soup, но send it back. Назовите проблему спокойно. Само выражение не означает автоматически требование вернуть деньги.', 'I would like to send ___ back. — Я бы хотел вернуть его на кухню; замените soup местоимением.', 'it'),
      entry('dig-in', 'dig in', 'приступайте к еде; налетайте (разговорное)', 'Dinner is ready. Everyone, dig in!', 'Ужин готов. Все, налетайте!', 'Неформальное приглашение начать есть, уместное среди знакомых. Это не нейтральная просьба к официанту. В других ситуациях dig in может иметь буквальное значение, связанное с окапыванием.', 'Dinner is ready. Dig ___! — Ужин готов. Налетайте!', 'in'),
      entry('not-cup-tea', 'not my cup of tea', 'не по мне; не в моём вкусе', 'Cooking competitions are not my cup of tea; I prefer travel shows.', 'Кулинарные соревнования не по мне; я предпочитаю передачи о путешествиях.', 'Разговорная идиома о предпочтении, не обязательно о еде или чае. Нужна форма be: it is not my cup of tea. Меняйте my по говорящему; не используйте идиому для сообщения об аллергии.', 'It is not my cup of ___. — Это не в моём вкусе; используйте идиому.', 'tea'),
      entry('bite-off-more', 'bite off more than you can chew', 'браться за то, с чем не справишься', 'I offered to cook for thirty guests, but I bit off more than I could chew.', 'Я вызвался готовить на тридцать гостей, но взял на себя больше, чем мог осилить.', 'Идиома о слишком сложном или объёмном обязательстве. Нейтрально: take on too much. В рассказе о прошлом bite → bit и can → could; это не замечание о манере жевать.', 'Do not bite off more than you can ___. — Не беритесь за то, с чем не справитесь; закончите идиому.', 'chew'),
    ],
    rolePlay: {
      title: 'Диалог: уточнить состав, не заменяя его догадкой',
      task: 'Прочитайте разговор по ролям. В своей версии назовите конкретный ингредиент и попросите уточнить состав двух блюд. Если сотрудник пока не знает ответ, используйте I will check with the chef, а не обещание без проверки. Для предпочтения отдельно составьте фразу с not my cup of tea. Это самостоятельная речевая тренировка; она не выставляет балл за главу.',
      dialogue: [
        ['Guest: I am allergic to peanuts. Does this dressing contain them?', 'Гость: У меня аллергия на арахис. Он есть в этой заправке?'],
        ['Server: I will check with the chef before you order.', 'Сотрудник кафе: Я уточню у повара, прежде чем вы сделаете заказ.'],
        ['Guest: Thank you. Could you also check the sauce, please?', 'Гость: Спасибо. Не могли бы вы также уточнить состав соуса?'],
        ['Server: Of course. I will ask about both.', 'Сотрудник кафе: Конечно. Я спрошу об обоих.'],
      ],
    },
    situations: [
      { id: 'dining-allergy-not-preference', type: 'choice', prompt: 'Нужно прямо сообщить об аллергии на арахис и спросить о составе соуса. Выберите подходящую реплику.',
        options: ['Peanuts are not my cup of tea. I prefer sesame.', 'I am allergic to peanuts. Does this sauce contain peanuts?', 'I would like some peanuts on the side.'], answer: 'I am allergic to peanuts. Does this sauce contain peanuts?',
        explanation: 'Allergic to прямо обозначает аллергию. Not my cup of tea сообщает лишь о предпочтении, а on the side просит подать продукт отдельно.' },
      { id: 'dining-polite-check', type: 'order', prompt: 'Соберите просьбу «Не могли бы вы уточнить состав соуса, пожалуйста?» по образцу диалога.',
        tokens: ['please?', 'check', 'you', 'sauce,', 'Could', 'the'], answer: 'Could you check the sauce, please?',
        explanation: 'После could идёт подлежащее you и глагол check без to. В контексте разговора о составе check the sauce означает уточнить его ингредиенты.' },
      { id: 'dining-cup-tea-context', type: 'choice', prompt: 'О кулинарной передаче сказано: “It is not my cup of tea.” Как понять ответ?',
        options: ['Говорящему не нравится такой тип передач.', 'В передаче не показали его личную чашку.', 'Говорящий сообщает об аллергии на чай.'], answer: 'Говорящему не нравится такой тип передач.',
        explanation: 'Контекст передачи задаёт переносный смысл — не в моём вкусе. Идиома не сообщает ни о чашке, ни об аллергии.' },
      { id: 'dining-overcommitment', type: 'choice', prompt: 'Друг вызвался один приготовить ужин на тридцать гостей и понял, что не справится. Он говорит: “I bit off more than I could chew.” Что произошло?',
        options: ['Он заказал только газированную воду.', 'Он взял на себя слишком сложную задачу.', 'Он попросил раздельный счёт.'], answer: 'Он взял на себя слишком сложную задачу.',
        explanation: 'Идиома означает взять больше работы, чем можешь осилить. Bit и could — формы прошлого времени, соответствующие рассказу о принятом обязательстве.' },
    ] },
  { id: 'household-routine', chapter: 'en-04', title: 'Бытовые дела: привычки и порядок',
    body: 'Дополнительная практика A2 к теме привычек: I do the laundry on Saturdays — регулярная стирка; I am doing the laundry now — процесс сейчас. Housework означает работу по дому, а homework — домашнее задание; оба слова в этих значениях неисчисляемые. Отдельные обязанности можно считать: a chore, two chores. Do the laundry относится к белью, do the washing-up — к посуде. У put away и hang up местоимение ставится между частями: put it away, hang them up. Запоминайте бытовые действия вместе с предметами: sweep the floor, rinse a cloth, iron a shirt.',
    items: [
      entry('do-laundry', 'do the laundry', 'стирать бельё; заниматься стиркой', 'I do the laundry on Saturdays.', 'Я стираю по субботам.', 'Laundry относится к стирке или белью; do the laundry не означает мыть посуду. Также возможно do some laundry. Для посуды используйте do the washing-up или do the dishes.', 'I do the ___ on Saturdays. — Я стираю по субботам; используйте do the laundry.', 'laundry'),
      entry('do-washing-up', 'do the washing-up', 'мыть посуду (брит.)', 'We do the washing-up after dinner.', 'Мы моем посуду после ужина.', 'Британское washing-up — мытьё посуды или сама грязная посуда; существительное пишется с дефисом. Нейтральное do the dishes особенно обычно в американском английском. Это не стирка белья.', 'We do the ___ after dinner. — Мы моем посуду после ужина; используйте британское washing-up с дефисом.', 'washing-up'),
      entry('tidy-up', 'tidy up', 'навести порядок; убрать разбросанные вещи', 'We tidy up the living room before guests arrive.', 'Мы наводим порядок в гостиной перед приходом гостей.', 'Tidy up делает пространство аккуратным: расставить и убрать вещи. Это не обязательно мытьё или удаление грязи. Можно сказать tidy the room up или tidy it up.', 'We tidy ___ before guests arrive. — Мы наводим порядок перед приходом гостей; используйте tidy up.', 'up'),
      entry('put-away', 'put away', 'убрать на место', 'These clothes are clean. Put them away, please.', 'Эта одежда чистая. Убери её на место, пожалуйста.', 'Put the clothes away и put away the clothes допустимы, но с местоимением только put them away. Clothes — грамматически множественное число, поэтому them, а не it.', 'The clothes are clean. Put ___ away. — Убери эту одежду на место; замените clothes местоимением.', 'them'),
      entry('hang-up-clothes', 'hang up', 'повесить (одежду на крючок или плечики)', 'Hang your coat up by the door.', 'Повесь пальто у двери.', 'Здесь hang up относится к одежде: hang up your coat / hang your coat up / hang it up. В телефонном разговоре hang up может означать завершить звонок. Для одежды прошедшая форма — hung.', 'Hang it ___. — Повесь это на крючок; используйте hang up.', 'up'),
      entry('run-out-of', 'run out of', 'израсходовать весь запас; остаться без чего-либо', 'We often run out of detergent before Saturday.', 'У нас часто заканчивается моющее средство до субботы.', 'После run out of назовите то, чего больше нет: run out of detergent / run out of it. Конструкцию не разделяют. Если подлежащее — сам запас, of не нужен: The detergent has run out.', 'We often run out ___ detergent. — У нас часто заканчивается моющее средство.', 'of'),
    ],
    rolePlay: {
      title: 'Диалог: распределить обычные домашние дела',
      task: 'Разыграйте разговор двух соседей по квартире. Замените день недели и одно домашнее дело. Назовите, где действие повторяется, а где происходит сейчас; объясните разницу между бельём и посудой. Это самостоятельная устная тренировка без автоматической оценки. Проверяемые задания находятся в «Фразах в контексте».',
      dialogue: [
        ['Mia: Do you usually do the laundry on Saturdays?', 'Мия: Ты обычно стираешь по субботам?'],
        ['Alex: Yes, but I am doing it now. The hamper is full.', 'Алекс: Да, но сейчас я стираю. Корзина для грязного белья полная.'],
        ['Mia: I can do the washing-up while you sort the clothes.', 'Мия: Я могу помыть посуду, пока ты разбираешь одежду.'],
        ['Alex: Thanks. These shirts are clean. Could you put them away?', 'Алекс: Спасибо. Эти рубашки чистые. Можешь убрать их на место?'],
        ['Mia: Sure. Do we need more detergent?', 'Мия: Конечно. Нам нужно ещё моющее средство?'],
        ['Alex: Yes, we often run out of it before the weekend.', 'Алекс: Да, оно у нас часто заканчивается до выходных.'],
      ],
    },
    situations: [
      { id: 'household-laundry-dishes', type: 'choice', prompt: 'На столе грязные тарелки и чашки. Вы предлагаете помыть именно посуду. Выберите подходящую реплику.',
        options: ['I can do the laundry.', 'I can do the washing-up.', 'I can iron the shirts.'], answer: 'I can do the washing-up.',
        explanation: 'Do the washing-up относится к посуде. Do the laundry — к стирке белья, iron the shirts — к глажке рубашек.' },
      { id: 'household-put-pronoun', type: 'order', prompt: 'Одежда чистая. Соберите просьбу «Не мог бы ты убрать её на место?», заменив clothes местоимением.',
        tokens: ['away?', 'put', 'Could', 'them', 'you'], answer: 'Could you put them away?',
        explanation: 'Clothes требует them; у разделяемого put away местоимение ставится между глаголом и частицей. После could — начальная форма put.' },
      { id: 'household-work-countability', type: 'choice', prompt: 'Нужно сказать «Сегодня у меня много работы по дому». Выберите предложение с подходящим существительным и правильной исчисляемостью.',
        options: ['I have a lot of homework today.', 'I have a lot of housework today.', 'I have many houseworks today.'], answer: 'I have a lot of housework today.',
        explanation: 'Housework — работа по дому, неисчисляемое слово. Homework — учебное домашнее задание. Для отдельных дел подходит two chores, а не two houseworks.' },
      { id: 'household-run-out-preposition', type: 'choice', prompt: 'Нужно сказать «У нас часто заканчивается моющее средство». Выберите правильную конструкцию с подлежащим we.',
        options: ['We often run detergent out of.', 'We often run out detergent.', 'We often run out of detergent.'], answer: 'We often run out of detergent.',
        explanation: 'We run out of something: после цельной конструкции run out of идёт название запаса. С другим подлежащим возможно Detergent often runs out, без of.' },
    ] },
  { id: 'household-sharing', chapter: 'en-06', title: 'Дома вместе: помощь, просьбы и идиомы',
    body: 'Дополнительная практика к Present Continuous: I usually clean on Sundays описывает привычку, а I am cleaning now — действие сейчас. В общем доме полезны просьбы о помощи и договорённости: take turns doing something — делать что-то по очереди. Turn it down просит уменьшить громкость, turn it off — выключить. Разговорные идиомы ниже — необязательное расширение словаря, а не список обязательной лексики A1. Give someone a hand означает помочь; pull your weight — выполнять свою долю работы. При обсуждении обязанностей нейтральное Let us share the chores часто мягче, чем упрёк You are not pulling your weight.',
    items: [
      entry('take-turns', 'take turns', 'делать что-либо по очереди', 'We take turns cleaning the kitchen.', 'Мы по очереди убираем кухню.', 'После take turns можно использовать -ing: take turns cleaning; также встречается take turns to clean. Речь о чередовании участников, а не об одновременной уборке.', 'We take ___ cleaning the kitchen. — Мы убираем кухню по очереди; используйте take turns.', 'turns'),
      entry('give-hand', 'give someone a hand', 'помочь кому-либо', 'Could you give me a hand with this box?', 'Не мог бы ты помочь мне с этой коробкой?', 'Разговорная идиома означает помочь: give me a hand with something. Someone заменяют нужным человеком или местоимением. В других контекстах give someone a big hand может быть просьбой поаплодировать.', 'Could you give me a ___ with this box? — Не мог бы ты помочь мне с коробкой; используйте идиому give someone a hand.', 'hand'),
      entry('turn-down-volume', 'turn down', 'убавить (громкость)', 'The music is loud. Could you turn it down?', 'Музыка громкая. Не мог бы ты сделать её потише?', 'В этом контексте turn down — снизить громкость: turn the music down / turn down the music / turn it down. Turn it off значит выключить. Другое значение turn down — отклонить предложение.', 'Could you turn it ___? — Сделай музыку потише, не выключая; используйте turn down.', 'down'),
      entry('clean-up-after', 'clean up after yourself', 'убрать за собой', 'Please clean up after yourself when you cook.', 'Пожалуйста, убирай за собой, когда готовишь.', 'After yourself здесь значит убрать оставленные собой грязь и беспорядок. Местоимение меняется с участником: I clean up after myself; we clean up after ourselves. Это не просто указание «убираться позже».', 'Please clean up after ___. — Пожалуйста, убирай за собой; обращение к одному человеку.', 'yourself'),
      entry('pull-weight', 'pull your weight', 'выполнять свою долю общей работы', 'Everyone needs to pull their weight when we share a home.', 'Когда мы живём вместе, каждому нужно выполнять свою долю работы.', 'Разговорная идиома о справедливом участии, а не о весе тела: I pull my weight, we pull our weight. You are not pulling your weight звучит как упрёк. Нейтральная альтернатива — do your share of the work.', 'We all need to pull our ___. — Всем нам нужно выполнять свою долю работы; используйте pull your weight.', 'weight'),
      entry('make-at-home', 'make yourself at home', 'чувствуйте себя как дома', 'Come in and make yourself at home.', 'Заходи и чувствуй себя как дома.', 'Дружелюбное приглашение гостю устроиться удобно. Не означает буквально построить дом и не снимает правил хозяев. При обращении к нескольким гостям: make yourselves at home.', 'Come in and make yourself at ___. — Заходи и чувствуй себя как дома.', 'home'),
    ],
    rolePlay: {
      title: 'Диалог: попросить помочь и сделать музыку тише',
      task: 'Разыграйте разговор соседей. Замените коробку другим предметом, затем поменяйтесь ролями. Скажите одну фразу о привычке и одну о действии сейчас; попросите о помощи без упрёка. Это самостоятельная устная тренировка без автоматической оценки; ответы с проверкой — в «Фразах в контексте».',
      dialogue: [
        ['Mia: Could you give me a hand with this box?', 'Мия: Не мог бы ты помочь мне с этой коробкой?'],
        ['Alex: Of course. I am cleaning the kitchen, but I can stop for a minute.', 'Алекс: Конечно. Я сейчас убираю кухню, но могу на минуту остановиться.'],
        ['Mia: Thanks. We usually take turns cleaning it. I can finish it today.', 'Мия: Спасибо. Обычно мы убираем её по очереди. Сегодня я могу закончить уборку.'],
        ['Alex: That would help. The music is quite loud. Could you turn it down?', 'Алекс: Это было бы кстати. Музыка довольно громкая. Не могла бы ты сделать её потише?'],
        ['Mia: Sure. I will turn it down, and I will clean up after myself when I cook.', 'Мия: Конечно. Я сделаю её потише и буду убирать за собой, когда готовлю.'],
        ['Alex: Thanks. Let us share the chores so that we both have some free time.', 'Алекс: Спасибо. Давай разделим обязанности, чтобы у нас обоих оставалось свободное время.'],
      ],
    },
    situations: [
      { id: 'household-routine-or-now', type: 'choice', prompt: 'Обычно вы убираете по воскресеньям, но сейчас убираете кухню. Выберите фразу, различающую привычку и процесс сейчас.',
        options: ['I usually clean on Sundays, but I am cleaning the kitchen now.', 'I usually am clean on Sundays, but I cleaning the kitchen now.', 'I usually cleans on Sundays, but I am clean the kitchen now.'], answer: 'I usually clean on Sundays, but I am cleaning the kitchen now.',
        explanation: 'Usually задаёт регулярное действие: I clean. Для процесса сейчас нужны am + cleaning. Это не обещание и не законченное прошлое.' },
      { id: 'household-turn-down-order', type: 'order', prompt: 'Музыка слишком громкая. Соберите просьбу сделать её потише, заменив the music местоимением.',
        tokens: ['turn', 'down?', 'you', 'Could', 'it'], answer: 'Could you turn it down?',
        explanation: 'Местоимение it находится между turn и down. Просьба снижает громкость; для полного выключения нужно turn it off.' },
      { id: 'household-weight-idiom', type: 'choice', prompt: 'Сосед не участвует в уборке. Ему говорят: “You need to pull your weight.” Что это значит в данном контексте?',
        options: ['Нужно взвеситься перед уборкой.', 'Нужно выполнять свою долю общей работы.', 'Нужно переставить весы в другую комнату.'], answer: 'Нужно выполнять свою долю общей работы.',
        explanation: 'Идиома означает справедливое участие в общей работе. Здесь реплика может звучать как упрёк; для спокойной договорённости можно предложить Let us share the chores.' },
      { id: 'household-welcome-idiom', type: 'choice', prompt: 'Хозяин встречает гостя словами “Make yourself at home.” Как понять приглашение?',
        options: ['Постройте для себя отдельный дом.', 'Выполните домашнее задание хозяина.', 'Устраивайтесь удобно, чувствуйте себя как дома.'], answer: 'Устраивайтесь удобно, чувствуйте себя как дома.',
        explanation: 'Это дружелюбное приглашение расслабиться в гостях. Оно не означает строительство дома или передачу жилья в собственность.' },
    ] },
];
export const englishExpressions = expressionTopics.flatMap(topic => topic.items);
export const expressionReferences: BookReference[] = expressionTopics.map(topic => ({
  id: topic.id, title: topic.title, note: topic.body,
  headers: ['Выражение', 'Значение', 'Пример', 'Употребление'],
  rows: topic.items.map(item => [item.text, item.ru, item.example.join(' — '), item.note]),
}));
export function withExpressions(chapters: BookChapter[]): BookChapter[] {
  return chapters.map(chapter => {
    const topic = expressionTopics.find(item => item.chapter === chapter.id);
    if (!topic) return chapter;
    const sectionId = `${chapter.id}-${topic.id}`;
    const rolePlay = topic.rolePlay ? {
      id: `${sectionId}-roleplay`, title: topic.rolePlay.title,
      body: topic.rolePlay.task, examples: topic.rolePlay.dialogue,
    } : undefined;
    return { ...chapter,
      sections: [...chapter.sections, { id: sectionId, title: topic.title, body: topic.body,
        table: { headers: ['Выражение', 'Значение', 'Употребление'], rows: topic.items.map(item => [item.text, item.ru, item.note]) },
        examples: topic.items.map(item => item.example),
      }, ...(rolePlay ? [rolePlay] : [])],
      practice: [...(chapter.practice ?? []), { id: `${chapter.id}-expressions`, title: 'Фразы в контексте', kind: 'training',
        description: 'В пропусках вписывайте только нужное слово. В ситуативных заданиях выберите подходящую реплику или соберите предложение. После ответа прочитайте пояснение.',
        chapterIds: [chapter.id], questions: [...topic.items.map(item => ({
          id: `${item.id}-practice`, type: 'input' as const, prompt: item.prompt, answers: item.answers,
          explanation: item.note, sectionIds: [sectionId], hint: 'Напишите только слово, заменяющее пропуск ___.',
        })), ...(topic.situations ?? []).map(question => ({ ...question, sectionIds: rolePlay ? [sectionId, rolePlay.id] : [sectionId] }))],
      }],
    };
  });
}
