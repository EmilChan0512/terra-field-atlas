"use strict";
// Published map passages drawn from the companion narrative guide, with scene-level locators.
(() => {
  const base = "https://github.com/Kengxxiao/ArknightsGameData/blob/7e560050b03c34661db1d322d008733072352b2a/zh_CN/gamedata/story/";
  const notes = [
    ["kazdel-furnace-farewell", "特蕾西娅与孽茨雷谈战争", "kazdel", "卡兹戴尔魂灵熔炉", "发生于", "巴别塔撤离前夕，特蕾西娅问起老师响应特雷西斯的决定。孽茨雷反问王冠是否向她揭示了自己的结局。", "《我们明日见》", "《腐败终息》幕间，第1256–1272行", "activities/act18mini/level_act18mini_st05.txt#L1256-L1272", {raw:"1086年，巴别塔撤离前夕",year:1086,precision:"year"}],
    ["londinium-wall-departure", "维娜目送萨卡兹撤军", "victoria", "伦蒂尼姆城墙上", "发生于", "飞空艇的阴影掠过撤离的萨卡兹队伍。维娜站在城墙上沉默地看着；因陀罗想追击，戴菲恩劝她冷静下来。", "《追迹日落以西》", "GO-1《仇怨残余》行动前，城墙场记及对白，第509–524行", "activities/act37side/level_act37side_01_beg.txt#L509-L524", {raw:"1098年10月8日 20:48",year:1098,month:10,day:8,hour:20,minute:48,precision:"minute"}],
    ["londinium-factory-g12", "一位女士辨认 G12 区的编号", "victoria", "伦蒂尼姆废弃工厂", "发生于", "一位女士走到废弃工厂。G12 区的编号已经难以辨认，她停下来确认自己有没有找错地方。", "《追迹日落以西》", "GO-1《仇怨残余》行动前，工厂场记及对白，第12–23行", "activities/act37side/level_act37side_01_beg.txt#L12-L23", {raw:"1098年12月8日 16:43",year:1098,month:12,day:8,hour:16,minute:43,precision:"minute"}],
    ["brentwood-pumpkin-pie", "贝琳带来南瓜派", "victoria", "重建中的布伦特伍德镇", "发生于", "贝琳把新鲜的南瓜派递给玛格达尔。玛格达尔问起她的父亲，贝琳说他这两天越发糊涂，自己也开始害怕了。", "干员密录《新东西》", "《新东西》幕间，布伦特伍德镇场记，第25–40行", "obt/memory/story_vendla_1_1.txt#L25-L40", {raw:"1099年",year:1099,precision:"year"}],
    ["ursus-parliament-trial", "近侍算起公开审判的期限", "ursus", "乌萨斯帝国议会", "发生于", "一名贵族不耐烦地追问审判还要持续多久。近侍告诉他，陛下给的七天里，已经过去六天又二十一个小时。", "《反常光谱》", "16-1《庸人的救济》幕间，第13–29行", "obt/main/level_st_16-01.txt#L13-L29", {raw:"1099年秋",year:1099,precision:"season"}],
    ["kazimierz-russell-report", "罗素听取矿脉异动的情报", "kazimierz", "卡西米尔监正会总部", "发生于", "信使向罗素报告科罗萨主矿脉可能出现异常。罗素首先问，同一份情报是否也会出现在商业联合会的办公桌上。", "《相变临界》", "17-2《救赎迟来》行动前，监正会总部场记，第9–24行", "obt/main/level_main_17-01_beg.txt#L9-L24", {raw:"1101年11月",year:1101,month:11,precision:"month"}],
    ["kjerag-station-instruments", "埃琳娜核点观测站的物资", "kjerag", "谢拉格－莱茵生命观测站", "发生于", "离谢拉格天灾还有三十三小时。埃琳娜检查仪器和终端，也数过笔芯、稿纸和咖啡。", "《雪山降临1101》", "OS-5《雪夜独行》行动前，第12–21行", "activities/act46side/level_act46side_05_beg.txt#L12-L21", {raw:"1101年12月7日",year:1101,month:12,day:7,precision:"day"}],
    ["ursus-miners-depart", "矿工问卫兵将往何处", "ursus", "乌萨斯北原某矿场", "发生于", "一名病重的矿工认出眼前不是回厂的路。卫兵催他继续走；另一名矿工低声说矿场又停工了，担心这些被带走的人会有什么遭遇。", "《反常光谱》", "EG-8《往事》幕间，第54–70行", "obt/main/level_spst_16-02.txt#L54-L70", {raw:"1101年冬",year:1101,precision:"season"}],
    ["siesta-broadcast-start", "汐斯塔启动搬迁项目", "siesta", "汐斯塔", "广播回顾", "广播回顾火山活动引发的迁城项目，并将项目启动记在1097年。", "《火山旅梦》", "SL-1 行动前，第14–15行", "activities/act27side/level_act27side_01_beg.txt#L14-L15", {raw:"1097年",year:1097,precision:"year"}],
    ["siesta-broadcast-target", "广播预计九成市民迁入", "siesta", "汐斯塔", "广播预测", "市政广播预计到1099年初，迁入移动城市的市民将超过九成。这句话记录的是目标，实际达到这一比例的日期仍待考。", "《火山旅梦》", "SL-1 行动前，第14–15行", "activities/act27side/level_act27side_01_beg.txt#L14-L15"],
    ["siesta-ribbon", "搬家前的冷饮和彩带", "siesta", "汐斯塔商业街", "发生于", "雪雉替店主搬来冷饮，收下一份冰淇淋。路人想起上次搬家剩下的彩带，提议回去拿来装点聚会。", "《火山旅梦》", "SL-7 行动后，第313–317行", "activities/act27side/level_act27side_07_end.txt#L313-L317"],
    ["londinium-neighbours", "从拳馆到停车场的邻居", "victoria", "伦蒂尼姆封锁区", "角色回忆", "卡铎尔记得，邻居过去会把做多的炸鳞肉分给他。封锁期间，老两口在拳馆帮工和守夜。卡铎尔说，离开拳馆时，戴菲恩给他们留了两天口粮，把他们安置在萨迪商场下面的停车场。", "《惊霆无声》", "12-12《脱帽致敬》行动前，第61–75行", "obt/main/level_main_12-10_beg.txt#L61-L75"],
    ["kitchen-narola", "炉台间的一句问话", "rim-billiton", "雷姆必拓", "对白提及", "厨房里，两人站在炉台之间。谈话者问娜萝拉是否在雷姆必拓开过餐厅。画格把这里作为被提及的地点，保留了问话的语气。", "《罗德厨房——回甘》", "Menu 01 · 官方阅读器第5页下方一格", "https://comic.hypergryph.com/terra-historicus/comic/8909/episode/0212"]
  ];
  const kb = window.TERRA_KNOWLEDGE;
  const go = "activities/act37side/level_act37side_";
  const moments = [
    ["londinium-tunnel-message", "地下隧道的匿名讯息", "伦蒂尼姆地下隧道", "典范军突破封锁前，佣兵在隧道里确认了匿名讯息中的坐标。“铣痕”说出消息来源是罗德岛，让众人继续走。", "GO-3《议会公决》行动前", "03_beg", 33, 53, 9, 28, 16, 53],
    ["londinium-street-salute", "维娜穿过致敬的人群", "伦蒂尼姆卡文迪许街", "戴菲恩问维娜，是否知道穿上这件衣服意味着什么。维娜答自己一直都有选择。两人穿过拥挤的街道，人群向维娜致敬。", "GO-3《议会公决》行动后", "03_end", 446, 466, 9, 30, 21, 22],
    ["londinium-street-curfew", "宵禁中的一段街头广播", "伦蒂尼姆卡文迪许街", "战后议会尚未解除宵禁。“铣痕”的通讯器里传来巡逻队的消息。她走过临街的店铺，听见里面的广播，停下了脚步。", "GO-3《议会公决》行动后", "03_end", 343, 359, 12, 15, 21, 58],
    ["londinium-underground-supply", "地下运输线的货单", "伦蒂尼姆地下", "凯瑟琳带着机器来接货，担心物资被抢。珀茜瓦尔请她按交易清单点收，并答应下一批药物也会按时送到。", "GO-5《废铁与铆钉》行动前", "05_beg", 302, 322, 12, 21, 20, 1],
    ["londinium-council-execution", "议会厅里关于行刑的问话", "西涅塞德大堂议会厅", "马奇伯爵问维娜是否打算去行刑现场。维娜说城防军会维持秩序，议会也已派议员到场确认流程。", "GO-9《英雄的落幕》行动后", "09_end", 330, 345, 12, 26, 17, 1],
    ["londinium-norbert-news", "达格达带回黎恩的消息", "诺伯特区街道", "达格达告诉因陀罗，黎恩还活着，如今在货港干活。他最好的兄弟没能活下来。达格达问过以前的熟人，没人知道确切的时间。", "GO-ST-2《童话的结局》幕间", "st02", 10, 28, 12, 26, 17, 23]
  ];
  for (const [key,title,place,text,stage,file,start,end,month,day,hour,minute] of moments) {
    const raw = "1098年"+month+"月"+day+"日 "+hour+":"+String(minute).padStart(2,"0");
    notes.push([key,title,"victoria",place,"发生于",text,"《追迹日落以西》",stage+"，第"+start+"–"+end+"行",
      go+file+".txt#L"+start+"-L"+end,{raw,year:1098,month,day,hour,minute,precision:"minute"}]);
  }
  for (const [key,title,region,name,role,text,work,locator,path,time] of notes) {
    const id = "note:" + key;
    kb.sources[id] = {title:work, locator, publisher:"鹰角网络", url:path.startsWith("https:") ? path : base+path};
    kb.records.push({id,title,places:[{region,name,role}],times:time?[time]:[],refs:[id],entities:[],text});
  }
  const party = kb.records.find(r=>r.id==="note:siesta-ribbon");
  kb.sources["note:siesta-party"] = {title:"《火山旅梦》", locator:"SL-7 行动后，第279–290行",
    publisher:"鹰角网络",url:base+"activities/act27side/level_act27side_07_end.txt#L279-L290"};
  party.refs.unshift("note:siesta-party");

  const assets = "https://github.com/ArknightsAssets/ArknightsAssets2/blob/921d292cc6f9d9c202e0d54198baf09e498a0960/assets/dyn/avg/";
  // GO-3 identifies this exact street on both location slates.
  for (const key of ["londinium-street-salute","londinium-street-curfew"]) {
    kb.records.find(r => r.id === "note:"+key).siteId = "londinium-cavendish-street";
  }
  const visuals = [
    ["londinium-wall-departure", "55_i01_1", 499],
    ["londinium-factory-g12", "27_g7_subway", 5],
    ["londinium-tunnel-message", "bg_cherunder_2", 26],
    ["londinium-street-salute", "25_mini02_victoria_street_n", 418, 443],
    ["londinium-street-curfew", "25_mini02_victoria_street_n", 338],
    ["londinium-underground-supply", "27_g7_subway", 296],
    ["londinium-council-execution", "55_g4_victoriaconferencehall", 325],
    ["londinium-norbert-news", "55_g7_repairedlentiavenue", 5]
  ];
  for (const [key, asset, line, grayLine] of visuals) {
    const record = kb.records.find(r => r.id === "note:"+key);
    const scene = kb.sources[record.refs[0]];
    const illustration = asset === "55_i01_1";
    const kind = illustration ? "剧情插画" : "场景背景";
    const alt = record.places[0].name + " · " + kind + (grayLine ? "（回忆）" : "");
    record.sceneArt = {image:"history/scenes/"+asset+".webp", alt, grayscale:!!grayLine};
    const ref = "art:"+key;
    kb.sources[ref] = {title:scene.title, publisher:"鹰角网络",
      locator:scene.locator.split("，")[0]+"，第"+line+"行"+(grayLine ? "、第"+grayLine+"行" : ""),
      scope:kind+"资源 "+asset+(grayLine ? "，随后施加半灰度回忆效果。" : "。"),
      url:scene.url.split("#")[0]+"#L"+line+(grayLine ? "-L"+grayLine : ""),
      assetUrl:assets+(illustration ? "images/" : "backgrounds/")+asset+".png"};
    record.refs.push(ref);
  }
})();
