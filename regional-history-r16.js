"use strict";

(() => {
  const kb = window.TERRA_KNOWLEDGE;
  const data = "https://github.com/Kengxxiao/ArknightsGameData/blob/7e560050b03c34661db1d322d008733072352b2a/zh_CN/gamedata/";
  const art = "https://github.com/ArknightsAssets/ArknightsAssets2/blob/921d292cc6f9d9c202e0d54198baf09e498a0960/assets/dyn/avg/";
  const intro = {title:"《黑暗时代·上》",stage:"《序章·上》幕间",file:"story/obt/guide/beg/0_welcome_to_guide.txt"};
  const route = {title:"《黑暗时代·上》",stage:"《序章·下》幕间",file:"story/obt/guide/beg/2_guide_to_home.txt"};
  const module = {title:"赫拉格干员模组《“热的雪”》",stage:"模组故事，SBL-Y",file:"excel/uniequip_table.json"};
  const third = {title:"《黑暗时代·下》",stage:"1-3《狂奔》行动前",file:"story/obt/main/level_main_01-03_beg.txt"};
  const finalStart = {title:"《黑暗时代·下》",stage:"1-12《代价》行动前",file:"story/obt/main/level_main_01-12_beg.txt"};
  const finalEnd = {title:"《黑暗时代·下》",stage:"1-12《代价》行动后",file:"story/obt/main/level_main_01-12_end.txt"};
  const desert = {title:"《异卵同生》",stage:"TR-11《战术阻滞》行动前",file:"story/obt/main/level_main_02-01_beg.txt"};
  const gate = {title:"《异卵同生》",stage:"2-1《龙门之行》行动后",file:"story/obt/main/level_main_02-01_end.txt"};

  function cite(id, work, first, last, scope) {
    const ref = "rescue:" + id;
    kb.sources[ref] = {
      publisher:"鹰角网络", title:work.title, scope,
      locator:work.stage + "，第" + first + (last ? "–" + last : "") + "行",
      url:data + work.file + "#L" + first + (last ? "-L" + last : "")
    };
    return ref;
  }
  function picture(work, line, folder, key, label) {
    const ref = cite("art-" + key,work,line,null,label + "。此行调度原作资源 " + key + "。");
    kb.sources[ref].assetUrl = art + folder + "/" + key + ".png";
    return {ref, scene:{image:"history/scenes/" + key + ".webp",alt:label}};
  }
  function add({key,title,text,places,time,siteId,stopLabel,refs,work,image}) {
    kb.records.push({id:"note:" + key,title,text,places,times:[time],siteId,stopLabel,
      refs:[...new Set([...refs,...time.refs,image.ref])],entities:["work:" + work],sceneArt:image.scene});
  }

  const monthDay = cite("december-23",intro,19,20,"开场声音说出12月23日，并提醒博士这一天对自己的意义。此处给出月日。");
  const year = cite("chernobog-1096",module,25331,25335,"模组回顾阿撒兹勒从切尔诺伯格撤离与当地重建，在此语境下明确称「1096年的事件」。年份与序章给出的月日交叉定位。");
  const facility = cite("core-facility",route,87,100,"杜宾点名乌萨斯城市切尔诺伯格、核心区废弃设施及向西撤退的路线，并提及营救博士的石棺。");
  const corePlace = [{region:"ursus",name:"切尔诺伯格 · 核心区废弃设施",role:"发生于"}];
  const openingTime = {year:1096,month:12,day:23,precision:"day",basis:"cross-reference",refs:[monthDay,year]};
  add({
    key:"chernobog-doctor-awakens",title:"博士在切尔诺伯格的营救现场醒来",
    text:"医疗干员确认博士终于清醒。博士问眼前的人是谁，阿米娅报出自己的名字，告诉博士，大家是来救他的。博士连自己的身份也已记不起。序章说出的12月23日，与赫拉格模组回忆的切城事件年份相互定位。",
    places:corePlace,time:{...openingTime,raw:"1096年12月23日"},siteId:"chernobog-core-facility",stopLabel:"博士苏醒",
    refs:[cite("amiya-awakening",intro,129,163,"医疗干员确认清醒，阿米娅说明身份与营救目的，博士询问自己的身份。"),facility],
    work:"main_0",image:picture(intro,78,"images","avg_0_1","序章中博士逐渐清醒时看到的阿米娅")
  });
  add({
    key:"chernobog-field-command",title:"通讯中断，阿米娅请博士接过指挥",
    text:"博士刚刚苏醒，整合运动便袭击了营救队。凯尔希的远程通讯中断，阿米娅请博士指挥。杜宾随后在图上指出队伍身处核心区废弃设施，原定路线要向西，到集结地确认撤出信号。",
    places:corePlace,time:{...openingTime,raw:"1096年12月23日"},siteId:"chernobog-core-facility",stopLabel:"接手指挥",
    refs:[cite("communications",intro,239,273,"同一场营救中，阿米娅先下令保护刚醒来的博士，随后在通讯中断时请求博士指挥。"),facility],
    work:"main_0",image:picture(route,91,"images","avg_map_1","杜宾说明西撤路线时展示的切尔诺伯格原作地图")
  });

  const thirdSlate = cite("third-phase",third,2,4,"字幕点名切尔诺伯格行动组E0及博士营救行动第三阶段，时刻标为未知。");
  add({
    key:"chernobog-rescue-third-phase",title:"营救第三阶段，队伍决定直穿街区",
    text:"行动组E0所在的街区能见度很低。杜宾估计所余时间不足一小时，绕行会增加撞上天灾的风险。她主张直接穿过当前区域，临光提出突袭封锁线、迅速通过。原作只标营救阶段，没有给出钟点。",
    places:[{region:"ursus",name:"切尔诺伯格 · 行动组E0所在地",role:"发生于"}],
    time:{raw:"营救第三阶段 · 时刻未知",precision:"phase",refs:[thirdSlate]},
    refs:[cite("cross-the-block",third,10,44,"杜宾说明时间估计与绕行风险，两位干员讨论如何通过敌方封锁。")],
    work:"main_1",image:picture(third,6,"backgrounds","bg_cher_1","营救第三阶段的切尔诺伯格街区")
  });
  const finalSlate = cite("final-phase",finalStart,2,4,"行动前字幕把当前位置标作切尔诺伯格行动组E0所在地，进入最终撤退阶段，时刻未知。");
  add({
    key:"chernobog-final-retreat",title:"最终撤退阶段，杜宾下令撤回罗德岛",
    text:"整合运动撤退后，杜宾发现已经超过预定时间，下令撤回罗德岛。阿米娅留下护送队尾的干员。稍后，Ace 告诉一名近卫干员，临光和杜宾已经带着阿米娅、博士突破封锁。",
    places:[{region:"ursus",name:"切尔诺伯格 · 最终撤退区域",role:"发生于"}],
    time:{raw:"最终撤退阶段 · 时刻未知",precision:"phase",refs:[finalSlate]},
    refs:[cite("return-order",finalEnd,42,50,"杜宾判断已超时，阿米娅主动提出护送后方干员。"),
      cite("breakout-report",finalEnd,68,74,"Ace 向近卫干员确认谁已穿过封锁。")],
    work:"main_1",image:picture(finalEnd,2,"backgrounds","bg_cher_3","最终撤退阶段的切尔诺伯格废墟")
  });

  const fourDays = cite("four-days",desert,3,5,"原作同时给出清晨05:57、龙门外环外四公里和「切尔诺伯格营救行动结束后4天」，未标明月日。");
  add({
    key:"lungmen-rescue-four-days",title:"龙门外环外，杜宾通报幸存者的去向",
    text:"营救行动结束后四天，清晨05:57，罗德岛停在龙门外环外四公里的荒漠。杜宾在作战会议上说，又有一批切尔诺伯格幸存者正在前往龙门，预计下午到达。她交代队伍继续防守龙门5区外围，当时幸存者还在途中。",
    places:[{region:"lungmen",name:"龙门外环外四公里",role:"作战会议所在地"},{region:"ursus",name:"切尔诺伯格",role:"幸存者来源地"}],
    time:{raw:"营救结束后4天 · 05:57",hour:5,minute:57,precision:"relative",refs:[fourDays]},
    refs:[cite("approaching-lungmen",desert,44,57,"杜宾和阿米娅交代龙门的合作安排，说明幸存者的来处、行进方向和预计抵达时间。")],
    work:"main_2",image:picture(desert,20,"backgrounds","bg_bridge","龙门外环外，博士前往开会时的罗德岛舰内背景")
  });
  const checkpoint = cite("checkpoint-clock",gate,6,7,"场记明示22:14与龙门5区外检疫口，没有给出月日或距上场经过多久。");
  add({
    key:"lungmen-quarantine-arrival",title:"罗德岛在龙门5区外检疫口与陈会合",
    text:"22:14，检疫口广播称，天灾导致龙门全域停航，5区各入口将在两小时后关闭。陈指出，近卫局约的是晚上十点，罗德岛迟到了十四分钟。此幕给出夜间时刻，未写与清晨简报相隔多久。",
    places:[{region:"lungmen",name:"龙门5区外检疫口",role:"发生于"}],
    time:{raw:"22:14 · 日期未载",hour:22,minute:14,precision:"clock",refs:[checkpoint]},
    refs:[cite("arrival-at-checkpoint",gate,19,40,"检疫口广播、阿米娅抵达时的对白及陈对约定时间的说明。")],
    work:"main_2",image:picture(gate,5,"backgrounds","bg_lungmen_station","龙门5区外检疫口的夜间场景")
  });
})();
