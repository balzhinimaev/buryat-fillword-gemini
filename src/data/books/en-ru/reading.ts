export interface ReadingLesson {
  chapter: string;
  title: string;
  text: string;
  question: string;
  options: [string, string, string];
  answer: string;
  explanation: string;
  task: string;
  sample: string;
}
export const readingLessons: ReadingLesson[] = [
  {
    chapter: 'en-03', title: 'Как заполнить гостевую карточку',
    text: 'VISITOR CARD\nFamily name: ____   First name: ____\nPhone: ____   Host: ____\nPlease use your host’s name on the last line. Give your card to reception.',
    question: 'Ли Пак пришла навестить Тома. Что она впишет в последнюю строку?',
    options: ['Park', 'Lee', 'Tom'], answer: 'Tom', explanation: 'Host — тот, к кому пришли в гости. Family name — фамилия посетителя.',
    task: 'Заполните четыре строки для вымышленного гостя. Затем спросите администратора, как пишется имя принимающего человека.',
    sample: 'Family name: West. First name: Kim. Phone: 01632 960014. Host: Jean. How do you spell Jean?',
  },
  {
    chapter: 'en-07', title: 'Заказ по меню',
    text: 'HILL CAFÉ\nSoup £4 · Cheese sandwich £5 · Apple juice £2\nLunch offer, 12–2 only: soup and a small juice, £5. Pay at the counter. Cash or card.',
    question: 'Сейчас час дня. Сколько заплатит посетитель за суп и маленький сок вместе?',
    options: ['£4', '£5', '£6'], answer: '£5', explanation: 'В час дня действует lunch offer. Вне этого времени суп и сок стоят £6.',
    task: 'Сделайте заказ одним сообщением и спросите, где платить. Затем узнайте стоимость того же заказа в три часа.',
    sample: 'Soup and a small juice, please. Where do I pay? How much is that after two?',
  },
  {
    chapter: 'en-10', title: 'Как успеть на пересадку',
    text: 'SATURDAY CONNECTIONS\nBus A: West Park 09:00 → Lake Station 09:35.\nBus B: West Park 09:20 → Lake Station 09:50.\nBoat to the island: 10:00. Please arrive at least 15 minutes before departure. The next boat leaves at 12:00.',
    question: 'Какой автобус подходит для лодки в десять с учётом правил посадки?',
    options: ['Только автобус A', 'Только автобус B', 'Оба автобуса'], answer: 'Только автобус A', explanation: 'Нужно прибыть к 09:45. Даже если автобус B придёт точно по расписанию, будет слишком поздно.',
    task: 'Напишите другу, где и когда встретиться, объясните выбор автобуса и предложите запасной план.',
    sample: 'Meet me at West Park just before nine. We need bus A because we must arrive by 9:45. If we miss it, we can take the boat at noon.',
  },
  {
    chapter: 'en-12', title: 'Возврат покупки по правилам магазина',
    text: 'RETURNS DESK\nYou can get your money back within 14 days if the item is unused and you have the receipt. After 14 days, we can only offer an exchange, up to day 30. Bring the card you paid with. The desk closes at 5 on Saturdays.',
    question: 'Пальто не носили, чек есть. Со дня покупки прошло 18 дней. Что можно попросить?',
    options: ['Полный возврат денег', 'Обмен', 'Только ремонт'], answer: 'Обмен', explanation: 'Срок возврата денег прошёл, а обмен возможен до тридцатого дня.',
    task: 'Объясните продавцу, когда и как платили. Попросите обмен и уточните, до скольких можно прийти в субботу.',
    sample: 'I bought this coat eighteen days ago and paid by card. I still have the receipt. Could I exchange it for a smaller size? What time do you close on Saturday?',
  },
  {
    chapter: 'en-17', title: 'Рассказ с неожиданной развязкой',
    text: 'When Maya missed the last bus home, she blamed the driver. She had been standing by the usual stop for twenty minutes. A man from the shop across the road brought her a chair and pointed at a small yellow notice. The stop had moved while the bridge was being repaired. Maya had walked past that notice every morning without reading it. The shopkeeper offered to call a taxi, but she phoned her neighbour, who was still at work nearby. On Monday she put a larger sign in the window, with the shopkeeper’s permission. She could not change her own Friday evening, but she could help somebody else.',
    question: 'Зачем Майя повесила новую табличку?',
    options: ['Чтобы пожаловаться на водителя', 'Чтобы соседи избежали её ошибки', 'Чтобы перенести остановку к магазину'], answer: 'Чтобы соседи избежали её ошибки', explanation: 'Её первый вывод изменился после разговора. Последнее предложение объясняет её поступок.',
    task: 'Расскажите о похожем недоразумении в 6–8 предложениях. Дайте фон, первое впечатление, момент, когда всё стало понятно, и последствие.',
    sample: 'I was waiting outside the wrong building on my first day. At first I thought nobody had come. Then a student showed me the new address on her phone. By the time we arrived, the lesson had started. I now check the address before I leave.',
  },
  {
    chapter: 'en-20', title: 'Два взгляда на один вопрос',
    text: 'The college is deciding whether to keep its library open on Sunday. Nina writes: “Several of us share rooms and cannot study quietly at home. Opening for even three hours would help. We could volunteer at the desk.” Mark replies: “I also want a quiet place, but someone has to lock up and deal with problems. Volunteers cannot do that alone. The music room is already open for lessons on Sunday. Why not ask whether we can use the empty classroom next door for a month?” The college has enough money for a trial, but wants evidence that students will come regularly before it hires more staff.',
    question: 'В чём Нина и Марк согласны?',
    options: ['Нужно сразу нанять сотрудников библиотеки', 'Волонтёры могут отвечать за здание одни', 'Студентам нужно тихое место в воскресенье'], answer: 'Студентам нужно тихое место в воскресенье', explanation: 'Они согласны с потребностью. Марк предлагает проверить спрос в другом помещении.',
    task: 'Напишите в студенческий чат. Кратко передайте обе позиции, выберите вариант и объясните, как проверить его пользу. Ответьте на возражение “Only three students came last week”.',
    sample: 'Both writers want somewhere quiet. Nina would open the library, while Mark suggests using a classroom first. I prefer a trial because it costs less. Three students came last week, but perhaps others did not know about it. Let’s share the opening times and count visits for a month before we decide.',
  },
];
