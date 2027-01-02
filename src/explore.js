// Explore is an offline, editorial field guide. No location or media leaves the phone.
// Named sites are verified source-backed suggestions, not live opening-hours or route estimates.
import { EXPLORE_PHOTOS } from './explore-photos.js';
import { EXTRA_PLACES } from './explore-cities.js';

export const WHO = [['The Architect', 'Materials, and how they meet.'], ['The Filmmaker', 'Light, movement, where a frame begins.'], ['The Collector', 'Variations. The odd one out.'], ['The Designer', 'Shapes that solve something.'], ['The Archaeologist', 'Traces of whoever was here before.'], ['The Naturalist', 'Plants, patterns, small lives.'], ['The Wanderer', 'Whatever you were not looking for.']];
export const TIMES = ['5 min', '15 min', '30 min', '1 hour', 'Open'];
export const MINUTES = [5,15,30,60,null];
export const AREAS = [
  ['all','All Hangzhou'],['canal','Grand Canal · Gongshu'],['old','Old City · Shangcheng'],['lake','West Lake · Xihu'],['hills','Western hills']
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
export const CITIES = ['Hangzhou','Madrid','Barcelona','Lisbon','London','Dublin','Bogotá'];
export const ALL_PLACES = HANGZHOU.concat(EXTRA_PLACES.map((p,i)=>({...p,c:color[i%3],real:true})));
export const cityAreas = (city) => city==='Hangzhou'?AREAS:[['all','All '+city],...Array.from(new Map(ALL_PLACES.filter(p=>p.city===city).map(p=>[p.area,p.areaLabel])))];
export const hasCity = city => ALL_PLACES.some(p=>p.city===city);
const OPEN = [
 ['near','901','Right where you are','Any public place','A small observation, without travelling.',[
 ['Find where two materials meet.','Follow an edge to where it ends.'],['Frame one source of light.','Watch one movement cross your frame.'],['Find two things that are almost alike.','Keep the odd one out.'],['Find a shape that solves a problem.','Notice a detail made for a hand.'],['Find a trace of use.','Look for a repair or a worn surface.'],['Find one living thing or its shadow.','Notice the smallest change in light.'],['Stop where you already are.','Notice what you usually pass.']
 ],['Stay in the same spot for one more minute.','Keep one detail, not the whole scene.']],
 ['block','902','One small block','A short public walk','An ordinary street becomes a sequence of details.',[
 ['Compare two public entrances.','Find a seam between two surfaces.'],['Find a foreground and a background.','Wait for a small movement to cross.'],['Collect three different street details.','Find one that is unlike the others.'],['Find a public sign made from simple forms.','Notice the shape of a useful object.'],['Find a trace of wear at street level.','Compare an older and a newer surface.'],['Watch plants at the edge of the street.','Find a pattern in shadow.'],['Choose a safe public direction.','Turn back when something asks for attention.']
 ],['Make a photograph looking back.','Record a short ambient sound if you want.']],
 ['room','903','A room, again','At home or a permitted interior','An expedition that needs no destination.',[
 ['Find how a wall meets a window.','Observe a joint or hinge.'],['Frame the light through one opening.','Keep the same frame from a second height.'],['Arrange nothing; find two similar objects.','Look for the smallest difference.'],['Notice one everyday object that fits the hand.','Find a shape repeated in the room.'],['Find a mark left by someone’s use.','Observe a surface without guessing its age.'],['Find a patch of sunlight or a plant.','Watch a change in light.'],['Look at the room from a corner you ignore.','Give one ordinary object your attention.']
 ],['Record the room’s quiet sound.','Keep a second detail without rearranging anything.']]
];
const reference = ['r2_i13d.webp','r2_i03b.webp','r2_i07e.webp','r2_i01b.webp','r2_i15d.webp','r2_i32e.webp','r2_i19b.webp'];
function freePlans(city,wi,time){
 return OPEN.map(([id,no,name,kind,why,clues,extra],i)=>({...{id,no,name,local:'',kind,city,area:'Anywhere',why,clues,extra,real:false,c:color[i]},img:'assets/'+(i===2?'r2_i07e.webp':i===1?'r2_i24d.webp':reference[wi]),alt:'Visual reference, not a specific destination',access:i===2?'Only explore an interior where you have permission.':'Stay in public, safe places. No route or destination is required.'}));
}
const fold = x=>String(x||'').normalize('NFD').replace(/[̀-ͯ]/g,'').trim().toLowerCase();
export const normalizeCity = raw => {
 const t=String(raw||'').trim().slice(0,28), f=fold(t), alias={hangzhou:'Hangzhou','杭州':'Hangzhou','杭州市':'Hangzhou',madrid:'Madrid',barcelona:'Barcelona',lisboa:'Lisbon',lisbon:'Lisbon',londres:'London',london:'London',dublin:'Dublin',bogota:'Bogotá'};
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
 const lead=place.clues[wi]||place.clues[0], all=[...lead,...place.extra];
 const count=[1,2,3,4,4][time], clues=all.slice(0,count);
 return {...place,wi,time,planId:place.id+':'+wi+':'+time,task:clues[0],three:clues,who:WHO[wi][0],duration:TIMES[time],
  area:place.real?areaLabel(place.area,place.city):'Anywhere', mapUrl:mapFor(place), mapName:place.city==='Hangzhou'?'Amap':'Maps',alt:place.alt||'Reference photograph of '+place.name,
  timeNote:place.real?'Observation time at the place. Travel and queues are not included.':'Start wherever you are. No travel required.'};
}
export function recommend({city='Hangzhou',area='all',wi=0,time=2,position=null,history=[],now=Date.now()}={}){
 city=normalizeCity(city);wi=validLens(wi);time=validTime(time);
 const free=freePlans(city,wi,time);
 if(!hasCity(city)||time===0) return free.map(p=>planFor(p,wi,time));
 const target=MINUTES[time]||90, local=area!=='all'&&cityAreas(city).some(a=>a[0]===area), pos=position&&Number.isFinite(position.lat)&&Number.isFinite(position.lon)&&position.accuracy<=1500?position:null;
 const ranked=ALL_PLACES.filter(p=>p.city===city&&(!local||p.area===area)&&p.min<=target).map(p=>{
  const fit=2-Math.min(4,Math.abs(target-p.ideal)/15), near=pos&&p.point?Math.max(-6,2-km([pos.lat,pos.lon],p.point)/1.5):0;
  const visits=history.filter(w=>w?.plan?.id===p.id), same=visits.filter(w=>w.plan.wi===wi), recent=visits.some(w=>Number.isFinite(w.endedAt)&&now-w.endedAt>=0&&now-w.endedAt<7*86400000);
  const repetition=Math.min(8,visits.length*1.5+same.length*2+(recent?2:0));
  return {p,score:p.weights[wi]*4+fit+near-repetition};
 }).sort((a,b)=>b.score-a.score||a.p.no.localeCompare(b.p.no,'en'));
 const picks=ranked.slice(0,2).map(x=>x.p);
 // A third named option is useful at 30-60 minutes; always include a free route.
 if(time>=2&&ranked.length>=3)picks.push(ranked[2].p);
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
