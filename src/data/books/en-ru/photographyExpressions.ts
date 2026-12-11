import type { ExpressionTopic } from './expressions';

// Original teaching material; editorial references: docs/photography-content-20261211.md.
export const photographyTopics: ExpressionTopic[] = [
  {
    id: 'photo-technique',
    chapter: 'en-24',
    title: 'Фотография: резкость, свет и просьбы при съёмке',
    body: 'Тема продолжает «Фотопрогулку»: знакомые frame, subject, background, crop и caption не дублируются. Camera — фотоаппарат или камера; lens — объектив камеры, а также отдельная линза в зависимости от контекста. Tripod — штатив на трёх опорах; он помогает удерживать камеру неподвижно, но не останавливает движение объекта. Shutter — затвор камеры; shutter speed — выдержка, время экспонирования. Aperture — отверстие объектива, регулируемое диафрагмой; a wider aperture пропускает больше света при прочих равных условиях. Flash — фотовспышка: turn the flash off — выключить вспышку. Здесь shutter не оконная ставня, а flash не внезапная мысль.\n\nExposure — экспозиция в фотографии, связанная с количеством света, полученным плёнкой или сенсором; её определяют освещение, диафрагма и время экспонирования. Long exposure — длительное экспонирование, а не долгое редактирование снимка. Focus в этой теме — фокус, резкость изображения, не фокус ввода с клавиатуры. Foreground — передний план, background — задний: in the foreground / in the background. Snapshot — обычно любительский, неформальный снимок. Blurry — размытый, нечёткий: причина может быть в неверной фокусировке или движении. Silhouette — силуэт, тёмный контур объекта на более светлом фоне. Такие специальные слова — дополнительная лексика по интересам, а не обязательный список B1.\n\nTake a photo — сделать фотографию; также естественны take a photograph / take a picture. Прошедшая форма — took a photo, а не made a photo. Hold still — не двигаться, сохранять неподвижность; still здесь не «всё ещё». Для вежливой просьбы подойдёт Could you hold still for a moment, please? После could нужна начальная форма без to. In focus — в фокусе, с чёткими деталями; out of focus — не в фокусе, с размытыми деталями из-за фокусировки. Оба сочетания без артикля. Не всякое blurry фото обязательно out of focus: движение камеры или объекта тоже может размыть изображение.\n\nFocus on something — сфокусироваться на чём-либо: focus on the eyes / focus on them. Предлог on вводит объект; части не переставляют в focus them on. С камерой это фокусировка, а в focus on the task — внимание к задаче. В конструкции focus the camera on the eyes объект camera стоит перед on, но это уже другая схема. Знакомые zoom in / zoom out меняют масштаб: приближение не гарантирует резкость. Get the picture — разговорная идиома «понять суть, разобраться»: Now I get the picture. Нейтрально: Now I understand. Она не означает «сфотографировать»; для этого нужно take a photo. У идиомы возможна прошедшая форма got the picture. Вопрос Do you get the picture? иногда звучит резко, поэтому при объяснении лучше нейтральное Is that clear?',
    items: [
      {
        id: 'expression-photo-take-photo', text: 'take a photo', ru: 'сделать фотографию',
        example: ['Could you take a photo of us by the fountain?', 'Не могли бы вы сфотографировать нас у фонтана?'],
        note: 'Take a photo of someone — сфотографировать кого-либо. Take a picture / take a photograph также естественны; прошедшая форма took.',
        prompt: 'Could you ___ a photo of us? — Не могли бы вы нас сфотографировать? Впишите глагол из take a photo.',
        answers: ['take'],
      },
      {
        id: 'expression-photo-hold-still', text: 'hold still', ru: 'не двигаться; сохранять неподвижность',
        example: ['Could you hold still for a moment, please?', 'Не могли бы вы на мгновение замереть, пожалуйста?'],
        note: 'Hold still просит человека не двигаться. Still здесь означает неподвижность, а не «всё ещё». После could используется hold без to.',
        prompt: 'Could you hold ___ for a moment? — Не двигайтесь мгновение; дополните hold still.',
        answers: ['still'],
      },
      {
        id: 'expression-photo-in-focus', text: 'in focus', ru: 'в фокусе; с чёткими деталями',
        example: ['Her eyes are in focus, but the background is blurred.', 'Её глаза в фокусе, а задний план размыт.'],
        note: 'In focus описывает резкость при правильной фокусировке. Артикль не нужен. Резкий передний план и размытый фон могут быть задумкой фотографа.',
        prompt: 'Her eyes are ___ focus. — Её глаза в фокусе; впишите предлог.',
        answers: ['in'],
      },
      {
        id: 'expression-photo-out-focus', text: 'out of focus', ru: 'не в фокусе; нечёткий из-за фокусировки',
        example: ['The portrait is out of focus because I focused on the wall.', 'Портрет не в фокусе, потому что я сфокусировался на стене.'],
        note: 'Out of focus относится к фокусировке. Более общее blurry не называет причину: нечёткость также бывает из-за движения.',
        prompt: 'The portrait is out ___ focus. — Портрет не в фокусе; дополните out of focus.',
        answers: ['of'],
      },
      {
        id: 'expression-photo-focus-on', text: 'focus on', ru: 'сфокусироваться на; сосредоточиться на',
        example: ['Focus on the eyes before you take the photo.', 'Сфокусируйтесь на глазах, прежде чем сделать снимок.'],
        note: 'Focus on the eyes / focus on them: объект идёт после on. В другом контексте focus on the task означает сосредоточиться на задаче.',
        prompt: 'Focus ___ the eyes. — Сфокусируйтесь на глазах; впишите предлог.',
        answers: ['on'],
      },
      {
        id: 'expression-photo-get-picture', text: 'get the picture', ru: 'понять суть; разобраться',
        example: ['Now I get the picture: the tripod keeps the camera steady.', 'Теперь я понял: штатив удерживает камеру неподвижно.'],
        note: 'Разговорное get the picture означает understand, а не take a photo. Вопрос Do you get the picture? может звучать резко; нейтральнее Is that clear?',
        prompt: 'Now I get the ___. — Теперь я понял суть; дополните get the picture.',
        answers: ['picture'],
      },
    ],
    rolePlay: {
      title: 'Диалог: портрет у окна',
      task: 'Прочитайте разговор по ролям. В своей версии замените место съёмки, вежливо попросите человека замереть и уточните, что должно быть в фокусе. Завершите get the picture или нейтральным Now I understand. Это самостоятельная речевая практика без автоматической оценки произношения.',
      dialogue: [
        ['Mira: Could you take a photo of me by the window?', 'Мира: Не мог бы ты сфотографировать меня у окна?'],
        ['Sam: Of course. Could you hold still for a moment, please?', 'Сэм: Конечно. Не могла бы ты на мгновение замереть, пожалуйста?'],
        ['Mira: The last portrait was out of focus. Can you focus on my eyes this time?', 'Мира: Прошлый портрет был не в фокусе. Можешь в этот раз сфокусироваться на моих глазах?'],
        ['Sam: Yes. Your eyes are in focus now. The background is blurred, and that is intentional.', 'Сэм: Да. Теперь твои глаза в фокусе. Задний план размыт, и это сделано намеренно.'],
        ['Mira: Now I get the picture. A blurred background does not always mean a bad photo.', 'Мира: Теперь я поняла. Размытый задний план не всегда означает плохую фотографию.'],
        ['Sam: Exactly. I will take another photo with the flash turned off.', 'Сэм: Именно. Я сделаю ещё один снимок с выключенной вспышкой.'],
      ],
    },
    situations: [
      {
        id: 'photo-picture-meaning', type: 'choice',
        prompt: 'В диалоге Мира говорит: Now I get the picture. Что она имеет в виду?',
        options: ['Теперь она поняла объяснение.', 'Теперь она фотографирует Сэма.', 'Теперь она скачала снимок.'],
        answer: 'Теперь она поняла объяснение.',
        explanation: 'Get the picture — разговорное «понять суть». Мира поняла, что размытый фон может быть намеренным. Сделать фотографию — take a photo.',
      },
      {
        id: 'photo-blur-context', type: 'choice',
        prompt: 'Камера была правильно сфокусирована, но дрогнула при съёмке. Как точнее описать результат и причину?',
        options: ['The photo is blurry because the camera moved.', 'The photo is out of focus because I focused on the wall.', 'The photo is in focus because I zoomed in.'],
        answer: 'The photo is blurry because the camera moved.',
        explanation: 'Blurry допускает размытие от движения. В условии фокусировка правильная, поэтому причина не в выборе стены. Zoom in сам по себе не гарантирует резкость.',
      },
      {
        id: 'photo-pronoun-position', type: 'choice',
        prompt: 'Замените the eyes местоимением в просьбе Focus on the eyes. Сохраните ту же конструкцию.',
        options: ['Focus them on.', 'Focus on them.', 'Focus on they.'],
        answer: 'Focus on them.',
        explanation: 'После предлога on нужно объектное местоимение them. В focus on something объект остаётся после on; иной порядок меняет конструкцию.',
      },
      {
        id: 'photo-request-order', type: 'order',
        prompt: 'Соберите вежливую просьбу «Не могли бы вы на мгновение замереть?» с Could you.',
        tokens: ['moment?', 'hold', 'Could', 'a', 'you', 'still', 'for'],
        answer: 'Could you hold still for a moment?',
        explanation: 'В просьбе Could you + начальная форма hold без to. Hold still — не двигаться; for a moment — на мгновение.',
      },
    ],
  },
];
