"use strict";

(() => {
  const kb = window.TERRA_KNOWLEDGE;
  const scriptURL = "https://github.com/Kengxxiao/ArknightsGameData/blob/7e560050b03c34661db1d322d008733072352b2a/zh_CN/gamedata/story/activities/act48side/level_act48side_";
  const artURL = "https://github.com/ArknightsAssets/ArknightsAssets2/blob/921d292cc6f9d9c202e0d54198baf09e498a0960/assets/dyn/avg/backgrounds/";
  const stages = {
    "01_beg":"ME-1《工作与时日》行动前", "03_end":"ME-3《无解的谜题》行动后",
    "04_end":"ME-4《失手》行动后", st02:"ME-ST-2《一个无声的夜晚》幕间",
    "07_end":"ME-7《奔袭》行动后", "08_beg":"ME-8《神谕示显》行动前"
  };
  const scenes = [
    {
      key:"temple-worksite",
      title:"神殿工匠请两位辩手解围",
      text:"移动城市开往日照区的时间耽搁了。果农跑到神殿里，指责工人拖延采石，害他们的苹果晒不到太阳。工匠找来吕刻伊昂和赫卡德墨，希望两人各替一方说话。缇缇恰在这时进来，起初还以为眼前的热闹是大家忙着重建。",
      place:"雅赛努斯 · 克瑞斯拉第一神殿重建现场",
      date:"首访重建现场时",
      file:"01_beg",
      passages:[
        [263,277,"工匠转述果农的指责，说明重建延误了城市前往日照区的时间，并向两名辩手求助。"],
        [319,330,"工匠急于寻找调解者，缇缇亲自到场，向他询问是否需要帮忙。"]
      ],
      art:[237,"69_g11_firsttemple_indoor","缇缇抵达、工匠正与辩手交谈的第一神殿内部"]
    },
    {
      key:"square-ballot",
      title:"广场上的陶片要刻字朝下",
      text:"帕拉斯请雅赛努斯市民在陶片背面刻上同意或反对，字面朝下投入箱中。若同意票过半，缇缇就负责这座神殿接下来的建设工作，直到文物交接仪式完成。她站在广场中央，看得见投票人的笑脸，却看不见他们刻的字。",
      place:"雅赛努斯 · 第一神殿广场",
      date:"为建设负责人投票的夜里",
      file:"03_end",
      passages:[
        [194,199,"帕拉斯说明陶片的投放方式、过半门槛和这项委托的期限。"],
        [210,215,"场内旁白交代投票箱与广场中央的位置，缇缇能认出投票的人却看不见票面。"],
        [228,235,"墨格斯以1100年作反问，比较当下与百年前的侵略。此处保留讲话者的修辞语境。"]
      ],
      art:[187,"69_g9_templetheater_n","帕拉斯在夜间主持陶片投票的广场"]
    },
    {
      key:"canal-quay",
      title:"缇缇在特尔斐运河的码头追上竖琴",
      text:"到了入河口，缇缇听出水声不对，察觉码头下面藏着一艘小船。赞索斯把竖琴放在船尾，缇缇借衣带跃上船。两人争夺时船身猛晃，包在琴上的防尘布被扯开，琴从两人手边滑落。",
      place:"雅赛努斯 · 特尔斐运河码头",
      date:"缇缇追赶赞索斯时",
      file:"04_end",
      passages:[
        [193,212,"缇缇点明入河口、码头和藏在下面的小船。"],
        [221,234,"船尾、上船的动作和双方争夺竖琴由旁白描写。"],
        [242,245,"防尘布滑落，琴失去支撑，即将落地。"],
        [277,279,"旁白点名两人此刻所在的特尔斐运河。"]
      ],
      art:[186,"69_g1_rivercrossing","缇缇追到入河口时的渡口"]
    },
    {
      key:"pasture-lyre",
      title:"牧场篱笆里藏着另一把竖琴",
      text:"卡珊卓拉拨开牧草，露出嵌在篱笆里的一把竖琴。缇缇看见漆面斑驳，琴上还有驮兽啃咬和磨蹄的痕迹。她认出琴身是旧雅赛努斯附近曾经生长的杉木，却对崭新的金属弦起了疑。卡珊卓拉告诉她，原先的弦早已断了，是自己近来换的。",
      place:"雅赛努斯城外 · 驮兽牧场",
      date:"缇缇夜访驮兽牧场时",
      file:"st02",
      passages:[
        [16,29,"祭司让竖琴露出来。对木料和新弦的判断来自缇缇，换弦由卡珊卓拉说明。"],
        [483,null,"梅里塔说明自己从牧场一路追进城里，区分城外牧场与城中现场。","07_end"],
        [602,605,"缇缇向帕拉斯说明从牧场醒来并跟着驮兽赶回神殿的经过。","07_end"]
      ],
      art:[5,"69_g3_pasture_n","祭司向缇缇展示竖琴时的夜间驮兽牧场"]
    },
    {
      key:"theatre-entrance",
      title:"缇缇踏上第一神殿剧场的舞台",
      text:"帕拉斯吟诵时，面前是坐着或站着的雅赛努斯公民。轮到缇缇上场，她缓步踏上舞台。观众席似乎离得很远，呼喊却听得分明。音乐声中，她望向帕拉斯手中的道具匕首，发现本应是橡胶的尖端竟反着金属的光。",
      place:"雅赛努斯 · 第一神殿剧场",
      date:"第一神殿的仪式戏剧开演时",
      file:"08_beg",
      passages:[
        [26,43,"旁白把帕拉斯想象中的旧神殿与她面前真实的雅赛努斯观众区分开，并描写缇缇上台。"],
        [86,100,"缇缇身在剧场，听着观众的声音，看到舞台道具露出金属反光。"],
        [609,621,"帕拉斯点明第一神殿的祭祀仪式，缇缇选定仪式上的演出剧目。","07_end"]
      ],
      art:[7,"69_g8_templetheater","帕拉斯与缇缇参加演出时的雅赛努斯剧场"]
    }
  ];

  function cite(key, file, first, last, scope) {
    kb.sources[key] = {
      publisher:"鹰角网络", title:"《雅赛努斯复仇记》", scope,
      locator:stages[file] + "，第" + first + (last ? "–" + last : "") + "行",
      url:scriptURL + file + ".txt#L" + first + (last ? "-L" + last : "")
    };
    return key;
  }
  for (const scene of scenes) {
    const id = "note:minos-" + scene.key;
    const refs = scene.passages.map(([first,last,scope,file = scene.file],i) =>
      cite(id + ":passage-" + (i+1), file, first, last, scope)
    );
    const [line,asset,alt] = scene.art;
    const image = cite(id + ":art",scene.file,line,null,alt + "。脚本调用背景 " + asset + "。");
    kb.sources[image].assetUrl = artURL + asset + ".png";
    kb.records.push({
      id, title:scene.title, text:scene.text, places:[{region:"minos",name:scene.place,role:"发生于"}],
      times:[{raw:scene.date,precision:"relative",refs:refs.slice()}], refs:[...refs,image],
      entities:["work:act48side"], sceneArt:{image:"history/scenes/" + asset + ".webp",alt}
    });
  }
})();
