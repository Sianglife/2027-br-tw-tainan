const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");
const source = name => fs.readFileSync(path.join(__dirname,"..",name),"utf8");

function load(search) {
 const callbacks = new Map();
 const nodes = new Map();
 const document = {
  querySelector(selector) {
   if (!nodes.has(selector)) nodes.set(selector, {
    addEventListener(type, fn){callbacks.set(selector+":"+type,fn)}
   });
   return nodes.get(selector);
  },
  querySelectorAll(){return []}
 };
 const context = vm.createContext({URLSearchParams, URL,document,location:{search},console});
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

assert.equal(portuguese.run("trip.days.flat().length"),23);
assert.equal(portuguese.run("trip.days.flat().filter(e=>localizedFields.some(k=>e[k] && eventText(e,k)===e[k])).length"),0);
assert.equal(portuguese.run('eventText(trip.days[0][3],"name")'),"Torre Chihkan (赤崁樓)");
assert.equal(portuguese.run('eventText({...trip.days[0][3],name:"修改地點"},"name")'),"修改地點");


assert.equal(portuguese.run('eventText({id:"new", name:"Novo passeio"},"name")'),"Novo passeio");



assert.equal(portuguese.run('t("{n} 個行程節點",{n:1})'),"1 atividade");
assert.equal(portuguese.run('t("{n} 個行程節點",{n:8})'),"8 atividades");
assert.equal(portuguese.run('languageToggle(lang).label'),"中");
assert.equal(portuguese.run('languageToggle(lang).target'),"zh-TW");
assert.equal(load("").run('languageToggle(lang).label'),"PT");
assert.equal(load("").run('languageToggle(lang).target'),"pt-BR");
assert.equal(portuguese.run('itineraryUrl("https://example.com/trip/?edit=true&lang=zh-TW#trip=old", "pt-BR").href'),"https://example.com/trip/?lang=pt-BR");
assert.equal(portuguese.run('state.days.flat().length'),23);
assert.equal(load("?edit=true").run('state===trip'),true);
assert.equal(portuguese.run('typeof openEditor'),"undefined");
assert.equal(portuguese.run('typeof move'),"undefined");
assert.equal(portuguese.run('placeFor(trip.days[0][3])'),"臺南 赤崁樓");
assert.doesNotMatch(source("index.html"),/<(?:input|select|textarea|dialog)\b|id="(?:add|editTop|editToggle|import|reset)"/);
assert.doesNotMatch(source("app.js"),/localStorage|dragstart|canEdit|editForm/);
console.log("Passed: language toggle, URL aliases and fallbacks, 23 bilingual events, canonical sharing and read-only itinerary.");
