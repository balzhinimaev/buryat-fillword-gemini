import { weatherTopics } from './weatherExpressions';
import { digitalTopics } from './digitalExpressions';
import { environmentTopics } from './environmentExpressions';
import { cookingTopics } from './cookingExpressions';
import { sportsTopics } from './sportsExpressions';
import { postalTopics } from './postalExpressions';
import { cultureTopics } from './cultureExpressions';
import { musicTopics } from './musicExpressions';
import { repairTopics } from './repairExpressions';
import { gardenTopics } from './gardenExpressions';
import { clothingTopics } from './clothingExpressions';
import { transitTopics } from './transitExpressions';
import { readingTopics } from './readingExpressions';
import { museumTopics } from './museumExpressions';
import { spaceTopics } from './spaceExpressions';
import { photographyTopics } from './photographyExpressions';
import { hikingTopics } from './hikingExpressions';
import { coastTopics } from './coastExpressions';
import { bakingTopics } from './bakingExpressions';
import { communityTopics } from './communityExpressions';
import { researchTopics } from './researchExpressions';
import { sleepTopics } from './sleepExpressions';
import { cyclingTopics } from './cyclingExpressions';
import { theatreTopics } from './theatreExpressions';
import { geologyTopics } from './geologyExpressions';
import { sewingTopics } from './sewingExpressions';
import { mathsTopics } from './mathsExpressions';
import { tasteTopics } from './tasteExpressions';
import { soundTopics } from './soundExpressions';
import { gesturesTopics } from './gesturesExpressions';
import { textureTopics } from './textureExpressions';
import { lightTopics } from './lightExpressions';
import { motionTopics } from './motionExpressions';
import { sizeTopics } from './sizeExpressions';
import { matterTopics } from './matterExpressions';
import { birdsTopics } from './birdsExpressions';
import { insectsTopics } from './insectsExpressions';
import { treesTopics } from './treesExpressions';
import { mammalsTopics } from './mammalsExpressions';
import { marineTopics } from './marineExpressions';
import { reptilesTopics } from './reptilesExpressions';
import { farmTopics } from './farmExpressions';
import { orchardTopics } from './orchardExpressions';
import { riversTopics } from './riversExpressions';
import { mountainsTopics } from './mountainsExpressions';
import { desertsTopics } from './desertsExpressions';
import { polarTopics } from './polarExpressions';
import { energyTopics } from './energyExpressions';
import { fireTopics } from './fireExpressions';
import { grainsTopics } from './grainsExpressions';
import { nutsTopics } from './nutsExpressions';
import { dairyTopics } from './dairyExpressions';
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
export interface ExpressionTopic {
  id: string;
  chapter: string;
  /** Persisted key for legacy practice; new topics derive their key from the topic ID. */
  practiceId?: string;
  title: string;
  body: string;
  items: Expression[];
  situations?: BookQuestion[];
  rolePlay?: { title: string; task: string; dialogue: [string, string][] };
}
const entry = (id: string, text: string, ru: string, en: string, translation: string, note: string, prompt: string, ...answers: string[]): Expression =>
  ({ id: 'expression-' + id, text, ru, example: [en, translation], note, prompt, answers });

// Original Russian explanations and bilingual examples. Editorial sources: docs/*content*-2026*.md.
export const expressionTopics: ExpressionTopic[] = [
  { id: 'polite-phrases', chapter: 'en-07', practiceId: 'en-07-expressions', title: 'Вежливые фразы на каждый день',
    body: 'Готовая фраза помогает начать разговор, но её нужно выбирать по ситуации. Просьба, благодарность и ответ на благодарность выполняют разные задачи. Сначала прочитайте пример, затем закройте перевод и произнесите свою реплику. В заданиях вписывайте только пропущенное слово, сохраняя смысл подсказки.',
    items: [
      entry('excuse-me', 'excuse me', 'извините (чтобы обратиться)', 'Excuse me, is this seat free?', 'Извините, это место свободно?', 'Excuse me привлекает внимание или сопровождает небольшое вмешательство; это не ответ на благодарность.', '___ me, is this seat free? — Извините, это место свободно?', 'excuse'),
      entry('say-again', 'say that again', 'повторить сказанное', 'Can you say that again, please?', 'Можете повторить, пожалуйста?', 'Can you… please? — вежливая просьба. Please не меняет порядок слов в вопросе.', 'Can you say that ___, please? — Повторите, пожалуйста.', 'again'),
      entry('speak-slowly', 'speak more slowly', 'говорить медленнее', 'Please speak more slowly. I am learning English.', 'Пожалуйста, говорите медленнее. Я учу английский.', 'Slowly описывает действие speak; more slowly означает «медленнее», а не «громче».', 'Please speak more ___. — Пожалуйста, говорите медленнее.', 'slowly'),
      entry('welcome', "you're welcome", 'пожалуйста (ответ на благодарность)', "Thanks for the map! — You're welcome.", 'Спасибо за карту! — Пожалуйста.', 'Please сопровождает просьбу, а you’re welcome отвечает на thanks. Не путайте эти два значения русского «пожалуйста».', "Thanks for your help! — You're ___.", 'welcome'),
      entry('here-you-are', 'here you are', 'вот, держите', 'Here you are: two tickets for tonight.', 'Вот, держите: два билета на сегодня вечером.', 'Here you are естественно, когда вы передаёте вещь. В этой ситуации буквальное «вы здесь» не передаёт смысл.', 'Here you ___: your ticket. — Вот ваш билет.', 'are'),
      entry('go-ahead', 'go ahead', 'давайте; можно (разрешение)', 'Can I open the window? — Yes, go ahead.', 'Можно открыть окно? — Да, конечно.', 'Go ahead в ответ на просьбу означает разрешение действовать, а не указание идти вперёд.', 'Can I use this chair? — Sure, go ___.', 'ahead'),
    ] },
  { id: 'digital-phrasal-verbs', chapter: 'en-23', practiceId: 'en-23-expressions', title: 'Фразовые глаголы: цифровые дела',
    body: 'Учите глагол вместе с частицей и конкретным значением. У разделяемых конструкций местоимение ставится внутри: back it up. У look into части не разделяются: look into it. Log in и log out описывают вход и выход; существительные login и logout пишутся слитно. В упражнениях нужен пропуск, а не перевод всего предложения.',
    items: [
      entry('log-in', 'log in', 'войти в аккаунт', 'Log in to your account to read the message.', 'Войдите в аккаунт, чтобы прочитать сообщение.', 'Log in — глагол из двух слов; login — существительное. Аккаунт можно указать через to: log in to your account.', 'Please log ___ to your account. — Войдите в аккаунт.', 'in'),
      entry('log-out', 'log out', 'выйти из аккаунта', 'Log out before you leave the shared computer.', 'Выйдите из аккаунта, прежде чем отойти от общего компьютера.', 'Log out означает завершить сеанс аккаунта. Выключение экрана само по себе этого не означает.', 'Remember to log ___. — Не забудьте выйти из аккаунта.', 'out'),
      entry('back-up', 'back up', 'создать резервную копию', 'This file matters. Back it up today.', 'Этот файл важен. Сделайте его резервную копию сегодня.', 'В значении копирования back up разделяется: back the file up / back up the file, но back it up.', 'Back ___ up today. — Сделайте его резервную копию сегодня; вместо file используйте местоимение.', 'it'),
      entry('set-up', 'set up', 'настроить; подготовить к работе', 'We set up the printer before the lesson.', 'Мы настроили принтер до урока.', 'Set up разделяется: set the printer up / set up the printer, но set it up. Здесь речь о настройке устройства.', 'Please set it ___. — Пожалуйста, настройте это.', 'up'),
      entry('plug-in', 'plug in', 'подключить к розетке или разъёму', 'The charger is on the desk. Plug it in.', 'Зарядное устройство на столе. Подключите его.', 'В конструкции plug something in местоимение стоит перед in: plug it in, не plug in it.', 'Plug ___ in. — Подключите его; замените charger местоимением.', 'it'),
      entry('look-into', 'look into', 'разобраться; изучить проблему', 'Our team will look into the connection problem.', 'Наша команда разберётся с проблемой подключения.', 'Look into не разделяется: look into the problem / look into it. Здесь look — не просьба посмотреть внутрь предмета.', 'We will look ___ it. — Мы разберёмся с этим.', 'into'),
    ] },
  { id: 'study-collocations', chapter: 'en-24', practiceId: 'en-24-expressions', title: 'Устойчивые сочетания для учёбы и работы',
    body: 'Сочетаемость — это привычный выбор слов рядом друг с другом. Русское «делать» не всегда переводится make или do: сроки соблюдают с meet, а на детали обращают внимание с pay. Запоминайте сочетание целиком, затем меняйте время и подлежащее в собственном примере. В каждом задании русская подсказка уточняет требуемый смысл.',
    items: [
      entry('make-progress', 'make progress', 'делать успехи', 'You are making progress with your pronunciation.', 'Вы делаете успехи в произношении.', 'Progress в этом значении неисчисляемое: make progress, без a и без окончания -s.', 'You are making ___. — Вы делаете успехи. Впишите существительное.', 'progress'),
      entry('meet-deadline', 'meet a deadline', 'уложиться в срок', 'We need to meet the deadline on Friday.', 'Нам нужно уложиться в срок к пятнице.', 'Meet a deadline — выполнить работу вовремя. Miss a deadline, наоборот, означает пропустить срок.', 'We must ___ the deadline, not miss it. — Нужно уложиться в срок.', 'meet'),
      entry('pay-attention', 'pay attention', 'обращать внимание', 'Please pay attention to the final example.', 'Пожалуйста, обратите внимание на последний пример.', 'Для предмета внимания нужен to: pay attention to something. Attention здесь употребляется без артикля.', 'Pay attention ___ the example. — Обратите внимание на пример.', 'to'),
      entry('take-notes', 'take notes', 'делать записи', 'I take notes during each lesson.', 'Я делаю записи на каждом уроке.', 'Take notes означает записывать главное. Notes — записи, а не музыкальные ноты в данной ситуации.', 'I take ___ during the lesson. — Я делаю записи на уроке.', 'notes'),
      entry('keep-promise', 'keep a promise', 'сдержать обещание', 'He kept his promise and sent the notes.', 'Он сдержал обещание и прислал записи.', 'Keep a promise — выполнить обещанное; break a promise — нарушить обещание. После his артикль не нужен.', 'He kept his ___. — Он сдержал своё обещание.', 'promise'),
      entry('raise-question', 'raise a question', 'поднять вопрос для обсуждения', 'She raised a question about the schedule.', 'Она подняла вопрос о расписании.', 'Raise a question вводит тему для обсуждения. Глагол raise требует дополнения; rise значит «подниматься» самостоятельно.', 'She ___ a question about the schedule. — Она подняла вопрос о расписании; используйте Past Simple от raise.', 'raised'),
    ] },
  { id: 'conversation-idioms', chapter: 'en-26', practiceId: 'en-26-expressions', title: 'Разговорные идиомы: смысл важнее букв',
    body: 'Идиома выражает переносный смысл, который нельзя получить простым переводом всех слов. Эти выражения — дополнительная разговорная лексика, а не обязательный список уровня B2. В официальном письме часто понятнее нейтральное выражение. Сопоставьте идиому с ситуацией и объясните смысл своими словами, прежде чем использовать её в разговоре.',
    items: [
      entry('break-ice', 'break the ice', 'помочь начать непринуждённое общение', 'A short introduction helped us break the ice.', 'Короткое знакомство помогло нам преодолеть неловкость.', 'Разговорная идиома о снятии первоначальной неловкости между незнакомыми людьми; лёд здесь не буквальный.', 'A friendly question helped us break the ___. — Вопрос помог преодолеть неловкость знакомства.', 'ice'),
      entry('piece-cake', 'a piece of cake', 'очень лёгкое дело', 'After that practice, the puzzle was a piece of cake.', 'После той тренировки головоломка оказалась очень лёгкой.', 'Разговорная оценка лёгкой задачи. Не используйте её, чтобы обесценить трудность, с которой столкнулся другой человек.', 'The puzzle was a piece of ___. — Головоломка оказалась очень лёгкой.', 'cake'),
      entry('same-page', 'be on the same page', 'одинаково понимать ситуацию; быть согласными', 'Let us check that we are on the same page about the plan.', 'Давайте проверим, одинаково ли мы понимаем план.', 'Идиома про согласованное понимание, а не номер страницы. Уточните, в чём согласны: about the plan.', 'We are on the same ___. — Мы одинаково понимаем ситуацию.', 'page'),
      entry('under-weather', 'under the weather', 'неважно себя чувствовать', 'Sam stayed at home because he felt under the weather.', 'Сэм остался дома, потому что неважно себя чувствовал.', 'Неформальное выражение о недомогании. Это не описание погоды и не название конкретной болезни.', 'He feels under the ___. — Он неважно себя чувствует.', 'weather'),
      entry('blue-moon', 'once in a blue moon', 'крайне редко', 'We use that old printer once in a blue moon.', 'Мы пользуемся тем старым принтером крайне редко.', 'Разговорная идиома означает очень редкую повторяемость. Она не задаёт точный промежуток времени.', 'We use it once in a blue ___. — Мы пользуемся этим крайне редко.', 'moon'),
      entry('call-day', 'call it a day', 'закончить работу на сегодня', 'We have finished the main task. Let us call it a day.', 'Мы закончили основное задание. Давайте на сегодня завершим работу.', 'Выражение предлагает прекратить работу сейчас. В данном примере речь о конце рабочего дня, а не о дате; в другом контексте выражение может обозначать окончательное прекращение деятельности.', 'Let us call it a ___. — Давайте на сегодня завершим работу.', 'day'),
    ] },
  { id: 'shopping-phrases', chapter: 'en-10', practiceId: 'en-10-expressions', title: 'В магазине: примерка, наличие и возврат',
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
  { id: 'shopping-value', chapter: 'en-19', practiceId: 'en-19-expressions', title: 'Цена, качество и вежливое уточнение',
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
  { id: 'travel-departure', chapter: 'en-11', practiceId: 'en-11-expressions', title: 'В дорогу: расписание, посадка и заселение',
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
  { id: 'travel-backup', chapter: 'en-16', practiceId: 'en-16-expressions', title: 'Поездка: встреча, выезд и запасной план',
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
  { id: 'restaurant-order', chapter: 'en-09', practiceId: 'en-09-expressions', title: 'В кафе: заказ, количество и счёт',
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
  { id: 'restaurant-requests', chapter: 'en-14', practiceId: 'en-14-expressions', title: 'Просьбы, состав блюд и разговорные идиомы',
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
  { id: 'household-routine', chapter: 'en-04', practiceId: 'en-04-expressions', title: 'Бытовые дела: привычки и порядок',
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
  { id: 'household-sharing', chapter: 'en-06', practiceId: 'en-06-expressions', title: 'Дома вместе: помощь, просьбы и идиомы',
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
  { id: 'study-deadlines', chapter: 'en-15', practiceId: 'en-15-expressions', title: 'Учёба: задания, сроки и переносы',
    body: 'Практика B1: сдайте assignment (задание), уточните срок и составьте план повторения. Coursework — работы в течение курса, обычно неисчисляемое слово; отдельную работу можно назвать an assignment. Syllabus описывает программу курса, worksheet содержит задания, handout — раздаточный материал. В британском английском revise for an exam — повторять материал перед экзаменом; в американском обычно study for an exam или review your notes. Другое значение revise — перерабатывать текст. By Friday задаёт крайний срок, until Friday — продолжительность: Hand it in by Friday; I will be away until Friday. Put off требует -ing, если дальше стоит действие: put off writing, не put off to write. После предлога в set aside time for также подходит -ing: for revising.',
    items: [
      entry('hand-in', 'hand in', 'сдавать работу на проверку', 'Please hand your assignment in by Friday.', 'Пожалуйста, сдайте задание не позднее пятницы.', 'Hand in разделяется: hand in the assignment / hand the assignment in, но hand it in. Submit — более официальный вариант. By Friday — не позднее пятницы; при необходимости уточните время.', 'The assignment is ready. Hand ___ in. — Задание готово. Сдайте его; замените assignment местоимением.', 'it'),
      entry('put-off-task', 'put off', 'откладывать задачу или событие', 'I keep putting off writing my assignment.', 'Я всё откладываю написание задания.', 'В значении переноса put off = postpone: put the meeting off / put it off. Если называете действие, нужна форма -ing: put off writing. Другое значение put someone off — отбить у человека желание; здесь оно не используется.', 'I keep putting off ___ my assignment. — Я всё откладываю написание задания; используйте write в нужной форме.', 'writing'),
      entry('catch-up-on', 'catch up on', 'наверстать пропущенное или отложенное', 'I need to catch up on the coursework I missed last week.', 'Мне нужно наверстать учебные работы, пропущенные на прошлой неделе.', 'Catch up on + то, что нужно наверстать: catch up on coursework / catch up on it. Не разделяйте конструкцию. Catch up with a person может означать догнать человека или обменяться новостями.', 'I need to catch up ___ the coursework I missed. — Мне нужно наверстать пропущенные учебные работы; используйте catch up on.', 'on'),
      entry('keep-up-with', 'keep up with', 'успевать за; не отставать от', 'She studies every day to keep up with the course.', 'Она занимается каждый день, чтобы не отставать от программы курса.', 'Keep up with — сохранять нужный темп, catch up on — наверстывать уже накопившееся. После with назовите нагрузку, курс или человека; конструкция не разделяется: keep up with it.', 'She studies daily to keep up ___ the course. — Она занимается ежедневно, чтобы не отставать от курса.', 'with'),
      entry('ask-extension', 'ask for an extension', 'попросить продлить срок', 'Could I ask for an extension until Monday?', 'Можно попросить продлить срок до понедельника?', 'Ask for an extension — попросить, а не автоматически получить дополнительное время. Extension исчисляемое, поэтому an. После согласования срока можно уточнить: May I hand it in by noon on Monday?', 'Could I ask for ___ extension until Monday? — Можно попросить продлить срок до понедельника? Впишите артикль.', 'an'),
      entry('set-aside-time', 'set aside', 'выделить; отвести (время или средства)', 'I set aside an hour for revision every evening.', 'Я выделяю час на повторение материала каждый вечер.', 'Set aside time for + существительное или -ing: for revision / for revising. С местоимением: set it aside. Здесь речь о времени; в других контекстах set aside также значит отложить деньги или оставить вопрос в стороне.', 'I set ___ an hour for revision every evening. — Я выделяю час на повторение материала; используйте set aside.', 'aside'),
    ],
    rolePlay: {
      title: 'Диалог: попросить продлить срок задания',
      task: 'Разыграйте разговор студента и преподавателя. Назовите задание, объясните, что нужно наверстать, и попросите дополнительное время. Замените дату и время сдачи, затем подтвердите их через by. Это самостоятельная устная тренировка без автоматической оценки. Проверяемые задания находятся в «Фразах в контексте».',
      dialogue: [
        ['Mia: I missed the seminar and need to catch up on the coursework.', 'Мия: Я пропустила семинар, и мне нужно наверстать учебные работы.'],
        ['Tutor: The handout and worksheet are online. Can you hand the assignment in by Friday?', 'Преподаватель: Раздаточный материал и лист с заданиями доступны онлайн. Ты сможешь сдать задание не позднее пятницы?'],
        ['Mia: Could I ask for an extension until Monday?', 'Мия: Можно попросить продлить срок до понедельника?'],
        ['Tutor: Yes. Please hand it in by noon on Monday.', 'Преподаватель: Да. Пожалуйста, сдай его не позднее полудня понедельника.'],
        ['Mia: Thank you. I will set aside two hours tomorrow and stop putting it off.', 'Мия: Спасибо. Я выделю два часа завтра и перестану это откладывать.'],
        ['Tutor: Good. The syllabus lists what you need to revise for the exam.', 'Преподаватель: Хорошо. В программе курса перечислено, что нужно повторить к экзамену.'],
      ],
    },
    situations: [
      { id: 'study-by-until', type: 'choice', prompt: 'Преподаватель пишет: “Hand it in by noon on Monday.” Что означает срок?',
        options: ['Сдавать работу непрерывно до полудня понедельника.', 'Сдать работу не позднее полудня понедельника.', 'Сдать работу только после полудня понедельника.'], answer: 'Сдать работу не позднее полудня понедельника.',
        explanation: 'By задаёт крайнюю границу: можно раньше, но не позже. Until описывает, до какого момента продолжается состояние или действие.' },
      { id: 'study-put-off-pattern', type: 'choice', prompt: 'Вы решили больше не откладывать написание задания. Выберите грамматически правильный план.',
        options: ['I will stop putting off to write my assignment.', 'I will stop putting writing off to my assignment.', 'I will stop putting off writing my assignment.'], answer: 'I will stop putting off writing my assignment.',
        explanation: 'Stop putting off — перестать откладывать; put off writing — откладывать написание. После put off действие выражают формой -ing, не инфинитивом с to.' },
      { id: 'study-hand-in-order', type: 'order', prompt: 'Соберите просьбу «Пожалуйста, сдай его не позднее пятницы», заменив assignment местоимением.',
        tokens: ['Friday.', 'in', 'Please', 'by', 'it', 'hand'], answer: 'Please hand it in by Friday.',
        explanation: 'У разделяемого hand in местоимение it стоит между глаголом и частицей. By Friday обозначает крайний срок сдачи.' },
      { id: 'study-revise-meaning', type: 'choice', prompt: 'Британская студентка говорит: “I am revising for my exam.” Чем она занимается?',
        options: ['Повторяет изученный материал перед экзаменом.', 'Переносит экзамен на новую дату.', 'Пишет протокол рабочего совещания.'], answer: 'Повторяет изученный материал перед экзаменом.',
        explanation: 'Revise for an exam в британском английском — повторять материал. Не путайте с другим значением revise: перерабатывать текст или план.' },
    ] },
  { id: 'team-workload', chapter: 'en-17', practiceId: 'en-17-expressions', title: 'Команда: нагрузка, результат и первые шаги',
    body: 'Практика B1 к длительности и результату: We have been working on the assignment for two hours выделяет процесс, We have submitted it — готовый результат. Процесс не гарантирует завершения. For two hours — длительность, since nine — начальная точка. Agenda — повестка до встречи, minutes — протокол сказанного и решённого; это слово во множественном числе, а не продолжительность встречи. Attend a workshop употребляется без to, collaborate with someone — с with, delegate a task to someone — с to. Британское prioritise соответствует американскому prioritize. После get down to действие принимает -ing, потому что to здесь предлог. Идиомы learn the ropes, get the ball rolling и back to the drawing board — необязательное разговорное дополнение; для официального сообщения есть нейтральные start и rethink the plan.',
    items: [
      entry('work-on', 'work on', 'работать над чем-либо', 'We have been working on the assignment for two hours.', 'Мы работаем над заданием уже два часа.', 'Work on + задача: work on the assignment / work on it. Present Perfect Continuous подчёркивает процесс до настоящего момента; из этой фразы не следует, что задание закончено.', 'We have been working ___ the assignment for two hours. — Мы работаем над заданием уже два часа.', 'on'),
      entry('take-on-work', 'take on', 'брать на себя (работу или ответственность)', 'I cannot take on another task this week.', 'Я не могу взять на себя ещё одну задачу на этой неделе.', 'Take on a task — согласиться за неё отвечать. С местоимением: take it on. Не путайте с take off или take over; здесь не говорится ни о снятии чего-либо, ни о замене другого исполнителя.', 'I cannot take ___ another task this week. — Я не могу взять на себя ещё одну задачу; используйте take on.', 'on'),
      entry('get-down-to', 'get down to', 'приступать всерьёз к делу', 'Let us get down to planning the workshop.', 'Давайте приступим к планированию практического занятия.', 'После get down to идёт существительное или -ing: get down to work / get down to planning. To — предлог, поэтому не get down to plan. Конструкция не разделяется.', 'Let us get down to ___ the workshop. — Давайте приступим к планированию практического занятия; используйте plan в нужной форме.', 'planning'),
      entry('learn-ropes', 'learn the ropes', 'осваиваться; осваивать основы работы', 'Our mentor is helping the trainee learn the ropes.', 'Наш наставник помогает новому сотруднику освоить основы работы.', 'Разговорная идиома о том, как освоить работу или деятельность, а не об изучении верёвок. Нейтрально: learn how things work. Learn the ropes не означает уже стать экспертом.', 'Our mentor helps new staff learn the ___. — Наставник помогает новым сотрудникам освоиться; используйте learn the ropes.', 'ropes'),
      entry('get-ball-rolling', 'get the ball rolling', 'дать делу ход; начать процесс', 'Let us get the ball rolling by agreeing on an agenda.', 'Давайте начнём с согласования повестки.', 'Разговорная идиома означает запустить работу. В официальном письме можно использовать start the process. By agreeing описывает способ начать и не задаёт календарный срок.', 'Let us get the ___ rolling. — Давайте дадим делу ход; используйте get the ball rolling.', 'ball'),
      entry('back-drawing-board', 'back to the drawing board', 'снова продумывать план после неудачи', 'Our first plan did not work, so it is back to the drawing board.', 'Наш первый план не сработал, поэтому нужно снова его продумать.', 'Идиома означает вернуться к поиску решения, когда предыдущий план не удался. Здесь не обязательно речь о рисовании. Нейтрально: We need to rethink the plan. Это не сообщение об успешном завершении.', 'The plan failed. It is back to the drawing ___. — План не сработал, нужно снова искать решение; используйте back to the drawing board.', 'board'),
    ],
    rolePlay: {
      title: 'Диалог: распределить работу и уточнить результат',
      task: 'Разыграйте разговор команды перед практическим занятием. Назовите длительность работы, уточните готовый результат и договоритесь о следующем шаге. Замените задачу и время, затем переформулируйте одну идиому нейтрально. Это самостоятельная устная тренировка без автоматической оценки; задания с проверкой — в «Фразах в контексте».',
      dialogue: [
        ['Mia: We have been working on the workshop agenda since nine.', 'Мия: Мы работаем над повесткой практического занятия с девяти.'],
        ['Alex: Have you submitted it to our mentor yet?', 'Алекс: Вы уже отправили её нашему наставнику на проверку?'],
        ['Mia: Not yet. Our workload is heavy. Could you take on one task?', 'Мия: Пока нет. У нас большая нагрузка. Можешь взять на себя одну задачу?'],
        ['Alex: Yes. I can check the minutes from our last meeting and help the intern learn the ropes.', 'Алекс: Да. Я могу проверить протокол прошлой встречи и помочь стажёру освоиться.'],
        ['Mia: Thanks. Let us get the ball rolling by choosing our first milestone.', 'Мия: Спасибо. Давай начнём с выбора первого важного этапа.'],
        ['Alex: Agreed. Then we can get down to planning the workshop activities.', 'Алекс: Согласен. Затем сможем приступить к планированию заданий для занятия.'],
      ],
    },
    situations: [
      { id: 'team-process-result', type: 'choice', prompt: 'Команда говорит: “We have been working on the assignment for two hours.” Какой вывод подтверждается самой фразой?',
        options: ['Задание обязательно уже сдано.', 'Работа над заданием длится два часа; о завершении не сказано.', 'Команда начнёт работу только через два часа.'], answer: 'Работа над заданием длится два часа; о завершении не сказано.',
        explanation: 'Present Perfect Continuous с for two hours выделяет процесс и длительность до настоящего момента. Для готового результата можно сказать We have submitted it.' },
      { id: 'team-get-down-order', type: 'order', prompt: 'Соберите: «Давайте приступим к планированию практического занятия». После get down to используйте форму -ing.',
        tokens: ['planning', 'us', 'workshop.', 'down', 'Let', 'the', 'get', 'to'], answer: 'Let us get down to planning the workshop.',
        explanation: 'Get down to + planning: to здесь предлог, а не часть инфинитива. Workshop в данном контексте — практическое занятие.' },
      { id: 'team-agenda-minutes', type: 'choice', prompt: 'Встреча уже закончилась. Коллеге нужна запись того, что обсуждали и решили, а не список будущих тем. Что отправить?',
        options: ['The syllabus.', 'The agenda.', 'The minutes.'], answer: 'The minutes.',
        explanation: 'Minutes — протокол прошедшей встречи; agenda — повестка для обсуждения. Syllabus описывает программу учебного курса.' },
      { id: 'team-drawing-board-meaning', type: 'choice', prompt: 'Первый план не сработал. Коллега говорит: “It is back to the drawing board.” Что он предлагает?',
        options: ['Вернуться к разработке решения.', 'Считать работу успешно завершённой.', 'Обязательно купить доску для рисования.'], answer: 'Вернуться к разработке решения.',
        explanation: 'В данном контексте идиома означает заново продумать план после неудачной попытки. Буквальная доска для рисования не требуется.' },
    ] },
  { id: 'leisure-invitations', chapter: 'en-13', practiceId: 'en-13-expressions', title: 'Досуг: опыт, приглашения и компания',
    body: 'Дополнительная разговорная практика A2–B1: спросите об опыте, выберите занятие и пригласите друга. Have you ever been to a festival? спрашивает об опыте до настоящего момента; I went to one last summer называет законченное время и использует Past Simple. Leisure — свободное от обязанностей время, обычно без a; an outing — отдельная совместная прогулка или короткая поездка ради отдыха. A hike — пеший поход, a stroll — неторопливая прогулка. Exhibition — выставка, performance — представление, rehearsal — репетиция. Venue называет место проведения. An interval в британском театре — антракт; в американском обычно an intermission. После feel like и be up for действие выражается формой -ing. В look forward to слово to — предлог: to seeing, не to see. Неформальные hang out и be up for уместны среди знакомых; нейтральное приглашение — Would you like to join us?',
    items: [
      entry('meet-up', 'meet up', 'встретиться; собраться вместе', 'Let us meet up outside the venue at six.', 'Давай встретимся у входа на площадку в шесть.', 'Meet up — встретиться, часто по договорённости; meet up with someone уточняет, с кем. Местоимение стоит после with: meet up with them. Для времени используйте at six, для дня — on Saturday.', 'Let us meet ___ outside the venue at six. — Давай встретимся у входа на площадку в шесть; используйте meet up.', 'up'),
      entry('hang-out', 'hang out', 'проводить время; общаться без особого плана', 'We often hang out in the park after class.', 'Мы часто проводим время в парке после занятий.', 'Неформальное выражение. Hang out with friends — проводить время с друзьями, без обязательного занятия или цели. Нейтрально: spend time with friends. Прошедшее время: hung out, не hanged out.', 'We often hang ___ in the park. — Мы часто проводим время в парке; используйте hang out.', 'out'),
      entry('feel-like', 'feel like', 'хотеть; быть в настроении что-то сделать', 'Do you feel like going for a stroll?', 'Хочешь немного прогуляться?', 'Feel like + существительное или -ing: feel like a walk / feel like going for a walk. Не feel like to go. В этой ситуации речь о желании, а не о физическом сходстве.', 'Do you feel like ___ for a stroll? — Хочешь немного прогуляться? Используйте go в нужной форме.', 'going'),
      entry('be-up-for', 'be up for', 'быть не против; быть готовым поучаствовать', 'Are you up for a hike on Sunday?', 'Ты не против пойти в поход в воскресенье?', 'Разговорное be up for + занятие: up for a hike / up for going hiking. Это готовность или желание участвовать, не обещание, что все детали согласованы. Нейтрально: Would you like to go for a hike?', 'Are you ___ for a hike? — Ты не против пойти в поход? Используйте be up for.', 'up'),
      entry('join-in', 'join in', 'присоединяться к общему занятию', 'We are playing a game. Come and join in.', 'Мы играем. Присоединяйся.', 'Join in относится к занятию: join in a game / join in. Перед человеком или группой обычно нужен join без in: join us, join the club. Не join in us и не join to us.', 'We are playing a game. Come and join ___. — Мы играем. Присоединяйся к игре; используйте join in.', 'in'),
      entry('look-forward-to', 'look forward to', 'с нетерпением ждать приятного события', 'I am looking forward to seeing you at the reunion.', 'С нетерпением жду, когда увижу тебя на встрече старых друзей.', 'После to ставьте существительное или -ing: look forward to the reunion / to seeing you. To здесь предлог. A reunion — встреча после разлуки, не любая обычная встреча по работе.', 'I am looking forward to ___ you. — С нетерпением жду встречи с тобой. Используйте see в нужной форме.', 'seeing'),
    ],
    rolePlay: {
      title: 'Диалог: выбрать занятие и пригласить друга',
      task: 'Разыграйте разговор друзей. Сначала спросите об опыте, затем назовите конкретное событие в прошлом. Предложите занятие, договоритесь о месте и времени и пригласите третьего человека. Замените выставку другим событием из словаря. Это самостоятельная устная тренировка без автоматической оценки. Проверяемые задания находятся в «Фразах в контексте».',
      dialogue: [
        ['Mia: Have you ever been to a photography exhibition?', 'Мия: Ты когда-нибудь был на фотовыставке?'],
        ['Alex: Yes, I went to one last summer. Do you feel like going to the new one on Saturday?', 'Алекс: Да, я ходил на одну прошлым летом. Хочешь сходить на новую в субботу?'],
        ['Mia: Yes, I am up for it. Let us meet up outside the gallery at two.', 'Мия: Да, я не против. Давай встретимся у входа в галерею в два.'],
        ['Alex: Great. Can my friend Sam join us?', 'Алекс: Отлично. Мой друг Сэм может к нам присоединиться?'],
        ['Mia: Of course. We can hang out in the park afterwards.', 'Мия: Конечно. Потом можно провести время в парке.'],
        ['Alex: Good idea. I am looking forward to seeing you both.', 'Алекс: Хорошая идея. С нетерпением жду встречи с вами обоими.'],
      ],
    },
    situations: [
      { id: 'leisure-experience-time', type: 'choice', prompt: 'Вас спросили: “Have you ever been to a festival?” Ответьте о конкретном фестивале прошлым летом.',
        options: ['Yes, I have been to one last summer.', 'Yes, I went to one last summer.', 'Yes, I have went to one last summer.'], answer: 'Yes, I went to one last summer.',
        explanation: 'Last summer обозначает законченное время, поэтому нужен Past Simple: went. Вопрос об опыте использует Present Perfect, но ответ может перейти к конкретному прошлому событию.' },
      { id: 'leisure-feel-like-order', type: 'order', prompt: 'Соберите приглашение «Хочешь немного прогуляться?» через feel like.',
        tokens: ['stroll?', 'like', 'you', 'going', 'Do', 'a', 'for', 'feel'], answer: 'Do you feel like going for a stroll?',
        explanation: 'После feel like используйте -ing: going. Go for a stroll означает пойти на неторопливую прогулку.' },
      { id: 'leisure-join-people', type: 'choice', prompt: 'Вы хотите присоединиться к друзьям. Замените «к вам» словом you и выберите обычную грамматически правильную просьбу.',
        options: ['Can I join in you?', 'Can I join to you?', 'Can I join you?'], answer: 'Can I join you?',
        explanation: 'Join someone — присоединиться к человеку, без in или to. Join in относится к совместному занятию: join in a game.' },
      { id: 'leisure-forward-pattern', type: 'order', prompt: 'Соберите: «Я с нетерпением жду встречи с тобой». После look forward to используйте -ing.',
        tokens: ['you.', 'to', 'looking', 'I', 'seeing', 'forward', 'am'], answer: 'I am looking forward to seeing you.',
        explanation: 'To в look forward to — предлог, поэтому seeing, не see. Am looking forward описывает приятное ожидание будущей встречи.' },
    ] },
  { id: 'leisure-plans', chapter: 'en-27', practiceId: 'en-27-expressions', title: 'Встречи: отмена, перенос и запасной план',
    body: 'Дополнение к разговору об условиях: We will go for a hike unless it rains означает, что дождь — исключение из основного плана. Unless здесь = if it does not; после unless о будущем обычно Present Simple, не will. Take a jacket in case it gets cold объясняет, зачем подготовиться заранее, а не обещает похолодание. Cancel / call off — отменить событие; postpone — перенести на более позднее время. Само call off не сообщает новой даты. Decline an invitation — отклонить приглашение: другой смысл decline описывает снижение показателя. Accept an invitation — принять приглашение. Host — принимающая сторона, acquaintance — знакомый, не обязательно близкий друг. Take a rain check, play it by ear и the more the merrier — необязательные разговорные идиомы. После них полезно уточнить реальную договорённость: кто, где и когда встречается. Это практика значений и регистра, а не официальный список слов уровня B2.',
    items: [
      entry('call-off-event', 'call off', 'отменять запланированное событие', 'The venue is closed, so we have called the gathering off.', 'Место проведения закрыто, поэтому мы отменили встречу.', 'Call off разделяется: call off the gathering / call the gathering off, но call it off. Это отмена; postpone until Sunday прямо говорит о переносе на воскресенье. Call off само по себе не задаёт новой даты.', 'The gathering is cancelled. We called ___ off. — Встреча отменена. Замените gathering местоимением.', 'it'),
      entry('come-along', 'come along', 'пойти вместе; присоединиться к поездке или событию', 'Would you like to come along to the exhibition?', 'Хочешь пойти с нами на выставку?', 'Come along в приглашении — пойти вместе. Это не требование принести вещь: для этого используют bring. Come along to the exhibition уточняет событие, come along with us — компанию.', 'Would you like to come ___ to the exhibition? — Хочешь пойти с нами на выставку? Используйте come along.', 'along'),
      entry('show-up', 'show up', 'прийти; появиться в условленном месте', 'Everyone showed up for the rehearsal on time.', 'Все пришли на репетицию вовремя.', 'Неформальное show up — появиться или прийти, часто туда, где человека ждали. Нейтрально: arrive. Show up не обязательно значит опоздать или прийти неожиданно; время уточняется отдельно.', 'He did not show ___ for the rehearsal. — Он не пришёл на репетицию; используйте show up.', 'up'),
      entry('rain-check', 'take a rain check', 'отказаться сейчас, предложив вернуться к приглашению позже', 'Thanks for inviting me. Can I take a rain check? I am busy tonight.', 'Спасибо за приглашение. Можно в другой раз? Сегодня вечером я занят.', 'Разговорная идиома, особенно характерная для американского английского. Это желание воспользоваться приглашением позже, а не сообщение о дожде и не уже согласованная новая дата. Нейтрально: Could we do it another time?', 'Can I take a rain ___? — Можно в другой раз? Впишите последнее слово идиомы.', 'check'),
      entry('play-by-ear', 'play it by ear', 'действовать по обстоятельствам', 'We have not chosen a café yet. Let us play it by ear after the exhibition.', 'Мы ещё не выбрали кафе. Давай решим по обстоятельствам после выставки.', 'Разговорная идиома: принять решение по ходу событий, не планируя все детали заранее. Нейтрально: decide later depending on the situation. Здесь речь о планах, не об игре музыки на слух.', 'Let us play it by ___. — Давай решим по обстоятельствам; используйте идиому.', 'ear'),
      entry('more-merrier', 'the more the merrier', 'чем больше людей, тем веселее', 'Can I bring my cousin to the picnic? — Of course, the more the merrier!', 'Можно взять двоюродного брата на пикник? — Конечно, чем больше людей, тем веселее!', 'Дружелюбная разговорная формула, когда организатор рад дополнительным гостям. Это не универсальное разрешение приводить людей без приглашения. Нейтрально: You are welcome to bring another guest.', 'The more the ___! — Чем больше людей, тем веселее! Дополните устойчивую фразу.', 'merrier'),
    ],
    rolePlay: {
      title: 'Диалог: перенести пикник и согласовать запасной план',
      task: 'Разыграйте разговор организатора и гостя. Отличите личный отказ от отмены всего события; назовите новую дату и условие, при котором план изменится. Затем решите, какие детали можно оставить на потом. Это самостоятельная устная тренировка без автоматической оценки. Для самопроверки перескажите по-русски, что уже согласовано, а что ещё нет.',
      dialogue: [
        ['Mia: Would you like to come along to our picnic on Saturday?', 'Мия: Хочешь пойти с нами на пикник в субботу?'],
        ['Alex: Can I take a rain check? I have a rehearsal on Saturday.', 'Алекс: Можно в другой раз? В субботу у меня репетиция.'],
        ['Mia: We can postpone it until Sunday. We will go unless it rains.', 'Мия: Можно перенести его на воскресенье. Пойдём, если не будет дождя.'],
        ['Alex: Sunday works for me. Can my cousin come too?', 'Алекс: Воскресенье мне подходит. Мой двоюродный брат тоже может прийти?'],
        ['Mia: Of course, the more the merrier! If it rains, we will call the picnic off and meet at a café at noon instead.', 'Мия: Конечно, чем больше людей, тем веселее! Если пойдёт дождь, отменим пикник и вместо этого встретимся в кафе в полдень.'],
        ['Alex: Agreed. We can choose the café on Sunday morning and play it by ear after lunch.', 'Алекс: Договорились. Кафе выберем в воскресенье утром, а после обеда будем действовать по обстоятельствам.'],
      ],
    },
    situations: [
      { id: 'leisure-postpone-cancel', type: 'choice', prompt: '“We postponed the picnic until Sunday.” Что известно из этой фразы?',
        options: ['Пикник перенесли на воскресенье.', 'Отменили все будущие встречи.', 'Пикник уже состоялся в воскресенье.'], answer: 'Пикник перенесли на воскресенье.',
        explanation: 'Postpone означает отложить на более позднее время, а until Sunday называет новый срок. Call off означало бы отмену и само по себе не сообщало бы новой даты.' },
      { id: 'leisure-call-off-order', type: 'order', prompt: 'Соберите «Давай это отменим» с call off. Замените название события местоимением it.',
        tokens: ['off.', 'call', 'Let', 'it', 'us'], answer: 'Let us call it off.',
        explanation: 'У разделяемого call off местоимение it обязательно находится между глаголом и частицей: call it off.' },
      { id: 'leisure-unless-condition', type: 'choice', prompt: '“We will go for a hike unless it rains.” Какую роль играет дождь в этом плане?',
        options: ['Это обязательное условие для начала похода.', 'Это факт о вчерашнем походе.', 'Это условие, при котором поход не состоится.'], answer: 'Это условие, при котором поход не состоится.',
        explanation: 'Unless it rains здесь = if it does not rain: пойдём, если не будет дождя. После unless о будущем используется rains, не will rain.' },
      { id: 'leisure-rain-check-meaning', type: 'choice', prompt: 'Друг отвечает на приглашение: “Can I take a rain check? I am busy tonight.” Что он предлагает?',
        options: ['Встретиться сегодня, но только в дождь.', 'Вернуться к приглашению позже; новая дата пока не согласована.', 'Отменить мероприятие для всех гостей.'], answer: 'Вернуться к приглашению позже; новая дата пока не согласована.',
        explanation: 'Take a rain check — отложить принятие приглашения до другого раза. Это не прогноз погоды, не отмена всего события и не подтверждение конкретной новой даты.' },
    ] },
  { id: 'health-symptom-story', chapter: 'en-12', practiceId: 'en-12-expressions', title: 'Самочувствие: симптомы, начало и восстановление',
    body: 'Дополнительная практика A2–B1: опишите ощущение и расскажите, когда оно появилось. While I was walking home, I started to feel dizzy: was walking задаёт фон, started — событие на этом фоне. Для уже закончившегося недомогания можно сказать I had a cold last week. A cold — простуда, а cold без артикля в I feel cold — ощущение холода. Ache — ноющая боль; a rash — сыпь; nausea — тошнота, обычно без a. Sore описывает болезненность участка тела: a sore throat; painful шире обозначает то, что причиняет боль. Dizzy, itchy, swollen и tired называют разные ощущения или признаки, а не взаимозаменяемые диагнозы. В британской речи feel sick часто означает тошноту; в американской может обозначать недомогание вообще, поэтому уточняйте, что именно чувствуете. On the mend — необязательная разговорная идиома о выздоровлении, не обещание полного восстановления. Уже знакомое under the weather разбирается в справочнике разговорных идиом; здесь оно не добавляется повторно.',
    items: [
      entry('have-sore-throat', 'have a sore throat', 'испытывать боль в горле', 'I had a sore throat yesterday.', 'Вчера у меня болело горло.', 'Говорим have a sore throat, с артиклем a. Sore здесь прилагательное: throat называет часть тела. Другой вариант — My throat hurts; не путайте его с I am hurt throat.', 'I have a ___ throat. — У меня болит горло; используйте have a sore throat.', 'sore'),
      entry('feel-sick', 'feel sick', 'чувствовать тошноту; чувствовать себя больным (по контексту)', 'I felt sick on the bus, but I did not vomit.', 'В автобусе меня тошнило, но рвоты не было.', 'В британском употреблении feel sick часто означает ощущение, что может вырвать. В американском sick также широко означает больной. Feel sick не доказывает, что рвота уже была; be sick в британском контексте может означать рвоту. Уточнение симптома снимает неоднозначность.', 'I felt ___ on the bus. — Меня тошнило в автобусе; используйте feel sick.', 'sick'),
      entry('catch-cold', 'catch a cold', 'простудиться; заболеть простудой', 'I caught a cold last week and missed the rehearsal.', 'На прошлой неделе я простудился и пропустил репетицию.', 'Catch–caught–caught. Нужен артикль: catch a cold. Эта фраза называет заболевание, а не просто ощущение холода; I feel cold означает мне холодно. Само выражение не объясняет причину болезни.', 'I ___ a cold last week. — На прошлой неделе я простудился. Поставьте catch в Past Simple.', 'caught'),
      entry('come-down-with', 'come down with', 'начинать заболевать чем-либо', 'I think I am coming down with a cold.', 'Кажется, я начинаю заболевать простудой.', 'После come down with назовите болезнь: a cold / the flu. Выражение обычно описывает начало недомогания. Оно не разделяется: coming down with it, не coming it down with. I think передаёт предположение говорящего.', 'I think I am coming down ___ a cold. — Кажется, я начинаю заболевать простудой.', 'with'),
      entry('get-over-illness', 'get over', 'оправиться после болезни; выздороветь', 'It took me a week to get over the flu.', 'Мне понадобилась неделя, чтобы оправиться после гриппа.', 'В этом контексте get over относится к выздоровлению: get over the flu / get over it. Дополнение ставится после over. Выражение также бывает о переживаниях; здесь речь о болезни, не о пересечении препятствия.', 'It took me a week to get ___ the flu. — Мне понадобилась неделя, чтобы оправиться после гриппа.', 'over'),
      entry('on-mend', 'on the mend', 'идти на поправку', 'I am still tired, but I am on the mend.', 'Я ещё устаю, но уже иду на поправку.', 'Разговорная идиома с be: be on the mend. Описывает улучшение, но не обязательно полное выздоровление. Нейтрально: I am getting better. Не меняйте предлог on на in.', 'I am on the ___. — Я иду на поправку; закончите идиому.', 'mend'),
    ],
    rolePlay: {
      title: 'Диалог: рассказать, когда началось недомогание',
      task: 'Разыграйте разговор двух знакомых. Замените поездку и время начала симптома. Отдельно назовите фоновое действие, новое ощущение и самочувствие сейчас. Перескажите, означает ли on the mend полное выздоровление. Это самостоятельная устная тренировка без автоматической оценки. Проверяемые задания находятся в «Фразах в контексте».',
      dialogue: [
        ['Mia: How are you feeling today?', 'Мия: Как ты себя сегодня чувствуешь?'],
        ['Alex: I am on the mend, but I still have a sore throat.', 'Алекс: Иду на поправку, но горло ещё болит.'],
        ['Mia: When did you first feel unwell?', 'Мия: Когда ты впервые почувствовал недомогание?'],
        ['Alex: While I was travelling home on Monday, I started to feel sick.', 'Алекс: Когда я ехал домой в понедельник, меня начало тошнить.'],
        ['Mia: Do you mean you felt nauseous, or generally unwell?', 'Мия: Ты имеешь в виду тошноту или общее недомогание?'],
        ['Alex: I felt nauseous. That has stopped, but my throat still hurts.', 'Алекс: Меня тошнило. Это прошло, но горло ещё болит.'],
      ],
    },
    situations: [
      { id: 'health-cold-meaning', type: 'choice', prompt: 'Человек говорит “I feel cold”, а не “I have a cold”. Что он прямо сообщает?',
        options: ['У него подтверждена простуда.', 'Ему холодно.', 'Он полностью выздоровел.'], answer: 'Ему холодно.',
        explanation: 'Feel cold сообщает об ощущении холода. A cold — существительное со значением простуда; артикль и конструкция меняют смысл.' },
      { id: 'health-background-event', type: 'choice', prompt: 'Выберите рассказ, где дорога домой — фоновый процесс, а начало головокружения — событие на этом фоне.',
        options: ['While I was walking home, I started to feel dizzy.', 'While I was walk home, I started to feel dizzy.', 'While I walking home, I start feel dizzy.'], answer: 'While I was walking home, I started to feel dizzy.',
        explanation: 'Was walking задаёт Past Continuous для фона. Started — Past Simple для начала нового ощущения; после started здесь используется to feel.' },
      { id: 'health-get-over-order', type: 'order', prompt: 'Соберите «Мне понадобилась неделя, чтобы оправиться после этого» с get over it.',
        tokens: ['it.', 'a', 'over', 'me', 'It', 'get', 'week', 'took', 'to'], answer: 'It took me a week to get over it.',
        explanation: 'После It took me a week используется to + глагол. У get over дополнение стоит после over: get over it, не get it over в значении выздороветь.' },
      { id: 'health-mend-meaning', type: 'choice', prompt: '“I am still tired, but I am on the mend.” Что известно о самочувствии говорящего?',
        options: ['Он уже совсем не устаёт.', 'Он ремонтирует медицинский прибор.', 'Ему становится лучше, хотя усталость ещё есть.'], answer: 'Ему становится лучше, хотя усталость ещё есть.',
        explanation: 'On the mend описывает процесс выздоровления. Still tired прямо показывает, что усталость ещё сохраняется; полного восстановления фраза не обещает.' },
    ] },
  { id: 'health-appointment-talk', chapter: 'en-18', practiceId: 'en-18-expressions', title: 'На приёме: запись, осмотр и направление',
    body: 'Дополнение B1 к пассиву: My temperature was taken by a nurse — температуру измерила медсестра; by называет исполнителя, with a thermometer — инструмент. В форме was referred to a specialist время задаёт was, а referred — причастие с удвоенной r. Само направление не означает, что приём уже назначен: отдельно уточняйте appointment. Patient — пациент, а не название болезни; prescription — рецепт на лекарство, не кулинарный recipe. Pharmacy — аптека; leaflet — информационный листок, в упаковке лекарства часто листок-вкладыш; capsule — лекарственная форма. A check-up — осмотр общего состояния здоровья, не обязательно лечение конкретной жалобы; в американском написании встречается checkup, которое используется в филлворде. Have a check-up не равно check up on someone — проверить, как кто-то справляется или что делает. Be off sick обычно описывает отсутствие на работе из-за болезни; back on your feet в контексте болезни означает восстановление, а не только буквальное положение стоя. Нейтральная замена идиомы — well again.',
    items: [
      entry('make-appointment', 'make an appointment', 'записаться на приём; договориться о встрече', 'I would like to make an appointment with a doctor.', 'Я хотел бы записаться на приём к врачу.', 'Make an appointment with someone — договориться о приёме у кого-либо. Book an appointment — обычная альтернатива. Это не attend an appointment (прийти на уже назначенный приём). Вопрос Do I need a referral? отдельно уточняет необходимость направления.', 'I would like to make an ___ with a doctor. — Я хотел бы записаться на приём к врачу.', 'appointment'),
      entry('have-checkup', 'have a check-up', 'пройти медицинский осмотр', 'I had a check-up at the clinic last month.', 'В прошлом месяце я прошёл медосмотр в клинике.', 'Check-up — существительное с артиклем a; американское написание checkup тоже встречается. Это общий медицинский осмотр. Have a check-up и have something checked — разные конструкции, хотя обе могут описывать осмотр.', 'I had a ___ at the clinic. — Я прошёл медосмотр в клинике. Впишите check-up; допустимо американское checkup.', 'check-up', 'checkup'),
      entry('take-temperature', "take someone’s temperature", 'измерить кому-либо температуру', 'The nurse took my temperature with a thermometer.', 'Медсестра измерила мне температуру градусником.', 'Take–took–taken. Актив: The nurse took my temperature. Пассив: My temperature was taken by a nurse. With a thermometer называет инструмент, by a nurse — исполнителя. После take нужен притяжательный определитель: my / your / her temperature.', 'My temperature was ___ by a nurse. — Медсестра измерила мне температуру. Используйте причастие от take.', 'taken'),
      entry('be-referred-to', 'be referred to', 'получить направление к кому-либо', 'I was referred to a specialist last week.', 'На прошлой неделе меня направили к специалисту.', 'В медицинском контексте refer someone to a specialist — направить пациента к специалисту. Пассив: be referred to. В referred пишутся две r. Направление само по себе не подтверждает, что запись уже состоялась.', 'I was referred ___ a specialist. — Меня направили к специалисту.', 'to'),
      entry('off-sick', 'be off sick', 'отсутствовать на работе из-за болезни', 'I was off sick for two days last week.', 'На прошлой неделе я два дня не работал из-за болезни.', 'Выражение особенно обычно в британском английском. For two days обозначает длительность. Be off sick сообщает о причине отсутствия, но само по себе не подтверждает наличие больничного документа или оплату этих дней.', 'I was ___ sick for two days. — Я два дня отсутствовал на работе из-за болезни; используйте be off sick.', 'off'),
      entry('back-on-feet', 'back on your feet', 'снова на ногах; восстановившийся после болезни', 'After a week at home, I am back on my feet.', 'После недели дома я снова на ногах.', 'Разговорная идиома с be или get; притяжательное слово зависит от человека: I am back on my feet, she is back on her feet. Здесь речь о восстановлении после болезни. Без такого контекста выражение бывает и о восстановлении после финансовых трудностей; буквальное on your feet означает стоя.', 'I am back on my ___. — Я снова на ногах после болезни; закончите идиому.', 'feet'),
    ],
    rolePlay: {
      title: 'Диалог: уточнить направление и записаться',
      task: 'Разыграйте разговор пациента и сотрудника регистратуры. Назовите направление, попросите записать на приём и уточните время. Затем замените исполнителя в примере с пассивом и назовите инструмент измерения через with. Это самостоятельная устная тренировка без автоматической оценки; диалог тренирует общение и не содержит назначения лечения.',
      dialogue: [
        ['Patient: Hello. I was referred to a specialist last week.', 'Пациент: Здравствуйте. На прошлой неделе меня направили к специалисту.'],
        ['Receptionist: Have you already made an appointment?', 'Сотрудник регистратуры: Вы уже записались на приём?'],
        ['Patient: Not yet. I would like to make one, please.', 'Пациент: Пока нет. Я хотел бы записаться.'],
        ['Receptionist: There is an appointment available on Thursday at ten. Does that work for you?', 'Сотрудник регистратуры: Есть свободное время в четверг в десять. Вам подходит?'],
        ['Patient: Yes, thank you. Could you confirm the time in writing?', 'Пациент: Да, спасибо. Не могли бы вы подтвердить время письменно?'],
        ['Receptionist: Of course. Your appointment is booked for Thursday at ten.', 'Сотрудник регистратуры: Конечно. Вы записаны на четверг в десять.'],
      ],
    },
    situations: [
      { id: 'health-passive-order', type: 'order', prompt: 'Соберите пассивную фразу «Мою температуру измерила медсестра».',
        tokens: ['nurse.', 'was', 'temperature', 'a', 'My', 'taken', 'by'], answer: 'My temperature was taken by a nurse.',
        explanation: 'Past Simple Passive: was + taken, причастие от take. By a nurse показывает, кто выполнил действие.' },
      { id: 'health-agent-instrument', type: 'choice', prompt: 'The nurse took my temperature ___ a thermometer. Какой предлог вводит инструмент?',
        options: ['by', 'to', 'with'], answer: 'with',
        explanation: 'With вводит инструмент: with a thermometer. В пассиве by обычно вводит исполнителя: by a nurse.' },
      { id: 'health-referral-booking', type: 'choice', prompt: '“I was referred to a specialist, but I have not made an appointment yet.” Что ещё нужно сделать говорящему?',
        options: ['Отменить уже подтверждённый приём.', 'Записаться на приём; направление уже есть.', 'Получить результат уже завершённого осмотра.'], answer: 'Записаться на приём; направление уже есть.',
        explanation: 'Was referred сообщает о направлении. Have not made an appointment yet прямо означает, что запись пока не сделана.' },
      { id: 'health-checkup-meaning', type: 'choice', prompt: 'Человек говорит “I had a check-up at the clinic”. Какой смысл передаёт check-up в этой фразе?',
        options: ['Медицинский осмотр общего состояния здоровья.', 'Проверку того, чем занят коллега.', 'Кулинарный рецепт.'], answer: 'Медицинский осмотр общего состояния здоровья.',
        explanation: 'A check-up — медицинский осмотр. Check up on someone — другое выражение, а кулинарный рецепт называется recipe, не prescription.' },
    ] },
  { id: 'money-account-talk', chapter: 'en-20', practiceId: 'en-20-expressions', title: 'Деньги: счёт, выписка и банковские операции',
    body: 'Практика B1: уточняйте, о каком счёте, платеже или человеке идёт речь. The account that I opened yesterday — счёт, который я открыл вчера; that здесь дополнение, поэтому его можно опустить. The account that charges a monthly fee — счёт, по которому взимается ежемесячная плата; that здесь подлежащее, его нельзя просто убрать. Account в банковском контексте — счёт, а statement — выписка с операциями, не invoice (счёт на оплату) и не receipt (чек). В выписке по вашему банковскому счёту debit обозначает списание, credit — зачисление; в других контекстах credit может означать кредит. Deposit здесь внесение денег на счёт, withdrawal — снятие, transfer — перевод; эти значения не заменяют уже знакомые залог и трансфер. Overdraft — разрешённый банком перерасход по счёту, а не собственные сбережения. Currency — валюта. Instalment — один из регулярных платежей частями; американское написание installment тоже верно. Pay someone back возвращает долг человеку, а не товар продавцу. В примерах учимся уточнять операции, не выбирая конкретный финансовый продукт.',
    items: [
      entry('open-account', 'open an account', 'открыть банковский счёт', 'I opened an account that has no monthly fee.', 'Я открыл счёт без ежемесячной платы.', 'Перед account нужен определитель: an account / my account. В that has no monthly fee слово that — подлежащее придаточного, поэтому его нельзя опустить. Условия в примере относятся только к описанному счёту.', 'I would like to open an ___. — Я хотел бы открыть банковский счёт.', 'account'),
      entry('check-balance', 'check your balance', 'проверить остаток на счёте', 'I checked my balance before making the transfer.', 'Я проверил остаток на счёте перед переводом.', 'Притяжательное слово зависит от владельца: check my / your / her balance. Balance в этом контексте — остаток на счёте, не равновесие. Available balance — доступная сумма; условия доступа могут отличаться от общего остатка.', 'I checked my ___. — Я проверил остаток на счёте; используйте check your balance.', 'balance'),
      entry('withdraw-cash', 'withdraw cash', 'снимать наличные', 'I withdrew cash from my account yesterday.', 'Вчера я снял наличные со своего счёта.', 'Withdraw–withdrew–withdrawn. Деньги снимают from an account, не to an account. Cash — неисчисляемое: withdraw some cash, не a cash. Withdrawal — существительное, withdraw — глагол.', 'Yesterday I ___ cash from my account. — Вчера я снял наличные; используйте Past Simple от withdraw.', 'withdrew'),
      entry('make-transfer', 'make a transfer', 'сделать банковский перевод', 'I made a transfer to the account that you gave me.', 'Я сделал перевод на счёт, который ты мне указал.', 'Make a transfer to an account — отправить деньги на счёт. В the account that you gave me слово that — дополнение; допустимо the account you gave me. Здесь transfer — перевод денег, а не переезд между пунктами.', 'I made a transfer ___ your account. — Я сделал перевод на твой счёт.', 'to'),
      entry('pay-by-card', 'pay by card', 'платить картой', 'Can I pay by card, or do you only accept cash?', 'Можно заплатить картой или вы принимаете только наличные?', 'Способ оплаты: by card, но in cash. С конкретной картой можно сказать with my card. Фраза не уточняет, дебетовая карта или кредитная; это отдельный вопрос.', 'Can I pay ___ card? — Можно заплатить картой? Используйте pay by card.', 'by'),
      entry('pay-someone-back', 'pay someone back', 'вернуть кому-либо долг', 'You lent me twenty pounds. I will pay you back tomorrow.', 'Ты одолжил мне двадцать фунтов. Я верну тебе долг завтра.', 'Pay–paid–paid. Человек стоит между pay и back: pay you back, не pay back you. Borrow from — брать взаймы у кого-либо, lend to — давать взаймы. Здесь речь о долге; в другом контексте pay someone back может означать отомстить.', 'I will pay you ___ tomorrow. — Я верну тебе долг завтра; используйте pay someone back.', 'back'),
    ],
    rolePlay: {
      title: 'Диалог: разобраться в выписке',
      task: 'Разыграйте разговор клиента и сотрудника банка, используя вымышленные суммы. Найдите зачисление и списание, уточните остаток и перескажите одну операцию через that. Затем замените сумму перевода и объясните разницу между statement и receipt. Это самостоятельная устная тренировка без автоматической оценки. Проверяемые задания находятся в «Фразах в контексте».',
      dialogue: [
        ['Customer: Could you explain the two transactions on this statement?', 'Клиент: Не могли бы вы объяснить две операции в этой выписке?'],
        ['Clerk: The credit of eighty pounds is the transfer that you received on Monday.', 'Сотрудник: Зачисление восьмидесяти фунтов — это перевод, который вы получили в понедельник.'],
        ['Customer: And the debit of twenty pounds?', 'Клиент: А списание двадцати фунтов?'],
        ['Clerk: That is the cash withdrawal that you made yesterday.', 'Сотрудник: Это наличные, которые вы сняли вчера.'],
        ['Customer: I see. How can I check my balance?', 'Клиент: Понятно. Как мне проверить остаток на счёте?'],
        ['Clerk: You can check it in the app or ask us for a statement.', 'Сотрудник: Можно посмотреть в приложении или запросить у нас выписку.'],
      ],
    },
    situations: [
      { id: 'money-statement-credit', type: 'choice', prompt: 'В выписке по вашему банковскому счёту перевод от друга указан как “a credit of eighty pounds”. Что это означает?',
        options: ['С вашего счёта списали восемьдесят фунтов.', 'На ваш счёт поступило восемьдесят фунтов.', 'Вам обязательно выдали кредит на восемьдесят фунтов.'], answer: 'На ваш счёт поступило восемьдесят фунтов.',
        explanation: 'В этом контексте credit — зачисление на счёт. Это не автоматически заём: в условии прямо назван перевод от друга. Debit в такой выписке обозначал бы списание.' },
      { id: 'money-relative-subject', type: 'choice', prompt: 'В “the account that charges a monthly fee” можно ли просто убрать that, сохранив остальную фразу?',
        options: ['Да: the account charges a monthly fee остаётся той же именной группой.', 'Да, потому что account — неодушевлённое слово.', 'Нет: that — подлежащее придаточного, а не дополнение.'], answer: 'Нет: that — подлежащее придаточного, а не дополнение.',
        explanation: 'That выполняет действие charges. Убрав его, мы получим самостоятельное предложение, а не прежнюю именную группу с уточнением. В the account (that) I opened можно убрать that-дополнение.' },
      { id: 'money-pay-back-order', type: 'order', prompt: 'Соберите «Я верну тебе долг завтра» с pay you back.',
        tokens: ['back', 'tomorrow.', 'pay', 'I', 'you', 'will'], answer: 'I will pay you back tomorrow.',
        explanation: 'После will нужен pay без окончания. Местоимение, называющее получателя возврата, стоит перед back: pay you back.' },
      { id: 'money-lend-borrow', type: 'choice', prompt: '“Mia lent me twenty pounds.” Кто дал деньги, а кто теперь должен их вернуть?',
        options: ['Мия дала деньги; я должен вернуть их Мии.', 'Я дал деньги; Мия должна вернуть их мне.', 'Банк подарил деньги нам обоим.'], answer: 'Мия дала деньги; я должен вернуть их Мии.',
        explanation: 'Lend–lent–lent: Mia lent me money — Мия дала мне взаймы. С другой точки зрения: I borrowed money from Mia. I owe Mia twenty pounds — я должен Мии двадцать фунтов.' },
    ] },
  { id: 'money-budget-talk', chapter: 'en-21', practiceId: 'en-21-expressions', title: 'Бюджет: накопления, расходы и сожаление о прошлом',
    body: 'Практика B2: обсуждаем вымышленные расходы и прошлые решения. Income — доход, earnings — заработок от работы, savings — накопленные деньги; это не синонимы. Expense — отдельный расход, expenses — расходы в целом. Debt — задолженность, loan — конкретный заём; repayment — его погашение или отдельный платёж. Interest — проценты: их могут начислять по сбережениям или взимать по займу. Affordable оценивает доступность по цене относительно возможностей человека. I wish I had saved more last month — сожаление о прошлом: wish + Past Perfect, не реальный план. If I had saved more, I would not have needed a loan — нереальное прошлое условие и результат. В I should have checked the fee после have нужно причастие checked. Live within your means — жить по средствам; make ends meet — иметь достаточно денег на необходимое, часто с трудом. Это не обещание богатства. Save for a rainy day — откладывать на непредвиденные нужды, а не на дождливую погоду. Идиомы даны с нейтральными заменами и не объявляются официальным списком уровня B2. Уже знакомое set aside не добавляется повторно.',
    items: [
      entry('live-within-means', 'live within your means', 'жить по средствам', 'I want to live within my means, so I am reviewing my expenses.', 'Я хочу жить по средствам, поэтому пересматриваю свои расходы.', 'Means здесь — имеющиеся финансовые средства; форма множественного числа сохраняется: my means. Нейтрально: spend no more than you can afford. Live beyond your means, наоборот, — тратить больше своих возможностей.', 'I want to live ___ my means. — Я хочу жить по средствам; используйте live within your means.', 'within'),
      entry('make-ends-meet', 'make ends meet', 'сводить концы с концами', 'After the rent went up, it became harder to make ends meet.', 'После повышения аренды стало труднее сводить концы с концами.', 'Идиома о том, хватает ли денег на необходимое. Нейтрально: have enough money to cover basic expenses. Между ends и meet нет артикля; make ends meet не означает откладывать большие суммы.', 'It is hard to make ends ___. — Трудно сводить концы с концами; закончите идиому.', 'meet'),
      entry('save-up-for', 'save up for', 'копить на что-либо', 'I am saving up for a new bicycle.', 'Я коплю на новый велосипед.', 'Save up — постепенно накапливать деньги. Цель вводится через for: save up for a bicycle; действие — через to: save up to buy one. Это не pay for, которое описывает саму оплату.', 'I am saving up ___ a bicycle. — Я коплю на велосипед.', 'for'),
      entry('cut-back-on', 'cut back on', 'сокращать расходы на что-либо; уменьшать потребление', 'We cut back on takeaway meals last month.', 'В прошлом месяце мы стали реже заказывать еду навынос.', 'Cut–cut–cut. Cut back on something не разделяется: cut back on it. Выражение обозначает уменьшение, не обязательно полный отказ. Нейтральная замена в теме бюджета: reduce spending on something.', 'We cut back ___ takeaway meals. — Мы сократили заказы еды навынос; используйте cut back on.', 'on'),
      entry('dip-into-savings', 'dip into your savings', 'потратить часть своих сбережений', 'I dipped into my savings to replace the broken laptop.', 'Я потратил часть своих сбережений, чтобы заменить сломанный ноутбук.', 'Dip into в этом контексте — использовать часть накопленных денег, не обязательно всё. Past Simple: dipped, с удвоенной p. Местоимение меняется: my / her savings. Нейтрально: use some of your savings.', 'I dipped ___ my savings. — Я потратил часть сбережений; используйте dip into.', 'into'),
      entry('save-rainy-day', 'save for a rainy day', 'откладывать деньги на непредвиденные нужды', 'We save for a rainy day in case an unexpected expense comes up.', 'Мы откладываем деньги на случай непредвиденных расходов.', 'Разговорный образ rainy day — время, когда деньги неожиданно понадобятся. Это не прогноз погоды и не обязательно накопление на конкретную покупку. Нейтрально: save money for unexpected expenses.', 'We save for a ___ day. — Мы откладываем на непредвиденные нужды; закончите идиому.', 'rainy'),
    ],
    rolePlay: {
      title: 'Диалог: пересмотреть вымышленный бюджет',
      task: 'Разыграйте разговор знакомых о неожиданном ремонте. Измените предмет и сумму, затем добавьте одно сожаление с I wish I had… и одно нереальное прошлое условие с If I had…, I would have…. Объясните нейтральными словами save for a rainy day и make ends meet. Это самостоятельная устная тренировка без автоматической оценки; реальные личные суммы не требуются.',
      dialogue: [
        ['Sam: The repair cost more than I expected, so I dipped into my savings.', 'Сэм: Ремонт обошёлся дороже, чем я ожидал, поэтому я потратил часть сбережений.'],
        ['Mia: Did you have to take out a loan?', 'Мия: Тебе пришлось брать заём?'],
        ['Sam: No. If I had not saved for a rainy day, I would have needed one.', 'Сэм: Нет. Если бы я не откладывал на непредвиденные расходы, мне бы понадобился заём.'],
        ['Mia: I wish I had checked my expenses more carefully last month.', 'Мия: Жаль, что в прошлом месяце я не проверила свои расходы внимательнее.'],
        ['Sam: What would you like to change now?', 'Сэм: Что бы ты хотела изменить сейчас?'],
        ['Mia: I am going to cut back on takeaway meals and save up for a bicycle.', 'Мия: Я собираюсь реже заказывать еду навынос и копить на велосипед.'],
      ],
    },
    situations: [
      { id: 'money-wish-past', type: 'choice', prompt: 'Вы жалеете, что в прошлом месяце мало отложили. Выберите сожаление именно о прошлом.',
        options: ['I wish I save more last month.', 'I wish I had saved more last month.', 'I hope I will save more next month.'], answer: 'I wish I had saved more last month.',
        explanation: 'Wish + had + saved выражает сожаление о прошлом. Hope + will save в третьем варианте — надежда на будущее; last month уже закончилось.' },
      { id: 'money-counterfactual-saving', type: 'choice', prompt: '“If I had saved more, I would not have needed a loan.” Что говорящий сообщает о реальном прошлом?',
        options: ['Он накопил достаточно и обошёлся без займа.', 'Он ещё не решил, копить ли в следующем месяце.', 'Он не накопил достаточно, и ему понадобился заём.'], answer: 'Он не накопил достаточно, и ему понадобился заём.',
        explanation: 'Third conditional описывает нереализованную альтернативу в прошлом: достаточных накоплений не было. Would not have needed говорит, что в воображаемом варианте заём не понадобился бы.' },
      { id: 'money-modal-perfect-order', type: 'order', prompt: 'Соберите «Мне следовало проверить комиссию» о прошлом.',
        tokens: ['fee.', 'have', 'I', 'the', 'checked', 'should'], answer: 'I should have checked the fee.',
        explanation: 'Should have + причастие checked выражает желательное действие в прошлом. После have здесь не используется начальная форма check.' },
      { id: 'money-rainy-day-meaning', type: 'choice', prompt: '“We save for a rainy day in case an unexpected expense comes up.” Зачем люди откладывают деньги?',
        options: ['Чтобы иметь запас на непредвиденные расходы.', 'Только чтобы купить дождевик к прогнозируемому дождю.', 'Чтобы обязательно потратить все накопления сегодня.'], answer: 'Чтобы иметь запас на непредвиденные расходы.',
        explanation: 'Rainy day — переносное обозначение возможного трудного периода или неожиданной потребности в деньгах. Фраза не задаёт точную сумму и не связана с прогнозом погоды.' },
    ] },
  { id: 'news-source-questions', chapter: 'en-22', practiceId: 'en-22-expressions', title: 'Новости: уточняем сообщение и источник',
    body: 'Практика B2: задаём точные вопросы о вымышленной новости. Newsroom — редакция новостей; correspondent готовит сообщения с места или по своей теме, columnist ведёт постоянную колонку. Bulletin — краткий выпуск новостей, coverage — освещение событий, editorial — редакционная статья с позицией издания. News грамматически единственное: the news is, хотя слово оканчивается на s. Information неисчисляемое: some information, не an information. Quotation — цитата, testimony — свидетельские показания; сама цитата ещё не доказывает верность сказанного. Rumour (амер. rumor) — слух, allegation — пока не доказанное утверждение о нарушении. Они не обязательно ложны. Rebuttal оспаривает чужое утверждение; retraction отзывает ранее сделанное утверждение. В Who wrote the bulletin? who — подлежащее, did не требуется. В Who did the correspondent interview? who — дополнение. Косвенный вопрос сохраняет порядок утверждения: Do you know where the quotation came from? Find out — выяснить сведения; hear from someone — получить сообщение от человека, а hear about something — услышать о событии. By word of mouth описывает устную передачу, но не гарантирует точность.',
    items: [
      entry('find-out', 'find out', 'выяснить; узнать сведения', 'Let us find out who wrote the bulletin.', 'Давайте выясним, кто написал выпуск новостей.', 'Find out относится к получению сведений; find без out может означать найти предмет. После find out who/where используйте порядок утверждения: find out where it came from.', 'Let us find ___ who wrote it. — Давайте выясним, кто это написал; используйте find out.', 'out'),
      entry('hear-from', 'hear from', 'получить сообщение от кого-либо', 'Have you heard from the correspondent today?', 'Сегодня вы получали сообщение от корреспондента?', 'Hear from someone означает получить от человека письмо, звонок или другое сообщение. Hear about someone — услышать о нём от другого источника. Формы глагола: hear–heard–heard.', 'Have you heard ___ the correspondent? — Корреспондент связался с вами? Впишите предлог.', 'from'),
      entry('pass-on', 'pass on', 'передать информацию дальше', 'Please check this quotation before you pass it on.', 'Пожалуйста, проверьте эту цитату, прежде чем передавать её дальше.', 'В значении передачи информации pass on разделяется: pass on the message / pass the message on, но pass it on. Передача не означает проверку достоверности; другие значения pass on здесь не рассматриваются.', 'Check the quotation before you pass ___ on. — Проверьте цитату, прежде чем передавать её; замените quotation местоимением.', 'it'),
      entry('point-out', 'point out', 'указать; обратить внимание на факт', 'The columnist pointed out that the figures were out of date.', 'Автор колонки отметил, что данные устарели.', 'Point out привлекает внимание к сведению: point out that… / point out an error. При местоимении: point it out, не point out it. Это не обязательно физический жест.', 'She pointed ___ that the figures were old. — Она обратила внимание на то, что данные устарели; используйте point out.', 'out'),
      entry('get-facts-straight', 'get the facts straight', 'разобраться в фактах; уточнить факты', 'Before we publish a reply, we need to get the facts straight.', 'Прежде чем опубликовать ответ, нам нужно разобраться в фактах.', 'Устойчивое выражение о точном понимании обстоятельств. Straight здесь — правильно, без путаницы. Нейтральная замена: check and clarify the facts; это не get straight to the point — перейти сразу к сути.', 'We need to get the facts ___. — Нам нужно разобраться в фактах; закончите выражение.', 'straight'),
      entry('word-of-mouth', 'by word of mouth', 'из уст в уста; через устные рекомендации', 'News of the exhibition spread by word of mouth.', 'Новость о выставке передавалась из уст в уста.', 'By word of mouth — способ передачи сведений при общении людей. Артикля перед word нет. Перед существительным сочетание часто пишется через дефисы: word-of-mouth recommendations. Устная передача сама по себе не означает ни правду, ни ложь.', 'News of the exhibition spread by word of ___. — Новость о выставке передавалась из уст в уста.', 'mouth'),
    ],
    rolePlay: {
      title: 'Диалог: выяснить, откуда взялось сообщение',
      task: 'Разыграйте разговор о вымышленной выставке. Замените событие и источник; задайте один вопрос к подлежащему с Who…, один вопрос к дополнению с Who did… и один косвенный вопрос с Do you know…. Используйте pass it on и get the facts straight. Это самостоятельная устная тренировка без автоматической оценки; её цель — точно спросить и пересказать ответ.',
      dialogue: [
        ['Mia: Who wrote this editorial about the exhibition?', 'Мия: Кто написал эту редакционную статью о выставке?'],
        ['Sam: There is no byline. Let us find out before we pass it on.', 'Сэм: Имя автора не указано. Давай выясним, прежде чем передавать её дальше.'],
        ['Mia: Have you heard from the correspondent who visited the gallery?', 'Мия: Ты получал сообщение от корреспондента, который посетил галерею?'],
        ['Sam: Yes. She pointed out that the quotation came from an older bulletin.', 'Сэм: Да. Она отметила, что цитата взята из более старого выпуска новостей.'],
        ['Mia: Do you know when that bulletin was published?', 'Мия: Ты знаешь, когда опубликовали тот выпуск?'],
        ['Sam: Not yet. We need to get the facts straight before writing a reply.', 'Сэм: Пока нет. Нам нужно разобраться в фактах, прежде чем писать ответ.'],
      ],
    },
    situations: [
      { id: 'news-subject-question', type: 'choice', prompt: 'Спросите нейтрально: «Кто написал этот выпуск новостей?» Вы спрашиваете об авторе, без особого усиления.',
        options: ['Who did wrote this bulletin?', 'Who wrote this bulletin?', 'Who does wrote this bulletin?'], answer: 'Who wrote this bulletin?',
        explanation: 'Who — подлежащее, поэтому обычный вопрос строится без did: Who wrote…? После did в других вопросах использовалась бы начальная форма write, не wrote.' },
      { id: 'news-object-question', type: 'choice', prompt: '“Who did the correspondent interview?” Что именно спрашивает собеседник?',
        options: ['Кто брал интервью у корреспондента.', 'Кто опубликовал имя корреспондента.', 'У кого корреспондент взял интервью.'], answer: 'У кого корреспондент взял интервью.',
        explanation: 'The correspondent — подлежащее, выполняющее interview. Who спрашивает о дополнении, собеседнике корреспондента; поэтому используется did + interview.' },
      { id: 'news-indirect-question-order', type: 'order', prompt: 'Соберите косвенный вопрос: «Вы знаете, откуда взялась эта цитата?»',
        tokens: ['from?', 'know', 'quotation', 'you', 'the', 'Do', 'came', 'where'], answer: 'Do you know where the quotation came from?',
        explanation: 'После Do you know where… идёт порядок утверждения: the quotation came from. Второй вспомогательный did внутри косвенного вопроса не нужен.' },
      { id: 'news-singular-agreement', type: 'choice', prompt: 'Выберите правильное согласование: “The news ___ spreading by word of mouth.”',
        options: ['is', 'are', 'be'], answer: 'is',
        explanation: 'News в этом значении — неисчисляемое существительное с согласованием единственного числа: the news is. Конечная s не делает его множественным.' },
    ] },
  { id: 'news-certainty', chapter: 'en-25', practiceId: 'en-25-expressions', title: 'Источники: слух, проверка и осторожный вывод',
    body: 'Практика B2: отделяем сообщение от доказательства и собственной оценки. Verification — проверка достоверности; credibility — степень доверия к источнику, не гарантия истины. Byline называет автора статьи, но сама по себе не подтверждает её содержание. Hoax — намеренный обман, unverified — лишь непроверенный: это разные оценки. Authentic описывает подлинность предмета или документа; подлинный снимок может сопровождаться misleading — вводящей в заблуждение — подписью. Distort — исказить смысл или факты. Factual опирается на факты, impartial не отдаёт предпочтения стороне, balanced учитывает разные стороны; эти слова не взаимозаменяемы. Plausible — правдоподобный, не proven — доказанный. According to называет источник, as far as I know ограничивает утверждение имеющимися сведениями; эти конструкции уже введены в главе. The bulletin might have referred to last Saturday — возможное объяснение прошлого: might have + V3. Hear through the grapevine описывает косвенный путь новости, а не её истинность. Take it with a pinch of salt предлагает отнестись скептически, не объявляет сообщение заведомой ложью. Read between the lines — понять подразумеваемое; такой вывод нельзя выдавать за прямую цитату. Разговорные идиомы ниже даны с нейтральными заменами как расширение темы, а не официальный список CEFR.',
    items: [
      entry('hear-grapevine', 'hear through the grapevine', 'услышать по неофициальным каналам; узнать через знакомых', 'I heard through the grapevine that the gallery might close early.', 'Я услышал через знакомых, что галерея, возможно, закроется раньше.', 'Разговорная идиома о новости, прошедшей через других людей. Возможен вариант on the grapevine. Нейтрально: hear informally from other people. Выражение не доказывает, что новость ложная.', 'I heard it through the ___. — Я узнал об этом через знакомых; закончите идиому.', 'grapevine'),
      entry('pinch-of-salt', 'take something with a pinch of salt', 'относиться к сообщению скептически; не принимать всё на веру', 'I would take that rumour with a pinch of salt until we check the date.', 'Я бы отнёсся к этому слуху скептически, пока мы не проверим дату.', 'Британский вариант — a pinch of salt; американский — a grain of salt. Нейтрально: be sceptical about something. Это сомнение в полной достоверности, а не утверждение, что всё заведомо ложно.', 'Take that rumour with a pinch of ___. — Отнеситесь к слуху скептически; закончите идиому.', 'salt'),
      entry('jump-conclusions', 'jump to conclusions', 'делать поспешные выводы', 'Do not jump to conclusions after reading only the headline.', 'Не делайте поспешных выводов, прочитав только заголовок.', 'Выражение означает делать вывод без достаточных сведений. Нейтрально: draw conclusions too quickly. Предлог to относится к существительному conclusions; это не инфинитив.', 'Do not jump ___ conclusions. — Не делайте поспешных выводов; впишите предлог.', 'to'),
      entry('out-of-context', 'take something out of context', 'вырвать что-либо из контекста', 'The short post took her quotation out of context.', 'В короткой публикации её цитату вырвали из контекста.', 'Слова могут быть процитированы точно, но потерять исходный смысл без окружающего текста или обстоятельств. Take–took–taken. Нейтрально: present something without its original context.', 'The post took her quotation out of ___. — В публикации её цитату вырвали из контекста.', 'context'),
      entry('read-between-lines', 'read between the lines', 'читать между строк; понимать подразумеваемое', 'Reading between the lines, I think the columnist doubts the plan.', 'Если читать между строк, мне кажется, автор колонки сомневается в плане.', 'Идиома о чувствах, намерениях или смысле, которые не выражены прямо. Нейтрально: infer what is implied. I think помечает личный вывод; не представляйте его как прямую цитату автора.', 'Try to read ___ the lines. — Попробуйте понять подразумеваемое; закончите идиому.', 'between'),
      entry('benefit-of-doubt', 'give someone the benefit of the doubt', 'поверить человеку при отсутствии уверенности в обратном', 'I will give the writer the benefit of the doubt and ask what happened.', 'Я пока поверю автору и спрошу, что произошло.', 'Вы выбираете благоприятное объяснение, пока не уверены в обстоятельствах. Это не доказательство правоты человека. Нейтрально: tentatively believe someone. После give назовите человека: give her the benefit of the doubt.', 'I will give her the benefit of the ___. — Я пока поверю ей; закончите идиому.', 'doubt'),
    ],
    rolePlay: {
      title: 'Диалог: обсудить слух без поспешных выводов',
      task: 'Разыграйте разговор о вымышленном изменении часов работы галереи. Отделите источник слуха от личного предположения; предложите проверить дату и первоначальное сообщение. Используйте две идиомы, затем замените их нейтральными фразами. Добавьте возможное объяснение прошлого с might have + V3. Это самостоятельная устная тренировка без автоматической оценки.',
      dialogue: [
        ['Sam: I heard through the grapevine that the gallery is closing early.', 'Сэм: Я услышал через знакомых, что галерея закрывается раньше.'],
        ['Mia: I would take that with a pinch of salt. Where did the news come from?', 'Мия: Я бы отнеслась к этому скептически. Откуда взялась эта новость?'],
        ['Sam: Someone shared a quotation from a bulletin, but there was no date.', 'Сэм: Кто-то поделился цитатой из выпуска новостей, но даты не было.'],
        ['Mia: The bulletin might have referred to last Saturday.', 'Мия: Возможно, в том выпуске речь шла о прошлой субботе.'],
        ['Sam: So the quotation could be authentic but taken out of context.', 'Сэм: Значит, цитата может быть подлинной, но вырванной из контекста.'],
        ['Mia: Yes. Let us check the original before we jump to conclusions.', 'Мия: Да. Давай проверим оригинал, прежде чем делать поспешные выводы.'],
      ],
    },
    situations: [
      { id: 'news-unverified-meaning', type: 'choice', prompt: 'Сообщение названо unverified. Что это означает без дополнительных сведений?',
        options: ['Оно доказанно ложно и было создано намеренно.', 'Его достоверность пока не проверена.', 'Его правдивость уже установлена.'], answer: 'Его достоверность пока не проверена.',
        explanation: 'Unverified описывает отсутствие проверки. Hoax подразумевает намеренный обман; одно лишь слово unverified не даёт оснований сделать такой вывод.' },
      { id: 'news-authentic-photo', type: 'choice', prompt: '“The photo is authentic, but its caption may be misleading.” Какой смысл передан точно?',
        options: ['Любая подпись к подлинному снимку обязательно верна.', 'Если подпись неточна, снимок обязательно поддельный.', 'Снимок подлинный, но подпись может создавать неверное впечатление.'], answer: 'Снимок подлинный, но подпись может создавать неверное впечатление.',
        explanation: 'Authentic относится к подлинности снимка, misleading — к впечатлению от подписи. Например, настоящий старый снимок могут представить как новый; это разные свойства.' },
      { id: 'news-past-possibility-order', type: 'order', prompt: 'Соберите возможное объяснение прошлого: «Возможно, в выпуске речь шла о прошлой субботе».',
        tokens: ['Saturday.', 'have', 'The', 'to', 'might', 'last', 'bulletin', 'referred'], answer: 'The bulletin might have referred to last Saturday.',
        explanation: 'Might have + причастие referred выражает предположение о прошлом. Это не установленный факт. Refer to означает относиться к чему-либо или упоминать это.' },
      { id: 'news-retraction-vs-rebuttal', type: 'choice', prompt: 'Издание признало собственное утверждение ошибочным и публично отозвало его. Какое слово обозначает этот отзыв?',
        options: ['retraction', 'rebuttal', 'byline'], answer: 'retraction',
        explanation: 'Retraction — отзыв прежнего утверждения самим его автором или издателем. Rebuttal оспаривает утверждение, обычно чужое; byline лишь называет автора статьи.' },
    ] },
  {
    "id": "intro-names",
    "chapter": "en-01", practiceId: 'en-01-expressions',
    "title": "Знакомство: имя, буквы и произношение",
    "body": "Дополнительная практика к главе о чтении: сначала представьтесь, затем уточните написание и произношение имени. Forename — личное имя, не surname — фамилия; в анкетах встречается также given name. Порядок частей имени зависит от традиции, поэтому не определяйте фамилию только по её месту. Nickname — неофициальное имя или прозвище; оно не обязательно сокращение. Initials — инициалы: первые буквы частей имени, например A. B. для Anna Brown. Greeting — приветствие, introduction здесь — представление при знакомстве, salutation — более формальное слово для приветственного обращения, особенно в письме. Spelling сообщает буквы, pronunciation — звучание слова: How do you spell it? и How do you pronounce it? запрашивают разную информацию. Intonation — движение тона в речи, fluency — её беглость; беглость не означает отсутствие любого акцента. Speaker — говорящий, listener — слушатель; здесь speaker не обозначает динамик. Introduce myself — представиться самому, introduce yourself — предложить собеседнику представиться. Nice to meet you обычно говорят при первом знакомстве; Nice to see you again — при повторной встрече. On first-name terms — необязательное разговорное расширение: люди достаточно знакомы, чтобы обращаться по имени. Это не обязательная лексика стартового уровня и не утверждение о близкой дружбе.",
    "items": [
      {
        "id": "expression-how-spell",
        "text": "how do you spell",
        "ru": "как пишется по буквам",
        "example": [
          "How do you spell your forename?",
          "Как пишется ваше имя по буквам?"
        ],
        "note": "Spell спрашивает о буквах, pronounce — о звучании. В вопросе: How do you spell…? После do используется spell, не spells.",
        "prompt": "How do you ___ your name? — Как пишется ваше имя по буквам?",
        "answers": [
          "spell"
        ]
      },
      {
        "id": "expression-call-me",
        "text": "call me",
        "ru": "называйте меня; обращайтесь ко мне",
        "example": [
          "My forename is Alexander. Please call me Alex.",
          "Меня зовут Александр. Пожалуйста, называйте меня Алекс."
        ],
        "note": "В контексте знакомства call me + имя задаёт форму обращения. В другом контексте call me может значить «позвоните мне». После call нужно объектное me, не I.",
        "prompt": "Please call ___ Alex. — Пожалуйста, называйте меня Алекс; замените «меня» местоимением.",
        "answers": [
          "me"
        ]
      },
      {
        "id": "expression-short-for",
        "text": "be short for",
        "ru": "быть сокращённой формой имени или слова",
        "example": [
          "Liz is short for Elizabeth.",
          "Лиз — сокращённая форма имени Элизабет."
        ],
        "note": "Short for объясняет сокращение, а не рост человека. Используйте be: Liz is short for Elizabeth. Не всякое прозвище образовано сокращением имени.",
        "prompt": "Liz is short ___ Elizabeth. — Лиз — сокращённая форма имени Элизабет.",
        "answers": [
          "for"
        ]
      },
      {
        "id": "expression-introduce-yourself",
        "text": "introduce yourself",
        "ru": "представиться; назвать себя собеседнику",
        "example": [
          "Please introduce yourself to the group.",
          "Пожалуйста, представьтесь группе."
        ],
        "note": "Местоимение относится к действующему лицу: I introduce myself, you introduce yourself. Introduce yourself to someone — представиться кому-либо; introduce someone else — представить другого человека.",
        "prompt": "I would like to introduce ___. — Я хотел бы представиться; впишите возвратное местоимение для I.",
        "answers": [
          "myself"
        ]
      },
      {
        "id": "expression-nice-meet-you",
        "text": "nice to meet you",
        "ru": "приятно познакомиться",
        "example": [
          "Hello, I am Nina. Nice to meet you.",
          "Здравствуйте, я Нина. Приятно познакомиться."
        ],
        "note": "Обычная формула при первом знакомстве. При повторной встрече естественно Nice to see you again. Можно ответить Nice to meet you too; слово too означает «тоже».",
        "prompt": "Nice to ___ you. — Приятно познакомиться; впишите глагол из выражения.",
        "answers": [
          "meet"
        ]
      },
      {
        "id": "expression-first-name-terms",
        "text": "be on first-name terms",
        "ru": "быть знакомыми настолько, чтобы обращаться по имени",
        "example": [
          "We are on first-name terms with our new tutor.",
          "Мы с нашим новым преподавателем обращаемся друг к другу по имени."
        ],
        "note": "Обычно британский вариант: on first-name terms with someone; в американском английском также on a first-name basis. Нейтрально: call each other by our first names. Форма обращения зависит от ситуации, а не гарантирует близкую дружбу.",
        "prompt": "We are on first-name terms ___ our tutor. — Мы с преподавателем обращаемся друг к другу по имени; впишите предлог.",
        "answers": [
          "with"
        ]
      }
    ],
    "rolePlay": {
      "title": "Диалог: познакомиться и уточнить имя",
      "task": "Прочитайте разговор по ролям. В своей версии замените имя и его сокращённую форму; попросите произнести имя и отдельно назвать буквы. Затем представьтесь группе с myself. Это самостоятельная речевая тренировка: текстовые задания проверяют выбор фразы, а не произношение; автоматическая оценка устной речи здесь не выставляется.",
      "dialogue": [
        [
          "Nina: Hello, I am Nina. Nice to meet you.",
          "Нина: Здравствуйте, я Нина. Приятно познакомиться."
        ],
        [
          "Liz: Nice to meet you too. My forename is Elizabeth, but please call me Liz.",
          "Лиз: Мне тоже приятно познакомиться. Меня зовут Элизабет, но, пожалуйста, называйте меня Лиз."
        ],
        [
          "Nina: Is Liz short for Elizabeth?",
          "Нина: Лиз — это сокращённая форма имени Элизабет?"
        ],
        [
          "Liz: Yes, it is. My surname is Bennett.",
          "Лиз: Да. Моя фамилия — Беннетт."
        ],
        [
          "Nina: How do you spell your surname?",
          "Нина: Как пишется ваша фамилия по буквам?"
        ],
        [
          "Liz: B-E-N-N-E-T-T. There are two Ns and two Ts.",
          "Лиз: B-E-N-N-E-T-T. В ней две буквы N и две T."
        ]
      ]
    },
    "situations": [
      {
        "id": "intro-spelling-not-sound",
        "type": "choice",
        "prompt": "Вы услышали имя, но не знаете, какие буквы записать. Что спросить?",
        "options": [
          "How do you pronounce your name?",
          "How do you spell your name?",
          "What do you do?"
        ],
        "answer": "How do you spell your name?",
        "explanation": "Spell просит назвать буквы; pronounce — произнести имя. What do you do? при знакомстве обычно спрашивает о работе или занятии."
      },
      {
        "id": "intro-meet-again",
        "type": "choice",
        "prompt": "Вы снова встречаете знакомую, с которой уже общались. Выберите реплику, прямо обозначающую повторную встречу.",
        "options": [
          "Nice to see you again.",
          "Nice to meet you for the first time.",
          "Let me introduce myself for the first time."
        ],
        "answer": "Nice to see you again.",
        "explanation": "See you again обозначает повторную встречу. Meet you for the first time и introduce myself for the first time прямо говорят о первом знакомстве."
      },
      {
        "id": "intro-name-question-order",
        "type": "order",
        "prompt": "Соберите вопрос «Как пишется ваше имя по буквам?».",
        "tokens": [
          "your",
          "spell",
          "How",
          "name?",
          "you",
          "do"
        ],
        "answer": "How do you spell your name?",
        "explanation": "Вопрос строится как How + do + you + spell. После вспомогательного do стоит начальная форма spell."
      },
      {
        "id": "intro-spell-introduce-self",
        "type": "choice",
        "prompt": "Вы хотите представиться сами: “I would like to introduce ___.” Выберите местоимение.",
        "options": [
          "yourself",
          "himself",
          "myself"
        ],
        "answer": "myself",
        "explanation": "Подлежащее I соотносится с myself. Yourself относится к you; introduce yourself — просьба другому человеку представиться."
      }
    ]
  },
  {
    "id": "intro-conversation",
    "chapter": "en-02", practiceId: 'en-02-expressions',
    "title": "Общение: найти общее и продолжить знакомство",
    "body": "Дополнительная практика к главе о be и местоимениях: I am a newcomer, she is my classmate, they are sociable. Newcomer — новичок в группе или месте, classmate — человек, с которым учатся в одном классе или группе. Neighbour (амер. neighbor) — сосед, penfriend — друг по переписке, friendship — дружба. Handshake — рукопожатие; это один из способов приветствия, не обязательный при каждом знакомстве. Conversation — беседа; small talk — лёгкий разговор на общие темы. Courtesy — вежливость, обычно неисчисляемое слово в этом значении. Outgoing и sociable описывают общительность, chatty — разговорчивость в неформальной речи. Reserved — сдержанный: такой человек не обязательно недружелюбен. Для занятия или профессии используйте a/an: I am a designer. Вопрос What do you do? при знакомстве обычно о работе или основном занятии; What are you doing? — о действии сейчас. Are you a student? строится с be без do. Get to know someone — узнавать человека постепенно, не просто впервые встретить. Have something in common — иметь общую черту или интерес, не обязательно соглашаться во всём. Keep in touch with someone — поддерживать связь. Ring a bell и hit it off — необязательные разговорные идиомы; начинайте с нейтральных замен sound familiar и like each other immediately. Это расширение темы A2/B1, а не обязательный список слов A1.",
    "items": [
      {
        "id": "expression-what-do-you-do",
        "text": "what do you do",
        "ru": "чем вы занимаетесь (о работе или основном занятии)",
        "example": [
          "What do you do? — I am a designer.",
          "Чем вы занимаетесь? — Я дизайнер."
        ],
        "note": "При знакомстве вопрос обычно о профессии или основном занятии, не о текущем действии. Для текущего действия: What are you doing? С названием профессии в единственном числе обычно нужен a/an.",
        "prompt": "What ___ you do? — Чем вы занимаетесь по работе? Впишите вспомогательный глагол.",
        "answers": [
          "do"
        ]
      },
      {
        "id": "expression-get-to-know",
        "text": "get to know",
        "ru": "постепенно узнавать; знакомиться ближе",
        "example": [
          "I would like to get to know my new classmates.",
          "Я хотел бы поближе познакомиться с новыми однокурсниками."
        ],
        "note": "Get to know описывает постепенное узнавание человека. Meet может обозначать саму первую встречу. После to здесь начальная форма know: get to know someone.",
        "prompt": "I want to get ___ know my classmates. — Я хочу поближе познакомиться с однокурсниками.",
        "answers": [
          "to"
        ]
      },
      {
        "id": "expression-have-in-common",
        "text": "have something in common",
        "ru": "иметь что-либо общее",
        "example": [
          "We have a lot in common: we both enjoy drawing.",
          "У нас много общего: мы оба любим рисовать."
        ],
        "note": "Have something/a lot/nothing in common with someone. Общее увлечение не означает согласия по любому вопросу. In common — устойчивое сочетание без артикля.",
        "prompt": "We have a lot in ___. — У нас много общего; закончите выражение.",
        "answers": [
          "common"
        ]
      },
      {
        "id": "expression-keep-in-touch",
        "text": "keep in touch",
        "ru": "поддерживать связь",
        "example": [
          "Let us keep in touch after the course.",
          "Давай поддерживать связь после курса."
        ],
        "note": "Keep in touch — продолжать общаться, get in touch — связаться. При указании человека: keep in touch with someone. Это не обещание писать ежедневно.",
        "prompt": "Let us keep in ___ after the course. — Давай поддерживать связь после курса.",
        "answers": [
          "touch"
        ]
      },
      {
        "id": "expression-ring-a-bell",
        "text": "ring a bell",
        "ru": "казаться знакомым; напоминать о чём-либо",
        "example": [
          "That name rings a bell, but I cannot remember where I heard it.",
          "Это имя мне знакомо, но я не могу вспомнить, где его слышал."
        ],
        "note": "Разговорная идиома о смутном узнавании. Нейтрально: sound familiar. В that name rings a bell нужна форма rings; после does — ring. Не обязательно помнить точные обстоятельства.",
        "prompt": "Does that name ring a ___? — Это имя кажется вам знакомым? Закончите идиому.",
        "answers": [
          "bell"
        ]
      },
      {
        "id": "expression-hit-it-off",
        "text": "hit it off",
        "ru": "сразу поладить; быстро найти общий язык",
        "example": [
          "My new neighbour and I hit it off at our first meeting.",
          "Мы с новым соседом сразу поладили при первой встрече."
        ],
        "note": "Неформальная идиома о взаимной симпатии с начала знакомства. Нейтрально: like each other immediately. Формы hit–hit–hit; it остаётся внутри выражения. Это не удар и не обязательное романтическое знакомство.",
        "prompt": "We hit it ___ at our first meeting. — Мы сразу поладили при первой встрече; закончите идиому.",
        "answers": [
          "off"
        ]
      }
    ],
    "rolePlay": {
      "title": "Диалог: найти общий интерес",
      "task": "Разыграйте знакомство на занятии. Замените профессию и увлечение, задайте вопрос с be и вопрос What do you do?, затем предложите поддерживать связь. Отдельно перескажите первое впечатление с hit it off или нейтральной заменой. Это самостоятельная устная тренировка; она не выставляет балл за главу и не требует раскрывать реальные личные данные.",
      "dialogue": [
        [
          "Sam: Hi, I am Sam. Are you a newcomer to this class too?",
          "Сэм: Привет, я Сэм. Ты тоже новичок на этих занятиях?"
        ],
        [
          "Mia: Yes, I am. I want to get to know the other students.",
          "Мия: Да. Я хочу познакомиться поближе с другими учениками."
        ],
        [
          "Sam: What do you do?",
          "Сэм: Чем ты занимаешься?"
        ],
        [
          "Mia: I am a designer. In my free time, I enjoy drawing outdoors.",
          "Мия: Я дизайнер. В свободное время люблю рисовать на открытом воздухе."
        ],
        [
          "Sam: So do I! We have something in common already.",
          "Сэм: Я тоже! У нас уже есть кое-что общее."
        ],
        [
          "Mia: Let us keep in touch after the course.",
          "Мия: Давай поддерживать связь после курса."
        ]
      ]
    },
    "situations": [
      {
        "id": "intro-job-not-current-action",
        "type": "choice",
        "prompt": "При знакомстве вас спрашивают “What do you do?” Какой ответ сообщает о профессии?",
        "options": [
          "I am waiting for the bus right now.",
          "I am a designer.",
          "I am feeling tired today."
        ],
        "answer": "I am a designer.",
        "explanation": "При знакомстве What do you do? обычно относится к работе или основному занятию. Для текущего действия спрашивают What are you doing? Перед designer нужен a."
      },
      {
        "id": "intro-bell-recognition",
        "type": "choice",
        "prompt": "“Her name rings a bell, but I cannot remember where we met.” Что говорящий имеет в виду?",
        "options": [
          "Он точно помнит дату и место встречи.",
          "Имя этой женщины означает «колокол».",
          "Имя кажется знакомым, но обстоятельства встречи не вспоминаются."
        ],
        "answer": "Имя кажется знакомым, но обстоятельства встречи не вспоминаются.",
        "explanation": "Ring a bell — узнавать что-либо смутно: sound familiar. Продолжение прямо говорит, что место встречи вспомнить не удаётся."
      },
      {
        "id": "intro-be-question-order",
        "type": "order",
        "prompt": "Соберите вопрос «Вы новый однокурсник Мии?».",
        "tokens": [
          "new",
          "you",
          "classmate?",
          "Are",
          "Mia’s"
        ],
        "answer": "Are you Mia’s new classmate?",
        "explanation": "С be вопрос начинается с Are + you, без do. Mia’s обозначает принадлежность или связь: однокурсник Мии."
      },
      {
        "id": "intro-hit-it-off-meaning",
        "type": "choice",
        "prompt": "“We hit it off immediately.” Как нейтрально передать смысл о знакомстве?",
        "options": [
          "We liked each other from the start.",
          "We stopped speaking after an argument.",
          "We agreed on every possible subject."
        ],
        "answer": "We liked each other from the start.",
        "explanation": "Hit it off означает быстро поладить. Это не обещание соглашаться во всём и не описание конфликта."
      }
    ]
  },
  { id: 'housing-moving', chapter: 'en-03', practiceId: 'en-03-expressions', title: 'Жильё: выбор, переезд и чувство дома',
    body: 'Дополнительная тема к артиклям и существительным. Flat в британском английском — квартира, а не только прилагательное «ровный»; apartment — квартира, особенно в американском английском. Studio здесь — квартира-студия с общей жилой и спальной зоной, не студия звукозаписи. Bungalow обычно означает одноэтажный жилой дом, cottage — небольшой загородный дом, building — любое здание, не обязательно жилое. Property встречается в объявлениях о недвижимости: a property — отдельный объект. Lodger снимает комнату в чужом доме; landlord сдаёт жильё, tenant его арендует. Lease — договор аренды, tenancy — сама аренда жилья или срок проживания по найму, rental здесь — съёмное жильё. Unfurnished означает «без мебели»; конкретную комплектацию уточняют отдельно. Термины аренды здесь объясняют язык объявления, а не устанавливают юридические права. Вводим новое жильё с a/an: a flat, an apartment, an unfurnished studio; выбор зависит от ближайшего звука. При повторном упоминании: I found a flat. The flat is small. После my артикль не нужен: my flat. Move in означает начать жить в новом месте, move out — выехать из прежнего; с названным жильём: move into a flat и move out of a flat. Settle in — привыкнуть к новому месту, что не всегда происходит в день переезда. Feel at home описывает ощущение уюта; знакомое make yourself at home — приглашение гостю чувствовать себя свободно. A roof over your head значит место для жизни, не обязательно собственное или роскошное. Термины аренды и идиомы — необязательное расширение; сначала освоите названия жилья и артикли.',
    items: [
      entry('look-for', 'look for', 'искать', 'We are looking for an unfurnished flat.', 'Мы ищем квартиру без мебели.', 'Look for описывает поиск, а find — его результат. Look for не разделяется: look for it. После for может стоять существительное с подходящим артиклем.', 'We are looking ___ a flat. — Мы ищем квартиру; впишите предлог.', 'for'),
      entry('move-in', 'move in', 'въехать; начать жить в новом месте', 'The studio is ready. We can move in on Friday.', 'Квартира-студия готова. Мы можем въехать в пятницу.', 'Move in употребляется без названия жилья; перед ним обычно move into: move into an apartment. Это переезд, а не обязательно покупка.', 'The studio is ready. We can move ___ on Friday. — Мы можем въехать в пятницу.', 'in'),
      entry('move-out', 'move out', 'съехать; перестать жить в прежнем месте', 'Our neighbours moved out last week.', 'Наши соседи съехали на прошлой неделе.', 'Move out — съехать; с названным жильём: move out of the flat. Обычный выход из дома на прогулку не означает move out.', 'They moved out ___ the cottage. — Они съехали из загородного дома; впишите предлог.', 'of'),
      entry('settle-in', 'settle in', 'обжиться; освоиться на новом месте', 'It took us a week to settle in after the move.', 'После переезда нам понадобилась неделя, чтобы обжиться.', 'Settle in описывает привыкание и ощущение удобства на новом месте, а не просто перевозку вещей. Может относиться также к новой школе или работе.', 'It took us a week to settle ___. — Нам понадобилась неделя, чтобы обжиться.', 'in'),
      entry('feel-at-home', 'feel at home', 'чувствовать себя как дома; чувствовать себя уютно', 'I already feel at home in this little cottage.', 'В этом небольшом загородном доме я уже чувствую себя как дома.', 'Feel at home описывает ощущение комфорта, не право собственности. Make yourself at home — обращённое к гостю приглашение; это другая функция.', 'I feel ___ home here. — Здесь я чувствую себя как дома; впишите предлог.', 'at'),
      entry('roof-over-head', 'a roof over your head', 'крыша над головой; место для жизни', 'This rental gives us a roof over our heads while we look for a flat.', 'Это съёмное жильё даёт нам крышу над головой, пока мы ищем квартиру.', 'Идиома означает место для жизни; нейтрально: a place to live. Местоимение и число меняются: a roof over my head / our heads. Она не обещает собственное жильё.', 'We have a roof over our ___. — У нас есть крыша над головой; впишите множественное число head.', 'heads'),
    ],
    rolePlay: { title: 'Диалог: выбрать жильё и договориться о переезде',
      task: 'Прочитайте разговор по ролям. В своей версии замените тип жилья и день переезда. Сначала назовите новый объект с a/an, затем вернитесь к нему с the. Различите move in, move out и settle in. Это самостоятельная речевая тренировка: текстовые задания проверяют смысл и грамматику, а не оценивают устную речь автоматически.',
      dialogue: [
        ['Mia: I am looking for an unfurnished flat near work.', 'Мия: Я ищу квартиру без мебели недалеко от работы.'],
        ['Leo: There is a studio in this building. The studio is small, but it is bright.', 'Лео: В этом здании есть квартира-студия. Она небольшая, но светлая.'],
        ['Mia: When can I move in?', 'Мия: Когда я могу въехать?'],
        ['Leo: On Friday. The previous tenant has already moved out.', 'Лео: В пятницу. Предыдущий арендатор уже съехал.'],
        ['Mia: I would like to read the lease first. I hope I can settle in quickly.', 'Мия: Сначала я хотела бы прочитать договор аренды. Надеюсь, я смогу быстро обжиться.'],
        ['Leo: Of course. Take your time. I hope you will feel at home here.', 'Лео: Конечно. Не торопитесь. Надеюсь, вам здесь будет уютно.'],
      ] },
    situations: [
      { id: 'housing-article-sound', type: 'choice', prompt: 'Вы впервые упоминаете одну квартиру-студию без мебели: “I am looking for ___ unfurnished studio.” Выберите артикль.',
        options: ['a', 'an', '—'], answer: 'an',
        explanation: 'Studio исчисляемое в единственном числе; перед ним стоит unfurnished, начинающееся с гласного звука. Поэтому an unfurnished studio, но a studio.' },
      { id: 'housing-first-second-mention', type: 'choice', prompt: '“We found a cottage. ___ cottage has a small garden.” Вы говорите о том же найденном доме. Что нужно в пропуске?',
        options: ['The', 'A', 'An'], answer: 'The',
        explanation: 'Первое a cottage вводит новый объект; the cottage возвращает к уже названному дому. Артикль the не означает, что этот дом единственный в мире.' },
      { id: 'housing-settle-vs-move', type: 'choice', prompt: 'Вы уже перевезли вещи, но пока не привыкли к новому жилью. Как сказать «Мне нужно время, чтобы обжиться»?',
        options: ['I need time to move out.', 'I need time to look for a flat.', 'I need time to settle in.'], answer: 'I need time to settle in.',
        explanation: 'Settle in — привыкнуть к новому месту. Move out означает съехать, look for a flat — искать квартиру: это другие этапы.' },
      { id: 'housing-move-into-order', type: 'order', prompt: 'Соберите предложение «Мы переезжаем в квартиру в пятницу».',
        tokens: ['Friday.', 'into', 'We', 'on', 'flat', 'a', 'are', 'moving'], answer: 'We are moving into a flat on Friday.',
        explanation: 'Перед названным жильём используем move into a flat. Вариант без названия: move in on Friday. On ставится перед днём недели.' },
    ] },
  { id: 'housing-location', chapter: 'en-05', practiceId: 'en-05-expressions', title: 'Дом и район: расположение и ориентиры',
    body: 'Сначала сообщите, что есть в доме: There is an attic. There are two rooms. Затем уточните расположение известного объекта: The attic is upstairs. Attic — чердак под крышей, basement — подвал или подвальный этаж; downstairs значит «внизу, на нижнем этаже» и не обязательно обозначает подвал. Hallway — прихожая или внутренний коридор; driveway — частная подъездная дорожка к дому, не тротуар. Upstairs и downstairs здесь наречия места и направления: The bedroom is upstairs. Go downstairs. Не нужно to перед upstairs или downstairs. Pavement в британском английском — тротуар, в американском обычно sidewalk; американское pavement может обозначать твёрдое дорожное покрытие. Crossroads — перекрёсток, форма сохраняется в a crossroads и two crossroads. Underpass — проход или проезд под дорогой; alley — узкий переулок или проход между зданиями. Suburb — пригород или окраинный район, neighbourhood — район и ближайшие окрестности; американское написание neighborhood тоже нормативно. Across from означает «напротив», next door to — в соседнем помещении или доме, around the corner — за углом; эти ориентиры не взаимозаменяемы. В вопросе о наличии: Is there a shop nearby?, а не Does there have…? Within walking distance означает расстояние, которое удобно пройти пешком, без гарантии точного числа минут. Get your bearings — сориентироваться; a stone’s throw from — совсем близко от. Для точного маршрута уточните расстояние или время, а не полагайтесь только на идиому. Это необязательное лексическое расширение к there is/are и предлогам; сначала освойте простое описание комнаты.',
    items: [
      entry('across-from', 'across from', 'напротив; на другой стороне от', 'The pharmacy is across from our building.', 'Аптека находится напротив нашего здания.', 'Across from задаёт расположение напротив; близкий вариант — opposite. Across the road from уточняет, что объекты разделяет дорога.', 'The pharmacy is across ___ our building. — Аптека напротив нашего здания; впишите предлог.', 'from'),
      entry('around-corner', 'around the corner', 'за углом; неподалёку', 'There is a bakery around the corner.', 'За углом есть пекарня.', 'Здесь речь о расположении за углом. В другом контексте just around the corner может означать «совсем скоро»; это не точное расстояние в метрах.', 'There is a bakery around the ___. — За углом есть пекарня.', 'corner'),
      entry('next-door-to', 'next door to', 'по соседству с; в соседнем помещении или доме', 'We live next door to a small bookshop.', 'Мы живём по соседству с небольшим книжным магазином.', 'Next door можно использовать самостоятельно: Our neighbours live next door. Перед названием соседнего места нужно to: next door to the bookshop.', 'We live next door ___ a bookshop. — Мы живём по соседству с книжным магазином; впишите предлог.', 'to'),
      entry('walking-distance', 'within walking distance', 'в пешей доступности', 'The station is within walking distance of our flat.', 'Вокзал находится в пешей доступности от нашей квартиры.', 'Связь с исходным местом: within walking distance of. Выражение не задаёт точного времени ходьбы; при необходимости спросите How long does it take to walk there?', 'The station is within walking distance ___ our flat. — Вокзал в пешей доступности от нашей квартиры; впишите предлог.', 'of'),
      entry('get-bearings', 'get your bearings', 'сориентироваться; понять, где находишься', 'I stopped at the crossroads to get my bearings.', 'Я остановился на перекрёстке, чтобы сориентироваться.', 'Bearings здесь — понимание своего положения и направления. Местоимение меняется: I need to get my bearings. Нейтрально: work out where I am.', 'I need to get my ___. — Мне нужно сориентироваться; впишите существительное во множественном числе.', 'bearings'),
      entry('stone-throw', "a stone's throw from", 'в двух шагах от; совсем близко от', 'Our cottage is a stone’s throw from the river.', 'Наш загородный дом находится в двух шагах от реки.', 'Образная оценка очень малого расстояния, не указание бросать камень и не точная мера. Нейтрально: very close to. Stone’s пишется с апострофом.', 'Our cottage is a stone’s throw ___ the river. — Наш дом в двух шагах от реки; впишите предлог.', 'from'),
    ],
    rolePlay: { title: 'Диалог: осмотреть дом и найти дорогу',
      task: 'Прочитайте разговор по ролям. Затем опишите другой дом: назовите две комнаты, их расположение и ближайший ориентир. Задайте вопрос с Is there…? и объясните смысл get my bearings без буквального перевода. Это самостоятельная речевая тренировка; текстовые задания не выставляют автоматическую оценку произношению.',
      dialogue: [
        ['Nina: Is there a bedroom upstairs?', 'Нина: Наверху есть спальня?'],
        ['Sam: Yes, there is. The kitchen is downstairs, next to the hallway.', 'Сэм: Да. Кухня внизу, рядом с прихожей.'],
        ['Nina: I still need to get my bearings. Where is the nearest shop?', 'Нина: Мне ещё нужно сориентироваться. Где ближайший магазин?'],
        ['Sam: There is a shop around the corner, across from the library.', 'Сэм: За углом есть магазин, напротив библиотеки.'],
        ['Nina: Is the station within walking distance of the house?', 'Нина: Вокзал находится в пешей доступности от дома?'],
        ['Sam: Yes. It takes about ten minutes to walk there along the pavement.', 'Сэм: Да. По тротуару до него идти примерно десять минут.'],
      ] },
    situations: [
      { id: 'housing-there-plural', type: 'choice', prompt: 'Вы сообщаете о наличии двух спален: “There ___ two bedrooms upstairs.” Что нужно в пропуске?',
        options: ['is', 'are', 'have'], answer: 'are',
        explanation: 'Two bedrooms — множественное число, поэтому there are. Upstairs уточняет место и не меняет согласование по числу.' },
      { id: 'housing-upstairs-direction', type: 'choice', prompt: 'Выберите стандартную фразу «Пожалуйста, поднимитесь наверх» с наречием upstairs.',
        options: ['Please go upstairs.', 'Please go to upstairs.', 'Please go at upstairs.'], answer: 'Please go upstairs.',
        explanation: 'Upstairs само выражает направление: go upstairs, без to или at. Но перед существительным нужен другой оборот: go to the upper floor.' },
      { id: 'housing-location-question-order', type: 'order', prompt: 'Соберите вопрос «На нижнем этаже есть прихожая?» для разговора о доме.',
        tokens: ['hallway', 'there', 'downstairs?', 'a', 'Is'], answer: 'Is there a hallway downstairs?',
        explanation: 'Вопрос о наличии: Is + there + a hallway. Downstairs — наречие; само по себе оно не означает basement, поскольку нижний этаж может быть над землёй.' },
      { id: 'housing-idiom-distance', type: 'choice', prompt: 'Сосед говорит: “The park is a stone’s throw from here.” Что он сообщает без дополнительного уточнения?',
        options: ['До парка ровно сто метров.', 'Чтобы найти парк, нужно бросить камень.', 'Парк совсем близко; точное расстояние не названо.'], answer: 'Парк совсем близко; точное расстояние не названо.',
        explanation: 'A stone’s throw — образное выражение о малом расстоянии, а не измерение. Если нужна точность, уточните время ходьбы или расстояние.' },
    ] },
  { id: 'story-past', chapter: 'en-08', practiceId: 'en-08-expressions', title: 'Истории и впечатления: рассказ о прошлом',
    body: 'Сначала назовите законченный момент: Last Saturday I visited my hometown. Затем сообщите события по порядку в Past Simple. Hometown — родной город, childhood — детство; memory здесь — отдельное воспоминание, поэтому a memory и memories, хотя memory также означает способность помнить. Souvenir — памятная вещь из поездки, adventure — приключение, coincidence — совпадение. Stranger — незнакомый человек, не обязательно иностранец; encounter — встреча, часто случайная. Mishap — небольшая неприятность: забытый билет может быть a mishap, но серьёзную трагедию так обычно не называют. Memorable означает запоминающийся, не обязательно приятный. Astonished — изумлённый, disappointed — разочарованный; I was disappointed описывает чувство, the ending was disappointing — то, что его вызвало. У grow формы grow–grew–grown: I grew up here, но Did you grow up here? и I did not grow up here. После did нужна начальная форма. At first вводит начальное впечатление, которое затем изменилось; first просто начинает последовательность. In the end сообщает итог, а at the end of the day — время в конце дня в буквальном контексте. By chance означает случайную встречу или событие. Turn out здесь описывает обнаружившийся результат: The stranger turned out to be our guide. Для воспоминаний о приятном прошлом можно сказать a trip down memory lane; это необязательная идиома, а не физическая поездка по улице. Сначала освойте простую цепочку действий и вопросы с did; новые слова и идиома расширяют базовый материал главы.',
    items: [
      entry('grow-up', 'grow up', 'вырасти; провести детство', 'I grew up in a small town near the lake.', 'Я вырос в небольшом городе у озера.', 'В рассказе о детстве: grow–grew–grown. После did возвращается grow: Where did you grow up? Вырасти здесь не значит просто стать выше.', 'I ___ up near the lake. — Я вырос у озера; поставьте grow в Past Simple.', 'grew'),
      entry('by-chance', 'by chance', 'случайно; по случайному совпадению', 'We met our old teacher by chance in the museum.', 'В музее мы случайно встретили нашего бывшего учителя.', 'By chance описывает незапланированную встречу. Это не by mistake — по ошибке: случайно встретить знакомого не обязательно значит ошибиться.', 'We met by ___. — Мы встретились случайно, а не по договорённости; впишите существительное.', 'chance'),
      entry('at-first', 'at first', 'сначала; поначалу', 'At first I was disappointed, but then I enjoyed the visit.', 'Поначалу я был разочарован, но затем мне понравилось посещение.', 'At first обычно противопоставляет начальное состояние последующему. Для первого шага инструкции достаточно first: First, open the book.', '___ first I was disappointed, but then I enjoyed the visit. — Поначалу я был разочарован; впишите предлог.', 'at'),
      entry('in-the-end', 'in the end', 'в конце концов; в итоге', 'We took the wrong road, but in the end we found the cottage.', 'Мы свернули не туда, но в итоге нашли дом.', 'In the end — итог после событий или попыток. At the end of the road — место в конце дороги; эти обороты не взаимозаменяемы.', 'We got lost, but ___ the end we found the cottage. — В итоге мы нашли дом; впишите предлог.', 'in'),
      entry('turn-out', 'turn out', 'оказаться; обернуться определённым результатом', 'The stranger turned out to be our new neighbour.', 'Незнакомец оказался нашим новым соседом.', 'Здесь turn out to be означает «оказаться»: выяснилось, кем был человек. Не разделяйте этот оборот как turn it out; у разделяемого turn something out другие значения.', 'The stranger turned ___ to be our new neighbour. — Незнакомец оказался нашим новым соседом.', 'out'),
      entry('memory-lane', 'a trip down memory lane', 'приятное возвращение к воспоминаниям о прошлом', 'Looking at our school photos was a trip down memory lane.', 'Просмотр наших школьных фотографий стал приятным возвращением к воспоминаниям.', 'Идиома о воспоминаниях, обычно приятных или ностальгических. Нейтрально: remembering happy times in the past. Не обязательно куда-то ехать.', 'Looking at old photos was a trip down memory ___. — Фотографии помогли вспомнить приятное прошлое.', 'lane'),
    ],
    rolePlay: { title: 'Диалог: случайная встреча в родном городе',
      task: 'Прочитайте разговор по ролям. В своей версии замените место, человека и памятную вещь. Назовите день, задайте вопрос с did и используйте at first / in the end для изменения впечатления и итога. Это самостоятельная речевая тренировка: текстовые задания проверяют смысл и грамматику, а не оценивают устную речь автоматически.',
      dialogue: [
        ['Mia: What did you do last Saturday?', 'Мия: Что ты делал в прошлую субботу?'],
        ['Leo: I visited my hometown. I grew up there, near the old museum.', 'Лео: Я побывал в родном городе. Я вырос там, рядом со старым музеем.'],
        ['Mia: Did you meet anyone you knew?', 'Мия: Ты встретил кого-нибудь из знакомых?'],
        ['Leo: Yes, I met my old teacher by chance. At first I did not recognise her.', 'Лео: Да, я случайно встретил мою бывшую учительницу. Поначалу я её не узнал.'],
        ['Mia: What a coincidence! How did the visit turn out?', 'Мия: Какое совпадение! Как в итоге прошло посещение?'],
        ['Leo: In the end, we spent an hour sharing childhood memories. I bought a souvenir to remember the day.', 'Лео: В итоге мы целый час делились воспоминаниями о детстве. Я купил сувенир на память об этом дне.'],
      ] },
    situations: [
      { id: 'story-past-did-base', type: 'choice', prompt: 'Спросите о детстве: “Where did you ___ up?” Какую форму grow нужно вставить?',
        options: ['grew', 'grown', 'grow'], answer: 'grow',
        explanation: 'Прошедшее уже выражено did, поэтому нужен grow. В утверждении без did: I grew up here.' },
      { id: 'story-past-initial-change', type: 'choice', prompt: 'Вы меняете начальное впечатление: «Поначалу я думал, что это незнакомец, но затем узнал старого друга». Выберите подходящее начало.',
        options: ['In the end, I thought he was a stranger, but then I recognised an old friend.', 'At first, I thought he was a stranger, but then I recognised an old friend.', 'At the end of the road, I thought he was a stranger, but then I recognised an old friend.'], answer: 'At first, I thought he was a stranger, but then I recognised an old friend.',
        explanation: 'At first показывает первое впечатление, которое изменилось. In the end вводит итог, at the end of the road — место, о котором здесь ничего не сказано.' },
      { id: 'story-past-turn-out-order', type: 'order', prompt: 'Соберите предложение «Это оказалось памятным днём».',
        tokens: ['memorable', 'out', 'day.', 'It', 'be', 'turned', 'a', 'to'], answer: 'It turned out to be a memorable day.',
        explanation: 'Turned out to be — оказалось; после to нужна начальная форма be. Memorable означает запоминающийся, не обязательно счастливый.' },
      { id: 'story-past-person-feeling', type: 'choice', prompt: 'Вы сами чувствовали разочарование из-за окончания экскурсии: “I was ___ by the ending.” Выберите форму, которая называет ваше чувство.',
        options: ['disappointed', 'disappointing', 'disappoint'], answer: 'disappointed',
        explanation: 'Disappointed описывает того, кто испытывает разочарование; disappointing — то, что разочаровывает. I was disappointed, но the ending was disappointing.' },
    ] },
  { id: 'story-main-point', chapter: 'en-28', practiceId: 'en-28-expressions', title: 'Истории и впечатления: выделить главное',
    body: 'Anecdote — короткий рассказ о случае из жизни, часто забавном или интересном; это не обязательно анекдот с придуманной шуткой. Narrator — тот, кто рассказывает, не обязательно автор или участник. Flashback возвращает повествование к более ранним событиям; это здесь приём рассказа, а не медицинский термин. Suspense — напряжённое ожидание того, что произойдёт; climax — кульминация, anticlimax — разочаровывающая развязка или спад после сильного ожидания, а не просто любой конец. Highlight — самый яркий момент; takeaway здесь — главный вывод из рассказа, не еда навынос. Recollection означает воспоминание или припоминание, recap — краткое повторение главного. Incident — отдельное происшествие, часто неприятное; occasion — определённый случай или событие: on that occasion. Не переводите русское «случай» всегда одним словом. Чтобы исправить имя участника, выделите его: It was Nina who found the photo. Чтобы назвать неожиданную деталь: What surprised me was the date. В What surprised me нет вопросительной перестановки. Для подтверждения действия: I did see the photo — после усилительного did нужна начальная форма see, не saw. Only Nina saw it значит, что видела только Нина; Nina saw only the photo ограничивает увиденный предмет. To cut a long story short вводит сокращённый итог, get to the point — переход к сути, sum up — краткое обобщение; с местоимением sum it up. Прямое Get to the point! может звучать нетерпеливо, поэтому для себя лучше Let me get to the point, а для собеседника — Could you tell me the main point? The turning point — событие, изменившее ход истории, и оно не всегда совпадает с climax или highlight. Believe it or not вводит удивительный факт, но не доказывает его истинность. Out of the blue подчёркивает неожиданность события; by chance — его случайность. Эти выражения помогают связать рассказ, но не заменяют точные факты.',
    items: [
      entry('cut-story-short', 'to cut a long story short', 'короче говоря; если опустить подробности', 'To cut a long story short, we found the owner of the photo.', 'Короче говоря, мы нашли владельца фотографии.', 'Разговорный способ перейти к сокращённому итогу. Нейтрально: in brief. Американский вариант to make a long story short тоже употребляется; здесь тренируем вариант с cut.', 'To ___ a long story short, we found the owner. — Короче говоря, мы нашли владельца; впишите глагол в одном из двух изученных вариантов.', 'cut', 'make'),
      entry('get-to-point', 'get to the point', 'перейти к сути', 'Let me get to the point: it was Nina who found the photo.', 'Перейду к сути: фотографию нашла именно Нина.', 'О себе Let me get to the point звучит естественно. Прямое Get to the point! может выражать нетерпение; вежливая просьба — Could you tell me the main point?', 'Let me get to the ___. — Позвольте перейти к сути; впишите существительное.', 'point'),
      entry('sum-up', 'sum up', 'подвести итог; кратко обобщить', 'It is a long story, but I can sum it up in one sentence.', 'Это долгая история, но я могу кратко изложить её одним предложением.', 'Sum up разделяется: sum up the story / sum the story up, но sum it up. В этом значении это обобщение, а не арифметическое сложение.', 'I can sum ___ up in one sentence. — Я могу кратко изложить её одним предложением; замените the story местоимением.', 'it'),
      entry('turning-point', 'the turning point', 'переломный момент', 'Finding the name on the back of the photo was the turning point.', 'Обнаружение имени на обороте фотографии стало переломным моментом.', 'Turning point меняет направление событий. Нейтрально: the moment when things changed. Не обязательно совпадает с самым захватывающим эпизодом — climax.', 'Finding the name was the turning ___. — Обнаружение имени стало переломным моментом.', 'point'),
      entry('believe-or-not', 'believe it or not', 'верите или нет; как ни удивительно', 'Believe it or not, the narrator was my old neighbour.', 'Верите или нет, рассказчиком был мой бывший сосед.', 'Разговорное вступление к удивительному сообщению, не доказательство его достоверности. Нейтрально: surprisingly. It входит в устойчивый оборот.', 'Believe ___ or not, the narrator was my old neighbour. — Верите или нет, рассказчиком был мой бывший сосед.', 'it'),
      entry('out-of-blue', 'out of the blue', 'совершенно неожиданно', 'Out of the blue, I received a message from my childhood friend.', 'Совершенно неожиданно я получил сообщение от друга детства.', 'Идиома означает unexpectedly. Это не цвет и не обязательно случайное действие: отправитель мог всё спланировать, а получатель всё равно не ждал сообщения.', 'The message arrived out of the ___. — Сообщение пришло совершенно неожиданно.', 'blue'),
    ],
    rolePlay: { title: 'Диалог: уточнить деталь и подвести итог истории',
      task: 'Прочитайте разговор по ролям. В своей версии замените найденный предмет и человека. Исправьте имя с It was… who, подтвердите действие с did + начальная форма и назовите неожиданный факт через What surprised me was… Затем кратко сформулируйте takeaway. Это самостоятельная речевая тренировка; текстовые задания не оценивают произношение и интонацию автоматически.',
      dialogue: [
        ['Sam: Your anecdote was memorable. Was it Leo who found the old photo?', 'Сэм: Твой рассказ запомнился. Старую фотографию нашёл Лео?'],
        ['Nina: It was my sister who found it. I did see the photo, but I did not find it.', 'Нина: Её нашла именно моя сестра. Я действительно видела фотографию, но нашла её не я.'],
        ['Sam: What was the turning point?', 'Сэм: Что стало переломным моментом?'],
        ['Nina: We found a name on the back. What surprised me was the date: it was our grandfather’s birthday.', 'Нина: Мы нашли имя на обороте. Меня удивила именно дата: это был день рождения нашего дедушки.'],
        ['Sam: Could you sum it up in one sentence?', 'Сэм: Можешь подвести итог одним предложением?'],
        ['Nina: To cut a long story short, an old photo brought our family together. My takeaway is that small details can matter.', 'Нина: Короче говоря, старая фотография объединила нашу семью. Мой главный вывод: небольшие детали могут быть важны.'],
      ] },
    situations: [
      { id: 'story-focus-person', type: 'choice', prompt: 'Собеседник ошибочно думает, что фотографию нашёл Лео. Исправьте именно имя: её нашла Нина.',
        options: ['It was the photo that Nina found.', 'It was Nina who found the photo.', 'Nina found only the photo.'], answer: 'It was Nina who found the photo.',
        explanation: 'It was Nina who… выделяет человека. It was the photo that… выделяет предмет, а only the photo ограничивает список найденных вещей.' },
      { id: 'story-focus-emphatic-did', type: 'choice', prompt: 'Подтвердите спорный факт: «Я действительно видел фотографию». Выберите правильную форму с усилительным did.',
        options: ['I did saw the photo.', 'I did seen the photo.', 'I did see the photo.'], answer: 'I did see the photo.',
        explanation: 'В усилительном утверждении прошедшее выражает did, после него нужна начальная форма see. Без did: I saw the photo.' },
      { id: 'story-focus-what-order', type: 'order', prompt: 'Соберите утверждение «Меня удивила именно дата».',
        tokens: ['the', 'me', 'date.', 'What', 'was', 'surprised'], answer: 'What surprised me was the date.',
        explanation: 'What surprised me — «то, что меня удивило», затем was и выделенная деталь. Это утверждение, не прямой вопрос с did.' },
      { id: 'story-focus-takeaway', type: 'choice', prompt: 'После рассказа вас спрашивают: “What is your main takeaway?” Что ожидает собеседник в этом контексте?',
        options: ['Главный вывод из рассказа.', 'Заказ еды навынос.', 'Имя каждого участника по порядку.'], answer: 'Главный вывод из рассказа.',
        explanation: 'Здесь takeaway — основная мысль, которую вы извлекли. Значение «еда навынос» существует отдельно, но не подходит к вопросу об итогах рассказа.' },
    ] },
  ...weatherTopics,
  ...digitalTopics,
  ...environmentTopics,
  ...cookingTopics,
  ...sportsTopics,
  ...postalTopics,
  ...cultureTopics,
  ...musicTopics,
  ...repairTopics,
  ...gardenTopics,
  ...clothingTopics,
  ...transitTopics,
  ...readingTopics,
  ...museumTopics,
  ...spaceTopics,
  ...photographyTopics,
  ...hikingTopics,
  ...coastTopics,
  ...bakingTopics,
  ...communityTopics,
  ...researchTopics,
  ...sleepTopics,
  ...cyclingTopics,
  ...theatreTopics,
  ...geologyTopics,
  ...sewingTopics,
  ...mathsTopics,
  ...tasteTopics,
  ...soundTopics,
  ...gesturesTopics,
  ...textureTopics,
  ...lightTopics,
  ...motionTopics,
  ...sizeTopics,
  ...matterTopics,
  ...birdsTopics,
  ...insectsTopics,
  ...treesTopics,
  ...mammalsTopics,
  ...marineTopics,
  ...reptilesTopics,
  ...farmTopics,
  ...orchardTopics,
  ...riversTopics,
  ...mountainsTopics,
  ...desertsTopics,
  ...polarTopics,
  ...energyTopics,
  ...fireTopics,
  ...grainsTopics,
  ...nutsTopics,
  ...dairyTopics,
];
export const englishExpressions = expressionTopics.flatMap(topic => topic.items);
export const expressionReferences: BookReference[] = expressionTopics.map(topic => ({
  id: topic.id, title: topic.title, note: topic.body,
  headers: ['Выражение', 'Значение', 'Пример', 'Употребление'],
  rows: topic.items.map(item => [item.text, item.ru, item.example.join(' — '), item.note]),
}));
export function withExpressions(chapters: BookChapter[]): BookChapter[] {
  return chapters.map(chapter => {
    const topics = expressionTopics.filter(item => item.chapter === chapter.id);
    return topics.reduce<BookChapter>((current, topic) => {
      const sectionId = `${chapter.id}-${topic.id}`;
      const rolePlay = topic.rolePlay ? {
        id: `${sectionId}-roleplay`, title: topic.rolePlay.title,
        body: topic.rolePlay.task, examples: topic.rolePlay.dialogue,
      } : undefined;
      return { ...current,
        sections: [...current.sections, { id: sectionId, title: topic.title, body: topic.body,
          table: { headers: ['Выражение', 'Значение', 'Употребление'], rows: topic.items.map(item => [item.text, item.ru, item.note]) },
          examples: topic.items.map(item => item.example),
        }, ...(rolePlay ? [rolePlay] : [])],
        practice: [...(current.practice ?? []), { id: topic.practiceId ?? `${sectionId}-expressions`,
          title: topic.practiceId ? 'Фразы в контексте' : `Фразы: ${topic.title}`, kind: 'training',
          description: 'В пропусках вписывайте только нужное слово. В ситуативных заданиях выберите подходящую реплику или соберите предложение. После ответа прочитайте пояснение.',
          chapterIds: [chapter.id], questions: [...topic.items.map(item => ({
            id: `${item.id}-practice`, type: 'input' as const, prompt: item.prompt, answers: item.answers,
            explanation: item.note, sectionIds: [sectionId], hint: 'Напишите только слово, заменяющее пропуск ___.',
          })), ...(topic.situations ?? []).map(question => ({ ...question, sectionIds: rolePlay ? [sectionId, rolePlay.id] : [sectionId] }))],
        }],
      };
    }, chapter);
  });
}
