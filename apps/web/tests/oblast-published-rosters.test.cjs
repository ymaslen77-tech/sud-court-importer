'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const ts=require('typescript');
const app=path.join(__dirname,'..','app');
const read=p=>fs.readFileSync(path.join(app,p),'utf8');
const out=ts.transpileModule(read('lib/oblast-published-rosters.ts'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022},reportDiagnostics:true});
assert.equal((out.diagnostics??[]).filter(d=>d.category===ts.DiagnosticCategory.Error).length,0);
const mod={exports:{}};
new Function('module','exports',out.outputText)(mod,mod.exports);
const {OBLAST_PUBLISHED_ROSTERS:rows,oblastPublishedRoster,normalizeOblastName}=mod.exports;
test('source-bound dated oblast lists and partial publications with unique names and valid court slugs',()=>{
 assert.equal(rows.length,17);
 assert.equal(rows.reduce((n,c)=>n+c.judges.length,0),187);
 assert.equal(new Set(rows.map(r=>r.courtSlug)).size,rows.length);
 for(const r of rows){
  assert.ok(read('lib/official-reference-courts.ts').includes('slug:"'+r.courtSlug+'"'));
  assert.equal(new Set(r.judges.map(normalizeOblastName)).size,r.judges.length);
  assert.equal(r.status,'published_roster_not_live_certification');
  assert.match(r.sourceLastUpdated,/^2026-\d\d-\d\d$/);
  assert.ok(new URL(r.sourceUrl).hostname.endsWith('.sudrf.ru'));
  assert.ok(['2026-12-07','2026-12-08','2026-12-09'].includes(r.observedOn));
  assert.ok(r.judges.every(n=>n.split(' ').length>=3&&!/вакансия/i.test(n)));
 }
 assert.equal(oblastPublishedRoster('podolsk-city-court').judges.length,30);
 assert.equal(oblastPublishedRoster('dolgoprudny-city-court').judges.length,5);
 assert.equal(oblastPublishedRoster('not-a-court'),undefined);
 assert.equal(normalizeOblastName('  Карасёва  '),'карасева');
});
test('separate dated roster and appointments with source links, no SEO promotion',()=>{
 const detail=read('courts/reference/[slug]/page.tsx');
 assert.match(detail,/roster\.judges\.map/);
 assert.match(detail,/appointments\.map/);
 assert.match(detail,/roster\.sourceUrl/);
 assert.match(detail,/не подтверждает текущие полномочия/);
 const catalog=read('courts/moscow-region/judges/page.tsx');
 assert.match(catalog,/normalizeOblastName/);
 assert.match(catalog,/pushkinskyCourt\.judges/);
 assert.match(catalog,/robots:\{index:false,follow:true\}/);
 assert.match(read('courts/[region]/page.tsx'),/\/courts\/moscow-region\/judges/);
});

test('partial evidence never counts as a published roster',()=>{assert.equal(mod.exports.oblastFullPublishedRosterCount(),12);assert.equal(mod.exports.oblastPartialRosterCount(),5);assert.equal(oblastPublishedRoster('domodedovo-city-court').coverage,'partial');assert.equal(oblastPublishedRoster('mytishchi-city-court').judges.length,2);assert.equal(oblastPublishedRoster('kolomna-city-court').judges.length,14);assert.ok(oblastPublishedRoster('kolomna-city-court').judges.includes('Шмакова Светлана Александровна'));});

test('new phone directories preserve blank-row uncertainty and later appointments',()=>{assert.equal(oblastPublishedRoster('lukhovitsy-district-court').judges.length,4);assert.equal(oblastPublishedRoster('taldom-district-court').judges.length,5);assert.equal(oblastPublishedRoster('mozhaysk-city-court').coverage,'partial');assert.equal(oblastPublishedRoster('ruza-district-court').coverage,'partial');assert.ok(oblastPublishedRoster('taldom-district-court').note.includes('поздние назначения'));});
