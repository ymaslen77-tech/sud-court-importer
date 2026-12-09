import {OFFICIAL_REFERENCE_COURTS,OBLAST_SPECIAL_COURTS} from './official-reference-courts';
import {pushkinskyCourt} from './court-rich-records';
// Exact membership transcribed from the indexed official regional list,
// reviewed 2026-12-08, excluding magistrate districts and external higher courts.
export const OBLAST_DIRECTORY_SOURCE_URL='https://usd--mo.sudrf.ru/modules.php?name=sud';
export const OBLAST_DIRECTORY_REVIEWED_ON='2026-12-08';
export const OBLAST_EXPECTED_DISTRICT_SLUGS=[
  "balashikha-city-court",
  "vidnoe-city-court",
  "volokolamsk-city-court",
  "voskresensk-city-court",
  "dmitrov-city-court",
  "dolgoprudny-city-court",
  "domodedovo-city-court",
  "dubna-city-court",
  "egorievsk-city-court",
  "zheleznodorozhny-city-court",
  "zhukovsky-city-court",
  "zaraysk-city-court",
  "ivanteevka-city-court",
  "istra-city-court",
  "kashira-city-court",
  "klin-city-court",
  "kolomna-city-court",
  "korolev-city-court",
  "krasnogorsk-city-court",
  "lobnya-city-court",
  "lukhovitsy-district-court",
  "lyubertsy-city-court",
  "mozhaysk-city-court",
  "mytishchi-city-court",
  "naro-fominsk-city-court",
  "noginsk-city-court",
  "odintsovo-city-court",
  "ozyory-city-court",
  "orekhovo-zuyevo-city-court",
  "pavlovsky-posad-city-court",
  "podolsk-city-court",
  "pushkinsky-gorodskoy",
  "ramenskoe-city-court",
  "reutov-city-court",
  "ruza-district-court",
  "sergiev-posad-city-court",
  "serpukhov-city-court",
  "solnechnogorsk-city-court",
  "stupino-city-court",
  "taldom-district-court",
  "khimki-city-court",
  "chekhov-city-court",
  "shatura-city-court",
  "shelkovo-city-court",
  "elektrostal-city-court"
] as const;
export type OblastDirectoryEntry={slug:string;name:string;kind:string;href:string;address:string;officialUrl:string};
export const OBLAST_DIRECTORY:readonly OblastDirectoryEntry[]=[
 ...OFFICIAL_REFERENCE_COURTS.filter(c=>c.region==='region-50'&&(c.kind==='general-regional'||c.kind==='general-district')).map(c=>({...c,href:'/courts/reference/'+c.slug})),
 {slug:pushkinskyCourt.slug,name:pushkinskyCourt.name,kind:'general-district',href:'/courts/region-50/'+pushkinskyCourt.slug,address:pushkinskyCourt.addresses.map(a=>a.value).join('; '),officialUrl:pushkinskyCourt.officialUrl},
 ...OBLAST_SPECIAL_COURTS.map(c=>({...c,href:'/courts/reference/'+c.slug}))
];
