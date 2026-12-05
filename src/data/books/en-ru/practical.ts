export type Stage = 'A1' | 'A2' | 'B1';
export interface Detail {
  label: string;
  source: 'read' | 'listen';
  hint: string;
  accepts: string[];
}
export interface Scenario {
  id: string;
  title: string;
  notice: string;
  transcript: string;
  details: Detail[];
  speaking: string;
  change: string;
  writing: string;
  model: string;
  criteria: [string, string, string];
}
export interface Milestone {
  level: Stage;
  chapter: string;
  title: string;
  variants: [Scenario, Scenario];
}
const read = (label: string, hint: string, ...accepts: string[]): Detail => ({ label, hint, accepts, source: 'read' });
const listen = (label: string, hint: string, ...accepts: string[]): Detail => ({ label, hint, accepts, source: 'listen' });

export const milestones: Milestone[] = [
  { level: 'A1', chapter: 'en-08', title: 'Знакомство и запись на занятие', variants: [
    {
      id: 'a1-art', title: 'Запись в кружок рисования',
      notice: 'Art Club · Saturday · Room 6. Bring a pencil. Please give your family name at the desk.',
      transcript: 'Hello! My first name is Anna. My family name is Hill. Hill, with two Ls. I can come on Saturday at ten thirty in the morning. Is that OK?',
      details: [read('Что принести? Одно слово из объявления.', 'Найдите просьбу после слова Bring.', 'pencil', 'a pencil'), listen('Фамилия для списка', 'Переслушайте фразу My family name is.', 'Hill'), listen('Время встречи цифрами', 'Прислушайтесь к минутам после ten.', '10:30', '10.30', '1030')],
      speaking: 'Представьтесь администратору и попросите его повторить номер комнаты.',
      change: 'Администратор говорит: “Room six is closed. Please go to room two.” Уточните новый номер вслух.',
      writing: 'Напишите администратору короткое сообщение по-английски. Назовите себя, подтвердите время и новую комнату.',
      model: 'Hello, my name is Alex. I can come at ten thirty on Saturday. See you in room two!',
      criteria: ['Я представился и попросил повторить номер.', 'Я вслух уточнил новую комнату.', 'В сообщении есть имя, верное время и новая комната.'],
    }, {
      id: 'a1-swim', title: 'Первое занятие в бассейне',
      notice: 'Swim Club · Sunday · Meet at Gate 4. Bring a towel. Sign in with your family name.',
      transcript: 'Hi, this is Ben. My family name is Green, like the colour. I can come on Sunday at nine fifteen in the morning. See you then!',
      details: [read('Что взять с собой? Одно слово из объявления.', 'Найдите глагол Bring в объявлении.', 'towel', 'a towel'), listen('Фамилия для списка', 'Слушайте фамилию после имени Ben.', 'Green'), listen('Время встречи цифрами', 'Уточните минуты после nine.', '09:15','9:15','9.15','0915')],
      speaking: 'Представьтесь тренеру и спросите, у каких ворот ждать.',
      change: 'Тренер отвечает: “Gate four is busy. Meet me at gate three.” Переспросите, правильно ли поняли.',
      writing: 'Напишите тренеру по-английски. Представьтесь, подтвердите время и новые ворота.',
      model: 'Hi, I’m Sam. I can come at nine fifteen on Sunday. See you at gate three.',
      criteria: ['Я представился и задал вопрос о месте.', 'Я проверил вслух, что понял новые ворота.', 'В сообщении есть имя, верное время и новые ворота.'],
    },
  ] },
  { level: 'A2', chapter: 'en-14', title: 'Изменение планов', variants: [
    {
      id: 'a2-rail', title: 'Изменение на вокзале',
      notice: 'Day ticket · York to Leeds · Saturday, 14:10 · Platform 2. Keep your ticket until you leave the station. Meet Jo by the café in Leeds.',
      transcript: 'May I have your attention, please? The two ten train to Leeds is delayed. It will now leave at two forty this afternoon, from platform five. The train on platform two is going to York. Please check your destination.',
      details: [read('Город назначения в билете', 'Смотрите на город после to в билете.', 'Leeds'), listen('Новое время отправления, в формате 24 часов', 'Послушайте новое время после It will now leave.', '14:40','14.40','1440'), listen('Номер новой платформы', 'Слушайте платформу своего поезда, затем отличите её от платформы поезда в Йорк.', '5','five','platform five','platform 5')],
      speaking: 'Уточните у сотрудника время и платформу. Предложите Джо, где встретиться после задержки.',
      change: 'Джо отвечает: “The café is closed. Can we meet outside the station?” Ответьте и подтвердите место.',
      writing: 'Напишите Джо сообщение из нескольких предложений. Объясните задержку, укажите новые время и платформу и договоритесь о месте встречи.',
      model: 'Hi Jo, my train is late. It now leaves at 14:40 from platform five. I’ll meet you outside the station in Leeds. See you there!',
      criteria: ['Я уточнил детали вопросом и ответил на предложение Джо.', 'В сообщении верные время отправления и платформа.', 'Я объяснил задержку и подтвердил новое место встречи.'],
    }, {
      id: 'a2-visit', title: 'Перенос записи в клинику',
      notice: 'Oak Street Clinic · Tuesday, 10:00 · Room 3. Please bring your passport. Your friend Kim is meeting you by the front door afterwards.',
      transcript: 'Hello, this is Oak Street Clinic. Your Tuesday appointment has changed. Please come at eleven thirty in the morning, instead of ten. The doctor will see you in room eight. Bring the same document as before.',
      details: [read('Какой документ нужен?', 'Найдите документ после Please bring.', 'passport','a passport','your passport'), listen('Новое время приёма цифрами', 'Первое названное в новом сообщении время заменяет старое.', '11:30','11.30','1130'), listen('Номер нового кабинета', 'Прислушайтесь к номеру после room.', '8','eight','room eight','room 8')],
      speaking: 'Позвоните в регистратуру. Проверьте новое время и кабинет, затем предложите Ким новое место встречи.',
      change: 'Ким отвечает: “I can’t wait by the front door. Can we meet at the bus stop?” Дайте ответ.',
      writing: 'Напишите Ким, почему меняется встреча. Укажите новое время приёма, кабинет и где вы встретитесь после.',
      model: 'Hi Kim, the clinic changed my appointment. It’s at 11:30 in room eight now. Let’s meet at the bus stop after I see the doctor.',
      criteria: ['Я уточнил детали приёма и ответил Ким вслух.', 'В сообщении есть новое время приёма и кабинет.', 'Я объяснил причину и подтвердил новое место встречи.'],
    },
  ] },
  { level: 'B1', chapter: 'en-24', title: 'Выбор, аргументы и ответ собеседнику', variants: [
    {
      id: 'b1-work', title: 'Выбрать волонтёрскую смену',
      notice: 'Two teams need help this Saturday. The garden team meets at nine. You will work outside until lunch, and the organiser will lend you tools. The library team starts at eleven and finishes at three. Volunteers help new visitors use the computers. No experience is necessary, but you must bring your own lunch. Both places are on the same bus route. Email the organiser today with your choice, your reason and one question before you sign up.',
      transcript: 'I thought the garden would be the best choice for me. I like being outdoors, and the early start was fine. Then my sister asked me to look after her son until ten on Saturday. I can still take the bus into town after that. So I’ve changed my mind. I’d like to help the library team. I’m a bit nervous about the computers, though. Will anyone show us what to do?',
      details: [read('Где предоставляют инструменты? Укажите команду по-английски.', 'Кто выдаёт инструменты волонтёрам?', 'garden','garden team','the garden team'), read('Что взять на смену в библиотеке?', 'Что участник библиотечной смены приносит с собой?', 'lunch','my lunch','your own lunch','own lunch','a packed lunch','your lunch','my own lunch','their own lunch','a lunch'), listen('До которого часа собеседник присматривает за ребёнком? Укажите час цифрой.', 'Послушайте фразу о присмотре за племянником.', '10','ten','10:00','ten o’clock'), listen('Какую команду он в итоге выбрал?', 'Какое место собеседник назвал после смены решения?', 'library','library team','the library team')],
      speaking: 'Обсудите оба варианта. Объясните, почему собеседник изменил решение, и предложите подходящую смену для вас обоих.',
      change: 'Организатор уточняет: “We can show only one new volunteer how to use the computers today.” Предложите распределить роли и задайте встречный вопрос.',
      writing: 'Ответьте организатору связным письмом (ориентир 80–110 слов). Назовите выбранную смену, сравните её с другой и объясните выбор. Укажите, сколько человек сможет пройти обучение, и попросите уточнить деталь.',
      model: 'Hello, thank you for offering us two places. We first considered the garden because we both like working outside. However, my friend has to look after a child until ten, so the early start would be difficult. We would prefer the library shift. Since only one person can have computer training, my friend could take that place while I welcome visitors at the door. We will bring our own lunch. Would it be possible to swap jobs later in the day? Best wishes, Alex',
      criteria: ['Я объяснил причину смены решения и сравнил варианты.', 'В разговоре я предложил выход при новом ограничении и задал вопрос.', 'В письме понятны выбор, его причина, распределение ролей и вопрос адресату.'],
    }, {
      id: 'b1-housing', title: 'Выбрать жильё для учебной поездки',
      notice: 'Park House is quiet and costs £40 a night. Breakfast is included, but the last bus from the college leaves at six. Market Rooms costs £52 a night and is a short walk from the college. Breakfast costs extra. A kitchen is open to guests until nine each evening. The college will pay up to £50 a night per person. Write to your course coordinator to recommend one place, explain one drawback and ask how to make the booking.',
      transcript: 'At first I wanted to stay at Park House. It sounds peaceful, and breakfast is included in the price. But yesterday I got the timetable for our evening course. Classes finish at seven, an hour after the last bus. Taking a taxi every evening would cost more than the room saves us. I’d choose Market Rooms now. I just need to find out whether we can pay the extra two pounds ourselves.',
      details: [read('До которого часа вечером открыта кухня? В формате 24 часов.', 'Найдите время закрытия кухни и переведите его в 24-часовой формат.', '21:00','21','2100','21.00'), read('Сколько фунтов за ночь оплачивает колледж?', 'Найдите строку о максимальной сумме, которую оплатит колледж.', '50','£50','fifty'), listen('Во сколько заканчиваются занятия вечером? В формате 24 часов.', 'Сравните конец занятий и время последнего автобуса.', '19:00','19','1900','19.00'), listen('Какое жильё собеседник в итоге предпочёл?', 'Обратите внимание, какое жильё собеседник предлагает в конце.', 'Market Rooms','Market')],
      speaking: 'Сравните оба места и объясните смену предпочтения. Обсудите, как уложиться в бюджет, и уточните приоритет собеседника.',
      change: 'Координатор отвечает: “We can cover the extra two pounds, but only for the first night.” Договоритесь, как поступить в остальные дни.',
      writing: 'Напишите координатору связное письмо (ориентир 80–110 слов). Назовите жильё, сравните варианты с учётом бюджета и расписания. Уточните, за какую ночь колледж доплатит, и задайте вопрос.',
      model: 'Hello, we have compared the two places for our course. Park House is cheaper and includes breakfast, but our classes finish after the last bus. We would spend the savings on taxis. I suggest Market Rooms because we can walk back after class and cook in the shared kitchen. Thank you for covering the extra cost on the first night. We can pay the difference ourselves on the other nights. Could you tell us whether we should pay the hotel directly? Kind regards, Sam',
      criteria: ['Я сравнил варианты и объяснил, как расписание влияет на выбор.', 'Я ответил на ограничение бюджета и уточнил мнение собеседника.', 'В письме есть обоснование, решение на остальные дни и вопрос о бронировании.'],
    },
  ] },
];

export interface ListeningLesson {
  chapter: string;
  id: string;
  title: string;
  transcript: string;
  prompt: string;
  choices: [string, string, string];
  answer: string;
  explain: string;
  followUp: string;
}
export const listeningLessons: ListeningLesson[] = [
  { chapter: 'en-02', id: 'name', title: 'Имя для анкеты', transcript: 'Hi, I’m Ellie. That’s E, double L, I, E. My brother spells his name with a Y, but mine ends in I, E.',
    prompt: 'Как записать имя девушки?', choices: ['Elly', 'Ellie', 'Eli'], answer: 'Ellie', explain: 'Double L означает две L, а в конце имени слышно I, E.', followUp: 'Продиктуйте вымышленное имя и попросите собеседника проверить последнюю букву.' },
  { chapter: 'en-05', id: 'directions', title: 'Найти вход', transcript: 'Do you see the bank? Walk past it. Turn left at the bridge. The entrance to the park is on your right, next to a small shop.',
    prompt: 'Где нужно повернуть налево?', choices: ['У банка', 'У магазина', 'У моста'], answer: 'У моста', explain: 'Банк нужно пройти, у моста повернуть, магазин находится уже рядом со входом.', followUp: 'Нарисуйте маршрут тремя стрелками. Объясните его другому человеку по-английски.' },
  { chapter: 'en-07', id: 'price', title: 'Цена на кассе', transcript: 'The blue bag is thirty pounds. The green bag is thirteen pounds. Yes, that’s right: thirteen for the green one. You can pay by card.',
    prompt: 'Сколько стоит зелёная сумка?', choices: ['£13', '£30', '£3'], answer: '£13', explain: 'Для синей сумки звучит thirty, для зелёной — thirteen.', followUp: 'Спросите цену другой сумки, выберите цвет и попросите оплатить картой.' },
  { chapter: 'en-09', id: 'shop', title: 'Обмен покупки', transcript: 'These shoes are too small. Do you have a larger size? I have the receipt. The assistant checks the shelf. There is a larger pair in brown, but the black pair will arrive on Friday.',
    prompt: 'Что можно забрать сегодня?', choices: ['Чёрную пару большего размера', 'Коричневую пару большего размера', 'Только чек'], answer: 'Коричневую пару большего размера', explain: 'Коричневая пара уже есть. Чёрную придётся подождать до пятницы.', followUp: 'Попросите отложить нужную пару. Уточните размер, цвет и день.' },
  { chapter: 'en-11', id: 'hotel', title: 'Сообщение из гостиницы', transcript: 'This is a message from Harbour Hotel. Your room is ready. The front desk closes at eight tonight. If you arrive later, ring the bell at the side door. The back door is for staff only.',
    prompt: 'Как попасть в гостиницу в девять вечера?', choices: ['Войти через служебный вход', 'Подождать у стойки', 'Позвонить у боковой двери'], answer: 'Позвонить у боковой двери', explain: 'Для позднего приезда дано условие if you arrive later и инструкция ring the bell.', followUp: 'Напишите администратору, когда вы приедете, и переспросите, где звонок.' },
  { chapter: 'en-13', id: 'clinic', title: 'Записаться на приём', transcript: 'The doctor can see you tomorrow at four, or on Friday morning. You said you work tomorrow afternoon, so I’ve booked Friday at nine. If your plans change, please call us before Thursday evening.',
    prompt: 'Какую запись подтвердили?', choices: ['Пятница, 9:00', 'Завтра, 16:00', 'Четверг вечером'], answer: 'Пятница, 9:00', explain: 'Первая дата была предложением. Подтверждение начинается с I’ve booked.', followUp: 'Позвоните в регистратуру. Скажите, что у вас болит, и попросите другое время.' },
  { chapter: 'en-16', id: 'project', title: 'Почему группа сменила план', transcript: 'We planned to film our science project outdoors because the light is better there. The weather forecast actually looks fine. What changed our minds was the noise from the road. Nobody could hear the interviews in our first recording. We’re moving into the school hall and borrowing a lamp.',
    prompt: 'Почему группа перенесла съёмку?', choices: ['Не хватало света на улице', 'Шум заглушал голоса', 'Обещали дождь'], answer: 'Шум заглушал голоса', explain: 'Свет и погода обсуждаются, но причиной решения назван шум дороги.', followUp: 'Передайте партнёру первоначальный план, причину изменения и новый вариант. Спросите, что он предложил бы.' },
  { chapter: 'en-19', id: 'interview', title: 'Что важно при выборе работы', transcript: 'The new job pays a little less than my old one, so my friends were surprised I took it. It isn’t closer to home either. What really matters is that I can start early and leave before my daughter finishes school. That makes our afternoons much easier.',
    prompt: 'Что оказалось решающим?', choices: ['Размер зарплаты', 'Расстояние до дома', 'Возможность выбрать часы работы'], answer: 'Возможность выбрать часы работы', explain: 'Собеседник отвергает две очевидные причины и называет удобный график.', followUp: 'Перескажите позицию собеседника. Объясните, согласились бы вы на его месте, и почему.' },
  { chapter: 'en-23', id: 'meeting', title: 'Предложение на встрече клуба', transcript: 'Some members want to spend all our money on a bigger room for Friday meetings. I understand why. But when I asked people who stopped coming, most said Friday was the problem. Before we sign a contract, why don’t we try a Saturday morning in our usual room and count how many people come?',
    prompt: 'Что автор предлагает сделать сначала?', choices: ['Проверить другое время в прежней комнате', 'Сразу арендовать большой зал', 'Отменить следующие встречи'], answer: 'Проверить другое время в прежней комнате', explain: 'Автор признаёт проблему места, но предлагает сначала проверить влияние расписания.', followUp: 'Ответьте участнику: согласитесь с одной деталью, предложите изменение и объясните его.' },
];

export const listeningVariations: Record<string, ListeningLesson | undefined> = {
  name: { chapter: 'en-02', id: 'name-anna', title: 'Имя второго участника',
    transcript: 'My name is Anna. Let me spell that for you. A, N, N, A. That is two Ns in the middle, and an A at the end.',
    prompt: 'Какое имя записать в список?', choices: ['Ana', 'Anne', 'Anna'], answer: 'Anna',
    explain: 'В середине две N, а на конце A.', followUp: 'Попросите собеседника продиктовать другое имя. Прочитайте его по буквам в ответ.' },
  directions: { chapter: 'en-05', id: 'directions-bakery', title: 'Дорога к библиотеке',
    transcript: 'Start at the bus stop. Go straight past the school. Turn right at the bakery. The library is the second building on your left.',
    prompt: 'У какого здания нужно повернуть направо?', choices: ['У школы', 'У пекарни', 'У библиотеки'], answer: 'У пекарни',
    explain: 'Мимо школы проходят прямо. Поворот описан словами turn right at the bakery.', followUp: 'Объясните обратный путь от библиотеки к остановке.' },
  price: { chapter: 'en-07', id: 'price-jacket', title: 'Сколько стоит куртка?',
    transcript: 'The grey jacket is fifty pounds. The red one is fifteen pounds today. Would you like the red jacket? That will be fifteen pounds, please.',
    prompt: 'Сколько заплатит покупатель за красную куртку?', choices: ['£50', '£5', '£15'], answer: '£15',
    explain: 'Fifty — цена серой куртки. За красную на кассе просят fifteen.', followUp: 'Переспросите кассира по-английски, правильно ли услышали сумму.' },
};

export const audioPath = (id: string) => `${import.meta.env.BASE_URL}audio/en-practice/${id}.mp3`;
