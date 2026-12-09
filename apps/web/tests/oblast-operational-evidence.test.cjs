'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');const path=require('node:path');const ts=require('typescript');
const read=p=>fs.readFileSync(path.join(__dirname,'..','app',p),'utf8');
const out=ts.transpileModule(read('lib/oblast-operational-evidence.ts'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022},reportDiagnostics:true});
assert.equal((out.diagnostics??[]).filter(d=>d.category===ts.DiagnosticCategory.Error).length,0);
const m={exports:{}};new Function('module','exports',out.outputText)(m,m.exports);
test('three distinct Volokolamsk locations retain their own published reception hours',()=>{
 const rows=m.exports.OBLAST_OPERATIONAL_EVIDENCE;
 assert.equal(rows.length,2);
 for(const r of rows){assert.ok(new URL(r.sourceUrl).hostname.endsWith('.sudrf.ru'));assert.ok(read('lib/official-reference-courts.ts').includes('slug:"'+r.courtSlug+'"'));}
 const v=m.exports.oblastOperationalEvidence('volokolamsk-city-court');
 assert.equal(v.offices.length,3);assert.equal(new Set(v.offices.map(x=>x.address)).size,3);
 assert.ok(v.offices[1].address.includes('Калинина'));assert.ok(v.offices[2].address.includes('Шамонина'));
 assert.equal(m.exports.oblastOperationalEvidence('istra-city-court').sourceLastUpdated,'2025-10-21');
 assert.equal(m.exports.oblastOperationalEvidence('unknown'),undefined);
 const page=read('_components/oblast-individual-sections.tsx');assert.match(page,/operational\.offices\.map/);assert.match(page,/operational\.sourceUrl/);assert.match(page,/не удостоверены/);
});
