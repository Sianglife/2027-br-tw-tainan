const trip = {
 version:1, bag:"pending", hotel:"煙波飯店台南館", hotelMapUrl:"https://maps.app.goo.gl/ym69YKj33KyAu7CP7", notes:"", optional:true,
 trainAlternatives:{
  train:{date:"2027-01-04",route:"斗南 → 臺南",options:[
   {number:"115",type:"自強號",line:"山線",departure:"12:26",arrival:"13:25",minutes:59,fare:274,marked:true},
   {number:"171",type:"普悠瑪",line:"海線",departure:"13:00",arrival:"14:01",minutes:61,fare:274,marked:true},
   {number:"3207",type:"區間車",line:"山線",departure:"13:29",arrival:"14:56",minutes:87,fare:176},
   {number:"121",type:"新自強",line:"山線",departure:"14:06",arrival:"15:01",minutes:55,fare:274,marked:true},
   {number:"3217",type:"區間車",line:"山線",departure:"14:18",arrival:"15:47",minutes:89,fare:176}
  ]},
  return:{date:"2027-01-05",route:"臺南 → 斗南",options:[
   {number:"134",type:"自強號",line:"山線",departure:"15:06",arrival:"16:06",minutes:60,fare:274},
   {number:"1038",type:"區間快",line:"海線",departure:"15:50",arrival:"17:10",minutes:80,fare:176},
   {number:"3218",type:"區間車",line:"山線",departure:"15:55",arrival:"17:38",minutes:103,fare:176}
  ]}
 }, days:[
 [
 {id:"train",time:"10:30–11:26",name:"105 次自強號",kind:"交通",desc:"10:30 出發，11:26 抵達臺南車站。出發站待確認。",place:"臺南車站",note:""},
 {id:"station",time:"11:26",name:"臺南車站",kind:"交通",desc:"抵達府城，準備步行往赤崁樓。",place:"臺南車站",note:"步行往赤崁樓，約 15 分（原行程）"},
 {id:"pump",time:"",name:"日治時期抽水器",kind:"歷史",desc:"步行途中經過的路旁小景點，可順路觀察日治時期的抽水器。",place:"臺南 日治時期抽水器",mapQuery:"22.9965139,120.2036972",mapUrl:"https://maps.app.goo.gl/ktUbhZpqwgBbeF4d9",note:"步行約 5 分至赤崁樓（原行程）"},
 {id:"chihkan",time:"12:00",name:"赤崁樓",kind:"古蹟",desc:"前身為荷蘭時期普羅民遮城，後經歷清代及日治時期的變遷。可觀察城牆遺構、樓閣與府城歷史的層疊。",place:"臺南 赤崁樓",photo:"chihkan",note:""},
 {id:"temple",time:"12:30",name:"臺灣祀典武廟、祀典大天后宮",kind:"古蹟",desc:"武廟主祀關聖帝君；大天后宮原為寧靖王府，清代改祀媽祖。兩座廟宇展示府城信仰、雕刻與官祀文化。",place:"臺南 祀典武廟",places:["臺南 祀典武廟","臺南 祀典大天后宮"],photo:"temple",note:""},
 {id:"lunch",time:"13:00",name:"赤崁樓附近覓食",kind:"美食",desc:"在赤崁樓周邊自由用餐，餐廳待同行者討論。",place:"臺南 赤崁樓 美食",note:""},
 {id:"tiantan",time:"14:30",name:"臺灣首廟天壇",kind:"古蹟",desc:"主祀玉皇上帝，延續府城的祭天文化。可留意廟宇空間、香火與匾額。",place:"臺南 臺灣首廟天壇",note:""},
 {id:"park",time:"15:00",name:"圓環湯德章紀念公園",kind:"歷史",desc:"府城市中心的圓環公園，紀念在二二八事件中遇難的律師湯德章，也是臺南城市空間變遷的見證。",place:"臺南 湯德章紀念公園",note:""},
 {id:"hayashi",time:"15:20",name:"臺南林百貨",kind:"歷史",desc:"日治時期開業的百貨建築，保留昭和時代的城市商業風貌，可欣賞老電梯與頂樓空間。",place:"臺南 林百貨",photo:"hayashi",note:""},
 {id:"confucius",time:"16:00",name:"臺南孔廟",kind:"古蹟",desc:"明鄭時期創建的孔廟，是臺灣早期儒學教育的重要據點，素有「全臺首學」之稱。",place:"臺南孔廟",photo:"confucius",note:""},
 {id:"bridge",time:"16:40",name:"臺南神社成功橋遺址",kind:"歷史",desc:"日治時期臺南神社周邊遺構，見證城市公共空間與祭祀場域的變化。",place:"臺南神社成功橋遺址",note:""},
 {id:"gate",time:"17:00",name:"臺灣府城 大南門（寧南門）",kind:"古蹟",desc:"清代府城城門之一，從城樓與城牆想像昔日府城的城郭與防禦格局。",place:"臺南 大南門",note:""},
 {id:"hotel",time:"",name:"煙波飯店台南館（休息）",kind:"休息",desc:"住宿飯店已確認；行李寄放與入住時間仍待確認。",place:"煙波飯店台南館",note:""},
 {id:"dinner",time:"18:30",name:"西門淺草、西市場、國華街、富盛號、丹丹漢堡覓食",kind:"美食",desc:"走進府城老市場與街坊小吃聚落，依當天店家營業時間和同行者喜好選擇。",place:"臺南 國華街",places:["臺南 西門淺草","臺南 西市場","臺南 國華街","臺南 富盛號","臺南 丹丹漢堡"],note:"店家分店、營業時間待確認。"},
 {id:"shennong",time:"20:00",name:"神農街散步",kind:"散步",desc:"昔日五條港一帶的老街，夜晚燈光映照老屋門面，適合慢慢步行與拍照。",place:"臺南 神農街",photo:"shennong",note:""}
 ],[
 {id:"bus",time:"10:00",name:"安平古堡（安北路）",kind:"交通",desc:"搭乘公車前往安平古堡（安北路）站，為公車下車地點；實際上車站點、班次與車程待確認。",place:"安平古堡 安北路 公車站",note:""},
 {id:"deji",time:"10:40",name:"德記洋行",kind:"古蹟",desc:"安平開港後的重要外商貿易據點，白色拱廊洋樓留存十九世紀港口貿易活動的記憶。",place:"臺南 安平 德記洋行",photo:"deji",note:""},
 {id:"anping",time:"11:00",name:"安平古堡",kind:"古蹟",desc:"前身為十七世紀荷蘭人修築的熱蘭遮城。現存磚牆與後來改建的瞭望塔，呈現安平不同時代的歷史。",place:"臺南 安平古堡",photo:"anping",note:""},
 {id:"oldstreet",time:"11:30",name:"安平老街／牛肉湯／午餐",kind:"美食",desc:"穿梭安平老街的小巷與商店，依現場情況選擇牛肉湯或其他午餐。",place:"臺南 安平老街",photo:"oldstreet",note:"用餐現場決定"},
 {id:"anpingtemple",time:"13:00",name:"安平開臺天后宮",kind:"古蹟",desc:"安平重要的媽祖信仰中心，反映港口聚落與海洋文化的歷史。",place:"臺南 安平開臺天后宮",photo:"anpingtemple",note:""},
 {id:"waterfront",time:"14:00",name:"港濱歷史公園／安億公園",kind:"散步",desc:"沿港灣綠地與步道漫遊，在水岸景色中放慢腳步。",place:"臺南 港濱歷史公園",places:["臺南 港濱歷史公園","臺南 安億公園"],note:""},
 {id:"eternal",time:"14:30",name:"二鯤鯓炮臺",kind:"古蹟",desc:"又稱億載金城，清代為加強海防所建的西式砲臺，具有護城河及厚實城垣。",place:"臺南 億載金城",photo:"eternal",optional:true,note:"如果不會太晚，再前往參觀。"},
 {id:"return",time:"",name:"返程",kind:"交通",desc:"返程車次尚未決定；下方為臺南往斗南的備選車次。",place:"",note:""}
 ]]};
