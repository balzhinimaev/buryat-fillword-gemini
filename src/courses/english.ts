import type { LearningCourse, CourseLesson } from './model';
const lesson = (id: string, title: string, rows: [string, string][]): CourseLesson => ({ id, title, words: rows.map(([text, ru], i) => ({ id: `${id}-${i + 1}`, text, ru })) });
export const englishCourse: LearningCourse = {
  id: 'en-ru', language: 'en', instructionLanguage: 'ru', title: 'Английский', nativeTitle: 'English', alphabet: [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'],
  lessons: [
    lesson('greetings', 'Первые слова', [['hello','привет'],['goodbye','до свидания'],['yes','да'],['no','нет'],['please','пожалуйста'],['thanks','спасибо']]),
    lesson('family', 'Семья', [['mother','мать'],['father','отец'],['sister','сестра'],['brother','брат'],['child','ребёнок'],['family','семья']]),
    lesson('home', 'Дома', [['house','дом (здание)'],['room','комната'],['window','окно'],['door','дверь'],['table','стол'],['chair','стул']]),
    lesson('food', 'Еда и напитки', [['water','вода'],['bread','хлеб'],['milk','молоко'],['cheese','сыр'],['apple','яблоко'],['tea','чай']]),
    lesson('city', 'Места на карте города', [['library','библиотека'],['street','улица'],['school','школа'],['bridge','мост'],['station','станция'],['park','парк']]),
    lesson('nature', 'Природа', [['forest','лес'],['river','река'],['sea','море'],['mountain','гора'],['sun','солнце'],['rain','дождь']]),
    lesson('animals', 'Животные на ферме', [['sheep','овца'],['goat','коза'],['hen','курица'],['pig','свинья'],['horse','лошадь'],['cow','корова']]),
    lesson('time', 'Время', [['day','день'],['night','ночь'],['morning','утро'],['evening','вечер'],['today','сегодня'],['tomorrow','завтра']]),
    lesson('identity', 'Анкета и контактные данные', [['name','имя'],['surname','фамилия'],['address','адрес'],['phone','телефон'],['country','страна'],['spell','произносить по буквам']]),
    lesson('directions', 'Дорога и указатели', [['left','налево'],['right','направо'],['straight','прямо'],['corner','угол'],['entrance','вход'],['bank','банк']]),
    lesson('shopping', 'Одежда, цены и покупки', [['size','размер'],['coat','пальто'],['price','цена'],['receipt','чек'],['cash','наличные'],['change','сдача']]),
    lesson('leisure', 'Досуг и приглашения', [['swim','плавать'],['dance','танцевать'],['club','клуб'],['weekend','выходные'],['invite','приглашать'],['free','свободный']]),
    lesson('transport', 'Билеты и пересадки', [['ticket','билет'],['platform','платформа'],['return','обратный'],['delay','задержка'],['station','станция'],['fare','стоимость проезда']]),
    lesson('stay', 'Бронирование и заселение', [['hotel','гостиница'],['guest','гость'],['key','ключ'],['booking','бронь'],['breakfast','завтрак'],['single','одноместный']]),
    lesson('health', 'Самочувствие и запись к врачу', [['cough','кашель'],['pain','боль'],['fever','жар'],['throat','горло'],['clinic','клиника'],['nurse','медсестра или медбрат']]),
    lesson('money', 'Расходы и возврат денег', [['budget','бюджет'],['fee','сбор'],['refund','возврат денег'],['total','итоговая сумма'],['bill','счёт'],['extra','дополнительно']]),
    lesson('study', 'Учёба и совместный проект', [['course','курс'],['task','задание'],['tutor','преподаватель'],['deadline','крайний срок'],['notes','записи'],['draft','черновик']]),
    lesson('work', 'Работа и график', [['shift','смена'],['salary','зарплата'],['hours','часы работы'],['team','команда'],['apply','подавать заявление'],['skills','навыки']]),
    lesson('services', 'Ремонт и бытовые услуги', [['repair','ремонт'],['broken','сломанный'],['replace','заменить'],['part','деталь'],['collect','забирать'],['charge','взимать плату']]),
    lesson('opinions', 'Мнение и обсуждение вариантов', [['prefer','предпочитать'],['reason','причина'],['option','вариант'],['agree','соглашаться'],['suggest','предлагать'],['instead','вместо этого']]),
  ],
};
