(() => {
  "use strict";
  const kb = window.TERRA_KNOWLEDGE;
  const id = "note:londinium-council-files";
  const artRef = "art:londinium-council-files";
  const siteId = "londinium-council-chamber";
  const script = "https://github.com/Kengxxiao/ArknightsGameData/blob/7e560050b03c34661db1d322d008733072352b2a/zh_CN/gamedata/story/activities/act37side/level_act37side_03_end.txt";

  // GO-3 line 13 and GO-9 line 330 both explicitly name this chamber.
  const laterMeeting = kb.records.find(record => record.id === "note:londinium-council-execution");
  if (laterMeeting) laterMeeting.siteId = siteId;
  if (kb.records.some(record => record.id === id)) return;

  kb.sources[id] = {
    title: "《追迹日落以西》", publisher: "鹰角网络",
    locator: "GO-3《议会公决》行动后，第13行时地字幕，第20–21、41、57行对白",
    url: script + "#L13-L57", officialUrl: "https://ak.hypergryph.com/news/0731.html", officialRole: "发行公告"
  };
  kb.sources[artRef] = {
    title: "《追迹日落以西》", publisher: "鹰角网络",
    locator: "GO-3《议会公决》行动后，第5行背景指令",
    scope: "议会厅场景调用背景 55_g4_victoriaconferencehall。", url: script + "#L5",
    assetUrl: "https://github.com/ArknightsAssets/ArknightsAssets2/blob/921d292cc6f9d9c202e0d54198baf09e498a0960/assets/dyn/avg/backgrounds/55_g4_victoriaconferencehall.png"
  };
  kb.records.push({
    id, siteId, title: "维娜宣布组成特别临时法庭",
    places: [{ region: "victoria", name: "西涅塞德大堂议会厅", role: "发生于" }],
    times: [{
      raw: "1098年12月15日 16:02", year: 1098, month: 12, day: 15, hour: 16, minute: 2,
      basis: "caption", precision: "minute", refs: [id]
    }],
    text: "号角把城防军的卷宗带进议会厅。巡逻队收到不下两百起牵涉「铣痕」及其手下的求助，号角报告他们借战时留下的地下工事躲避搜捕。维娜宣布从议员中选人组成特别临时法庭，并承认「铣痕」为自己辩护的权利。",
    refs: [id, artRef], entities: ["work:act37side"],
    sceneArt: { image: "history/scenes/55_g4_victoriaconferencehall.webp", alt: "西涅塞德大堂议会厅 · GO-3 场景背景", grayscale: false }
  });
})();
