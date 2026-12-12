"use strict";

(() => {
  const kb = window.TERRA_KNOWLEDGE;
  const main = "https://github.com/Kengxxiao/ArknightsGameData/blob/" +
    "7e560050b03c34661db1d322d008733072352b2a/zh_CN/gamedata/story/obt/main/";
  const housingScript = main + "level_main_17-15_beg.txt";
  const title = "《明日方舟》国服客户端 · 相变临界";
  const id = "note:zelger-residents-hear-tanya";
  const slate = "caption:zelger-housing-1232";
  const gateDialogue = "scene:zelger-gate-evacuation";
  const tanya = "op:char_4225_tanya";

  kb.sources[slate] = {
    title, publisher: "鹰角网络", locator: "17-16《唯有向前》行动前，第280行",
    scope: "集体住宅第一区的地点与年月日、时分字幕。", url: housingScript + "#L280"
  };
  kb.sources[id] = {
    title, publisher: "鹰角网络", locator: "17-16《唯有向前》行动前，第363–380行",
    scope: "瑭雅回应居民，讲述妹妹的遭遇并举起襁褓。", url: housingScript + "#L363-L380"
  };
  kb.records.push({
    id, title: "瑭雅向集体住宅的居民举起妹妹的襁褓",
    places: [{ region: "ursus", name: "泽尔格勒，集体住宅第一区", role: "发生于" }],
    times: [{ raw: "1102年1月22日 12:32", year: 1102, month: 1, day: 22, hour: 12, minute: 32,
      basis: "caption", precision: "minute", refs: [slate] }],
    text: "居民问起城里的怪病。瑭雅说，妹妹妮娜患病后由纳杰日达医生收治，后来被穿军服的人带走，已经去世。她把襁褓举过头顶，人群静了下来。许多邻居认得那块布，也记得她抱着妹妹穿过街道的样子。",
    refs: [id, slate], entities: [tanya, "work:main_17"]
  });

  const gate = kb.records.find(record => record.id === "evt:zelger-gate-evacuation");
  kb.sources[gateDialogue] = {
    title, publisher: "鹰角网络", locator: "17-18《灵魂悄然》行动后，第578–603行",
    scope: "出入口时地字幕、疏散人群的对白和手推车交接。", url: main + "level_main_17-17_end.txt#L578-L603"
  };
  gate.text = "远处响着断续的爆炸声。瑭雅在泽尔格勒出入口请老人和孩子先走，又提醒逆着人流的人注意安全。柳德米拉背来一位晕倒的女士，瑭雅让她试着把人安置在手推车上。";
  gate.entities.push(tanya);
  gate.refs.push(gateDialogue);
})();
