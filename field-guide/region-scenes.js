"use strict";

(() => {
  const source = window.ATLAS_ORIGINAL_SOURCES.videoUrl;
  const scenes = {
    lungmen: {title:"龙门滨水天际线", name:"滨水天际线", film:"《初探泰拉》01:24", url:source(1,84),
      frame:"field-guide/places/lungmen/index.html?map=1",
      readings:[
        {record:"evt:lungmen-sunset-bar-card-game", region:"lungmen", title:"日落大道的一局牌",
          body:"日落大道的酒吧里，靠后门的桌子还没擦干净。卡彭亮出黑桃 J，宣布自己又赢了。甘比诺看见的却是他藏牌的手。"},
        {record:"evt:yumen-inn-docking-conversation", region:"yan", title:"玉门客栈里的龙门",
          body:"客栈在玉门。掌柜告诉老鲤，玉门与龙门对接补给时遭遇天灾，只得紧急拆分。商人和游客滞留在城里，客栈的大堂也一直坐得满满当当。"}
      ],
      layers:["01-sky","02-skyline","03-towers","04-quay","05-river","06-boats","07-railing"]},
    sargon: {title:"萨尔贡雨林瀑布", name:"雨林瀑布", film:"《初探泰拉》02:20", url:source(1,140),
      image:"images/sargon.webp", profile:"waterfall"},
    columbia: {title:"哥伦比亚街谷", name:"城市街谷", film:"《三探泰拉》01:17", url:source(3,77),
      image:"images/columbia.webp", profile:"avenue"}
  };
  // The same script entry supplies the scenery, the dated map stop and its citation.
  for (const [region, recordId, title, name, profile] of [
    ["siracusa","note:new-volsinii-courthouse-alley","新沃尔西尼法院旁的夜巷","法院旁的夜巷","alley"],
    ["yan","note:baizao-dali-court-move","炎国大理寺","大理寺","court"],
    ["siesta","note:siesta-old-site-distance","新汐斯塔 · 迁城之后","迁城之后","avenue"],
    ["kjerag","note:kjerag-platform-three","谢拉格 · 银心湖列车","银心湖列车","avenue"],
    ["minos","note:minos-temple-worksite","米诺斯 · 雅赛努斯","雅赛努斯","court"],
    ["rim-billiton","note:rim-billiton-greenmeadow-checkpoint","雷姆必拓 · 去咧嘴谷","去咧嘴谷","avenue"]
  ]) {
    const record = window.TERRA_KNOWLEDGE.records.find(entry => entry.id === recordId);
    const art = record?.refs.map(ref => window.TERRA_KNOWLEDGE.sources[ref]).find(s => s.assetUrl);
    if (!art || !record.sceneArt) continue;
    const link = new URLSearchParams({period:recordId});
    if (record.siteId) link.set("site",record.siteId);
    scenes[region] = {title, name, profile, image:record.sceneArt.image, width:896, height:504,
      url:art.url, sourceLabel:art.title+" · 原作场景"};
    const dated = record.times.find(time=>Number.isInteger(time.year));
    if (dated) Object.assign(scenes[region],{period:"#"+link, date:dated.raw});
  }
  const walks = {
    minos:[
      ["temple-worksite","第一神殿的工匠"],["square-ballot","广场上的陶片"],["canal-quay","特尔斐运河码头"],
      ["pasture-lyre","牧场篱笆里的竖琴"],["theatre-entrance","第一神殿的舞台"]
    ],
    kjerag:[
      ["platform-three","三号站台换乘"],["silverheart-express","银心湖直达车"],["silverheart-arrival","抵达银心湖"],
      ["statue-prayer","湖心岛上的祈愿"],["lakeside-fire","湖边篝火"]
    ],
    siesta:[
      ["old-site-distance","从这里望向火山"],["visitors-map","雪雉的旅游地图"],
      ["waterpark-wish","埃尼斯想建的乐园"],["robin-coffee","凯勒记得的咖啡店"],["repaired-sign","纯白火山的灯牌"]
    ],
    "rim-billiton":[
      ["greenmeadow-checkpoint","格林梅多关口"],["salvaged-platform","旧地块的新去处"],
      ["catastrophe-corridor","石棉指认的险地"],["wilderness-supper","荒野晚餐"],
      ["valley-lookout","高地折返"],["steel-carrot-reunion","钢铁萝卜城重逢"]
    ]
  };
  for (const [region,entries] of Object.entries(walks)) {
    if (!scenes[region]) continue;
    const readings = entries.map(([key,title])=>({record:"note:"+region+"-"+key,region,title}));
    Object.assign(scenes[region],{followArtwork:true,journey:["kjerag","rim-billiton"].includes(region),readings});
  }
  const depth = [.04,.15,.31,.46,.54,.73,1];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const clamp = v => Math.max(-1,Math.min(1,v));
  const svgNS = "http://www.w3.org/2000/svg";
  let sequence = 0;

  // Red stores relief; the constant green channel keeps the other axis stationary.
  // The waterfall approaches from below. The avenue recedes between the two side walls.
  function reliefMap(profile, width, height) {
    const center = profile === "court" ? "50% 56%" : profile === "alley" ? "48% 60%" : "49% 44%";
    const [cx, cy] = center.split(" ");
    const field = profile === "waterfall"
      ? '<linearGradient id="d" x2="0" y2="1" gradientUnits="objectBoundingBox"><stop offset=".16" stop-color="#808080"/><stop offset=".36" stop-color="#948080"/><stop offset=".65" stop-color="#b98080"/><stop offset="1" stop-color="#ff8080"/></linearGradient>'
      : '<radialGradient id="d" cx="'+cx+'" cy="'+cy+'" r="62%"><stop offset=".05" stop-color="#808080"/><stop offset=".34" stop-color="#938080"/><stop offset=".7" stop-color="#c58080"/><stop offset="1" stop-color="#ff8080"/></radialGradient>';
    const svg='<svg xmlns="'+svgNS+'" width="'+width+'" height="'+height+'"><defs>'+field+'</defs><rect width="100%" height="100%" fill="url(#d)"/></svg>';
    return "data:image/svg+xml,"+encodeURIComponent(svg);
  }

  class TerraScenery extends HTMLElement {
    connectedCallback() {
      const scene = scenes[this.dataset.region];
      if (!scene || this.events) return;
      this.events = new AbortController();
      const listen = (name,fn) => this.addEventListener(name,fn,{signal:this.events.signal});
      this.x = this.y = this.tx = this.ty = 0;
      this.panes = [];
      if (scene.layers) {
        this.replaceChildren(...scene.layers.map(file => {
          const img = document.createElement("img");
          img.alt = ""; img.draggable = false;
          img.src = "field-guide/places/lungmen/"+file+".webp";
          this.panes.push(img);
          return img;
        }));
      } else {
        const filter = "scene-relief-"+(++sequence);
        const width = scene.width || 852, height = scene.height || 360;
        this.style.setProperty("--scene-aspect",width+"/"+height);
        const size = 'width="'+width+'" height="'+height+'"';
        const fit = this.hasAttribute("tabindex") ? "meet" : "slice";
        this.innerHTML = '<svg aria-hidden="true" viewBox="0 0 '+width+' '+height+'" preserveAspectRatio="xMidYMid '+fit+'"><defs><filter id="'+filter+'" x="-5%" y="-5%" width="110%" height="110%" color-interpolation-filters="sRGB">'+
          '<feImage x="0" y="0" '+size+' result="depth"/><feDisplacementMap in="SourceGraphic" in2="depth" xChannelSelector="R" yChannelSelector="G" scale="0" result="horizontal"/>'+
          '<feDisplacementMap in="horizontal" in2="depth" xChannelSelector="G" yChannelSelector="R" scale="0"/></filter></defs><image '+size+' filter="url(#'+filter+')"/></svg>';
        this.querySelector("feImage").setAttribute("href",reliefMap(scene.profile,width,height));
        this.querySelector("image").setAttribute("href",scene.image);
        this.offsets = this.querySelectorAll("feDisplacementMap");
      }
      const aim = event => {
        if (event.pointerType !== "mouse" && !event.buttons) return;
        const rect = this.getBoundingClientRect();
        this.move(clamp((event.clientX-rect.left)/rect.width*2-1),clamp((event.clientY-rect.top)/rect.height*2-1));
      };
      listen("pointermove",aim);
      listen("pointerdown",aim);
      listen("pointerleave",()=>this.move(0,0));
      listen("pointercancel",()=>this.move(0,0));
      if (this.hasAttribute("tabindex")) {
        listen("keydown",e=>{
          if (!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home"].includes(e.key)) return;
          e.preventDefault(); e.stopPropagation();
          if (e.key==="Home") this.move(0,0);
          else this.move(clamp(this.tx+({ArrowLeft:-.3,ArrowRight:.3}[e.key] || 0)),clamp(this.ty+({ArrowUp:-.3,ArrowDown:.3}[e.key] || 0)));
        });
      }
      if (!reduced.matches) { this.x = -.55; this.y = .18; this.move(0,0); }
    }
    move(x,y) {
      if (reduced.matches) return;
      this.tx=x; this.ty=y;
      if (!this.raf) this.raf=requestAnimationFrame(()=>this.paint());
    }
    paint() {
      this.raf=0;
      const moving = !reduced.matches && (Math.abs(this.tx-this.x)+Math.abs(this.ty-this.y)>.006);
      this.x=moving ? this.x+(this.tx-this.x)*.22 : (reduced.matches ? 0 : this.tx);
      this.y=moving ? this.y+(this.ty-this.y)*.22 : (reduced.matches ? 0 : this.ty);
      for (const [i,pane] of this.panes.entries()) {
        pane.style.transform="translate3d("+(this.x*2.65*depth[i])+"%,"+(this.y*1.8*depth[i])+"%,0)";
      }
      if (this.offsets) {
        this.offsets[0].setAttribute("scale",(-this.x*38).toFixed(2));
        this.offsets[1].setAttribute("scale",(-this.y*15).toFixed(2));
      }
      if (moving) this.raf=requestAnimationFrame(()=>this.paint());
    }
    disconnectedCallback() {
      this.events?.abort(); this.events=null;
      cancelAnimationFrame(this.raf); this.raf=0; this.offsets=null;
    }
  }
  customElements.define("terra-scenery",TerraScenery);
  window.atlasScenery = {
    get:region=>Object.hasOwn(scenes,region) ? scenes[region] : null,
    view(region, expanded=false) {
      const node=document.createElement("terra-scenery");
      node.dataset.region=region;
      if (expanded) {
        node.tabIndex=0; node.setAttribute("role","img"); node.setAttribute("aria-label",scenes[region].title);
      } else node.setAttribute("aria-hidden","true");
      return node;
    }
  };
})();
