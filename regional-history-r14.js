"use strict";

(() => {
  const kb = window.TERRA_KNOWLEDGE;
  const scriptBase = "https://github.com/Kengxxiao/ArknightsGameData/blob/7e560050b03c34661db1d322d008733072352b2a/zh_CN/gamedata/story/activities/";
  const assetBase = "https://github.com/ArknightsAssets/ArknightsAssets2/blob/921d292cc6f9d9c202e0d54198baf09e498a0960/assets/dyn/avg/";
  const yan = {id:"act49side", title:"《辞岁行》", stage:"TA-5《双飞燕》行动前", file:"level_act49side_05_beg.txt"};
  const columbia = {id:"act25side", title:"《孤星》", stage:"CW-7《空中楼阁》行动前", file:"level_act25side_07_beg.txt"};
  const siracusa = {id:"act38side", title:"《揭幕者们》", stage:"PV-10《铳响》行动前", file:"level_act38side_10_beg.txt"};

  function addScene({key, work, title, region, name, role, siteId, time, stamp, text, passages, art}) {
    const id = "note:" + key;
    const script = scriptBase + work.id + "/" + work.file;
    function source(suffix, [first, last], scope) {
      const ref = id + ":" + suffix;
      const end = last && last !== first;
      kb.sources[ref] = {
        title:work.title, publisher:"鹰角网络", scope,
        locator:work.stage + "，第" + first + (end ? "–" + last : "") + "行",
        url:script + "#L" + first + (end ? "-L" + last : "")
      };
      return ref;
    }
    const refs = passages.map(([first,last,scope], index) => source("passage-" + (index + 1), [first,last], scope));
    const dateRef = source("date", stamp, "原作场记标明" + time.raw + "。");
    refs.push(dateRef);
    const imageRef = source("art", [art.line], "本段调用的" + art.kind + "资源为 " + art.key + "。");
    kb.sources[imageRef].assetUrl = assetBase + art.folder + "/" + art.key + ".png";
    refs.push(imageRef);
    kb.records.push({
      id, title, text, places:[{region,name,role}], siteId,
      times:[{...time,basis:"caption",refs:[dateRef]}], refs, entities:["work:" + work.id],
      sceneArt:{image:"history/scenes/" + art.key + ".webp", alt:art.alt}
    });
  }

  addScene({
    key:"baizao-moving-city-order", work:yan, title:"真龙下令将百灶改建为移动城市",
    region:"yan", name:"百灶", role:"拟改建的都城",
    time:{raw:"962年", year:962, precision:"year"}, stamp:[6],
    text:"真龙要求三位大臣召集六部，同时筹划北方战事和百灶的移动城市工程，月底前议定钱粮和人手。望告诉他，工部已论证改建在技术上可行，百灶城下的岁陵仍是一道难题。",
    passages:[
      [76,91,"真龙点名百灶，把兴建移动城市与北方战事并列，并限定议定方案的期限。"],
      [119,134,"望向真龙说明改建面临的钱粮物资和岁陵问题。"]
    ],
    art:{line:69, folder:"backgrounds", key:"58_g5_dragonpalace", kind:"场景背景", alt:"真龙与三公议事时的殿堂"}
  });

  addScene({
    key:"baizao-dali-court-move", work:yan, title:"工部准备把大理寺搬上移动地块",
    region:"yan", name:"大理寺", role:"拟迁建的官署",
    time:{raw:"965年", year:965, precision:"year"}, stamp:[332],
    text:"大理寺的决院刚建好，官员听闻要搬迁，先问是不是又要拆。工部官员说，请来的土木天师会将大理寺完整搬到移动地块上。大理寺的官员反问，当初若直接建在地块上，岂不是能省下一笔预算？",
    passages:[[332,342,"965年的场记紧接两名官员关于决院、土木天师及移动地块的对话。"]],
    art:{line:329, folder:"backgrounds", key:"58_g9_dalitemple", kind:"场景背景", alt:"工部与大理寺官员谈迁建时的大理寺"}
  });

  addScene({
    key:"trimount-ring-sighting", work:columbia, title:"特里蒙街头目击升空的圆环",
    region:"columbia", name:"特里蒙", role:"升空目击地",
    time:{raw:"1099年11月21日 19:11", year:1099, month:11, day:21, hour:19, minute:11, precision:"minute"}, stamp:[9,10],
    text:"聚焦发生器升空三分钟后，正在街上的研究员听见天灾警报。人群停步仰头，只见楼宇后浮出一个旋转的巨环，反射着城市霓虹，穿过云层继续上升。",
    passages:[
      [70,92,"研究员听见避难广播，和街上的人一同目击环形结构上升。"],
      [322,328,"布莱克明确聚焦发生器飞过的是特里蒙上空。"]
    ],
    art:{line:78, folder:"images", key:"38_i10", kind:"剧情插画", alt:"特里蒙楼宇上空出现巨大圆环"}
  });

  addScene({
    key:"new-volsinii-anniversary", work:siracusa, title:"拉普兰德谈起新沃尔西尼的一周年",
    region:"siracusa", name:"新沃尔西尼", role:"发生于", siteId:"new-volsinii",
    time:{raw:"1100年11月9日 23:30", year:1100, month:11, day:9, hour:23, minute:30, precision:"minute"}, stamp:[351],
    text:"距离巡游队伍抵达法院广场还有十五分钟。拉普兰德向德克萨斯讲起自己如何捡到那辆出租车，又忆起一年前在灰厅的谈判。这座新建的移动城市满一周岁，她说自己当然要回来庆祝。",
    passages:[[351,388,"原作给出巡游倒计时。拉普兰德提及出租车、灰厅谈判和新沃尔西尼建成一周年。"]],
    art:{line:346, folder:"backgrounds", key:"56_g10_landshipdeck", kind:"场景背景", alt:"拉普兰德与德克萨斯交谈时的甲板"}
  });

  addScene({
    key:"new-volsinii-courthouse-alley", work:siracusa, title:"英格丽在法院广场旁拦下安东尼奥",
    region:"siracusa", name:"新沃尔西尼", role:"发生于", siteId:"new-volsinii",
    time:{raw:"1100年11月9日 23:35", year:1100, month:11, day:9, hour:23, minute:35, precision:"minute"}, stamp:[463],
    text:"距离巡游抵达还剩十分钟。英格丽与安东尼奥所在的小巷和法院广场隔着一面高墙。安东尼奥说要去港口，英格丽却追问丽萨受伤的旧事，又点出让自己起疑的那个玩偶。",
    passages:[
      [463,490,"场记、安东尼奥的港口行程，以及英格丽对丽萨遇袭和玩偶的追问。"],
      [558,560,"叙述交代两人处在与法院广场隔墙的小巷。"]
    ],
    art:{line:457, folder:"backgrounds", key:"56_g4_newvolsiniialley_n", kind:"场景背景", alt:"新沃尔西尼法院广场旁的夜巷"}
  });
})();
