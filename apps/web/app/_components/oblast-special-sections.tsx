import type {OfficialReferenceCourt} from '../lib/official-reference-courts';
import {CourtDossierCompleteness} from './court-dossier-completeness';
import Link from 'next/link';
export function OblastSpecialSections({court}:{court:OfficialReferenceCourt}){
 const arbitration=court.kind==='arbitration-subject';
 const appeal=court.kind==='military-appeal';
 return <>
 <CourtDossierCompleteness withSources={['identity','contacts','sources',...(arbitration?['hours' as const,'judges' as const,'filing' as const]:[])]}/>
 {arbitration?<section className="court-section"><h2>Руководство и контакты подразделений</h2>
  <p>В опубликованной главной странице суда указан председатель — Соловьёв Андрей Александрович. <a href="https://asmo.arbitr.ru/" target="_blank" rel="noopener noreferrer">Официальный источник ↗</a>. Действующий состав остальных судей требует проверки.</p>
  <dl className="court-facts"><div><dt>Справочная служба и выдача копий актов</dt><dd>8 (499) 975-29-46</dd></div><div><dt>Ознакомление с материалами дел</dt><dd>8 (499) 975-20-93</dd></div><div><dt>Факс</dt><dd>8 (499) 975-13-83</dd></div></dl>
  <h3>Опубликованный режим работы</h3><p>Пн–чт 09:00–18:00; пт 09:00–16:45; предпраздничные дни до 17:00. Перерыв 13:00–13:45. Выдача копий актов: пн–чт 10:00–17:00, пт 10:00–15:00, с тем же перерывом.</p>
  <a href="https://asmo.arbitr.ru/node/14010" target="_blank" rel="noopener noreferrer">Контакты и режим работы ↗</a>
 </section>:<section className="court-section"><h2>Аппарат и режим работы</h2>
  <p>Контакты приведены по опубликованному перечню. Полный состав судей, подразделения и текущие часы приёма требуют дополнительной сверки.</p>
  {appeal?<p>Адрес и телефоны совпадают с заголовком отдельной <a href="https://vap.sudrf.ru/modules.php?did=1&name=press_dep&op=1" target="_blank" rel="noopener noreferrer">официальной публикации суда ↗</a>. Сообщение от 11.11.2024 не используется как актуальный график или инструкция по электронной почте.</p>:null}
 </section>}
 <section className="court-section"><h2>Подача документов и поиск дел</h2>
 {arbitration?<><p>Для арбитражного судопроизводства используйте официальные сервисы «Мой арбитр» и Картотеку арбитражных дел. Порядок подачи и действующие реквизиты проверяйте на сайте суда.</p><p><a href="https://my.arbitr.ru/" target="_blank" rel="noopener noreferrer">Мой арбитр ↗</a> · <a href="https://kad.arbitr.ru/" target="_blank" rel="noopener noreferrer">Картотека арбитражных дел ↗</a></p></>:<p>Проверьте специальную компетенцию военного суда и правила подачи документов на его официальном сайте. Не применяйте автоматически правила гражданской адресной подсудности.</p>}
 <a href={court.officialUrl} target="_blank" rel="noopener noreferrer">Официальный сайт ↗</a>
 </section>
 <section className="court-section"><h2>Источники и границы проверки</h2><p>Дата изучения: {court.observedOn}. <a href={court.sourceUrl} target="_blank" rel="noopener noreferrer">Источник сведений ↗</a> · <a href="https://usd--mo.sudrf.ru/modules.php?name=sud" target="_blank" rel="noopener noreferrer">Региональный перечень ↗</a>. Текущий состав, отдельные дела, акты и доступность зданий не удостоверены.</p><Link href="/courts/moscow-region/directory">Все суды Московской области →</Link></section>
 </>;
}
