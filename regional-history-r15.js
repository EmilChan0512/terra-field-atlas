"use strict";

(() => {
  const kb = window.TERRA_KNOWLEDGE;
  const scripts = "https://github.com/Kengxxiao/ArknightsGameData/blob/7e560050b03c34661db1d322d008733072352b2a/zh_CN/gamedata/story/";
  const images = "https://github.com/ArknightsAssets/ArknightsAssets2/blob/921d292cc6f9d9c202e0d54198baf09e498a0960/assets/dyn/avg/backgrounds/";
  const swire = {title:"诗怀雅干员密录《就任前夕》", stage:"干员密录第一幕", path:"obt/memory/story_swire_1_1.txt",
    entities:["work:story_swire_set_1","op:char_308_swire"]};
  const pines = {title:"《红松林》", stage:"幕间《红松》", path:"activities/act9mini/level_act9mini_st01.txt",
    entities:["work:act9mini"]};
  const gathering = {title:"《吾导先路》", stage:"GA-ST-1《风云际会》幕间", path:"activities/act16side/level_act16side_st01.txt",
    entities:["work:act16side"]};
  const address = {title:"《吾导先路》", stage:"GA-8《影与灰》行动后", path:"activities/act16side/level_act16side_08_end.txt",
    entities:["work:act16side"]};

  function add({key, title, text, work, time, dateLine, basis, places, siteId, passages, art}) {
    const id = "note:" + key;
    function cite(suffix, book, first, last, scope) {
      const ref = id + ":" + suffix;
      kb.sources[ref] = {
        publisher:"鹰角网络", title:book.title, scope,
        locator:book.stage + "，第" + first + (last ? "–" + last : "") + "行",
        url:scripts + book.path + "#L" + first + (last ? "-L" + last : "")
      };
      return ref;
    }
    const refs = passages.map(({first,last,scope,book},i) => cite("passage-" + (i + 1), book || work, first, last, scope));
    const dateRef = cite("date", work, dateLine, null, basis);
    refs.push(dateRef);
    const record = {id, title, text, places, siteId, refs, entities:work.entities,
      times:[{...time,refs:[dateRef]}]};
    if (art) {
      const artwork = cite("art", work, art.line, null, art.label + "。脚本调用 " + art.key + "。");
      kb.sources[artwork].assetUrl = images + art.key + ".png";
      refs.push(artwork);
      record.sceneArt = {image:"history/scenes/" + art.key + ".webp", alt:art.label};
    }
    kb.records.push(record);
  }

  add({
    key:"kazimierz-border-scouts", title:"艾沃娜回述祖父母随卡西米尔斥候抵边",
    work:pines, time:{raw:"1072年",year:1072,precision:"year"}, dateLine:344, basis:"艾沃娜亲口把这段往事定在1072年。",
    places:[{region:"kazimierz",name:"卡西米尔",role:"斥候所属"},{region:"ursus",name:"乌萨斯",role:"拦截部队所属"}],
    text:"艾沃娜说，乌萨斯与东国交战时，一些卡西米尔骑士想夺回十年前失去的城市。她的祖父母就在那批试图向乌萨斯发难的斥候中。乌萨斯的集团军已有防备，将他们截在了边境。",
    passages:[{first:330,last:346,scope:"艾沃娜向红松林的同伴讲述骑士们的主张、边境行动及家人的遭遇。对白没有点名边境城市。"}]
  });

  add({
    key:"swire-sale-order", title:"龙门总部下令出售维多利亚北部产业",
    work:swire, time:{raw:"1092年",year:1092,precision:"year"}, dateLine:352, basis:"魏彦吾回述1092年的出售指令，同时点明发令方与产业所在地区。",
    places:[{region:"lungmen",name:"施怀雅集团龙门总部",role:"出售指令发出地"},{region:"victoria",name:"维多利亚北部",role:"拟出售产业所在地"}],
    text:"施怀雅集团龙门总部要求出售维多利亚北部的部分产业，当地负责人以报告反对。诗怀雅借同学的人脉找到公爵领的内部资料，第一次插手家族事务。负责人随后补交了第二份报告，出售计划最终落空。",
    passages:[{first:352,last:356,scope:"魏彦吾叙述总部指令、诗怀雅介入的方式，以及出售计划的结果。"}],
    art:{key:"bg_manorindoor",line:350,label:"《就任前夕》回述1092年出售计划时的庄园背景"}
  });
  add({
    key:"swire-company-dispute", title:"诗怀雅在龙门的家族企业会议上质问负责人",
    work:swire, time:{raw:"1094年",year:1094,precision:"year"}, dateLine:360, basis:"魏彦吾点明1094年，并交代诗怀雅已经回到龙门。",
    places:[{region:"lungmen",name:"龙门",role:"发生于"}],siteId:"lungmen-city",
    text:"回到龙门实习后，诗怀雅发现企业负责人试图挑拨商业联合和龙门的关系。两人在内部会议上争吵。对方的计划失败，最终引咎辞职，诗怀雅也因此离开了集团。",
    passages:[{first:360,last:362,scope:"魏彦吾回顾诗怀雅回到龙门后的发现、争执及结果。"}],
    art:{key:"bg_lungmen_m",line:358,label:"《就任前夕》回述1094年往事时使用的龙门背景"}
  });
  add({
    key:"swire-union-talks", title:"诗怀雅组织工会代表与商业联合谈判",
    work:swire, time:{raw:"1095年",year:1095,precision:"year"}, dateLine:366, basis:"魏彦吾把龙门工会的罢工记在1095年，即诗怀雅进入近卫局的第一年。",
    places:[{region:"lungmen",name:"龙门",role:"发生于"}],siteId:"lungmen-city",
    text:"龙门工会因薪资问题组织罢工，商业联合希望近卫局出面阻止。入职第一年的诗怀雅私下约双方谈判。谈判破裂后，她没能阻止罢工，还和局长大吵了一架。",
    passages:[{first:366,last:368,scope:"魏彦吾交代罢工缘由、谈判双方及谈判结果。"}],
    art:{key:"bg_building_2",line:364,label:"《就任前夕》回述1095年劳资谈判时使用的背景"}
  });

  add({
    key:"laterano-demolition-witness", title:"艾泽尔在拉特兰见证街头爆破",
    work:gathering, time:{raw:"1099年3月15日 10:22",year:1099,month:3,day:15,hour:10,minute:22,precision:"minute"},
    dateLine:220,basis:"公证所候补执行者艾泽尔在现场报出日期和时分。",
    places:[{region:"laterano",name:"拉特兰城",role:"发生于"}],siteId:"laterano-city",
    text:"一位来访的哥伦比亚商人正在看拉特兰的建筑。附近的市民装好爆破装置，向艾泽尔确认疏散情况。艾泽尔答复，直接受影响的公民已疏散，外围的公民也都知情，随后报时见证爆破。",
    passages:[{first:197,last:224,scope:"商人点名拉特兰城，艾泽尔确认疏散及告知范围，并为即将进行的爆破报时。"},
      {first:365,last:369,scope:"参与者随后在当场说明被爆破的是那根柱子。"}],
    art:{key:"26_g11_laterano_alley",line:193,label:"艾泽尔见证爆破时的拉特兰街巷"}
  });
  add({
    key:"laterano-summit-address", title:"教宗向诸国使者发表「拉特兰主张」",
    work:address, time:{raw:"1099年3月18日",year:1099,month:3,day:18,precision:"day"},
    dateLine:306,basis:"讲演后的原作字幕给出日期、后世称谓及《万国峰会手册》的收录位置。",
    places:[{region:"laterano",name:"拉特兰城",role:"发生于"}],siteId:"laterano-city",
    text:"短波转播设备架设完毕，伊万杰利斯塔十一世向诸国使者致意。他呼吁各国订立共同约定，让安全得到相互保证。后世称这场讲演为「拉特兰主张」，每一版《万国峰会手册》都在第一页收录它。",
    passages:[{first:295,last:306,scope:"教宗关于集体安全的呼吁，以及讲演后的日期、名称和手册著录字幕。"},
      {first:237,last:252,scope:"修士报告短波转播准备就绪，教宗转向诸国使者发表讲演。"},
      {book:gathering,first:438,last:444,scope:"原作说明教宗召集会议的地点，以及万国信使随各国使者前往拉特兰的经过。"}],
    art:{key:"26_g2_laterano_cathedralhall",line:246,label:"教宗向使者发表讲演时的大教堂会场"}
  });
})();
