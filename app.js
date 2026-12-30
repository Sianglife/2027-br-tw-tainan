"use strict";
const $=s=>document.querySelector(s);
const clone=v=>JSON.parse(JSON.stringify(v));
const storageKey="tainan-trip-v1";
const categories=["古蹟","歷史","交通","美食","散步","休息","其他"];
const photoNames=new Set(["chihkan","temple","hayashi","confucius","shennong","oldstreet","deji","anping","anpingtemple","eternal"]);
const photoPath=name=>"images/"+name+(["anping","deji"].includes(name)?".jpg":".png");
const canEdit=new URLSearchParams(location.search).get("edit")==="true";
for(const id of ["editTop","editToggle","import","reset"]) $("#"+id).hidden=!canEdit;
let state=clone(trip), day=0, editing=false, selected="", editIndex=-1, dragging=-1;
const clean=(val,len=800)=>typeof val==="string"?val.slice(0,len):"";
function validate(v){
 if(!v||v.version!==1||!Array.isArray(v.days)||v.days.length!==2||v.days.some(d=>!Array.isArray(d)||d.length>100)) throw Error(t("不是有效的府城漫遊行程檔案"));
 const ids=new Set();
 return {version:1,bag:["pending","carry","hotel"].includes(v.bag)?v.bag:"pending",hotel:clean(v.hotel,200),notes:clean(v.notes,2000),optional:v.optional!==false,days:v.days.map(d=>d.map((e,i)=>{
 if(!e||typeof e.name!=="string"||!e.name.trim())throw Error(t("行程名稱不得為空"));
 let id=clean(e.id,100)||"item-"+Math.random().toString(36).slice(2);
 if(ids.has(id))id+="-"+Math.random().toString(36).slice(2);ids.add(id);
 return {id,time:clean(e.time,50),name:clean(e.name,160),kind:categories.includes(e.kind)?e.kind:"其他",desc:clean(e.desc),place:clean(e.place,200),places:Array.isArray(e.places)?e.places.filter(x=>typeof x==="string").slice(0,20).map(x=>clean(x,200)):[],photo:photoNames.has(e.photo)?e.photo:"",optional:e.optional===true,note:clean(e.note),pt:Object.fromEntries(localizedFields.filter(k=>typeof e.pt?.[k]==="string").map(k=>[k,clean(e.pt[k],k==="name"?160:800)]))};
 }))};
}
function toast(msg){const t=$("#toast");t.textContent=msg;t.hidden=false;clearTimeout(toast.timer);toast.timer=setTimeout(()=>t.hidden=true,3200)}
function persist(){
 try{localStorage.setItem(storageKey,JSON.stringify(state));$("#saveStatus").textContent=t("已儲存在目前瀏覽器");}
 catch{$("#saveStatus").textContent=t("瀏覽器儲存不可用，請匯出 JSON 備份。")}
}
function node(tag,cls,txt){let n=document.createElement(tag);if(cls)n.className=cls;if(txt!=null)n.textContent=txt;return n}
function button(label,fn,cls="button"){let b=node("button",cls,label);b.type="button";b.addEventListener("click",fn);return b}
function link(label,href,cls="button"){let a=node("a",cls,label);a.href=href;a.target="_blank";a.rel="noopener";return a}
const mapSearch=p=>"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(p);
const mapDirections=(a,b,via=[],mode="walking")=>"https://www.google.com/maps/dir/?api=1&origin="+encodeURIComponent(a)+"&destination="+encodeURIComponent(b)+"&travelmode="+mode+(via.length?"&waypoints="+encodeURIComponent(via.join("|")):"");
function placeFor(e){return e.id==="hotel"&&state.hotel?state.hotel:e.place}
function activeList(){return state.days[day].filter(e=>!e.optional||state.optional)}
function mapSelect(e,scroll=false){
 if(!placeFor(e))return;
 selected=e.id;let p=placeFor(e);
 $("#mapTitle").textContent=eventText(e,"name");
 const src="https://maps.google.com/maps?q="+encodeURIComponent(p)+"&t=&z=16&output=embed&hl="+encodeURIComponent(lang);
 if($("#map").getAttribute("src")!==src)$("#map").src=src;
 $("#mapLink").href=mapSearch(p);
 document.querySelectorAll(".event-card").forEach(el=>el.classList.toggle("selected",el.dataset.id===selected));
 document.querySelectorAll(".map-stops button").forEach(el=>el.classList.toggle("active",el.dataset.id===selected));
 if(scroll)$("#map").scrollIntoView({behavior:"smooth",block:"center"});
}
function renderMap(){
 const list=activeList().filter(e=>placeFor(e));
 const stops=$("#mapStops");stops.replaceChildren();
 for(const e of list){let b=button((e.time?e.time+" ":"")+eventText(e,"name"),()=>mapSelect(e),"");b.dataset.id=e.id;stops.append(b)}
 const routes=$("#routeLinks");routes.replaceChildren();
 // Separate short route segments rather than exceed Google Maps waypoint limits.
 if(day===1&&list.length>1)routes.append(link(t("公車前往安平"),mapDirections(state.hotel||"臺南車站",placeFor(list[0]),[],"transit"),"button"));
 const walk=list.filter(e=>!["train","bus","hotel","return","pump"].includes(e.id));
 if(walk.length>1)for(let i=0;i<walk.length-1;i+=4){let part=walk.slice(i,i+5);if(part.length>1)routes.append(link(t("步行路線 {n}",{n:Math.floor(i/4)+1}),mapDirections(placeFor(part[0]),placeFor(part.at(-1)),part.slice(1,-1).map(placeFor)),"button"))}
 if(list.length){$("#map").hidden=false;$("#mapLink").hidden=false;mapSelect(list.find(e=>e.id===selected)||list[0])}
 else{$("#map").hidden=true;$("#mapLink").hidden=true;$("#mapTitle").textContent=t("尚無可定位的景點")}
}
function move(from,to){const arr=state.days[day];if(from<0||to<0||from>=arr.length||to>=arr.length||from===to)return;arr.splice(to,0,arr.splice(from,1)[0]);persist();render()}
function render(){
 document.querySelectorAll(".tab").forEach(b=>{const is=Number(b.dataset.day)===day;b.classList.toggle("active",is);b.setAttribute("aria-pressed",String(is))});
 $("#dayLabel").textContent=day===0?t("1 月 4 日 · 星期一"):t("1 月 5 日 · 星期二");
 $("#dayTitle").textContent=day===0?t("府城舊城散步"):t("安平港灣巡禮");
 $("#dayCount").textContent=t("{n} 個行程節點",{n:activeList().length})+(state.optional?"":t("（備選已略過）"));
 const callout=$("#dayNote");callout.replaceChildren();const icon=node("span",null,day===0?"▣":"◉");icon.setAttribute("aria-hidden","true");const body=node("div");body.append(node("strong",null,day===0?t("行李安排還需確認"):t("安平的彈性行程")),node("p",null,day===0?(state.bag==="carry"?t("已選擇隨身攜帶行李。"):state.bag==="hotel"?t("已選擇先到飯店寄放，原始行程未自動調整。"):t("直接背著包包走，或先到飯店寄放？"))+ " "+t("10:30 搭乘 105 次自強號。"):t("14:30 二鯤鯓炮臺視時間決定；返程安排尚待確認。")));callout.append(icon,body);
 const timeline=$("#timeline");timeline.replaceChildren();timeline.classList.toggle("editing",editing);
 state.days[day].forEach((e,i)=>{
 if(e.optional&&!state.optional&&!editing)return;
 let row=node("article","event");let time=node("div","clock"+(!e.time?" unknown":""),e.time||t("時間未定"));row.append(time,node("span","dot"));
 let card=node("div","event-card"+(e.optional&&!state.optional?" skipped":""));card.dataset.id=e.id;
 let b=node("div","event-body");let label=node("div","category",t(e.kind));
 if(e.optional)label.append("　",node("span","pill amber",state.optional?t("備選"):t("已略過")));
 b.append(label,node("h3",null,eventText(e,"name")));const desc=eventText(e,"desc"),note=eventText(e,"note");if(desc)b.append(node("p",null,desc));if(note)b.append(node("p","note",note));
 let actions=node("div","event-actions");
 if(placeFor(e)){actions.append(button(t("地圖定位"),()=>mapSelect(e,true)),link(t("導航"),mapSearch(placeFor(e))));for(const p of e.places||[])if(p&&p!==placeFor(e))actions.append(link(t(p.replace(/^臺南 /,"")),mapSearch(p)))}
 if(editing){
 let up=button(t("上移"),()=>move(i,i-1)),down=button(t("下移"),()=>move(i,i+1));up.disabled=i===0;down.disabled=i===state.days[day].length-1;
 actions.append(button(t("修改"),()=>openEditor(i)),up,down,button(t("刪除"),()=>{if(confirm(t("確定刪除「{name}」？",{name:eventText(e,"name")}))){state.days[day].splice(i,1);persist();render()}},"button danger"));
 row.draggable=true;row.addEventListener("dragstart",ev=>{dragging=i;ev.dataTransfer.setData("text/plain",String(i));ev.dataTransfer.effectAllowed="move";row.classList.add("dragging")});row.addEventListener("dragover",ev=>{ev.preventDefault();row.classList.add("dragover")});row.addEventListener("dragleave",()=>row.classList.remove("dragover"));row.addEventListener("drop",ev=>{ev.preventDefault();row.classList.remove("dragover");move(dragging,i);dragging=-1});row.addEventListener("dragend",()=>{dragging=-1;document.querySelectorAll(".event").forEach(n=>n.classList.remove("dragging","dragover"))});
 }
 if(actions.childElementCount)b.append(actions);card.append(b);
 if(e.photo&&photoNames.has(e.photo)){const im=node("img","event-image");im.src=photoPath(e.photo);im.alt=t("{name}景點照片",{name:eventText(e,"name")});im.loading="lazy";card.append(im)}
 row.append(card);timeline.append(row);
 });
 $("#add").hidden=!editing;$("#editingHint").hidden=!editing;$("#editToggle").textContent=editing?t("完成編輯"):t("編輯行程");$("#editTop").textContent=editing?t("完成編輯"):t("編輯行程");
 for(const id of ["bag","hotel","notes","optional"]) $("#"+id).disabled=!canEdit;
 $("#bag").value=state.bag;$("#hotel").value=state.hotel;$("#notes").value=state.notes;$("#optional").checked=state.optional;
 $("#bagHint").textContent=state.bag==="hotel"?t("寄放行李可能影響上午行程，請另外修改時間。"):state.bag==="carry"?t("不另安排寄放行李。"):t("尚未決定，請與同行者確認。");
 renderMap();
}
function openEditor(i){
 editIndex=i;const e=i<0?{time:"",name:"",kind:"其他",desc:"",place:"",places:[],optional:false,note:""}:state.days[day][i];
 const f=$("#editForm");$("#editorTitle").textContent=i<0?t("新增行程"):t("編輯行程");for(const k of ["time","name","kind","desc","place","note"])f.elements[k].value=localizedFields.includes(k)?eventText(e,k):e[k]||"";f.elements.places.value=(e.places||[]).join("\n");f.elements.optional.checked=!!e.optional;$("#editor").showModal();
}
$("#editForm").addEventListener("submit",ev=>{ev.preventDefault();let f=ev.currentTarget;const e=editIndex<0?{id:crypto.randomUUID?crypto.randomUUID():"new-"+Date.now()}:clone(state.days[day][editIndex]);if(!f.elements.name.value.trim()){toast(t("請填寫行程名稱"));return}
 for(const k of ["time","kind","place"])e[k]=f.elements[k].value.trim();
 for(const k of localizedFields){
  const value=f.elements[k].value.trim();
  if(isPortuguese&&editIndex>=0){if(value!==eventText(e,k)){e.pt??={};e.pt[k]=value}}
  else{if(e[k]!==value&&e.pt)delete e.pt[k];e[k]=value}
 }e.places=f.elements.places.value.split("\n").map(s=>s.trim()).filter(Boolean);e.optional=f.elements.optional.checked;if(editIndex<0)state.days[day].push(e);else state.days[day][editIndex]=e;$("#editor").close();persist();render()});
for(const id of ["closeDialog","cancel"])$("#"+id).onclick=()=>$("#editor").close();
document.querySelectorAll(".tab").forEach(b=>b.onclick=()=>{day=Number(b.dataset.day);selected="";render()});
function toggleEdit(){if(!canEdit)return;editing=!editing;render();if(editing)$("#dayTitle").scrollIntoView({behavior:"smooth",block:"center"})}
$("#editTop").onclick=$("#editToggle").onclick=toggleEdit;$("#add").onclick=()=>openEditor(-1);
$("#bag").onchange=e=>{state.bag=e.target.value;persist();render()};
$("#hotel").oninput=e=>{state.hotel=e.target.value;persist()};$("#hotel").onchange=()=>renderMap();
$("#notes").oninput=e=>{state.notes=e.target.value;persist()};
$("#optional").onchange=e=>{state.optional=e.target.checked;persist();render()};
$("#export").onclick=()=>{let blob=new Blob([JSON.stringify(state,null,2)],{type:"application/json"});let url=URL.createObjectURL(blob);let a=node("a");a.href=url;a.download="tainan-trip-2027.json";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);toast(t("已匯出行程"))};
$("#import").onclick=()=>$("#file").click();
$("#file").onchange=async e=>{try{const file=e.target.files[0];if(!file)return;if(file.size>2e6)throw Error(t("檔案過大"));const data=validate(JSON.parse(await file.text()));if(confirm(t("匯入後將取代目前行程，確定？"))){state=data;selected="";persist();render();toast(t("行程已匯入"))}}catch(err){toast(t("匯入失敗：{error}",{error:err.message}))}finally{e.target.value=""}};
$("#reset").onclick=()=>{if(confirm(t("確定清除目前修改並還原原始行程？"))){state=clone(trip);selected="";persist();render();toast(t("已還原原始行程"))}};
function b64(bytes){let s="";for(let i=0;i<bytes.length;i+=8192)s+=String.fromCharCode(...bytes.subarray(i,i+8192));return btoa(s).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}
function unb64(s){return Uint8Array.from(atob(s.replace(/-/g,"+").replace(/_/g,"/")),c=>c.charCodeAt(0))}
async function share(){
 try{let bytes=new TextEncoder().encode(JSON.stringify(state)),format="raw";if("CompressionStream" in window){bytes=new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(new CompressionStream("gzip"))).arrayBuffer());format="gz"}let url=new URL(location.href);url.searchParams.set("lang",lang);url.searchParams.delete("edit");url.hash="trip="+format+"."+b64(bytes);if(navigator.clipboard&&window.isSecureContext){try{await navigator.clipboard.writeText(url.href);toast(t("分享連結已複製"));return}catch{}}prompt(t("複製行程分享連結（對方開啟後可另存副本）"),url.href)}catch(err){toast(t("無法建立分享連結，請使用 JSON 匯出"))}
}
$("#share").onclick=$("#shareTop").onclick=share;
async function start(){
 localizeStatic();
 try{let saved=localStorage.getItem(storageKey);if(saved)state=validate(JSON.parse(saved))}catch{}
 if(location.hash.startsWith("#trip=")){
 try{let [format,payload]=location.hash.slice(6).split(".");if(payload.length>2e6)throw Error(t("連結過大"));let bytes=unb64(payload);if(format==="gz"){bytes=new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}else if(format!=="raw")throw Error(t("無效分享格式"));let shared=validate(JSON.parse(new TextDecoder().decode(bytes)));if(confirm(t("這是一份同行者分享的行程。是否載入並取代目前瀏覽器保留的行程？"))){state=shared;persist();toast(t("已載入分享行程"))}history.replaceState(null,"",location.pathname+location.search)}catch(e){toast(t("無法讀取分享連結，請請同行者提供 JSON"))}
 }
 for(const [key,title,url] of photoSources){const li=node("li");li.append(link(title,url,""));$("#sources").append(li)}
 persist();render();
}
start();

