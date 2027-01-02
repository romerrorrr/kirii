import assert from 'node:assert/strict';
import fs from 'node:fs';
import { HANGZHOU, ALL_PLACES, CITIES, WHO, TIMES, AREAS, cityAreas, hasCity, locationMatch, recommend, planFor, today, light, cityDay, lensNow, areaForLocation, savedPlans, createWalk, upgradeWalk, pauseWalk, elapsed } from '../src/explore.js';
import { LENS_PLACES, HOME, AREA_LABEL } from '../src/explore-lenses.js';
import { App } from '../src/app.js';
globalThis.document={createElement:()=>({getContext:()=>({measureText:t=>({width:t.length*14})}),toDataURL:()=> 'data:image/png;base64,AA'})};
assert.equal(HANGZHOU.length,12);
for(const p of HANGZHOU){assert.ok(!p.img,p.id);assert.ok(p.source.startsWith('https://'));assert.equal(p.clues.length,7);assert.ok(p.clues.every(x=>x.length===2));}
assert.equal(ALL_PLACES.length,174); const GUIDES=ALL_PLACES.slice(0,42); assert.equal(CITIES.length,8);
assert.equal(new Set(ALL_PLACES.map(p=>p.id)).size,174);
assert.equal(new Set(ALL_PLACES.map(p=>p.no)).size,174);
for(const p of GUIDES){assert.ok(p.draw?.length>1&&!p.img,p.id);assert.ok(p.source.startsWith('https://'));assert.equal(p.clues.length,7);assert.ok(p.clues.every(c=>c.length===2));}
// Every place belongs to one perspective, with its own facts and four clues short enough for a ticket.
for(const p of ALL_PLACES){assert.ok(p.home>=0&&p.home<7,p.id);assert.equal(p.note.clues.length,4,p.id);assert.equal(p.note.facts.length,p.home===1?2:3,p.id);assert.ok(p.note.clues[0].length<=76&&p.note.clues.every(c=>c.length<=88),p.id);assert.ok(AREA_LABEL[p.area],p.id);}
for(const p of LENS_PLACES){assert.match(p.source,/^https:\/\/[^/]+\/.+/,p.id);assert.equal(p.draw[0],p.home);assert.ok(p.point.length===2&&p.why&&p.access&&p.local);}
assert.ok(Object.keys(HOME).every(id=>GUIDES.some(p=>p.id===id)));
let cases=0;
for(const city of CITIES){
 const distinct=new Set(), pack=ALL_PLACES.filter(p=>p.city===city);
 assert.equal(pack.length,{Hangzhou:25,Madrid:22,Lisbon:22}[city]||21);assert.ok(cityAreas(city).length>=3);
 for(let wi=0;wi<7;wi++)for(let time=0;time<5;time++)for(const [area] of cityAreas(city)){
   cases++;const P=recommend({city,area,wi,time});assert.ok(P.length>=3&&P.length<=4,city+' '+area);assert.equal(new Set(P.map(p=>p.id)).size,P.length);assert.ok(P.some(p=>!p.real));assert.ok(P.every(p=>p.wi===wi&&p.time===time&&p.three.length===[1,2,3,4,4][time]));
   assert.ok(P.filter(p=>p.real).every(p=>p.city===city&&(area==='all'||pack.find(x=>x.id===p.id).area===area)));
   if(time===0)assert.ok(P.every(p=>!p.real));
   if(area==='all'&&time===2)distinct.add(P.filter(x=>x.real).map(p=>p.id).join('/'));
 }
 // the promise of the dial: turning it changes every named place, at any length of walk
 for(const time of [1,2,3,4]){const L=Array.from({length:7},(_,wi)=>recommend({city,wi,time}).filter(p=>p.real));assert.ok(L.every(P=>P.length===(time===1?2:3)&&P.every(p=>p.own)),city+' '+time);const ids=L.flat().map(p=>p.id);assert.equal(new Set(ids).size,ids.length,city+' perspectives must not share places');}
 assert.equal(distinct.size,7);
 const p=pack.find(p=>p.point);assert.ok(p);const near=locationMatch({lat:p.point[0],lon:p.point[1],accuracy:50});assert.equal(near.city,city);
}
assert.ok(recommend({city:'Lisboa',wi:0,time:2}).some(p=>p.real&&p.city==='Lisbon'));
assert.ok(recommend({city:'Dublín',wi:0,time:2}).some(p=>p.real&&p.city==='Dublin'));
assert.ok(recommend({city:'Tokio',wi:0,time:2}).some(p=>p.real&&p.city==='Tokyo'));
assert.ok(recommend({city:'Bogota',wi:0,time:2}).some(p=>p.real&&p.city==='Bogotá'));
assert.ok(recommend({city:'Madrid',wi:0,time:2}).filter(p=>p.real).every(p=>p.mapUrl.startsWith('https://maps.apple.com/search?query=')));
const first=recommend({city:'Madrid',wi:0,time:2})[0];
const again=recommend({city:'Madrid',wi:0,time:2,history:Array.from({length:5},()=>({plan:first,endedAt:Date.now()}))});
assert.notEqual(first.id,again[0].id,'recent repeats should rotate when other suitable places exist');
console.log('Validated '+cases+' combinations across eight city guides.');
assert.ok(recommend({city:'Seoul',wi:3,time:3}).every(p=>!p.real&&!p.mapUrl&&p.city==='Seoul'));
assert.ok(recommend({city:'杭州',area:'canal',wi:0,time:2}).some(p=>p.real&&p.city==='Hangzhou'));
assert.equal(areaForLocation({lat:30.3203,lon:120.135,accuracy:60}),'canal');
assert.equal(areaForLocation({lat:40,lon:116,accuracy:40}),null);
assert.equal(areaForLocation({lat:30.32,lon:120.13,accuracy:3000}),null);
// Light, markets and seasons follow the day and the clock of each city.
const jan=Date.UTC(2027,0,2,12), near=(a,b)=>Math.abs(a.split(':')[0]*60+ +a.split(':')[1]-(b.split(':')[0]*60+ +b.split(':')[1]))<=2;
assert.ok(near(light('Madrid',null,jan).set,'18:00'));assert.ok(near(light('London',null,jan).set,'16:04'));assert.ok(near(light('Tokyo',null,jan).set,'16:39'));assert.ok(near(light('Hangzhou',null,jan).set,'17:10'));assert.ok(near(light('London',null,Date.UTC(2027,5,21,12)).set,'21:21'));
assert.deepEqual(cityDay('Hangzhou',Date.UTC(2027,0,2,20)),{day:0,month:1});assert.deepEqual(cityDay('Bogotá',Date.UTC(2027,0,3,3)),{day:6,month:1});
const tagOf=(id,now)=>{const p=ALL_PLACES.find(x=>x.id===id);return today(planFor(p,p.home,2),now).tag;};
assert.equal(tagOf('mad-rastro',jan),'Next: Sunday');assert.equal(tagOf('mad-rastro',jan+864e5),'Today, Sunday');assert.equal(tagOf('mad-quinta-molinos',jan),'Better in February');assert.match(tagOf('mad-debod',jan),/^Golden from 17:1/);
assert.equal(recommend({city:'Madrid',wi:2,time:2,now:jan+864e5})[0].note.days[0],0);assert.match(lensNow('Madrid',2,jan+864e5),/markets today/);assert.equal(lensNow('Seoul',1,jan),'Three free walks');
assert.ok(today(planFor(ALL_PLACES[0],1,2),jan).facts.length===0,'a guide seen from another perspective keeps its general clues');
const freeNames=Array.from({length:7},(_,wi)=>recommend({city:'Seoul',wi,time:0}).map(p=>p.name)).flat();assert.equal(new Set(freeNames).size,21);
const plan=planFor(HANGZHOU[0],1,1);assert.equal(plan.duration,'15 min');assert.ok(plan.mapUrl.includes('uri.amap.com/search'));assert.ok(new URL(plan.mapUrl).searchParams.get('keyword').includes('拱宸桥'));
assert.notEqual(plan.task,planFor(HANGZHOU[0],0,1).task);
let w=createWalk(plan,100000);assert.equal(elapsed(w,111000),11);w=pauseWalk(w,111000);assert.equal(elapsed(w,180000),11);w=pauseWalk(w,180000);assert.equal(elapsed(w,192000),23);const upgraded=upgradeWalk({tk:1,wi:2,t:90,ids:['mine'],off:true},200000);assert.equal(upgraded.plan.no,'019');assert.equal(elapsed(upgraded,900000),90);assert.deepEqual(upgraded.ids,['mine']);
assert.equal(savedPlans({0:true,[plan.planId]:plan}).length,2);
const app=new App({live:false,start:'dial'});app.ink=()=> 'data:image/png;base64,AA';app.state.samples=false;app.setState=(o)=>Object.assign(app.state,typeof o==='function'?o(app.state):o);app.petEvent=()=>{};app.petDraw=()=>{};app.petLife=()=>{};app.calm={matches:true};app.pt={};app.mind={shots:0,said:{}};app.ease=(duration,fn,done)=>{fn(1);if(done)done();};
let v=app.renderVals();assert.equal(v.city,'Hangzhou');v.openCity();v=app.renderVals();assert.equal(v.areaOptions.length,7);assert.equal(v.cityOptions.length,8);v.cityOptions.find(opt=>opt.city==='Madrid').choose();v=app.renderVals();assert.equal(v.city,'Madrid');assert.ok(v.areaOptions.length>=3);assert.ok(v.tickets.some(t=>t.real&&t.city==='Madrid'));v.cityOptions.find(opt=>opt.city==='Hangzhou').choose();v=app.renderVals();v.areaOptions.find(a=>a.label.includes('Grand Canal')).choose();
v=app.renderVals();assert.equal(app.state.area,'canal');v.nextLens();v=app.renderVals();assert.equal(v.who,'The Filmmaker');app.state.time=1;v=app.renderVals();v.findDetour();v=app.renderVals();assert.ok(v.tickets.length>=3);assert.ok(v.vTickets);
const ticket=v.tickets.find(t=>t.real);ticket.save();v=app.renderVals();assert.ok(v.waiting.some(t=>t.no===ticket.no));v.tickets.find(t=>t.planId===ticket.planId).open();
v=app.renderVals();assert.ok(v.vPlace);assert.equal(v.tk.name,ticket.name);assert.equal(v.tk.duration,'15 min');v.begin();v=app.renderVals();assert.ok(v.vWalk);assert.equal(app.state.walk.plan.planId,ticket.planId);assert.equal(v.wGoal,'Plan: 15 min');assert.ok(!app.state.saved[ticket.planId]);
const initialClue=v.wClue;v.wNext();v=app.renderVals();assert.notEqual(v.wClue,initialClue);
v.wOff();assert.ok(app.state.walk.off);v=app.renderVals();v.wOff();assert.ok(!app.state.walk.off);
// Change the dial/area while active; the saved walk still uses its own immutable plan.
app.state.city='Other city';app.state.area='all';app.state.a=0;app.state.time=4;
app.state.v='print';app.state.shot={kind:'photo',img:'assets/r2_i02c.webp',title:'A canal detail',tags:[{n:'Found faces',x:80,y:80,r:0}]};
v=app.renderVals();v.keep();assert.equal(app.state.finds[0].p,ticket.name);assert.equal(app.state.finds[0].walkCity,'Hangzhou');assert.equal(app.state.finds[0].walkId,app.state.walk.id);assert.equal(app.state.walk.ids.length,1);
const reopened=new App({live:true,start:'walk',saved:JSON.parse(JSON.stringify({walk:app.state.walk,finds:app.state.finds,city:app.state.city,area:app.state.area,exploreVersion:1}))});reopened.ink=app.ink;v=reopened.renderVals();assert.equal(v.wName,ticket.name);assert.ok(v.wCnt.includes('1 find'));
app.state.v='walk';v=app.renderVals();v.finish();v=app.renderVals();assert.equal(app.state.walk,null);assert.equal(app.state.walks[0].plan.planId,ticket.planId);assert.equal(app.state.walks[0].ids[0],app.state.finds[0].id);assert.ok(v.aWalks);assert.ok(v.walks[0].ph[0].has);
app.state.v='dial';app.state.city='Other city';v=app.renderVals();v.findDetour();v=app.renderVals();const free=v.tickets[0];assert.equal(free.real,false);free.open();v=app.renderVals();v.begin();v=app.renderVals();v.finish();v=app.renderVals();assert.ok(v.sFinishWalk);v.discardWalk();assert.equal(app.state.walk,null);assert.equal(app.state.walks.length,1);
// A card kept when Explore still had photographs opens as a drawing
{const old={...planFor(HANGZHOU[0],0,2),draw:undefined,img:'assets/exp_gongchen.webp'};app.state.saved={[old.planId]:old};app.state.v='tickets';const seen=JSON.stringify(app.renderVals());assert.ok(seen.includes(old.name)&&!seen.includes('exp_'));}
const cache=JSON.parse(fs.readFileSync('sw.js','utf8').match(/FILES = (\[.*?\]);/)[1]);assert.ok(!cache.some(f=>f.includes('exp_')||f.includes('assets/ph/')));
// Every photograph exists, is small, says whose it is, and may be used
{const {PHOTOS}=await import('../src/photos.js'),{photoFile}=await import('../src/tiles.js');for(const [id,[by,licence,url]] of Object.entries(PHOTOS)){assert.ok(fs.statSync(photoFile(id)).size<70000,id);assert.ok(by&&!by.includes('@'),id);assert.ok(/^(CC0|CC BY(-SA)? \d\.\d( \w\w)?|Public domain|PD.*)$/.test(licence),id+' '+licence);assert.ok(url.startsWith('https://commons.wikimedia.org/wiki/File:'),id);}assert.equal(fs.readdirSync('assets/ph').length,Object.keys(PHOTOS).length);}
assert.ok(['src/explore.js','src/explore-cities.js','src/explore-lenses.js','src/plates.js'].every(f=>cache.includes(f)));
console.log('Explore: 174 places, each in one perspective; every card a print or a drawing, multi-city lens/time/area cases, geographic fallback, stable tickets, pause/resume/reload, capture linked to contact sheet and empty walk discard verified.');
