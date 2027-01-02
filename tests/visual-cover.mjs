import assert from 'node:assert/strict';
import {Day} from '../src/today.js';
import fs from 'node:fs';
const day=new Day({}); const D=day.epoch(new Date());
const a={D,id:'number',g:0,t:'Find a chair doing another job.',m:'chair',l:'numeral',a:null,ph:null,c:1,y:'Today',done:'10:20'};
const b={D,id:'note',g:3,t:'Write what the cold smells like.',m:'snow',l:'lines',a:null,ph:null,c:2,y:'Today'};
const c={D,id:'photo',g:0,t:'Read the street by its signs. Keep one.',m:'letter',l:'photo',a:null,ph:'r2_i01b',c:0,y:'Today'};
const original=[a,b,c]; const pages=[{...a}], seen={original:D};
day.live=true;day.state={deck:{v:5,n:0,D,L:original},finds:[],pages,seen};
const fixed=day.dayDeck();
assert.equal(fixed.v,6);assert.deepEqual(fixed.L.map(x=>x.id),['photo','number','note']);
assert.equal(fixed.L[0],c);assert.equal(fixed.L[1],a);assert.equal(fixed.L[2],b);
assert.deepEqual(original,[a,b,c]);assert.equal(pages[0].l,'numeral');assert.equal(day.state.seen,seen);
assert.equal(day.dayDeck(),fixed,'migration is stable within a session');
day.state.deck={v:5,n:1,D,L:original};const partial=day.dayDeck();assert.equal(partial.n,1);assert.equal(partial.L[0],a);assert.equal(partial.L[1],c);assert.equal(partial.L[2],b);
day.state.deck={v:5,n:3,D,L:original};const allTorn=day.dayDeck();assert.equal(allTorn.n,3);assert.equal(allTorn.L,original);
assert.equal(day.visualOpening(allTorn.L,D)[0],c);
const date={...a,l:'date',a:'chawan'};assert.equal(day.isCover(date),false);
const missing={...a,m:'snow',ph:null,a:null};const x=day.visualOpening([missing,b],D)[0];assert.ok(day.isCover(x));assert.equal(x.id,missing.id);assert.equal(x.t,missing.t);assert.equal(x.done,missing.done);
const old={...c,D:D-1,id:'old'};assert.deepEqual(day.visualOpening([old],D),[old]);
const engraved={...a,l:'object',a:'chawan'};assert.equal(day.isCover(engraved),true);
const own={...c,ph:'*',of:'mine'};assert.ok(!day.isCover(own));assert.ok(day.isCover(own,[{id:'mine',img:'asset'}]));
let count=0,types={},seenBefore={};
for(const zone of ['Asia/Shanghai','Australia/Sydney','America/Bogota','Europe/London']){
 const app=new Day({});const season=app.season;app.season=(d)=>season.call(app,d,zone);
 let seen={};
 for(let i=0;i<1461;i++){
  const date=new Date(2027,0,1+i), dayDeck=app.pickDay(date,[],seen);
  assert.equal(dayDeck.length,3);assert.ok(app.isCover(dayDeck[0]),JSON.stringify(dayDeck[0]));
  assert.equal(new Set(dayDeck.map(x=>x.id)).size,3);
  for(const leaf of dayDeck)seen[app.name(leaf.t)]=leaf.D;
  types[dayDeck[0].l]=(types[dayDeck[0].l]||0)+1;count++;
 }
}
console.log('Strict front cover checked across',count,'days in 4 zones:',types);
console.log('v5 numeral-first migration, torn cursor, prior saved pages and all-torn restoration verified.');
