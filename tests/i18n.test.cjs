const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");
const source = name => fs.readFileSync(path.join(__dirname,"..",name),"utf8");

function load(search,pathname="/trip/index.html") {
 const callbacks = new Map();
 const nodes = new Map();
 const document = {
  querySelector(selector) {
   if (!nodes.has(selector)) nodes.set(selector, {
    addEventListener(type, fn){callbacks.set(selector+":"+type,fn)}
   });
   return nodes.get(selector);
  },
  createElement(tag){return {tagName:tag.toUpperCase(),children:[],append(...children){this.children.push(...children)}}},
  querySelectorAll(){return []}
 };
 const context = vm.createContext({URLSearchParams, URL,document,location:{search,pathname,href:"https://example.com"+pathname+search,replace(url){this.replaced=url}},console});
 vm.runInContext(source("data.js"),context);
 vm.runInContext(source("i18n.js"),context);
 // Avoid startup's DOM rendering; use the real language and itinerary helpers.
 vm.runInContext(source("app.js").replace(/\bstart\(\);\s*$/,""),context);
 return {run: code => vm.runInContext(code,context),callbacks};
}
const portuguese = load("?lang=pt-BR");
assert.equal(portuguese.run("lang"),"pt-BR");
assert.equal(load("?lang=pt").run("lang"),"pt-BR");
assert.equal(load("?lang=PT-br").run("lang"),"pt-BR");
assert.equal(load("?lang=fr").run("lang"),"zh-TW");
assert.equal(load("").run("lang"),"zh-TW");
assert.equal(load("?lang=zh-TW").run("lang"),"zh-TW");

assert.equal(portuguese.run("trip.days.flat().length"),26);
assert.equal(portuguese.run("trip.days.flat().filter(e=>localizedFields.some(k=>e[k] && eventText(e,k)===e[k])).length"),0);
assert.equal(portuguese.run('eventText(trip.days[0].find(e=>e.id==="chihkan"),"name")'),"Torre Chihkan (赤崁樓)");
assert.equal(portuguese.run('eventText({...trip.days[0].find(e=>e.id==="chihkan"),name:"修改地點"},"name")'),"修改地點");


assert.equal(portuguese.run('eventText({id:"new", name:"Novo passeio"},"name")'),"Novo passeio");



assert.equal(portuguese.run('t("{n} 個行程節點",{n:1})'),"1 atividade");
assert.equal(portuguese.run('t("{n} 個行程節點",{n:8})'),"8 atividades");
assert.equal(portuguese.run('languageToggle(lang).label'),"中");
assert.equal(portuguese.run('languageToggle(lang).target'),"zh-TW");
assert.equal(load("").run('languageToggle(lang).label'),"PT");
assert.equal(load("").run('languageToggle(lang).target'),"pt-BR");
assert.equal(portuguese.run('itineraryUrl("https://example.com/trip/?edit=true&lang=zh-TW#trip=old", "pt-BR").href'),"https://example.com/trip/pt.html?lang=pt-BR");
assert.equal(portuguese.run('state.days.flat().length'),26);
assert.equal(load("?edit=true").run('state===trip'),true);
assert.equal(portuguese.run('typeof openEditor'),"undefined");
assert.equal(portuguese.run('typeof move'),"undefined");
assert.equal(portuguese.run('placeFor(trip.days[0].find(e=>e.id==="chihkan"))'),"臺南 赤崁樓");
assert.doesNotMatch(source("index.html"),/<(?:input|select|textarea|dialog)\b|id="(?:add|editTop|editToggle|import|reset)"/);
assert.doesNotMatch(source("app.js"),/localStorage|dragstart|canEdit|editForm/);
console.log("Passed: language toggle, URL aliases and fallbacks, 26 bilingual events, canonical language URLs and read-only itinerary.");

assert.equal(portuguese.run("state.hotel"),"煙波飯店台南館");
assert.equal(portuguese.run('mapUrlFor(state.days[0].find(e=>e.id==="hotel"))'),"https://maps.app.goo.gl/ym69YKj33KyAu7CP7");
assert.equal(portuguese.run("state.trainAlternatives.train.options.length"),5);
assert.equal(portuguese.run("state.trainAlternatives.return.options.length"),4);
assert.equal(portuguese.run("state.trainAlternatives.train.options.filter(e=>e.marked).map(e=>e.number).join(',')"),"115,171,121");
assert.equal(portuguese.run("maxRoundTripFare()"),548);
assert.equal(portuguese.run('eventText(state.days[0].find(e=>e.id==="hotel"),"name")'),"Lakeshore Hotel Tainan (descanso)");
assert.equal(portuguese.run('eventText(state.days[1].find(e=>e.id==="return"),"desc")'),"Chegada à estação de Tainan e preparação para pegar o trem de volta a Dounan.");
assert.equal(portuguese.run('state.days[0][0].time'),"10:30–11:26");
assert.equal(portuguese.run('t("去程最高 NT$ {out}・回程最高 NT$ {back}",{out:274,back:274})'),"Ida: até NT$ 274 · Volta: até NT$ 274");
console.log("Passed: hotel navigation, luggage, nine alternative trains, maximum round-trip fare and translations.");

for(const [id,count] of [["train",5],["return",4]]){
 for(const locale of ["","?lang=pt-BR"]){
  const details=load(locale).run('trainOptions("'+id+'")');
  assert.equal(details.tagName,"DETAILS");
  assert.equal(details.open,false);
  assert.equal(details.children[0].tagName,"SUMMARY");
  assert.equal(details.children[0].children[1].textContent,count+(locale?" opções":" 班"));
  assert.equal(details.children[2].children.length,count);
 }
}
assert.doesNotMatch(source("app.js"),/10:30 搭乘 105 次自強號/);
console.log("Passed: both train lists default collapsed.");

assert.equal(load("").run('eventText(state.days[1][0],"name")'),"安平古堡（安北路）");
assert.equal(portuguese.run('eventText(state.days[1][0],"name")'),"Forte de Anping (Rua Anbei)");
assert.equal(portuguese.run('placeFor(state.days[1][0])'),"安平古堡 安北路 公車站");
assert.equal(load("").run('eventText(state.days[1].find(e=>e.id==="oldstreet"),"note")'),"用餐現場決定");
assert.equal(portuguese.run('eventText(state.days[1].find(e=>e.id==="oldstreet"),"note")'),"Decidiremos onde comer na hora.");

assert.equal(load("").run('eventText(state.days[0].find(e=>e.id==="chihkan"),"note")'),"");
assert.equal(portuguese.run('eventText(state.days[0].find(e=>e.id==="chihkan"),"note")'),"");

assert.doesNotMatch(source("index.html"),/bagStatus|hotelStatus|id="export"|每人全票試算/);
assert.doesNotMatch(source("app.js"),/bagStatus|hotelStatus|#export|行李怎麼處理？是否方便攜帶？/);

assert.doesNotMatch(source("index.html"),/id="share(?:Top)?"|id="toast"|分享行程|複製分享連結/);
assert.doesNotMatch(source("app.js"),/navigator\.clipboard|function share\(|#share|#toast/);
console.log("Passed: all sharing buttons and their handlers removed; language URL selection preserved.");


const forecastHTML=source("index.html").split('aria-labelledby="forecast-title"')[1].split('<section class="tabs"')[0];
for(const temp of ["13–19°C","11–15°C","11–19°C","12–16°C","12–22°C","15–18°C","18°C","16°C","13–25°C"])assert.ok(forecastHTML.includes(temp),temp);
for(const label of ["天氣預報","01/02–01/05","前兩天雲林行程","旅行期間","01/02（六）","01/03（日）","01/04（一）","01/05（二）","白天・多雲時晴","白天・晴時多雲","晚上・晴到多雲","晚上・多雲時晴","白天・有雨","晚上・有雨","請準備適合 13–25°C 的衣物。","建議洋蔥式穿搭，攜帶外套與雨具；週末早晚較冷。"]){
 assert.ok(forecastHTML.includes(label),label);
 assert.notEqual(portuguese.run("t("+JSON.stringify(label)+")"),label);
}
assert.equal((forecastHTML.match(/class="forecast-card"/g)||[]).length,4);
console.log("Passed: four-day forecast, screenshot temperatures, clothing reminder and Portuguese localization.");


assert.equal(portuguese.run("state.days.map(day=>day.length).join(',')"),"16,10");
assert.equal(portuguese.run('state.days.flat().some(e=>e.id==="eternal")'),false);
assert.doesNotMatch(source("index.html"),/dayNote|optionalStatus|待確認事項|兩天一夜，與朋友慢慢走讀府城/);
assert.doesNotMatch(source("app.js"),/dayNote|optionalStatus|eternal|二鯤鯓炮臺/);
assert.doesNotMatch(source("i18n.js"),/二鯤鯓炮臺|兩天一夜，與朋友慢慢走讀府城|Forte Eterno/);
assert.doesNotMatch(source("sources.js"),/"eternal"/);
console.log("Passed: removed optional fortress and pending discussion panel in both languages.");

assert.doesNotMatch(forecastHTML,/forecast-source|依提供的天氣預報截圖/);
assert.doesNotMatch(source("app.js"),/車次及票價依提供的截圖整理/);
assert.doesNotMatch(source("i18n.js"),/車次及票價依提供的截圖整理/);


assert.equal(portuguese.run("state.days[0].map(e=>e.time).join('|')"),"10:30–11:26|11:26|11:30|12:00|12:15|13:30|14:00|14:40|15:10|15:30|16:00|16:40|17:00||18:30|20:00");
assert.equal(portuguese.run("state.days[1].map(e=>e.time).join('|')"),"10:00|10:40|11:00|11:30|13:00|14:00|14:30|15:10|15:30|16:00");
assert.equal(portuguese.run('state.days[0].some(e=>e.id==="pump")'),false);
assert.equal(portuguese.run('state.days[1].find(e=>e.id==="waterfront").name'),"安平遊憩碼頭");
assert.equal(portuguese.run('state.days[1].at(-1).name'),"臺南車站");
assert.equal(portuguese.run("state.trainAlternatives.return.options.map(e=>e.number+':'+e.departure+'–'+e.arrival+':'+e.fare).join('|')"),"1038:15:50–17:10:176|3218:15:55–17:38:176|142:16:47–17:47:274|3228:16:54–18:30:176");
assert.equal(portuguese.run('state.trainAlternatives.return.options.find(e=>e.number==="142").studentDiscount'),true);
assert.equal(portuguese.run("Object.values(state.trainAlternatives).flatMap(g=>g.options).every(e=>e.fare===trainFareByType[e.type])"),true);
assert.equal(portuguese.run('routeSegmentsFor(state.days[0]).filter(s=>s.mode==="transit").length'),1);
assert.equal(portuguese.run('routeSegmentsFor(state.days[1]).filter(s=>s.mode==="transit").length'),3);
assert.equal(portuguese.run('routeSegmentsFor(state.days[1]).filter(s=>s.mode==="transit").map(s=>s.places.join("→")).join("|")'),"煙波飯店台南館→安平古堡 安北路 公車站|臺南 安平遊憩碼頭→煙波飯店台南館|煙波飯店台南館→臺南車站");
assert.equal(portuguese.run('new URL(navigationUrlFor(state.days[0].find(e=>e.id==="bus_to_hotel"))).searchParams.get("travelmode")'),"transit");
assert.notEqual(portuguese.run('t("放行李版本")'),"放行李版本");
console.log("Passed: luggage schedule, exact return trains, fare-by-type, bilingual labels and separated bus routes.");


const ptMarkup=source("pt.html");
const zhMarkup=source("index.html");
assert.equal(ptMarkup,require("../scripts/generate-pt.cjs").portugueseHTML());
assert.match(ptMarkup,/<html lang="pt-BR">/);
assert.match(ptMarkup,/<title>Tainan · Passeio pela cidade histórica<\/title>/);
assert.match(ptMarkup,/<meta property="og:title" content="Tainan · Passeio pela cidade histórica">/);
assert.match(ptMarkup,/<meta property="og:description" content="Roteiro interativo de dois dias e uma noite em Tainan, 04–05\/01\/2027">/);
assert.match(ptMarkup,/<meta property="og:locale" content="pt_BR">/);
assert.match(ptMarkup,/<meta name="twitter:title" content="Tainan · Passeio pela cidade histórica">/);
assert.match(zhMarkup,/<meta property="og:title" content="臺南・府城漫遊">/);
assert.match(zhMarkup,/<meta property="og:locale" content="zh_TW">/);
assert.match(ptMarkup,/href="index.html\?lang=zh-TW"/);
assert.match(zhMarkup,/href="pt.html\?lang=pt-BR"/);
assert.equal(load("","/trip/pt.html").run("lang"),"pt-BR");
assert.equal(load("?lang=zh-TW","/trip/pt.html").run("lang"),"zh-TW");
assert.equal(portuguese.run('itineraryUrl("https://example.com/trip/pt.html?foo=bar&lang=pt-BR","zh-TW").href'),"https://example.com/trip/index.html?foo=bar&lang=zh-TW");
const legacy=load("?lang=pt&foo=bar","/trip/");
legacy.run("start()");
assert.equal(legacy.run("location.replaced"),"https://example.com/trip/pt.html?lang=pt-BR&foo=bar");
const legacyChinese=load("?lang=zh-TW","/trip/pt.html");
legacyChinese.run("start()");
assert.equal(legacyChinese.run("location.replaced"),"https://example.com/trip/index.html?lang=zh-TW");
console.log("Passed: static Portuguese SNS title, Open Graph/Twitter metadata, localized URL navigation and legacy redirects.");
