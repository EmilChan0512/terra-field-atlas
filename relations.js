"use strict";

window.createMapRelations = function createMapRelations({library, project, focusPlace, framePlaces, visitTime, regionSeries, visitRegion, readArchive, onReadingChange, onClose}) {
  const root = document.getElementById("map-relations");
  const atlas = document.getElementById("atlas");
  const kb = window.TERRA_KNOWLEDGE;
  const byId = new Map(kb.records.map(r => [r.id, r]));
  const showOperationRoute = window.createOperationRoute?.(root,byId);
  const timeline = window.ATLAS_TIMELINE;
  const scopes = window.ATLAS_HISTORY_SCOPE;
  const escape = value => String(value ?? "").replace(/[&<>"']/g, c =>
    ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const dateOf = row => row.times?.[0]?.raw || row.date || "";
  function clockOf(row) {
    const t = row.times?.[0];
    if (t?.clock) return String(t.clock.hour).padStart(2,"0")+":"+String(t.clock.minute).padStart(2,"0")+" · 年份未定";
    return dateOf(row);
  }
  function fromPeriod(record, scope) {
    const dated = byId.get(record.id);
    if (dated) return {...dated, date:scope.date, kind:"本次事件"};
    const film = timeline.find(event => event.id === record.id && event.image);
    return {id:record.id,title:record.title,text:record.summary,date:record.date,kind:record.relationLabel,
      sceneArt:film && {image:film.image, alt:film.title+" · 原片画面"},
      places:record.regionIds.map(id => ({region:id,name:scope.placeLabels[id],
        role:record.kind === "event" ? scope.roles[id] || "涉及" :
          record.kind === "same-year" ? "同年场记" : "记述涉及"})),
      sources:[record.source],entities:[]};
  }
  const filmRows = timeline.filter(e => !byId.has(e.id)).map(e => {
    const scope = scopes.forEvent(e.id);
    return fromPeriod(scope.records[0],scope);
  });
  const freeRows = [...kb.records,...filmRows];
  let rows = [], region = null, period = null, chosen = null, previousFocus = null, raf = 0;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  root.innerHTML = '<svg class="relation-wires" aria-hidden="true"></svg><div class="relation-labels" aria-hidden="true"></div>' +
    '<div class="relation-dock"><div class="relation-branch"><header><h2></h2><button type="button" class="relation-scenery" hidden></button><button type="button" class="relation-chronicle" hidden>地区年表</button><button type="button" class="relation-close" aria-label="收起地图关系">×</button></header>' +
    '<div class="relation-list" role="group" aria-label="关联记录"></div></div>' +
    '<article class="relation-leaf" aria-label="当前记录"><div class="relation-content"></div></article></div>';
  const dock = root.querySelector(".relation-dock"), list = root.querySelector(".relation-list");
  const leaf = root.querySelector(".relation-leaf"), content = root.querySelector(".relation-content");
  const chronicle = root.querySelector(".relation-chronicle");
  const wires = root.querySelector("svg");
  const labels = root.querySelector(".relation-labels");
  const field = document.getElementById("field");
  const svg = tag => document.createElementNS("http://www.w3.org/2000/svg",tag);
  // Route hit areas share the map's gesture surface, underneath the native place buttons.
  const hitLayer = svg("svg");
  hitLayer.setAttribute("class","relation-hit-layer");
  hitLayer.setAttribute("role","group");
  hitLayer.setAttribute("aria-label","事件的地理关系");
  field.insertBefore(hitLayer,document.getElementById("marks"));
  const sourceLine = svg("path"), timeLine = svg("path");
  sourceLine.setAttribute("class","source");
  timeLine.setAttribute("class","temporal");
  const routes = new Map();
  let routeRecord = "", hoveredRoute = "", focusedRoute = "";
  const isOpen = () => !root.hidden;
  const knownTime = id => timeline.some(e=>e.id===id);

  function refresh(regionId, event, preferred, entity) {
    if (!isOpen()) previousFocus = document.activeElement;
    region = regionId;
    period = event;
    const scope = event && scopes.forEvent(event.id);
    if (scope) {
      rows = scope.records.filter(r => !region || r.regionIds.includes(region)).map(r=>fromPeriod(r,scope));
    } else if (entity) {
      rows = kb.records.filter(r=>r.entities.includes(entity));
    } else if (region) {
      rows = freeRows.filter(r=>r.places.some(p=>p.region===region));
    } else {
      rows = freeRows.filter(r=>r.id===preferred);
    }
    if (!period) {
      const shelf = region && library.row("shelf:" + region);
      if (shelf) rows.splice(1, 0, shelf);
      const reading = library.row(preferred);
      if (reading && !rows.some(r => r.id === preferred)) rows.unshift(reading);
    }
    if (!rows.length) {close(false);return;}
    chosen = rows.find(r=>r.id===preferred) || rows[0];
    root.classList.toggle("single-scene", !!period && rows.length === 1);
    root.hidden = false;
    atlas.classList.add("has-relations");
    const scene = !period && window.atlasScenery.get(region);
    const sceneButton = root.querySelector(".relation-scenery");
    sceneButton.hidden = !scene;
    if (scene) {
      sceneButton.dataset.sceneOpen = region;
      sceneButton.textContent = scene.name;
      sceneButton.setAttribute("aria-label","展开"+scene.title);
    } else {
      sceneButton.textContent = "";
      sceneButton.removeAttribute("aria-label");
      delete sceneButton.dataset.sceneOpen;
    }
    const areaDates = region ? regionSeries(region) : [];
    chronicle.hidden = period
      ? !scope.eventRegionIds.includes(region) || areaDates.length < 2
      : !areaDates.length;
    if (!chronicle.hidden) {
      const label = scope?.regionNames[region] || scope?.placeLabels[region] || window.ATLAS_LORE[region].name;
      chronicle.setAttribute("aria-label", label + (period ? " · 地区年表" : "年表"));
    }
    if (!period) chronicle.removeAttribute("aria-pressed");
    root.querySelector("header h2").textContent = region
      ? (scope?.regionNames[region] || scope?.placeLabels[region] || window.ATLAS_LORE[region].name)
      : (scope?.date || (entity ? "同一实体的记录" : chosen.book ? "原作书目" : "设定关系"));
    list.innerHTML = rows.map(recordButton).join("");
    const active = list.querySelector('[aria-pressed="true"]');
    list.scrollTop = Math.max(0,active.offsetTop - list.firstElementChild.offsetTop - 4);
    if (list.scrollWidth>list.clientWidth) list.scrollLeft=active.offsetLeft-list.firstElementChild.offsetLeft;
    paintLeaf();
    schedule();
  }
  function recordButton(r) {
    const caption = clockOf(r) || (r.shelf || r.book ? r.kind : "") ||
      r.places.find(p=>p.region===region)?.role || (r.endpoints ? "设定关系" : "剧情记录");
    return '<button type="button" data-record="'+escape(r.id)+'" aria-pressed="'+(r.id===chosen.id)+'"><small>'+
      escape(caption)+'</small><strong>'+escape(r.title)+'</strong></button>';
  }
  function enrichCatalogue() {
    if (!isOpen() || period) return;
    const shelf = region && library.row("shelf:"+region);
    if (shelf && !rows.some(row=>row.id===shelf.id)) {
      rows.splice(1,0,shelf);
      list.firstElementChild.insertAdjacentHTML("afterend",recordButton(shelf));
    }
    const links = content.querySelector(".relation-book-links");
    if (links) links.innerHTML = library.relatedLinks(chosen);
    schedule();
  }
  function paintLeaf(direction = 0) {
    const r = chosen;
    dock.classList.remove("viewing-scene");
    if (r.shelf || r.book) content.innerHTML = library.reading(r);
    else {
      paintFact(r);
      showOperationRoute?.(content,r,!!period);
      if (!period) {
        const journey = window.createJourneyMap?.(byId,id=>{
          const hash = "#" + new URLSearchParams({record:id,place:byId.get(id).places[0].region});
          if (!rows.some(row=>row.id===id)) { location.hash = hash; return; }
          const anchorTop = journey.element.getBoundingClientRect().top;
          const keyboard = journey.element.contains(document.activeElement);
          history.pushState(history.state,"",hash);
          choose(id);
          const next = content.querySelector(".journey-map");
          leaf.scrollTop += next.getBoundingClientRect().top - anchorTop;
          if (keyboard) next.querySelector("[aria-pressed=true]").focus({preventScroll:true});
        },r.id);
        if (journey) content.querySelector(".scene-frame").after(journey.element);
      }
    }
    const header = root.classList.contains("single-scene") ? content.querySelector(".scene-heading") : root.querySelector(".relation-branch header");
    if (header && chronicle.parentElement !== header) header.insertBefore(chronicle,header.querySelector(".relation-close"));
    leaf.scrollTop = 0;
    if (!reduced.matches) {
      const offset = direction ? "translateX("+direction*28+"px)" : "translateY(4px)";
      content.animate([{opacity:.35,transform:offset},{opacity:1,transform:"none"}],{duration:195,easing:"ease-out"});
    }
    for (const marker of document.querySelectorAll("#marks [data-place]"))
      marker.classList.toggle("rel-linked",r.places.some(p=>p.region===marker.dataset.place));
    for (const shape of document.querySelectorAll("[data-territory]"))
      shape.classList.toggle("rel-linked",r.places.some(p=>p.region===shape.dataset.territory));
    syncRoutes();
    schedule();
    onReadingChange(period);
  }
  function paintFact(r) {
    const rawCitations = r.sources || r.refs.map(id=>kb.sources[id]);
    const distinct = new Map();
    for (const source of rawCitations) {
      const key = source.url + "|" + source.locator;
      const existing = distinct.get(key);
      if (!existing) distinct.set(key, {...source});
      else if (source.scope && !existing.scope?.includes(source.scope))
        existing.scope = [existing.scope,source.scope].filter(Boolean).join(" ");
    }
    const citations = [...distinct.values()];
    const when = clockOf(r);
    const revisits = period ? [] : scopes.sameSiteEvents(r.id, region || r.places[0]?.region);
    const sameSite = revisits.map(stop => '<button type="button" class="relation-revisit" data-revisit="'+escape(stop.eventId)+
      '" title="'+escape(stop.title)+'">同地 · '+escape(stop.siteDate)+' · '+escape(stop.role)+'</button>').join("");
    const tags = r.places.map(p=>'<button type="button" class="relation-place" data-where="'+escape(p.region)+
      '"><span>'+escape(p.role)+'</span>'+escape(p.name)+'</button>').join("");
    const otherEntities = period ? [] : (r.entities || []).filter(id=>
      kb.records.some(x=>x.id!==r.id && x.entities.includes(id) && (x.endpoints || r.endpoints)));
    const names = id => {
      const edge = kb.records.find(x=>x.endpoints && x.entities.includes(id));
      return edge?.endpoints[edge.entities.indexOf(id)===0 ? 0:2] || null;
    };
    const entityLinks = otherEntities.filter(names).map(id=>'<button class="relation-place" type="button" data-entity="'+
      escape(id)+'"><span>关联</span>'+escape(names(id))+'</button>').join("");
    const provenance = citations.map(s=>{
      const host = new URL(s.url, document.baseURI).hostname;
      const access = host === "github.com" ? "国服原文镜像" : host === "prts.wiki" ? "社区对读" : "";
      return '<a href="'+escape(s.url)+'" target="_blank" rel="noopener"><b>'+escape(s.title)+'</b><span>'+
        escape([s.publisher,s.locator,access].filter(Boolean).join(" · "))+'</span></a>'+
        (s.scope ? '<p class="citation-scope">'+escape(s.scope)+'</p>' : '')+
        (s.collectionUrl ? '<a href="'+escape(s.collectionUrl)+'" target="_blank" rel="noopener">合集对应片段</a>' : '')+
        (s.assetUrl ? '<a href="'+escape(s.assetUrl)+'" target="_blank" rel="noopener">游戏美术资源镜像 ↗</a>' : '')+
        (s.officialUrl ? '<a href="'+escape(s.officialUrl)+'" target="_blank" rel="noopener">'+escape(s.officialRole)+'</a>' : '');
    }).join("");
    const traces = (r.entities || []).filter(id=>id.startsWith("doc:") && byId.has(id)).map(id=>{
      const title = period ? "在自由探索追踪这份日志" : "追踪"+byId.get(id).title;
      return '<a class="document-trace" href="#'+new URLSearchParams({record:id})+'">'+escape(title)+'</a>';
    }).join("");
    const inSupplement = r.id.startsWith("doc:") || r.id.startsWith("note:") || (r.id.startsWith("evt:") && r.refs?.some(id=>!id.startsWith("orig:")));
    const catalogue = inSupplement ? '<a href="references/originals.html#'+encodeURIComponent(r.id)+'">末辑 · 本条出处</a>' : "";
    const facts = r.endpoints ? '<div class="relation-triple">'+r.endpoints.map((x,i)=>
      (i===1?'<em>':'<b>')+escape(x)+(i===1?'</em>':'</b>')).join("")+'</div>' : "";
    const excerpt = !r.sceneArt && r.sceneText;
    const passage = excerpt && kb.sources[excerpt.ref];
    const quoted = passage ? '<blockquote class="scene-excerpt" cite="'+escape(passage.url)+'">'+
      '<p>'+escape(excerpt.text)+'</p><cite><a href="'+escape(passage.url)+'" target="_blank" rel="noopener" aria-label="'+
      escape([excerpt.kind,passage.publisher,passage.title,passage.locator].join(" · "))+'">'+
      escape(excerpt.kind+" · "+passage.locator.split("，").at(-1))+' ↗</a></cite></blockquote>' : "";
    const picture = r.sceneArt ? '<div class="scene-frame"><img id="relation-scene-image" class="relation-scene'+
      (r.sceneArt.grayscale ? ' memory-scene' : '')+'" src="'+escape(r.sceneArt.image)+'" alt="'+escape(r.sceneArt.alt)+'">'+
      '<button type="button" class="scene-magnify" aria-expanded="false" aria-controls="relation-scene-image" aria-label="放大事件画面">'+
      '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">'+
      '<path class="scene-out" d="M3 8V3h5m4 0h5v5m0 4v5h-5m-4 0H3v-5"/>'+
      '<path class="scene-in" d="M8 3v5H3m9-5v5h5m0 4h-5v5m-4 0v-5H3"/></svg></button></div>' : "";
    const solo = root.classList.contains("single-scene");
    const heading = solo ? '<div class="scene-heading">'+
      (region ? '<h2>'+escape(scopes.forEvent(period.id).regionNames[region] || scopes.placeLabel(period.id,region))+'</h2>' : '<small>'+escape(citations[0]?.title)+'</small>')+
      '<button type="button" class="relation-close" aria-label="收起地图关系">×</button></div>' : '';
    content.innerHTML = heading + (r.kind && (!solo || r.id !== period.id) ? '<small class="relation-kind">'+escape(r.kind)+'</small>' : '') +
      '<h3>'+escape(r.title)+'</h3>' + facts + '<div class="relation-tags">'+tags+entityLinks+'</div>' +
      (picture || quoted) +
      '<p>'+escape(r.text)+'</p>' + (!period && knownTime(r.id) ? '<button class="relation-date" data-time="'+escape(r.id)+
      '" type="button">'+escape(when)+' · 在时间轴定位</button>' : "") + sameSite + traces +
      '<details class="relation-evidence"><summary>原作出处'+(citations.length>1?' · '+citations.length:'')+'</summary>'+provenance+catalogue+'</details>' +
      (!period ? '<div class="relation-book-links">'+library.relatedLinks(r)+'</div>' : "") +
      (!period && region ? '<button type="button" class="relation-archive" data-archive>完整地区档案</button>' : "");
  }
  function choose(id) {
    const row = rows.find(r=>r.id===id);
    if (!row) return;
    const direction = Math.sign(rows.indexOf(row)-rows.indexOf(chosen));
    chosen = row;
    for (const b of list.children) b.setAttribute("aria-pressed",String(b.dataset.record===id));
    paintLeaf(direction);
    const selected = list.querySelector('[aria-pressed="true"]');
    selected?.scrollIntoView({behavior:reduced.matches ? "instant":"smooth",block:"nearest",inline:"nearest"});
    if (chosen.places.length>1) framePlaces(chosen.places);
  }
  list.addEventListener("keydown",event=>{
    const item = event.target.closest("button[data-record]");
    if (!item || event.altKey || event.ctrlKey || event.metaKey) return;
    const step = {ArrowLeft:-1,ArrowUp:-1,ArrowRight:1,ArrowDown:1}[event.key];
    if (!step) return;
    event.preventDefault();
    event.stopPropagation();
    const next = step>0 ? item.nextElementSibling : item.previousElementSibling;
    if (!next) return;
    choose(next.dataset.record);
    next.focus({preventScroll:true});
  });
  // Only the prose turns the page. Source links, route diagrams and vertical reading keep native gestures.
  let swipe = null;
  content.addEventListener("pointerdown",event=>{
    if (!event.isPrimary) { cancelSwipe(); return; }
    if (event.pointerType!=="touch" || rows.length<2 ||
        !event.target.matches(".relation-content > h3,.relation-content > p")) return;
    swipe = {id:event.pointerId, x:event.clientX, y:event.clientY, row:chosen};
    content.classList.add("turning");
    content.setPointerCapture(event.pointerId);
  });
  function cancelSwipe() {
    swipe = null;
    content.classList.remove("turning");
    content.style.removeProperty("translate");
  }
  content.addEventListener("pointermove",event=>{
    if (!swipe || event.pointerId!==swipe.id) return;
    const dx=event.clientX-swipe.x;
    if (Math.abs(event.clientY-swipe.y)>Math.max(10,Math.abs(dx)*.75)) return cancelSwipe();
    if (!reduced.matches) content.style.translate = Math.max(-30,Math.min(30,dx*.24))+"px";
  });
  content.addEventListener("pointerup",event=>{
    if (!swipe || event.pointerId!==swipe.id) return;
    const dx=event.clientX-swipe.x;
    const step=dx<0 ? 1 : -1;
    const next=rows[rows.indexOf(chosen)+step];
    const turn=chosen===swipe.row && Math.abs(dx)>48 && Math.abs(dx)>Math.abs(event.clientY-swipe.y)*1.5;
    cancelSwipe();
    if (turn && next) choose(next.id);
  });
  content.addEventListener("lostpointercapture",cancelSwipe);
  function resetRoutes() {
    for (const route of routes.values()) {
      if (route.marker?.getAttribute("aria-describedby")===route.hint.id)
        route.marker.removeAttribute("aria-describedby");
      route.marker?.classList.remove("wire-hot","wire-current");
    }
    routes.clear();
    wires.replaceChildren();
    labels.replaceChildren();
    hitLayer.replaceChildren();
    atlas.classList.remove("cross-region");
    routeRecord = hoveredRoute = focusedRoute = "";
  }
  function paintRouteState() {
    const hot = hoveredRoute || focusedRoute;
    for (const [id,route] of routes) {
      const over = id===hot, current = id===region;
      route.drawing.classList.toggle("wire-hot",over);
      route.drawing.classList.toggle("wire-current",current);
      route.hint.toggleAttribute("data-hot",over);
      route.hint.toggleAttribute("data-current",current && !hot);
      route.marker?.classList.toggle("wire-hot",over);
      route.marker?.classList.toggle("wire-current",current);
      route.control?.setAttribute("aria-pressed",String(current));
    }
    if (!period) schedule();
  }
  function syncRoutes() {
    // A camera movement or a change of reading region must preserve keyboard focus on the wire.
    const key = (period?.id || "") + "/" + chosen.id;
    if (key === routeRecord) {paintRouteState();return;}
    resetRoutes();
    routeRecord = key;
    const places = new Map();
    for (const p of chosen.places) {
      if (!project(p.region)) continue;
      if (!places.has(p.region)) places.set(p.region,[]);
      places.get(p.region).push(p);
    }
    const crossRegion = places.size>1;
    atlas.classList.toggle("cross-region",crossRegion);
    for (const points of places.values()) {
      const p=points[0];
      const areaName = period ? scopes.placeLabel(period.id,p.region) : window.ATLAS_LORE[p.region]?.name;
      const role = points.map(place=>place.role+" · "+place.name).join("、");
      const scope = areaName && points.some(place=>areaName!==place.name) ? "（"+areaName+" · 地区示位）" : "";
      const hint=document.createElement("span");
      hint.id="wire-role-"+p.region;
      hint.dataset.wireHint=p.region;
      hint.textContent=crossRegion || scope || points.length>1 ? role+scope : p.role;
      labels.append(hint);
      const drawing=svg("g"), line=svg("path"), marker=document.querySelector('#marks [data-place="'+CSS.escape(p.region)+'"]');
      const indirect=points.every(place=>/提及|回忆/.test(place.role));
      line.setAttribute("class",indirect ? "indirect" : "geographic");
      drawing.append(line);
      wires.append(drawing);
      const route={drawing,line,hint,marker};
      if (crossRegion) {
        const control=svg("g"), hit=svg("path"), endHit=svg("circle"), dot=svg("circle");
        control.dataset.wire=p.region;
        control.setAttribute("role","button");
        control.setAttribute("tabindex","0");
        control.setAttribute("aria-label",role+scope+(p.targetRecord ? "，阅读场记" : "，聚焦"+(areaName || p.name)));
        marker?.setAttribute("aria-describedby",hint.id);
        hit.setAttribute("class","wire-stroke-hit");
        endHit.setAttribute("r","15");
        endHit.setAttribute("class","wire-end-hit");
        dot.setAttribute("r","3");
        dot.setAttribute("class",indirect ? "wire-dot mentioned" : "wire-dot");
        control.append(hit,endHit);
        hitLayer.append(control);
        drawing.append(dot);
        Object.assign(route,{control,hit,endHit,dot});
      }
      routes.set(p.region,route);
    }
    wires.append(sourceLine);
    if (period) wires.append(timeLine);
    paintRouteState();
  }
  function routeAt(node) {
    const target=node?.closest?.("[data-wire],.marker.rel-linked[data-place]");
    const id=target?.dataset.wire || target?.dataset.place;
    return routes.get(id)?.control ? id : "";
  }
  function hoverRoute(e) {
    if (e.pointerType==="touch" || e.buttons) return;
    const id=routeAt(e.type==="pointerout" ? e.relatedTarget : e.target);
    if (id!==hoveredRoute) {hoveredRoute=id;paintRouteState();}
  }
  field.addEventListener("pointerover",hoverRoute);
  field.addEventListener("pointerout",hoverRoute);
  field.addEventListener("focusin",e=>{focusedRoute=routeAt(e.target);paintRouteState();});
  field.addEventListener("focusout",e=>{focusedRoute=routeAt(e.relatedTarget);paintRouteState();});
  function followPlace(id) {
    const target = !period && chosen.places.find(p=>p.region===id && p.targetRecord)?.targetRecord;
    if (target) location.hash = new URLSearchParams({record:target,place:id}).toString();
    else focusPlace(id,chosen.id,{isolate:true});
  }
  function activateRoute(e) {
    const id=e.target.closest("[data-wire]")?.dataset.wire;
    if (!routes.has(id) || !chosen) return;
    e.stopPropagation();
    followPlace(id);
  }
  // Touch browsers may send only pointer events to a stroked SVG path. Follow a stationary
  // primary tap on release, and leave the shared map gesture untouched throughout a drag.
  let touchStart=null;
  field.addEventListener("pointerdown",e=>{
    if (e.pointerType!=="touch") return;
    const id=e.target.closest("[data-wire]")?.dataset.wire;
    touchStart=e.isPrimary && id ? {id,pointer:e.pointerId,x:e.clientX,y:e.clientY} : null;
    hoveredRoute=touchStart ? id : "";
    paintRouteState();
  });
  window.addEventListener("pointerup",e=>{
    if (!touchStart || e.pointerId!==touchStart.pointer) return;
    const start=touchStart;
    touchStart=null;
    hoveredRoute="";
    paintRouteState();
    if (chosen && routeAt(e.target)===start.id && !field.classList.contains("is-dragging") &&
        Math.hypot(e.clientX-start.x,e.clientY-start.y)<=4)
      followPlace(start.id);
  });
  window.addEventListener("pointercancel",()=>{
    if (touchStart) {touchStart=null;hoveredRoute="";paintRouteState();}
  });
  hitLayer.addEventListener("click",e=>{
    if (e.pointerType==="touch" || e.sourceCapabilities?.firesTouchEvents) e.stopPropagation();
    else activateRoute(e);
  });
  hitLayer.addEventListener("keydown",e=>{
    if (e.key!=="Enter" && e.key!==" ") return;
    e.preventDefault();
    if (e.key==="Enter" && !e.repeat) activateRoute(e);
  });
  hitLayer.addEventListener("keyup",e=>{
    if (e.key===" ") {e.preventDefault();activateRoute(e);}
  });
  function placeFreeHint(route,point,box,local) {
    const width = route.hint.offsetWidth, height = route.hint.offsetHeight;
    if (!width || !height) return;
    const subject = route.marker?.querySelector("strong");
    const name = subject && local(subject);
    const anchor = name?.w ? name : {x:point.x,y:point.y,w:0,h:0};
    const rectangles = selector => Array.from(document.querySelectorAll(selector),local)
      .filter(r=>r.w && r.h && r.x+r.w>0 && r.y+r.h>0 && r.x<box.width && r.y<box.height);
    const controls = rectangles(".map-signature,.archive-rail,.layer-tools,.navigation-tools,.ct-mode-switch,"+
      ".relation-branch header,.relation-list,.relation-leaf,#marks .rel-linked > span");
    const nearbyNames = rectangles("#marks .marker:not(.rel-linked) > span");
    const gap = 6, left = anchor.x, right = anchor.x+anchor.w;
    const below = anchor.y+anchor.h+gap, above = anchor.y-height-gap, middle = anchor.y+(anchor.h-height)/2;
    const first = point.x<box.width/2 ? left : right-width;
    const second = point.x<box.width/2 ? right-width : left;
    const candidates = [[first,below],[first,above],[second,below],[second,above],
      [right+gap,middle],[left-width-gap,middle],[right+gap,above],[left-width-gap,above]];
    // Close endpoints can share a row. Clear the neighboring name without moving either map point.
    for (const r of controls) {
      const over = r.y-height-gap, under = r.y+r.h+gap;
      if (Math.abs(over-above)<=height+gap) candidates.push([first,over],[second,over]);
      if (Math.abs(under-below)<=height+gap) candidates.push([first,under],[second,under]);
    }
    const overlap = (r,x,y) => Math.max(0,Math.min(x+width,r.x+r.w+2)-Math.max(x,r.x-2)) *
      Math.max(0,Math.min(y+height,r.y+r.h+2)-Math.max(y,r.y-2));
    let best;
    for (const [rawX,rawY] of candidates) {
      const x = Math.max(4,Math.min(box.width-width-4,rawX));
      const y = Math.max(4,Math.min(box.height-height-4,rawY));
      const blocked = controls.reduce((sum,r)=>sum+overlap(r,x,y),0);
      const clutter = nearbyNames.reduce((sum,r)=>sum+overlap(r,x,y),0);
      if (!best || blocked<best.blocked || (blocked===best.blocked && clutter<best.clutter))
        best = {x,y,blocked,clutter};
      if (!blocked && !clutter) break;
    }
    route.hint.style.left = Math.round(best.x)+"px";
    route.hint.style.right = "auto";
    route.hint.style.top = Math.round(best.y)+"px";
  }
  function redraw() {
    raf = 0;
    if (!isOpen()) return;
    const box = root.getBoundingClientRect();
    if (!box.width || !box.height) return;
    const local = el => {
      const r=el.getBoundingClientRect();
      return {x:r.left-box.left, y:r.top-box.top,w:r.width,h:r.height};
    };
    const active = list.querySelector('[aria-pressed=true]');
    if (!active) return;
    const node=local(active), track=local(list), evidence=local(leaf);
    const narrow = box.width < 760 || box.height < 470;
    const solo = root.classList.contains("single-scene");
    const port = solo ? (narrow ? {x:evidence.x+evidence.w*.25,y:evidence.y} : {x:evidence.x,y:evidence.y+32}) : narrow
      ? {x: Math.max(track.x+6,Math.min(track.x+track.w-6,node.x+node.w/2)),y:track.y}
      : {x:track.x,y:Math.max(track.y+5,Math.min(track.y+track.h-5,node.y+node.h/2))};
    function curve(x,y,ex,ey) {
      const bend = narrow ? 'Q'+x+' '+(y+(ey-y)*.54)+' '+ex+' '+ey :
        'C'+(x+(ex-x)*.44)+' '+y+' '+(ex-(ex-x)*.35)+' '+ey+' '+ex+' '+ey;
      return "M"+x+" "+y+bend;
    }
    const freeHint = !period && (routes.get(hoveredRoute || focusedRoute || region) ||
      (routes.size===1 && routes.values().next().value));
    let index=0;
    for (const [id,route] of routes) {
      const point=project(id);
      const shown=point && point.x>=0 && point.y>=0 && point.x<=box.width && point.y<=box.height;
      route.drawing.style.display=shown?"":"none";
      route.hint.hidden=!shown;
      if (route.control) route.control.style.display=shown?"":"none";
      const fan=(index++-(routes.size-1)/2)*8;
      if (!shown) continue;
      const path=curve(point.x,point.y,port.x+(narrow?fan:0),port.y+(narrow?0:fan));
      route.line.setAttribute("d",path);
      if (route.control) {
        route.hit.setAttribute("d",path);
        for (const circle of [route.dot,route.endHit]) {
          circle.setAttribute("cx",point.x);
          circle.setAttribute("cy",point.y);
        }
      }
      if (route===freeHint && (route.control || route.marker?.matches(":hover,:focus-visible")))
        placeFreeHint(route,point,box,local);
      else if (period) {
        const onRight=point.x>=box.width/2-2;
        route.hint.style.left=onRight?"auto":Math.max(4,point.x+6)+"px";
        route.hint.style.right=onRight?Math.max(4,box.width-point.x-4)+"px":"auto";
        route.hint.style.top=(point.y+15)+"px";
      }
    }
    if (period) {
      const needle=document.querySelector(".ct-needle");
      if (needle) {const t=local(needle);timeLine.setAttribute("d",curve(t.x+t.w/2,t.y, evidence.x+evidence.w*.85,evidence.y+evidence.h));}
    }
    if (!solo) {
      const branch=local(root.querySelector(".relation-branch"));
      sourceLine.setAttribute("d",curve(narrow?port.x:branch.x+branch.w*.79,narrow?branch.y+branch.h:port.y,evidence.x+evidence.w*.65,evidence.y));
    }
  }
  function schedule() {if (isOpen() && !raf) raf=requestAnimationFrame(redraw);}
  function close(restore=true) {
    if (!isOpen()) return;
    cancelSwipe();
    root.hidden=true; atlas.classList.remove("has-relations");
    list.replaceChildren(); content.replaceChildren(); resetRoutes();
    document.querySelectorAll(".rel-linked").forEach(el=>el.classList.remove("rel-linked"));
    if (restore) onClose(previousFocus,region);
    onReadingChange(period);
    rows=[]; chosen=null; region=null; period=null;
  }
  function togglePicture(button) {
    const frame = button.parentElement;
    const before = frame.getBoundingClientRect();
    for (const animation of frame.getAnimations()) animation.cancel();
    const opening = button.getAttribute("aria-expanded") !== "true";
    if (opening) button.dataset.readingScroll = String(leaf.scrollTop);
    dock.classList.toggle("viewing-scene", opening);
    button.setAttribute("aria-expanded", String(opening));
    button.setAttribute("aria-label", opening ? "收起事件画面" : "放大事件画面");
    // Let WebKit paint the changed float layout before measuring the full image.
    requestAnimationFrame(()=>requestAnimationFrame(()=>{
      if (!button.isConnected || button.getAttribute("aria-expanded") !== String(opening)) return;
      if (!opening) leaf.scrollTop = Number(button.dataset.readingScroll);
      const bounds = leaf.getBoundingClientRect(), next = frame.getBoundingClientRect();
      if (next.bottom > bounds.bottom - 10) leaf.scrollTop += next.bottom - bounds.bottom + 10;
      else if (next.top < bounds.top + 12) leaf.scrollTop += next.top - bounds.top - 12;
      if (!reduced.matches) {
        const end = frame.getBoundingClientRect();
        const from = "translate("+(before.x-end.x)+"px,"+(before.y-end.y)+"px) scale("+before.width/end.width+")";
        frame.animate([{transform:from}, {transform:"none"}], {duration:220,easing:"cubic-bezier(.18,.8,.22,1)"});
      }
      schedule();
    }));
  }
  root.addEventListener("keydown",e=>{
    if (e.key !== "Escape") return;
    const opened = leaf.querySelector('.scene-magnify[aria-expanded="true"]');
    if (!opened) return;
    e.preventDefault();
    e.stopPropagation();
    togglePicture(opened);
    opened.focus({preventScroll:true});
  });
  root.addEventListener("click",e=>{
    const b=e.target.closest("button");
    if (!b) return;
    if (b.classList.contains("scene-magnify")) return togglePicture(b);
    if (b.dataset.read && !period) return readBook(b.dataset.read, b.getAttribute("aria-label"));
    if (b.dataset.fact && !period) {
      const fact = byId.get(b.dataset.fact);
      if (fact) return focusPlace(fact.places.find(p=>p.region===region)?.region || fact.places[0]?.region || null, fact.id);
    }
    if (b.classList.contains("relation-close")) return close();
    if (b.classList.contains("relation-chronicle")) return visitRegion(region, chosen.id);
    if (b.dataset.record) return choose(b.dataset.record);
    if (b.dataset.revisit && !period) {
      const keyboard = b.matches(":focus-visible");
      refresh(region,null,b.dataset.revisit);
      if (keyboard) content.querySelector(".relation-revisit")?.focus({preventScroll:true});
      return;
    }
    if (b.dataset.time) return visitTime(b.dataset.time);
    if (b.dataset.where) return followPlace(b.dataset.where);
    if (b.dataset.entity) return refresh(null,null,chosen.id,b.dataset.entity);
    if (b.hasAttribute("data-archive")) readArchive(region);
  });
  function readBook(id, focusLabel) {
    const entry = library.row(id);
    if (!entry || period) return;
    const place = entry.places.find(p => p.region === region)?.region || entry.places[0]?.region;
    if (place) focusPlace(place, id);
    else refresh(region, null, id);
    const next = focusLabel && [...content.querySelectorAll("button:not(:disabled)")].find(b => b.getAttribute("aria-label") === focusLabel);
    const focus = next || content.querySelector("select, .library-link, a");
    focus?.focus({preventScroll:true});
  }
  root.addEventListener("change",e=>{
    if (!period && e.target.matches(".library-pager select")) readBook(e.target.value);
  });
  leaf.addEventListener("toggle",event=>{
    const details = event.target;
    if (!details.matches(".relation-evidence[open]")) return;
    const first = details.querySelector("a");
    if (!first) return;
    const frame = leaf.getBoundingClientRect();
    const citation = first.getBoundingClientRect();
    if (citation.top >= frame.top + 10 && citation.bottom <= frame.bottom - 10) return;
    const heading = details.querySelector("summary").getBoundingClientRect();
    leaf.scrollTo({top:leaf.scrollTop + heading.top - frame.top - 14,
      behavior:reduced.matches ? "auto" : "smooth"});
  },true);
  list.addEventListener("scroll",schedule,{passive:true});
  new ResizeObserver(schedule).observe(dock);
  const clock = document.getElementById("chronometer");
  new ResizeObserver(() => {
    const clearance = clock.offsetHeight + parseFloat(getComputedStyle(clock).bottom) + 10;
    atlas.style.setProperty("--clock-clearance",clearance+"px");
    schedule();
  }).observe(clock);
  clock.addEventListener("transitionend",schedule);
  return {open:refresh,close,isOpen,enrichCatalogue,layout:schedule,region:()=>region,chosen:()=>chosen?.id,
    setTrackArea(area) { if (period) chronicle.setAttribute("aria-pressed",String(area === region)); },
    record:id=>byId.get(id) || library.row(id) || filmRows.find(row=>row.id===id),
    places:()=>chosen?.places || [],
    focus:()=>(root.classList.contains("single-scene") ? content.querySelector(".relation-close") :
      list.querySelector('[aria-pressed=true]'))?.focus({preventScroll:true})};
};
