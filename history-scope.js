/* 地区 ID 用于地图示位。原片点名的地点、政权及其角色按每次事件分别记录。 */
(() => {
  "use strict";

  const scenes = {
    "first-catastrophe": {
      places: {},
      summary: "凯尔希记述一场摧折早期文明的天灾。原片标作「纪年之前」，没有给出这场天灾的具体年份或发生地点。"
    },
    "sargon-sovereignty": {
      places: { sargon: "萨尔贡" },
      roles: { sargon: "君权确立地" },
      summary: "阿斯兰征服西南诸部，泰拉最初的君权在萨尔贡确立。原片用「纪年之前」标记这段历史。"
    },
    "valley-schism": {
      places: { victoria: "维多利亚王国", tara: "南迁地" },
      roles: { victoria: "王政派建国", tara: "另一支南迁至此" },
      summary: "谷地的游牧部族分裂。王政派建立维多利亚王国，主张保留旧生活的一支向南迁徙。"
    },
    "united-knights": {
      places: { kazimierz: "卡西米尔平原" },
      roles: { kazimierz: "12年两军交战地" },
      summary: "11年，哈兰杜汗率梦魇军征服草原。12年，天马王室在卡西米尔平原迎战后屈服。13年，骑士团架空王室，结成骑士领联合。"
    },
    "ursus-founding": {
      places: { ursus: "圣骏堡" },
      regionNames: { ursus: "乌萨斯" },
      roles: { ursus: "31年攻城发生于" },
      site: { regionId: "ursus", key: "pl:shengjunbao", date: "31年" },
      summary: "27年，骏鹰王国的「养熊人」伊戈尔举起反旗。31年，乌萨斯起义军攻陷圣骏堡，伊戈尔登基。"
    },
    "ursus-policy": {
      places: { ursus: "乌萨斯" },
      roles: { ursus: "少年皇制定国策" },
      summary: "伊戈尔之子、「少年皇」阿列克谢将讨伐骏鹰残党定为国策。"
    },
    "bolivar-expedition": {
      places: { bolivar: "玻利瓦尔平原", iberia: "伊比利亚" },
      roles: { bolivar: "探险队抵达地", iberia: "探险资助方" },
      summary: "由伊比利亚资助的探险队抵达玻利瓦尔平原。伊比利亚是出资方，探险队踏上的是玻利瓦尔的土地。"
    },
    "bolivar-withdrawal": {
      places: { bolivar: "玻利瓦尔", iberia: "伊比利亚" },
      roles: { bolivar: "殖民结束后陷入战乱", iberia: "原殖民统治方" },
      summary: "伊比利亚的殖民统治终结，失去主导政权的玻利瓦尔陷入战乱。"
    },
    "singas-dynasty": {
      places: { bolivar: "玻利瓦尔", leithanien: "莱塔尼亚" },
      roles: { bolivar: "辛嘉斯王朝执政", leithanien: "影响王朝建立" },
      summary: "在莱塔尼亚的影响下，玻利瓦尔步入辛嘉斯王朝时代。"
    },
    "columbian-independence": {
      places: { columbia: "哥伦比亚", victoria: "维多利亚" },
      roles: { columbia: "1019年宣布独立", victoria: "1018年公爵军战败" },
      summary: "1018年，维多利亚边境领公爵在巴贝奇战役惨败，军队南撤。1019年，哥伦比亚正式独立，《联邦条例》确立，首届总统大选举行。"
    },
    "war-of-four": {
      places: { gaul: "高卢", leithanien: "莱塔尼亚", victoria: "维多利亚", ursus: "乌萨斯" },
      roles: { gaul: "出兵并于1031年败亡", leithanien: "抵御高卢进军", victoria: "1030年参战", ursus: "1030年参战" },
      summary: "1030年，维多利亚与乌萨斯加入战局，高卢和莱塔尼亚之间的战争扩大。1031年，科西嘉一世在四皇会战中身亡，林贡斯陷落，高卢败亡。"
    },
    "originium-rush": {
      places: { "rim-billiton": "雷姆必拓矿区" },
      roles: { "rim-billiton": "源石勘探地" },
      summary: "寻矿者奔向雷姆必拓。影片在矿区图上标出数条主矿脉，把这场源石勘探运动记在1030年代。"
    },
    "witch-kings-rule": {
      places: { leithanien: "莱塔尼亚" },
      roles: { leithanien: "选帝侯收回部分实权" },
      summary: "巫王逐步陷入疯狂，诸选帝侯收回部分实权。原片把这段权力变动记在1040年代。"
    },
    "bolivarian-factions": {
      places: { bolivar: "玻利瓦尔", columbia: "哥伦比亚" },
      roles: { bolivar: "联合政府与解放运动形成", columbia: "支持联合政府" },
      summary: "1048年，哥伦比亚支持的玻利瓦尔联合政府建立。1050年，武装组织「真正玻利瓦尔人解放运动」成型。"
    },
    "mining-prefectures": {
      places: { "rim-billiton": "雷姆必拓自治区" },
      roles: { "rim-billiton": "自治区形成并结盟" },
      summary: "雷姆必拓形成多个自治区。各地逐渐建立起一个松散的联盟，原片将其形成过程记在1050年代。"
    },
    "mining-alliance": {
      places: { "rim-billiton": "雷姆必拓矿业联合" },
      roles: { "rim-billiton": "宣布独立的政治实体" },
      summary: "雷姆必拓矿业联合以政治实体的名义宣布独立。原片给出的日期精度为1070年代。"
    },
    "ursus-rebellion": {
      places: { ursus: "圣骏堡" },
      regionNames: { ursus: "乌萨斯" },
      roles: { ursus: "1074年进军目标" },
      site: { regionId: "ursus", key: "pl:shengjunbao", date: "1074年" },
      summary: "1073年，先皇去世，乌萨斯的高速扩张停止。1074年，第六集团军为首的部队剑指圣骏堡。1075年，第二、第七集团军从西线回援，战火延烧全境。"
    },
    "september-uprising": {
      places: { leithanien: "莱塔尼亚" },
      roles: { leithanien: "九月起义爆发" },
      summary: "九月起义爆发。选帝侯联军攻向首都，双子击败巫王。"
    },
    "mk-max": {
      places: { columbia: "哥伦比亚" },
      roles: { columbia: "总统任职国" },
      summary: "画面把 Mk-MAX 标作1095年的哥伦比亚联邦总统。"
    },
    "stimmverlust": {
      places: { leithanien: "莱塔尼亚" },
      roles: { leithanien: "女皇庆典举行地", kjerag: "同年独立场记" },
      summary: "第二十三次女皇庆典上，双子女皇之一「失声」。原片给出1100年，未标出庆典的月份或日期。"
    }
  };

  // Only records with a demonstrated event identity or a dated caption inside the
  // selected calendar year are admitted. A decade shared by two stories does not
  // establish that they happened together, nor does the order of the film's shots.
  const extraRecords = {
    "war-of-four": [{
      id: "four-emperors-in-embers", kind: "corroboration", relationLabel: "同一事件的另一份记述", date: "1030–1031",
      precision: "year-range", precisionLabel: "原片逐年记载",
      regionIds: ["gaul", "leithanien", "victoria", "ursus"],
      title: "《余烬》中的四皇会战",
      summary: "巫王的追随者回述乌萨斯与维多利亚出兵，以及四皇会战。这里按所述战事归入《追溯泰拉》标年的1030至1031年，讲述者留下这份记录的时间另无纪年。",
      source: {
        title: "《莱塔尼亚：余烬》", locator: "官方原片 01:58–02:06",
        url: "https://www.bilibili.com/video/BV16u411k75m/?t=118",
        catalogueUrl: "references/originals.html#ref-clm-map-story-98ceb49d54c4"
      }
    }],
    "stimmverlust": [{
      id: "kjerag-mountain-foot-winter", kind: "same-year", relationLabel: "同年独立场记", date: "1100年冬",
      precision: "season", precisionLabel: "原作场记 · 季节",
      regionIds: ["kjerag"],
      title: "佩尔罗契领地的士兵列队",
      summary: "《银心湖列车》的场记写明1100年冬，地点在佩尔罗契家族领地的圣山脚下。士兵在此集合、列队。两幕都发生在1100年，士兵集合与女皇庆典的先后未有交代。",
      source: {
        title: "《银心湖列车》· RS-ST-1 候车大厅", locator: "国服脚本第49–72行",
        url: "https://github.com/Kengxxiao/ArknightsGameData/blob/7e560050b03c34661db1d322d008733072352b2a/zh_CN/gamedata/story/activities/act30side/level_act30side_st01.txt#L49-L72",
        catalogueUrl: "references/originals.html#ref-tim-kjerag-mountain-foot-winter"
      }
    }]
  };

  const precisionText = {
    "pre-era": "纪年前 · 未定年", decade: "年代", "year-range": "原片逐年记载", year: "年"
  };

  function timePrecision(date) {
    if (date === "纪元前") return "pre-era";
    if (date.endsWith("年代")) return "decade";
    if (date.includes("–")) return "year-range";
    return "year";
  }

  const scopes = new Map();
  const cityKey = "pl:shengjunbao";

  function addSite(scope, regionId, siteKey, siteDate, source, dateSource = source) {
    const site = {
      eventId: scope.eventId, regionId, siteKey, siteDate, placeLabel: scope.placeLabels[regionId],
      role: scope.roles[regionId], title: scope.records[0].title, source, dateSource
    };
    if (!scope.sites) scope.sites = new Map();
    scope.sites.set(regionId, site);
  }

  for (const event of window.ATLAS_TIMELINE || []) {
    const scene = scenes[event.id];
    if (!scene) continue;
    const precision = timePrecision(event.date);
    const placeLabels = { ...scene.places };
    const eventRegionIds = Object.keys(placeLabels);
    const primary = {
      id: event.id, kind: "event", relationLabel: "本次事件", date: event.date,
      precision, precisionLabel: precisionText[precision], regionIds: eventRegionIds,
      title: event.title, summary: scene.summary,
      source: {
        title: "《追溯泰拉》· 中文配音版", publisher:"明日方舟（鹰角网络）",
        locator: "原片 " + Math.floor(event.time / 60) + ":" + String(event.time % 60).padStart(2, "0"),
        url: event.url, collectionUrl:event.collectionUrl
      }
    };
    const records = [primary, ...(extraRecords[event.id] || [])];
    if (event.id === "stimmverlust") placeLabels.kjerag = "谢拉格 · 佩尔罗契领地";
    const scope = {
      eventId: event.id, date: event.date, precision, precisionLabel: precisionText[precision],
      eventRegionIds, allowedRegionIds: Object.keys(placeLabels), placeLabels,
      regionNames: scene.regionNames || {}, roles: scene.roles || {}, records
    };
    if (scene.site) addSite(scope, scene.site.regionId, scene.site.key, scene.site.date, primary.source);
    scopes.set(event.id, scope);
  }

  // A dated observation gets its own scope; a clock reading or an undated state does not.
  const timeline = window.ATLAS_TIMELINE;
  const order = new Map(timeline.map((e, i) => [e.id, [parseInt(e.date) || -100, 0, 0, 0, i]]));
  for (const card of window.TERRA_KNOWLEDGE.records) {
    const time = card.times.find(t => Number.isInteger(t.year));
    if (!time) continue;
    const placeLabels = Object.fromEntries(card.places.map(p => [p.region, p.name]));
    const regions = Object.keys(placeLabels);
    const regionNames = Object.fromEntries(regions.map(id => [id, window.ATLAS_LORE[id].name]));
    const roles = Object.fromEntries(card.places.map(place => [place.region, place.role]));
    const source = window.TERRA_KNOWLEDGE.sources[time.refs?.[0] || card.refs[0]];
    const primary = {id:card.id, kind:"event", relationLabel:"原作场记", date:time.raw,
      regionIds:regions, title:card.title, summary:card.text, source};
    const scope = {eventId:card.id, date:time.raw, precision:time.precision,
      eventRegionIds:regions, allowedRegionIds:regions, placeLabels, regionNames, roles, records:[primary]};
    const sceneSource = window.TERRA_KNOWLEDGE.sources[card.refs[0]];
    for (const place of card.places) {
      // Card-level siteId is unambiguous only for a scene with one stated venue.
      // The hearing's source graph independently names the city and records a scene there.
      if (card.siteId && card.places.length === 1 && place.role === "发生于") {
        addSite(scope, place.region, card.siteId, time.raw, sceneSource, source);
      } else if (place.region === "ursus" && place.name === "圣骏堡" &&
          place.role === "发生于" && card.entities?.includes(cityKey)) {
        addSite(scope, place.region, cityKey, time.raw, sceneSource, source);
      }
    }
    scopes.set(card.id, scope);
    timeline.push({id:card.id, date:time.raw, title:card.title, stopLabel:card.stopLabel, summary:card.text,
      regions, url:source.url, sourceKind:"script", image:card.sceneArt?.image,
      sceneText:window.TERRA_KNOWLEDGE.sources[card.sceneText?.ref] ? card.sceneText : undefined,
      imageAlt:card.sceneArt?.alt, grayscale:card.sceneArt?.grayscale});
    order.set(card.id,[time.year,time.month || 0,time.day || 0,(time.hour || 0)*60+(time.minute || 0),0]);
  }
  timeline.sort((a,b) => {
    const x = order.get(a.id), y = order.get(b.id);
    for (let i=0;i<x.length;i++) if (x[i] !== y[i]) return x[i]-y[i];
    return 0;
  });

  const datedSites = timeline.flatMap(event => Array.from(scopes.get(event.id)?.sites?.values() || []));

  function siteFor(eventId, regionId) {
    return scopes.get(eventId)?.sites?.get(regionId) || null;
  }

  function siteKey(eventId, regionId) {
    return siteFor(eventId, regionId)?.siteKey || null;
  }

  function sameSiteEvents(eventId, regionId) {
    const key = siteKey(eventId, regionId);
    if (!key) return [];
    return datedSites.filter(site => site.siteKey === key && site.eventId !== eventId);
  }

  function recordsFor(eventId, regionId) {
    const scope = scopes.get(eventId);
    if (!scope) return [];
    if (regionId === undefined) return scope.records;
    return scope.records.filter((record) => record.regionIds.includes(regionId));
  }

  // The community world map locates Deity Grypherburg at (1207, 1422).
  // The projected marker is a reference location, not a surveyed historical point.
  function placePoint(eventId, regionId) {
    if (siteKey(eventId, regionId) === cityKey) return { x: 707, y: 291 };
    return null;
  }

  window.ATLAS_HISTORY_SCOPE = {
    forEvent: (eventId) => scopes.get(eventId),
    allowedRegionIds: (eventId) => scopes.get(eventId)?.allowedRegionIds || [],
    placeLabel(eventId, regionId) {
      const labels = scopes.get(eventId)?.placeLabels;
      return labels && Object.hasOwn(labels, regionId) ? labels[regionId] : "";
    },
    placePoint,
    siteFor,
    siteKey,
    sameSiteEvents,
    locationPrecision(eventId, regionId) {
      if (!scopes.get(eventId)?.allowedRegionIds.includes(regionId)) return "";
      return placePoint(eventId, regionId) ? "城市位置示意" : "地区示位";
    },
    recordsFor
  };
})();
