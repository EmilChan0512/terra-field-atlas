"use strict";

(() => {
  const kb = window.TERRA_KNOWLEDGE;
  const scripts = "https://github.com/Kengxxiao/ArknightsGameData/blob/7e560050b03c34661db1d322d008733072352b2a/zh_CN/gamedata/story/activities/act27side/level_act27side_";
  const assets = "https://github.com/ArknightsAssets/ArknightsAssets2/blob/921d292cc6f9d9c202e0d54198baf09e498a0960/assets/dyn/avg/backgrounds/";

  const scenes = [
    {
      key:"old-site-distance", title:"赫尔曼谈新旧汐斯塔之间的一百公里",
      place:"新汐斯塔", date:"迁城后 · 市长的记述",
      text:"赫尔曼告诉欧厄尔，新汐斯塔与旧址相距一百公里。他从当时所在的位置向东望，只看得见一点火山峰顶。在一张画着整片大地的地图上，他想，这段路恐怕还不到一指宽。",
      stage:"SL-ST-1《到站旁》幕间", script:"st01", first:771, last:773,
      scope:"市长分别叙述新城与旧址的距离，以及从谈话处望向火山的方向。",
      artLine:722, asset:"41_g10_siestapremiumhotel", alt:"赫尔曼与欧厄尔交谈时的临水景观"
    },
    {
      key:"visitors-map", title:"雪雉买到一张城门口免费领的地图",
      place:"新汐斯塔 · 商业街", date:"迁城后 · 游客到访",
      text:"雪雉想查旅游路线，埃尼斯卖了她一张据称是搬迁后发行的纪念版地图。纸被揉得皱巴巴，海洋和火山的位置画着涂鸦。诗怀雅一眼认出，游客在城市入口就能免费领到这张图。",
      stage:"SL-1《你的耳朵长不长？》行动前", script:"01_beg", first:192, last:205,
      scope:"雪雉转述埃尼斯对地图的说法。随后的叙述描写纸图，诗怀雅指出免费领取处。",
      artLine:187, asset:"41_g1_siestacommercialstreet_d", alt:"雪雉和诗怀雅看地图时的新汐斯塔商业街"
    },
    {
      key:"waterpark-wish", title:"埃尼斯希望这里能有一座水上乐园",
      place:"新汐斯塔 · 商业街酒吧", date:"商业街改建讨论期间",
      text:"诗怀雅问埃尼斯，如果一定要改建，他希望这条商业街变成什么样。埃尼斯想要一座能把游客吸引回来的水上乐园，那样也许就保得住酒吧。还有一个更简单的理由，他的弟弟妹妹一直想去玩。",
      stage:"SL-4《一个水手出海了》行动前", script:"04_beg", first:512, last:523,
      scope:"诗怀雅邀请埃尼斯作设想。水上乐园及其可能带来的生意是埃尼斯的愿望。",
      artLine:425, asset:"41_g9_purewhitevolcano_inside", alt:"埃尼斯和诗怀雅谈商业街去向时的酒吧内景"
    },
    {
      key:"robin-coffee", title:"凯勒沿熟悉的街道指出知更鸟咖啡店",
      place:"新汐斯塔 · 通往知更鸟咖啡店的街道", date:"迁城后 · 凯勒忆旧",
      text:"凯勒对阿黛尔说，搬到新城以后，城市格局仍和过去一样。她让阿黛尔顺着路往前看，那家知更鸟咖啡店，正是她当年初识卡提亚和玛格娜的地方。阿黛尔眯着眼辨认招牌，凯勒替她念出了店名。",
      stage:"SL-7《靠着我的肩膀哭泣》行动前", script:"07_beg", first:205, last:226,
      scope:"两人在街上远望咖啡店。关于旧城格局及早年相识的细节来自凯勒的回忆。",
      artLine:200, asset:"41_g3_siestanewstreet_d", alt:"凯勒带阿黛尔辨认咖啡店时的新汐斯塔街景"
    },
    {
      key:"repaired-sign", title:"「纯白火山」亮起新灯牌",
      place:"新汐斯塔 · 纯白火山店门口", date:"改建方案传出时 · 尚未完全入秋",
      text:"埃尼斯赶到店门口，先问「纯白火山」拆了没有。灯牌已经换好灯泡，哈莉还画上了一大两小三只棉花糖似的小羊。她听说市政厅改了方案，正在考虑把街道作为景点保留，投资人也有意建水上乐园。说到小店，她只说，也许还能再开一阵。",
      stage:"SL-ST-3《晴天》幕间", script:"st03", first:337, last:354,
      scope:"灯牌及图案由叙述明确描写。改建方案和投资意向是哈莉听到的消息。",
      season:{first:328,last:335,scope:"场景叙述明确此时尚未完全入秋，并描写商业街与赶来的埃尼斯。"},
      artLine:324, asset:"41_g1_siestacommercialstreet_d", alt:"埃尼斯回到店门口时的商业街"
    }
  ];

  for (const scene of scenes) {
    const id = "note:siesta-" + scene.key;
    const base = scripts + scene.script + ".txt";
    function cite(ref,first,last,scope) {
      kb.sources[ref] = {
        publisher:"鹰角网络", title:"《火山旅梦》", scope,
        locator:scene.stage + "，第" + first + (last ? "–" + last : "") + "行",
        url:base + "#L" + first + (last ? "-L" + last : "")
      };
      return ref;
    }
    const passage = cite(id,scene.first,scene.last,scene.scope);
    const refs = [passage];
    if (scene.season) refs.push(cite(id + ":season",scene.season.first,scene.season.last,scene.season.scope));
    const image = cite(id + ":art",scene.artLine,null,scene.alt + "。脚本调度背景 " + scene.asset + "。");
    kb.sources[image].assetUrl = assets + scene.asset + ".png";
    kb.records.push({
      id,title:scene.title,text:scene.text,places:[{region:"siesta",name:scene.place,role:"发生于"}],
      times:[{raw:scene.date,precision:"relative",refs:refs.slice()}],
      refs:[...refs,image],entities:["work:act27side"],
      sceneArt:{image:"history/scenes/" + scene.asset + ".webp",alt:scene.alt}
    });
  }
})();
