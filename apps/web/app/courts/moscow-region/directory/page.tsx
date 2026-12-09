import Link from 'next/link';
import type {Metadata} from 'next';
import {OBLAST_DIRECTORY,OBLAST_DIRECTORY_SOURCE_URL,OBLAST_DIRECTORY_REVIEWED_ON} from '../../../lib/oblast-directory';
import {oblastPublishedRoster} from '../../../lib/oblast-published-rosters';
import {OblastCourtSuccessions} from '../../../_components/oblast-court-successions';
import {pushkinskyCourt} from '../../../lib/court-rich-records';
export const metadata:Metadata={title:'Перечень судов Московской области — районные, городские, областной, военные и арбитражный',description:'Именной перечень судов по опубликованному справочнику Управления Судебного департамента, индивидуальные карточки и статус наполнения.',robots:{index:false,follow:true},alternates:{canonical:'/courts/moscow-region/directory'}};
const groups=[['general-regional','Московский областной суд'],['general-district','Районные и городские суды'],['military-garrison','Гарнизонные военные суды'],['military-appeal','Апелляционный военный суд'],['arbitration-subject','Арбитражный суд области']] as const;
export default function OblastDirectoryPage(){
 return <>
 <nav className="breadcrumb"><Link href="/">Главная</Link><span>/</span><Link href="/courts/region-50">Московская область</Link><span>/</span>Перечень судов</nav>
 <section className="section-hero"><h1>Суды Московской области — полный перечень опубликованного справочника</h1>
 <p className="lead">{OBLAST_DIRECTORY.length} отдельных судебных органов по доступной индексированной публикации Управления Судебного департамента. Судебные участки мировых судей и вышестоящие суды вне этого перечня учитываются отдельно.</p>
 <p className="notice">Дата изучения: {OBLAST_DIRECTORY_REVIEWED_ON}. Это не удостоверение актуального состава судей или реквизитов каждой карточки. <a href={OBLAST_DIRECTORY_SOURCE_URL} target="_blank" rel="noopener noreferrer">Официальный перечень ↗</a></p>
 <p><Link href="/courts/moscow-region/judges">Каталог судей →</Link> · <Link href="/courts/moscow-region/cases?region=region-50">Поиск судебных дел →</Link></p></section>
 {groups.map(([kind,title])=>{const courts=OBLAST_DIRECTORY.filter(c=>c.kind===kind).sort((a,b)=>a.name.localeCompare(b.name,'ru'));return <section className="section-wrap" key={kind}><h2>{title} · {courts.length}</h2><div className="results">{courts.map(c=>{const roster=oblastPublishedRoster(c.slug);return <Link key={c.slug} className="result-row" href={c.href}><span><strong>{c.name}</strong><small>{c.address}</small><small>{c.slug===pushkinskyCourt.slug?'Расширенное досье':roster?.coverage==='partial'?'Частичная подборка судей':roster?'Датированный список судей':'Справочная карточка · состав уточняется'}</small></span><span>↗</span></Link>})}</div></section>})}
 <OblastCourtSuccessions/>
 <section className="court-section"><h2>Мировые судьи</h2><p>Участки не включаются в число 52 судов. Их актуальные контакты и границы проверяются отдельно по официальным ресурсам.</p><a href="https://gudms.mosreg.ru/" target="_blank" rel="noopener noreferrer">Главное управление по обеспечению деятельности мировых судей Московской области ↗</a></section>
 </>;
}
