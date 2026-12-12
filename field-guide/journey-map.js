"use strict";

(() => {
  // Coordinates lay out a schematic. Only the railway runs between two stops.
  const nodes = [
    {key:"platform-three", label:"三号站台", x:42, y:82, kind:"stop"},
    {key:"silverheart-express", label:"直达列车", x:125, y:58, kind:"train", above:true},
    {key:"silverheart-arrival", label:"银心湖站", x:208, y:82, kind:"stop"},
    {key:"statue-prayer", label:"湖心岛塑像", x:302, y:63, kind:"island", above:true},
    {key:"lakeside-fire", label:"湖畔晚会", x:302, y:108, kind:"shore"}
  ].map(node=>({...node,id:"note:kjerag-"+node.key}));
  const width = 360, height = 142;
  const railPath = "M42 82H77L101 58H151L175 82H208";
  const artwork =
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

  function neighbor(node,dx,dy) {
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
    if (!nodes.some(node=>node.id===currentRecordId) || !nodes.every(node=>rows.has(node.id))) return null;
    const element = document.createElement("section");
    element.className = "journey-map";
    element.setAttribute("role","group");
    element.setAttribute("aria-label","银心湖列车线路示意");
    element.innerHTML = '<div class="journey-caption"><strong>银心湖列车</strong><span>线路示意</span>' +
      '<a href="https://github.com/Kengxxiao/ArknightsGameData/blob/7e560050b03c34661db1d322d008733072352b2a/zh_CN/gamedata/story/activities/act30side/level_act30side_02_beg.txt#L83-L86" target="_blank" rel="noopener" aria-label="查看铁路出处：《银心湖列车》RS-2《同车异图》行动前，第83至86行" title="《银心湖列车》RS-2《同车异图》行动前，第83–86行">RS-2 行动前</a></div>' +
      '<div class="journey-field">'+artwork+'</div>';
    const field = element.querySelector(".journey-field");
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
      button.style.left = node.x/width*100+"%";
      button.style.top = node.y/height*100+"%";
      button.setAttribute("aria-label",node.label);
      button.setAttribute("aria-description",rows.get(node.id).title);
      button.title = rows.get(node.id).title;
      const label = document.createElement("span");
      label.textContent = node.label;
      button.append(label);
      button.addEventListener("click",()=>activate(node));
      button.addEventListener("keydown",event=>{
        if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
        let target;
        if (Object.hasOwn(arrows,event.key)) target = neighbor(node,...arrows[event.key]);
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
