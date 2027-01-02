import assert from 'node:assert/strict';
import fs from 'node:fs';
import {Day} from '../src/today.js';
import {FIELD,VARIANTS,PHOTO_PLATES} from '../src/field-images.js';
import {App} from '../src/app.js';
const canvas={getContext:()=>({font:'',measureText:t=>({width:t.length*14}),fillRect(){},beginPath(){},arc(){},fill(){},moveTo(){},lineTo(){},stroke(){},putImageData(){},createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)})}),toDataURL:()=> 'data:image/png;base64,AA'};
globalThis.document={createElement:(t)=>canvas};
const d=new Day({}); d.ink=()=>canvas.toDataURL();
assert.equal(d.bank().length,400);
for(const [key,variants] of Object.entries(VARIANTS)){
 const found=new Set(Array.from({length:12},(_,i)=>d.variant(key,20820+i)));
 assert.deepEqual([...found].sort(),[...variants].sort(),key);
 for (const variant of variants) assert.ok(d.art()[variant]||FIELD[variant],variant);
}
const used=new Set(), seen={}; let leaves=0;
for(let i=0;i<732;i++){
 const date=new Date(2027,0,1+i);
 const L=d.pickDay(date,[],seen);
 assert.ok(['photo','plate','object','print','bare','date','numeral'].includes(L[0].l),JSON.stringify(L[0]));
 for(const x of L){
  const key=x.ph||x.a;
  if(key){used.add(key);assert.ok(!VARIANTS[key]||VARIANTS[key].includes(key),'unapproved '+key);}
  const face=d.face(x,{}); if(face.img&&!face.img.startsWith('data:')) assert.ok(fs.existsSync(face.img),face.img);
  assert.ok(face.t); assert.ok(!face.img||face.img!=='undefined');seen[d.name(x.t)]=x.D;leaves++;
 }
}
const expected=Object.values(VARIANTS).flat().filter(k=>k.startsWith('r2_'));const missed=expected.filter(k=>!used.has(k));console.log('732 days',leaves,'new image keys reached',expected.length-missed.length,'missed',missed);
assert.equal(missed.length,0);
const D=d.epoch(new Date()); const old=d.pickDay(new Date(),[],{}); const stable={...old[1],id:'test-kept',done:'today',l:'photo',ph:'q_letter',a:null};const x={...old[0],id:'test-pending',l:'photo',ph:'q_face',a:null}, archived={id:'test-kept',ph:'q_letter'};
d.live=true;d.state={deck:{D,v:4,n:1,L:[stable,x,old[2]]},pages:[archived],finds:[],seen:{}};const migrated=d.dayDeck();assert.equal(migrated.v,5);assert.equal(migrated.n,1);assert.equal(migrated.L[0],stable);assert.equal(migrated.L[1].ph,'r2_i02c');assert.equal(migrated.L[1].id,x.id);assert.equal(archived.ph,'q_letter');
const files=JSON.parse(fs.readFileSync('sw.js','utf8').match(/FILES = (\[.*?\]);/)[1]); assert.ok(files.every(f=>f==='./'||fs.existsSync(f)));assert.ok(expected.every(k=>files.includes(FIELD[k][0])));assert.ok(files.includes('assets/r2_species_cup.webp'));
console.log('Migration, source keys, layout and offline completeness OK');
