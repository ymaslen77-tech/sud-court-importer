import Link from 'next/link';
import {notFound} from 'next/navigation';
import type {Metadata} from 'next';
import {officialReferenceCourt} from '../../../lib/official-reference-courts';
import {findCategory} from '../../../lib/court-taxonomy';
import {YandexCourtMap} from '../../../_components/yandex-court-map';
import {ConstitutionalCourtDossier} from '../../../_components/constitutional-court-dossier';
import {OblastSpecialSections} from '../../../_components/oblast-special-sections';
import {OblastIndividualSections} from '../../../_components/oblast-individual-sections';
import {oblastPublishedRoster} from '../../../lib/oblast-published-rosters';
import {oblastAppointments} from '../../../lib/oblast-judge-appointments';
import {OBLAST_PORTAL_EVIDENCE} from '../../../lib/oblast-portal-evidence';

type Props={params:Promise<{slug:string}>};
export const dynamic='force-dynamic';

export async function generateMetadata({params}:Props):Promise<Metadata>{
 const court=officialReferenceCourt((await params).slug);
 if(!court)return {title:'Суд не найден',robots:{index:false,follow:false}};
 if(court.slug==='constitutional-court-rf')return {
  title:'Конституционный Суд РФ — судьи, адрес, полномочия, жалоба и судебная практика',
  description:'Полная справочная карточка Конституционного Суда РФ: 10 действующих судей из официального списка, руководство, приёмная, порядок обращения, госпошлина, практика, история и структура.',
  robots:{index:false,follow:true}
 };
 return {
  title:court.name+' — адрес, карта и официальные материалы',
  description:court.name+'. Адрес и контакты из официальных судебных публикаций, карта и переход к делам.',
  robots:{index:false,follow:true}
 };
}
export default async function OfficialCourtReferencePage({params}:Props){
 const court=officialReferenceCourt((await params).slug);
 if(!court)notFound();
 if(court.slug==='constitutional-court-rf')return <ConstitutionalCourtDossier/>;
 const isOblastGeneral=court.region==='region-50'&&(court.kind==='general-regional'||court.kind==='general-district');
 const isOblastSpecial=court.region==='region-50'&&!isOblastGeneral;
 const roster=isOblastGeneral?oblastPublishedRoster(court.slug):undefined;
 const appointments=isOblastGeneral?oblastAppointments(court.slug):[];
 const portal=isOblastGeneral?OBLAST_PORTAL_EVIDENCE[court.slug]:undefined;
 return <>
  <div className="breadcrumb">
   <Link href="/">Главная</Link><span>/</span>
   <Link href="/courts">Суды России</Link><span>/</span>
   {court.region==='federal'?<Link href="/courts/types/constitutional">Федеральные суды</Link>:
    <Link href={'/courts/'+court.region}>{court.regionName}</Link>}
   <span>/</span>{court.name}
  </div>
  <section className="section-hero">
   <span className="kicker">Официальные справочные сведения · дата изучения источника {court.observedOn??"27.10.2026"}</span>
   <h1>{court.name}</h1>
   <p className="lead">{court.regionName} · {findCategory(court.kind)?.short}</p>
   <p className="notice">Это справочная карточка по опубликованному первоисточнику, а не редакционно принятая запись реестра. Перед обращением проверьте актуальность реквизитов на сайте суда. {isOblastGeneral?'Для Московской области сведения получены из официального перечня Управления Судебного департамента; состав судей, судебные дела, подразделения и изменение адресов требуют отдельной проверки.':''}</p>
  </section>
  <div className="court-detail-grid" id="oblast-contacts">
   <section className="detail-card">
    <span className="eyebrow">Адрес и контакты из официальной публикации</span>
    <h2>Реквизиты суда</h2>
    <dl className="court-facts">
     <div><dt>Название</dt><dd>{court.name}</dd></div>
     <div><dt>Регион / уровень</dt><dd>{court.regionName}</dd></div>
     <div><dt>Адрес суда</dt><dd>{court.address}</dd></div>
     <div><dt>Контактный телефон</dt><dd>{court.phone}</dd></div>
     <div><dt>Электронная почта</dt><dd>{court.email}</dd></div>
     <div><dt>Источник</dt><dd><a href={court.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-link">Официальная публикация ↗</a></dd></div>
    </dl>
    <a href={court.officialUrl} target="_blank" rel="noopener noreferrer" className="button button-red">Открыть сайт суда ↗</a>
   </section>
   <aside className="detail-card detail-side">
    <span className="eyebrow">Компетенция</span>
    <h2>Какие дела рассматривает</h2>
    <p>{court.competence}</p>
    {court.kind==='constitutional'?<p>Конституционный Суд РФ — единственный федеральный суд этого вида; он расположен в Санкт-Петербурге и не является отдельным судом Алтайского края или иного субъекта РФ.</p>:null}
    <p>Конкретную подсудность определяют по виду производства, сторонам и нормам процессуального законодательства.</p>
    <Link className="text-link" href="/jurisdiction">Проверить подсудность →</Link>
   </aside>
  </div>
  {isOblastSpecial?<p><Link href="/courts/moscow-region/directory">Полный перечень судов области →</Link></p>:null}
  <YandexCourtMap code={'public-'+court.slug} name={court.name} address={court.address}/>
  <section className="section-wrap" id="oblast-cases">
   <div className="section-intro">
    <span className="eyebrow">Дела и судебные решения</span>
    <h2>Официальное судебное делопроизводство</h2>
    <p>Дела и тексты решений не перенесены в нашу базу без индивидуальной проверки. Проверять стадии и результаты нужно по отдельным официальным карточкам, а не по одному названию суда.</p>
    {isOblastGeneral?<p>Прямая форма поиска может быть недоступна; проверяйте работу официального сайта.</p>:null}
    <p><Link href={'/search?region='+encodeURIComponent(court.region)} className="text-link">Поискать сведения на «Судах России» →</Link></p>
    {isOblastGeneral?<p><Link className="button button-outline"
     href={'/courts/moscow-region/cases?region=region-50&court='+encodeURIComponent('region-50:'+court.slug)}>
     Проверить опубликованные записи и найти официальные дела этого суда →
    </Link></p>:null}
   </div>
   <div className="results">
    <a className="result-row" href={portal?.url??court.casesUrl} target="_blank" rel="noopener noreferrer">
     <span><strong>{portal?'Опубликованный раздел делопроизводства':court.casesUrl===court.officialUrl?'Официальная страница суда':'Официальный раздел дел и решений'}</strong><small>{portal?'Адрес из индексированной официальной публикации; доступность уточняется':court.casesUrl===court.officialUrl?'Раздел делопроизводства необходимо найти на сайте суда':'Первоисточник суда, а не неподтверждённые записи'}</small></span><span aria-hidden="true">↗</span>
    </a>
   </div>
  </section>
  <section className="section-wrap" id="oblast-judges">
   <div className="section-intro">
    <span className="eyebrow">Судьи и состав суда</span>
    <h2>Сведения о составе судей</h2>
    <p>Именные сведения не публикуются без отдельной сверки официального состава и оснований полномочий. Наличие ФИО в опубликованной справке ещё не подтверждает действующий статус судьи.</p>
   </div>
   {roster?<div className="court-section">
    <h3>{roster.coverage==='partial'?'Частичные сведения о судьях':'Опубликованный список судей'} · {roster.judges.length}</h3>
    <p>Дата изменения источника: {roster.sourceLastUpdated}. {roster.note} Наличие имени в перечне не подтверждает текущие полномочия.</p>
    <div className="judge-verified-list">{roster.judges.map(name=><article key={name}><h3>{name}</h3><p>Имя в датированном официальном списке</p></article>)}</div>
    <a href={roster.sourceUrl} target="_blank" rel="noopener noreferrer">Официальный источник ↗</a>{roster.additionalSourceUrl?<p><a href={roster.additionalSourceUrl} target="_blank" rel="noopener noreferrer">Дополнительная официальная публикация ↗</a></p>:null}
   </div>:null}
   {isOblastGeneral?<p><Link href="/courts/moscow-region/judges">Каталог судей Московской области →</Link></p>:null}
   {appointments.length?<div className="results">
    <p>Датированные назначения: {appointments.length}. Это выдержки из указов, а не действующий штатный список. Три публикации одного указа не заменяют подтверждение текущих полномочий.</p>
    {appointments.map(a=><article className="result-row" key={a.name+a.date+a.role}>
     <span><strong>{a.name}</strong><small>Назначение: {a.role} · указ № {a.decree} от {a.date.split('-').reverse().join('.')}</small>
      <small>Действующий статус не подтверждён.</small>
      <small>{a.officialPublicationUrl?<><a href={a.officialPublicationUrl} target="_blank" rel="noopener noreferrer">Официальная публикация (доступность не проверена) ↗</a>{' · '}</>:null}{a.sourceUrls.map((url,i)=><a key={url} href={url} target="_blank" rel="noopener noreferrer">Копия указа {i+1} ↗{' '}</a>)}</small>
     </span>
    </article>)}
   </div>:null}
   {court.slug==='elektrostal-city-court'?<p>Исторические сведения о руководстве не следует считать текущими: указ № 514 от 27.07.2026 содержит назначение Голочановой Ирины Валерьевны председателем Щёлковского городского суда. <a href="https://pravo.ru/arbitr_practice/order/100154/">Копия указа ↗</a></p>:null}
   <a className="text-link" href={roster?.sourceUrl??court.judgesUrl??court.officialUrl} target="_blank" rel="noopener noreferrer">{roster||court.judgesUrl?'Официальный опубликованный список судей ↗':'Официальная страница суда для проверки состава ↗'}</a>
  </section>
  {isOblastGeneral?<OblastIndividualSections court={court}/>:null}
  {isOblastSpecial?<OblastSpecialSections court={court}/>:null}
  <section className="callout">
   <div><span className="eyebrow">Возврат к каталогу</span><h2>Найти другие суды</h2>
    <p>Проверяйте вид суда и его территориальную компетенцию. Судебный регион не всегда совпадает с территорией действия вышестоящей инстанции.</p></div>
   <Link className="button button-outline" href={court.region==='federal'?'/courts':'/courts/'+court.region}>Перейти к списку судов →</Link>
  </section>
 </>;
}
