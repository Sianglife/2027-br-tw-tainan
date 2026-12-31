"use strict";
const $=s=>document.querySelector(s);
const photoNames=new Set(["chihkan","temple","hayashi","confucius","shennong","oldstreet","deji","anping","anpingtemple"]);
const photoPath=name=>"images/"+name+(["anping","deji"].includes(name)?".jpg":".png");
// Only the published itinerary is used; no browser storage or URL payload can replace it.
const state=trip;
let day=0, selected="";
function node(tag,cls,txt){let n=document.createElement(tag);if(cls)n.className=cls;if(txt!=null)n.textContent=txt;return n}
function button(label,fn,cls="button"){let b=node("button",cls,label);b.type="button";b.addEventListener("click",fn);return b}
function link(label,href,cls="button"){let a=node("a",cls,label);a.href=href;a.target="_blank";a.rel="noopener";return a}
const mapSearch=p=>"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(p);
const mapDirections=(a,b,via=[],mode="walking")=>"https://www.google.com/maps/dir/?api=1&origin="+encodeURIComponent(a)+"&destination="+encodeURIComponent(b)+"&travelmode="+mode+(via.length?"&waypoints="+encodeURIComponent(via.join("|")):"");
function placeFor(e){return e.id==="hotel"&&state.hotel?state.hotel:e.place}
function mapUrlFor(e){return e.mapUrl||(e.id==="hotel"&&state.hotelMapUrl?state.hotelMapUrl:mapSearch(placeFor(e)))}
function navigationUrlFor(e){return e.transitFrom?mapDirections(e.transitFrom,placeFor(e),[],"transit"):mapUrlFor(e)}
function routeSegmentsFor(events){
 const segments=[];let walk=[];
 function flushWalk(){
  for(let i=0;i<walk.length-1;i+=4){const places=walk.slice(i,i+5);if(places.length>1)segments.push({mode:"walking",places})}
  walk=[];
 }
 for(const e of events){
  const place=placeFor(e);
  if(!place||e.id==="train")continue;
  if(e.transitFrom){
   flushWalk();
   segments.push({mode:"transit",places:[e.transitFrom,place]});
   walk=[place];
  }else if(walk.at(-1)!==place)walk.push(place);
 }
 flushWalk();return segments;
}
function highestTrainFare(group){return Math.max(...group.options.map(train=>train.fare))}
function maxRoundTripFare(){return Object.values(state.trainAlternatives).reduce((total,group)=>total+highestTrainFare(group),0)}
function trainOptions(id){
 const group=state.trainAlternatives[id];
 if(!group)return null;
 const section=node("details","train-options");
 section.open=false;
 const summary=node("summary","train-summary");
 summary.append(node("span",null,t("火車備選車次")),node("span","train-count",t("{n} 班",{n:group.options.length})));
 section.append(summary,node("p","train-route",group.date+" · "+t(group.route)));
 const list=node("ul","train-list");
 for(const train of group.options){
  const item=node("li","train-option");
  const heading=node("div","train-heading");
  heading.append(node("strong",null,train.number+" "+t(train.type)));
  if(train.line)heading.append(node("span","train-line",t(train.line)));
  if(train.serviceRoute)heading.append(node("span","train-line",t(train.serviceRoute)));
  if(train.studentDiscount)heading.append(node("span","pill amber",t("學生5折")));
  if(train.marked)heading.append(node("span","pill amber",t("圖片紅線標記")));
  const schedule=node("div","train-schedule");
  schedule.append(node("strong",null,train.departure+" → "+train.arrival),node("span",null,"NT$ "+train.fare));
  item.append(heading,schedule,node("span","train-duration",t("{n} 分鐘",{n:train.minutes})));
  list.append(item);
 }
 section.append(list,node("p","note",t(id==="train"?"備選車次較原訂行程晚抵達，若改搭須重新確認當日行程。":"返程請預留抵達車站的時間；實際搭乘車次待確認。")));
 return section;
}
function activeList(){return state.days[day]}
function mapSelect(e,scroll=false){
 if(!placeFor(e))return;
 selected=e.id;let p=placeFor(e);
 $("#mapTitle").textContent=eventText(e,"name");
 const src="https://maps.google.com/maps?q="+encodeURIComponent(e.mapQuery||p)+"&t=&z=16&output=embed&hl="+encodeURIComponent(lang);
 if($("#map").getAttribute("src")!==src)$("#map").src=src;
 $("#mapLink").href=mapUrlFor(e);
 document.querySelectorAll(".event-card").forEach(el=>el.classList.toggle("selected",el.dataset.id===selected));
 document.querySelectorAll(".map-stops button").forEach(el=>el.classList.toggle("active",el.dataset.id===selected));
 if(scroll)$("#map").scrollIntoView({behavior:"smooth",block:"center"});
}
function renderMap(){
 const list=activeList().filter(e=>placeFor(e));
 const stops=$("#mapStops");stops.replaceChildren();
 for(const e of list){let b=button((e.time?e.time+" ":"")+eventText(e,"name"),()=>mapSelect(e),"");b.dataset.id=e.id;stops.append(b)}
 const routes=$("#routeLinks");routes.replaceChildren();
 // Keep public-transit legs separate from the walking routes.
 const counts={walking:0,transit:0};
 for(const {mode,places} of routeSegmentsFor(list)){
  const label=t(mode==="transit"?"公車路線 {n}":"步行路線 {n}",{n:++counts[mode]});
  routes.append(link(label,mapDirections(places[0],places.at(-1),places.slice(1,-1),mode),"button"));
 }
 if(list.length){$("#map").hidden=false;$("#mapLink").hidden=false;mapSelect(list.find(e=>e.id===selected)||list[0])}
 else{$("#map").hidden=true;$("#mapLink").hidden=true;$("#mapTitle").textContent=t("尚無可定位的景點")}
}
function render(){
 document.querySelectorAll(".tab").forEach(b=>{const is=Number(b.dataset.day)===day;b.classList.toggle("active",is);b.setAttribute("aria-pressed",String(is))});
 $("#dayLabel").textContent=day===0?t("1 月 4 日 · 星期一"):t("1 月 5 日 · 星期二");
 $("#dayTitle").textContent=day===0?t("府城舊城散步"):t("安平港灣巡禮");
 $("#dayCount").textContent=t("{n} 個行程節點",{n:activeList().length});
 const timeline=$("#timeline");timeline.replaceChildren();
 activeList().forEach(e=>{
 let row=node("article","event");let time=node("div","clock"+(!e.time?" unknown":""),e.time||t("時間未定"));row.append(time,node("span","dot"));
 let card=node("div","event-card");card.dataset.id=e.id;
 let b=node("div","event-body");let label=node("div","category",t(e.kind));
 b.append(label,node("h3",null,eventText(e,"name")));const desc=eventText(e,"desc"),note=eventText(e,"note");if(desc)b.append(node("p",null,desc));if(note)b.append(node("p","note",note));
 let actions=node("div","event-actions");
 if(placeFor(e)){actions.append(button(t("地圖定位"),()=>mapSelect(e,true)),link(t("導航"),navigationUrlFor(e)));for(const p of e.places||[])if(p&&p!==placeFor(e))actions.append(link(t(p.replace(/^臺南 /,"")),mapSearch(p)))}
 if(actions.childElementCount)b.append(actions);const alternatives=trainOptions(e.id);if(alternatives)b.append(alternatives);card.append(b);
 if(e.photo&&photoNames.has(e.photo)){const im=node("img","event-image");im.src=photoPath(e.photo);im.alt=t("{name}景點照片",{name:eventText(e,"name")});im.loading="lazy";card.append(im)}
 row.append(card);timeline.append(row);
 });
 $("#maxTrainFare").textContent="NT$ "+maxRoundTripFare()+" / "+t("人");
 $("#trainFareDetail").textContent=t("去程最高 NT$ {out}・回程最高 NT$ {back}",{out:highestTrainFare(state.trainAlternatives.train),back:highestTrainFare(state.trainAlternatives.return)});
 renderMap();
}
document.querySelectorAll(".tab").forEach(b=>b.onclick=()=>{day=Number(b.dataset.day);selected="";render()});
function start(){
 // Legacy language queries redirect to the matching static page for shareable URLs.
 if(pageLanguage(location.pathname)!==lang){location.replace(itineraryUrl(location.href,lang).href);return}
 localizeStatic();
 for(const [key,title,url] of photoSources){const li=node("li");li.append(link(title,url,""));$("#sources").append(li)}
 render();
}
start();

