import type { CourseLesson, LearningCourse } from '../../courses/model';

interface LessonText { intro: string; phrases: [string, string][] }
const englishText: Record<string, LessonText> = {
  greetings: {
    intro: 'Hello — «привет», goodbye — «до свидания». Please добавляют к просьбе, а thanks используют, чтобы поблагодарить. На поле каждая буква занимает отдельную клетку.',
    phrases: [],
  },
  family: {
    intro: 'Mother — «мать», father — «отец». Слово child означает ребёнка независимо от пола. В словаре здесь дана форма единственного числа.',
    phrases: [],
  },
  home: {
    intro: 'House — дом как здание, room — комната. В слове chair сочетание ch занимает две клетки: C и H. В этом курсе мы учим написание целых слов.',
    phrases: [],
  },
  food: {
    intro: 'Water, milk и bread обычно называют вещество или продукт без указания количества. Apple — отдельный фрукт. Для начала запомните слова вместе с переводом.',
    phrases: [],
  },
  city: {
    intro: 'City — город, street — улица. Не угадывайте английское произношение только по буквам: написание и звучание могут заметно различаться. Используйте озвучку, если она доступна.',
    phrases: [],
  },
  nature: {
    intro: 'Forest — лес, river — река, sea — море. Слова rain и sun помогут описывать погоду. На поле нужно найти именно английское написание.',
    phrases: [],
  },
  animals: {
    intro: 'Здесь названия животных даны в единственном числе. Cat — кошка или кот, dog — собака. Перевод помогает понять значение, но не заменяет звучание слова.',
    phrases: [],
  },
  time: {
    intro: 'Today — «сегодня», tomorrow — «завтра». Morning — утро, evening — вечер. Обратите внимание на две буквы r в tomorrow.',
    phrases: [],
  },
  identity: {
    intro: 'В анкете given name — имя, surname — фамилия. Номер телефона обычно диктуют по одной цифре.',
    phrases: [
      ['How do you spell your surname?', 'Как пишется ваша фамилия?'], ['Could you repeat the last digit?', 'Повторите последнюю цифру, пожалуйста.'], ['My phone number ends in six.', 'Мой номер заканчивается на шесть.']
    ],
  },
  directions: {
    intro: 'Обращайте внимание на порядок действий. Walk past the bank означает пройти мимо банка.',
    phrases: [
      ['Go straight ahead and turn right.', 'Идите прямо, затем направо.'], ['Is the entrance on the left?', 'Вход слева?'], ['Could you show me on the map?', 'Покажете мне на карте?']
    ],
  },
  shopping: {
    intro: 'A receipt подтверждает оплату. В просьбе примерить вещь местоимение it стоит между try и on.',
    phrases: [
      ['Can I try it on?', 'Можно примерить?'], ['Do you have this in a smaller size?', 'Есть такая вещь меньшего размера?'], ['Can I pay by card?', 'Можно оплатить картой?']
    ],
  },
  leisure: {
    intro: 'Предложите конкретный день и занятие. После How about используется существительное или форма на -ing.',
    phrases: [
      ['Are you free on Friday?', 'Ты свободен в пятницу?'], ['How about going for a swim?', 'Может, сходим поплавать?'], ['Thanks, but I can only come on Sunday.', 'Спасибо, но я могу только в воскресенье.']
    ],
  },
  transport: {
    intro: 'Отличайте время отправления departure от времени прибытия arrival. При изменении платформы проверьте также направление поезда.',
    phrases: [
      ['Where do I change trains?', 'Где сделать пересадку?'], ['A return ticket to York, please.', 'Билет до Йорка и обратно, пожалуйста.'], ['Has the platform changed?', 'Платформа изменилась?']
    ],
  },
  stay: {
    intro: 'При бронировании уточните даты, цену за ночь и что включено. Check in означает зарегистрироваться по прибытии.',
    phrases: [
      ['I have a booking for two nights.', 'У меня бронь на две ночи.'], ['Is breakfast included?', 'Завтрак включён?'], ['What time can I check in?', 'Когда можно заселиться?']
    ],
  },
  health: {
    intro: 'Для самочувствия используют I feel, для симптома — I have. Для записи полезно назвать удобный день и переспросить время.',
    phrases: [
      ['I have a sore throat.', 'У меня болит горло.'], ['Could I make an appointment?', 'Можно записаться на приём?'], ['Could we move it to Friday morning?', 'Можно перенести на утро пятницы?']
    ],
  },
  money: {
    intro: 'Fee — плата за услугу, refund — возврат денег. Уточните полную стоимость до оплаты.',
    phrases: [
      ['Does that include the booking fee?', 'Сбор за бронирование включён?'], ['Could I get a refund?', 'Могу я получить деньги обратно?'], ['That would put us over budget.', 'Тогда мы выйдем за рамки бюджета.']
    ],
  },
  study: {
    intro: 'Если срок не подходит, объясните причину и предложите новый. Hand in — сдать работу, catch up — наверстать пропущенное.',
    phrases: [
      ['When do we hand in the draft?', 'Когда сдавать черновик?'], ['Could you send me your notes?', 'Можешь прислать свои записи?'], ['I need to catch up on last week’s work.', 'Мне нужно наверстать материал прошлой недели.']
    ],
  },
  work: {
    intro: 'Чтобы оценить предложение, сравните график, оплату и обязанности. Shift — рабочая смена.',
    phrases: [
      ['I would like to apply for the job.', 'Я хотел бы подать заявление на эту работу.'], ['Could I swap shifts with you?', 'Можно поменяться с тобой сменами?'], ['The hours suit me better.', 'Этот график мне больше подходит.']
    ],
  },
  services: {
    intro: 'Сообщите, когда возникла проблема, и договоритесь о результате, стоимости и сроке.',
    phrases: [
      ['It stopped working yesterday.', 'Это перестало работать вчера.'], ['How much will you charge for the repair?', 'Сколько будет стоить ремонт?'], ['When can I collect it?', 'Когда можно забрать?']
    ],
  },
  opinions: {
    intro: 'Сначала покажите, что поняли другого человека. Затем назовите конкретное преимущество, сомнение или альтернативу.',
    phrases: [
      ['I see your point, but what about the cost?', 'Я понимаю твою мысль, но как быть со стоимостью?'], ['I would prefer the second option because…', 'Я бы предпочёл второй вариант, потому что…'], ['Why don’t we try Saturday instead?', 'Почему бы вместо этого не попробовать субботу?']
    ],
  },
};
export function courseLessonText(course: LearningCourse, lesson: CourseLesson): LessonText {
  if (course.id === 'en-ru' && englishText[lesson.id]) return englishText[lesson.id];
  return { intro: lesson.note ?? '', phrases: [] };
}
