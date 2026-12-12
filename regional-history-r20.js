"use strict";

(() => {
  const kb = window.TERRA_KNOWLEDGE;
  const scriptBase = "https://github.com/Kengxxiao/ArknightsGameData/blob/7e560050b03c34661db1d322d008733072352b2a/zh_CN/gamedata/story/";
  const artBase = "https://github.com/ArknightsAssets/ArknightsAssets2/blob/921d292cc6f9d9c202e0d54198baf09e498a0960/assets/dyn/avg/backgrounds/";
  const scenes = [
    {
      id:"note:leithanien-wasser-elector-report",
      title:"瓦瑟领选帝侯书房的音乐停了",
      text:"1068年秋天的一个深夜，一名文官匆匆敲响瓦瑟领选帝侯书房的门，房里的音乐停了。原本应在卡兹戴尔追击移动城市的舰队，已经开始返航。",
      region:"leithanien",
      place:"瓦瑟领 · 选帝侯书房",
      stopLabel:"选帝侯书房",
      when:{"year":1068,"season":"秋","precision":"season","raw":"1068年秋 · 深夜"},
      work:"work:act33side",
      edition:"《巴别塔》",
      stage:"BB-2《命途何在》行动前",
      file:"activities/act33side/level_act33side_02_beg",
      passages:[
        [387,388,"旁白将书房敲门和舰队已开始返航落在同一段叙述中。卡兹戴尔是舰队原定追击任务所指地域。"]
      ],
      stamp:[387,null],
      role:"发生于",
      excerpt:["旁白","本应在卡兹戴尔地区追击那座移动城市的舰队已经开始返航。",388]
    },
    {
      id:"note:leithanien-una-volcano-field-log",
      title:"乌纳火山考察日志写下五小时的观测计划",
      text:"乌纳火山考察日志的队员栏列着卡提亚、玛格娜和凯勒。队伍计划观测五小时，取得火山爆发的一手数据，研究周围环境中源石粉尘浓度的变化。",
      region:"leithanien",
      place:"莱塔尼亚北部 · 乌纳火山",
      stopLabel:"乌纳火山日志",
      when:{"year":1095,"month":9,"day":3,"precision":"day","raw":"1095年9月3日"},
      work:"work:act27side",
      edition:"《火山旅梦》",
      stage:"SL-4《一个水手出海了》行动前",
      file:"activities/act27side/level_act27side_04_beg",
      passages:[
        [99,103,"考察日志同时列出年月日、乌纳火山、研究目的、预计观测时间和三份名单。五小时是预计时长。"]
      ],
      stamp:[99,103],
      role:"日志所记考察地",
      excerpt:["考察日志","1095年9月3日，莱塔尼亚北部，乌纳火山",100],
      log:true
    },
    {
      id:"note:leithanien-grinden-house-search",
      title:"伯爵的侍从在格林登搜查海因茨的住处",
      text:"格林登，海因茨正想睡一会儿，伯爵的侍从却下令搜查屋子，连桌上的设备和书架也要查。打手退下之后，萨克森伯爵才现身，在一片狼藉中和海因茨交谈。",
      region:"leithanien",
      place:"恩瓦德大区 · 格林登",
      stopLabel:"格林登搜查",
      when:{"year":1098,"precision":"year","raw":"1098年"},
      work:"work:story_kaitou_set_1",
      edition:"折光干员密录《被折射的星光》",
      stage:"《被折射的星光》幕间",
      file:"obt/memory/story_kaitou_1_1",
      passages:[
        [10,28,"开场连续两行标出1098年和恩瓦德大区格林登，随后伯爵侍从下令搜查。"],
        [43,51,"海因茨提及毁掉的货物和萨克森伯爵到访自己的住处。"],
        [55,75,"打手报告搜查结果，萨克森伯爵随后与海因茨会面。"]
      ],
      stamp:[10,11],
      role:"发生于",
      art:[5,"bg_ltroom","折光密录中海因茨在格林登的住处。"]
    },
    {
      id:"note:leithanien-fels-concert",
      title:"费尔斯听众谈起阿尔图罗在此的最后一场演奏",
      text:"在北部边境的费尔斯，掌声刚落，两位贵族谈起刚听过的演奏。年轻人说，只有在阿尔图罗的琴声里，他才能从白日的忙乱中喘息片刻。年长者提醒他，今天是阿尔图罗在这里的最后一场。",
      region:"leithanien",
      place:"施彤领大区首府 · 费尔斯",
      stopLabel:"费尔斯演奏",
      when:{"year":1100,"precision":"year","raw":"1100年"},
      work:"work:act29side",
      edition:"《崔林特尔梅之金》",
      stage:"ZT-ST-1《前奏“意外归来”》幕间",
      file:"activities/act29side/level_act29side_st01",
      passages:[
        [15,28,"场记明确1100年和北部边境施彤领大区首府费尔斯，众人在掌声中谈论演奏。"],
        [54,65,"年轻贵族谈及阿尔图罗的琴声，年长贵族提到当天是她在这里的最后一场演奏会。"]
      ],
      stamp:[15,null],
      role:"发生于",
      art:[2,"28_g9_auditorium","费尔斯的听众欣赏阿尔图罗演奏时所在的大厅。"]
    },
    {
      id:"note:siesta-una-log-reading",
      title:"阿黛尔在火山博物馆读到乌纳火山的旧日志",
      text:"旧笔记本里夹着一张合照，三个人穿着登山服，脸颊被山风吹得通红。阿黛尔在乌纳火山考察日志的队员栏里找到了凯勒的名字。卡恩告诉她，凯勒原本要参加，却在登山前一天离开了队伍，回到威廉大学。",
      region:"siesta",
      place:"汐斯塔 · 火山博物馆",
      role:"查阅现场",
      when:{"raw":"受邀整理博物馆展品时","precision":"relative"},
      work:"work:act27side",
      edition:"《火山旅梦》",
      stage:"SL-4《一个水手出海了》行动前",
      file:"activities/act27side/level_act27side_04_beg",
      passages:[
        [99,110,"旧日志列出三名成员，笔记本里夹着合照，阿黛尔认出了老师的名字。"],
        [122,128,"卡恩说明凯勒在登山前一天离队，并指出当年的笔记里没有交代原因。"],
        [656,658,"卡恩点名此行来到汐斯塔。阿黛尔说明火山博物馆保存着父母研究相关的展品，自己受邀协助整理。","activities/act27side/level_act27side_03_beg","SL-3《手指之家》行动前"]
      ],
      art:[94,"41_g8_siestavolcanomuseum_inside","阿黛尔查阅乌纳火山旧日志时的汐斯塔火山博物馆"],
      log:true
    }
  ];

  for (const scene of scenes) {
    function cite(suffix, first, last, scope, file = scene.file, stage = scene.stage) {
      const key = scene.id + ":" + suffix;
      kb.sources[key] = {
        publisher:"鹰角网络", title:scene.edition, scope,
        locator:stage + "，第" + first + (last ? "–" + last : "") + "行",
        url:scriptBase + file + ".txt#L" + first + (last ? "-L" + last : "")
      };
      return key;
    }

    const refs = scene.passages.map(([first,last,scope,file,stage],i) => cite("passage-" + (i+1),first,last,scope,file,stage));
    const timeRefs = scene.stamp
      ? [cite("date",...scene.stamp,"原作明载" + scene.when.raw + "与" + scene.place + "。")]
      : refs.slice();
    const record = {
      id:scene.id, title:scene.title, text:scene.text, stopLabel:scene.stopLabel,
      places:[{region:scene.region,name:scene.place,role:scene.role}],
      times:[{...scene.when,refs:timeRefs}], refs:[...new Set([...refs,...timeRefs])],
      entities:scene.log ? [scene.work,"doc:una-volcano-field-log"] : [scene.work]
    };
    if (scene.excerpt) {
      const [kind,text,line] = scene.excerpt;
      const ref = cite("excerpt",line,null,kind + "原文节选。");
      record.sceneText = {kind,text,ref};
      record.refs.push(ref);
    }
    if (scene.art) {
      const [line,key,alt] = scene.art;
      const ref = cite("art",line,null,alt + "。脚本调用背景 " + key + "。");
      kb.sources[ref].assetUrl = artBase + key + ".png";
      record.sceneArt = {image:"history/scenes/" + key + ".webp",alt};
      record.refs.push(ref);
    }
    kb.records.push(record);
  }
  const journal = "doc:una-volcano-field-log";
  const scenesWithJournal = kb.records.filter(record=>record.entities.includes(journal));
  kb.records.push({
    id:journal, title:"乌纳火山考察日志", kind:"原作文献",
    text:"这本笔记记下了乌纳火山的考察计划。后来，阿黛尔在汐斯塔火山博物馆翻开它，从队员栏认出了凯勒的名字。",
    places:scenesWithJournal.map(record=>({...record.places[0],targetRecord:record.id})),
    times:[],entities:["work:act27side"],
    refs:scenesWithJournal.flatMap(record=>record.refs.filter(ref=>ref.includes(":passage-")))
  });
})();
