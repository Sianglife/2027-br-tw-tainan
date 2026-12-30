"use strict";

// Keep the canonical Chinese trip data and navigation queries unchanged.
// Only the presentation language is selected from the URL.
const languages = ["zh-TW", "pt-BR"];
function resolveLanguage(value) {
 const normalized = (value || "").toLowerCase();
 return ["pt", "pt-br", "pt_br"].includes(normalized) ? "pt-BR" : "zh-TW";
}
const lang = resolveLanguage(new URLSearchParams(location.search).get("lang"));
const isPortuguese = lang === "pt-BR";
function itineraryUrl(href, language) {
 const url = new URL(href);
 url.searchParams.set("lang", resolveLanguage(language));
 url.searchParams.delete("edit");
 url.hash = "";
 return url;
}
function languageToggle(language) {
 return language === "pt-BR"
  ? {label:"中", target:"zh-TW", title:"切換為繁體中文", locale:"zh-Hant-TW"}
  : {label:"PT", target:"pt-BR", title:"Mudar para português (Brasil)", locale:"pt-BR"};
}
const ptBR = {
 "臺南・府城漫遊":"Tainan · Passeio pela cidade histórica",
 "2027.01.04–01.05 臺南兩天一夜的互動旅行行程":"Roteiro interativo de dois dias e uma noite em Tainan, 04–05/01/2027",
 "府城漫遊":"Passeio por Tainan",
 "分享行程":"Compartilhar roteiro",
 "2027 年 1 月 4 日（一）— 1 月 5 日（二）":"4 de janeiro (segunda) — 5 de janeiro (terça), 2027",
 "臺南":"Tainan",
 "從赤崁樓的歷史街廓，到安平的港灣風景。":"Das ruas históricas da Torre Chihkan à paisagem portuária de Anping.",
 "兩天一夜，與朋友慢慢走讀府城。":"Dois dias e uma noite para explorar Tainan com os amigos, sem pressa.",
 "兩日行程":"Roteiro de 2 dias",
 "府城・安平":"Centro histórico · Anping",
 "赤崁樓建築外觀":"Vista externa da Torre Chihkan",
 "赤崁樓・府城古蹟":"Torre Chihkan · Patrimônio histórico",
 "切換行程日期":"Selecionar dia do roteiro",
 "切換語言":"Selecionar idioma",
 "MON":"SEG",
 "TUE":"TER",
 "府城舊城散步":"Passeio pelo centro histórico",
 "安平港灣巡禮":"Passeio pelo porto de Anping",
 "行程地圖":"Mapa do roteiro",
 "地點定位":"Localização",
 "Google Maps 景點地圖":"Mapa dos pontos turísticos no Google Maps",
 "點選時間軸的景點定位；若內嵌地圖無法載入，請使用下方 Google Maps 連結。":"Selecione um ponto do roteiro para localizá-lo. Se o mapa não carregar, use o link do Google Maps abaixo.",
 "在 Google Maps 開啟":"Abrir no Google Maps",
 "待確認事項":"Pendências",
 "行前討論":"Antes da viagem",
 "行李安排":"Bagagem",
 "行李怎麼處理？是否方便攜帶？":"O que fazer com a bagagem? É fácil levá-la durante o passeio?",
 "直接背著包包走":"Levar as mochilas durante o passeio",
 "先到飯店寄放行李":"Deixar a bagagem no hotel primeiro",
 "住宿飯店":"Hotel",
 "煙波飯店台南館":"Lakeshore Hotel Tainan (煙波飯店台南館)",
 "火車備選車次":"Opções alternativas de trem",
 "斗南 → 臺南":"Dounan → Tainan",
 "臺南 → 斗南":"Tainan → Dounan",
 "自強號":"Tze-Chiang",
 "普悠瑪":"Puyuma",
 "新自強":"Novo Tze-Chiang",
 "區間車":"Trem local",
 "區間快":"Trem local rápido",
 "山線":"Linha da montanha",
 "海線":"Linha costeira",
 "圖片紅線標記":"Destacado na imagem",
 "{n} 分鐘":"{n} min",
 "備選車次較原訂行程晚抵達，若改搭須重新確認當日行程。":"As alternativas chegam mais tarde do que o trem original; se escolhermos uma delas, será necessário rever o roteiro do dia.",
 "返程請預留抵達車站的時間；實際搭乘車次待確認。":"Reserve tempo para chegar à estação. O trem de volta ainda será definido.",
 "車次及票價依提供的截圖整理，實際班次及票價請於出發前確認。":"Horários e tarifas conforme as capturas de tela fornecidas; confirme os dados antes da viagem.",
 "火車票價預算":"Orçamento de passagens de trem",
 "圖片備選車次來回最高票價":"Maior tarifa de ida e volta entre as opções das imagens",
 "人":"pessoa",
 "去程最高 NT$ {out}・回程最高 NT$ {back}":"Ida: até NT$ {out} · Volta: até NT$ {back}",
 "每人全票試算，依截圖所列車次；不含其他交通費。":"Estimativa da tarifa integral por pessoa conforme as imagens; não inclui outros transportes.",
 "出發前請確認悠遊卡餘額並儲值；對號列車另行確認購票及乘車規定。":"Confira o saldo e recarregue o EasyCard antes da viagem; verifique separadamente as regras de compra e embarque nos trens com assento reservado.",
 "尚未確認":"Ainda não confirmado",
 "其他待討論事項":"Outros assuntos a combinar",
 "回程車次、餐廳、門票等":"Trem de volta, restaurantes, ingressos etc.",
 "保留二鯤鯓炮臺備選行程":"Manter o Forte Eterno como atividade opcional",
 "複製分享連結":"Copiar link do roteiro",
 "匯出 JSON":"Exportar JSON",
 "府城漫遊 · 2027":"Passeio por Tainan · 2027",
 "景點資料與照片來源":"Fontes das informações e das fotos",
 "景點歷史概述參考":"Informações históricas baseadas no",
 "臺南市政府旅遊網":"site oficial de turismo de Tainan",
 "。圖片來源見下方。各景點開放時間、營業狀況、實際交通及行李寄放安排尚未確認，出發前請另行查證。":". As fontes das fotos estão abaixo. Horários de funcionamento, transporte e guarda da bagagem ainda não foram confirmados; confira antes da viagem.",
 "關閉":"Fechar",
 "時間（可留空）":"Horário (opcional)",
 "例如 12:00 或 10:30–11:26":"Ex.: 12:00 ou 10:30–11:26",
 "行程名稱":"Nome da atividade",
 "類別":"Categoria",
 "古蹟":"Patrimônio histórico",
 "歷史":"História",
 "交通":"Transporte",
 "美食":"Gastronomia",
 "散步":"Passeio a pé",
 "休息":"Descanso",
 "其他":"Outros",
 "景點介紹":"Descrição",
 "Google Maps 搜尋名稱":"Nome para busca no Google Maps",
 "留空則不定位":"Deixe em branco se não houver localização",
 "其他導航地點（每行一個）":"Outros destinos (um por linha)",
 "行程備註":"Observações",
 "備選行程":"Atividade opcional",
 "取消":"Cancelar",
 "儲存":"Salvar",
 "不是有效的府城漫遊行程檔案":"Arquivo de roteiro inválido",
 "行程名稱不得為空":"O nome da atividade não pode ficar em branco",
 "公車前往安平":"Ônibus para Anping",
 "步行路線 {n}":"Trajeto a pé {n}",
 "尚無可定位的景點":"Nenhum ponto com localização",
 "1 月 4 日 · 星期一":"4 de janeiro · segunda-feira",
 "1 月 5 日 · 星期二":"5 de janeiro · terça-feira",
 "{n} 個行程節點":"{n} atividades",
 "（備選已略過）":" (atividades opcionais ocultas)",
 "行李安排還需確認":"Bagagem ainda a confirmar",
 "安平的彈性行程":"Roteiro flexível em Anping",
 "已選擇隨身攜帶行李。":"Foi decidido levar as mochilas durante o passeio.",
 "已選擇先到飯店寄放，原始行程未自動調整。":"Foi decidido deixar a bagagem no hotel primeiro. O roteiro original não foi alterado automaticamente.",
 "直接背著包包走，或先到飯店寄放？":"Vamos levar as mochilas ou deixá-las no hotel antes do passeio?",
 "10:30 搭乘 105 次自強號。":"Às 10:30, embarque no trem expresso Tze-Chiang nº 105.",
 "14:30 二鯤鯓炮臺視時間決定；返程安排尚待確認。":"Às 14:30, visitaremos o Forte Eterno se houver tempo. A viagem de volta ainda precisa ser combinada.",
 "時間未定":"A definir",
 "備選":"Opcional",
 "已略過":"Ocultado",
 "地圖定位":"Ver no mapa",
 "導航":"Como chegar",
 "{name}景點照片":"Foto de {name}",
 "寄放行李可能影響上午行程，請另外修改時間。":"Deixar a bagagem no hotel pode afetar o roteiro da manhã; ajuste os horários se necessário.",
 "不另安排寄放行李。":"Não será necessário deixar a bagagem em outro local.",
 "尚未決定，請與同行者確認。":"Ainda não decidido. Combine com os demais viajantes.",
 "請填寫行程名稱":"Informe o nome da atividade",
 "已匯出行程":"Roteiro exportado",
 "檔案過大":"Arquivo muito grande",
 "分享連結已複製":"Link compartilhável copiado",
 "複製行程分享連結（對方開啟後可另存副本）":"Copie o link do roteiro (quem abrir poderá salvar uma cópia)",
 "無法建立分享連結，請使用 JSON 匯出":"Não foi possível criar o link. Exporte o roteiro em JSON.",
 "連結過大":"Link muito grande",
 "無效分享格式":"Formato de compartilhamento inválido",
 "祀典大天后宮":"Grande Templo da Imperatriz do Céu (Datianhou)",
 "西門淺草":"Ximen Asakusa",
 "西市場":"Mercado Oeste",
 "富盛號":"Fu Sheng Hao",
 "丹丹漢堡":"Dandan Hamburger",
 "安億公園":"Parque Anyi"
};

function t(key, values = {}) {
 const message = isPortuguese ? (key === "{n} 個行程節點" && Number(values.n) === 1 ? "{n} atividade" : (ptBR[key] ?? key)) : key;
 return message.replace(/\{(\w+)\}/g, (match, name) => Object.hasOwn(values, name) ? String(values[name]) : match);
}

// Match published event fields to their Portuguese translations.
const translatedTrip = {
 train:["Trem expresso Tze-Chiang nº 105","Partida às 10:30 e chegada à estação de Tainan às 11:26. Estação de origem a confirmar.",""],
 station:["Estação de Tainan","Chegada à cidade histórica e início da caminhada em direção à Torre Chihkan.","Cerca de 15 min a pé em direção à Torre Chihkan (roteiro original)."],
 pump:["Bomba d’água da época da administração japonesa","Observar uma instalação histórica de abastecimento de água da cidade. A localização exata e o nome do artefato ainda precisam ser confirmados.","Cerca de 5 min a pé até a Torre Chihkan (roteiro original)."],
 chihkan:["Torre Chihkan (赤崁樓)","Conhecida anteriormente como Forte Provintia, construído durante o período holandês, passou por transformações nas épocas Qing e japonesa. Observe os vestígios das muralhas, os pavilhões e as diferentes camadas da história de Tainan.","Atravesse a rua a pé."],
 temple:["Templo Oficial do Deus da Guerra e Grande Templo Datianhou","O primeiro é dedicado a Guan Yu, o Deus da Guerra. O Grande Templo Datianhou, antiga residência do príncipe de Ningjing, passou a ser dedicado a Mazu durante a dinastia Qing. Os dois templos revelam a religiosidade, as esculturas e a tradição de culto oficial da cidade.",""],
 lunch:["Almoço nos arredores da Torre Chihkan","Escolher livremente um lugar para almoçar perto da Torre Chihkan. O restaurante será combinado pelo grupo.",""],
 tiantan:["Templo Tiantan (臺灣首廟天壇)","Dedicado ao Imperador de Jade, preserva a tradição local de culto ao céu. Vale observar os espaços do templo, os incensos e as placas comemorativas.",""],
 park:["Parque Memorial Tang Te-chang","Parque circular no centro de Tainan dedicado à memória do advogado Tang Te-chang, vítima do Incidente de 28 de Fevereiro de 1947. Também testemunha as transformações do espaço urbano.",""],
 hayashi:["Loja de departamentos Hayashi (林百貨)","Inaugurada na época da administração japonesa, preserva a arquitetura comercial do período Shōwa. Vale conhecer o antigo elevador e o terraço.",""],
 confucius:["Templo de Confúcio de Tainan","Fundado no período do Reino de Tungning, foi um importante centro da educação confucionista na história de Taiwan. É conhecido como a primeira escola de Taiwan.",""],
 bridge:["Ruínas da Ponte Chenggong do Santuário de Tainan","Vestígios dos arredores do santuário da época japonesa que testemunham as mudanças dos espaços públicos e religiosos da cidade.",""],
 gate:["Grande Portão Sul (Ningnanmen)","Um dos antigos portões da cidade murada na dinastia Qing. A torre e as muralhas ajudam a imaginar a estrutura defensiva da antiga Tainan.",""],
 hotel:["Lakeshore Hotel Tainan (descanso)","O hotel está confirmado; o depósito da bagagem e o horário de check-in ainda precisam ser confirmados.",""],
 dinner:["Jantar em Ximen Asakusa, Mercado Oeste, Rua Guohua, Fu Sheng Hao e Dandan Hamburger","Explorar os mercados históricos e as barracas de comida da cidade. Escolher onde comer de acordo com os horários de funcionamento e a preferência do grupo.","Filiais e horários de funcionamento a confirmar."],
 shennong:["Passeio pela Rua Shennong (神農街)","Rua histórica na antiga região dos Cinco Canais. À noite, as luzes iluminam as fachadas antigas, criando um ótimo ambiente para caminhar e fotografar.",""],
 bus:["Ônibus para o Forte de Anping (Anbei Road)","Ir de ônibus até Anping. O ponto de embarque, os horários e a duração do trajeto ainda precisam ser confirmados.",""],
 deji:["Antiga Casa Comercial Tait & Co. (德記洋行)","Importante estabelecimento comercial estrangeiro após a abertura do porto de Anping. O prédio branco com arcadas guarda a memória do comércio portuário do século XIX.",""],
 anping:["Forte de Anping (安平古堡)","Antigo Forte Zeelandia, construído pelos holandeses no século XVII. As muralhas de tijolos remanescentes e a torre de observação reconstruída revelam diferentes períodos da história de Anping.",""],
 oldstreet:["Rua histórica de Anping / sopa de carne bovina / almoço","Passear pelas pequenas ruas e lojas de Anping e escolher sopa de carne bovina ou outra opção de almoço conforme a situação no local.","Restaurante a confirmar."],
 anpingtemple:["Templo Kaitai Tianhou de Anping","Importante centro de devoção a Mazu em Anping, cuja história reflete a ligação entre a comunidade portuária e a cultura marítima.",""],
 waterfront:["Parque Histórico à Beira-Mar / Parque Anyi","Passear pelas áreas verdes e trilhas à beira do porto, apreciando a paisagem e desacelerando.",""],
 eternal:["Forte Eterno (億載金城 / 二鯤鯓炮臺)","Fortificação de estilo ocidental construída durante a dinastia Qing para reforçar a defesa costeira. Possui fosso e muralhas robustas.","Visitar somente se houver tempo."],
 return:["Viagem de volta","O trem de volta ainda não foi definido; veja abaixo as alternativas de Tainan para Dounan.",""]
};
const originalEvents = new Map(trip.days.flat().map(event => [event.id, event]));
const localizedFields = ["name", "desc", "note"];
function eventText(event, field) {
 if (!isPortuguese) return event[field] || "";
 const original = originalEvents.get(event.id);
 const fieldIndex = localizedFields.indexOf(field);
 if (original && event[field] === original[field] && fieldIndex !== -1) {
  return translatedTrip[event.id]?.[fieldIndex] ?? event[field] ?? "";
 }
 return event[field] || "";
}

function localizeStatic() {
 document.documentElement.lang = lang === "zh-TW" ? "zh-Hant-TW" : lang;
 document.title = t("臺南・府城漫遊");
 document.querySelector('meta[name="description"]').content = t("2027.01.04–01.05 臺南兩天一夜的互動旅行行程");
 // Preserve option values (canonical data keys) and replace only their labels.
 const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
 while (walker.nextNode()) {
  const n = walker.currentNode;
  if (n.parentElement.closest("script,style,textarea")) continue;
  const value = n.nodeValue;
  const key = value.trim();
  const translated = t(key);
  if (key && translated !== key) n.nodeValue = value.replace(key, translated);
 }
 document.querySelectorAll("[placeholder],[aria-label],[title],img[alt]").forEach(el => {
  for (const attribute of ["placeholder","aria-label","title","alt"]) {
   const value = el.getAttribute(attribute);
   if (value !== null) el.setAttribute(attribute, t(value));
  }
 });
 // The hero heading is composed of three nodes; use a natural Portuguese title.
 if (isPortuguese) document.querySelector("h1").textContent = t("臺南・府城漫遊");
 const toggle = document.querySelector("#language");
 const next = languageToggle(lang);
 toggle.textContent = next.label;
 toggle.setAttribute("aria-label", next.title);
 toggle.setAttribute("title", next.title);
 toggle.setAttribute("lang", next.locale);
 toggle.addEventListener("click", () => location.assign(itineraryUrl(location.href,next.target).href));
}
