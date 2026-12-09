/** Historical names are not active courts. These matches identify a successor,
 * not an address-level jurisdiction determination for an individual case. */
export const OBLAST_COURT_SUCCESSIONS=[
  {
    "oldName": "Лотошинский районный суд",
    "alias": "лотошин",
    "courtSlug": "volokolamsk-city-court",
    "newName": "Волоколамский городской суд",
    "law": "Федеральный закон от 30.12.2020 № 483-ФЗ (с изменениями)",
    "lawUrl": "https://base.garant.ru/400156362/",
    "courtSource": "https://volokolamsk--mo.sudrf.ru/modules.php?id=2&name=info_court",
    "note": "Полномочия переданы Волоколамскому суду; в Лотошино действует постоянное судебное присутствие."
  },
  {
    "oldName": "Шаховской районный суд",
    "alias": "шаховск",
    "courtSlug": "volokolamsk-city-court",
    "newName": "Волоколамский городской суд",
    "law": "Федеральный закон от 30.12.2020 № 483-ФЗ (с изменениями)",
    "lawUrl": "https://base.garant.ru/400156362/",
    "courtSource": "https://volokolamsk--mo.sudrf.ru/modules.php?id=2&name=info_court",
    "note": "Полномочия переданы Волоколамскому суду; в Шаховской действует постоянное судебное присутствие."
  },
  {
    "oldName": "Серебряно-Прудский районный суд",
    "alias": "серебрян",
    "courtSlug": "zaraysk-city-court",
    "newName": "Зарайский городской суд",
    "law": "Федеральный закон от 23.07.2025 № 223-ФЗ",
    "lawUrl": "https://www.consultant.ru/document/cons_doc_LAW_510521/",
    "courtSource": "https://ser-prudy--mo.sudrf.ru/",
    "note": "С 1 января 2026 года полномочия упразднённого суда переданы Зарайскому городскому суду."
  }
] as const;
export function matchOblastCourtSuccessions(q:string,kind:string,region:string){
 if((region&&region!=='region-50')||(kind&&kind!=='general-district'))return [];
 const normalized=q.toLocaleLowerCase('ru').replace(/ё/g,'е').trim();
 if(normalized.length<4)return [];
 return OBLAST_COURT_SUCCESSIONS.filter(x=>x.oldName.toLocaleLowerCase('ru').includes(normalized)||normalized.includes(x.alias));
}
export const oblastCourtSuccessions=(slug:string)=>OBLAST_COURT_SUCCESSIONS.filter(x=>x.courtSlug===slug);
