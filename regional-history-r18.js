"use strict";

(() => {
  const kb = window.TERRA_KNOWLEDGE;
  const scriptBase = "https://github.com/Kengxxiao/ArknightsGameData/blob/7e560050b03c34661db1d322d008733072352b2a/zh_CN/gamedata/story/activities/act30side/level_act30side_";
  const artBase = "https://github.com/ArknightsAssets/ArknightsAssets2/blob/921d292cc6f9d9c202e0d54198baf09e498a0960/assets/dyn/avg/backgrounds/";
  const stages = {
    st01:"RS-ST-1《候车大厅》幕间",
    "01_beg":"RS-1《注意事项》行动前",
    "02_beg":"RS-2《同车异图》行动前",
    "01_end":"RS-1《注意事项》行动后",
    "03_beg":"RS-3《临时停车》行动前",
    "03_end":"RS-3《临时停车》行动后",
    "07_end":"RS-7《制动失灵》行动后"
  };
  const scenes = [
    {
      key:"platform-three", title:"去银心湖的旅客，请到三号站台换车",
      place:"谢拉格圣山脚下", date:"到达圣山脚下时",
      text:"列车即将抵达圣山脚下。广播说，进城的旅客可以去二号站台换车，也可以坐巴士。要去银心湖看新落成的耶拉冈德像，就去三号站台。烈夏挤出人群，一度被地图难住。哈洛德听出三号站台的进站信号，两人赶上了开往银心湖的列车。",
      script:"st01", passages:[
        [548,552,"进站广播给出列车的终点，以及进城和前往银心湖的换乘办法。"],
        [565,581,"烈夏挤出人群，试着照地图寻找检票口。"],
        [805,815,"哈洛德辨认三号站台的进站信号，并告诉烈夏目的地是银心湖上的耶拉冈德像。"],
        [347,352,"在开往银心湖的列车上，烈夏与哈洛德说起赶上这班车。","01_beg"]
      ],
      artLine:493, asset:"45_g3_traincarriage", alt:"抵达圣山脚下前，进站广播响起的列车车厢"
    },
    {
      key:"silverheart-express", title:"下一站，就是银心湖",
      place:"银心湖直达列车 · 车厢走廊", date:"直达车运行途中",
      text:"一名戴着怪帽子的乘客没买列车员推销的四弗朗高山雪水，挑了个盲盒，才问起下一站。列车员说，这趟直达车中途不停，离银心湖还有两个小时。想下车看沿途风景，可以选同线每站都停的班次。「灰礼帽」后来谈起这条铁路线。据他所知，圣山脚下至银心湖这条线使用的是从维多利亚引进的车型。",
      script:"01_end", passages:[
        [154,158,"列车员说明这班车的停靠方式、问话时的剩余车程，以及同线其他班次。"],
        [133,152,"列车员报出雪水价格，乘客选了盲盒。"],
        [83,86,"灰礼帽说出线路两端。据他所知，这条线使用的车型引自维多利亚。","02_beg"]
      ],
      artLine:122, asset:"45_g2_trainwalkway", alt:"列车员推销商品、回答乘客问话的车厢走廊"
    },
    {
      key:"silverheart-arrival", title:"从银心湖站到湖边，烈夏说只隔一条街",
      place:"银心湖站", date:"直达车抵达终点时",
      text:"列车抵达银心湖站。广播介绍，湖在盆地中央，新建的耶拉冈德像立在湖心岛上。关于湖的来历，当地传说它是耶拉冈德落下的第一滴眼泪。烈夏向导游要来两张地图，说车站离湖只有一条街，招呼同伴出发。",
      script:"03_beg", passages:[
        [11,15,"到站广播点明终点、湖与雕像的位置，并讲述湖泊来历的传说。"],
        [97,102,"烈夏讲述索取地图和从车站到湖边的距离。"]
      ],
      artLine:81, asset:"45_g1_kjeragtrainstation", alt:"烈夏拿到两张地图时的银心湖站"
    },
    {
      key:"statue-prayer", title:"烈夏在湖心岛为母亲祈愿",
      place:"银心湖 · 湖心岛耶拉冈德像下", date:"离站游湖时",
      text:"走近雕像，烈夏想起母亲嘱咐过的祈祷，却记不起手该怎么放。一个老修士请她把右手平展在胸前，闭眼低头。烈夏在心里说自己并不信奉耶拉冈德，接着又大声喊出来，请祂保佑信奉祂的妈妈。",
      script:"03_end", passages:[
        [29,54,"烈夏望着雕像回想祈祷，老修士教她手势和姿态。"],
        [73,87,"烈夏先在心中说明自己的信仰，随后大声替母亲祈愿。"],
        [11,15,"到站广播明确新建耶拉冈德像立在银心湖的湖心岛上。","03_beg"]
      ],
      artLine:21, asset:"45_g9_underkjerastastue", alt:"烈夏仰望的耶拉冈德像"
    },
    {
      key:"lakeside-fire", title:"银心湖边点起仪式前夜的篝火",
      place:"银心湖边", date:"仪式前夜",
      text:"哈洛德在晚会上见到恩雅。恩雅告诉他，次日的仪式，普通民众只能看媒体转播。她想让大家都过上这个节，才筹办了湖边的晚会。夜色里，人们围着篝火唱歌跳舞，迎接天明。",
      script:"07_end", passages:[
        [508,512,"恩雅向哈洛德解释次日仪式的观看安排和筹办晚会的缘由。"],
        [245,246,"取酒人指明当晚的小型晚会在银心湖边举行。"],
        [678,683,"入夜后的场景切回湖边，人们仍围着篝火载歌载舞。"]
      ],
      artLine:678, asset:"45_g7_lakescenery_n", alt:"仪式前夜，晚会仍在继续的银心湖湖畔"
    }
  ];

  function cite(ref, script, first, last, scope) {
    kb.sources[ref] = {
      publisher:"鹰角网络", title:"《银心湖列车》", scope,
      locator:stages[script] + "，第" + first + (last ? "–" + last : "") + "行",
      url:scriptBase + script + ".txt#L" + first + (last ? "-L" + last : "")
    };
    return ref;
  }

  for (const scene of scenes) {
    const id = "note:kjerag-" + scene.key;
    const refs = scene.passages.map(([first, last, scope, script = scene.script], index) =>
      cite(index ? id + ":passage-" + (index + 1) : id, script, first, last, scope)
    );
    const image = cite(id + ":art", scene.script, scene.artLine, null, scene.alt + "。脚本调用背景 " + scene.asset + "。");
    kb.sources[image].assetUrl = artBase + scene.asset + ".png";
    kb.records.push({
      id, title:scene.title, text:scene.text,
      places:[{region:"kjerag", name:scene.place, role:"发生于"}],
      times:[{raw:scene.date, precision:"relative", refs:refs.slice()}],
      refs:[...refs, image], entities:["work:act30side"],
      sceneArt:{image:"history/scenes/" + scene.asset + ".webp", alt:scene.alt}
    });
  }
})();
