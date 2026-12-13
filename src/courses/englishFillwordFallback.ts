import expansion from '../data/englishExpansion.json';
import shoppingExpansion from '../data/englishShoppingExpansion.json';
import travelExpansion from '../data/englishTravelExpansion.json';
import diningExpansion from '../data/englishDiningExpansion.json';
import householdExpansion from '../data/englishHouseholdExpansion.json';
import workStudyExpansion from '../data/englishWorkStudyExpansion.json';
import leisureExpansion from '../data/englishLeisureExpansion.json';
import healthExpansion from '../data/englishHealthExpansion.json';
import moneyExpansion from '../data/englishMoneyExpansion.json';
import newsExpansion from '../data/englishNewsExpansion.json';
import introductionsExpansion from '../data/englishIntroductionsExpansion.json';
import housingExpansion from '../data/englishHousingExpansion.json';
import storyExpansion from '../data/englishStoryExpansion.json';
import weatherExpansion from '../data/englishWeatherExpansion.json';
import digitalExpansion from '../data/englishDigitalExpansion.json';
import environmentExpansion from '../data/englishEnvironmentExpansion.json';
import cookingExpansion from '../data/englishCookingExpansion.json';
import sportsExpansion from '../data/englishSportsExpansion.json';
import postalExpansion from '../data/englishPostalExpansion.json';
import cultureExpansion from '../data/englishCultureExpansion.json';
import musicExpansion from '../data/englishMusicExpansion.json';
import repairsExpansion from '../data/englishRepairsExpansion.json';
import gardenExpansion from '../data/englishGardenExpansion.json';
import clothingExpansion from '../data/englishClothingExpansion.json';
import transitExpansion from '../data/englishTransitExpansion.json';
import readingExpansion from '../data/englishReadingExpansion.json';
import museumExpansion from '../data/englishMuseumExpansion.json';
import spaceExpansion from '../data/englishSpaceExpansion.json';
import photographyExpansion from '../data/englishPhotographyExpansion.json';
import hikingExpansion from '../data/englishHikingExpansion.json';
import coastExpansion from '../data/englishCoastExpansion.json';
import bakingExpansion from '../data/englishBakingExpansion.json';
import communityExpansion from '../data/englishCommunityExpansion.json';
import researchExpansion from '../data/englishResearchExpansion.json';
import sleepExpansion from '../data/englishSleepExpansion.json';
import cyclingExpansion from '../data/englishCyclingExpansion.json';
import theatreExpansion from '../data/englishTheatreExpansion.json';
import geologyExpansion from '../data/englishGeologyExpansion.json';
import sewingExpansion from '../data/englishSewingExpansion.json';
import mathsExpansion from '../data/englishMathsExpansion.json';
import tasteExpansion from '../data/englishTasteExpansion.json';
import soundExpansion from '../data/englishSoundExpansion.json';
import gesturesExpansion from '../data/englishGesturesExpansion.json';
import textureExpansion from '../data/englishTextureExpansion.json';
import lightExpansion from '../data/englishLightExpansion.json';
import motionExpansion from '../data/englishMotionExpansion.json';
import sizeExpansion from '../data/englishSizeExpansion.json';
import matterExpansion from '../data/englishMatterExpansion.json';
import birdsExpansion from '../data/englishBirdsExpansion.json';
import insectsExpansion from '../data/englishInsectsExpansion.json';
import treesExpansion from '../data/englishTreesExpansion.json';
import mammalsExpansion from '../data/englishMammalsExpansion.json';
import marineExpansion from '../data/englishMarineExpansion.json';
import reptilesExpansion from '../data/englishReptilesExpansion.json';
import farmExpansion from '../data/englishFarmExpansion.json';
import orchardExpansion from '../data/englishOrchardExpansion.json';
import riversExpansion from '../data/englishRiversExpansion.json';
import mountainsExpansion from '../data/englishMountainsExpansion.json';
import desertsExpansion from '../data/englishDesertsExpansion.json';
import polarExpansion from '../data/englishPolarExpansion.json';
import energyExpansion from '../data/englishEnergyExpansion.json';
import fireExpansion from '../data/englishFireExpansion.json';
import grainsExpansion from '../data/englishGrainsExpansion.json';
import nutsExpansion from '../data/englishNutsExpansion.json';
import dairyExpansion from '../data/englishDairyExpansion.json';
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
  { id: 'school-day', level: 'A1', title: 'Школьный день', modules: [
    { id: 'school-bag', title: 'Школьные принадлежности', bookChapters: [3, 5], puzzles: [
      puzzle('pencil-case', 'Собрать пенал', [
        ['pencil', 'карандаш'], ['eraser', 'ластик'], ['ruler', 'линейка'],
        ['pen', 'ручка'], ['crayon', 'восковой мелок'], ['marker', 'маркер'],
      ]),
      puzzle('school-desk', 'Разложить вещи на парте', [
        ['book', 'книга'], ['paper', 'бумага'], ['notebook', 'тетрадь'],
        ['glue', 'клей'], ['card', 'карточка'],
      ]),
    ] },
    { id: 'classroom', title: 'На уроке', bookChapters: [4, 7], puzzles: [
      puzzle('class-actions', 'Понять просьбу учителя', [
        ['listen', 'слушать'], ['read', 'читать'], ['write', 'писать'],
        ['open', 'открывать'], ['repeat', 'повторять'],
      ]),
      puzzle('school-subjects', 'Прочитать школьное расписание', [
        ['maths', 'математика'], ['music', 'музыка'], ['science', 'естествознание'],
        ['history', 'история'], ['sport', 'спорт'], ['English', 'английский язык'],
      ]),
    ] },
  ] },
  { id: 'getting-dressed', level: 'A1', title: 'Одежда и внешность', modules: [
    { id: 'wardrobe', title: 'Гардероб', bookChapters: [3, 5], puzzles: [
      puzzle('cold-weather', 'Одеться в холодный день', [
        ['scarf', 'шарф'], ['gloves', 'перчатки'], ['boots', 'сапоги'],
        ['coat', 'пальто'], ['hat', 'шапка'], ['sweater', 'свитер'],
        ['jacket', 'куртка'],
      ]),
      puzzle('summer-clothes', 'Собрать одежду для пляжа', [
        ['shorts', 'шорты'], ['swimsuit', 'купальник'], ['sandals', 'сандалии'],
        ['shirt', 'рубашка'], ['skirt', 'юбка'], ['dress', 'платье'],
      ]),
    ] },
    { id: 'look-and-colour', title: 'Цвет и внешний вид', bookChapters: [2, 7], puzzles: [
      puzzle('choose-colours', 'Назвать цвета одежды', [
        ['green', 'зелёный'], ['yellow', 'жёлтый'], ['purple', 'фиолетовый'],
        ['blue', 'синий'], ['pink', 'розовый'],
      ]),
      puzzle('describe-hair', 'Описать волосы на портрете', [
        ['hair', 'волосы'], ['long', 'длинные'], ['short', 'короткие'],
        ['curly', 'кудрявые'], ['straight', 'прямые'], ['blond', 'светлые'],
        ['brown', 'каштановые'],
      ]),
    ] },
  ] },
  { id: 'at-the-table', level: 'A1', title: 'За столом', modules: [
    { id: 'fruit-basket', title: 'Фруктовая корзина', bookChapters: [3, 4], puzzles: [
      puzzle('fruit-salad', 'Выбрать фрукты для салата', [
        ['banana', 'банан'], ['orange', 'апельсин'], ['grape', 'виноградина'],
        ['pear', 'груша'], ['plum', 'слива'],
      ]),
      puzzle('berry-bowl', 'Собрать миску ягод', [
        ['berry', 'ягода'], ['cherry', 'вишня'], ['strawberry', 'клубника'],
        ['blueberry', 'голубика'], ['raspberry', 'малина'], ['blackberry', 'ежевика'],
      ]),
    ] },
    { id: 'tableware', title: 'Сервировка', bookChapters: [3, 5], puzzles: [
      puzzle('set-table', 'Накрыть на стол', [
        ['plate', 'тарелка'], ['spoon', 'ложка'], ['fork', 'вилка'],
        ['knife', 'нож'], ['napkin', 'салфетка'],
      ]),
      puzzle('tea-tray', 'Подать чай гостям', [
        ['teapot', 'заварочный чайник'], ['cup', 'чашка'], ['saucer', 'блюдце'],
        ['sugar', 'сахар'], ['lemon', 'лимон'],
      ]),
    ] },
  ] },
  { id: 'pets-at-home', level: 'A1', title: 'Домашние питомцы', modules: [
    { id: 'pet-portrait', title: 'Как выглядит питомец', bookChapters: [2, 3], puzzles: [
      puzzle('name-a-pet', 'Назвать животных в зоомагазине', [
        ['puppy', 'щенок'], ['kitten', 'котёнок'], ['rabbit', 'кролик'],
        ['hamster', 'хомяк'], ['parrot', 'попугай'], ['turtle', 'черепаха'],
      ]),
      puzzle('describe-a-pet', 'Описать питомца по фотографии', [
        ['tail', 'хвост'], ['ears', 'уши'], ['paws', 'лапы'],
        ['nose', 'нос'], ['eyes', 'глаза'], ['wings', 'крылья'],
      ]),
    ] },
    { id: 'pet-care', title: 'Уход за питомцем', bookChapters: [4, 5], puzzles: [
      puzzle('pet-corner', 'Устроить питомцу уголок', [
        ['bed', 'лежанка'], ['bowl', 'миска'], ['blanket', 'одеяло'],
        ['toy', 'игрушка'], ['mat', 'коврик'], ['water', 'вода'],
      ]),
      puzzle('walk-the-dog', 'Позвать собаку на прогулку', [
        ['walk', 'гулять'], ['lead', 'поводок'], ['collar', 'ошейник'],
        ['park', 'парк'], ['run', 'бегать'], ['come', 'подойди'],
      ]),
    ] },
  ] },
  { id: 'birthday-party', level: 'A1', title: 'День рождения', modules: [
    { id: 'party-room', title: 'Подготовка к празднику', bookChapters: [3, 5], puzzles: [
      puzzle('party-decor', 'Украсить комнату к приходу гостей', [
        ['balloon', 'воздушный шарик'], ['flag', 'флажок'], ['light', 'огонёк'],
        ['star', 'звезда'], ['paper', 'бумага'],
      ]),
      puzzle('birthday-cake', 'Украсить праздничный торт', [
        ['cake', 'торт'], ['candle', 'свеча'], ['cream', 'сливки'],
        ['cherry', 'вишня'], ['berry', 'ягода'], ['icing', 'глазурь'],
        ['sugar', 'сахар'],
      ]),
    ] },
    { id: 'birthday-guests', title: 'Подарки и поздравления', bookChapters: [4, 7], puzzles: [
      puzzle('wrap-present', 'Завернуть подарок другу', [
        ['gift', 'подарок'], ['box', 'коробка'], ['wrap', 'заворачивать'],
        ['bow', 'бант'], ['card', 'открытка'], ['tape', 'клейкая лента'],
        ['tie', 'завязывать'],
      ]),
      puzzle('birthday-wishes', 'Подписать открытку ко дню рождения', [
        ['happy', 'счастливый'], ['birthday', 'день рождения'], ['dear', 'дорогой'],
        ['wish', 'пожелание'], ['love', 'любовь'], ['friend', 'друг'],
        ['party', 'вечеринка'],
      ]),
    ] },
  ] },
  { id: 'playtime', level: 'A1', title: 'Время играть', modules: [
    { id: 'toy-shelf', title: 'Полка с игрушками', bookChapters: [3, 5], puzzles: [
      puzzle('toy-box', 'Убрать игрушки в коробку', [
        ['doll', 'кукла'], ['train', 'игрушечный поезд'], ['robot', 'робот'],
        ['bear', 'медведь'], ['kite', 'воздушный змей'], ['plane', 'самолётик'],
        ['boat', 'кораблик'], ['truck', 'грузовик'],
      ]),
      puzzle('block-city', 'Построить город из кубиков', [
        ['block', 'кубик'], ['tower', 'башня'], ['bridge', 'мост'],
        ['road', 'дорога'], ['house', 'дом'],
      ]),
    ] },
    { id: 'playground', title: 'Игры во дворе', bookChapters: [6, 7], puzzles: [
      puzzle('playground-rides', 'Выбрать занятие на площадке', [
        ['swing', 'качели'], ['slide', 'горка'], ['sand', 'песок'],
        ['bucket', 'ведёрко'], ['climb', 'лазить'],
      ]),
      puzzle('ball-game', 'Поиграть с друзьями в мяч', [
        ['throw', 'бросать'], ['catch', 'ловить'], ['kick', 'пинать'],
        ['pass', 'передавать мяч'], ['roll', 'катить'], ['bounce', 'ударять мяч о землю'],
        ['ball', 'мяч'], ['jump', 'прыгать'],
      ]),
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
  { id: 'flight', level: 'A2', title: 'Путешествие на самолёте', modules: [
    { id: 'departures', title: 'До вылета', bookChapters: [11, 14], puzzles: [
      puzzle('airport-checkin', 'Сдать багаж на стойке', [
        ['passport', 'паспорт'], ['luggage', 'багаж'], ['weight', 'вес'],
        ['ticket', 'билет'], ['weigh', 'взвешивать'], ['seat', 'место'],
      ]),
      puzzle('boarding-gate', 'Найти свой выход на посадку', [
        ['flight', 'рейс'], ['screen', 'экран'], ['boarding', 'посадка'],
        ['number', 'номер'], ['gate', 'выход на посадку'], ['depart', 'отправляться'],
      ]),
    ] },
    { id: 'arrivals', title: 'После посадки', bookChapters: [12, 13], puzzles: [
      puzzle('baggage-belt', 'Узнать свой чемодан на ленте', [
        ['suitcase', 'чемодан'], ['handle', 'ручка чемодана'], ['wheel', 'колесо'],
        ['belt', 'багажная лента'], ['tag', 'бирка'], ['lock', 'замок'],
        ['colour', 'цвет'],
      ]),
      puzzle('airport-pickup', 'Встретиться в зале прилёта', [
        ['arrival', 'прибытие'], ['exit', 'выход'], ['sign', 'табличка'],
        ['driver', 'водитель'], ['meet', 'встречать'], ['wait', 'ждать'],
        ['message', 'сообщение'],
      ]),
    ] },
  ] },
  { id: 'day-at-museum', level: 'A2', title: 'День в музее', modules: [
    { id: 'museum-visit', title: 'Посещение музея', bookChapters: [10, 11], puzzles: [
      puzzle('museum-ticket', 'Выбрать музейный билет', [
        ['adult', 'взрослый'], ['child', 'ребёнок'], ['student', 'студент'],
        ['entry', 'вход'], ['price', 'цена'], ['free', 'бесплатный'],
        ['group', 'группа'],
      ]),
      puzzle('museum-map', 'Найти нужный зал', [
        ['floor', 'этаж'], ['stairs', 'лестница'], ['lift', 'лифт'],
        ['hall', 'зал'], ['gallery', 'галерея'], ['shop', 'магазин'],
        ['toilet', 'туалет'],
      ]),
    ] },
    { id: 'exhibits', title: 'Экспонаты', bookChapters: [10, 12], puzzles: [
      puzzle('art-gallery', 'Рассмотреть картину в галерее', [
        ['painting', 'картина'], ['artist', 'художник'], ['frame', 'рама'],
        ['portrait', 'портрет'], ['brush', 'кисть'], ['wall', 'стена'],
      ]),
      puzzle('old-objects', 'Узнать предметы из прошлого', [
        ['coin', 'монета'], ['pot', 'горшок'], ['ring', 'кольцо'],
        ['comb', 'гребень'], ['lamp', 'лампа'], ['mirror', 'зеркало'],
      ]),
    ] },
  ] },
  { id: 'weekend-sports', level: 'A2', title: 'Спортивные выходные', modules: [
    { id: 'pool', title: 'В бассейне', bookChapters: [11, 14], puzzles: [
      puzzle('pool-bag', 'Собрать сумку для бассейна', [
        ['towel', 'полотенце'], ['goggles', 'очки для плавания'], ['soap', 'мыло'],
        ['swimsuit', 'купальник'], ['comb', 'расчёска'], ['slippers', 'тапочки'],
      ]),
      puzzle('swim-lesson', 'Понять тренера по плаванию', [
        ['kick', 'работать ногами'], ['float', 'держаться на воде'], ['turn', 'поворачивать'],
        ['swim', 'плыть'], ['slow', 'медленный'], ['fast', 'быстрый'],
      ]),
    ] },
    { id: 'match-day', title: 'День матча', bookChapters: [11, 12], puzzles: [
      puzzle('football-kit', 'Подготовиться к футбольному матчу', [
        ['ball', 'мяч'], ['boots', 'бутсы'], ['shirt', 'футболка'],
        ['team', 'команда'], ['kit', 'форма'], ['goal', 'ворота'],
      ]),
      puzzle('stadium-seats', 'Найти место на стадионе', [
        ['stand', 'трибуна'], ['row', 'ряд'], ['seat', 'место'],
        ['section', 'сектор'], ['ticket', 'билет'], ['number', 'номер'],
        ['crowd', 'толпа'],
      ]),
    ] },
  ] },
  { id: 'cinema-visit', level: 'A2', title: 'Поход в кино', modules: [
    { id: 'film-choice', title: 'Выбор фильма', bookChapters: [10, 11], puzzles: [
      puzzle('choose-genre', 'Выбрать фильм по жанру', [
        ['comedy', 'комедия'], ['drama', 'драма'], ['action', 'боевик'],
        ['cartoon', 'мультфильм'], ['crime', 'криминальный жанр'], ['fantasy', 'фэнтези'],
      ]),
      puzzle('read-showtimes', 'Выбрать сеанс в афише', [
        ['showing', 'сеанс'], ['start', 'начало'], ['early', 'ранний'],
        ['late', 'поздний'], ['midnight', 'полночь'], ['tonight', 'сегодня вечером'],
      ]),
    ] },
    { id: 'cinema-hall', title: 'В кинозале', bookChapters: [9, 14], puzzles: [
      puzzle('cinema-snacks', 'Заказать перекус перед сеансом', [
        ['popcorn', 'попкорн'], ['sweet', 'сладкий'], ['salty', 'солёный'],
        ['drink', 'напиток'], ['cup', 'стаканчик'],
      ]),
      puzzle('cinema-seats', 'Найти своё кресло в темноте', [
        ['row', 'ряд'], ['aisle', 'проход'], ['seat', 'кресло'],
        ['screen', 'экран'], ['front', 'передняя часть'], ['middle', 'середина'],
        ['balcony', 'балкон'],
      ]),
    ] },
  ] },
  { id: 'camping-trip', level: 'A2', title: 'Ночь в кемпинге', modules: [
    { id: 'pitch-tent', title: 'Палаточный лагерь', bookChapters: [11, 14], puzzles: [
      puzzle('tent-parts', 'Поставить палатку вдвоём', [
        ['tent', 'палатка'], ['pole', 'дуга палатки'], ['peg', 'колышек'],
        ['rope', 'верёвка'], ['ground', 'земля'], ['door', 'вход'],
      ]),
      puzzle('sleep-outdoors', 'Приготовить спальное место', [
        ['pillow', 'подушка'], ['mat', 'коврик'], ['torch', 'фонарик'],
        ['warm', 'тёплый'], ['dry', 'сухой'], ['soft', 'мягкий'],
      ]),
    ] },
    { id: 'campsite-day', title: 'День в лагере', bookChapters: [9, 12], puzzles: [
      puzzle('camp-breakfast', 'Сварить завтрак на горелке', [
        ['stove', 'горелка'], ['kettle', 'чайник'], ['oats', 'овсяные хлопья'],
        ['boil', 'кипятить'], ['mug', 'кружка'], ['pan', 'сковорода'],
      ]),
      puzzle('pack-up-camp', 'Собрать лагерь перед отъездом', [
        ['fold', 'складывать'], ['roll', 'сворачивать'], ['empty', 'опорожнять'],
        ['pack', 'упаковывать'], ['clean', 'чистить'], ['bag', 'сумка'],
      ]),
    ] },
  ] },
  { id: 'at-the-post-office', level: 'A2', title: 'На почте', modules: [
    { id: 'send-mail', title: 'Отправка писем', bookChapters: [9, 11], puzzles: [
      puzzle('address-envelope', 'Подписать конверт для письма', [
        ['address', 'адрес'], ['postcode', 'почтовый индекс'], ['street', 'улица'],
        ['town', 'город'], ['name', 'имя'], ['country', 'страна'],
      ]),
      puzzle('mail-postcard', 'Отправить открытку из отпуска', [
        ['postcard', 'почтовая открытка'], ['stamp', 'марка'], ['postbox', 'почтовый ящик'],
        ['write', 'писать'], ['send', 'отправлять'], ['picture', 'картинка'],
      ]),
    ] },
    { id: 'parcel-desk', title: 'Посылки', bookChapters: [10, 13], puzzles: [
      puzzle('pack-parcel', 'Упаковать посылку у стойки', [
        ['parcel', 'посылка'], ['tape', 'скотч'], ['weigh', 'взвешивать'],
        ['label', 'этикетка'], ['wrap', 'заворачивать'], ['weight', 'вес'],
        ['string', 'бечёвка'],
      ]),
      puzzle('collect-parcel', 'Получить посылку по извещению', [
        ['collect', 'забирать'], ['counter', 'стойка'], ['code', 'код'],
        ['sign', 'расписываться'], ['show', 'показывать'], ['queue', 'очередь'],
        ['ready', 'готовый'],
      ]),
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
  { id: 'renting-home', level: 'B1', title: 'Аренда квартиры', modules: [
    { id: 'viewing', title: 'Осмотр квартиры', bookChapters: [15, 16], puzzles: [
      puzzle('flat-listing', 'Прочитать объявление об аренде', [
        ['furnished', 'меблированный'], ['rent', 'арендная плата'], ['deposit', 'залог'],
        ['balcony', 'балкон'], ['central', 'в центре'], ['available', 'свободный'],
        ['shared', 'общий'],
      ]),
      puzzle('inspect-flat', 'Осмотреть квартиру с хозяином', [
        ['heating', 'отопление'], ['socket', 'розетка'], ['tap', 'кран'],
        ['leak', 'протечка'], ['lock', 'замок'], ['ceiling', 'потолок'],
        ['floor', 'пол'],
      ]),
    ] },
    { id: 'moving', title: 'Переезд', bookChapters: [17, 18], puzzles: [
      puzzle('moving-boxes', 'Погрузить вещи в фургон', [
        ['lift', 'поднимать'], ['carry', 'нести'], ['load', 'грузить'],
        ['stack', 'складывать стопкой'], ['steady', 'придерживать груз'], ['secure', 'закреплять груз'],
        ['unload', 'разгружать'],
      ]),
      puzzle('handover-keys', 'Принять квартиру и ключи', [
        ['landlord', 'арендодатель'], ['tenant', 'арендатор'], ['meter', 'счётчик'],
        ['keys', 'ключи'], ['inventory', 'опись'], ['sign', 'подписывать'],
      ]),
    ] },
  ] },
  { id: 'eating-out', level: 'B1', title: 'В ресторане', modules: [
    { id: 'ordering-meal', title: 'Выбор блюда', bookChapters: [15, 16], puzzles: [
      puzzle('dietary-needs', 'Уточнить состав блюда', [
        ['ingredient', 'ингредиент'], ['dairy', 'молочные продукты'], ['nuts', 'орехи'],
        ['allergy', 'аллергия'], ['avoid', 'избегать'], ['wheat', 'пшеница'],
      ]),
      puzzle('order-dinner', 'Заказать ужин из нескольких блюд', [
        ['starter', 'закуска'], ['main', 'основное блюдо'], ['dessert', 'десерт'],
        ['side', 'гарнир'], ['special', 'фирменное блюдо'], ['portion', 'порция'],
      ]),
    ] },
    { id: 'table-service', title: 'Обслуживание за столом', bookChapters: [18, 19], puzzles: [
      puzzle('wrong-order', 'Объяснить, что перепутали заказ', [
        ['ordered', 'заказал'], ['missing', 'отсутствующий'], ['instead', 'вместо'],
        ['wrong', 'ошибочный'], ['waiter', 'официант'], ['cold', 'холодный'],
      ]),
      puzzle('split-bill', 'Разделить счёт с друзьями', [
        ['split', 'разделять'], ['share', 'доля'], ['charge', 'сбор'],
        ['tip', 'чаевые'], ['total', 'итого'], ['separate', 'отдельный'],
        ['each', 'каждый'],
      ]),
    ] },
  ] },
  { id: 'volunteering', level: 'B1', title: 'Волонтёрский день', modules: [
    { id: 'event-team', title: 'Команда мероприятия', bookChapters: [15, 17], puzzles: [
      puzzle('assign-roles', 'Распределить роли на ярмарке', [
        ['volunteer', 'волонтёр'], ['organiser', 'организатор'], ['shift', 'смена'],
        ['welcome', 'встречать гостей'], ['collect', 'собирать'], ['donate', 'жертвовать'],
        ['helper', 'помощник'],
      ]),
      puzzle('event-supplies', 'Подготовить площадку для ярмарки', [
        ['banner', 'баннер'], ['stall', 'прилавок'], ['poster', 'афиша'],
        ['table', 'стол'], ['notice', 'объявление'], ['rope', 'верёвка'],
        ['hang', 'вешать'],
      ]),
    ] },
    { id: 'cleanup', title: 'Уборка в парке', bookChapters: [16, 18], puzzles: [
      puzzle('park-cleanup', 'Выдать инвентарь для уборки', [
        ['gloves', 'перчатки'], ['tongs', 'щипцы'], ['sack', 'мешок'],
        ['broom', 'метла'], ['brush', 'щётка'],
      ]),
      puzzle('sort-waste', 'Разложить находки по контейнерам', [
        ['plastic', 'пластик'], ['metal', 'металл'], ['glass', 'стекло'],
        ['cardboard', 'картон'], ['bottle', 'бутылка'], ['foil', 'фольга'],
      ]),
    ] },
  ] },
  { id: 'photo-walk', level: 'B1', title: 'Фотопрогулка', modules: [
    { id: 'framing', title: 'В поисках кадра', bookChapters: [15, 17], puzzles: [
      puzzle('frame-shot', 'Выбрать ракурс для снимка', [
        ['angle', 'ракурс'], ['frame', 'кадр'], ['subject', 'объект съёмки'],
        ['distance', 'расстояние'], ['background', 'задний план'], ['position', 'положение'],
        ['detail', 'деталь'],
      ]),
      puzzle('follow-light', 'Найти свет для портрета', [
        ['shade', 'тень'], ['sunlight', 'солнечный свет'], ['shadow', 'отбрасываемая тень'],
        ['bright', 'яркий'], ['soft', 'мягкий'], ['reflect', 'отражать'],
      ]),
    ] },
    { id: 'photo-album', title: 'Снимки после прогулки', bookChapters: [17, 18], puzzles: [
      puzzle('edit-picture', 'Подправить фотографию в редакторе', [
        ['crop', 'обрезать'], ['rotate', 'поворачивать'], ['sharpen', 'добавлять резкость'],
        ['undo', 'отменять правку'], ['save', 'сохранять'],
      ]),
      puzzle('share-album', 'Отправить друзьям подборку снимков', [
        ['album', 'альбом'], ['caption', 'подпись к фото'], ['upload', 'загружать'],
        ['folder', 'папка'], ['private', 'закрытый'], ['share', 'делиться'],
      ]),
    ] },
  ] },
  { id: 'cycling-tour', level: 'B1', title: 'Велопоездка', modules: [
    { id: 'prepare-ride', title: 'Подготовка велосипеда', bookChapters: [15, 16], puzzles: [
      puzzle('bike-check', 'Проверить велосипед перед поездкой', [
        ['tyre', 'шина'], ['brake', 'тормоз'], ['chain', 'цепь'],
        ['pedal', 'педаль'], ['saddle', 'седло'],
      ]),
      puzzle('choose-route', 'Сравнить два веломаршрута', [
        ['route', 'маршрут'], ['slope', 'склон'], ['surface', 'покрытие дороги'],
        ['distance', 'расстояние'], ['flat', 'ровный'], ['traffic', 'движение транспорта'],
      ]),
    ] },
    { id: 'roadside-stop', title: 'Остановка в пути', bookChapters: [16, 18], puzzles: [
      puzzle('flat-tyre', 'Объяснить мастеру, что спустило колесо', [
        ['puncture', 'прокол'], ['tube', 'камера'], ['pump', 'насос'],
        ['valve', 'вентиль'], ['patch', 'заплатка'], ['hole', 'отверстие'],
        ['repair', 'ремонтировать'],
      ]),
      puzzle('ride-break', 'Договориться, где передохнуть', [
        ['break', 'перерыв'], ['bench', 'скамейка'], ['refill', 'наполнять снова'],
        ['snack', 'перекус'], ['rest', 'отдыхать'],
      ]),
    ] },
  ] },
  { id: 'library-club', level: 'B1', title: 'Книжный клуб', modules: [
    { id: 'borrow-book', title: 'Книга из библиотеки', bookChapters: [15, 19], puzzles: [
      puzzle('find-on-shelf', 'Найти книгу по каталогу', [
        ['catalogue', 'каталог'], ['author', 'автор'], ['title', 'название'],
        ['shelf', 'полка'], ['edition', 'издание'], ['copy', 'экземпляр'],
      ]),
      puzzle('library-loan', 'Продлить срок возврата книги', [
        ['borrow', 'брать на время'], ['renew', 'продлевать'], ['overdue', 'просроченный'],
        ['fine', 'штраф'], ['reserve', 'бронировать'], ['loan', 'выдача на дом'],
        ['due', 'подлежащий возврату'],
      ]),
    ] },
    { id: 'readers-circle', title: 'Встреча читателей', bookChapters: [19, 20], puzzles: [
      puzzle('retell-plot', 'Пересказать сюжет без спойлеров', [
        ['plot', 'сюжет'], ['setting', 'место и время действия'], ['character', 'персонаж'],
        ['ending', 'концовка'], ['scene', 'сцена'], ['twist', 'неожиданный поворот'],
      ]),
      puzzle('recommend-read', 'Посоветовать книгу участнику клуба', [
        ['gripping', 'захватывающий'], ['moving', 'трогательный'], ['funny', 'забавный'],
        ['style', 'стиль'], ['humour', 'юмор'], ['reader', 'читатель'],
      ]),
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
  { id: 'the-newsroom', level: 'B2', title: 'Работа редакции', modules: [
    { id: 'reporting', title: 'Репортаж с места событий', bookChapters: [21, 22], puzzles: [
      puzzle('interview-witness', 'Взять интервью у очевидца', [
        ['eyewitness', 'очевидец'], ['account', 'рассказ свидетеля'], ['recall', 'вспоминать'],
        ['sequence', 'последовательность'], ['quote', 'цитата'], ['detail', 'подробность'],
        ['observe', 'наблюдать'],
      ]),
      puzzle('report-from-scene', 'Описать обстановку на месте события', [
        ['scene', 'место события'], ['onlooker', 'наблюдатель'], ['surroundings', 'окружение'],
        ['landmark', 'ориентир'], ['nearby', 'поблизости'], ['atmosphere', 'атмосфера'],
      ]),
    ] },
    { id: 'editing', title: 'Выпуск материала', bookChapters: [25, 28], puzzles: [
      puzzle('edit-copy', 'Отредактировать текст перед выпуском', [
        ['revise', 'перерабатывать'], ['omit', 'опускать'], ['redundant', 'избыточный'],
        ['paragraph', 'абзац'], ['coherent', 'связный'], ['proofread', 'вычитывать'],
        ['edit', 'редактировать'],
      ]),
      puzzle('write-headline', 'Подобрать точный заголовок', [
        ['headline', 'заголовок'], ['angle', 'ракурс подачи'], ['concise', 'лаконичный'],
        ['wording', 'формулировка'], ['mislead', 'вводить в заблуждение'], ['emphasis', 'акцент'],
        ['capture', 'передавать суть'],
      ]),
      puzzle('issue-correction', 'Опубликовать исправление', [
        ['correction', 'исправление'], ['inaccurate', 'неточный'], ['retract', 'отзывать'],
        ['acknowledge', 'признавать'], ['apology', 'извинение'], ['clarification', 'уточнение'],
        ['update', 'обновление'],
      ]),
    ] },
  ] },
  { id: 'sustainable-city', level: 'B2', title: 'Город и экология', modules: [
    { id: 'urban-mobility', title: 'Городская мобильность', bookChapters: [23, 26], puzzles: [
      puzzle('cycle-network', 'Обсудить сеть велодорожек', [
        ['junction', 'перекрёсток'], ['accessible', 'доступный'], ['network', 'сеть'],
        ['congestion', 'дорожные заторы'], ['lane', 'полоса'], ['pedestrian', 'пешеход'],
      ]),
      puzzle('compare-transit', 'Сравнить проекты общественного транспорта', [
        ['capacity', 'вместимость'], ['frequency', 'частота движения'], ['coverage', 'охват'],
        ['reliability', 'надёжность'], ['emissions', 'выбросы'], ['fare', 'тариф'],
      ]),
    ] },
    { id: 'city-energy', title: 'Энергия для города', bookChapters: [24, 27], puzzles: [
      puzzle('energy-audit', 'Обсудить потери тепла в здании', [
        ['insulation', 'теплоизоляция'], ['glazing', 'остекление'], ['draught', 'сквозняк'],
        ['efficiency', 'эффективность'], ['consumption', 'потребление'], ['loss', 'потеря'],
      ]),
      puzzle('public-consultation', 'Собрать отзывы о ветропарке', [
        ['consultation', 'общественное обсуждение'], ['resident', 'местный житель'], ['impact', 'воздействие'],
        ['landscape', 'ландшафт'], ['objection', 'возражение'], ['noise', 'шум'],
      ]),
    ] },
  ] },
  { id: 'research-lab', level: 'B2', title: 'Исследовательская лаборатория', modules: [
    { id: 'experiment', title: 'Планирование эксперимента', bookChapters: [23, 24], puzzles: [
      puzzle('test-hypothesis', 'Сформулировать проверяемую гипотезу', [
        ['hypothesis', 'гипотеза'], ['variable', 'переменная'], ['predict', 'предсказывать'],
        ['control', 'контрольное условие'], ['replicate', 'воспроизводить'], ['testable', 'проверяемый'],
      ]),
      puzzle('select-sample', 'Обосновать выбор участников', [
        ['sample', 'выборка'], ['random', 'случайный'], ['selection', 'отбор'],
        ['recruit', 'набирать участников'], ['criteria', 'критерии'], ['exclude', 'исключать'],
        ['subset', 'подмножество'],
      ]),
    ] },
    { id: 'research-report', title: 'Отчёт о результатах', bookChapters: [25, 28], puzzles: [
      puzzle('read-data', 'Описать результаты на графике', [
        ['trend', 'тенденция'], ['fluctuate', 'колебаться'], ['decline', 'снижение'],
        ['peak', 'пиковое значение'], ['outlier', 'выброс в данных'], ['axis', 'ось'],
      ]),
      puzzle('discuss-limits', 'Объяснить ограничения исследования', [
        ['limitation', 'ограничение'], ['uncertainty', 'неопределённость'], ['assumption', 'допущение'],
        ['interpret', 'интерпретировать'], ['scope', 'пределы исследования'], ['bias', 'систематическое смещение'],
      ]),
    ] },
  ] },
  { id: 'podcast-studio', level: 'B2', title: 'Запись подкаста', modules: [
    { id: 'podcast-outline', title: 'Подготовка выпуска', bookChapters: [21, 25], puzzles: [
      puzzle('pitch-episode', 'Предложить тему выпуска', [
        ['pitch', 'кратко представлять идею'], ['angle', 'ракурс подачи'], ['audience', 'аудитория'],
        ['relevance', 'актуальность'], ['outline', 'план'], ['approach', 'подход'],
        ['purpose', 'цель'],
      ]),
      puzzle('plan-interview', 'Выстроить разговор с гостем', [
        ['prompt', 'подсказка для ответа'], ['elaborate', 'развивать мысль'], ['clarify', 'уточнять'],
        ['transition', 'переход'], ['rapport', 'взаимопонимание'], ['probe', 'расспрашивать подробнее'],
        ['pause', 'пауза'],
      ]),
    ] },
    { id: 'podcast-production', title: 'Звук и монтаж', bookChapters: [22, 27], puzzles: [
      puzzle('check-recording', 'Проверить звук перед записью', [
        ['microphone', 'микрофон'], ['distortion', 'искажение звука'], ['echo', 'эхо'],
        ['input', 'звуковой вход'], ['monitor', 'контролировать звук'],
      ]),
      puzzle('edit-episode', 'Смонтировать выпуск перед публикацией', [
        ['trim', 'подрезать запись'], ['segment', 'фрагмент'], ['overlap', 'наложение'],
        ['fade', 'плавное затухание'], ['sequence', 'последовательность'], ['splice', 'склеивать фрагменты'],
      ]),
    ] },
  ] },
  { id: 'accessible-services', level: 'B2', title: 'Доступность цифровых сервисов', modules: [
    { id: 'accessible-content', title: 'Текст и изображение', bookChapters: [24, 25], puzzles: [
      puzzle('image-description', 'Написать описание изображения для незрячего читателя', [
        ['description', 'описание'], ['context', 'контекст'], ['convey', 'передавать смысл'],
        ['decorative', 'декоративный'], ['relevant', 'относящийся к делу'], ['concise', 'краткий'],
      ]),
      puzzle('readable-form', 'Сделать форму удобной для чтения', [
        ['contrast', 'контраст'], ['legible', 'разборчивый'], ['spacing', 'интервал'],
        ['instruction', 'указание'], ['consistent', 'единообразный'], ['layout', 'компоновка'],
      ]),
    ] },
    { id: 'usability-study', title: 'Проверка удобства сервиса', bookChapters: [23, 28], puzzles: [
      puzzle('keyboard-navigation', 'Проверить навигацию с клавиатуры', [
        ['focus', 'фокус ввода'], ['shortcut', 'сочетание клавиш'], ['sequence', 'порядок переходов'],
        ['activate', 'активировать'], ['visible', 'видимый'], ['skip', 'пропускать'],
        ['indicator', 'индикатор'],
      ]),
      puzzle('usability-feedback', 'Записать наблюдения после теста с пользователем', [
        ['participant', 'участник'], ['obstacle', 'препятствие'], ['hesitate', 'колебаться'],
        ['observe', 'наблюдать'], ['feedback', 'обратная связь'], ['priority', 'приоритет'],
        ['recommendation', 'рекомендация'],
      ]),
    ] },
  ] },
  { id: 'literary-translation', level: 'B2', title: 'Художественный перевод', modules: [
    { id: 'meaning-in-context', title: 'Смысл в контексте', bookChapters: [25, 27], puzzles: [
      puzzle('choose-equivalent', 'Выбрать перевод многозначного слова', [
        ['ambiguity', 'неоднозначность'], ['context', 'контекст'], ['nuance', 'оттенок смысла'],
        ['literal', 'буквальный'], ['render', 'передавать при переводе'], ['sense', 'значение'],
        ['interpret', 'истолковывать'],
      ]),
      puzzle('translate-idiom', 'Подобрать аналог идиомы', [
        ['idiom', 'идиома'], ['figurative', 'переносный'], ['expression', 'выражение'],
        ['meaning', 'значение'], ['substitute', 'заменять'], ['imagery', 'образность'],
      ]),
    ] },
    { id: 'authors-voice', title: 'Голос автора', bookChapters: [26, 28], puzzles: [
      puzzle('dialogue-register', 'Передать стиль речи персонажа', [
        ['register', 'речевой регистр'], ['formal', 'официальный'], ['dialect', 'диалект'],
        ['tone', 'тон'], ['accent', 'акцент'], ['slang', 'сленг'],
      ]),
      puzzle('poem-revision', 'Сверить ритм и звучание стихотворения', [
        ['rhythm', 'ритм'], ['rhyme', 'рифма'], ['syllable', 'слог'],
        ['stress', 'ударение'], ['verse', 'стих'], ['stanza', 'строфа'],
      ]),
    ] },
  ] },

  ...[expansion, shoppingExpansion, travelExpansion, diningExpansion, householdExpansion, workStudyExpansion, leisureExpansion, healthExpansion, moneyExpansion, newsExpansion, introductionsExpansion, housingExpansion, storyExpansion, weatherExpansion, digitalExpansion, environmentExpansion, cookingExpansion, sportsExpansion, postalExpansion, cultureExpansion, musicExpansion, repairsExpansion, gardenExpansion, clothingExpansion, transitExpansion, readingExpansion, museumExpansion, spaceExpansion, photographyExpansion, hikingExpansion, coastExpansion, bakingExpansion, communityExpansion, researchExpansion, sleepExpansion, cyclingExpansion, theatreExpansion, geologyExpansion, sewingExpansion, mathsExpansion, tasteExpansion, soundExpansion, gesturesExpansion, textureExpansion, lightExpansion, motionExpansion, sizeExpansion, matterExpansion, birdsExpansion, insectsExpansion, treesExpansion, mammalsExpansion, marineExpansion, reptilesExpansion, farmExpansion, orchardExpansion, riversExpansion, mountainsExpansion, desertsExpansion, polarExpansion, energyExpansion, fireExpansion, grainsExpansion, nutsExpansion, dairyExpansion].flatMap(pack => pack.chapters.map(chapter => ({ ...chapter, level: chapter.level as StudyLevel,
    modules: chapter.modules.map(module => ({ ...module,
      puzzles: module.puzzles.map(game => ({ id: game.id, title: game.title,
        words: game.words.map(ref => {
          const sense = pack.senses.find(item => item.id === ref.sense)!;
          return { id: ref.id, text: sense.text, ru: sense.ru };
        }),
      })),
    })),
  }))),
];

export const fillwordModules = fillwordChapters.flatMap(chapter => chapter.modules);
export const fillwordPuzzles = fillwordModules.flatMap(module => module.puzzles);
