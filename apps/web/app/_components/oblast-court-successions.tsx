import Link from 'next/link';
import {OBLAST_COURT_SUCCESSIONS} from '../lib/oblast-court-successions';
export function OblastCourtSuccessions({rows=OBLAST_COURT_SUCCESSIONS}:{rows?:readonly (typeof OBLAST_COURT_SUCCESSIONS)[number][]}){
 if(!rows.length)return null;
 return <section className="court-section" aria-label="Упразднённые суды и правопреемники">
 <h2>Упразднённые суды: куда обращаться</h2>
 <p>Эти названия не входят в число действующих судов. Переход к суду, которому переданы полномочия, не является автоматическим определением подсудности конкретного дела.</p>
 <div className="results">{rows.map(x=><article className="detail-card" key={x.oldName}><h3>{x.oldName}</h3>
 <p>{x.note}</p><p><Link href={'/courts/reference/'+x.courtSlug}>{x.newName} →</Link></p>
 <p><a href={x.lawUrl} target="_blank" rel="noopener noreferrer">{x.law} ↗</a> · <a href={x.courtSource} target="_blank" rel="noopener noreferrer">Официальная публикация суда ↗</a></p></article>)}</div>
 </section>;
}
