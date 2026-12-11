import type { ExpressionTopic } from './expressions';

// Original teaching material; editorial references: docs/postal-content-20261211.md.
export const postalTopics: ExpressionTopic[] = [
  {
    "id": "postal-sending",
    "chapter": "en-10",
    "title": "На почте: отправка, стоимость и подтверждение",
    "body": "Postage — почтовые расходы: в обычном значении слово неисчисляемое, pay postage, без a. Envelope — конверт; sender — отправитель, recipient — получатель. Signature — подпись, а sign — глагол «подписывать». Mailbox в американском английском может обозначать ящик для получения почты у дома или ящик для отправки писем; в британском английском для уличного ящика отправки обычно используют postbox. В цифровом контексте mailbox — электронный почтовый ящик. Seal the envelope — запечатать конверт; enclose a note — вложить записку, attach a label — прикрепить этикетку. Это разные действия. Padded envelope — конверт с мягкой защитной прокладкой. Prepaid означает, что услуга уже оплачена: a prepaid envelope. Это само по себе не обещает отслеживание, страховку или быструю доставку. Postmark — почтовый штемпель, обычно с местом и датой отправления; он не подтверждает вручение. Сравнивая услуги, уточняйте included: Sending it by post is cheaper than using a courier. Для cheaper нужен than; more cheaper неверно. This envelope is as large as that one — конверты одного размера, as ... as. Postage included означает, что почтовые расходы включены в названную цену, а не что отправление вообще бесплатно. By post — британский вариант «по почте», by mail — обычный американский. Send off a parcel / send a parcel off, но send it off: местоимение внутри разделяемого фразового глагола. Sign for a parcel — расписаться в получении; for не переносится после местоимения: sign for it. Return to sender — надпись или указание «вернуть отправителю». Proof of delivery — подтверждение вручения; proof of posting — подтверждение отправки, и это не одно и то же. Что именно подтверждает документ и кто вправе принять посылку, зависит от выбранной услуги. Термины почтовых услуг — тематическое расширение, а не обязательный список уровня A2.",
    "items": [
      {
        "id": "expression-postal-send-off",
        "text": "send off",
        "ru": "отправлять по почте",
        "example": [
          "The envelope is ready. I will send it off today.",
          "Конверт готов. Я отправлю его сегодня."
        ],
        "note": "Здесь send off — отправить письмо или посылку. Send it off, не send off it. Формы send–sent–sent. В спортивном контексте send a player off — удалить игрока; это другое значение.",
        "prompt": "I will send it ___. — Я отправлю его по почте; дополните send off.",
        "answers": [
          "off"
        ]
      },
      {
        "id": "expression-postal-sign-for",
        "text": "sign for",
        "ru": "расписываться в получении",
        "example": [
          "Do I need to sign for the parcel?",
          "Мне нужно расписаться в получении посылки?"
        ],
        "note": "Sign for + полученное отправление: sign for it, не sign it for. Это подпись при получении, а не подписание самой посылки и не обещание, что её содержимое проверено.",
        "prompt": "Do I need to sign ___ it? — Нужно расписаться в его получении?",
        "answers": [
          "for"
        ]
      },
      {
        "id": "expression-postal-return-to-sender",
        "text": "return to sender",
        "ru": "вернуть отправителю",
        "example": [
          "The envelope was marked Return to sender.",
          "На конверте была надпись «Вернуть отправителю»."
        ],
        "note": "Устойчивая формулировка на отправлении. Sender отправляет, recipient получает. Само указание не означает, что отправитель уже получил письмо обратно.",
        "prompt": "Return to ___. — Вернуть отправителю; впишите название отправителя по-английски.",
        "answers": [
          "sender"
        ]
      },
      {
        "id": "expression-postal-postage-included",
        "text": "postage included",
        "ru": "почтовые расходы включены",
        "example": [
          "The total is twelve pounds, postage included.",
          "Итого двенадцать фунтов, включая почтовые расходы."
        ],
        "note": "Краткая формулировка о цене. Полное предложение: Postage is included. Сама доставка может входить в общую стоимость, а не быть бесплатной услугой.",
        "prompt": "Postage is ___. — Почтовые расходы включены; используйте include в нужной форме.",
        "answers": [
          "included"
        ]
      },
      {
        "id": "expression-postal-by-post",
        "text": "by post",
        "ru": "по почте (британский вариант)",
        "example": [
          "Please send the signed form by post.",
          "Пожалуйста, отправьте подписанный бланк по почте."
        ],
        "note": "В сочетании by post артикль не нужен. By mail — обычный американский вариант. Здесь речь о бумажном отправлении, не об email.",
        "prompt": "Please send it by ___. — Отправьте это по почте; нужен британский вариант by post.",
        "answers": [
          "post"
        ]
      },
      {
        "id": "expression-postal-proof-delivery",
        "text": "proof of delivery",
        "ru": "подтверждение вручения отправления",
        "example": [
          "The sender asked the courier for proof of delivery.",
          "Отправитель попросил у курьера подтверждение вручения."
        ],
        "note": "Proof of delivery подтверждает доставку по условиям услуги. Proof of posting подтверждает отправку, а не вручение. Состав подтверждения зависит от перевозчика и услуги.",
        "prompt": "The sender asked for proof of ___. — Отправитель попросил подтверждение вручения, а не отправки.",
        "answers": [
          "delivery"
        ]
      }
    ],
    "rolePlay": {
      "title": "Диалог: выбрать конверт и способ отправки",
      "task": "Прочитайте разговор по ролям. В своей версии замените содержимое конверта и цену. Сравните два способа отправки через cheaper than, уточните, включены ли почтовые расходы, и спросите о подписи при получении. Это самостоятельная речевая тренировка; произношение автоматически не оценивается.",
      "dialogue": [
        [
          "Nina: I need to send this form by post. Is this padded envelope suitable?",
          "Нина: Мне нужно отправить этот бланк по почте. Подойдёт этот конверт с защитной прокладкой?"
        ],
        [
          "Clerk: Yes. Enclose the form, seal the envelope and attach the address label.",
          "Сотрудник: Да. Вложите бланк, запечатайте конверт и прикрепите этикетку с адресом."
        ],
        [
          "Nina: Is this service cheaper than a courier?",
          "Нина: Эта услуга дешевле курьерской доставки?"
        ],
        [
          "Clerk: Yes. The total is six pounds, postage included.",
          "Сотрудник: Да. Итого шесть фунтов, включая почтовые расходы."
        ],
        [
          "Nina: Will the recipient need to sign for it?",
          "Нина: Получателю нужно будет расписаться в получении?"
        ],
        [
          "Clerk: Yes, with this service. Keep the receipt when you send it off.",
          "Сотрудник: Да, при этой услуге. Сохраните чек, когда отправите письмо."
        ]
      ]
    },
    "situations": [
      {
        "id": "postal-price-comparison",
        "type": "choice",
        "prompt": "Выберите правильное сравнение стоимости отправки.",
        "options": [
          "Sending it by post is more cheaper than using a courier.",
          "Sending it by post is cheaper than using a courier.",
          "Sending it by post is cheaper as using a courier."
        ],
        "answer": "Sending it by post is cheaper than using a courier.",
        "explanation": "У cheap сравнительная форма cheaper, без more. Для второго участника сравнения нужен than."
      },
      {
        "id": "postal-included-cost",
        "type": "choice",
        "prompt": "Цена указана как £6, postage included. Что это означает?",
        "options": [
          "Почтовые расходы нужно обязательно оплатить сверх шести фунтов.",
          "Всё отправление, включая товар, бесплатно.",
          "Почтовые расходы входят в общую цену шесть фунтов."
        ],
        "answer": "Почтовые расходы входят в общую цену шесть фунтов.",
        "explanation": "Included означает «включено в указанную цену». Фраза не обещает бесплатный товар или отдельную доплату."
      },
      {
        "id": "postal-proof-distinction",
        "type": "choice",
        "prompt": "Какой документ нужен, чтобы подтвердить вручение, а не только отправку?",
        "options": [
          "Proof of delivery.",
          "Proof of posting.",
          "An unused envelope."
        ],
        "answer": "Proof of delivery.",
        "explanation": "Delivery — доставка или вручение; posting — отправка по почте. Конкретный состав подтверждения зависит от услуги."
      },
      {
        "id": "postal-pronoun-send",
        "type": "order",
        "prompt": "Соберите сообщение «Я отправлю это завтра» с send off.",
        "tokens": [
          "send",
          "it",
          "off",
          "tomorrow.",
          "I",
          "will"
        ],
        "answer": "I will send it off tomorrow.",
        "explanation": "Send off разделяется: местоимение it ставится между send и off. После will глагол в начальной форме."
      }
    ]
  },
  {
    "id": "postal-status",
    "chapter": "en-18",
    "title": "Доставка: статус, задержка и целая упаковка",
    "body": "Shipment здесь — отправление с товарами; оно может включать несколько посылок. Depot — склад, где отправления хранят до дальнейшей перевозки. Ready for collection в этом контексте — готово к получению в пункте выдачи. Undelivered — пока не доставлено: это не обязательно lost, «потеряно». Redirect a parcel — перенаправить по другому адресу; notify the recipient — уведомить получателя. Notify someone of/about a change, либо notify someone that ... . Fragile — хрупкий; dent — вмятина, например на металлической коробке. Torn — порванный, форма от tear–tore–torn в значении «рвать». Intact — целый, неповреждённый; unwrap — развернуть упаковку. Padding — мягкая защитная прокладка, обычно неисчисляемое: some padding, не a padding. The parcel is being checked — его сейчас проверяют, процесс; the parcel has been delivered — оно уже доставлено, результат к настоящему моменту. The parcel was delivered yesterday — завершённое событие с указанием прошлого времени. Пассив строится с be и третьей формой смыслового глагола; для Present Perfect Passive: has/have been + третья форма. In transit — в пути между пунктами, а не уже в руках получателя. The parcel is on its way — посылка в пути; эта фраза также не обещает точное время прибытия. Hold up здесь означает задерживать; held up не равно lost. Track down — разыскать после поиска: track it down, а не track down it. Не путайте с обычным track a parcel — отслеживать его перемещение по номеру. Keep someone posted — держать человека в курсе: keep me posted on the delivery. Это переносный смысл, не требование отправлять бумажные письма. Safe and sound — целый и невредимый; выражение может относиться и к людям, и к вещам. Lose track of — потерять из виду или перестать знать, где находится объект; это не доказывает, что объект пропал окончательно. Формы lose–lost–lost, а loose — «свободный, незакреплённый». Идиомы даны как дополнительная разговорная лексика. Уже знакомые pick up и drop off здесь можно употребить о получении или сдаче посылки: pick it up / drop it off; новые карточки для них не создаются.",
    "items": [
      {
        "id": "expression-postal-in-transit",
        "text": "in transit",
        "ru": "в пути; в процессе перевозки",
        "example": [
          "The shipment is still in transit between two depots.",
          "Отправление всё ещё находится в пути между двумя складами."
        ],
        "note": "In transit описывает перевозку между пунктами, а не завершённое вручение. Артикль после in не нужен. Фраза сама по себе не говорит, что отправление задерживается.",
        "prompt": "The shipment is in ___. — Отправление в пути; дополните in transit.",
        "answers": [
          "transit"
        ]
      },
      {
        "id": "expression-postal-hold-up",
        "text": "hold up",
        "ru": "задерживать; мешать продвижению",
        "example": [
          "Heavy snow has held up the delivery.",
          "Сильный снег задержал доставку."
        ],
        "note": "В этом контексте hold up — задержать. Формы hold–held–held. Можно сказать the delivery has been held up — пассив. У hold up есть и другие значения, например ограбить; они здесь не подходят.",
        "prompt": "The delivery has been ___ up. — Доставка задержана; впишите третью форму hold.",
        "answers": [
          "held"
        ]
      },
      {
        "id": "expression-postal-track-down",
        "text": "track down",
        "ru": "разыскать после поиска",
        "example": [
          "The parcel went to the wrong depot, but we tracked it down.",
          "Посылка попала не на тот склад, но мы её разыскали."
        ],
        "note": "Track down — найти после поиска. Track it down с местоимением внутри; track a parcel — отслеживать перемещение, и это не обязательно означает поиск пропажи.",
        "prompt": "We tracked it ___. — Мы разыскали её; дополните track down.",
        "answers": [
          "down"
        ]
      },
      {
        "id": "expression-postal-keep-posted",
        "text": "keep someone posted",
        "ru": "держать кого-либо в курсе",
        "example": [
          "Please keep me posted on the delivery.",
          "Пожалуйста, держите меня в курсе доставки."
        ],
        "note": "Устойчивое выражение об обновлениях: keep me posted on/about something. Posted здесь не означает обязательную пересылку обычной почтой. Нейтрально: keep me informed.",
        "prompt": "Please keep me ___. — Держите меня в курсе; используйте keep someone posted.",
        "answers": [
          "posted"
        ]
      },
      {
        "id": "expression-postal-safe-sound",
        "text": "safe and sound",
        "ru": "целый и невредимый",
        "example": [
          "The package arrived safe and sound.",
          "Посылка прибыла целой и невредимой."
        ],
        "note": "Устойчивая фраза о сохранности. Здесь sound — «неповреждённый», а не существительное «звук». Выражение употребляется о людях и вещах; нейтрально о вещи: undamaged.",
        "prompt": "The package arrived safe and ___. — Посылка прибыла целой и невредимой.",
        "answers": [
          "sound"
        ]
      },
      {
        "id": "expression-postal-lose-track",
        "text": "lose track of",
        "ru": "потерять из виду; перестать знать местонахождение",
        "example": [
          "We lost track of the parcel after it left the depot.",
          "Мы перестали понимать, где находится посылка, после её отправки со склада."
        ],
        "note": "Lose track of не обязательно значит физически потерять вещь: может не хватать информации о её движении. Формы lose–lost–lost. Не путайте lose с loose.",
        "prompt": "We lost track ___ the parcel. — Мы потеряли посылку из виду.",
        "answers": [
          "of"
        ]
      }
    ],
    "rolePlay": {
      "title": "Диалог: уточнить задержку и сообщить о получении",
      "task": "Прочитайте диалог по ролям, затем замените причину задержки и место получения. Используйте пассив для статуса, попросите держать вас в курсе и сообщите, цела ли упаковка. Различайте «в пути», «готово к получению» и «доставлено». Это самостоятельная речевая тренировка без автоматической оценки произношения.",
      "dialogue": [
        [
          "Nina: The shipment is still marked in transit. Has it been lost?",
          "Нина: У отправления всё ещё статус «в пути». Оно потеряно?"
        ],
        [
          "Agent: It has been held up by snow. It is being checked at the depot now.",
          "Сотрудник: Оно задержалось из-за снега. Сейчас его проверяют на складе."
        ],
        [
          "Nina: Please keep me posted. Could you notify me when it is ready for collection?",
          "Нина: Пожалуйста, держите меня в курсе. Можете уведомить меня, когда его можно будет получить?"
        ],
        [
          "Agent: Yes. We have tracked it down and will send you an update.",
          "Сотрудник: Да. Мы его разыскали и сообщим вам новости."
        ],
        [
          "Nina: I collected it this afternoon. The outer paper is torn, but the box is intact.",
          "Нина: Я забрала его сегодня днём. Внешняя бумага порвана, но коробка цела."
        ],
        [
          "Agent: Thank you for the update. I am glad the box arrived safe and sound.",
          "Сотрудник: Спасибо, что сообщили. Рад, что коробка прибыла целой и невредимой."
        ]
      ]
    },
    "situations": [
      {
        "id": "postal-passive-process",
        "type": "choice",
        "prompt": "Как сказать, что отправление проверяют прямо сейчас?",
        "options": [
          "The parcel has checked.",
          "The parcel is being checked.",
          "The parcel checks every day."
        ],
        "answer": "The parcel is being checked.",
        "explanation": "Is being + checked — Present Continuous Passive: объект сейчас проверяют. Has been checked описывало бы уже завершённую проверку."
      },
      {
        "id": "postal-passive-yesterday",
        "type": "choice",
        "prompt": "Выберите сообщение о завершённой доставке вчера.",
        "options": [
          "The parcel has been delivered yesterday.",
          "The parcel was deliver yesterday.",
          "The parcel was delivered yesterday."
        ],
        "answer": "The parcel was delivered yesterday.",
        "explanation": "С завершённым временем yesterday нужен Past Simple; в пассиве was + третья форма delivered."
      },
      {
        "id": "postal-in-transit-meaning",
        "type": "choice",
        "prompt": "Что можно заключить только из статуса in transit?",
        "options": [
          "Отправление находится в пути между пунктами.",
          "Получатель уже расписался в получении.",
          "Отправление точно потеряно навсегда."
        ],
        "answer": "Отправление находится в пути между пунктами.",
        "explanation": "In transit означает «в процессе перевозки». Статус сам по себе не подтверждает ни вручение, ни потерю, ни задержку."
      },
      {
        "id": "postal-track-pronoun",
        "type": "order",
        "prompt": "Соберите сообщение «Мы её разыскали» с track down.",
        "tokens": [
          "it",
          "down.",
          "We",
          "tracked"
        ],
        "answer": "We tracked it down.",
        "explanation": "Track down разделяется. С местоимением нужен порядок tracked it down."
      }
    ]
  }
];
