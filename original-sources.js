(() => {
  "use strict";

  const referencePage = "references/originals.html";
  const escape = (value) => String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);

  function link(url, label, external = true) {
    if (!url) return "";
    const target = external ? ' target="_blank" rel="noopener noreferrer"' : "";
    return '<a class="source" href="' + escape(url) + '"' + target + '>' + escape(label) + '</a>';
  }

  // The r2 source catalogue identifies claims independently of their chapter or region.
  const records = {
    "map-story-2357322e737d": {
      "id": "map-story-2357322e737d",
      "region": "乌萨斯",
      "place": "切尔诺伯格",
      "work": "黑暗时代·上",
      "title": "《明日方舟》国服客户端 · 黑暗时代·上",
      "publisher": "鹰角网络",
      "locator": "0-1 坍塌｜行动前；对照脚本第16–40行",
      "scope": "切尔诺伯格市民遭袭及罗德岛介入的决定",
      "status": "original_located",
      "officialRole": "none",
      "officialUrl": null,
      "artifactUrl": "https://github.com/Kengxxiao/ArknightsGameData/blob/7e560050b03c34661db1d322d008733072352b2a/zh_CN/gamedata/story/obt/main/level_main_00-01_beg.txt#L16-L40",
      "mirrorUrl": "https://prts.wiki/w/0-1_坍塌/BEG"
    },
    "map-story-a677c1ac1f61": {
      "id": "map-story-a677c1ac1f61",
      "region": "乌萨斯",
      "place": "圣骏堡",
      "work": "人们，我们",
      "title": "《明日方舟》国服客户端 · 人们，我们",
      "publisher": "鹰角网络",
      "locator": "PA-ST-1 群氓；对照脚本第59–84行",
      "scope": "圣骏堡议会听证及大厦外的学生抗议",
      "status": "original_located",
      "officialRole": "发行公告",
      "officialUrl": "https://ak.hypergryph.com/news/1461.html",
      "artifactUrl": "https://github.com/Kengxxiao/ArknightsGameData/blob/7e560050b03c34661db1d322d008733072352b2a/zh_CN/gamedata/story/activities/act51side/level_act51side_st01.txt#L59-L84",
      "mirrorUrl": "https://prts.wiki/w/PA-ST-1_群氓/NBT",
      "correctedSummary": "1102年初的圣骏堡，贵族在议会听证会上指控索尼娅等人，学生在议会大厦外抗议。",
      "correctedAnchor": "圣骏堡议会举行听证，学生在大厦外抗议"
    },
    "map-story-e72e6933fe01": {
      "id": "map-story-e72e6933fe01",
      "region": "乌萨斯",
      "place": "莱特-科钦斯基科考补给站",
      "work": "眠于树影之中",
      "title": "《明日方舟》国服客户端 · 眠于树影之中",
      "publisher": "鹰角网络",
      "locator": "沉于冰寒；对照脚本第7–31行",
      "scope": "位于乌萨斯一侧的冰原入口补给站",
      "status": "original_located",
      "officialRole": "发行公告",
      "officialUrl": "https://ak.hypergryph.com/news/2023065294.html",
      "artifactUrl": "https://github.com/Kengxxiao/ArknightsGameData/blob/7e560050b03c34661db1d322d008733072352b2a/zh_CN/gamedata/story/activities/act15mini/level_act15mini_st01.txt#L7-L31",
      "mirrorUrl": "https://prts.wiki/w/FD-ST1_沉于冰寒/NBT"
    },
    "map-story-5c7469177d89": {
      "id": "map-story-5c7469177d89",
      "region": "龙门",
      "place": "日落大道",
      "work": "喧闹法则",
      "title": "《明日方舟》国服客户端 · 喧闹法则",
      "publisher": "鹰角网络",
      "locator": "序章；对照脚本第10–21行",
      "scope": "甘比诺与卡彭打牌所在的龙门酒吧",
      "status": "original_located",
      "officialRole": "发行公告",
      "officialUrl": "https://ak.hypergryph.com/news/2019114364.html",
      "artifactUrl": "https://github.com/Kengxxiao/ArknightsGameData/blob/7e560050b03c34661db1d322d008733072352b2a/zh_CN/gamedata/story/activities/act5d0/ui_act5d0_firstenter.txt#L10-L21",
      "mirrorUrl": "https://prts.wiki/w/喧闹法则/剧情"
    },
    "map-story-d37134b27078": {
      "id": "map-story-d37134b27078",
      "region": "龙门",
      "place": "龙门",
      "work": "登临意",
      "title": "《明日方舟》国服客户端 · 登临意",
      "publisher": "鹰角网络",
      "locator": "WB-ST-1 忽梦少年事；对照脚本第159–165行",
      "scope": "客栈对话提及龙门及两城解除对接",
      "status": "original_located",
      "officialRole": "发行公告",
      "officialUrl": "https://ak.hypergryph.com/news/2023013981.html",
      "artifactUrl": "https://github.com/Kengxxiao/ArknightsGameData/blob/7e560050b03c34661db1d322d008733072352b2a/zh_CN/gamedata/story/activities/act23side/level_act23side_st01.txt#L159-L165",
      "mirrorUrl": "https://prts.wiki/w/WB-ST-1_忽梦少年事/NBT"
    },
    "map-story-f1436ddb2c53": {
      "id": "map-story-f1436ddb2c53",
      "region": "炎国",
      "place": "玉门",
      "work": "登临意",
      "title": "《明日方舟》国服客户端 · 登临意",
      "publisher": "鹰角网络",
      "locator": "WB-ST-1 忽梦少年事；对照脚本第159–165行",
      "scope": "两城拆分后滞留旅客所在的玉门",
      "status": "original_located",
      "officialRole": "发行公告",
      "officialUrl": "https://ak.hypergryph.com/news/2023013981.html",
      "artifactUrl": "https://github.com/Kengxxiao/ArknightsGameData/blob/7e560050b03c34661db1d322d008733072352b2a/zh_CN/gamedata/story/activities/act23side/level_act23side_st01.txt#L159-L165",
      "mirrorUrl": "https://prts.wiki/w/WB-ST-1_忽梦少年事/NBT"
    },
    "map-story-7bd8196640b7": {
      "id": "map-story-7bd8196640b7",
      "region": "哥伦比亚",
      "place": "特里蒙市 · 莱茵生命总部",
      "work": "眠于树影之中",
      "title": "《明日方舟》国服客户端 · 眠于树影之中",
      "publisher": "鹰角网络",
      "locator": "沉于冰寒；对照脚本第99–106行",
      "scope": "特里蒙莱茵生命总部科学考察科的回忆",
      "status": "original_located",
      "officialRole": "发行公告",
      "officialUrl": "https://ak.hypergryph.com/news/2023065294.html",
      "artifactUrl": "https://github.com/Kengxxiao/ArknightsGameData/blob/7e560050b03c34661db1d322d008733072352b2a/zh_CN/gamedata/story/activities/act15mini/level_act15mini_st01.txt#L99-L106",
      "mirrorUrl": "https://prts.wiki/w/FD-ST1_沉于冰寒/NBT"
    },
    "map-story-0bc01c831cb0": {
      "id": "map-story-0bc01c831cb0",
      "region": "哥伦比亚",
      "place": "特里蒙",
      "work": "绿野幻梦",
      "title": "《明日方舟》国服客户端 · 绿野幻梦",
      "publisher": "鹰角网络",
      "locator": "DV-ST-1 逆行；对照脚本第41–53行",
      "scope": "缪尔赛思在特里蒙商业区被拦截",
      "status": "original_located",
      "officialRole": "发行公告",
      "officialUrl": "https://ak.hypergryph.com/news/2022066973.html",
      "artifactUrl": "https://github.com/Kengxxiao/ArknightsGameData/blob/7e560050b03c34661db1d322d008733072352b2a/zh_CN/gamedata/story/activities/act19side/level_act19side_st01.txt#L41-L53",
      "mirrorUrl": "https://prts.wiki/w/DV-ST-1_逆行/NBT"
    },
    "map-story-4fa8785bfd6d": {
      "id": "map-story-4fa8785bfd6d",
      "region": "哥伦比亚",
      "place": "曼斯菲尔德监狱",
      "work": "孤岛风云",
      "title": "《明日方舟》国服客户端 · 孤岛风云",
      "publisher": "鹰角网络",
      "locator": "MB-1 密会 行动前；对照脚本第278–282行",
      "scope": "被回顾的监禁与越狱发生在曼斯菲尔德监狱",
      "status": "original_located",
      "officialRole": "发行公告",
      "officialUrl": "https://ak.hypergryph.com/news/2020127693.html",
      "artifactUrl": "https://github.com/Kengxxiao/ArknightsGameData/blob/7e560050b03c34661db1d322d008733072352b2a/zh_CN/gamedata/story/activities/act15d0/level_act15d0_01_beg.txt#L278-L282",
      "mirrorUrl": "https://prts.wiki/w/MB-1_密会/BEG"
    },
    "map-story-0496142d3c08": {
      "id": "map-story-0496142d3c08",
      "region": "哥伦比亚",
      "place": "特里蒙",
      "work": "孤星",
      "title": "《明日方舟》国服客户端 · 孤星",
      "publisher": "鹰角网络",
      "locator": "CW-ST-1 阴云密布；对照脚本第204–208行",
      "scope": "小贾斯汀预告下个月的酒会地点",
      "status": "original_located",
      "officialRole": "发行公告",
      "officialUrl": "https://ak.hypergryph.com/news/2023043128.html",
      "artifactUrl": "https://github.com/Kengxxiao/ArknightsGameData/blob/7e560050b03c34661db1d322d008733072352b2a/zh_CN/gamedata/story/activities/act25side/level_act25side_st01.txt#L204-L208",
      "mirrorUrl": "https://prts.wiki/w/CW-ST-1_阴云密布/NBT"
    },
    "map-story-a8c2de87bdcb": {
      "id": "map-story-a8c2de87bdcb",
      "region": "萨米",
      "place": "萨米北行路线",
      "work": "眠于树影之中",
      "title": "《明日方舟》国服客户端 · 眠于树影之中",
      "publisher": "鹰角网络",
      "locator": "沉于冰寒；对照脚本第356–363行",
      "scope": "麦哲伦提出经萨米进入冰原的行程方案",
      "status": "original_located",
      "officialRole": "发行公告",
      "officialUrl": "https://ak.hypergryph.com/news/2023065294.html",
      "artifactUrl": "https://github.com/Kengxxiao/ArknightsGameData/blob/7e560050b03c34661db1d322d008733072352b2a/zh_CN/gamedata/story/activities/act15mini/level_act15mini_st01.txt#L356-L363",
      "mirrorUrl": "https://prts.wiki/w/FD-ST1_沉于冰寒/NBT"
    },
    "map-story-5eab8d8f4ea7": {
      "id": "map-story-5eab8d8f4ea7",
      "region": "萨米",
      "place": "萨米的森林与部族",
      "work": "萨米：接触",
      "title": "《明日方舟》特别映像 · 萨米：接触",
      "publisher": "鹰角网络",
      "locator": "说明片中段｜部族与雪祀；原片 01:03–02:15",
      "scope": "萨米部族、雪祀与勘察队通行",
      "status": "original_located",
      "officialRole": "原作",
      "officialUrl": "https://www.bilibili.com/video/BV13k4y1J7Lo/",
      "artifactUrl": "https://www.bilibili.com/video/BV13k4y1J7Lo/?t=63",
      "mirrorUrl": "https://www.bilibili.com/video/BV1Ee41127kZ/?p=9&t=63"
    },
    "map-story-50a1f8933f17": {
      "id": "map-story-50a1f8933f17",
      "region": "因非冰原",
      "place": "因非冰原",
      "work": "萨米：接触",
      "title": "《明日方舟》特别映像 · 萨米：接触",
      "publisher": "鹰角网络",
      "locator": "片头｜两条北行路线；原片 00:00–01:03",
      "scope": "因非冰原是勘察目的地，片中对照经乌萨斯和萨米的路线",
      "status": "original_located",
      "officialRole": "原作",
      "officialUrl": "https://www.bilibili.com/video/BV13k4y1J7Lo/",
      "artifactUrl": "https://www.bilibili.com/video/BV13k4y1J7Lo/?t=0",
      "mirrorUrl": "https://www.bilibili.com/video/BV1Ee41127kZ/?p=9&t=0"
    },
    "map-story-bcef8e3ad997": {
      "id": "map-story-bcef8e3ad997",
      "region": "维多利亚",
      "place": "小丘郡",
      "work": "风暴瞭望",
      "title": "《明日方舟》国服客户端 · 风暴瞭望",
      "publisher": "鹰角网络",
      "locator": "9-1 风暴突击；对照脚本第175–195行",
      "scope": "风笛等人搜仓时，青年自称是小丘郡居民",
      "status": "original_located",
      "officialRole": "none",
      "officialUrl": null,
      "artifactUrl": "https://github.com/Kengxxiao/ArknightsGameData/blob/7e560050b03c34661db1d322d008733072352b2a/zh_CN/gamedata/story/obt/main/level_st_09-01.txt#L175-L195",
      "mirrorUrl": "https://prts.wiki/w/9-1_风暴突击/NBT"
    },
    "map-story-d0d11dc9a606": {
      "id": "map-story-d0d11dc9a606",
      "region": "维多利亚",
      "place": "伦蒂尼姆",
      "work": "巴别塔",
      "title": "《明日方舟》国服客户端 · 巴别塔",
      "publisher": "鹰角网络",
      "locator": "BB-ST-1 未完成的告别；对照脚本第174–181行",
      "scope": "特雷西斯在伦蒂尼姆回应萨卡兹",
      "status": "original_located",
      "officialRole": "发行公告",
      "officialUrl": "https://ak.hypergryph.com/news/2024041026.html",
      "artifactUrl": "https://github.com/Kengxxiao/ArknightsGameData/blob/7e560050b03c34661db1d322d008733072352b2a/zh_CN/gamedata/story/activities/act33side/level_act33side_st01.txt#L174-L181",
      "mirrorUrl": "https://prts.wiki/w/BB-ST-1_未完成的告别/NBT",
      "correctedAnchor": "BB-ST-1《未完成的告别》第174–181行"
    },
    "map-story-d0233324d0c2": {
      "id": "map-story-d0233324d0c2",
      "region": "卡兹戴尔",
      "place": "卡兹戴尔地区 · 荒废小镇外",
      "work": "巴别塔",
      "title": "《明日方舟》国服客户端 · 巴别塔",
      "publisher": "鹰角网络",
      "locator": "BB-ST-1 未完成的告别；对照脚本第68–72行",
      "scope": "1094年夏、卡兹戴尔地区荒废小镇外的谈话",
      "status": "original_located",
      "officialRole": "发行公告",
      "officialUrl": "https://ak.hypergryph.com/news/2024041026.html",
      "artifactUrl": "https://github.com/Kengxxiao/ArknightsGameData/blob/7e560050b03c34661db1d322d008733072352b2a/zh_CN/gamedata/story/activities/act33side/level_act33side_st01.txt#L68-L72",
      "mirrorUrl": "https://prts.wiki/w/BB-ST-1_未完成的告别/NBT"
    },
    "map-story-a97a92174dcc": {
      "id": "map-story-a97a92174dcc",
      "region": "塔拉",
      "place": "纳斯尔纱",
      "work": "挽歌燃烧殆尽",
      "title": "《明日方舟》国服客户端 · 挽歌燃烧殆尽",
      "publisher": "鹰角网络",
      "locator": "EA-ST-1 涉过寒夜；对照脚本第370–377行",
      "scope": "抵达纳斯尔纱、回述附近持续冲突",
      "status": "original_located",
      "officialRole": "发行公告",
      "officialUrl": "https://ak.hypergryph.com/news/3064.html",
      "artifactUrl": "https://github.com/Kengxxiao/ArknightsGameData/blob/7e560050b03c34661db1d322d008733072352b2a/zh_CN/gamedata/story/activities/act41side/level_act41side_st01.txt#L370-L377",
      "mirrorUrl": "https://prts.wiki/w/EA-ST-1_涉过寒夜/NBT"
    },
    "map-story-1597c6595c7b": {
      "id": "map-story-1597c6595c7b",
      "region": "维多利亚",
      "place": "橡林郡",
      "work": "照我以火",
      "title": "《明日方舟》国服客户端 · 照我以火",
      "publisher": "鹰角网络",
      "locator": "FC-ST-1 荒地钟声；对照脚本第11–28行",
      "scope": "回忆中1090年的橡林郡、塔拉剧院与演出",
      "status": "original_located",
      "officialRole": "发行公告",
      "officialUrl": "https://ak.hypergryph.com/news/2022123221.html",
      "artifactUrl": "https://github.com/Kengxxiao/ArknightsGameData/blob/7e560050b03c34661db1d322d008733072352b2a/zh_CN/gamedata/story/activities/act22side/level_act22side_st01.txt#L11-L28",
      "mirrorUrl": "https://prts.wiki/w/FC-ST-1_荒地钟声/NBT"
    },
    "map-story-8c7970786c7a": {
      "id": "map-story-8c7970786c7a",
      "region": "塔拉",
      "place": "塔拉",
      "work": "维多利亚：红龙的誓言",
      "title": "《明日方舟》特别映像 · 维多利亚：红龙的誓言",
      "publisher": "鹰角网络",
      "locator": "群山另一端的塔拉与花冠；原片 01:33–03:43",
      "scope": "红龙、塔拉与花冠的传说",
      "status": "original_located",
      "officialRole": "原作",
      "officialUrl": "https://www.bilibili.com/video/BV1Hm4y1F7oo/",
      "artifactUrl": "https://www.bilibili.com/video/BV1Hm4y1F7oo/?t=93",
      "mirrorUrl": "https://www.bilibili.com/video/BV1Ee41127kZ/?p=7&t=93"
    },
    "map-story-9a5a17b91e16": {
      "id": "map-story-9a5a17b91e16",
      "region": "维多利亚",
      "place": "维多利亚",
      "work": "维多利亚：红龙的誓言",
      "title": "《明日方舟》特别映像 · 维多利亚：红龙的誓言",
      "publisher": "鹰角网络",
      "locator": "狮子索冠至片末拉芙希妮；原片 03:43–05:14",
      "scope": "维多利亚歌谣中的狮子索冠意象",
      "status": "original_located",
      "officialRole": "原作",
      "officialUrl": "https://www.bilibili.com/video/BV1Hm4y1F7oo/",
      "artifactUrl": "https://www.bilibili.com/video/BV1Hm4y1F7oo/?t=223",
      "mirrorUrl": "https://www.bilibili.com/video/BV1Ee41127kZ/?p=7&t=223"
    },
    "map-story-40d8df2dccf8": {
      "id": "map-story-40d8df2dccf8",
      "region": "萨尔贡",
      "place": "米纳特哈玛仪",
      "work": "太阳甩在身后",
      "title": "《明日方舟》国服客户端 · 太阳甩在身后",
      "publisher": "鹰角网络",
      "locator": "AS-ST-1 辉煌之城；对照脚本第94–108行",
      "scope": "米纳特哈玛仪的展览筹备与居民收藏",
      "status": "original_located",
      "officialRole": "发行公告",
      "officialUrl": "https://ak.hypergryph.com/news/8634.html",
      "artifactUrl": "https://github.com/Kengxxiao/ArknightsGameData/blob/7e560050b03c34661db1d322d008733072352b2a/zh_CN/gamedata/story/activities/act35side/level_act35side_st01.txt#L94-L108",
      "mirrorUrl": "https://prts.wiki/w/AS-ST-1_辉煌之城/NBT"
    },
    "map-story-55e235647ba4": {
      "id": "map-story-55e235647ba4",
      "region": "萨尔贡",
      "place": "阿卡胡拉",
      "work": "密林悍将归来",
      "title": "《明日方舟》国服客户端 · 密林悍将归来",
      "publisher": "鹰角网络",
      "locator": "RI-1 行动前第133–139行；行动后第104–135、265–278行；RI-2 行动前第56、97行",
      "scope": "返乡行程、受击坠落与嘉维尔对阿卡胡拉的命名",
      "status": "original_located",
      "officialRole": "发行公告",
      "officialUrl": "https://ak.hypergryph.com/news/2020087452.html",
      "artifactUrl": "https://github.com/Kengxxiao/ArknightsGameData/blob/7e560050b03c34661db1d322d008733072352b2a/zh_CN/gamedata/story/activities/act12d0/level_act12d0_01_beg.txt#L133-L139",
      "mirrorUrl": "https://prts.wiki/w/关卡一览/别传#密林悍将归来"
    },
    "map-story-db47533f289b": {
      "id": "map-story-db47533f289b",
      "region": "萨尔贡",
      "place": "阿尔萨兰",
      "work": "沙洲遗闻",
      "title": "《明日方舟》国服客户端 · 沙洲遗闻",
      "publisher": "鹰角网络",
      "locator": "初来乍到；对照脚本第22–28行",
      "scope": "阿尔萨兰地区的候选办事处及观测点",
      "status": "original_located",
      "officialRole": "none",
      "officialUrl": null,
      "artifactUrl": "https://github.com/Kengxxiao/ArknightsGameData/blob/7e560050b03c34661db1d322d008733072352b2a/zh_CN/gamedata/story/obt/sandboxperm/sandbox_1/sandbox_1_entry.txt#L22-L28",
      "mirrorUrl": "https://prts.wiki/w/RA1/ENTRY"
    },
    "map-story-f1f85e92c0fd": {
      "id": "map-story-f1f85e92c0fd",
      "region": "焚风热土",
      "place": "焚风热土",
      "work": "萨尔贡：万王之王",
      "title": "《明日方舟》特别映像 · 萨尔贡：万王之王",
      "publisher": "鹰角网络",
      "locator": "后半｜与哈兰杜汗南征；原片 01:25–02:05",
      "scope": "原片可证二王结伴南征。其他原作可证二王战争与焚风热土的关联；地名是否为出发时指定的目的地仍待证。",
      "status": "lead_only",
      "officialRole": "原作",
      "officialUrl": "https://www.bilibili.com/video/BV1Zw411B7K2/",
      "artifactUrl": "https://www.bilibili.com/video/BV1Zw411B7K2/?t=85",
      "mirrorUrl": "https://www.bilibili.com/video/BV1Ee41127kZ/?p=13&t=85",
      "correctedSummary": "佩佩的史诗讲述沙阿与哈兰杜汗相约南行。《太阳甩在身后》及集成战略结局《终始》把这段战事与焚风热土相连；特别映像未在邀请中说出目的地。",
      "supportedRelation": {
        "scope": "两王的战争涉及焚风热土",
        "anchor": "ref-clm-southern-campaign-linked-to-hotlands"
      },
      "additionalMaterials": [
        {
          "title": "《太阳甩在身后》· AS-8 黄沙尽头 · 行动后",
          "locator": "第87–99、104、120–124行",
          "artifactUrl": "https://github.com/Kengxxiao/ArknightsGameData/blob/7e560050b03c34661db1d322d008733072352b2a/zh_CN/gamedata/story/activities/act35side/level_act35side_08_end.txt#L87-L124",
          "note": "沙阿的女儿对祖拜尔说，听闻父亲想邀请哈兰杜汗南下应敌。随青年的视线转换，佩佩认出眼前荒漠为焚风热土。"
        },
        {
          "title": "《探索者的银凇止境》· 第四结局《终始》",
          "locator": "结局剧情第38–44行；第57行回指观测千年前历史",
          "artifactUrl": "https://github.com/Kengxxiao/ArknightsGameData/blob/7e560050b03c34661db1d322d008733072352b2a/zh_CN/gamedata/story/obt/roguelike/ro3/level_rogue3_ending_4.txt#L38-L44",
          "note": "叙述依次写出哈兰杜汗与路加萨尔古斯、焚风热土，并称万王之王和梦魇可汗的战争在大地最南端留下这片死地。"
        }
      ]
    },
    "map-story-f7d79243d840": {
      "id": "map-story-f7d79243d840",
      "region": "萨尔贡",
      "place": "萨尔贡",
      "work": "萨尔贡：万王之王",
      "title": "《明日方舟》特别映像 · 萨尔贡：万王之王",
      "publisher": "鹰角网络",
      "locator": "少年沙阿与历法；原片 00:00–01:25",
      "scope": "佩佩所述少年沙阿、三名对手与制历",
      "status": "original_located",
      "officialRole": "原作",
      "officialUrl": "https://www.bilibili.com/video/BV1Zw411B7K2/",
      "artifactUrl": "https://www.bilibili.com/video/BV1Zw411B7K2/?t=0",
      "mirrorUrl": "https://www.bilibili.com/video/BV1Ee41127kZ/?p=13&t=0"
    },
    "map-story-a7444525aea7": {
      "id": "map-story-a7444525aea7",
      "region": "伊比利亚",
      "place": "盐风城",
      "work": "覆潮之下",
      "title": "《明日方舟》国服客户端 · 覆潮之下",
      "publisher": "鹰角网络",
      "locator": "SV-1 闯入者 行动前；对照脚本第296–308行",
      "scope": "歌蕾蒂娅留下的地名与斯卡蒂的目的地",
      "status": "original_located",
      "officialRole": "发行公告",
      "officialUrl": "https://ak.hypergryph.com/news/2021049228.html",
      "artifactUrl": "https://github.com/Kengxxiao/ArknightsGameData/blob/7e560050b03c34661db1d322d008733072352b2a/zh_CN/gamedata/story/activities/act18d3/level_act18d3_01_beg.txt#L296-L308",
      "mirrorUrl": "https://prts.wiki/w/SV-1_闯入者/BEG"
    },
    "map-story-966537bbef37": {
      "id": "map-story-966537bbef37",
      "region": "伊比利亚",
      "place": "格兰法洛",
      "work": "生路",
      "title": "《明日方舟》国服客户端 · 生路",
      "publisher": "鹰角网络",
      "locator": "BP-ST-1 浪潮守望者；对照脚本第376–380行",
      "scope": "格兰法洛仅作为事务交接对象所在地",
      "status": "original_located",
      "officialRole": "发行公告",
      "officialUrl": "https://ak.hypergryph.com/news/1525.html",
      "artifactUrl": "https://github.com/Kengxxiao/ArknightsGameData/blob/7e560050b03c34661db1d322d008733072352b2a/zh_CN/gamedata/story/activities/act34side/level_act34side_st01.txt#L376-L380",
      "mirrorUrl": "https://prts.wiki/w/BP-ST-1_浪潮守望者/NBT"
    },
    "map-story-bfe09df53393": {
      "id": "map-story-bfe09df53393",
      "region": "阿戈尔",
      "place": "弥利亚留姆",
      "work": "生路",
      "title": "《明日方舟》国服客户端 · 生路",
      "publisher": "鹰角网络",
      "locator": "BP-ST-1《浪潮守望者》第342–354行；BP-1 行动前第14–24行",
      "scope": "弥利亚留姆方面对海陆合作与航道的提议，以及信标塔供能",
      "status": "original_located",
      "officialRole": "发行公告",
      "officialUrl": "https://ak.hypergryph.com/news/1525.html",
      "artifactUrl": "https://github.com/Kengxxiao/ArknightsGameData/blob/7e560050b03c34661db1d322d008733072352b2a/zh_CN/gamedata/story/activities/act34side/level_act34side_st01.txt#L342-L354",
      "mirrorUrl": "https://prts.wiki/w/关卡一览/别传#生路"
    },
    "map-story-312e6435d91c": {
      "id": "map-story-312e6435d91c",
      "region": "阿戈尔",
      "place": "弥利亚留姆",
      "work": "生路",
      "title": "《明日方舟》国服客户端 · 生路",
      "publisher": "鹰角网络",
      "locator": "BP-ST-1 浪潮守望者；对照脚本第348–355行",
      "scope": "弥利亚留姆是受邀一行的目的地",
      "status": "original_located",
      "officialRole": "发行公告",
      "officialUrl": "https://ak.hypergryph.com/news/1525.html",
      "artifactUrl": "https://github.com/Kengxxiao/ArknightsGameData/blob/7e560050b03c34661db1d322d008733072352b2a/zh_CN/gamedata/story/activities/act34side/level_act34side_st01.txt#L348-L355",
      "mirrorUrl": "https://prts.wiki/w/BP-ST-1_浪潮守望者/NBT"
    },
    "map-story-8beb84ffb799": {
      "id": "map-story-8beb84ffb799",
      "region": "阿戈尔",
      "place": "阿戈尔城市（片中未指定为弥利亚留姆）",
      "work": "阿戈尔：导览",
      "title": "《明日方舟》特别映像 · 阿戈尔：导览",
      "publisher": "鹰角网络",
      "locator": "港口导入与城市交通；原片 00:00–01:39",
      "scope": "接待来客的阿戈尔城市、港口重力场和通行设施",
      "status": "original_located",
      "officialRole": "原作",
      "officialUrl": "https://www.bilibili.com/video/BV1DZ421J7Z1/",
      "artifactUrl": "https://www.bilibili.com/video/BV1DZ421J7Z1/?t=0",
      "mirrorUrl": "https://www.bilibili.com/video/BV1Ee41127kZ/?p=14&t=0"
    },
    "map-story-67e770f299e9": {
      "id": "map-story-67e770f299e9",
      "region": "伊比利亚",
      "place": "伊比利亚盐漠",
      "work": "出苍白海",
      "title": "《明日方舟》国服客户端 · 出苍白海",
      "publisher": "鹰角网络",
      "locator": "EP-ST-1《别了，盐漠》第538–544、638–649行；EP-1 行动前第42、766行、行动后第82–87、1001行",
      "scope": "棘刺寻剑术、遭捆绑，以及修复已有罗盘的要求",
      "status": "original_located",
      "officialRole": "发行公告",
      "officialUrl": "https://ak.hypergryph.com/news/7304.html",
      "artifactUrl": "https://github.com/Kengxxiao/ArknightsGameData/blob/7e560050b03c34661db1d322d008733072352b2a/zh_CN/gamedata/story/activities/act39side/level_act39side_st01.txt#L538-L544",
      "mirrorUrl": "https://prts.wiki/w/关卡一览/别传#出苍白海",
      "correctedSummary": "棘刺为寻找传说中的剑术进入伊比利亚盐漠，受困于沙盗后，胡安娜要求他修复已有的罗盘以换取自由。"
    },
    "map-story-8aeac53f0b98": {
      "id": "map-story-8aeac53f0b98",
      "region": "玻利瓦尔",
      "place": "多索雷斯",
      "work": "多索雷斯假日",
      "title": "《明日方舟》国服客户端 · 多索雷斯假日",
      "publisher": "鹰角网络",
      "locator": "DH-ST-1 不期而遇；对照脚本第143–153行",
      "scope": "林家谈话中拟访问的玻利瓦尔城市",
      "status": "original_located",
      "officialRole": "发行公告",
      "officialUrl": "https://ak.hypergryph.com/news/2021079658.html",
      "artifactUrl": "https://github.com/Kengxxiao/ArknightsGameData/blob/7e560050b03c34661db1d322d008733072352b2a/zh_CN/gamedata/story/activities/act12side/level_act12side_st01.txt#L143-L153",
      "mirrorUrl": "https://prts.wiki/w/DH-ST-1_不期而遇/NBT"
    },
    "map-story-a5333fa86d7c": {
      "id": "map-story-a5333fa86d7c",
      "region": "卡西米尔",
      "place": "大骑士领卡瓦莱利亚基",
      "work": "长夜临光",
      "title": "《明日方舟》国服客户端 · 长夜临光",
      "publisher": "鹰角网络",
      "locator": "NL-ST-1 欣欣向荣；对照脚本第72–84行",
      "scope": "马克维茨试穿定制服装的冠军墙展厅",
      "status": "original_located",
      "officialRole": "发行公告",
      "officialUrl": "https://ak.hypergryph.com/news/2021100428.html",
      "artifactUrl": "https://github.com/Kengxxiao/ArknightsGameData/blob/7e560050b03c34661db1d322d008733072352b2a/zh_CN/gamedata/story/activities/act13side/level_act13side_st01.txt#L72-L84",
      "mirrorUrl": "https://prts.wiki/w/NL-ST-1_欣欣向荣/NBT"
    },
    "map-story-6f3ee4159ea7": {
      "id": "map-story-6f3ee4159ea7",
      "region": "莱塔尼亚",
      "place": "沃伦姆德",
      "work": "沃伦姆德的薄暮",
      "title": "《明日方舟》国服客户端 · 沃伦姆德的薄暮",
      "publisher": "鹰角网络",
      "locator": "TW-ST-1 老栎树下；对照脚本第9–16行",
      "scope": "沃伦姆德城外的老栎树",
      "status": "original_located",
      "officialRole": "发行公告",
      "officialUrl": "https://ak.hypergryph.com/news/2020072123.html",
      "artifactUrl": "https://github.com/Kengxxiao/ArknightsGameData/blob/7e560050b03c34661db1d322d008733072352b2a/zh_CN/gamedata/story/activities/act11d0/level_act11d0_st01.txt#L9-L16",
      "mirrorUrl": "https://prts.wiki/w/TW-ST-1_老栎树下/NBT"
    },
    "map-story-0b5a0d9d981a": {
      "id": "map-story-0b5a0d9d981a",
      "region": "莱塔尼亚",
      "place": "维谢海姆",
      "work": "尘影余音",
      "title": "《明日方舟》国服客户端 · 尘影余音",
      "publisher": "鹰角网络",
      "locator": "LE-ST-1 华丽大圆舞曲；对照脚本第25–33行",
      "scope": "芙蓉已进入维谢海姆，正在前往办事处",
      "status": "original_located",
      "officialRole": "发行公告",
      "officialUrl": "https://ak.hypergryph.com/news/2022056789.html",
      "artifactUrl": "https://github.com/Kengxxiao/ArknightsGameData/blob/7e560050b03c34661db1d322d008733072352b2a/zh_CN/gamedata/story/activities/act18side/level_act18side_st01.txt#L25-L33",
      "mirrorUrl": "https://prts.wiki/w/LE-ST-1_华丽大圆舞曲/NBT"
    },
    "map-story-b064c0b9c74c": {
      "id": "map-story-b064c0b9c74c",
      "region": "谢拉格",
      "place": "图里卡姆",
      "work": "风雪过境",
      "title": "《明日方舟》国服客户端 · 风雪过境",
      "publisher": "鹰角网络",
      "locator": "BI-1 不欢而聚 行动前；对照脚本第275–295行",
      "scope": "极光在通讯中辨认图里卡姆的变化",
      "status": "original_located",
      "officialRole": "发行公告",
      "officialUrl": "https://ak.hypergryph.com/news/2021120792.html",
      "artifactUrl": "https://github.com/Kengxxiao/ArknightsGameData/blob/7e560050b03c34661db1d322d008733072352b2a/zh_CN/gamedata/story/activities/act14side/level_act14side_01_beg.txt#L275-L295",
      "mirrorUrl": "https://prts.wiki/w/BI-1_不欢而聚/BEG",
      "correctedSummary": "谢拉格商人向旅客推销护符。另在通讯中，极光向Sharp回忆离乡时的图里卡姆还是小镇。"
    },
    "map-story-98639e1bfe6b": {
      "id": "map-story-98639e1bfe6b",
      "region": "谢拉格",
      "place": "圣山脚下 · 佩尔罗契家族领地",
      "work": "银心湖列车",
      "title": "《明日方舟》国服客户端 · 银心湖列车",
      "publisher": "鹰角网络",
      "locator": "RS-ST-1 候车大厅；对照脚本第49–72行",
      "scope": "1100年冬佩尔罗契家族领地内的圣山脚下",
      "status": "original_located",
      "officialRole": "发行公告",
      "officialUrl": "https://ak.hypergryph.com/news/2023115129.html",
      "artifactUrl": "https://github.com/Kengxxiao/ArknightsGameData/blob/7e560050b03c34661db1d322d008733072352b2a/zh_CN/gamedata/story/activities/act30side/level_act30side_st01.txt#L49-L72",
      "mirrorUrl": "https://prts.wiki/w/RS-ST-1_候车大厅/NBT"
    },
    "map-story-73251efda12b": {
      "id": "map-story-73251efda12b",
      "region": "拉特兰",
      "place": "拉特兰城",
      "work": "吾导先路",
      "title": "《明日方舟》国服客户端 · 吾导先路",
      "publisher": "鹰角网络",
      "locator": "GA-ST-1 风云际会；对照脚本第153–165行",
      "scope": "万国信使在拉特兰城接待一名哥伦比亚富商",
      "status": "original_located",
      "officialRole": "发行公告",
      "officialUrl": "https://ak.hypergryph.com/news/2022030544.html",
      "artifactUrl": "https://github.com/Kengxxiao/ArknightsGameData/blob/7e560050b03c34661db1d322d008733072352b2a/zh_CN/gamedata/story/activities/act16side/level_act16side_st01.txt#L153-L165",
      "mirrorUrl": "https://prts.wiki/w/GA-ST-1_风云际会/NBT",
      "correctedSummary": "万国信使在拉特兰城接待一名哥伦比亚富商，告知他拜会教宗的安排。序幕另交代多国使节前来参会。"
    },
    "map-story-6dc45ad990a0": {
      "id": "map-story-6dc45ad990a0",
      "region": "叙拉古",
      "place": "沃尔西尼",
      "work": "叙拉古人",
      "title": "《明日方舟》国服客户端 · 叙拉古人",
      "publisher": "鹰角网络",
      "locator": "IS-ST-1 沉疴；对照脚本第300–317行",
      "scope": "小文员在沃尔西尼小巷再次遇上追踪者",
      "status": "original_located",
      "officialRole": "发行公告",
      "officialUrl": "https://ak.hypergryph.com/news/2022103870.html",
      "artifactUrl": "https://github.com/Kengxxiao/ArknightsGameData/blob/7e560050b03c34661db1d322d008733072352b2a/zh_CN/gamedata/story/activities/act21side/level_act21side_st01.txt#L300-L317",
      "mirrorUrl": "https://prts.wiki/w/IS-ST-1_沉疴/NBT"
    },
    "map-story-2929e0145bfa": {
      "id": "map-story-2929e0145bfa",
      "region": "东国",
      "place": "御机 · 锻冶町",
      "work": "墟",
      "title": "《明日方舟》国服客户端 · 墟",
      "publisher": "鹰角网络",
      "locator": "AT-ST-1 鬼之影；对照脚本第218–235行",
      "scope": "片中人物提到御机传说及电影取景地锻冶町",
      "status": "original_located",
      "officialRole": "发行公告",
      "officialUrl": "https://ak.hypergryph.com/news/6277.html",
      "artifactUrl": "https://github.com/Kengxxiao/ArknightsGameData/blob/7e560050b03c34661db1d322d008733072352b2a/zh_CN/gamedata/story/activities/act44side/level_act44side_st01.txt#L218-L235",
      "mirrorUrl": "https://prts.wiki/w/AT-ST-1_鬼之影/NBT"
    },
    "map-story-f0ac643d79fa": {
      "id": "map-story-f0ac643d79fa",
      "region": "雷姆必拓",
      "place": "咧嘴谷",
      "work": "去咧嘴谷",
      "title": "《明日方舟》国服客户端 · 去咧嘴谷",
      "publisher": "鹰角网络",
      "locator": "盖不住的锅盖；对照脚本第952–959行",
      "scope": "广播宣布运载车即将前往咧嘴谷",
      "status": "original_located",
      "officialRole": "发行公告",
      "officialUrl": "https://ak.hypergryph.com/news/2023121865.html",
      "artifactUrl": "https://github.com/Kengxxiao/ArknightsGameData/blob/7e560050b03c34661db1d322d008733072352b2a/zh_CN/gamedata/story/activities/act16mini/level_act16mini_st01.txt#L952-L959",
      "mirrorUrl": "https://prts.wiki/w/TG-ST1_盖不住的锅盖/NBT"
    },
    "map-story-18dd04324ac5": {
      "id": "map-story-18dd04324ac5",
      "region": "米诺斯",
      "place": "雅赛努斯",
      "work": "雅赛努斯复仇记",
      "title": "《明日方舟》国服客户端 · 雅赛努斯复仇记",
      "publisher": "鹰角网络",
      "locator": "ME-ST-1 涉过流淌的河；对照脚本第44–48行",
      "scope": "角色朗读书中关于雅赛努斯迁移及建城史的观点",
      "status": "original_located",
      "officialRole": "发行公告",
      "officialUrl": "https://ak.hypergryph.com/news/9603.html",
      "artifactUrl": "https://github.com/Kengxxiao/ArknightsGameData/blob/7e560050b03c34661db1d322d008733072352b2a/zh_CN/gamedata/story/activities/act48side/level_act48side_st01.txt#L44-L48",
      "mirrorUrl": "https://prts.wiki/w/ME-ST-1_涉过流淌的河/NBT",
      "correctedSummary": "旅客朗读旅行书中的记载。书里说雅赛努斯整体迁上移动平台时保留了四面环山的地形，也交代了萨尔贡与米诺斯技术人员的参与。"
    },
    "map-story-fcffe0b89f1f": {
      "id": "map-story-fcffe0b89f1f",
      "region": "汐斯塔",
      "place": "新汐斯塔",
      "work": "火山旅梦",
      "title": "《明日方舟》国服客户端 · 火山旅梦",
      "publisher": "鹰角网络",
      "locator": "SL-ST-1 到站旁；对照脚本第338–341行",
      "scope": "新汐斯塔用建筑群纪念过去的火山",
      "status": "original_located",
      "officialRole": "发行公告",
      "officialUrl": "https://ak.hypergryph.com/news/2023075795.html",
      "artifactUrl": "https://github.com/Kengxxiao/ArknightsGameData/blob/7e560050b03c34661db1d322d008733072352b2a/zh_CN/gamedata/story/activities/act27side/level_act27side_st01.txt#L338-L341",
      "mirrorUrl": "https://prts.wiki/w/SL-ST-1_到站旁/NBT"
    },
    "map-story-5263ed0bf1f1": {
      "id": "map-story-5263ed0bf1f1",
      "region": "杜林",
      "place": "阿卡胡拉地下的杜林城市",
      "work": "理想城：长夏狂欢季",
      "title": "《明日方舟》国服客户端 · 理想城：长夏狂欢季",
      "publisher": "鹰角网络",
      "locator": "IC-1 行动前第92、114、234–258行；IC-2 行动前第363–367行",
      "scope": "阿卡胡拉地下杜林城的名称、来访者及穹顶受损",
      "status": "original_located",
      "officialRole": "发行公告",
      "officialUrl": "https://ak.hypergryph.com/news/2022086059.html",
      "artifactUrl": "https://github.com/Kengxxiao/ArknightsGameData/blob/7e560050b03c34661db1d322d008733072352b2a/zh_CN/gamedata/story/activities/act20side/level_act20side_01_beg.txt#L234-L258",
      "mirrorUrl": "https://prts.wiki/w/关卡一览/别传#理想城：长夏狂欢季"
    },
    "map-story-8cd868f54c5f": {
      "id": "map-story-8cd868f54c5f",
      "region": "高卢",
      "place": "高卢",
      "work": "雪山降临1101",
      "title": "《明日方舟》国服客户端 · 雪山降临1101",
      "publisher": "鹰角网络",
      "locator": "OS-ST-1 崩落；对照脚本第12–17行",
      "scope": "高卢遗产作为角色解释维多利亚战后繁荣的因素",
      "status": "original_located",
      "officialRole": "发行公告",
      "officialUrl": "https://ak.hypergryph.com/news/2830.html",
      "artifactUrl": "https://github.com/Kengxxiao/ArknightsGameData/blob/7e560050b03c34661db1d322d008733072352b2a/zh_CN/gamedata/story/activities/act46side/level_act46side_st01.txt#L12-L17",
      "mirrorUrl": "https://prts.wiki/w/OS-ST-1_崩落/NBT"
    },
    "map-story-98ceb49d54c4": {
      "id": "map-story-98ceb49d54c4",
      "region": "高卢",
      "place": "高卢",
      "work": "莱塔尼亚：余烬",
      "title": "《明日方舟》特别映像 · 莱塔尼亚：余烬",
      "publisher": "鹰角网络",
      "locator": "中段｜高卢进军与四皇会战；原片 01:08–02:31",
      "scope": "巫王追随者所述高卢出兵与四皇会战",
      "status": "original_located",
      "officialRole": "原作",
      "officialUrl": "https://www.bilibili.com/video/BV16u411k75m/",
      "artifactUrl": "https://www.bilibili.com/video/BV16u411k75m/?t=68",
      "mirrorUrl": "https://www.bilibili.com/video/BV1Ee41127kZ/?p=5&t=68"
    }
  };

  const films = [
    {
      "part": 1,
      "title": "初探泰拉 TERRA EXPLORATION",
      "url": "https://www.bilibili.com/video/BV1Ee41127kZ/?p=1",
      "officialUrl": "https://www.bilibili.com/video/BV1Hy4y1r7k7/?p=1",
      "officialCid": 249617495,
      "matchedSeconds": [2, 32, 37, 44, 61, 80, 84, 93, 99, 112, 122, 140, 151, 197, 211]
    },
    {
      "part": 2,
      "title": "再探泰拉  DISCOVERED TERRA 2.0【日】",
      "url": "https://www.bilibili.com/video/BV1Ee41127kZ/?p=2",
      "officialUrl": "https://www.bilibili.com/video/BV1wq4y1R7Kt/?p=2",
      "officialCid": 429898972,
      "matchedSeconds": [2, 7, 36, 53, 65, 88, 96, 110, 115, 130, 152, 160, 173, 209, 215]
    },
    {
      "part": 3,
      "title": "三探泰拉  DISCOVERED TERRA 3.0【日】",
      "url": "https://www.bilibili.com/video/BV1Ee41127kZ/?p=3",
      "officialUrl": "https://www.bilibili.com/video/BV17W4y1E7hK/?p=2",
      "officialCid": 869770871,
      "matchedSeconds": [2, 7, 43, 77, 89, 126, 137, 142, 192, 256]
    },
    {
      "part": 4,
      "title": "追溯泰拉 RETRACED TERRA【日】",
      "url": "https://www.bilibili.com/video/BV1Ee41127kZ/?p=4",
      "officialUrl": "https://www.bilibili.com/video/BV1rG411y7W3/?p=2",
      "officialCid": 1307652849,
      "matchedSeconds": [2, 7, 38, 69, 83, 128, 159, 172, 191, 219, 247, 268, 298]
    },
    {
      "part": 5,
      "title": "莱塔尼亚：余烬",
      "url": "https://www.bilibili.com/video/BV1Ee41127kZ/?p=5",
      "officialUrl": "https://www.bilibili.com/video/BV16u411k75m/?p=1",
      "officialCid": 584294157,
      "matchedSeconds": [2, 68, 112, 138, 151, 201]
    },
    {
      "part": 6,
      "title": "莱茵生命：访问",
      "url": "https://www.bilibili.com/video/BV1Ee41127kZ/?p=6",
      "officialUrl": "https://www.bilibili.com/video/BV1rr4y1b7sz/?p=1",
      "officialCid": 768017020,
      "matchedSeconds": [2, 7, 44, 74, 121, 159, 169, 208, 246, 295, 313]
    },
    {
      "part": 7,
      "title": "维多利亚：红龙的誓言",
      "url": "https://www.bilibili.com/video/BV1Ee41127kZ/?p=7",
      "officialUrl": "https://www.bilibili.com/video/BV1Hm4y1F7oo/?p=1",
      "officialCid": 870277763,
      "matchedSeconds": [2, 7, 93, 157, 163, 223, 266]
    },
    {
      "part": 8,
      "title": "炎：劫争",
      "url": "https://www.bilibili.com/video/BV1Ee41127kZ/?p=8",
      "officialUrl": "https://www.bilibili.com/video/BV15G4y1w7KE/?p=1",
      "officialCid": 969253878,
      "matchedSeconds": [2, 7, 56, 93, 142, 148, 201, 247, 279]
    },
    {
      "part": 9,
      "title": "萨米：接触",
      "url": "https://www.bilibili.com/video/BV1Ee41127kZ/?p=9",
      "officialUrl": "https://www.bilibili.com/video/BV13k4y1J7Lo/?p=1",
      "officialCid": 1105931501,
      "matchedSeconds": [2, 7, 63, 98, 109, 135, 158, 213]
    },
    {
      "part": 10,
      "title": "拉特兰：圣灵",
      "url": "https://www.bilibili.com/video/BV1Ee41127kZ/?p=10",
      "officialUrl": "https://www.bilibili.com/video/BV1Ac411J7Ki/?p=1",
      "officialCid": 1106941177,
      "matchedSeconds": [2, 7, 31, 55, 61, 80, 105]
    },
    {
      "part": 11,
      "title": "莱塔尼亚：源石技艺A1.1",
      "url": "https://www.bilibili.com/video/BV1Ee41127kZ/?p=11",
      "officialUrl": "https://www.bilibili.com/video/BV1tw411z7GA/?p=1",
      "officialCid": 1308261612,
      "matchedSeconds": [2, 7, 25, 44, 69, 70, 71, 72, 82, 93, 125, 158]
    },
    {
      "part": 12,
      "title": "谢拉格：驶向未来",
      "url": "https://www.bilibili.com/video/BV1Ee41127kZ/?p=12",
      "officialUrl": "https://www.bilibili.com/video/BV1oQ4y1p7oi/?p=1",
      "officialCid": 1309350502,
      "matchedSeconds": [2, 7, 64, 100, 120, 149, 191]
    },
    {
      "part": 13,
      "title": "萨尔贡：万王之王",
      "url": "https://www.bilibili.com/video/BV1Ee41127kZ/?p=13",
      "officialUrl": "https://www.bilibili.com/video/BV1Zw411B7K2/?p=1",
      "officialCid": 1309369378,
      "matchedSeconds": [2, 7, 52, 80, 85, 125]
    },
    {
      "part": 14,
      "title": "阿戈尔：导览",
      "url": "https://www.bilibili.com/video/BV1Ee41127kZ/?p=14",
      "officialUrl": "https://www.bilibili.com/video/BV1DZ421J7Z1/?p=1",
      "officialCid": 1522506500,
      "matchedSeconds": [2, 7, 32, 56, 84, 99, 152, 163]
    },
    {
      "part": 15,
      "title": "2022「音律联觉-灯下定影」尤里卡的电影测评时间",
      "url": "https://www.bilibili.com/video/BV1Ee41127kZ/?p=15",
      "officialUrl": "https://www.bilibili.com/video/BV1oe4y147aZ/?p=1",
      "officialCid": 873980197,
      "matchedSeconds": [2, 7, 36, 51, 68, 79, 114, 131]
    },
    {
      "part": 16,
      "title": "再探泰拉  DISCOVERED TERRA 2.0【中】",
      "url": "https://www.bilibili.com/video/BV1Ee41127kZ/?p=16",
      "officialUrl": "https://www.bilibili.com/video/BV1wq4y1R7Kt/?p=1",
      "officialCid": 429898852,
      "matchedSeconds": [2, 7, 34, 59, 65, 81, 92, 107, 109, 132, 179]
    },
    {
      "part": 17,
      "title": "三探泰拉  DISCOVERED TERRA 3.0【中】",
      "url": "https://www.bilibili.com/video/BV1Ee41127kZ/?p=17",
      "officialUrl": "https://www.bilibili.com/video/BV17W4y1E7hK/?p=1",
      "officialCid": 869770767,
      "matchedSeconds": [2, 7, 42, 87, 128, 138, 187]
    },
    {
      "part": 18,
      "title": "追溯泰拉 RETRACED TERRA【中】",
      "url": "https://www.bilibili.com/video/BV1Ee41127kZ/?p=18",
      "officialUrl": "https://www.bilibili.com/video/BV1rG411y7W3/?p=1",
      "officialCid": 1307652673,
      "matchedSeconds": [2, 7, 28, 33, 49, 54, 57, 65, 69, 98, 104, 117, 123, 129, 131, 139, 143, 145, 148, 162, 167, 169, 172, 177, 185, 189, 197, 204, 224, 226, 234, 244, 248]
    }
  ];

  function byId(id) {
    return Object.hasOwn(records, String(id).replace(/^clm:/, ""))
      ? records[String(id).replace(/^clm:/, "")]
      : undefined;
  }

  function referenceLink(item) {
    return referencePage + "#ref-clm-" + item.id;
  }

  function renderLinks(item) {
    const isFilm = item.officialRole === "原作";
    return [
      link(item.artifactUrl, isFilm ? "官方原片 · 跳至片段" : "原文定位副本"),
      !isFilm && link(item.officialUrl, "官方发行公告"),
      link(item.mirrorUrl, isFilm ? "合集对应片段" : "社区对读"),
      link(referenceLink(item), "末辑出处卡", false)
    ].filter(Boolean).join(" · ");
  }

  function renderStory(id) {
    const item = byId(id);
    if (!item) return "";
    const extra = (item.additionalMaterials || []).map((material) =>
      '<p><strong>' + escape(material.title) + '</strong><br>' + escape(material.locator) +
      '<br>' + escape(material.note) + '<br>' + link(material.artifactUrl, "原文定位副本") + '</p>'
    ).join("");
    const crossReference = item.supportedRelation
      ? '<p>' + link(referencePage + "#" + item.supportedRelation.anchor, item.supportedRelation.scope + " · 跨作品出处卡", false) + '</p>'
      : "";
    const summary = item.status === "lead_only" ? "查阅出处 · 目的地待考" : "查阅原作出处";
    return '<details class="story-citation"><summary>' + summary + '</summary><p><strong>' +
      escape(item.title) + '</strong><br>' + escape(item.publisher) + ' · ' + escape(item.locator) + '</p><p>' +
      escape(item.scope) + '</p><p>' + renderLinks(item) + '</p>' + extra + crossReference + '</details>';
  }

  function byEpisode(part) {
    return films.find((film) => film.part === Number(part));
  }

  function videoUrl(part, seconds = 0) {
    const film = byEpisode(part);
    if (!film) return "";
    const official = !seconds || film.matchedSeconds.includes(seconds);
    const url = new URL(official ? film.officialUrl : film.url);
    if (seconds) url.searchParams.set("t",seconds);
    return url.href;
  }

  function renderEpisode(part) {
    const film = byEpisode(part);
    if (!film?.officialUrl) return "";
    return link(film.officialUrl, "明日方舟官号原片") + " · " + link(film.url,"仑质合集 · P" + film.part);
  }

  function renderFilmList() {
    return films.map(film => '<li id="film-'+film.part+'">' +
      link(film.officialUrl,film.title) + " · " + link(film.url,"合集 P"+film.part) + '</li>').join("");
  }

  function renderIndex() {
    const byRegion = new Map();
    for (const item of Object.values(records)) {
      if (!byRegion.has(item.region)) byRegion.set(item.region, []);
      byRegion.get(item.region).push(item);
    }
    const regions = [...byRegion].map(([region, items]) => {
      const list = items.map((item) => {
        const status = item.status === "lead_only" ? " · 目的地待考" : "";
        return '<li>' + link(referenceLink(item), item.work + ' · ' + item.place + status, false) + '</li>';
      }).join("");
      return '<details><summary>' + escape(region) + ' · ' + items.length +
        ' 条</summary><ul>' + list + '</ul></details>';
    }).join("");
    return '<section class="panel-section"><h3>末辑 · 官方资料出处</h3><p>' +
      link(referencePage, '阅读完整末辑 · 105 张出处卡', false) +
      ' · <a class="source" href="references/originals.md" download="99_末辑_官方资料出处.md">下载原稿 Markdown</a></p>' +
      '<details><summary>按地区查阅 · 46 条地图记录</summary>' + regions + '</details>' +
      '<details><summary>合集分 P 与官方原片</summary><ol>' + renderFilmList() + '</ol></details>' +
      '<details><summary>地图叙事新增出处</summary><ul>' +
      window.TERRA_KNOWLEDGE.records.filter(r=>r.id.startsWith("note:")).map(r=>
        '<li>'+escape(r.title)+' · '+r.refs.map(id=>{
          const source=window.TERRA_KNOWLEDGE.sources[id];
          return link(source.url,source.title+' · '+source.locator);
        }).join(' · ')+'</li>').join('')+'</ul></details></section>';
  }

  window.ATLAS_ORIGINAL_SOURCES = { byId, byEpisode, videoUrl, renderFilmList, renderStory, renderEpisode, renderIndex };
})();
