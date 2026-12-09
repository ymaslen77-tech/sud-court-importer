import Link from 'next/link';
import type {Metadata} from 'next';
import {OFFICIAL_REFERENCE_COURTS} from '../../../lib/official-reference-courts';
import {pushkinskyCourt} from '../../../lib/court-rich-records';
import {oblastAppointments} from '../../../lib/oblast-judge-appointments';
import {OBLAST_PUBLISHED_ROSTERS,oblastPublishedRoster,normalizeOblastName,oblastFullPublishedRosterCount,oblastPartialRosterCount} from '../../../lib/oblast-published-rosters';

export const metadata:Metadata={title:'Судьи Московской области — опубликованные списки и назначения',description:'Поиск по датированным перечням судей и отдельным назначениям с официальными источниками.',robots:{index:false,follow:true},alternates:{canonical:'/courts/moscow-region/judges'}};
type Props={searchParams:Promise<{q?:string|string[];court?:string|string[]}>};
export default async function OblastJudges({searchParams}:Props){
 const p=await searchParams;
 const query=typeof p.q==='string'?p.q.trim().slice(0,120):'';
 const chosen=typeof p.court==='string'?p.court:'';
 const q=normalizeOblastName(query);
 const courts=[...OFFICIAL_REFERENCE_COURTS.filter(c=>c.region==='region-50').map(c=>({
  slug:c.slug,name:c.name,href:'/courts/reference/'+c.slug+'#oblast-judges',
  roster:oblastPublishedRoster(c.slug),appointments:oblastAppointments(c.slug)
 })),{slug:pushkinskyCourt.slug,name:pushkinskyCourt.name,href:'/courts/region-50/'+pushkinskyCourt.slug+'#rich-judges',
 roster:{courtSlug:pushkinskyCourt.slug,sourceUrl:pushkinskyCourt.judges[0].source,sourceLastUpdated:pushkinskyCourt.judgesPublished??'',
  observedOn:pushkinskyCourt.observedOn,status:'published_roster_not_live_certification' as const,judges:pushkinskyCourt.judges.map(j=>j.name),note:'Отдельное расширенное досье.',practical:[],coverage:'published' as const,additionalSourceUrl:undefined},
 appointments:oblastAppointments(pushkinskyCourt.slug)}].sort((a,b)=>a.name.localeCompare(b.name,'ru'));
 const result=courts.filter(c=>!chosen||chosen===c.slug).map(c=>{
  const byCourt=normalizeOblastName(c.name).includes(q);
  const names=(c.roster?.judges??[]).filter(n=>byCourt||normalizeOblastName(n).includes(q));
  const appointments=c.appointments.filter(a=>byCourt||normalizeOblastName(a.name).includes(q));
  return {...c,names,visibleAppointments:appointments,byCourt};
 }).filter(c=>c.byCourt||c.names.length||c.visibleAppointments.length);
 const publishedNames=OBLAST_PUBLISHED_ROSTERS.reduce((n,c)=>n+c.judges.length,0)+pushkinskyCourt.judges.length;
 return <>
  <nav className="breadcrumb"><Link href="/">Главная</Link><span>/</span><Link href="/courts/region-50">Московская область</Link><span>/</span>Судьи</nav>
  <section className="section-hero"><h1>Судьи Московской области</h1>
   <p className="lead">Поиск по опубликованным спискам и событиям назначения. Списки относятся к дате источника и не удостоверяют действующие полномочия.</p>
   <p>{courts.length} известных карточек судов · {oblastFullPublishedRosterCount()+1} датированных перечней · {oblastPartialRosterCount()} частичные подборки · {publishedNames} строк имён в перечнях (не число действующих судей).</p>
  </section>
  <form action="/courts/moscow-region/judges" method="get" className="search-form">
   <label>Фамилия или суд <input name="q" defaultValue={query} placeholder="Фамилия судьи" maxLength={120}/></label>
   <label>Суд <select name="court" defaultValue={courts.some(c=>c.slug===chosen)?chosen:''}><option value="">Все суды</option>{courts.map(c=><option key={c.slug} value={c.slug}>{c.name}</option>)}</select></label>
   <button className="button button-red" type="submit">Найти</button>
   <Link href="/courts/moscow-region/judges">Сбросить</Link>
  </form>
  <section className="section-wrap"><h2>Суды и найденные сведения · {result.length}</h2>
   {!result.length?<p>В локальной подборке совпадений нет. Это не означает отсутствия судьи в действующем составе.</p>:null}
   <div className="results">{result.map(c=><article className="detail-card" key={c.slug}>
    <h3><Link href={c.href}>{c.name} →</Link></h3>
    {c.roster?<><p>{c.roster.coverage==='partial'?'Частичная подборка от':'Опубликованный перечень от'} {c.roster.sourceLastUpdated} · {c.roster.judges.length} имён.</p>
      {c.names.length?<ul>{c.names.map(n=><li key={n}>{n}</li>)}</ul>:null}
      <a href={c.roster.sourceUrl} target="_blank" rel="noopener noreferrer">Официальный источник ↗</a>{c.roster.additionalSourceUrl?<p><a href={c.roster.additionalSourceUrl} target="_blank" rel="noopener noreferrer">Дополнительный источник ↗</a></p>:null}
     </>:<p>Полный датированный список ещё не принят в локальную базу.</p>}
    {c.visibleAppointments.length?<><h4>Отдельные датированные назначения</h4><ul>{c.visibleAppointments.map(a=><li key={a.name+a.date+a.role}>{a.name} · {a.role} · указ № {a.decree} от {a.date} <a href={a.sourceUrls[0]} target="_blank" rel="noopener noreferrer">Копия указа ↗</a></li>)}</ul></>:null}
   </article>)}</div>
  </section>
 </>;
}
