const trainFareByType = {"區間車":176,"區間快":176,"自強號":274,"普悠瑪":274,"新自強":274};
const trip = {
 version:1, bag:"hotel", hotel:"煙波飯店台南館", hotelMapUrl:"https://maps.app.goo.gl/ym69YKj33KyAu7CP7", notes:"",
 trainAlternatives:{
  train:{date:"2027-01-04",route:"斗南 → 臺南",options:[
   {number:"115",type:"自強號",line:"山線",departure:"12:26",arrival:"13:25",minutes:59,fare:trainFareByType["自強號"],marked:true},
   {number:"171",type:"普悠瑪",line:"海線",departure:"13:00",arrival:"14:01",minutes:61,fare:trainFareByType["普悠瑪"],marked:true},
   {number:"3207",type:"區間車",line:"山線",departure:"13:29",arrival:"14:56",minutes:87,fare:trainFareByType["區間車"]},
   {number:"121",type:"新自強",line:"山線",departure:"14:06",arrival:"15:01",minutes:55,fare:trainFareByType["新自強"],marked:true},
   {number:"3217",type:"區間車",line:"山線",departure:"14:18",arrival:"15:47",minutes:89,fare:trainFareByType["區間車"]}
  ]},
  return:{date:"2027-01-05",route:"臺南 → 斗南",options:[
   {number:"1038",type:"區間快",line:"海線",serviceRoute:"潮州 → 七堵",departure:"15:50",arrival:"17:10",minutes:80,fare:trainFareByType["區間快"]},
   {number:"3218",type:"區間車",line:"山線",serviceRoute:"潮州 → 后里",departure:"15:55",arrival:"17:38",minutes:103,fare:trainFareByType["區間車"]},
   {number:"142",type:"自強號",serviceRoute:"潮州 → 七堵",departure:"16:47",arrival:"17:47",minutes:60,fare:trainFareByType["自強號"],studentDiscount:true},
   {number:"3228",type:"區間車",serviceRoute:"潮州 → 后里",departure:"16:54",arrival:"18:30",minutes:96,fare:trainFareByType["區間車"]}
  ]}
 }, days:[
 [
 {id:"train",time:"10:30–11:26",name:"斗南－臺南 搭乘 105 次自強號",kind:"交通",desc:"10:30 從斗南出發，11:26 抵達臺南車站。",place:"臺南車站",note:""},
 {id:"station",time:"11:26",name:"臺南車站",kind:"交通",desc:"抵達臺南車站，準備搭乘公車前往飯店。",place:"臺南車站",note:""},
 {id:"bus_to_hotel",time:"11:30",name:"搭乘公車至煙波飯店寄放行李",kind:"交通",desc:"從臺南車站搭乘公車前往煙波飯店台南館。",place:"煙波飯店台南館",note:"",transitFrom:"臺南車站",mapUrl:"https://maps.app.goo.gl/ym69YKj33KyAu7CP7"},
 {id:"luggage_drop",time:"12:00",name:"煙波飯店寄放行李",kind:"休息",desc:"寄放行李後再前往午餐地點。",place:"煙波飯店台南館",note:"",mapUrl:"https://maps.app.goo.gl/ym69YKj33KyAu7CP7"},
 {id:"lunch",time:"12:15",name:"赤崁樓附近覓食",kind:"美食",desc:"在赤崁樓周邊自由用餐，餐廳待同行者討論。",place:"臺南 赤崁樓 美食",note:""},
 {id:"chihkan",time:"13:30",name:"赤崁樓",kind:"古蹟",desc:"前身為荷蘭時期普羅民遮城，後經歷清代及日治時期的變遷。可觀察城牆遺構、樓閣與府城歷史的層疊。",place:"臺南 赤崁樓",photo:"chihkan",note:""},
 {id:"temple",time:"14:00",name:"臺灣祀典武廟、祀典大天后宮",kind:"古蹟",desc:"武廟主祀關聖帝君；大天后宮原為寧靖王府，清代改祀媽祖。兩座廟宇展示府城信仰、雕刻與官祀文化。",place:"臺南 祀典武廟",places:["臺南 祀典武廟","臺南 祀典大天后宮"],photo:"temple",note:""},
 {id:"tiantan",time:"14:40",name:"臺灣首廟天壇",kind:"古蹟",desc:"主祀玉皇上帝，延續府城的祭天文化。可留意廟宇空間、香火與匾額。",place:"臺南 臺灣首廟天壇",note:""},
 {id:"park",time:"15:10",name:"圓環湯德章紀念公園",kind:"歷史",desc:"府城市中心的圓環公園，紀念在二二八事件中遇難的律師湯德章，也是臺南城市空間變遷的見證。",place:"臺南 湯德章紀念公園",note:""},
 {id:"hayashi",time:"15:30",name:"臺南林百貨",kind:"歷史",desc:"日治時期開業的百貨建築，保留昭和時代的城市商業風貌，可欣賞老電梯與頂樓空間。",place:"臺南 林百貨",photo:"hayashi",note:""},
 {id:"confucius",time:"16:00",name:"臺南孔廟",kind:"古蹟",desc:"明鄭時期創建的孔廟，是臺灣早期儒學教育的重要據點，素有「全臺首學」之稱。",place:"臺南孔廟",photo:"confucius",note:""},
 {id:"bridge",time:"16:40",name:"臺南神社成功橋遺址",kind:"歷史",desc:"日治時期臺南神社周邊遺構，見證城市公共空間與祭祀場域的變化。",place:"臺南神社成功橋遺址",note:""},
 {id:"gate",time:"17:00",name:"臺灣府城 大南門（寧南門）",kind:"古蹟",desc:"清代府城城門之一，從城樓與城牆想像昔日府城的城郭與防禦格局。",place:"臺南 大南門",note:""},
 {id:"hotel",time:"",name:"煙波飯店台南館（休息）",kind:"休息",desc:"",place:"煙波飯店台南館",note:""},
 {id:"dinner",time:"18:30",name:"西門淺草、西市場、國華街、富盛號、丹丹漢堡覓食",kind:"美食",desc:"走進府城老市場與街坊小吃聚落，依當天店家營業時間和同行者喜好選擇。",place:"臺南 國華街",places:["臺南 西門淺草","臺南 西市場","臺南 國華街","臺南 富盛號","臺南 丹丹漢堡"],note:""},
 {id:"shennong",time:"20:00",name:"神農街散步",kind:"散步",desc:"昔日五條港一帶的老街，夜晚燈光映照老屋門面，適合慢慢步行與拍照。",place:"臺南 神農街",photo:"shennong",note:""}
 ],[
 {id:"bus",time:"10:00",name:"安平古堡（安北路）",kind:"交通",desc:"搭乘公車前往安平古堡（安北路）站。",place:"安平古堡 安北路 公車站",note:"",transitFrom:"煙波飯店台南館"},
 {id:"deji",time:"10:40",name:"德記洋行",kind:"古蹟",desc:"安平開港後的重要外商貿易據點，白色拱廊洋樓留存十九世紀港口貿易活動的記憶。",place:"臺南 安平 德記洋行",photo:"deji",note:""},
 {id:"anping",time:"11:00",name:"安平古堡",kind:"古蹟",desc:"前身為十七世紀荷蘭人修築的熱蘭遮城。現存磚牆與後來改建的瞭望塔，呈現安平不同時代的歷史。",place:"臺南 安平古堡",photo:"anping",note:""},
 {id:"oldstreet",time:"11:30",name:"安平老街／牛肉湯／午餐",kind:"美食",desc:"穿梭安平老街的小巷與商店，依現場情況選擇牛肉湯或其他午餐。",place:"臺南 安平老街",photo:"oldstreet",note:"用餐現場決定"},
 {id:"anpingtemple",time:"13:00",name:"安平開臺天后宮",kind:"古蹟",desc:"安平重要的媽祖信仰中心，反映港口聚落與海洋文化的歷史。",place:"臺南 安平開臺天后宮",photo:"anpingtemple",note:""},
 {id:"waterfront",time:"14:00",name:"安平遊憩碼頭",kind:"散步",desc:"沿著碼頭欣賞安平港灣風景。",place:"臺南 安平遊憩碼頭",note:""},
 {id:"bus_back_to_hotel",time:"14:30",name:"搭乘公車返回煙波飯店取行李",kind:"交通",desc:"從安平返回煙波飯店台南館。",place:"煙波飯店台南館",note:"",transitFrom:"臺南 安平遊憩碼頭",mapUrl:"https://maps.app.goo.gl/ym69YKj33KyAu7CP7"},
 {id:"luggage_pickup",time:"15:10",name:"煙波飯店取回行李",kind:"休息",desc:"取回寄放的行李。",place:"煙波飯店台南館",note:"",mapUrl:"https://maps.app.goo.gl/ym69YKj33KyAu7CP7"},
 {id:"bus_to_station",time:"15:30",name:"搭乘公車前往臺南車站",kind:"交通",desc:"從煙波飯店台南館搭乘公車前往臺南車站。",place:"臺南車站",note:"",transitFrom:"煙波飯店台南館"},
 {id:"return",time:"16:00",name:"臺南車站",kind:"交通",desc:"抵達臺南車站，準備搭乘回程列車前往斗南。",place:"臺南車站",note:""}
 ]]};
