"use strict";

(() => {
  // Coordinates lay out a schematic. Only the railway runs between two stops.
  const railNodes = [
    {key:"platform-three", label:"三号站台", x:42, y:82, kind:"stop"},
    {key:"silverheart-express", label:"直达列车", x:125, y:58, kind:"train", above:true},
    {key:"silverheart-arrival", label:"银心湖站", x:208, y:82, kind:"stop"},
    {key:"statue-prayer", label:"湖心岛塑像", x:302, y:63, kind:"island", above:true},
    {key:"lakeside-fire", label:"湖畔晚会", x:302, y:108, kind:"shore"}
  ].map(node=>({...node,id:"note:kjerag-"+node.key}));
  const railPath = "M42 82H77L101 58H151L175 82H208";
  const railArtwork =
    '<svg class="journey-chart" viewBox="0 0 360 142" preserveAspectRatio="none" aria-hidden="true" focusable="false">' +
    '<g class="journey-mountain"><path d="m5 68 24-25 9 8 15-20 24 26m-48-14 3 10 6-2m15-20 2 12 4-3"/>' +
    '<path d="m13 69 12-8m37-16 9-7 17 16"/></g>' +
    '<path class="journey-water" d="M265 46Q285 35 307 40T350 60Q352 78 337 97T300 110Q283 104 267 109T248 96Q239 80 250 64T265 46Z"/>' +
    '<g class="journey-ripples"><path d="M269 52q14-8 28-7m26 2q11 2 17 11m-83 22q-6 12 3 20m59-6 11-6M267 77h10m40-10h9m-32 19h9"/></g>' +
    '<path class="journey-islet" d="M294 61q7-6 14-2l4 7q-7 3-17 0Z"/>' +
    '<path class="journey-rail" data-from="note:kjerag-platform-three" data-to="note:kjerag-silverheart-arrival" d="'+railPath+'"/>' +
    '<path class="journey-sleepers" d="'+railPath+'"/>' +
    '<path class="journey-direction" d="m162 65 5 8-8-3"/>' +
    '<text x="14" y="22" class="journey-landmark">圣山脚下</text><text x="332" y="22" text-anchor="end" class="journey-landmark">银心湖</text></svg>';

  // The highland sight line is the only link between named places.
  // The hatching is an area recalled by a messenger. Its edges are deliberately open.
  const valleyNodes = [
    {key:"greenmeadow-checkpoint", label:"格林梅多关口", relation:"运载车经停", x:61, y:32, kind:"halt"},
    {key:"salvaged-platform", label:"旧地块平台", relation:"暴行带路寻访", x:172, y:32, kind:"platform"},
    {key:"wilderness-supper", label:"荒野营地", relation:"车旁露营", x:52, y:108, kind:"camp", passage:3},
    {key:"valley-lookout", label:"高地折返", relation:"远望后掉头", x:157, y:108, kind:"lookout", passage:2},
    {key:"catastrophe-corridor", label:"天灾频发带", relation:"信使经验判断", x:300, y:108, kind:"hazard", passage:3},
    {key:"steel-carrot-reunion", label:"钢铁萝卜城", relation:"运载车抵达", x:300, y:32, kind:"halt"}
  ].map(node=>({...node,id:"note:rim-billiton-"+node.key}));
  const valleyArtwork = `<svg class="journey-chart" viewBox="0 0 360 146" preserveAspectRatio="none" aria-hidden="true" focusable="false">
    <g class="outback-contours"><path d="m1 86 21-12 11 2 9-8 27-8m-60 30 18-9 10 2 10-9 18-5m32 45 17-14 7-16 23-17 21-5m-57 55 16-14 6-15 18-12 15-7m-44 51 15-11 7-15 18-12"/>
      <path d="m196 18 14 6 17-1 17 8 20-1m-64-8 14 6 15-1 13 6 16 1m-38 25 18 4 10 6 17 1"/></g>
    <g class="outback-landmarks"><path d="M37 34h14m-10-3h9m-7-8v9m1-8h11m14 9h15m-7-8v7m-8-8h9"/>
      <path d="M146 35h16m23 0h17m-49-1v-9h5v8m26-2v-11h4v9l7-3v7"/>
      <path d="M275 35h13m21 0h18m-13-3v-8h4v-5h4v12"/>
      <path d="m30 109 8-9 7 9m-15 0h13m19-2h12m-9-3h6"/></g>
    <g class="outback-turn"><path d="M132 114h10q9 0 9-7t-9-7h-9m5-3-5 3 5 3"/></g>
    <g class="outback-reported" data-relation="reported-area"><path class="outback-band" d="M235 105q29 4 60-9t48-7"/>
      <path class="outback-hatch" d="m238 112 5-12m4 14 7-16m2 17 8-19m2 18 8-20m2 17 8-19m2 17 8-20m2 16 8-19m2 15 8-18m2 14 7-16m3 12 6-13m3 12 4-10"/></g>
    <path class="outback-gaze" data-from="note:rim-billiton-valley-lookout" data-to="咧嘴谷" data-relation="sight" d="m165 108 68-6"/>
    <path class="outback-gaze-tip" d="m227 99 7 3-6 4"/>
    <text x="235" y="92" text-anchor="middle" class="outback-text">咧嘴谷</text>
    <text x="334" y="78" text-anchor="middle" class="outback-text">大风滩</text>
    </svg>`;

  const diagrams = [
    {key:"kjerag", title:"银心湖列车", subtitle:"线路示意", height:142, nodes:railNodes, artwork:railArtwork},
    {key:"rim-billiton", title:"去咧嘴谷", subtitle:"地点示意", height:146, nodes:valleyNodes, artwork:valleyArtwork}
  ];
  const railSource = {
    title:"《银心湖列车》", locator:"RS-2《同车异图》行动前，第83至86行",
    url:"https://github.com/Kengxxiao/ArknightsGameData/blob/7e560050b03c34661db1d322d008733072352b2a/zh_CN/gamedata/story/activities/act30side/level_act30side_02_beg.txt#L83-L86"
  };

  function neighbor(nodes,node,dx,dy) {
    let target = null, distance = Infinity;
    for (const other of nodes) {
      const x = other.x-node.x, y = other.y-node.y;
      const forward = x*dx + y*dy;
      if (forward <= 0) continue;
      const score = forward + Math.abs(x*dy-y*dx)*2;
      if (score < distance) { target = other; distance = score; }
    }
    return target;
  }

  window.createJourneyMap = function createJourneyMap(records,onSelect,currentRecordId) {
    const rows = records instanceof Map ? records : new Map(records.map(row=>[row.id,row]));
    const diagram = diagrams.find(entry=>entry.nodes.some(node=>node.id===currentRecordId));
    if (!diagram || !diagram.nodes.every(node=>rows.has(node.id))) return null;
    const {nodes,height,artwork} = diagram;
    const element = document.createElement("section");
    element.className = "journey-map";
    element.dataset.journey = diagram.key;
    element.setAttribute("role","group");
    element.setAttribute("aria-label",diagram.title+diagram.subtitle);
    element.innerHTML = '<div class="journey-caption"><strong>'+diagram.title+'</strong><span>'+diagram.subtitle+'</span>' +
      '<a target="_blank" rel="noopener"></a></div>' +
      '<div class="journey-field">'+artwork+'</div>';
    const field = element.querySelector(".journey-field");
    const link = element.querySelector(".journey-caption a");
    const subtitle = element.querySelector(".journey-caption span");
    const controls = new Map();
    let selected;

    function select(id) {
      if (!controls.has(id) || selected === id) return;
      selected = id;
      for (const [key,button] of controls) {
        button.setAttribute("aria-pressed",String(key===id));
        button.tabIndex = key===id ? 0 : -1;
      }
      element.dataset.subject = controls.get(id).dataset.kind;
      const node = nodes.find(item=>item.id===id);
      if (node.relation) subtitle.textContent = node.relation+" · 示意";
      const source = diagram.key==="kjerag" ? railSource
        : window.TERRA_KNOWLEDGE?.sources[rows.get(id).refs[(node.passage || 1)-1]];
      link.hidden = !source;
      if (source) {
        link.href = source.url;
        link.title = [source.publisher,source.title,source.locator].filter(Boolean).join(" · ");
        link.setAttribute("aria-label",link.title);
        link.textContent = source===railSource ? "RS-2 行动前" : source.locator.split("，").at(-1);
      }
    }
    function activate(node) {
      if (selected === node.id) return;
      select(node.id);
      onSelect(node.id);
    }
    const arrows = {ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};
    for (const node of nodes) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "journey-node";
      button.dataset.kind = node.kind;
      if (node.above) button.dataset.above = "";
      button.style.left = node.x/360*100+"%";
      button.style.top = node.y/height*100+"%";
      button.setAttribute("aria-label",node.label);
      const record = rows.get(node.id);
      const description = diagram.key==="rim-billiton" ? record.places.map(place=>place.name+" · "+place.role).join("；") : record.title;
      button.setAttribute("aria-description",description);
      button.title = description;
      const label = document.createElement("span");
      label.textContent = node.label;
      button.append(label);
      button.addEventListener("click",()=>activate(node));
      button.addEventListener("keydown",event=>{
        if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
        let target;
        if (Object.hasOwn(arrows,event.key)) target = neighbor(nodes,node,...arrows[event.key]);
        else if (event.key==="Home") target = nodes[0];
        else if (event.key==="End") target = nodes.at(-1);
        else return;
        event.preventDefault();
        event.stopPropagation();
        if (target) {
          controls.get(target.id).focus({preventScroll:true});
          activate(target);
        }
      });
      controls.set(node.id,button);
      field.append(button);
    }
    select(currentRecordId);
    return {element,select};
  };
})();
