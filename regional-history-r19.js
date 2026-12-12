"use strict";

(() => {
  const kb = window.TERRA_KNOWLEDGE;
  const scriptBase = "https://github.com/Kengxxiao/ArknightsGameData/blob/7e560050b03c34661db1d322d008733072352b2a/zh_CN/gamedata/story/activities/act16mini/level_act16mini_";
  const artBase = "https://github.com/ArknightsAssets/ArknightsAssets2/blob/921d292cc6f9d9c202e0d54198baf09e498a0960/assets/dyn/avg/backgrounds/";
  const chapters = {st02:"不回头的车辙", st03:"狂奔的瓶树", st04:"落定的锤子", st06:"被踩住的影子"};
  const scenes = [
    {
      key:"greenmeadow-checkpoint", title:"格林梅多的关口，是最近的一条路", time:"运载车改道后",
      text:"运载车驶入检查站，只能随前车一点点往前挪。阿兰娜告诉劫车人，这是去咧嘴谷的必经之路。她心里清楚，这条路确实最近，别的路也能走。她选这里，是想找机会向检验人员求救。",
      places:[["格林梅多自治州检查站","实际经停"], ["咧嘴谷","目的地"]],
      script:"st02", passages:[
        [173, 176, "车驶入检查站，等待通关。"],
        [195, 201, "阿兰娜指明检查站属于格林梅多自治州，告诉对方这是前往咧嘴谷的必经之路。"],
        [228, 232, "阿兰娜的内心说明还有其他路径，以及选择经关口的动机。"]
      ],
      artLine:170, asset:"27_g15_customs", alt:"运载车排队等候的检查站"
    },
    {
      key:"salvaged-platform", title:"阿米娅在别的平台闻到故乡的气味", time:"返回雷姆必拓寻访时",
      text:"暴行按阿米娅父母的资料查了很久。工程队遇袭之后，阿米娅儿时生活的平台被拆解了。暴行带她来到自己能找到的、接收旧地块最多的平台。阿米娅闻见锈铁、机油和焊条的气味，想起小时候坐在工程车里，等父母的车队出发。",
      places:[["接收旧地块的移动平台","实际到访"], ["阿米娅儿时的移动平台","在回忆中，早已拆解"]],
      script:"st03", passages:[
        [462, 473, "阿米娅描述眼前的厂房、钢架和气味，暴行解释两座平台间的地块关系。"]
      ],
      artLine:417, asset:"46_g3_rmbttown", alt:"阿米娅和暴行寻访旧地块时的工业平台"
    },
    {
      key:"catastrophe-corridor", title:"石棉指认大风滩至咧嘴谷的天灾频发地带", time:"问路时",
      text:"阿兰娜想知道去咧嘴谷怎么避开危险，决定到附近的移动平台找一位老朋友。石棉说，从大风滩到咧嘴谷，天灾信使凭经验把这一带列为灾害频发区。她自己也去过，记得那里很难走，还有数量惊人的沙地兽。",
      places:[["移动平台上的住处","谈话发生于"], ["大风滩至咧嘴谷","经验判断所指范围"]],
      script:"st03", passages:[
        [148, 149, "阿兰娜说明去附近移动平台找老朋友问路。"],
        [284, 289, "阿兰娜带同行者进了挂着探险照片的屋子。"],
        [574, 593, "石棉给出经验判断、亲历、路况和沙地兽的观察。"]
      ],
      artLine:568, asset:"29_g3_cottage", alt:"石棉谈到天灾频发区时的室内场景"
    },
    {
      key:"wilderness-supper", title:"露营晚餐里，小锅盖掌勺", time:"两队人会合后，当夜",
      text:"暴行把车停进运载车的运输舱，把接下去的路交给阿兰娜。晚餐时，小锅盖端来热腾腾的甘薯羹，暴行一尝，竟吃出了源石虫胶质的味道。等她夸起阿兰娜的厨艺，阿兰娜才说，甜菜汤和甘薯羹都是小锅盖做的，自己只是帮忙端了个锅。",
      places:[["雷姆必拓荒野 · 运载车旁","实际露营"]],
      script:"st04", passages:[
        [538, 552, "阿兰娜感谢同行者，暴行将车停入运输舱。"],
        [589, 612, "小锅盖端上甘薯羹，阿兰娜说明甜菜汤和甘薯羹都是她做的。"],
        [744, 749, "暴行回顾众人一起露营用晚餐。"]
      ],
      artLine:530, asset:"46_g5_rmbtwild_n", alt:"运载车同行者吃晚餐时的雷姆必拓夜间荒野"
    },
    {
      key:"valley-lookout", title:"从高地望见咧嘴谷后，运载车掉头了", time:"接近目的地时，返程后回忆",
      text:"阿米娅后来对博士说，他们碰巧从高地接近咧嘴谷，那天能见度很好。她看着活性源石生长，把大地的裂痕撑开。一行人与晶簇保持了距离，在远处看过一眼，就掉头返回。",
      places:[["咧嘴谷外围高地","实际接近并远望"], ["咧嘴谷","目标，未驶入"]],
      script:"st06", passages:[
        [313, 316, "阿米娅说一行人与晶簇保持安全距离，并描述晶簇撑开地面裂缝。"],
        [329, 341, "同一选择节点的两段回答分别说明远观后掉头和从高地接近；两段不应拼成连续引语。"],
        [222, 226, "小锅盖也说运载车最终没有真正开到咧嘴谷。"]
      ],
      artLine:290, asset:"bg_bridge", caption:"罗德岛 · 返程后的谈话", alt:"阿米娅在罗德岛回忆高地远望时的谈话背景"
    },
    {
      key:"steel-carrot-reunion", title:"杰里在钢铁萝卜城认出了那辆运载车", time:"咧嘴谷折返后",
      text:"阿兰娜和运载车到了钢铁萝卜城。她正愁没人教她填事故报告，杰里却在进关后认出了车。本来这里是蜜月旅行的终点，杰里一见老朋友，又想把旅程再延长一点。",
      places:[["钢铁萝卜城","实际抵达"]],
      script:"st06", passages:[
        [27, 39, "阿兰娜与运载车谈起修理，提到自己就在钢铁萝卜城。"],
        [94, 102, "阿兰娜回顾继续前往咧嘴谷和返途停车散热。"],
        [117, 129, "杰里说明进关后看见熟悉的运载车，也交代自己的蜜月路线。"]
      ],
      artLine:19, asset:"46_g1_transporter", alt:"钢铁萝卜城里，杰里与阿兰娜重逢的运载车"
    }
  ];

  function cite(key, chapter, first, last, scope) {
    kb.sources[key] = {
      publisher:"鹰角网络", title:"《去咧嘴谷》", scope,
      locator:"《" + chapters[chapter] + "》幕间，第" + first + (last ? "–" + last : "") + "行",
      url:scriptBase + chapter + ".txt#L" + first + (last ? "-L" + last : "")
    };
    return key;
  }

  for (const scene of scenes) {
    const id = "note:rim-billiton-" + scene.key;
    const refs = scene.passages.map(([first, last, scope], index) =>
      cite(index ? id + ":passage-" + (index + 1) : id, scene.script, first, last, scope)
    );
    const image = cite(id + ":art", scene.script, scene.artLine, null, scene.alt + "。脚本调用背景 " + scene.asset + "。");
    kb.sources[image].assetUrl = artBase + scene.asset + ".png";
    kb.records.push({
      id, title:scene.title, text:scene.text,
      places:scene.places.map(([name, role]) => ({region:"rim-billiton", name, role})),
      times:[{raw:scene.time, precision:"relative", refs:refs.slice()}],
      refs:[...refs, image], entities:["work:act16mini"],
      sceneArt:{image:"history/scenes/" + scene.asset + ".webp", alt:scene.alt, caption:scene.caption}
    });
  }
})();
