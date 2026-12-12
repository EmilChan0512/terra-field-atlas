"use strict";

(() => {
  const { records, sources } = window.TERRA_KNOWLEDGE;
  const base = "https://github.com/Kengxxiao/ArknightsGameData/blob/7e560050b03c34661db1d322d008733072352b2a/zh_CN/gamedata/story/activities/";
  const coast = "src:iberian-lighthouses";
  const year = "src:great-silence-year";
  sources[coast] = {
    title: "《愚人号》· SN-ST-3 空旷的大街",
    locator: "国服剧情脚本第328–341行",
    scope: "卡门回顾伊比利亚沿岸灯塔在大静谧中受到的破坏，并说明格兰法洛所保护的灯塔。",
    publisher: "鹰角网络",
    url: base + "act17side/level_act17side_st03.txt#L328-L341"
  };
  sources[year] = {
    title: "《愚人号》· SN-ST-1 古井",
    locator: "国服剧情脚本第280–285行",
    scope: "阿玛雅与蒂亚戈谈起出海禁令时，将大静谧明确记为1038年。",
    publisher: "鹰角网络",
    url: base + "act17side/level_act17side_st01.txt#L280-L285"
  };
  records.push({
    id: "evt:iberian-lighthouses-great-silence",
    title: "大静谧摧毁伊比利亚多数沿岸灯塔",
    places: [{ region: "iberia", name: "伊比利亚海岸", role: "受灾海岸" }],
    times: [{ raw: "1038年", year: 1038, precision: "year", refs: [year] }],
    refs: [coast, year],
    entities: ["work:act17side"],
    text: "伊比利亚曾沿海岸建起数十座灯塔，贵族称它们为“伊比利亚之眼”。1038年，大静谧摧毁了其中大半。那些仍立在岸边的塔，也几乎无法再用来守望海洋。"
  });

  const camp = "src:bolivarian-evacuation-camp";
  const march = "src:bolivarian-march-origin";
  const chapter = base + "act21mini/level_act21mini_st06.txt";
  sources[camp] = {
    title: "《丛林症结》· 大流行",
    locator: "第三营地场记与通讯，国服剧情脚本第129–149行",
    scope: "场记标明1101年5月和撤离行动第三营地。克洛丝、米格鲁随后交换队伍近况。",
    publisher: "鹰角网络",
    url: chapter + "#L129-L149"
  };
  sources[march] = {
    title: "《丛林症结》· 大流行",
    locator: "玻利瓦尔大行军的起因，国服剧情脚本第104–114行",
    scope: "三座移动城市的物资供应被切断，生活在玻利瓦尔北方的居民为寻求生路迁徙。",
    publisher: "鹰角网络",
    url: chapter + "#L104-L114"
  };
  records.push({
    id: "evt:bolivarian-evacuation-camp-report",
    title: "撤离行动第三营地的通讯",
    places: [{ region: "bolivar", name: "玻利瓦尔", role: "撤离居民来源地" }],
    times: [{ raw: "1101年5月", year: 1101, month: 5, precision: "month", refs: [camp] }],
    refs: [camp, march],
    entities: ["work:act21mini"],
    text: "玻利瓦尔北方居民迁徙途中，克洛丝向米格鲁报告，先头部队已经撤出黑流树海的影响范围。米格鲁检查过水源。她更担心队伍里不断有人患上热射病，手头的药物可能撑不到下一个城镇。"
  });
})();
