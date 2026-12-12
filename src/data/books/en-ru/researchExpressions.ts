import type { ExpressionTopic } from './expressions';

// Original teaching material; editorial references: docs/research-content-20261212.md.
export const researchTopics: ExpressionTopic[] = [
  {
    "id": "research-discovery",
    "chapter": "en-24",
    "title": "Исследования: от наблюдения к выводу",
    "body": "Research — исследование или исследовательская работа. В обычной учебной речи это неисчисляемое существительное: some research, do research into plant growth, не a research. Для отдельной работы можно сказать a study или a research project. Experiment — исчисляемый эксперимент: an experiment, two experiments. Исследование может включать несколько экспериментов, а может опираться на наблюдения без вмешательства. Laboratory — лаборатория; в разговоре часто lab. Microscope — микроскоп: look at a leaf through a microscope. Не всякое исследование проводится в лаборатории и не каждому нужен микроскоп.\n\nMethod — метод, способ выполнения работы: a method for measuring growth. Measure здесь — глагол «измерять»: measure the height in centimetres. Называйте и величину, и единицы измерения. Observation — наблюдение, а в записи исследователя — замеченный факт: record your observations. Сравните: The leaf is yellow — наблюдение; The plant needs more water — возможное объяснение, которое ещё надо проверить. Уже знакомые hypothesis, variable и sample полезны для повторения. Hypothesis — проверяемое предположение, variable — переменная, sample в исследовании может означать выборку; эти слова не добавляются повторно.\n\nFinding — выявленный факт или результат исследования; часто употребляется во множественном числе: the findings of the study. Discovery — открытие, обнаружение чего-то ранее неизвестного. Не каждый результат — новое открытие: повторная проверка может подтвердить прежнее наблюдение. Conclusion здесь — вывод после рассмотрения сведений, а не просто последний абзац текста. Analyse — анализировать: analyse the results; американское написание analyze также правильно. В филлворде этой темы используется британское analyse. Theory в научном контексте — система объяснений, а не обязательно непроверенная догадка. В повседневной речи I have a theory может означать предположение; значение определяется контекстом.\n\nCarry out — проводить или выполнять: carry out an experiment, carry out research. С существительным возможны carry out the experiment и carry the experiment out, а с местоимением — carry it out, не carry out it. В пассиве: The experiment was carried out twice — эксперимент провели дважды. Draw a conclusion — сделать вывод: draw a conclusion from the results. Формы draw — drew — drawn. Draw здесь не означает рисовать. Можно использовать множественное число draw conclusions; нейтральная альтернатива — reach a conclusion. Уже знакомое jump to conclusions предупреждает о поспешном выводе, но это отдельное выражение.\n\nShed light on — пролить свет на, помочь понять: The findings shed light on how the plants grow. Это не утверждение, что вопрос полностью решён. Формы shed — shed — shed; нейтрально: help explain. Break new ground — сделать нечто новое, открыть новое направление: The team's method broke new ground. Формы break — broke — broken. Выражение не означает буквально копать землю и не подходит к любой повторной проверке. Нейтрально: do something new. Обе идиомы — необязательное расширение для чтения и обсуждения, а не обязательная научная терминология.\n\nBy trial and error — методом проб и ошибок: We found a useful method by trial and error. Речь о нескольких попытках и обучении на ошибках, а не о случайном угадывании одного ответа. Также возможно through trial and error. Put something to the test — испытать, проверить, насколько хорошо что-либо работает: We put the new method to the test. Объект стоит после put: put it to the test; формы put — put — put. Фраза сама по себе не сообщает, прошёл ли метод проверку успешно.\n\nМини-отчёт можно построить так: вопрос → метод → наблюдение → осторожный вывод. Например: We wanted to compare plant growth. We measured the height every day. One plant grew faster. This may be linked to the amount of light. Последнее предложение обозначает возможную связь, а не доказывает её причину. Evidence в значении «доказательства, фактические данные» обычно неисчисляемо: some evidence, не an evidence. Это знакомое слово повторяется без новой карточки. Объясните, что вы действительно наблюдали, а что пока предполагаете. Тема — дополнительная практика B1/B2; специальные слова и идиомы можно изучать постепенно.",
    "items": [
      {
        "id": "expression-research-carry-out",
        "text": "carry out",
        "ru": "проводить; выполнять",
        "example": [
          "We carried out the experiment twice.",
          "Мы провели эксперимент дважды."
        ],
        "note": "Carry out an experiment/research. С местоимением: carry it out, не carry out it. Пассив: The experiment was carried out.",
        "prompt": "We carried ___ the experiment twice. — Дополните фразовый глагол «провели».",
        "answers": [
          "out"
        ]
      },
      {
        "id": "expression-research-draw-conclusion",
        "text": "draw a conclusion",
        "ru": "сделать вывод",
        "example": [
          "We cannot draw a conclusion from one observation.",
          "Мы не можем сделать вывод по одному наблюдению."
        ],
        "note": "Draw a conclusion from something; draw — drew — drawn. Также draw conclusions или reach a conclusion. Здесь draw не означает рисовать.",
        "prompt": "We cannot draw a ___ from one observation. — Впишите «вывод» в единственном числе.",
        "answers": [
          "conclusion"
        ]
      },
      {
        "id": "expression-research-shed-light",
        "text": "shed light on",
        "ru": "пролить свет на; помочь понять",
        "example": [
          "The findings shed light on how the plants grow.",
          "Результаты исследования помогают понять, как растут растения."
        ],
        "note": "Shed — shed — shed. Идиома не гарантирует полного объяснения. Нейтрально: help explain.",
        "prompt": "The findings shed light ___ how the plants grow. — Впишите предлог из идиомы.",
        "answers": [
          "on"
        ]
      },
      {
        "id": "expression-research-new-ground",
        "text": "break new ground",
        "ru": "открывать новое направление; делать нечто новое",
        "example": [
          "The team's method broke new ground.",
          "Метод команды открыл новое направление."
        ],
        "note": "Break — broke — broken. Здесь нет буквального копания земли; выражение подчёркивает новизну. Нейтрально: do something new.",
        "prompt": "The team broke new ___. — Команда открыла новое направление; дополните идиому.",
        "answers": [
          "ground"
        ]
      },
      {
        "id": "expression-research-trial-error",
        "text": "by trial and error",
        "ru": "методом проб и ошибок",
        "example": [
          "We found a useful method by trial and error.",
          "Мы нашли подходящий метод путём проб и ошибок."
        ],
        "note": "Несколько попыток с учётом ошибок. Также through trial and error. Это не утверждение, что первая попытка удалась.",
        "prompt": "We found a useful method by trial and ___. — Дополните «методом проб и ошибок».",
        "answers": [
          "error"
        ]
      },
      {
        "id": "expression-research-put-test",
        "text": "put something to the test",
        "ru": "испытать; проверить на практике",
        "example": [
          "We put the new method to the test.",
          "Мы проверили новый метод на практике."
        ],
        "note": "Put something/it to the test. Put — put — put. Успешный результат не подразумевается автоматически.",
        "prompt": "We put the new method to the ___. — Дополните выражение «проверили на практике».",
        "answers": [
          "test"
        ]
      }
    ],
    "rolePlay": {
      "title": "Диалог: обсуждаем опыт с растениями",
      "task": "Прочитайте разговор по ролям. В своей версии замените растения другим объектом наблюдения и назовите измеряемую величину. Используйте carry out, draw a conclusion и put something to the test. Отдельно сформулируйте наблюдение и возможное объяснение. Это самостоятельная речевая практика без автоматической оценки произношения.",
      "dialogue": [
        [
          "Maya: What research are you doing in the laboratory?",
          "Майя: Каким исследованием вы занимаетесь в лаборатории?"
        ],
        [
          "Leo: We are comparing plant growth. We carried out a small experiment last week.",
          "Лео: Мы сравниваем рост растений. На прошлой неделе мы провели небольшой эксперимент."
        ],
        [
          "Maya: How did you measure the growth?",
          "Майя: Как вы измеряли рост?"
        ],
        [
          "Leo: We measured the height in centimetres every day. One plant grew faster.",
          "Лео: Мы каждый день измеряли высоту в сантиметрах. Одно растение росло быстрее."
        ],
        [
          "Maya: Can we draw a conclusion about the cause from just those two plants?",
          "Майя: Можем ли мы сделать вывод о причине, изучив только эти два растения?"
        ],
        [
          "Leo: Not yet. We need more observations and a larger sample to put our idea to the test.",
          "Лео: Пока нет. Нам нужно больше наблюдений и более крупная выборка, чтобы проверить нашу идею."
        ]
      ]
    },
    "situations": [
      {
        "id": "research-countability",
        "type": "choice",
        "prompt": "Вы занимаетесь исследовательской работой о росте растений. Выберите нормативную фразу для обычной учебной речи.",
        "options": [
          "We are doing a research into plant growth.",
          "We are doing some research into plant growth.",
          "We are making an evidence about plant growth."
        ],
        "answer": "We are doing some research into plant growth.",
        "explanation": "Research здесь неисчисляемо: some research, без a. Для одной отдельной работы подходят a study или a research project. Evidence в этом значении тоже обычно неисчисляемо."
      },
      {
        "id": "research-observation-conclusion",
        "type": "choice",
        "prompt": "В опыте из диалога одно из двух растений росло быстрее. Какое утверждение точно отделяет наблюдение от пока не доказанной причины?",
        "options": [
          "The experiment proves that light is the only cause.",
          "Both plants grew at exactly the same rate.",
          "One plant grew faster; we need more evidence about the cause."
        ],
        "answer": "One plant grew faster; we need more evidence about the cause.",
        "explanation": "Наблюдаемый результат — разная скорость роста. Сам по себе он ещё не устанавливает причину. Фразы proves и the only cause приписывают этому опыту более сильный вывод, чем позволяют сведения."
      },
      {
        "id": "research-light-meaning",
        "type": "choice",
        "prompt": "В отчёте сказано: “These findings shed light on the problem.” Что автор утверждает?",
        "options": [
          "Результаты помогают лучше понять проблему.",
          "Проблема полностью и окончательно решена.",
          "Для опыта купили новую лампу."
        ],
        "answer": "Результаты помогают лучше понять проблему.",
        "explanation": "Shed light on — помочь понять, пролить свет на. Идиома не означает автоматически полного решения и здесь не описывает освещение лампой."
      },
      {
        "id": "research-passive-order",
        "type": "order",
        "prompt": "Соберите «Эксперимент провели дважды», начав с The.",
        "tokens": [
          "twice.",
          "carried",
          "The",
          "out",
          "was",
          "experiment"
        ],
        "answer": "The experiment was carried out twice.",
        "explanation": "Past Simple Passive: was + carried. Частица out сохраняется. Experiment — подлежащее, twice — «дважды»; кто именно проводил опыт, в этой фразе не уточняется."
      }
    ]
  }
];
