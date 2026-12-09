'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');const path=require('node:path');const ts=require('typescript');
const read=p=>fs.readFileSync(path.join(__dirname,'..','app',p),'utf8');
function load(p,deps={}){const out=ts.transpileModule(read(p),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022},reportDiagnostics:true});assert.equal((out.diagnostics??[]).filter(d=>d.category===ts.DiagnosticCategory.Error).length,0);const m={exports:{}};new Function('module','exports','require',out.outputText)(m,m.exports,n=>{assert.ok(Object.hasOwn(deps,n));return deps[n]});return m.exports;}
const refs=load('lib/official-reference-courts.ts');const rich=load('lib/court-rich-records.ts');const model=load('lib/oblast-directory.ts',{'./official-reference-courts':refs,'./court-rich-records':rich});
test('exact membership of 52 courts in the dated official regional directory',()=>{
 const rows=model.OBLAST_DIRECTORY;
 assert.equal(rows.length,52);assert.equal(new Set(rows.map(c=>c.slug)).size,52);assert.equal(new Set(rows.map(c=>c.href)).size,52);
 assert.deepEqual(rows.filter(c=>c.kind==='general-district').map(c=>c.slug).sort(),[...model.OBLAST_EXPECTED_DISTRICT_SLUGS].sort());
 for(const [kind,count] of [['general-district',45],['general-regional',1],['military-garrison',4],['military-appeal',1],['arbitration-subject',1]])assert.equal(rows.filter(c=>c.kind===kind).length,count);
 for(const c of rows){assert.ok(c.address&&c.officialUrl);if(c.slug!==rich.pushkinskyCourt.slug)assert.equal(refs.officialReferenceCourt(c.slug).name,c.name);}
 assert.ok(refs.officialReferenceMatches('Реутовский','military-garrison','region-50').some(c=>c.slug==='reutov-garrison-court'));
 assert.equal(refs.officialReferenceMatches('Арбитражный суд Московской области','arbitration-subject','region-50').length,1);
});
test('special courts do not inherit ordinary district-court search and have canonical arbitration redirect',()=>{
 const page=read('courts/reference/[slug]/page.tsx');
 assert.match(page,/isOblastGeneral=court.region/);assert.match(page,/isOblastSpecial\?<OblastSpecialSections/);
 assert.match(read('courts/[region]/[court]/page.tsx'),/permanentRedirect\('\/courts\/reference\/arbitration-subject-50'\)/);
 assert.match(read('_components/oblast-special-sections.tsx'),/https:\/\/my.arbitr.ru\//);
 assert.match(read('courts/moscow-region/directory/page.tsx'),/Участки не включаются в число 52 судов/);
});

test('historical court names route only to existing successor cards, not additional active courts',()=>{
 const s=load('lib/oblast-court-successions.ts');
 assert.equal(s.OBLAST_COURT_SUCCESSIONS.length,3);
 for(const x of s.OBLAST_COURT_SUCCESSIONS){assert.ok(model.OBLAST_DIRECTORY.some(c=>c.slug===x.courtSlug));assert.ok(new URL(x.courtSource).hostname.endsWith('.sudrf.ru'));}
 assert.equal(s.matchOblastCourtSuccessions('Лотошинский районный суд','','region-50')[0].courtSlug,'volokolamsk-city-court');
 assert.equal(s.matchOblastCourtSuccessions('Шаховская','','region-50')[0].courtSlug,'volokolamsk-city-court');
 assert.equal(s.matchOblastCourtSuccessions('Серебряно-Прудский','','')[0].courtSlug,'zaraysk-city-court');
 assert.equal(s.matchOblastCourtSuccessions('Лотошинский','','moscow').length,0);
 assert.equal(s.matchOblastCourtSuccessions('Лотошинский','military-garrison','region-50').length,0);
 assert.equal(s.matchOblastCourtSuccessions('','','region-50').length,0);
 assert.match(read('search/page.tsx'),/OblastCourtSuccessions rows=\{successionMatches\}/);
});
