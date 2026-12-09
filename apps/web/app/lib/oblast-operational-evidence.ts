/** Dated operational publications; separate from judge rosters. Not certified current schedules. */
export type OblastOffice={name:string;address:string;phone:string;email:string;reception:string};
export type OblastOperationalEvidence={courtSlug:string;sourceUrl:string;sourceLastUpdated:string;observedOn:string;offices:readonly OblastOffice[];practical:readonly (readonly [string,string])[]};
export const OBLAST_OPERATIONAL_EVIDENCE:readonly OblastOperationalEvidence[]=[
  {
    "courtSlug": "volokolamsk-city-court",
    "sourceUrl": "https://volokolamsk--mo.sudrf.ru/",
    "sourceLastUpdated": "2026-07-07",
    "observedOn": "2026-12-09",
    "offices": [
      {
        "name": "Основное здание",
        "address": "143600, Волоколамск, ул. Пролетарская, д. 10А",
        "phone": "8 (496) 362-58-76; 362-14-86",
        "email": "volokolamsk.mo@sudrf.ru",
        "reception": "Пн, ср, чт 09:00–12:30; вт 14:00–16:30; пт 14:00–16:00"
      },
      {
        "name": "Постоянное судебное присутствие в Лотошино",
        "address": "143800, п. Лотошино, ул. Калинина, д. 19А",
        "phone": "8 (496) 287-04-22",
        "email": "psp.lotoshino.mo@sudrf.ru",
        "reception": "Вт, пт 09:00–12:30; ср 14:00–16:30"
      },
      {
        "name": "Постоянное судебное присутствие в Шаховской",
        "address": "143700, п. Шаховская, ул. Шамонина, д. 4",
        "phone": "8 (496) 373-39-06",
        "email": "psp.shahovskaya.mo@sudrf.ru",
        "reception": "Пн, чт 14:00–16:30; ср 09:00–12:30"
      }
    ],
    "practical": [
      [
        "Получение архивных документов",
        "Через приёмную суда."
      ],
      [
        "Приём председателем",
        "Понедельник, 11:00–12:00 по опубликованному графику."
      ]
    ]
  },
  {
    "courtSlug": "istra-city-court",
    "sourceUrl": "https://istra--mo.sudrf.ru/modules.php?name=information",
    "sourceLastUpdated": "2025-10-21",
    "observedOn": "2026-12-09",
    "offices": [],
    "practical": [
      [
        "Режим работы суда",
        "Пн–чт 09:00–18:00; пт 09:00–16:45."
      ],
      [
        "Приёмная",
        "Пн–чт 09:30–17:00; пт 09:30–15:30. Телефон 8 (495) 994-50-18."
      ],
      [
        "Общий отдел",
        "8 (495) 994-57-65"
      ],
      [
        "Уголовная канцелярия и административные правонарушения",
        "8 (495) 994-50-35"
      ]
    ]
  }
];
export const oblastOperationalEvidence=(slug:string)=>OBLAST_OPERATIONAL_EVIDENCE.find(x=>x.courtSlug===slug);
