import { englishCourse } from './english';
import type { CourseLesson } from './model';
import type { StudyLevel } from '../learning/book/bookLevels';

interface FillwordModule {
  id: string;
  title: string;
  bookChapters: number[];
  puzzles: CourseLesson[];
}

interface FillwordChapter {
  id: string;
  level: StudyLevel;
  title: string;
  modules: FillwordModule[];
}

// Keep the vocabulary lesson's slug and word IDs so existing stars and boards still belong to the same puzzle.
function fromLesson(id: string, title: string): CourseLesson {
  const lesson = englishCourse.lessons.find(item => item.id === id);
  if (!lesson) throw new Error('Missing English vocabulary lesson: ' + id);
  return { ...lesson, title };
}

function puzzle(id: string, title: string, words: [string, string][]): CourseLesson {
  return { id, title, words: words.map(([text, ru]) => ({ id: id + '-' + text, text, ru })) };
}

export const fillwordChapters: FillwordChapter[] = [
  { id: 'introductions', level: 'A1', title: 'Знакомство и дом', modules: [
    { id: 'meeting', title: 'Знакомство', bookChapters: [1, 2, 7], puzzles: [
      fromLesson('greetings', 'Поздороваться и поблагодарить'), fromLesson('identity', 'Заполнить анкету'),
    ] },
    { id: 'household', title: 'Семья и жильё', bookChapters: [2, 3, 5], puzzles: [
      fromLesson('family', 'Представить свою семью'), fromLesson('home', 'Мебель и предметы в комнате'),
    ] },
  ] },
  { id: 'daily-life', level: 'A1', title: 'Мой день', modules: [
    { id: 'meals', title: 'Еда и напитки', bookChapters: [3, 4, 9], puzzles: [
      fromLesson('food', 'Продукты на завтрак'),
      puzzle('prepare-lunch', 'Приготовить обед', [['wash','мыть'],['peel','чистить кожуру'],['chop','нарезать'],['boil','варить'],['pan','сковорода'],['soup','суп']]),
    ] },
    { id: 'routine', title: 'Распорядок дня', bookChapters: [4, 6, 8], puzzles: [
      fromLesson('time', 'Время суток и дни'),
      puzzle('morning-routine', 'Собраться утром', [['wake','просыпаться'],['shower','душ'],['brush','чистить щёткой'],['dress','одеваться'],['pack','собирать вещи'],['leave','выходить']]),
    ] },
  ] },
  { id: 'town', level: 'A2', title: 'Город', modules: [
    { id: 'streets', title: 'Ориентирование', bookChapters: [5, 7, 10], puzzles: [
      fromLesson('city', 'Места на карте города'), fromLesson('directions', 'Как пройти по адресу'),
    ] },
    { id: 'transit', title: 'Транспорт', bookChapters: [10, 11, 21, 27], puzzles: [
      puzzle('bus-stop', 'На автобусной остановке', [['bus','автобус'],['stop','остановка'],['route','маршрут'],['queue','очередь'],['driver','водитель'],['board','садиться в транспорт']]),
      fromLesson('transport', 'Купить билет на поезд'),
    ] },
  ] },
  { id: 'travel', level: 'A2', title: 'Выходные и поездки', modules: [
    { id: 'weekend', title: 'Планы на выходные', bookChapters: [8, 11, 15, 26], puzzles: [
      fromLesson('leisure', 'Пригласить друзей в клуб'), fromLesson('stay', 'Заселиться в гостиницу'),
    ] },
    { id: 'outdoors', title: 'На природе', bookChapters: [12, 20], puzzles: [
      fromLesson('nature', 'Погода и пейзаж'), fromLesson('animals', 'Животные на ферме'),
    ] },
  ] },
  { id: 'services', level: 'B1', title: 'Покупки и услуги', modules: [
    { id: 'payments', title: 'Покупки и оплата', bookChapters: [7, 9, 13], puzzles: [
      fromLesson('shopping', 'Купить одежду в магазине'), fromLesson('money', 'Проверить счёт и вернуть деньги'),
    ] },
    { id: 'appointments', title: 'Обращение за помощью', bookChapters: [13, 14, 18, 22], puzzles: [
      fromLesson('health', 'Описать симптомы в клинике'), fromLesson('services', 'Сдать вещь в ремонт'),
    ] },
  ] },
  { id: 'work-study', level: 'B1', title: 'Учёба и работа', modules: [
    { id: 'study-project', title: 'Учебный проект', bookChapters: [14, 17, 19, 24], puzzles: [
      fromLesson('study', 'Сдать черновик в срок'),
      puzzle('present-project', 'Представить проект группе', [['slide','слайд'],['chart','диаграмма'],['outline','план выступления'],['audience','аудитория'],['rehearse','репетировать'],['summary','краткое изложение']]),
    ] },
    { id: 'employment', title: 'Трудоустройство', bookChapters: [6, 15, 17, 23], puzzles: [
      fromLesson('work', 'Обсудить график и зарплату'),
      puzzle('job-interview', 'На собеседовании', [['vacancy','вакансия'],['employer','работодатель'],['training','обучение'],['strength','сильная сторона'],['interview','собеседование'],['hire','нанимать']]),
    ] },
  ] },
  { id: 'decisions', level: 'B2', title: 'Мнения и решения', modules: [
    { id: 'discussion', title: 'Обсуждение вариантов', bookChapters: [16, 20, 23, 26], puzzles: [
      fromLesson('opinions', 'Предложить другой вариант'),
      puzzle('raise-objection', 'Вежливо возразить', [['objection','возражение'],['concern','опасение'],['dispute','оспаривать'],['clarify','уточнять'],['concede','признавать довод'],['reconsider','пересмотреть решение']]),
    ] },
    { id: 'negotiations', title: 'Переговоры', bookChapters: [16, 21, 26, 27], puzzles: [
      puzzle('find-compromise', 'Найти компромисс', [['bargain','торговаться'],['concession','уступка'],['adjust','корректировать'],['flexible','гибкий'],['mutual','взаимный'],['settle','урегулировать']]),
      puzzle('agree-terms', 'Согласовать условия', [['clause','пункт договора'],['term','условие'],['binding','обязательный к исполнению'],['amend','вносить поправку'],['consent','согласие'],['renew','продлевать']]),
    ] },
  ] },
  { id: 'arguments', level: 'B2', title: 'Информация и аргументы', modules: [
    { id: 'sources', title: 'Проверка источников', bookChapters: [18, 19, 22, 25], puzzles: [
      puzzle('check-evidence', 'Подтвердить сообщение фактами', [['evidence','доказательства'],['verify','проверять'],['witness','свидетель'],['record','запись'],['cite','цитировать'],['confirm','подтверждать']]),
      puzzle('judge-source', 'Оценить надёжность источника', [['bias','предвзятость'],['credible','заслуживающий доверия'],['source','источник'],['accuracy','точность'],['expertise','компетентность'],['reliable','надёжный']]),
    ] },
    { id: 'reasoning', title: 'Построение аргумента', bookChapters: [24, 25, 27, 28], puzzles: [
      puzzle('cause-effect', 'Объяснить причину и следствие', [['factor','фактор'],['trigger','вызывать'],['impact','воздействие'],['outcome','результат'],['arise','возникать'],['affect','влиять']]),
      puzzle('draw-conclusion', 'Сформулировать вывод', [['infer','делать вывод'],['premise','предпосылка'],['imply','подразумевать'],['support','подкреплять'],['limit','ограничивать'],['conclude','заключать']]),
    ] },
  ] },
];

export const fillwordModules = fillwordChapters.flatMap(chapter => chapter.modules);
export const fillwordPuzzles = fillwordModules.flatMap(module => module.puzzles);
