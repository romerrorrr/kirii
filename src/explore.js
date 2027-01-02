// Explore is an offline, editorial field guide. No location or media leaves the phone.
// Named sites are verified source-backed suggestions, not live opening-hours or route estimates.
import { EXPLORE_PHOTOS } from './explore-photos.js';
import { EXTRA_PLACES } from './explore-cities.js';
import { LENS, ZONE, HOME, LENS_PLACES, AREA_LABEL } from './explore-lenses.js';
import { dusk } from './plates.js';

export const WHO = [['The Architect', 'How a building stands, and what it is made of.'], ['The Filmmaker', 'Where the light is, and at what time.'], ['The Collector', 'A set to complete, and the odd one out.'], ['The Designer', 'A problem, and the shape that solved it.'], ['The Archaeologist', 'What was here before, and its traces.'], ['The Naturalist', 'What is alive here this month.'], ['The Wanderer', 'A start, a rule, and no destination.']];
export const TIMES = ['5 min', '15 min', '30 min', '1 hour', 'Open'];
export const MINUTES = [5,15,30,60,null];
export const AREAS = [
  ['all','All Hangzhou'],['canal','Grand Canal · Gongshu'],['old','Old City · Shangcheng'],['lake','West Lake · Xihu'],['hills',AREA_LABEL.hills],['river',AREA_LABEL.river],['north',AREA_LABEL.north]
];
const src = (n) => 'https://www.ehangzhou.gov.cn/'+n+'.htm';
const publicStreet = 'Observe from public streets and paths. Check local restrictions; do not enter homes or gated areas.';
const garden = 'Check opening hours and any ticket requirement before visiting. Stay on marked paths.';
const gate = 'Exterior and public approaches only. Check current visitor access before entering.';
const color = ['#173CAD','#761D29','#C3CE79'];
// Two specific prompts per lens, plus two place-specific observations for longer visits.
// Scores express editorial relevance, not visitor ratings. Coordinates are approximate
// reference points from the source photos/category, used for on-device ranking only.
const data = [
['gongchen','101','Gongchen Bridge','拱宸桥','canal','Stone bridge',15,30,[5,5,3,4,5,3,4],[30.320261,120.135031],src('2024-06/26/c_290029'),publicStreet,
 'Three linked stone arches make the canal a lesson in rhythm and scale.',[
 ['Trace the three arch openings.','Find the joint between a step and its railing.'],['Frame one arch from the bank.','Let a boat cross a still frame.'],['Find three different edge details.','Compare the textures of worn stone.'],['Sketch a curve that repeats.','Find how a railing guides the hand.'],['Look for a patch in the stone.','Compare the surfaces where feet have passed.'],['Watch ripples meeting the bridge.','Find green life beside the water.'],['Take the opposite bank’s view.','Notice something outside the postcard.']
 ],['Keep the shadow under an arch.','Make a second view at a different height.']],
['qiaoxi','102','Qiaoxi lanes','桥西历史文化街区','canal','Historic lanes',15,30,[5,3,5,5,5,2,4],null,src('2023-07/06/c_285632'),publicStreet,
 'Small lanes and restored warehouses beside Gongchen Bridge contain layers of trade and craft.',[
 ['Study the threshold of a lane.','Compare a wall and its roof line.'],['Find a frame within an alley.','Watch light pass across one doorway.'],['Collect three different door handles.','Find a shop sign that looks handmade.'],['Look at a craft-shop label.','Find a pattern in a window or screen.'],['Look for a repair in an old wall.','Find old and new materials touching.'],['Notice a plant in a narrow gap.','Compare shaded and sunny edges.'],['Choose an overlooked public lane.','Keep one detail most people walk past.']
 ],['Photograph one threshold without entering.','Find an object which hints at its previous use.']],
['xiaohe','103','Xiaohe waterside','小河直街','canal','Canal neighbourhood',15,30,[4,5,4,4,4,4,5],[30.308495,120.132773],src('2024-05/17/c_289636'),publicStreet,
 'A neighbourhood where three waterways meet, with small passages and waterfront edges.',[
 ['Notice how houses meet the water.','Find a connection between a lane and bank.'],['Hold a frame of water and a wall.','Record a moving reflection for three seconds.'],['Compare three different waterside edges.','Keep a detail from a street-facing window.'],['Notice how a sign fits a narrow street.','Find a useful shape among small railings.'],['Look at a worn public stone edge.','Find a trace of former canal trade.'],['Watch colour change on the water.','Notice a plant growing from a seam.'],['Follow a public lane toward the water.','Stop when a quiet detail catches your eye.']
 ],['Record one sound from the bank.','Compare the built edge with its reflection.']],
['dadou','104','Dadou Road','大兜路历史文化街区','canal','Canal street',15,30,[4,3,5,5,5,3,3],[30.300350,120.142267],src('2018-08/15/c_271653'),publicStreet,
 'A canal-side street with old dwellings, silk-warehouse history and the Xiangji Temple exterior.',[
 ['Compare an old façade and a newer one.','Look at the proportions of a public doorway.'],['Frame the temple gate from the street.','Film light falling across an exterior surface.'],['Collect two styles of shop sign.','Notice three different seats or railings.'],['Study a hand-painted character.','Find a geometric detail in a gate.'],['Find a visible trace of former storage.','Look for an old surface beside a modern use.'],['Notice the plants at street edges.','Watch the canal light shift.'],['Walk along a quieter public stretch.','Find one object with an unexpected job.']
 ],['Keep one street-side detail from the old houses.','Compare the temple approach and a nearby façade.']],
['fuyi','105','Fuyi Granary','富义仓','canal','Former granary',15,30,[5,3,3,4,5,2,4],[30.295256,120.149844],src('2022-03/16/c_279887'),gate,
 'A historic former granary on the canal, now a cultural landmark. Its exterior suggests repeating storage structures and changing uses.',[
 ['Compare the widths of old bays.','Find a seam between timber and masonry.'],['Frame repetition along the façade.','Find a shadow that changes the rhythm.'],['Notice repeated doors or bays.','Look for one that breaks the pattern.'],['Compare the spacing of openings.','Find an adapted sign or threshold.'],['Look for evidence of earlier use.','Compare refurbished and older details.'],['Find where plants meet masonry.','Listen for water or wind nearby.'],['Observe what surrounds the entrance.','Find a quiet detail outside the main route.']
 ],['Study a public-facing timber surface.','Keep a wider frame that explains the detail.']],
['hefang','106','Hefang Street','河坊街','old','Historic street',15,30,[3,4,5,5,5,2,4],[30.242420,120.163178],src('2023-11/23/c_287837'),publicStreet,
 'An old commercial pedestrian street where signs, shopfronts and everyday craft can become observations.',[
 ['Compare the depth of two shopfronts.','Find where an awning meets a building.'],['Frame the street through a shopfront edge.','Observe passing silhouettes without filming faces closely.'],['Collect three signs of different styles.','Find two objects with similar shapes.'],['Study the lettering of an old shop sign.','Compare packaging or display shapes from the street.'],['Look for a worn surface at a threshold.','Find an old trade represented by a shopfront.'],['Notice plants growing in the built street.','Look for a shadow with a plant shape.'],['Choose a less busy public side street.','Keep a detail at knee height.']
 ],['Record a sign rather than an entire shop.','Compare the sound of a quiet edge with the main street.']],
['imperial','107','Imperial Street','南宋御街（中山中路）','old','Historic street',15,30,[5,4,4,5,5,2,4],null,src('2020-10/15/c_275083'),publicStreet,
 ' Zhongshan Middle Road mixes older commercial architecture with later street buildings.'.trim(),[
 ['Compare two façades from different eras.','Look for a rhythm of openings.'],['Make a frame with two building layers.','Wait for a shadow to cross the street.'],['Find three different public signs.','Collect contrasting door or window shapes.'],['Compare lettering at two storefronts.','Find one small detail designed for a hand.'],['Look for a visible trace of a former shop.','Notice a repaired edge rather than guessing its age.'],['Find one plant framed by masonry.','Watch how tree shadows fall on the pavement.'],['Observe a quiet edge away from the crowds.','Keep a fragment instead of the whole view.']
 ],['Compare two storefront materials.','Take a second photograph from a different height.']],
['beishan','108','Beishan lakeside','北山街（断桥附近）','lake','Lake edge',15,30,[3,5,3,3,3,5,5],[30.256556,120.136383],src('2025-08/11/c_294859'),publicStreet,
 'From the north shore, framed views join water, distant hills, trees and the city.',[
 ['Observe how a path meets the lake.','Find how a wall frames a view.'],['Frame a distant hill behind passing movement.','Hold a shot of water for five seconds.'],['Collect three shapes at the water’s edge.','Compare the silhouettes of lakeside trees.'],['Find a naturally framed landscape.','Sketch a line where land meets water.'],['Notice an older-looking public wall.','Compare old and new details without assigning a date.'],['Watch the difference between water and leaves.','Look for movement in a still-looking scene.'],['Walk a short section of public shore.','Turn away from the famous view and keep a small detail.']
 ],['Keep a wide frame and one close detail.','Listen to the lake edge without recording people.']],
['quyuan','109','Quyuan Garden','曲院风荷','lake','Lake garden',15,30,[4,5,4,4,2,5,4],[30.250660,120.129331],src('2021-03/29/c_276780'),garden,
 'A West Lake garden of water, paths and seasonal vegetation; lotus blooms are seasonal, not guaranteed.',[
 ['Compare path, pavilion and water.','Notice the transition between shelter and open sky.'],['Frame a reflection from the path.','Watch the water change for a few seconds.'],['Find three leaf or stem shapes.','Compare two edges beside the water.'],['Find a recurring curve in the landscape.','Look for negative space between branches.'],['Observe a worn edge on a public path.','Compare materials repaired at different times.'],['Look for a seasonal plant detail.','Notice light, water and wind together.'],['Find a small overlooked patch of garden.','Stop where the view becomes quiet.']
 ],['Take a second picture of the same reflection.','Find the smallest visual detail near the path.']],
['guozhuang','110','Guo’s Villa','郭庄（汾阳别墅）','lake','Garden & pavilion',30,60,[5,5,4,5,4,4,3],null,src('2018-08/15/c_271651'),garden,
 'A garden estate whose pavilion, pond and borrowed views offer deliberate framing and layered spaces.',[
 ['Observe one framed view through a public opening.','Compare the pavilion and the water edge.'],['Frame a garden view through a window or doorway.','Wait for the reflection to change.'],['Compare several permitted exterior details.','Find two different stone or timber textures.'],['Find a carefully repeated geometric shape.','Study the negative space around an opening.'],['Look at an old material alongside a repair.','Notice evidence of maintenance without assigning a date.'],['Observe the boundary between plants and water.','Look for contrasting leaf textures.'],['Find a view between two spaces.','Keep a small detail instead of a landmark.']
 ],['Make a photograph of an architectural frame.','Return to the same view at another height.']],
['manao','111','Ma’nao Temple','玛瑙寺（连横纪念馆）','lake','Historic courtyard',30,30,[5,5,3,4,5,3,3],[30.259203,120.140495],src('2025-08/11/c_294859'),gate,
 'A historic place on Beishan Street, noted for its doorway framing the lake. Confirm current access.',[
 ['Observe how a doorway frames the outside.','Find the difference between enclosure and view.'],['Compose a frame within a frame from a permitted area.','Keep a still image before and after moving.'],['Find repeated doorway or wall details.','Compare visible stone textures.'],['Study the proportion of a rectangular opening.','Find a contrast between frame and background.'],['Notice a worn threshold from a public area.','Compare older and restored surfaces.'],['Look for foliage against a wall.','Observe a shadow beside an exterior path.'],['Pause at an accessible threshold.','Choose a detail outside the popular view.']
 ],['Keep an exterior detail if the courtyard is closed.','Find a second framing device along Beishan Street.']],
['yunqi','112','Yunqi bamboo path','云栖竹径','hills','Bamboo trail',30,60,[3,5,3,3,2,5,5],null,src('2022-08/10/c_281265'),garden,
 'A marked woodland path among bamboo and creeks. Weather, daylight and entry conditions matter.',[
 ['Notice how the path responds to the terrain.','Compare a built edge and a natural one.'],['Make a frame of parallel bamboo stems.','Record light moving through leaves.'],['Find three different bamboo or leaf details.','Compare textures without picking anything.'],['Study a natural pattern of repeating lines.','Find a contrast between path and foliage.'],['Notice signs of human maintenance on the path.','Look for wear without disturbing anything.'],['Compare light on two sides of a stem.','Listen for water, leaves or birds.'],['Take a permitted short section of the marked trail.','Pause at the first detail that surprises you.']
 ],['Keep a wide frame and a close texture.','Stop before the path gets dark or conditions change.']]
];
export const HANGZHOU = data.map(([id,no,name,local,area,kind,min,ideal,weights,point,source,access,why,clues,extra],i)=>({
 id,no,name,local,area,kind,min,ideal,weights,point,source,access,why,clues,extra, ...EXPLORE_PHOTOS[id],city:'Hangzhou',c:color[i%3],real:true
}));
export const CITIES = ['Hangzhou','Madrid','Barcelona','Lisbon','London','Dublin','Bogotá','Tokyo'];
// The first 42 guides have a home perspective with its own facts, and general clues for the other six.
const homed = p => { const h=HOME[p.id]; return h?{...p,home:h[0],note:{facts:h[1],clues:h[2],tag:h[3],...h[4]}}:p; };
export const ALL_PLACES = HANGZHOU.concat(EXTRA_PLACES.map((p,i)=>({...p,c:color[i%3],real:true}))).map(homed).concat(LENS_PLACES);
export const cityAreas = (city) => city==='Hangzhou'?AREAS:[['all','All '+city],...Array.from(new Set(ALL_PLACES.filter(p=>p.city===city).map(p=>p.area)),a=>[a,AREA_LABEL[a]])];
export const hasCity = city => ALL_PLACES.some(p=>p.city===city);
// Three walks for anywhere, different for each perspective. [name, where, why, facts, clues, photo or drawing]
const FREE = [
 [['One corner','Where two streets meet','Every corner is an argument between two buildings. Find out who won.',['Ask: which side is older?','Somebody who had to turn a corner','Count the materials: three or more'],['Count the materials on one corner.','Find the joint where two of them meet.','Find what keeps the rain out.','Draw the corner with five lines.'],'r2_i13d.webp'],
  ['Who holds the roof?','Any building with people in it','Follow the weight from the roof to the ground. It always leaves a trail.',['Whenever it was: the weight is still there','Nobody thanks this part','Columns, walls, or luck'],['Start at the top and follow the weight down.','Find a column that is doing nothing.','Look for the place that would worry you.','Knock: is it solid?'],['gallery']],
  ['This room','Wherever you are sitting','You know this room too well. Read it as if it were for sale.',['Look for a date on a window or a pipe','Whoever chose that door','What is under the paint?'],['Find how a wall meets the ceiling.','Look at one hinge as if it were a building.','Measure the room in steps.','Find the thing that was added later.'],['bays']]],
 [['One light','Any window or lamp','Forget the subject. Look for the light first and wait to see who walks in.',['Light from one side only','Nothing moves but what crosses it'],['Find a light that comes from one side.','Frame it before anybody is there.','Wait. Somebody will arrive.','Keep the frame after they leave.'],'r2_i03b.webp'],
  ['A film of feet','Any busy pavement','A whole street in the lowest twenty centimetres.',['Camera on the ground, horizon at the ankles','Six seconds, no faces'],['Put the camera on the ground.','Find the slowest pair of shoes.','Keep a shadow with no owner in frame.','Stop when a dog looks at the camera.'],['hills']],
  ['The last minute','A window facing west','Every day ends in front of somebody’s window. Today, yours.',['Window frame included, glass and all','One take from light to lamp'],['Start before it looks beautiful.','Find what goes dark first.','Keep the first lamp across the street.','Film the room, not the sky.'],['city']]],
 [['Five of a kind','One street','Choose anything: bells, chairs, letter boxes. After the third you will see them everywhere.',['You choose. Smaller is better','Five','The one that should not count, but does'],['Choose one kind of thing. Say it aloud.','Find the second. Compare them.','Find one that breaks your rule.','Put the five in order.'],'r2_i07e.webp'],
  ['One colour','Ten minutes around you','A colour is a collection somebody else started.',['Everything with the colour of your shoes','Six shades','A living one'],['Look at your shoes. That is the colour.','Find it in something useless.','Find it in something alive.','Find the one that is almost right.'],['button']],
  ['Keys, drawers, pockets','At home','The smallest museum in the city is a drawer nobody has sorted.',['What a single drawer contains','Seven things','The one you cannot explain'],['Open the messiest drawer.','Find two things that belonged together.','Find the oldest object in it.','Keep the one you cannot name.'],['key']]],
 [['Made for a hand','Any street or shop','Handles, buttons, lids. Somebody thought about your fingers.',['How does it say “push”?','A shape that fits a palm','Long before screens'],['Find a handle that explains itself.','Find one that lies.','See where hands have polished it.','Redraw it with one line less.'],'r2_i01b.webp'],
  ['A sign nobody reads','One block','The best signs disappear because they work.',['Say one thing to everybody','Two colours, one shape','Whenever somebody got lost'],['Find a sign that needs no words.','Find one that needs too many.','Look for a home-made one that works better.','Design the sign this street is missing.'],['postbox']],
  ['The repeated piece','Pavement, wall or cloth','Every pattern is one small decision, many times.',['Fill a surface with a single piece','Turn it, repeat it','Since the first basket'],['Find a pattern at your feet.','Isolate the smallest piece that repeats.','Find the place where it goes wrong.','See what happens at the edge.'],['keil']]],
 [['What was this?','Any old shop front','Nobody removes everything. There is always a hook, a letter, a step.',['Look above the sign','Whatever it sells today','A screw with nothing to hold'],['Look above the sign for an older one.','Find a screw that holds nothing.','Find a step worn in the middle.','Ask somebody over seventy.'],'r2_i15d.webp'],
  ['Layers of paint','One wall or door','A chip in a door is a calendar.',['The colour underneath','The colour on top','A chip the size of a coin'],['Find a chip. Count the colours.','Find the mark of a poster.','Look for a name that somebody tried to erase.','Find the most repaired metre of the wall.'],['wall']],
  ['Dig at home','The room you use most','If this room were found in a thousand years, what would they get wrong?',['Somebody else’s room','Yours, for a while','A mark you did not make'],['Find a mark you did not make.','Find one that you did.','Choose the object that would confuse them most.','Write its museum label.'],['foundations']]],
 [['One tree','The nearest one','You have passed it many times. Today, stay until it does something.',['Any month. It is never doing nothing','Who lives on it','Leaves, or the lack of them'],['Find the nearest tree. Learn its bark.','Count who is using it.','Look for next season: a bud, a seed.','Find where its roots lift the pavement.'],'r2_i32e.webp'],
  ['What grows in a crack','Any pavement','Nobody planted it, waters it or asked it to come.',['After rain is best','Five plants without a gardener','Get low. It is windier down there'],['Find a plant that nobody planted.','Find the smallest flower in the street.','Look for moss. Which way does it face?','Find one that is winning against concrete.'],['leaf']],
  ['Birds from here','A window','Five minutes at a window is a census.',['Early, or just before dark','Shape and flight before colour','One call, then its answer'],['Count the kinds of bird, not the birds.','Find who is in charge.','Wait for a call and its answer.','See where they go when they leave.'],['goose']]],
 [['Three coins','Where you are now','Let a coin be the guide. It has no favourite street.',['Your own door','Heads right, tails left, at every corner','After seven tosses'],['Toss a coin at every corner. Obey.','Keep what you find at the third corner.','If it sends you home, stop and look.','After seven tosses, find your way back.'],'r2_i19b.webp'],
  ['Follow a colour','Any street','Choose red. Let the next red thing tell you where to go.',['The first red thing you see','Walk to the next one you can see from there','When there is no more red'],['Find something red. Walk to it.','From there, find the next.','If you lose it, turn around once.','Keep the last red thing.'],['lanes']],
  ['Very slowly','One hundred metres','A hundred metres can take half an hour if you let it.',['Any door','Half your speed, then half again','When something makes you forget the rule'],['Walk at half your speed.','Half again.','Stop each time somebody overtakes you.','Keep the detail you would have missed.'],['alleys']]]
];
function freePlans(city,wi){
 return FREE[wi].map(([name,kind,why,facts,clues,pic],i)=>({id:'free'+wi+i,no:String(901+wi*3+i),name,local:'',kind,city,area:'Anywhere',why,home:wi,note:{facts,clues,tag:kind},real:false,c:color[(i+wi)%3],
  ...(typeof pic==='string'?{img:'assets/'+pic,alt:'Visual reference, not a specific destination'}:{draw:[wi,...pic]}),access:/home|sitting|window|room/i.test(kind)?'Wherever you are allowed to be.':'Stay in public, safe places. No route or destination is required.'}));
}
const fold = x=>String(x||'').normalize('NFD').replace(/[̀-ͯ]/g,'').trim().toLowerCase();
export const normalizeCity = raw => {
 const t=String(raw||'').trim().slice(0,28), f=fold(t), alias={hangzhou:'Hangzhou','杭州':'Hangzhou','杭州市':'Hangzhou',madrid:'Madrid',barcelona:'Barcelona',lisboa:'Lisbon',lisbon:'Lisbon',londres:'London',london:'London',dublin:'Dublin',bogota:'Bogotá',tokyo:'Tokyo',tokio:'Tokyo','東京':'Tokyo','东京':'Tokyo'};
 return Object.hasOwn(alias,f)?alias[f]:t||'Hangzhou';
};
export const areaLabel = (area,city='Hangzhou') => cityAreas(city).find(([id])=>id===area)?.[1] || 'All '+city;
const validLens = (wi) => Number.isInteger(wi)&&wi>=0&&wi<7?wi:0;
const validTime = (t) => Number.isInteger(t)&&t>=0&&t<5?t:2;
export const km = (a,b) => { const rad=Math.PI/180, x=(b[0]-a[0])*rad,y=(b[1]-a[1])*rad;return 6371*2*Math.asin(Math.sqrt(Math.min(1,Math.sin(x/2)**2+Math.cos(a[0]*rad)*Math.cos(b[0]*rad)*Math.sin(y/2)**2))); };
export function locationMatch(position){
 if(!position||!Number.isFinite(position.lat)||!Number.isFinite(position.lon)||!Number.isFinite(position.accuracy)||position.accuracy>1500)return null;
 const closest=ALL_PLACES.filter(x=>x.point).map(x=>({city:x.city,area:x.area,d:km([position.lat,position.lon],x.point)})).sort((a,b)=>a.d-b.d)[0];
 return closest&&closest.d+position.accuracy/1000<3?{city:closest.city,area:closest.area}:null;
}
export const areaForLocation = pos => locationMatch(pos)?.area || null;
export function mapFor(place){
 if(!place.real)return '';
 if(place.city==='Hangzhou')return 'https://uri.amap.com/search?keyword='+encodeURIComponent(place.local)+'&city='+encodeURIComponent('杭州')+'&view=map&callnative=1';
 return 'https://maps.apple.com/search?query='+encodeURIComponent(place.local+', '+place.city);
}
export function planFor(place,wi,time){
 wi=validLens(wi); time=validTime(time);
 const own=place.home===wi&&place.note, all=own?own.clues:[...(place.clues?.[wi]||place.clues?.[0]||place.note.clues),...(place.extra||[])];
 const clues=all.slice(0,[1,2,3,4,4][time]);
 return {...place,wi,time,own:!!own,planId:place.id+':'+wi+':'+time,task:clues[0],three:clues,who:WHO[wi][0],duration:TIMES[time],
  area:place.real?areaLabel(place.area,place.city):'Anywhere', mapUrl:mapFor(place), mapName:place.city==='Hangzhou'?'Amap':'Maps',alt:place.alt||(place.draw?'Drawing of ':'Reference photograph of ')+place.name,
  timeNote:place.real?'Observation time at the place. Travel and queues are not included.':'Start wherever you are. No travel required.'};
}
// What is true today: the hour of the light, market days and seasons, in the time of that city.
const DAYS=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'], MONTHS=['January','February','March','April','May','June','July','August','September','October','November','December'];
const clock=(ms,zone)=>new Intl.DateTimeFormat('en-GB',{timeZone:zone,hour:'2-digit',minute:'2-digit'}).format(ms);
export function cityDay(city,now=Date.now()){
 const q=Object.fromEntries(new Intl.DateTimeFormat('en-US',{timeZone:ZONE[city],weekday:'long',month:'numeric'}).formatToParts(now).map(x=>[x.type,x.value]));
 return {day:DAYS.indexOf(q.weekday),month:Number(q.month)};
}
const MIDDLE=Object.fromEntries(CITIES.map(c=>{const L=ALL_PLACES.filter(p=>p.city===c&&p.point);return [c,[0,1].map(i=>L.reduce((a,p)=>a+p.point[i],0)/L.length)];}));
const WEST=['north','north-east','east','south-east','south','south-west','west','north-west'];
export function light(city,point,now=Date.now()){
 const at=point||MIDDLE[city]; if(!at)return null; const d=dusk(at,now); if(!d.set)return null;
 return {golden:clock(d.golden||d.noon,ZONE[city]),set:clock(d.set,ZONE[city]),to:WEST[Math.round(d.az/45)%8]};
}
const isDay=(p,t)=>p.note?.days?.includes(t.day), isSeason=(p,t)=>p.note?.months?.includes(t.month);
export function today(plan,now=Date.now()){
 const n=plan.own&&plan.note; if(!n)return {tag:plan.kind,facts:[]};
 const t=cityDay(plan.real?plan.city:undefined,now); let tag=n.tag||plan.kind, L=n.facts;
 if(plan.wi===1){ const g=plan.real?light(plan.city,plan.point,now):null; L=[n.light||(g?'Golden from '+g.golden+'. Sunset '+g.set+', '+g.to:'The hour before sunset, or one lamp'),...L]; if(g&&!n.light)tag='Golden from '+g.golden; }
 if(n.days){ const next=[1,2,3,4,5,6,7].find(k=>n.days.includes((t.day+k)%7)); tag=isDay(plan,t)?'Today, '+DAYS[t.day]:'Next: '+DAYS[(t.day+next)%7]; }
 if(plan.real&&n.months){ const next=[1,2,3,4,5,6,7,8,9,10,11].find(k=>n.months.includes((t.month-1+k)%12+1)); tag=n.months.length===12?'All year':isSeason(plan,t)?'Good in '+MONTHS[t.month-1]:'Better in '+MONTHS[(t.month-1+next)%12]; }
 return {tag,month:t.month,facts:LENS[plan.wi].facts.map((k,i)=>({k,v:L[i]})).filter(x=>x.v)};
}
// One line for the dial: what this perspective has in this city right now.
export function lensNow(city,wi,now=Date.now()){
 city=normalizeCity(city); const L=ALL_PLACES.filter(p=>p.city===city&&p.home===wi), n=L.length, many=(k,one,more)=>k+' '+(k===1?one:more);
 if(!n)return 'Three free walks'; const t=cityDay(city,now);
 if(wi===1){const g=light(city,null,now);return g?'Golden today from '+g.golden:many(n,'scene','scenes');}
 if(wi===2){const m=L.filter(p=>isDay(p,t)).length;return m?many(m,'market today','markets today'):many(n,'collection','collections');}
 if(wi===5){const m=L.filter(p=>isSeason(p,t)).length;return m===n?'All '+n+' at their best now':m+' of '+n+(m===1?' at its best now':' at their best now');}
 return [many(n,'building to read','buildings to read'),,,many(n,'problem, solved','problems, solved'),many(n,'layer to lift','layers to lift'),,many(n,'rule to follow','rules to follow')][wi];
}
export function recommend({city='Hangzhou',area='all',wi=0,time=2,position=null,history=[],now=Date.now()}={}){
 city=normalizeCity(city);wi=validLens(wi);time=validTime(time);
 const free=freePlans(city,wi);
 if(!hasCity(city)||time===0) return free.map(p=>planFor(p,wi,time));
 const target=MINUTES[time]||90, local=area!=='all'&&cityAreas(city).some(a=>a[0]===area), pos=position&&Number.isFinite(position.lat)&&Number.isFinite(position.lon)&&position.accuracy<=1500?position:null, t=cityDay(city,now);
 const ranked=ALL_PLACES.filter(p=>p.city===city&&(!local||p.area===area)&&p.min<=target&&(p.home===wi||p.clues)).map(p=>{
  const own=p.home===wi, fit=2-Math.min(4,Math.abs(target-p.ideal)/15), near=pos&&p.point?Math.max(-6,2-km([pos.lat,pos.lon],p.point)/1.5):0;
  const visits=history.filter(w=>w?.plan?.id===p.id), same=visits.filter(w=>w.plan.wi===wi), recent=visits.some(w=>Number.isFinite(w.endedAt)&&now-w.endedAt>=0&&now-w.endedAt<7*86400000);
  const repetition=Math.min(8,visits.length*1.5+same.length*2+(recent?2:0)), when=own?(isDay(p,t)?3:p.note.days?-1:0)+(isSeason(p,t)?2:p.note.months?-1:0):0;
  return {p,own,score:(own?0:p.weights[wi])+fit+near+when-repetition};
 }).sort((a,b)=>b.own-a.own||b.score-a.score||a.p.no.localeCompare(b.p.no,'en'));
 // Places that belong to this perspective come first. The general ones only fill a small area.
 const picks=ranked.slice(0,time>=2?3:2).map(x=>x.p);
 if(time===1&&!local&&!pos) picks.unshift(free[0]);
 picks.push(...free.filter(p=>!picks.some(x=>x.id===p.id)).slice(0,Math.max(time===1&&!local&&!pos?0:1,3-picks.length)));
 return picks.map(p=>planFor(p,wi,time));
}
// Old tickets are retained for existing saved/active walks, but never recommended as real places.
const legacyClues = [['Count the ways this brick has been repaired.','Look at how the gate is fixed to the wall.','See how chairs are packed around one table.'],['Wait until someone crosses the lane.','Frame the light at the far end.','Film one reflection in the glass.'],['Collect five different balconies.','Collect locks, hinges, bolts.','Find two chairs that do not match.'],['Find one sign made by hand.','Draw the pattern of the bars.','Work out why the chair back is pierced.'],['Find a repair older than you.','Look for a number nobody uses.','Look for the most worn seat.'],['Notice what grows without a pot.','Look for moss. Follow it.','Find out where the tree gets its light.'],['Turn around at the third doorway.','Go in until you hear something.','Sit where you would not usually sit.']];
const LEGACY = [
 {id:'legacy0',no:'018',name:'Brick lane houses',local:'里弄',area:'Shanghai',kind:'Old sample',img:'assets/lilong.webp',alt:'Old illustrative ticket',c:'#173CAD',access:'Old sample. Location and access are not verified; use public paths only.'},
 {id:'legacy1',no:'019',name:'Huangjiaque Road alley',local:'黄家阙路',area:'Shanghai',kind:'Old sample',img:'assets/porton.webp',alt:'Old illustrative ticket',c:'#761D29',access:'Old sample. Location and access are not verified; do not enter residential areas.'},
 {id:'legacy2',no:'020',name:'A table by a window',local:'窓辺',area:'Anywhere',kind:'Old sample',img:'assets/mesa.webp',alt:'Old illustrative ticket',c:'#C3CE79',access:'Any permitted café will do.'}
];
export const legacyPlan=(i,wi=0,time=2)=>{const x=LEGACY[i]||LEGACY[0];wi=validLens(wi);time=validTime(time);const clues=[legacyClues[wi][i]||legacyClues[wi][0],'Find a detail on a public path.'];return {...x,city:'Shanghai',real:false,wi,time,planId:x.id+':'+wi+':'+time,task:clues[0],three:clues,who:WHO[wi][0],duration:TIMES[time],why:'An earlier Kiri ticket, kept for your archive.',timeNote:'No verified route or access information.'};};
export function savedPlans(saved={},wi=0,time=2){
 return Object.entries(saved).filter(([,v])=>!!v).map(([k,v])=>typeof v==='object'&&v.planId?{key:k,plan:v}:/^[012]$/.test(k)?{key:k,plan:legacyPlan(Number(k),wi,time)}:null).filter(Boolean);
}
export function elapsed(w,now=Date.now()){return Math.max(0,Math.floor((w?.t||0)+(!w?.off&&Number.isFinite(w?.activeSince)?Math.max(0,now-w.activeSince)/1000:0)));}
export function upgradeWalk(w,now=Date.now()){if(!w)return null;return {...w,plan:w.plan||legacyPlan(w.tk,w.wi),id:w.id||'legacy-walk-'+now,activeSince:w.off?null:(w.activeSince??now),ids:Array.isArray(w.ids)?w.ids:[],clue:w.clue||0};}
export function createWalk(plan,now=Date.now()){return {id:'walk-'+now.toString(36),plan,wi:plan.wi,t:0,activeSince:now,ids:[],clue:0,off:false};}
export function pauseWalk(w,now=Date.now()){return w.off?{...w,off:false,activeSince:now}:{...w,t:elapsed(w,now),off:true,activeSince:null};}
