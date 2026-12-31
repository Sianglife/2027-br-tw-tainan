"use strict";
// The published Portuguese page must carry its own metadata before scripts run.
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const root = path.resolve(__dirname, "..");
function portugueseHTML() {
 const context = vm.createContext({URLSearchParams,URL,location:{pathname:"/pt.html",search:""}});
 for (const file of ["data.js","i18n.js"]) vm.runInContext(fs.readFileSync(path.join(root,file),"utf8"),context);
 const dictionary = vm.runInContext("ptBR",context);
 const translate = key => Object.hasOwn(dictionary,key) ? dictionary[key] : key;
 const escapeText = value => value.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");
 const escapeAttr = value => escapeText(value).replaceAll('"',"&quot;");
 let html = fs.readFileSync(path.join(root,"index.html"),"utf8");
 html = html.replace('<html lang="zh-Hant-TW">','<html lang="pt-BR">')
  .replace(/<h1>.*?<\/h1>/s,`<h1>${escapeText(translate("臺南・府城漫遊"))}</h1>`)
  .replace(/<a id="language"[^>]*>PT<\/a>/,'<a id="language" class="button" href="index.html?lang=zh-TW" lang="zh-Hant-TW" aria-label="切換為繁體中文">中</a>')
  .replace('property="og:locale" content="zh_TW"','property="og:locale" content="pt_BR"')
  .replace('property="og:locale:alternate" content="pt_BR"','property="og:locale:alternate" content="zh_TW"');
 // Translate text nodes and static metadata using the same dictionary as the live site.
 return html.replace(/<[^>]+>|[^<]+/g,token=>{
  if(token.startsWith("<")){
   if(token.startsWith('<a id="language"'))return token;
   return token.replace(/\b(content|aria-label|title|alt)="([^"]*)"/g,(match,attr,value)=>{
    const translated=translate(value);
    return translated===value?match:`${attr}="${escapeAttr(translated)}"`;
   });
  }
  const key=token.trim(),translated=translate(key);
  return key&&translated!==key?token.replace(key,()=>escapeText(translated)):token;
 });
}
if(require.main===module){
 const output=path.join(root,"pt.html"),html=portugueseHTML();
 if(process.argv.includes("--check")){
  if(!fs.existsSync(output)||fs.readFileSync(output,"utf8")!==html){
   console.error("pt.html is stale. Run node scripts/generate-pt.cjs.");process.exitCode=1;
  }
 }else fs.writeFileSync(output,html);
}
module.exports={portugueseHTML};
