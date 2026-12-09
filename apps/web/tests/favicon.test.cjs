'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const root=path.join(__dirname,'..');
const read=p=>fs.readFileSync(path.join(root,p));
function pngSize(b,n){assert.equal(b.subarray(0,8).toString('hex'),'89504e470d0a1a0a');assert.equal(b.readUInt32BE(16),n);assert.equal(b.readUInt32BE(20),n);}
test('one shared site favicon brand, scalable and real raster images',()=>{
 const svg=read('public/favicon.svg').toString();
 assert.match(svg,/viewBox="0 0 120 120"/);assert.match(svg,/#bd2a32/);assert.doesNotMatch(svg,/<script|<text|href=/i);
 pngSize(read('public/favicon.png'),120);pngSize(read('public/apple-touch-icon.png'),180);
 const ico=read('public/favicon.ico');assert.equal(ico.readUInt16LE(0),0);assert.equal(ico.readUInt16LE(2),1);assert.equal(ico.readUInt16LE(4),3);
 for(let i=0;i<3;i++){const p=6+16*i,n=[16,32,48][i],len=ico.readUInt32LE(p+8),off=ico.readUInt32LE(p+12);assert.equal(ico[p],n);assert.equal(ico[p+1],n);assert.ok(off+len<=ico.length);pngSize(ico.subarray(off,off+len),n);}
});
test('global Next metadata exposes icons and robots does not block them',()=>{
 const layout=read('app/layout.tsx').toString();
 for(const url of ['/favicon.ico','/favicon.png','/favicon.svg','/apple-touch-icon.png'])assert.ok(layout.includes("url: '"+url+"'"));
 const robots=read('app/robots.ts').toString();assert.match(robots,/allow: '\/'/);assert.doesNotMatch(robots,/favicon|apple-touch/);
});
