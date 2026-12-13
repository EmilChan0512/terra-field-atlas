"use strict";
(() => {
  const $ = (id) => document.getElementById(id);
  const icons = {
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c-5 5-5 13 0 18 5-5 5-13 0-18Z"/>',
    film: '<rect x="3" y="4.5" width="18" height="15" rx="1"/><path d="M7 5v14m10-14v14M3 9h4m-4 6h4m10-6h4m-4 6h4"/>',
    search: '<circle cx="10.4" cy="10.4" r="6.7"/><path d="m15.5 15.5 5 5"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10v.25"/>',
    layers: '<path d="m3 8 9-5 9 5-9 5-9-5Zm0 4 9 5 9-5m-18 4 9 5 9-5"/>',
    chev: '<path d="m5 9 7 7 7-7"/>',
    scan: '<path d="M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5M7 12h10"/>',
    file: '<path d="M6 3h8l4 5v13H6zM14 3v6h4M9 13h6m-6 4h4"/>',
    expand: '<path d="M14 4h6v6m-1-5-8 8M10 6H4v14h14v-6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    locate:
      '<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3"/>',
    hand: '<path d="M7 12V7a1.5 1.5 0 0 1 3 0v3-5a1.5 1.5 0 0 1 3 0v6-5a1.5 1.5 0 0 1 3 0v6-3a1.5 1.5 0 0 1 3 0v6c0 4-2 6-6 6h-1c-2 0-3-1-4-3l-4-5c-1-2 1-3 2-2l2 2"/>',
    mouse: '<rect x="6" y="2" width="12" height="20" rx="6"/><path d="M12 5v5"/>',
    close: '<path d="m5 5 14 14M19 5 5 19"/>',
    back: '<path d="m14 5-7 7 7 7"/>',
    play: '<path d="m8 5 11 7-11 7Z"/>',
    pin: '<path d="M19 10c0 5-7 11-7 11s-7-6-7-11a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2"/>',
  };
  function icon(name) {
    return (
      '<i data-icon="' + name + '" aria-hidden="true"><svg viewBox="0 0 24 24">' + icons[name] + "</svg></i>"
    );
  }
  document.querySelectorAll("i[data-icon]").forEach((el) => {
    el.outerHTML = icon(el.dataset.icon);
  });
  const esc = (s) =>
    String(s ?? "").replace(
      /[&<>"']/g,
      (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c],
    );
  const clock = (sec) => Math.floor(sec / 60) + ":" + String(Math.floor(sec % 60)).padStart(2, "0");
  const code = (n) => String(n).padStart(2, "0");
  const geo = window.ATLAS_MAP;
  const lore = window.ATLAS_LORE;
  const films = window.ATLAS_EPISODES;
  const byFilm = new Map(films.map((f) => [Number(f.id), f]));
  const places = geo.places
    .filter((p) => lore[p.id])
    .map((p) => ({ ...p, name: lore[p.id].name, en: lore[p.id].en }));
  const byPlace = new Map(places.map((p) => [p.id, p]));
  const field = $("field"),
    marks = $("marks"),
    drawer = $("drawer"),
    content = $("drawer-content");
  const terrain = window.TerraTerrain.create($("terrain-canvas"));
  const pin = window.createRegionPin();
  const archiveMotion = window.createArchiveMotion(drawer, content, $("scrim"));
  const events = window.ATLAS_TIMELINE || [];
  const stories = window.ATLAS_STORY_LINKS || {};
  const wholeWorld = { id: "terra", name: "泰拉全域", x: 800, y: 495 };
  let historyEvent = null,
    exploration = null,
    chrono = null;
  const eraPlaces = new Map();
  const eraRegions = new Map();
  const eventLinks = new Map();
  const special = {
    leithanien: 5,
    columbia: 6,
    victoria: 7,
    yan: 8,
    sami: 9,
    laterano: 10,
    kjerag: 12,
    sargon: 13,
    aegir: 14,
  };
  const printOrder = [...places].sort((a, b) => {
    const priority = place => special[place.id] ? 0 : place.kind === "nation" ? 1 : 2;
    return priority(a) - priority(b);
  });
  const photos = {
    victoria: [2, 53],
    kazimierz: [2, 88],
    iberia: [2, 115],
    bolivar: [2, 152],
    yan: [2, 173],
    lungmen: [1, 80],
    siesta: [1, 174],
    leithanien: [1, 112],
    ursus: [1, 44],
    columbia: [3, 77],
    laterano: [3, 126],
    sargon: [1, 140],
  };
  const edition = { 2: 16, 3: 17, 4: 18, 16: 2, 17: 3, 18: 4 };
  const still = (id) => "stills/p" + (id >= 16 ? id - 14 : id) + ".webp";
  const mapArt = (id) =>
    photos[id] ? "images/" + id + ".webp" : special[id] ? still(special[id]) : "map/terrain.webp";
  const timedLink = (f, t) => esc(window.ATLAS_ORIGINAL_SOURCES.videoUrl(f.id,t));
  let selected = null,
    stack = [],
    returnFocus = null,
    lastSearch = "";
  let historicalQuery = "";
  let w = 1,
    h = 1,
    base = 1,
    verticalBase = 1,
    zoom = 1,
    cx = 725,
    cy = 520,
    anim = 0;
  const nodes = new Map();
  const territories = new Map();
  let selectedBounds = null;
  const landmarks = window.ATLAS_LANDMARKS || [];
  const smallNodes = [];
  let detailed = false;
  const reduce = window.matchMedia("(prefers-reduced-motion:reduce)");
  const knowledge = window.TERRA_KNOWLEDGE;
  // Geography and sourced events can be read before the full work catalogue arrives.
  const library = {row:()=>null, find:()=>[], relatedLinks:()=>""};
  let pendingBookHash = null;
  function installCatalogue() {
    Object.assign(library,window.createAtlasLibrary(knowledge,lore,esc));
  }
  if (window.ATLAS_LIBRARY_DATA) installCatalogue();
  else document.head.addEventListener("load", function catalogueReady(event) {
    if (event.target.id !== "book-catalogue") return;
    document.head.removeEventListener("load",catalogueReady,true);
    installCatalogue();
    if (pendingBookHash && pendingBookHash === location.hash) openMapLink();
    pendingBookHash = null;
    relations.enrichCatalogue();
    const input = $("search-input");
    if (!historyEvent && input) $("results").innerHTML = search(input.value);
  }, true);
  function projectPlace(id) {
    const p = historyEvent ? eraPlaces.get(id) : byPlace.get(id);
    return p && {x:(p.x-cx)*base*zoom+w/2, y:(p.y-cy)*verticalBase*zoom+h/2};
  }
  const relations = window.createMapRelations({
    library,
    project:projectPlace,
    focusPlace: (id, record, options) => openRelations(id, record, true, options),
    framePlaces,
    regionSeries,
    visitRegion(id, preferred) {
      const entries = regionSeries(id);
      if (!entries.length) return;
      if (historyEvent) {
        if (!entries.includes(historyEvent)) return;
        const subset = chrono.scope()?.area === id ? null : {entries, area:id, label:regionTrackLabel(id,historyEvent)};
        chrono.switchTrack(subset);
        return;
      }
      const first = entries.find(entry => entry.id === preferred) || entries[0];
      chrono.open(events.indexOf(first), {entries, area:id, label:lore[id].name});
    },
    visitTime(id) {
      const index = events.findIndex(e => e.id === id);
      if (index >= 0) chrono.open(index);
    },
    readArchive: id => openPanel("region-detail", id),
    onReadingChange(event) {
      if (event && event === historyEvent) {
        relations.setTrackArea(chrono.scope()?.area);
        writePeriodLink(event,chrono.scope());
      }
      if (!event && !historyEvent) writeFreeReadingLink();
    },
    onClose(origin, id) {
      const target = origin?.isConnected && origin.offsetWidth && !origin.closest("[hidden],[inert]") ? origin :
        nodes.get(id) || $("dossier-open");
      target.focus({preventScroll:true});
    }
  });

  function geographicExtent(points) {
    const extent = [...points];
    for (const point of points) {
      if (eraRegions.has(point.id)) extent.push(byPlace.get(point.id));
    }
    return extent;
  }
  function historicalViewport() {
    const mast = document.querySelector(".atlas-mast");
    const area = {left:12, top:mast.offsetTop+mast.offsetHeight+8, right:w-12, bottom:$("chronometer").offsetTop-10};
    if (relations.isOpen()) {
      const dock = document.querySelector(".relation-dock");
      if (dock.offsetLeft > w/2) area.right = dock.offsetLeft - dock.offsetWidth*.06 - 12;
      else area.bottom = Math.min(area.bottom,dock.offsetTop-8);
    }
    return area;
  }
  function frameHistoricalGroup(points) {
    const area = historicalViewport();
    const xs=points.map(p=>p.x),ys=points.map(p=>p.y);
    const x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);
    const width=area.right-area.left,height=area.bottom-area.top;
    const z=Math.max(minimumZoom(),Math.min(1.27,width*.78/(base*Math.max(1,x1-x0)),
      Math.max(26,height*.69)/(verticalBase*Math.max(1,y1-y0))));
    glide((x0+x1)/2+(w-area.left-area.right)/(2*base*z),
      (y0+y1)/2+(h-area.top-area.bottom)/(2*verticalBase*z),z);
  }
  function framePlaces(edges) {
    const positions = geographicExtent(edges.map(p=>historyEvent ? eraPlaces.get(p.region) : byPlace.get(p.region)).filter(Boolean));
    if (!positions.length) return;
    if ((eraPlaces.size>1 || eraRegions.size) && positions.length>1) {frameHistoricalGroup(positions);return;}
    const xs=positions.map(p=>p.x), ys=positions.map(p=>p.y);
    const x0=Math.min(...xs), x1=Math.max(...xs), y0=Math.min(...ys), y1=Math.max(...ys);
    const compact=w<760;
    const dock = relations.isOpen() && document.querySelector(".relation-dock");
    const belowMap = compact && positions.length>1 && dock && dock.offsetLeft<w/2;
    // Leave room to touch a length of wire between the lowest place name and the reading sheet.
    const rail = document.querySelector(".archive-rail");
    const railBottom = belowMap && rail.offsetTop<h/3 ? rail.offsetTop+rail.offsetHeight : 0;
    const top = belowMap ? Math.max(railBottom,document.querySelector(".atlas-mast").offsetHeight)+12 : 0;
    const bottom = belowMap ? Math.max(top+30,dock.offsetTop-60) : h;
    const height = belowMap ? bottom-top : h*(compact ? .21 : .51);
    const z = Math.max(minimumZoom(),Math.min(zoom,w*(compact ? .64 : .48)/(base*Math.max(1,x1-x0)),
      height/(verticalBase*Math.max(1,y1-y0))));
    const screenX = compact && positions.length > 1 ? w/2 : compact ? w*.33 : w*.34;
    const screenY = belowMap ? (top+bottom)/2 : compact ? h*.285 : h/2;
    glide((x0+x1)/2+(w/2-screenX)/(base*z),(y0+y1)/2+(h/2-screenY)/(verticalBase*z),z);
  }
  function regionSeries(id) {
    return events.filter(event => window.ATLAS_HISTORY_SCOPE.forEvent(event.id)?.eventRegionIds.includes(id));
  }
  function regionTrackLabel(id,event) {
    const scope = window.ATLAS_HISTORY_SCOPE.forEvent(event.id);
    return scope.regionNames[id] || (scope.placeLabels[id] === lore[id].name ? lore[id].name : scope.placeLabels[id]+"所在地区");
  }

  function siteTrackFor(event, requestedKey) {
    const scope = window.ATLAS_HISTORY_SCOPE;
    for (const region of scope.forEvent(event.id).eventRegionIds) {
      const site = scope.siteFor(event.id, region);
      if (!site || (requestedKey && site.siteKey !== requestedKey)) continue;
      const related = scope.sameSiteEvents(event.id,region);
      if (!related.length) continue;
      const dates = new Map([site, ...related].map(stop => [stop.eventId, stop.siteDate]));
      return {site:site.siteKey, label:site.placeLabel, dates, entries:events.filter(entry => dates.has(entry.id))};
    }
    return null;
  }

  function openRelations(id, preferred, center = false, {isolate = false} = {}) {
    if (historyEvent && id && !eraPlaces.has(id)) return;
    if (!historyEvent && id && id !== selected) selectRegion(id);
    chrono?.pause();
    hidePlacePreview();
    const alreadyOpen = relations.isOpen();
    relations.open(id, historyEvent, preferred);
    if (!relations.isOpen()) return;
    if (!alreadyOpen && document.activeElement?.matches(":focus-visible")) relations.focus();
    if (eraRegions.has(id || relations.places()[0]?.region) || (!isolate && relations.places().length>1)) {
      framePlaces(isolate && id ? [{region:id}] : relations.places());
      return;
    }
    const anchorId = id || relations.places()[0]?.region;
    const p = historyEvent ? eraPlaces.get(anchorId) : byPlace.get(anchorId);
    if (!p) return;
    const scale = base*zoom;
    const compact = w<760;
    const px = (p.x-cx)*scale+w/2, py = (p.y-cy)*verticalBase*zoom+h/2;
    const bottomSheet = compact && h>=470 && historyEvent;
    const safeY = bottomSheet ? Math.min(h*.25, document.querySelector(".relation-dock").offsetTop - 46) : h*.27;
    if (center || (!id && historyEvent) || px<60 || py<100 || px>w*(compact ? .82 : .58) || py>(bottomSheet ? safeY : h*(compact ? .44 : .80))) {
      const z = bottomSheet ? Math.max(.85,zoom) : zoom;
      glide(p.x + (compact ? w*.17 : w*.16)/(base*z), p.y + (compact ? h/2 - safeY : 0)/(verticalBase*z),z);
    }
  }

  // Store label dimensions when typography, language, or zoom detail changes.
  // Pan and zoom animation frames only project points and reuse these measurements.
  const labelSizes = new WeakMap();
  let labelFrame = 0;
  const measureLabels = new ResizeObserver((entries) => {
    for (const entry of entries) {
      const box = entry.borderBoxSize?.[0];
      const width = box?.inlineSize || entry.contentRect.width;
      const height = box?.blockSize || entry.contentRect.height;
      if (width && height) labelSizes.set(entry.target, { width, height });
    }
    if (selected && !labelFrame) labelFrame = requestAnimationFrame(() => {
      labelFrame = 0;
      draw();
    });
  });

  // One stationary invitation serves both a territory and its accessible label.
  const preview = document.createElement("div");
  preview.id = "place-preview";
  preview.inert = true;
  preview.dataset.visible = "false";
  preview.setAttribute("aria-hidden", "true");
  preview.innerHTML = '<button type="button" tabindex="-1" class="preview-action"><span id="place-preview-text"></span>' + icon("file") + "</button>";
  const previewAction = preview.firstElementChild;
  field.after(preview);
  let visiblePreview = null;
  let previewTimer = 0;

  function previewSubject(element) {
    if (historyEvent || !(element instanceof Element)) return null;
    if (preview.contains(element)) return visiblePreview;
    const target = element.closest("[data-territory],.marker[data-place],.marker[data-landmark]");
    if (!target || !field.contains(target)) return null;
    if (target.hasAttribute("data-landmark")) {
      const site = Number(target.dataset.landmark);
      return { id: landmarks[site].region, site, node: smallNodes[site] };
    }
    const id = target.dataset.territory || target.dataset.place;
    return { id, node: nodes.get(id) };
  }

  function samePreview(a, b) {
    return !!a && !!b && a.id === b.id && a.site === b.site;
  }

  function hidePlacePreview() {
    clearTimeout(previewTimer);
    if (!visiblePreview) return;
    visiblePreview.node.classList.remove("over");
    visiblePreview.node.removeAttribute("aria-describedby");
    territories.get(visiblePreview.id)?.classList.remove("over");
    visiblePreview = null;
    preview.inert = true;
    preview.dataset.visible = "false";
    delete preview.dataset.place;
    delete preview.dataset.landmark;
    preview.setAttribute("aria-hidden", "true");
  }

  function positionPreview() {
    const subject = visiblePreview;
    if (!subject) return;
    const area = field.getBoundingClientRect();
    const label = subject.node.getBoundingClientRect();
    let ref = { left: label.left - area.left, right: label.right - area.left,
      top: label.top - area.top, bottom: label.bottom - area.top };
    if (label.right < area.left || label.left > area.right || label.bottom < area.top || label.top > area.bottom) {
      if (!subject.entry) return hidePlacePreview();
      const { x, y } = subject.entry;
      ref = { left: x - 4, right: x + 4, top: y - 4, bottom: y + 4 };
    }
    const width = preview.offsetWidth;
    const height = preview.offsetHeight;
    const gap = 7;
    const cx = (ref.left + ref.right) / 2, cy = (ref.top + ref.bottom) / 2;
    const candidates = [
      [ref.left, ref.bottom + gap], [ref.left, ref.top - height - gap],
      [ref.right + gap, cy - height / 2], [ref.left - width - gap, cy - height / 2],
      [cx - width / 2, ref.bottom + gap], [cx - width / 2, ref.top - height - gap],
    ];
    const obstacles = [ref];
    for (const el of document.querySelectorAll(".atlas-mast,.layer-tools,.navigation-tools,#chronometer .ct-launch,#chronometer[data-open=true] .ct-panel,#region-pin:not([hidden]) #pin-card")) {
      if (!el.getClientRects().length || getComputedStyle(el).visibility === "hidden") continue;
      const r = el.getBoundingClientRect();
      obstacles.push({ left: r.left - area.left, right: r.right - area.left,
        top: r.top - area.top, bottom: r.bottom - area.top });
    }
    if (subject.entry) {
      const { x, y } = subject.entry;
      obstacles.push({ left: x - 5, right: x + 5, top: y - 5, bottom: y + 5 });
    }
    let best, bestOverlap = Infinity;
    for (const [candidateX, candidateY] of candidates) {
      const x = Math.max(6, Math.min(area.width - width - 6, candidateX));
      const y = Math.max(6, Math.min(area.height - height - 6, candidateY));
      const overlap = obstacles.reduce((sum, r) => sum +
        Math.max(0, Math.min(x + width, r.right + 3) - Math.max(x, r.left - 3)) *
        Math.max(0, Math.min(y + height, r.bottom + 3) - Math.max(y, r.top - 3)), 0);
      if (overlap < bestOverlap) { bestOverlap = overlap; best = [x, y]; }
      if (!overlap) break;
    }
    const ratio = window.devicePixelRatio || 1;
    preview.style.left = Math.round(best[0] * ratio) / ratio + "px";
    preview.style.top = Math.round(best[1] * ratio) / ratio + "px";
  }

  function presentPreview(subject, entry) {
    if (!subject || historyEvent || relations.isOpen() || selected === subject.id || !drawer.hidden || !$("layers").hidden ||
      $("field-guide-dialog")?.open || subject.node.inert || subject.node.hidden || drag?.moved) {
      hidePlacePreview();
      return;
    }
    if (samePreview(visiblePreview, subject)) return;
    hidePlacePreview();
    const site = subject.site === undefined ? null : landmarks[subject.site];
    const relatedStory = site && stories[subject.id]?.find((s) => s.place.includes(site.name));
    const clue = site ? relatedStory?.title || byFilm.get(site.episode)?.shortTitle : lore[subject.id].clue;
    if (!clue) return;
    visiblePreview = { ...subject, entry };
    $("place-preview-text").textContent = clue;
    previewAction.setAttribute("aria-label", "查阅" + (site?.name || lore[subject.id].name) + "：" + clue);
    preview.dataset.place = subject.id;
    if (site) preview.dataset.landmark = subject.site;
    else delete preview.dataset.landmark;
    subject.node.setAttribute("aria-describedby", "place-preview-text");
    subject.node.classList.add("over");
    territories.get(subject.id)?.classList.add("over");
    positionPreview();
    if (!visiblePreview) return;
    preview.dataset.visible = "true";
    preview.inert = false;
    preview.setAttribute("aria-hidden", "false");
  }

  function enterPreview(event) {
    if (event.pointerType === "touch" || event.buttons) return;
    const subject = previewSubject(event.target);
    if (!subject || (event.type === "pointerover" && samePreview(subject, previewSubject(event.relatedTarget)))) return;
    clearTimeout(previewTimer);
    if (samePreview(visiblePreview, subject)) return;
    if (event.type === "focusin") {
      if (event.target.matches(":focus-visible")) presentPreview(subject);
      return;
    }
    const area = field.getBoundingClientRect();
    const entry = { x: event.clientX - area.left, y: event.clientY - area.top };
    previewTimer = setTimeout(() => presentPreview(subject, entry), 75);
  }

  function leavePreview(event) {
    if (event.pointerType === "touch" || !previewSubject(event.target)) return;
    const next = previewSubject(event.relatedTarget);
    if (next && (samePreview(next, visiblePreview) || samePreview(next, previewSubject(event.target)))) return;
    clearTimeout(previewTimer);
    previewTimer = setTimeout(hidePlacePreview, 155);
  }

  field.addEventListener("pointerover", enterPreview);
  field.addEventListener("pointerout", leavePreview);
  field.addEventListener("focusin", enterPreview);
  field.addEventListener("focusout", leavePreview);
  preview.addEventListener("pointerenter", () => clearTimeout(previewTimer));
  preview.addEventListener("pointerleave", leavePreview);
  preview.addEventListener("click", () => {
    if (!visiblePreview) return;
    const { id, site } = visiblePreview;
    hidePlacePreview();
    if (site !== undefined) inspectLandmark(site);
    else pick(id);
  });

  function paintMarkers() {
    marks.replaceChildren();
    for (const p of places) {
      if (p.path) {
        const shape = document.createElementNS("http://www.w3.org/2000/svg", "path");
        shape.setAttribute("d", p.path);
        shape.dataset.territory = p.id;
        shape.addEventListener("click", () => {
          if (!historyEvent && performance.now() >= suppressClick) pick(p.id);
        });
        $("territories").append(shape);
        territories.set(p.id, shape);
      }
      const b = document.createElement("button");
      b.className = "marker" + (special[p.id] ? " special" : "") + (p.kind === "nation" ? "" : " subtle");
      b.dataset.place = p.id;
      b.setAttribute("aria-label", "定位" + p.name);
      b.innerHTML =
        '<i class="node" aria-hidden="true"></i><span><strong>' +
        esc(p.name) +
        "</strong><small>" +
        esc(p.en) +
        "</small></span>";
      b.addEventListener("click", (ev) => {
        if (performance.now() < suppressClick) return;
        ev.stopPropagation();
        pick(p.id, b.classList.contains("edge-name"));
        if (ev.detail === 0 && !historyEvent && drawer.hidden && selected === p.id) {
          $("dossier-open").focus({ preventScroll: true });
        }
      });
      marks.append(b);
      measureLabels.observe(b);
      nodes.set(p.id, b);
    }
    landmarks.forEach((l, i) => {
      const b = document.createElement("button");
      b.className = "marker site-point";
      b.hidden = true;
      b.dataset.landmark = i;
      b.setAttribute("aria-label", "查阅" + l.name + "实地记录");
      b.innerHTML = '<i class="site-cross"></i><strong>' + esc(l.name) + "</strong>";
      b.onclick = () => {
        if (performance.now() >= suppressClick) inspectLandmark(i);
      };
      smallNodes.push(b);
      marks.append(b);
      measureLabels.observe(b);
    });
  }
  function inspectLandmark(i) {
    if (historyEvent) return;
    const l = landmarks[i];
    selectRegion(l.region);
    const z = Math.max(zoom, 1.7);
    glide(l.x - (w > 850 ? w * 0.12 : 0) / (base * z), l.y, z);
    openPanel("landmark", i);
  }
  function setMarkerVisibility(el, hidden) {
    if (el.dataset.filtered === String(hidden)) return;
    const first = el.dataset.filtered === undefined;
    el.dataset.filtered = String(hidden);
    el.getAnimations()
      .filter((a) => a.id === "layer-visibility")
      .forEach((a) => a.cancel());
    el.inert = hidden;
    if (first || reduce.matches || historyEvent) {
      el.hidden = hidden;
      return;
    }
    el.hidden = false;
    const animation = el.animate([{ opacity: hidden ? 1 : 0 }, { opacity: hidden ? 0 : 1 }], {
      duration: 145,
      easing: "ease-out",
    });
    animation.id = "layer-visibility";
    animation.onfinish = () => {
      el.hidden = hidden;
    };
  }
  function refreshLayers() {
    for (const p of places) {
      const marker = nodes.get(p.id);
      const onEraMap = eraPlaces.has(p.id);
      marker.classList.toggle("time-place", onEraMap);
      if (historyEvent) {
        setMarkerVisibility(marker, !onEraMap);
        continue;
      }
      const other = p.kind === "historic" || p.kind === "region";
      const off = other
        ? !$("show-past").checked
        : special[p.id]
          ? !$("show-film").checked
          : !$("show-minor").checked;
      setMarkerVisibility(marker, off && p.id !== selected);
    }
    smallNodes.forEach((el) =>
      setMarkerVisibility(el, !detailed || !$("show-minor").checked || !!historyEvent),
    );
  }
  function selectRegion(id, approaching = false) {
    if (!id && !historyEvent) relations.close(false);
    selected = id;
    selectedBounds = !historyEvent && territories.get(id)?.getBBox();
    const place = byPlace.get(id);
    hidePlacePreview();
    if (historyEvent) pin.show(place || wholeWorld, lore[id] || wholeWorld, historyEvent.image, historyEvent);
    else if (id) pin.show(place, lore[id], mapArt(id), null, approaching);
    else pin.hide();
    for (const [id, el] of nodes) {
      el.classList.toggle("active", id === selected);
      el.setAttribute("aria-pressed", String(id === selected));
    }
    for (const [id, el] of territories) el.classList.toggle("chosen", !historyEvent && id === selected);
    refreshLayers();
    draw();
  }
  function pick(id, flyTo = false) {
    if (!byPlace.has(id)) return;
    const linked = relations.isOpen() && relations.places().some(place => place.region === id);
    if (historyEvent) {
      if (eraPlaces.has(id)) openRelations(id, relations.chosen(), linked, {isolate:linked});
      return;
    }
    if (relations.isOpen()) {
      openRelations(id, relations.chosen(), flyTo || linked, {isolate:linked});
      return;
    }
    if (id === selected && !flyTo) {
      openPanel("region", id);
      return;
    }
    selectRegion(id, flyTo);
    writeFreeReadingLink();
    if (flyTo) {
      const p = byPlace.get(id);
      const z = Math.max(zoom, 1);
      glide(p.x, p.y, z);
    }
  }
  // At the portrait overview the ocean above and below the relief can carry six labels.
  // Keep their geographic endpoints in world space as the camera moves.
  const coastNames = new Map([
    ["columbia", [-1,-1]], ["sami", [0,-1]], ["ursus", [1,-1]],
    ["sargon", [-1,1]], ["iberia", [0,1]], ["aegir", [1,1]],
  ]);
  const coastLabels = new Map();
  let zoomBounds, toolsBottom;
  function positionCoastLabels(scale, scaleY) {
    coastLabels.clear();
    const available = w <= 620 && h >= w*1.44 && h >= 540 && !selected && !historyEvent && !relations.isOpen() &&
      scale*1460 <= w*1.055 && Math.abs(cx-800)*scale < w*.12 && Math.abs(cy-495)*scaleY < h*.075;
    const height = Math.min(82,w*.19);
    const space = Math.min(h*.284, 460*scaleY + height/2 + h*.068);
    // Read the actual safe-area insets once on resize. Keep both rows centred where possible.
    const clear = zoomBounds.top - (h/2 + space + height/2) - 10;
    const bottomWidth = clear < -14 ? zoomBounds.left : w;
    for (const [id,[column,bank]] of coastNames) {
      const marker = nodes.get(id);
      const visible = available && !marker.inert && !marker.hidden;
      marker.classList.toggle("edge-name",visible);
      if (!visible) continue;
      const p = byPlace.get(id);
      const bankWidth = bank > 0 ? bottomWidth : w;
      const outerX = Math.round(bankWidth*(.5+column*.301));
      marker.style.setProperty("--photo-width",Math.min(126,Math.round(bankWidth*.26))+"px");
      const row = bank < 0 ? Math.max(h/2-space,toolsBottom+10+height/2) :
        h/2 + space + (bottomWidth === w ? Math.min(0,clear) : 0);
      const outerY = Math.round(row - (column ? 0 : bank*15));
      const dx = (p.x-cx)*scale+w/2-outerX;
      const dy = (p.y-cy)*scaleY+h/2-outerY;
      marker.style.setProperty("--leader-length",Math.hypot(dx,dy)+"px");
      marker.style.setProperty("--leader-angle",Math.atan2(dy,dx)+"rad");
      marker.style.setProperty("--landscape","url("+mapArt(id)+")");
      marker.dataset.printSide = "edge";
      coastLabels.set(id,{x:outerX,y:outerY});
    }
  }
  const overviewWidth = p => Math.max(45, w<760 ? 19+p.name.length*13 : 23+p.name.length*14);
  function arrangeOverviewNames(scale, scaleY) {
    const occupied = [];
    // Measure in screen space. These are conservative bounds for one line of the CJK map face.
    // Cached button sizes can instead describe a folded dot or a bilingual, close-range label.
    const layout = (p, linked) => {
      const marker = nodes.get(p.id);
      if (coastLabels.has(p.id) || marker.hidden || marker.inert || marker.classList.contains("rel-linked") !== linked) return;
      const x = (p.x - cx) * scale + w / 2;
      const y = (p.y - cy) * scaleY + h / 2;
      const width = overviewWidth(p);
      let side = "dot";
      for (const direction of ["right", "left"]) {
        const left = direction === "right" ? x - 6 : x + 6 - width;
        const right = left + width;
        const blocked = left < 3 || right > w - 3 || y < 12 || y > h - 12 ||
          occupied.some(box => left < box.right + 4 && right > box.left - 4 && Math.abs(y - box.y) < 24);
        if (blocked && !linked) continue;
        occupied.push({left, right, y});
        side = direction;
        break;
      }
      if (marker.dataset.printSide !== side) marker.dataset.printSide = side;
    };
    if (relations.isOpen()) printOrder.forEach(place => layout(place, true));
    printOrder.forEach(place => layout(place, false));
  }
  function draw() {
    const scale = base * zoom;
    const scaleY = verticalBase * zoom;
    const ratio = window.devicePixelRatio || 1;
    const snap = (n) => Math.round(n * ratio) / ratio;
    // A bottom sheet can leave the visible half of the map above the camera's geometric centre.
    const framedGroup = eraPlaces.size>1 || (relations.isOpen() && atlas.classList.contains("cross-region"));
    const spareX=framedGroup ? w/(2*scale) : 0, spareY=framedGroup ? h/(2*scaleY) : 0;
    cx = Math.max(-spareX, Math.min(geo.width+spareX, cx));
    cy = Math.max(-spareY, Math.min(geo.height+spareY, cy));
    terrain.render({
      x: cx,
      y: cy,
      scale, scaleY,
      width: w,
      height: h,
      palette: historyEvent ? "history" : $("film-colors").checked ? "film" : "survey",
    });
    $("territories").setAttribute(
      "viewBox",
      [cx - w / (2 * scale), cy - h / (2 * scaleY), w / scale, h / scaleY].join(" "),
    );
    marks.classList.toggle("overview", zoom < 0.87);
    marks.classList.toggle("continental", scale < 0.48);
    const showDetails = zoom >= 1.42;
    marks.classList.toggle("close-scale", showDetails);
    if (detailed !== showDetails) {
      detailed = zoom >= 1.42;
      refreshLayers();
    }
    const arrangeNames = !historyEvent && scale < .70 && !showDetails;
    marks.classList.toggle("compact-names", arrangeNames);
    positionCoastLabels(scale,scaleY);
    if (arrangeNames) arrangeOverviewNames(scale, scaleY);
    const labelObstacles = [];
    const historicalArea=eraPlaces.size>1 ? historicalViewport() : null;
    let subjectPoint = null;
    function positionLabel(el, p, site) {
      const coast = !site && coastLabels.get(p.id);
      if (coast) {
        el.style.left = coast.x + "px";
        el.style.top = coast.y + "px";
        el.style.visibility = "";
        return;
      }
      const x = (p.x - cx) * scale + w / 2;
      const y = (p.y - cy) * scaleY + h / 2;
      const left = snap(x - (site ? 7 : 6));
      const top = snap(y + (site ? 11 : -17));
      el.style.left = left + "px";
      el.style.top = top + "px";
      const inFrame = x > -55 && x < w + 12 && y > -14 && y < h + 18;
      el.style.visibility = inFrame ? "" : "hidden";
      if (!site && p.id === selected) {
        subjectPoint = { x, y };
      }
      const shownLabel = historyEvent || (p.id !== selected && (site || !arrangeNames || el.dataset.printSide !== "dot"));
      if (selected && shownLabel && inFrame && !el.inert && !el.hidden && historicalArea) {
        const caption=el.querySelector("span");
        const measured=labelSizes.get(caption);
        const boxWidth=measured?.width || caption.offsetWidth, boxHeight=measured?.height || caption.offsetHeight;
        // Keep geographic vertices fixed. Move only the printed label to a clear side of the vertex.
        const candidates=[];
        for (const xOff of [8,-boxWidth-8]) for (const yOff of [-boxHeight/2,-boxHeight-8,8]) {
          const l=x+xOff,t=y+yOff,r=l+boxWidth,b=t+boxHeight;
          const outside=Math.max(0,historicalArea.left-l)+Math.max(0,r-historicalArea.right)+
            Math.max(0,historicalArea.top-t)+Math.max(0,b-historicalArea.bottom);
          const overlap=labelObstacles.reduce((n,o)=>n+Math.max(0,Math.min(r,o.right+3)-Math.max(l,o.left-3))*
            Math.max(0,Math.min(b,o.bottom+3)-Math.max(t,o.top-3)),0);
          candidates.push({left:l,top:t,right:r,bottom:b,weight:3,score:outside*120+overlap+(xOff<0?2:0)+Math.abs(yOff+boxHeight/2)*.2});
        }
        candidates.sort((a,b)=>a.score-b.score);
        const best=candidates[0];
        caption.style.left=snap(best.left-left)+"px";
        caption.style.top=snap(best.top-top)+"px";
        labelObstacles.push(best);
      } else if (selected && shownLabel && inFrame && !el.inert && !el.hidden) {
        // The previous frame may still have measured a large photo or a folded dot.
        // Use the same bounds as the name layout from the first frame of a selection.
        const measured = arrangeNames && !site ? {width:overviewWidth(p),height:34} : labelSizes.get(el);
        const width = measured?.width || (site ? 15 : 20) + p.name.length * 16;
        const labelLeft = arrangeNames && el.dataset.printSide === "left" ? left + 12 - width : left;
        const right = labelLeft + width;
        const bottom = top + (measured?.height || (site ? 20 : 34));
        const weight = historyEvent ? 3 : 1;
        if (right > 0 && bottom > 0 && labelLeft < w && top < h) {
          labelObstacles.push({ left:labelLeft, top, right, bottom, weight });
        }
      }
    }
    const displayedPlaces = historyEvent ? eraPlaces.values() : places;
    for (const p of displayedPlaces) positionLabel(nodes.get(p.id), p, false);
    for (const [id, {button, line}] of eraRegions) {
      const region = byPlace.get(id), city = eraPlaces.get(id);
      const x = snap((region.x - cx) * scale + w / 2);
      const y = snap((region.y - cy) * scaleY + h / 2);
      button.style.left = x + "px";
      button.style.top = y + "px";
      line.setAttribute("x1", snap((city.x - cx) * scale + w / 2));
      line.setAttribute("y1", snap((city.y - cy) * scaleY + h / 2));
      line.setAttribute("x2", x);
      line.setAttribute("y2", y);
      const {width = 74, height = 40} = labelSizes.get(button) || {};
      labelObstacles.push({left:x-width/2, right:x+width/2, top:y-height, bottom:y, weight:3});
    }
    if (!historyEvent && detailed) landmarks.forEach((l, i) => positionLabel(smallNodes[i], l, true));
    if (eventLinks.size && !relations.isOpen()) {
      // This is a shared card hinge. The spokes encode association, not a journey between sites.
      const points=[...eventLinks.keys()].map(id=>{
        const p=eraPlaces.get(id);
        return {x:snap((p.x-cx)*scale+w/2),y:snap((p.y-cy)*scaleY+h/2)};
      });
      const centre=points.reduce((a,p)=>({x:a.x+p.x/points.length,y:a.y+p.y/points.length}),{x:0,y:0});
      // On a narrow field the card sits beyond the top row of labels, leaving both coasts exposed.
      const originY=w<760 ? Math.min(...points.map(p=>p.y)) : centre.y;
      const joint=pin.position(centre.x,originY,w,h,labelObstacles);
      let i=0;
      for (const path of eventLinks.values()) {
        const p=points[i++];
        if (joint) path.setAttribute("d","M"+p.x+" "+p.y+"L"+joint.x+" "+joint.y);
        else path.removeAttribute("d");
      }
    }
    else if (subjectPoint) {
      const area = selectedBounds && !historyEvent && {
        left:(selectedBounds.x-cx)*scale+w/2, right:(selectedBounds.x+selectedBounds.width-cx)*scale+w/2,
        top:(selectedBounds.y-cy)*scaleY+h/2, bottom:(selectedBounds.y+selectedBounds.height-cy)*scaleY+h/2,
        weight:.12
      };
      pin.position(subjectPoint.x, subjectPoint.y, w, h, labelObstacles, area);
    }
    else if (historyEvent) pin.position(w / 2, h / 2, w, h);
    if (visiblePreview) positionPreview();
    relations.layout();
    const percent = 100 / nominalZoom();
    const value = Math.round(zoom * percent);
    if (dial.textContent !== value+"%") {
      dial.textContent = value+"%";
      dial.setAttribute("aria-valuenow",value);
      dial.setAttribute("aria-valuetext",dial.textContent);
    }
    dial.setAttribute("aria-valuemin",Math.round(minimumZoom()*percent));
    dial.setAttribute("aria-valuemax",Math.round(3.4*percent));
    $("zoom-in").disabled = zoom >= 3.39;
    $("zoom-out").disabled = zoom <= minimumZoom() + 0.005;
  }
  let zoomMotion = null, nativePinch = null, filmLanding = null;
  function stopCamera() {
    filmLanding?.cancel();
    filmLanding = null;
    cancelAnimationFrame(anim);
    anim = 0;
    zoomMotion = null;
    nativePinch = null;
  }
  function glide(x, y, z, milliseconds = 360) {
    hidePlacePreview();
    stopCamera();
    const from = [cx, cy, zoom],
      start = performance.now(),
      duration = reduce.matches ? 0 : milliseconds;
    const step = (t) => {
      const u = duration ? Math.min(1, (t - start) / duration) : 1;
      const ease = 1 - (1 - u) ** 3;
      cx = from[0] + (x - from[0]) * ease;
      cy = from[1] + (y - from[1]) * ease;
      zoom = from[2] + (z - from[2]) * ease;
      draw();
      anim = u < 1 ? requestAnimationFrame(step) : 0;
    };
    anim = requestAnimationFrame(step);
  }
  function openingView() {
    const aspect = w / h;
    const wide = Math.max(0, Math.min(1, (aspect - 1.80) / .35));
    // The printable mainland inside the 1600-unit survey plate spans about 1460 × 910.
    const fit = Math.min(w * .94 / (1460 * base), h * (.91 - wide * .08) / (910 * verticalBase));
    return {
      x:800, y:w <= 700 && aspect < 1 ? 495 : 507 + 25 * wide,
      zoom:w <= 700 ? fit : 1 + (fit - 1) * wide
    };
  }
  function atOpeningView() {
    const view = openingView();
    return Math.abs(cx - view.x) < .001 && Math.abs(cy - view.y) < .001 && Math.abs(zoom - view.zoom) < .00001;
  }
  function minimumZoom() {
    return Math.min(0.68, Math.min(w / (base * geo.width), h / (verticalBase * geo.height)) * 0.92);
  }
  function clearEraRegions() {
    for (const id of eraPlaces.keys()) {
      const label=nodes.get(id).querySelector("span");
      measureLabels.unobserve(label);
      label.style.removeProperty("left");
      label.style.removeProperty("top");
      label.querySelector("small").classList.remove("era-role");
      const marker=nodes.get(id);
      marker.removeAttribute("aria-description");
      marker.classList.remove("era-independent");
    }
    eventLinks.clear();
    $("era-event-links").replaceChildren();
    $("atlas").classList.remove("era-group","era-branches","era-sites");
    for (const {button, line} of eraRegions.values()) {
      measureLabels.unobserve(button);
      button.remove();
      line.remove();
    }
    eraRegions.clear();
  }
  function connectEraRegion(id, regionName, placeName) {
    $("atlas").classList.add("era-sites");
    const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
    $("era-geography").append(line);
    const button = document.createElement("button");
    button.type = "button";
    button.className = "era-region";
    button.textContent = regionName;
    button.setAttribute("aria-label", regionName + "地区，查阅" + placeName + "的当期记录");
    button.title = regionName + " · 地区示位";
    button.addEventListener("click", () => {
      if (performance.now() >= suppressClick) pick(id);
    });
    marks.append(button);
    measureLabels.observe(button);
    eraRegions.set(id, {button, line});
  }
  function showHistoricalEvent(event) {
    if (!exploration) exploration = { cx, cy, zoom, selected, overview:atOpeningView(), graph:relations.isOpen(),
      record:relations.chosen(), graphRegion:relations.region() };
    if (historyEvent?.id !== event.id) historicalQuery = "";
    historyEvent = event;
    setModeTools(true);
    $("atlas").classList.remove("history-card-folded");
    const scope = window.ATLAS_HISTORY_SCOPE;
    const entry = scope.forEvent(event.id);
    const {regionNames,eventRegionIds} = entry;
    clearEraRegions();
    eraPlaces.clear();
    field.querySelector(".palette-fade")?.remove();
    $("atlas").classList.add("in-history");
    const group=entry.allowedRegionIds.length>1;
    $("atlas").classList.toggle("era-group",group);
    $("atlas").classList.toggle("era-branches",eventRegionIds.length>1);
    for (const id of scope.allowedRegionIds(event.id)) {
      if (!byPlace.has(id)) continue;
      const marker = nodes.get(id);
      const name = scope.placeLabel(event.id, id);
      const point = scope.placePoint(event.id, id);
      const regionName = regionNames[id];
      const hasContext = regionName && regionName !== name;
      eraPlaces.set(id, { ...byPlace.get(id), ...point, name });
      marker.querySelector("strong").textContent = name;
      const site=scope.siteFor?.(event.id,id);
      const primary=eventRegionIds.includes(id);
      const role=primary ? entry.roles?.[id] || site?.role || "" : "同年独立场记";
      const showRole=group || (point && site) || !["发生于","场记地点"].includes(role);
      const displayedRole=showRole ? (site && point ? role.replace(/发生于$/,"") : role) : "";
      const date=point && site?.siteDate && !displayedRole.includes(site.siteDate) ? site.siteDate : "";
      const small=marker.querySelector("small");
      small.textContent=[hasContext && !point ? regionName+" · 地区示位" : "",date,displayedRole].filter(Boolean).join(" · ");
      small.classList.toggle("era-role",!!displayedRole);
      marker.classList.toggle("era-independent",!primary);
      if (small.textContent) marker.setAttribute("aria-description",small.textContent);
      if (group) measureLabels.observe(marker.querySelector("span"));
      if (eventRegionIds.length>1 && primary) {
        const path=document.createElementNS("http://www.w3.org/2000/svg","path");
        path.dataset.eventPlace=id;
        path.setAttribute("pathLength","1");
        $("era-event-links").append(path);
        eventLinks.set(id,path);
      }
      marker.setAttribute("aria-label", "查阅" + (hasContext ? regionName + " · " : "") + name + "的当期记录");
      marker.title = scope.locationPrecision(event.id, id);
      if (point && hasContext) connectEraRegion(id, regionName, name);
    }
    const subjects = geographicExtent([...eraPlaces.values()]);
    selectRegion(subjects[0]?.id || null);
    if (relations.isOpen()) relations.open(null,event);
    const primary = subjects[0] || wholeWorld;
    let x = primary.x,
      y = primary.y,
      z = 1.27;
    if (subjects.length > 1) {
      const xs = subjects.map((p) => p.x),
        ys = subjects.map((p) => p.y);
      const x0 = Math.min(...xs),
        x1 = Math.max(...xs),
        y0 = Math.min(...ys),
        y1 = Math.max(...ys);
      x = (x0 + x1) / 2;
      y = (y0 + y1) / 2;
      z = Math.min(z, (w * 0.61) / (base * Math.max(1, x1 - x0)), (h * 0.47) / (verticalBase * Math.max(1, y1 - y0)));
    }
    if (!subjects.length) z = Math.min(w / (base * geo.width), h / (verticalBase * geo.height)) * .96;
    if (relations.isOpen() && relations.places().length) framePlaces(relations.places());
    else if (eraPlaces.size>1) frameHistoricalGroup(subjects);
    else glide(x, y + (!subjects.length ? 0 : 14) / (verticalBase * z), Math.max(minimumZoom(), Math.min(1.45, z)));
  }
  function leaveHistory() {
    historyEvent = null;
    historicalQuery = "";
    setModeTools(false);
    clearEraRegions();
    eraPlaces.clear();
    for (const p of places) {
      const marker = nodes.get(p.id);
      marker.querySelector("strong").textContent = p.name;
      marker.querySelector("small").textContent = p.en;
      marker.setAttribute("aria-label", "定位" + p.name);
      marker.removeAttribute("title");
    }
    $("atlas").classList.remove("in-history", "history-card-folded");
    const old = exploration;
    exploration = null;
    relations.close(false);
    selectRegion(old?.selected || null);
    if (old?.graph) relations.open(old.graphRegion,null,old.record);
    if (old?.overview) {
      const view = openingView();
      glide(view.x, view.y, view.zoom);
    } else if (old) glide(old.cx, old.cy, old.zoom);
  }
  function resize(paint = true) {
    const first = w === 1;
    const changed = w !== field.clientWidth || h !== field.clientHeight;
    const frameOverview = first || (changed && !historyEvent && !selected && !anim && atOpeningView());
    w = field.clientWidth;
    h = field.clientHeight;
    zoomBounds = document.querySelector(".zoom-group").getBoundingClientRect();
    toolsBottom = document.querySelector(".atlas-mast").getBoundingClientRect().bottom;
    const obliquity = w <= 700 && w < h ? .87 : Math.max(.60, .79 - Math.max(0, w / h - 1.78) * .37);
    base = w > 700 ? Math.min(w / 1540, h / 920) : Math.max(.71, Math.min(.95, h / 900));
    verticalBase = base * obliquity;
    if (frameOverview) ({ x:cx, y:cy, zoom } = openingView());
    if (selected || historyEvent) pin.measure();
    if (paint) draw();
    if (changed && (eraRegions.size || eraPlaces.size>1) && relations.isOpen()) framePlaces(relations.places());
    else if (changed && eraPlaces.size>1) frameHistoricalGroup(geographicExtent([...eraPlaces.values()]));
  }
  function clearSelection() {
    selectRegion(null);
    writeFreeReadingLink();
  }
  function home() {
    if (historyEvent) {
      showHistoricalEvent(historyEvent);
      return;
    }
    relations.close(false);
    clearSelection();
    const view = openingView();
    glide(view.x, view.y, view.zoom);
    toggleLayers(false);
  }
  function setModeTools(historical) {
    for (const id of ["film-nav", "field-guide-nav"]) $(id).hidden = historical;
    document.querySelector(".layer-tools").hidden = historical;
    if (historical && !$("layers").hidden) toggleLayers(false);
    const label = historical ? "搜索当前时段" : "搜索档案";
    $("search-open").setAttribute("aria-label", label);
    $("search-open").title = label + "（/）";
    $("map-nav").title = historical ? "复位当前时段视野" : "返回泰拉全图";
    $("map-nav").setAttribute("aria-label", historical ? "复位当前时段视野" : "泰拉地图集，返回全图");
  }
  const boundZoom = z => Math.max(minimumZoom(), Math.min(3.4, z));
  function worldAt(x, y) {
    return {x:cx + (x-w/2)/(base*zoom), y:cy + (y-h/2)/(verticalBase*zoom)};
  }
  function placeAt(anchor, x, y, z) {
    zoom = z;
    cx = anchor.x - (x-w/2)/(base*z);
    cy = anchor.y - (y-h/2)/(verticalBase*z);
  }
  // Interpolate scale, then project the anchor. Interpolating the camera centre
  // independently would let the ground slide off the cursor between endpoints.
  function advanceZoom(now) {
    const motion = zoomMotion;
    const dt = Math.max(1, now-motion.time);
    const gap = Math.log(motion.target/zoom);
    const remaining = reduce.matches ? 0 : gap*Math.exp(-dt/38);
    const settled = Math.abs(remaining) < .0005;
    placeAt(motion.anchor,motion.x,motion.y,settled ? motion.target : motion.target/Math.exp(remaining));
    motion.time=now;
    draw();
    if (settled) { zoomMotion=null; anim=0; }
    else anim=requestAnimationFrame(advanceZoom);
  }
  function magnifySelection(factor, direct = false) {
    const target = relations.region() || (eraPlaces.size > 1 ? null : selected);
    const point = projectPlace(target);
    if (point && point.x >= 0 && point.y >= 0 && point.x <= w && point.y <= h) {
      magnify(factor, point.x, point.y, direct);
    } else magnify(factor, w/2, h/2, direct);
  }
  function magnify(factor, x, y, direct = false) {
    if (!Number.isFinite(factor) || factor <= 0 || factor === 1 || fingers.size) return;
    hidePlacePreview();
    if (direct) {
      // A trackpad reports the pinch itself. Easing it again makes the terrain coast after release.
      stopCamera();
      placeAt(worldAt(x,y), x, y, boundZoom(zoom * factor));
      scheduleGestureDraw();
      return;
    }
    if (!zoomMotion) {
      stopCamera();
      zoomMotion={target:zoom, time:performance.now()-8};
    }
    const motion=zoomMotion;
    const reversing=(motion.target-zoom)*(factor-1)<0;
    motion.target=boundZoom((reversing ? zoom : motion.target)*factor);
    motion.anchor=worldAt(x,y);
    motion.x=x;
    motion.y=y;
    if (reduce.matches) {
      cancelAnimationFrame(anim);
      advanceZoom(performance.now());
    } else if (!anim) anim=requestAnimationFrame(advanceZoom);
  }
  const fingers = new Map();
  let drag = null,
    suppressClick = 0,
    velocity = { x: 0, y: 0, t: 0 };
  let pinch = null, gestureBounds, panFrame = 0;
  const atlas = $("atlas");
  function scheduleGestureDraw() {
    if (!panFrame) panFrame=requestAnimationFrame(()=>{
      panFrame=0;
      // Both contacts report separately. Only the span displayed in this frame
      // should become the reference for reversing at a zoom limit.
      const active = pinch || nativePinch;
      if (active?.limitedSpan) {
        active.span = active.limitedSpan;
        active.z = zoom;
        active.limitedSpan = 0;
      }
      draw();
    });
  }
  function contacts() {
    const [a,b]=fingers.values();
    if (!b) return {x:a.x, y:a.y};
    return {x:(a.x+b.x)/2,y:(a.y+b.y)/2,span:Math.max(1,Math.hypot(b.x-a.x,b.y-a.y))};
  }
  function pinchFrom(x,y,span) {
    return {anchor:worldAt(x,y),span,z:zoom};
  }
  function updatePinch(state,x,y,span) {
    const requested=state.z*span/state.span;
    placeAt(state.anchor,x,y,boundZoom(requested));
    state.limitedSpan = zoom === requested ? 0 : span;
    scheduleGestureDraw();
  }
  function isMapSurface(target) {
    return field.contains(target) || !!target.closest("#region-pin,#place-preview");
  }
  atlas.addEventListener("pointerdown", (e) => {
    if (e.button !== 0 || (!field.contains(e.target) &&
        !(e.pointerType === "touch" && e.target.closest("#region-pin,#place-preview")))) return;
    if (fingers.size || !preview.contains(e.target)) hidePlacePreview();
    stopCamera();
    if (!fingers.size) {
      gestureBounds=field.getBoundingClientRect();
      suppressClick=0;
    }
    fingers.set(e.pointerId, {x:e.clientX-gestureBounds.left,y:e.clientY-gestureBounds.top});
    velocity = { x: 0, y: 0, t: performance.now() };
    const mid=contacts();
    drag = {...mid, moved:fingers.size>1, downX:mid.x, downY:mid.y};
    if (fingers.size > 1) {
      pinch=pinchFrom(mid.x,mid.y,mid.span);
      field.classList.add("is-dragging");
      suppressClick = performance.now() + 500;
      for (const id of fingers.keys()) field.setPointerCapture(id);
    }
  });
  window.addEventListener("pointermove", (e) => {
    if (!fingers.has(e.pointerId)) return;
    if (e.pointerType === "mouse" && !(e.buttons & 1)) return endGesture(e);
    fingers.set(e.pointerId, {x:e.clientX-gestureBounds.left,y:e.clientY-gestureBounds.top});
    const mid=contacts();
    if (pinch) {
      updatePinch(pinch,mid.x,mid.y,mid.span);
      return;
    }
    if (!drag.moved && Math.hypot(mid.x - drag.downX, mid.y - drag.downY) > 4) drag.moved = true;
    if (drag.moved) {
      if (visiblePreview) hidePlacePreview();
      field.setPointerCapture(e.pointerId);
      const dx = (mid.x - drag.x) / (base * zoom),
        dy = (mid.y - drag.y) / (verticalBase * zoom);
      const now = performance.now(),
        dt = Math.max(12, now - velocity.t);
      velocity = { x: -dx / dt, y: -dy / dt, t: now };
      cx -= dx;
      cy -= dy;
      scheduleGestureDraw();
      field.classList.add("is-dragging");
      suppressClick = performance.now() + 300;
    }
    drag.x = mid.x;
    drag.y = mid.y;
  });
  function endGesture(e) {
    if (!fingers.has(e.pointerId)) return;
    const wasPinch=!!pinch;
    fingers.delete(e.pointerId);
    pinch=null;
    if (wasPinch) velocity={x:0,y:0,t:0};
    if (!fingers.size) {
      if (drag?.moved) suppressClick=performance.now()+300;
      if (drag?.moved && e.type === "pointerup" && !reduce.matches && velocity.t && performance.now() - velocity.t < 90) {
        const coast = (n) => Math.max(-140, Math.min(140, n * 84));
        glide(cx + coast(velocity.x), cy + coast(velocity.y), zoom);
      }
      drag = null;
      field.classList.remove("is-dragging");
    } else {
      const mid = contacts();
      drag = { ...mid, moved: true, downX: mid.x, downY: mid.y };
      if (fingers.size>1) pinch=pinchFrom(mid.x,mid.y,mid.span);
    }
  }
  window.addEventListener("pointerup", endGesture);
  window.addEventListener("pointercancel", endGesture);
  field.addEventListener("lostpointercapture", e=>{
    if (e.target===field && !field.hasPointerCapture(e.pointerId)) endGesture(e);
  });
  window.addEventListener("blur",()=>{
    nativePinch=null;
    if (!fingers.size) return;
    fingers.clear();
    pinch=null;
    drag=null;
    field.classList.remove("is-dragging");
  });
  // WebKit on a Mac can report cumulative magnification without touch pointers.
  // On a touchscreen the pointer pair already owns the same gesture.
  atlas.addEventListener("gesturestart",e=>{
    if (!isMapSurface(e.target)) return;
    e.preventDefault();
    if (fingers.size) return;
    hidePlacePreview();
    stopCamera();
    gestureBounds=field.getBoundingClientRect();
    nativePinch=pinchFrom(e.clientX-gestureBounds.left,e.clientY-gestureBounds.top,e.scale || 1);
  },{passive:false});
  atlas.addEventListener("gesturechange",e=>{
    if (!nativePinch || !(e.scale>0)) return;
    e.preventDefault();
    updatePinch(nativePinch,e.clientX-gestureBounds.left,e.clientY-gestureBounds.top,e.scale);
  },{passive:false});
  window.addEventListener("gestureend",e=>{
    if (nativePinch) { e.preventDefault(); nativePinch=null; }
  },{passive:false});
  atlas.addEventListener(
    "wheel",
    (e) => {
      if (!isMapSurface(e.target)) return;
      e.preventDefault();
      if (nativePinch) return;
      const r = field.getBoundingClientRect();
      const unit=e.deltaMode===1 ? 16 : e.deltaMode===2 ? r.height : 1;
      // Precision pinch-wheel deltas are much smaller than a mouse-wheel notch.
      const sensitivity=e.ctrlKey ? .009 : .00155;
      const step=Math.max(-.36,Math.min(.36,-e.deltaY*unit*sensitivity));
      magnify(
        Math.exp(step),
        e.clientX - r.left,
        e.clientY - r.top,
        e.ctrlKey && e.deltaMode === 0 && Math.abs(step) < .36,
      );
    },
    { passive: false },
  );
  field.addEventListener("dblclick", (e) => {
    if (!e.target.closest(".marker,[data-territory]")) {
      const r = field.getBoundingClientRect();
      magnify(1.4, e.clientX - r.left, e.clientY - r.top);
    }
  });
  $("zoom-in").onclick = () => magnifySelection(1.25);
  $("zoom-out").onclick = () => magnifySelection(0.8);
  $("reset").onclick = home;

  const dial = $("scale");
  const nominalZoom = () => historyEvent ? 1 : openingView().zoom;
  let dialY = null;
  dial.addEventListener("pointerdown", event => {
    if (event.button || dialY !== null || fingers.size) return;
    stopCamera();
    dial.setPointerCapture(event.pointerId);
    dialY = event.clientY;
  });
  dial.addEventListener("pointermove", event => {
    if (dialY === null || !dial.hasPointerCapture(event.pointerId)) return;
    magnifySelection(Math.exp((dialY-event.clientY)/155),true);
    dialY = event.clientY;
  });
  dial.addEventListener("lostpointercapture", () => { dialY = null; });
  dial.addEventListener("dblclick", () => magnifySelection(nominalZoom()/zoom));
  dial.addEventListener("keydown", event => {
    const targets = {ArrowUp:1.05,ArrowDown:1/1.05,PageUp:1.25,PageDown:.8,
      Home:minimumZoom()/zoom, End:3.4/zoom, Enter:nominalZoom()/zoom};
    if (!Object.hasOwn(targets,event.key)) return;
    event.stopPropagation();
    event.preventDefault();
    magnifySelection(targets[event.key]);
  });

  function filmRow(f) {
    return (
      '<button class="row" data-episode="' +
      f.id +
      '"><span class="row-number">P' +
      code(f.id) +
      '</span><img src="' +
      still(f.id) +
      '" alt="" loading="lazy"><span><strong>' +
      esc(f.shortTitle || f.title) +
      "</strong><small>" +
      clock(f.duration) +
      "　" +
      (f.id >= 16 ? "中文配音" : f.id >= 2 && f.id <= 4 ? "日语配音" : "影像资料") +
      "</small></span></button>"
    );
  }
  function placeButton(id) {
    return (
      '<button class="pill" data-locate="' + esc(id) + '">' + icon("pin") + esc(lore[id].name) + "</button>"
    );
  }
  function title(label, name, en = "") {
    return (
      '<div class="panel-label">' +
      esc(label) +
      '</div><h2 id="drawer-title" class="panel-title">' +
      esc(name) +
      "</h2>" +
      (en ? '<div class="panel-en">' + esc(en) + "</div>" : "")
    );
  }
  function sources(items) {
    return items
      .map(
        (s) =>
          '<a class="source" target="_blank" rel="noopener noreferrer" href="' +
          esc(s.url) +
          '">' +
          esc(s.title) +
          "</a>",
      )
      .join("");
  }
  function filmIds(id) {
    return [
      ...new Set([
        ...(lore[id].videos || []),
        ...films.filter((f) => f.places?.some((n) => n === id || n === lore[id].name)).map((f) => f.id),
      ]),
    ].filter((n) => byFilm.has(n));
  }
  function region(id) {
    const l = lore[id],
      part = photos[id]?.[0] || special[id],
      sec = photos[id]?.[1];
    const point = byPlace.get(id),
      ids = filmIds(id);
    return (
      title("地区档案　/　REGION FILE", l.name, l.en + "　/　" + l.subtitle) +
      '<img class="panel-hero" src="' +
      mapArt(id) +
      '" alt="' +
      esc(l.name) +
      '档案配图">' +
      (part
        ? '<a class="ref-caption" target="_blank" rel="noopener" href="' +
          timedLink(byFilm.get(part), sec) +
          '">影像出处 · P' +
          code(part) +
          (sec ? " / " + clock(sec) : "") +
          "</a>"
        : "") +
      (id === "lungmen"
        ? '<a class="main-link" data-field-guide href="field-guide/places/lungmen/index.html">查看龙门滨水沙盘</a>'
        : "") +
      '<p class="lead">' +
      esc(l.summary) +
      "</p>" +
      (point.note ? '<p class="help-copy">' + esc(point.note) + "</p>" : "") +
      (ids.length ? '<h3 class="panel-group">选读影像</h3>' + filmRow(byFilm.get(ids[0])) : "") +
      l.sections
        .map(
          (s) =>
            '<section class="panel-section"><h3>' +
            esc(s.title) +
            "</h3><p>" +
            esc(s.text) +
            "</p></section>",
        )
        .join("") +
      storySection(id) +
      chronologicalLinks(id) +
      (ids.length > 1
        ? '<h3 class="panel-group">更多相关影像</h3>' +
          ids
            .slice(1)
            .map((n) => filmRow(byFilm.get(n)))
            .join("")
        : "") +
      (landmarks.some((m) => m.region === id)
        ? '<h3 class="panel-group">地图上的实地记录</h3>' +
          landmarks
            .map((m, i) =>
              m.region === id
                ? '<button class="pill" data-site="' + i + '">' + icon("pin") + esc(m.name) + "</button>"
                : "",
            )
            .join("")
        : "") +
      (l.related?.some((i) => byPlace.has(i))
        ? '<h3 class="panel-group">沿地图继续探索</h3>' +
          l.related
            .filter((i) => byPlace.has(i))
            .map(placeButton)
            .join("")
        : "") +
      '<h3 class="panel-group">资料出处</h3>' +
      sources([...(l.source || []), ...(point.source ? [point.source] : [])])
    );
  }
  function storySection(id) {
    const records = stories[id] || [];
    if (!records.length) return "";
    return (
      '<h3 class="panel-group">关联剧情</h3>' +
      records
        .map(
          (s) =>
            '<section class="chapter"><div class="panel-label">' +
            esc(s.place) +
            " · " +
            esc(s.relation) +
            "</div><h3>" +
            esc(s.title) +
            "</h3><p>" +
            esc(window.ATLAS_ORIGINAL_SOURCES.byId(s.id)?.correctedSummary || s.summary) +
            "</p>" +
            window.ATLAS_ORIGINAL_SOURCES.renderStory(s.id) +
            "</section>",
        )
        .join("")
    );
  }
  function chronologicalLinks(id) {
    const records = events.filter((e) => e.regions.includes(id));
    if (!records.length) return "";
    return (
      '<h3 class="panel-group">在时间轴中查看</h3>' +
      records
        .map(
          (e) =>
            '<button class="row" data-chronicle="' +
            esc(e.id) +
            '"><span class="row-number">' +
            esc(e.date) +
            "</span><strong>" +
            esc(e.title) +
            "</strong></button>",
        )
        .join("")
    );
  }
  function periodSearch(q) {
    const scope = window.ATLAS_HISTORY_SCOPE.forEvent(historyEvent.id);
    const term = normalize(q.trim());
    const inRecord = r => normalize([r.title, r.date, r.summary, r.source.title].join(" ")).includes(term);
    const primary = scope.records[0];
    const eventMatch = inRecord(primary)
      ? '<button class="row" data-era-event><span class="row-number">' + esc(scope.date) +
        '</span><strong>' + esc(primary.title) + '</strong></button>' : "";
    const areas = scope.allowedRegionIds.filter(id => normalize([scope.regionNames[id],scope.placeLabels[id]].join(" ")).includes(term) ||
      scope.records.some(r => r.regionIds.includes(id) && inRecord(r)));
    return eventMatch + areas.map(id => '<button class="row" data-era-place="' + esc(id) +
      '"><span><strong>' + esc([...new Set([scope.regionNames[id],scope.placeLabels[id]].filter(Boolean))].join(" · ")) + '</strong><small>' +
      esc(window.ATLAS_HISTORY_SCOPE.recordsFor(historyEvent.id, id)[0].title) + '</small></span></button>'
    ).join("") || '<p class="no-results">这个时段暂无匹配记录。</p>';
  }
  function landmark(i) {
    const l = landmarks[i],
      f = byFilm.get(l.episode);
    return (
      title("实地记录　/　FIELD NOTE", l.name, l.en) +
      '<p class="lead">' +
      esc(l.summary) +
      "</p>" +
      '<p class="help-copy">所属地区　' +
      esc(lore[l.region].name) +
      "</p>" +
      '<a class="main-link" target="_blank" rel="noopener" href="' +
      timedLink(f, l.time) +
      '">' +
      icon("play") +
      " 原片定位 · P" +
      code(l.episode) +
      " / " +
      clock(l.time) +
      "</a>" +
      filmRow(f) +
      '<button class="pill" data-region="' +
      esc(l.region) +
      '">' +
      icon("file") +
      " 查阅" +
      esc(lore[l.region].name) +
      "档案</button>" +
      '<h3 class="panel-group">资料出处</h3>' +
      sources([l.source, ...(l.positionSource ? [l.positionSource] : [])])
    );
  }
  function filmMapSequence(id) {
    const frames = events.filter(event => event.episode === id && event.image && Number.isFinite(event.time));
    if (!frames.length) return "";
    frames.sort((a,b) => a.time - b.time);
    return '<h3 class="panel-group" id="film-map-heading">沿原片进入历史地图</h3>' +
      '<div class="film-map-sequence" role="group" aria-labelledby="film-map-heading">' +
      frames.map(event => '<button type="button" data-chronicle="'+esc(event.id)+'">' +
        '<img loading="lazy" src="'+esc(event.image)+'" alt="">' +
        '<span class="film-map-time">'+clock(event.time)+'</span>' +
        '<small>'+esc(event.date)+'</small><strong>'+esc(event.title)+'</strong></button>').join("") +
      '</div>';
  }
  function chapterFrame(p) {
    const stamp=clock(photos[p.id][1]);
    return '<button type="button" class="chapter-frame" data-frame-place="'+esc(p.id)+
      '" aria-label="在地图上定位'+esc(p.name)+' · 原片 '+stamp+'"><img loading="lazy" src="'+mapArt(p.id)+
      '" alt=""><span aria-hidden="true">'+icon("pin")+stamp+'</span></button>';
  }
  function episode(id) {
    const f = byFilm.get(id),
      other = edition[id];
    const mentions = (c,p) => c.title.includes(p.name) || c.text.includes(p.name);
    const linked = places.filter(p => f.places?.some(n => n === p.id || n === p.name) ||
      (lore[p.id].videos?.includes(id) && f.chapters.some(c => mentions(c,p))));
    // Each frame has an existing cut time and part number. Dubs retain their own timing.
    const printed = f.chapters.map((c,i) => linked.filter(p => {
      const frame=photos[p.id];
      return frame?.[0] === id && frame[1] >= c.time && frame[1] < (f.chapters[i+1]?.time ?? f.duration) && mentions(c,p);
    }));
    const anchored = new Set(printed.flat());
    const sequence = filmMapSequence(id);
    const locations = linked.filter(p => !anchored.has(p)).map(p => placeButton(p.id)).join("");
    return (
      title("影像档案　/　P" + code(id), f.shortTitle || f.title, clock(f.duration) + "　/　" + f.title) +
      '<div id="film-stage"><button class="film-stage-button" data-play-film="' +
      id +
      '" aria-label="在地图内播放原片"><img class="panel-hero" src="' +
      still(id) +
      '" alt="影像选帧"><span>' +
      icon("play") +
      ' 浮层播放</span></button></div><p class="lead">' +
      esc(f.summary) +
      "</p>" +
      '<a class="main-link" target="_blank" rel="noopener noreferrer" href="' +
      timedLink(f, 0) +
      '">' +
      icon("play") +
      " 在哔哩哔哩观看原片</a>" +
      (other
        ? '<button class="pill" data-episode="' +
          other +
          '">' +
          icon("film") +
          " " +
          (id < 16 ? "中文" : "日语") +
          "配音版 · P" +
          code(other) +
          "</button>"
        : "") +
      sequence +
      (locations && (sequence
        ? '<details><summary>涉及地区 · 自由探索</summary>' + locations + '</details>'
        : '<h3 class="panel-group">地图位置</h3>' + locations)) +
      '<h3 class="panel-group">分段导读</h3>' +
      f.chapters
        .map(
          (c,i) =>
            '<section class="chapter"><h3><a href="' +
            timedLink(f, c.time) +
            '" target="_blank" rel="noopener" aria-label="从' +
            clock(c.time) +
            '观看">' +
            clock(c.time) +
            "</a>" +
            esc(c.title) +
            "</h3>" + printed[i].map(chapterFrame).join("") + "<p>" +
            esc(c.text) +
            "</p></section>",
        )
        .join("") +
      '<h3 class="panel-group">整理依据</h3>' +
      evidence(f) +
      window.ATLAS_ORIGINAL_SOURCES.renderEpisode(id) +
      (f.transcriptSource
        ? sources([{ title: "Arknights Terra Wiki · 影像资料与文本对照", url: f.transcriptSource }])
        : "") +
      (id === 18 ? window.ATLAS_ORIGINAL_SOURCES.renderIndex() : "")
    );
  }
  function evidence(f) {
    const e = f.evidence;
    if (Array.isArray(e))
      return e
        .map((s) => (typeof s === "string" ? '<p class="help-copy">' + esc(s) + "</p>" : sources([s])))
        .join("");
    if (e && typeof e === "object")
      return (
        (e.note ? '<p class="help-copy">' + esc(e.note) + "</p>" : "") +
        (e.url ? sources([{ title: e.title || "参考资料", url: e.url }]) : "")
      );
    return '<p class="help-copy">' + esc(e || "分段与摘要据本合集对应分 P 的画面与叙述整理。") + "</p>";
  }
  function filmContacts(current) {
    const label = current ? "切换影像" : "选择影像";
    return '<div class="film-contacts' + (current ? ' film-reel' : '') + '" role="group" aria-label="' + label + '">' +
      films.map(f => {
        const name = esc(f.shortTitle || f.title);
        const selected = current === f.id ? ' aria-current="true"' : "";
        return '<button type="button" data-episode="' + f.id + '" title="' + name + '" aria-label="P' +
          code(f.id) + ' · ' + name + ' · ' + clock(f.duration) + '"' + selected + '>' +
          '<img src="' + still(f.id) + '" alt="" loading="lazy">' +
          '<span>P' + code(f.id) + '</span><small>' + clock(f.duration) + '</small><strong>' + name + '</strong></button>';
      }).join("") + '</div>';
  }
  function normalize(s) {
    return String(s)
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/\s/g, "");
  }
  function search(q) {
    if (historyEvent) return periodSearch(q);
    const term = normalize(q.trim());
    const books = library.find(q);
    const dbMatches = term ? knowledge.records.filter(r => normalize([r.title, r.text,
      ...r.places.map(p=>p.name), ...r.times.map(t=>t.raw),
      ...r.refs.map(id=>knowledge.sources[id].title+" "+knowledge.sources[id].locator)].join(" ")).includes(term)) : [];
    const ranked = places
      .map((p) => {
        const l = lore[p.id];
        const names = normalize([p.name, p.en, p.id].join(" "));
        const related = (stories[p.id] || []).map((s) => [s.title, s.place, s.scene, s.summary].join(" "));
        const body = normalize(
          [l.subtitle, l.summary, ...l.sections.map((s) => s.title + s.text), ...related].join(" "),
        );
        return { p, rank: !term ? 1 : names.includes(term) ? 0 : body.includes(term) ? 1 : 2 };
      })
      .filter((r) => r.rank < 2)
      .sort((a, b) => a.rank - b.rank);
    const found = term
      ? films.filter((f) =>
          normalize(
            [f.title, f.shortTitle, f.summary, ...f.chapters.map((c) => c.title + c.text)].join(" "),
          ).includes(term),
        )
      : [];
    const sites = term
      ? landmarks.map((m, i) => ({ m, i })).filter(({ m }) => normalize(m.name + m.en).includes(term))
      : [];
    const periods = term ? events.filter((e) => normalize(e.date + e.title + e.summary).includes(term)) : [];
    return (
      (periods.length
        ? '<h3 class="panel-group">历史事件 · ' +
          periods.length +
          "</h3>" +
          periods
            .map(
              (e) =>
                '<button class="row" data-chronicle="' +
                esc(e.id) +
                '"><span class="row-number">' +
                esc(e.date) +
                "</span><strong>" +
                esc(e.title) +
                "</strong></button>",
            )
            .join("")
        : "") +
      (sites.length
        ? '<h3 class="panel-group">实地记录 · ' +
          sites.length +
          "</h3>" +
          sites
            .map(
              ({ m, i }) =>
                '<button class="row" data-site="' +
                i +
                '"><span><strong>' +
                esc(m.name) +
                "</strong><small>" +
                esc(m.en) +
                "</small></span></button>",
            )
            .join("")
        : "") +
      (ranked.length
        ? '<h3 class="panel-group">地理档案 · ' +
          ranked.length +
          "</h3>" +
          ranked
            .map(
              ({ p }) =>
                '<button class="row" data-locate="' +
                p.id +
                '"><span><strong>' +
                esc(p.name) +
                "</strong><small>" +
                esc(p.en) +
                "</small></span></button>",
            )
            .join("")
        : "") +
      (found.length
        ? '<h3 class="panel-group">影像档案 · ' + found.length + "</h3>" + found.map(filmRow).join("")
        : "") +
      (books.length ? '<h3 class="panel-group">原作书目 · ' + books.length + '</h3>' +
        books.map(r => '<button type="button" class="row" data-read="' + esc(r.id) + '"><span><strong>' +
          esc(r.title) + '</strong><small>' + esc(r.label) + '</small></span></button>').join("") : "") +
      (dbMatches.length ? '<h3 class="panel-group">知识库记录 · '+dbMatches.length+'</h3>'+
        dbMatches.map(r=>'<button class="row" data-knowledge="'+esc(r.id)+'"><span><strong>'+
          esc(r.title)+'</strong><small>'+esc(r.times[0]?.raw || r.places.map(p=>p.name).join(" · ") || r.endpoints?.join(" · "))+
          '</small></span></button>').join("") : "") +
      (!ranked.length && !found.length && !sites.length && !periods.length && !dbMatches.length && !books.length
        ? '<p class="no-results">没有找到匹配资料，可以试试国家、城市、人物或影片名称。</p>'
        : "")
    );
  }
  function reference() {
    return (
      title("原片对照　/　SOURCE MAPS", "影像中的泰拉地图") +
      '<p class="lead">前三部探索影像以六边形地块叠出高差，用地名、光点与运镜引出地区。本图沿用这套识读方式，将地形、选区和档案拆成可操作的图层。</p>' +
      [
        [1, 197],
        [2, 209],
        [3, 256],
      ]
        .map(
          ([i, t]) =>
            '<img class="ref-img" src="images/ref-' +
            i +
            '.webp" alt="' +
            esc(byFilm.get(i).title) +
            '地图画面"><div class="ref-caption">P' +
            code(i) +
            " · " +
            esc(byFilm.get(i).shortTitle) +
            '　<a target="_blank" rel="noopener" href="' +
            timedLink(byFilm.get(i), t) +
            '">' +
            clock(t) +
            "</a></div>",
        )
        .join("") +
      '<h3 class="panel-group">地理底图参考</h3>' +
      sources([geo.source, geo.source.relief]) +
      '<p class="help-copy">' +
      esc(geo.note) +
      "</p>"
    );
  }
  function help() {
    if (historyEvent) return title("历史探索", "如何读这张图") +
      '<p class="lead">时间尺每一格对应原作中的一段记录。地图只标出这一时段有出处的地点，点地名可查当时的事件与原作位置。</p>' +
      '<p class="help-copy">点位是区域示意。史料没有给出地点时，只显示地形。同年另有场记的事件会单独标出。</p>';
    return (
      title("测绘终端　/　FIELD GUIDE", "地图使用说明") +
      [
        [
          "选取地点",
          "点选地点并展开玻璃卡，即可在地图上沿线阅读事件。实线连向事件涉及的地点，虚线标出对白提及或回忆地点。点开原作出处可核对关卡、行号或影像分秒。",
        ],
        [
          "移动与缩放",
          "拖动地图平移，滚轮或双指捏合缩放。放大地图可发现城镇与勘察地点。点按十字准星可回到初始视野。使用键盘时，方向键平移，加减键缩放，0 复位。",
        ],
        [
          "历史时间轴",
          "选择历史探索后，时间尺、地图与搜索共同使用当期史料。切回自由探索可恢复之前的视野和选区。",
        ],
        [
          "查阅与返回",
          "斜杠键打开全文搜索，Esc 返回上层。影像中的时间标记会在新窗口打开原片，地图保留当前位置。",
        ],
        [
          "资料与图位",
          "合集由哔哩哔哩用户仑质整理，原作及特别映像来自鹰角网络《明日方舟》。本馆按原片编写中文导读，并为地理延伸资料单列出处。地图为地理概绘，移动城市与历史政权的标记表示参考位置。",
        ],
      ]
        .map(([a, b]) => '<section class="panel-section"><h3>' + a + "</h3><p>" + b + "</p></section>")
        .join("") +
      '<h3 class="panel-group">来源</h3>' +
      sources([
        {
          title: "仑质 · 《【明日方舟】这片大地国家地理 | 特别映像设定合集》",
          url: "https://www.bilibili.com/video/BV1Ee41127kZ/",
        },
        geo.source,
        geo.source.relief,
      ]) +
      '<button class="pill" data-reference>对照原片地图</button>'
    );
  }
  function renderPane() {
    const item = stack.at(-1);
    if (!item) return;
    const { kind, id } = item;
    const render = {
      "region-detail": () => region(id),
      landmark: () => landmark(id),
      episode: () => episode(id),
      index: () => '<h2 id="drawer-title" hidden>影像索引</h2>' + filmContacts(),
      reference,
      help,
      search: () => {
        const label = historyEvent ? "搜索当前时段" : "搜索地点、人物或影像";
        return title(historyEvent ? "历史探索　/　" + historyEvent.date : "检索　/　ARCHIVE SEARCH",
          historyEvent ? "搜索当前时段" : "搜索档案") +
          '<input class="search-box" type="search" aria-label="' + label + '" placeholder="' + label +
          '…" id="search-input"><div id="results"></div>';
      },
    };
    const inReel = kind === "episode" && stack.at(-2)?.kind === "index";
    drawer.classList.toggle("film-collection", kind === "index" || inReel);
    drawer.classList.toggle("film-reading", inReel);
    content.innerHTML = (inReel ? filmContacts(id) : "") + render[kind]();
    $("drawer-kicker").textContent = {
      "region-detail": "REGIONAL DOSSIER",
      landmark: "FIELD NOTE",
      episode: inReel ? "影像索引　/　P" + code(id) : "FILM RECORD",
      index: "影像索引",
      reference: "CARTOGRAPHIC REFERENCE",
      help: "FIELD GUIDE",
      search: "ARCHIVE SEARCH",
    }[kind];
    $("panel-back").disabled = stack.length === 1;
    $("panel-back").hidden = stack.length === 1;
    $("panel-back").setAttribute("aria-label", inReel ? "展开影像索引" : "返回上层");
    content.scrollTop = item.scroll || 0;
    if (kind === "search") {
      const input = $("search-input");
      input.value = historyEvent ? historicalQuery : lastSearch;
      $("results").innerHTML = search(input.value);
      input.oninput = () => {
        if (historyEvent) historicalQuery = input.value;
        else lastSearch = input.value;
        $("results").innerHTML = search(input.value);
      };
      input.focus();
    } else if (inReel || kind === "index") {
      archiveMotion.focusFilm(inReel ? id : item.lastFilm);
    } else $("panel-close").focus({ preventScroll: true });
  }
  function openPanel(kind, id, origin = null) {
    if (kind === "region" || kind === "era-place" || kind === "history") {
      if (historyEvent && (kind === "history" ? id !== historyEvent.id : !eraPlaces.has(id))) return;
      const show = () => openRelations(kind === "history" ? null : id, kind === "history" ? id : undefined);
      if (stack.length) closePanel(show); else show();
      return;
    }
    if (historyEvent && kind !== "search" && kind !== "help") return;
    hidePlacePreview();
    const first = !stack.length;
    chrono?.pause();
    if (first) {
      returnFocus = document.activeElement;
      drawer.hidden = false;
      $("scrim").hidden = false;
      document.querySelector(".mast").inert = true;
      $("atlas").inert = true;
    } else stack.at(-1).scroll = content.scrollTop;
    stack.push({ kind, id });
    if (first) {
      renderPane();
      archiveMotion.open(origin);
    } else archiveMotion.turn("forward", renderPane);
  }
  function closePanel(after) {
    if (!stack.length) return;
    stack = [];
    content.querySelectorAll("iframe").forEach((el) => el.remove());
    archiveMotion.close(() => {
      drawer.hidden = true;
      content.replaceChildren();
      $("scrim").hidden = true;
      document.querySelector(".mast").inert = false;
      $("atlas").inert = false;
      if (returnFocus?.isConnected) returnFocus.focus({ preventScroll: true });
      if (typeof after === "function") after();
    });
  }
  function back() {
    if (stack.length > 1) {
      stack.pop();
      archiveMotion.turn("back", renderPane);
    } else closePanel();
  }
  function locateFilmFrame(button) {
    const id=button.dataset.framePlace, image=button.querySelector("img");
    const start=image.getBoundingClientRect();
    closePanel(() => {
      relations.close(false);
      pick(id,true);
      writeFreeReadingLink();
      $("dossier-open").focus({preventScroll:true});
      if (reduce.matches) return;
      const copy=document.createElement("img");
      copy.className="map-film-frame";
      copy.src=image.src;
      copy.alt="";
      copy.setAttribute("aria-hidden","true");
      Object.assign(copy.style,{left:start.left+"px",top:start.top+"px",width:start.width+"px",height:start.height+"px"});
      document.body.append(copy);
      // pick() centres the selected coordinate. The still meets that point as the camera settles.
      const bounds=field.getBoundingClientRect();
      const dx=bounds.left+bounds.width/2-start.left-start.width/2;
      const dy=bounds.top+bounds.height/2-start.top-start.height/2;
      const end="translate("+dx+"px,"+dy+"px) scale(.085)";
      const motion=copy.animate([
        {transform:"none",opacity:.95},
        {transform:end,opacity:.8,offset:.86},
        {transform:end,opacity:0}
      ], {duration:440,easing:"cubic-bezier(.25,.7,.25,1)",fill:"forwards"});
      filmLanding=motion;
      motion.oncancel=motion.onfinish=() => {
        copy.remove();
        if (filmLanding===motion) filmLanding=null;
      };
    });
  }
  content.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    if (historyEvent) {
      if (btn.dataset.eraPlace) openPanel("era-place", btn.dataset.eraPlace);
      else if (btn.hasAttribute("data-era-event")) openPanel("history", historyEvent.id);
      return;
    }
    if (btn.dataset.read) {
      const book = library.row(btn.dataset.read);
      if (book) closePanel(() => openRelations(book.places[0]?.region || null, book.id, true));
      return;
    }
    if (btn.dataset.knowledge) {
      const record = knowledge.records.find(r=>r.id===btn.dataset.knowledge);
      if (record) closePanel(()=>openRelations(record.places[0]?.region || null,record.id,true));
      return;
    }
    if (btn.dataset.chronicle) {
      const i = events.findIndex((e) => e.id === btn.dataset.chronicle);
      if (i >= 0) closePanel(() => {
        chrono.open(i);
        if (e.detail === 0) $("chronometer").querySelector('input[type="range"]').focus({preventScroll:true});
      });
      return;
    }
    if (btn.hasAttribute("data-play-film")) {
      const f = byFilm.get(Number(btn.dataset.playFilm)),
        frame = document.createElement("iframe");
      const start = Number(btn.dataset.start || 0);
      const url = new URL(window.ATLAS_ORIGINAL_SOURCES.videoUrl(f.id,start));
      const edition = window.ATLAS_ORIGINAL_SOURCES.byEpisode(f.id);
      const bvid = url.pathname.split("/")[2];
      frame.src =
        "https://player.bilibili.com/player.html?" +
        new URLSearchParams({
          bvid,
          cid: bvid === f.bvid ? f.cid : edition.officialCid,
          p: url.searchParams.get("p") || 1,
          t: start,
          autoplay: 1,
          danmaku: 0,
        }).toString();
      frame.title = f.title + " · 哔哩哔哩播放器";
      frame.allow = "autoplay; fullscreen; picture-in-picture";
      frame.allowFullscreen = true;
      frame.referrerPolicy = "strict-origin-when-cross-origin";
      $("film-stage").replaceChildren(frame);
      return;
    }
    if (btn.dataset.framePlace) {
      locateFilmFrame(btn);
      return;
    }
    if (btn.hasAttribute("data-site")) {
      inspectLandmark(Number(btn.dataset.site));
      return;
    }
    if (btn.dataset.region) {
      openPanel("region", btn.dataset.region);
      return;
    }
    if (btn.dataset.episode) {
      const id = Number(btn.dataset.episode);
      const current = stack.at(-1);
      if (!current) return;
      if (current.kind === "index") current.lastFilm = id;
      if (current.kind === "episode" && stack.at(-2)?.kind === "index") {
        if (current.id === id) return;
        const direction = id < current.id ? "back" : "forward";
        current.id = id;
        stack.at(-2).lastFilm = id;
        archiveMotion.turn(direction, renderPane);
      } else openPanel("episode", id);
      return;
    }
    if (btn.dataset.locate) {
      const id = btn.dataset.locate;
      closePanel(() => {
        pick(id, true);
        nodes.get(id)?.focus({ preventScroll: true });
      });
      return;
    }
    if (btn.hasAttribute("data-reference")) openPanel("reference");
  });
  $("panel-close").onclick = closePanel;
  $("panel-back").onclick = back;
  $("scrim").onclick = closePanel;
  $("search-open").onclick = () => openPanel("search");
  $("film-nav").onclick = () => openPanel("index");
  $("help").onclick = () => openPanel("help");
  $("layer-help").onclick = () => {
    toggleLayers(false);
    $("layer-open").focus({preventScroll:true});
    openPanel("help");
  };
  $("map-nav").onclick = home;
  $("dossier-open").onclick = () =>
    openPanel(
      historyEvent ? "history" : "region",
      historyEvent?.id || selected,
      $("pin-card").getBoundingClientRect(),
    );
  $("pin-close").onclick = (e) => {
    const old = selected;
    if (historyEvent) {
      pin.hide();
      $("atlas").classList.add("history-card-folded");
      if (e.detail === 0) (nodes.get(old) || document.querySelector(".ct-date")).focus({ preventScroll: true });
      return;
    }
    clearSelection();
    if (e.detail === 0) nodes.get(old)?.focus({ preventScroll: true });
  };
  field.addEventListener("click", (e) => {
    if (
      !historyEvent &&
      selected &&
      performance.now() >= suppressClick &&
      !e.target.closest(".marker,[data-territory]")
    )
      clearSelection();
  });
  let layerTimer = 0;
  function toggleLayers(show) {
    if (show) hidePlacePreview();
    const menu = $("layers");
    clearTimeout(layerTimer);
    menu.classList.remove("is-closing");
    menu.inert = !show;
    if (show) menu.hidden = false;
    else if (!menu.hidden && !reduce.matches) {
      menu.classList.add("is-closing");
      layerTimer = setTimeout(() => {
        menu.hidden = true;
        menu.classList.remove("is-closing");
      }, 160);
    } else menu.hidden = true;
    $("layer-open").setAttribute("aria-expanded", String(show));
  }
  $("layer-open").onclick = () => toggleLayers($("layer-open").getAttribute("aria-expanded") !== "true");
  $("compare").onclick = () => {
    toggleLayers(false);
    openPanel("reference");
  };
  $("film-colors").onchange = () => {
    const filmPalette = $("film-colors").checked;
    const canvas = $("terrain-canvas");
    field.querySelector(".palette-fade")?.remove();
    if (!reduce.matches) {
      const previous = document.createElement("canvas");
      previous.className = "palette-fade";
      previous.width = canvas.width;
      previous.height = canvas.height;
      previous.getContext("2d").drawImage(canvas, 0, 0);
      canvas.after(previous);
      const anim = previous.animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: 270,
        easing: "ease-in-out",
      });
      anim.onfinish = () => previous.remove();
    }
    $("atlas").classList.toggle("film-palette", filmPalette);
    draw();
  };
  for (const id of ["show-minor", "show-film", "show-past"]) $(id).onchange = () => {
    hidePlacePreview();
    refreshLayers();
    draw();
  };
  document.addEventListener("pointerdown", (e) => {
    if (!e.target.closest(".layer-tools") && !$("layers").hidden) toggleLayers(false);
  });
  document.addEventListener("keydown", (e) => {
    if ($("field-guide-dialog").open) return;
    if (e.key === "Escape") {
      if (!drawer.hidden) {
        if (stack.length) back();
        return;
      }
      if (!$("layers").hidden) {
        toggleLayers(false);
        $("layer-open").focus({preventScroll:true});
      }
      else if (relations.isOpen()) relations.close();
      else if (historyEvent) chrono.close();
      else if (selected) {
        const origin = nodes.get(selected);
        clearSelection();
        origin?.focus({ preventScroll: true });
      } else hidePlacePreview();
      return;
    }
    if (!drawer.hidden || e.target.closest("input,select,textarea") || e.ctrlKey || e.altKey || e.metaKey)
      return;
    if (e.key === "/") {
      e.preventDefault();
      openPanel("search");
      return;
    }
    if (e.key === "+" || e.key === "=") magnifySelection(1.25);
    else if (e.key === "-") magnifySelection(0.8);
    else if (e.key === "0") home();
    else if (e.key.startsWith("Arrow")) {
      const d = 65 / (base * zoom);
      const diff = { ArrowLeft: [-d, 0], ArrowRight: [d, 0], ArrowUp: [0, -d], ArrowDown: [0, d] }[e.key];
      if (diff) {
        e.preventDefault();
        glide(cx + diff[0], cy + diff[1] * base / verticalBase, zoom);
      }
    }
  });
  let previousMapHash = "";
  function replaceMapHash(hash) {
    if (location.hash === hash) return;
    const url = new URL(location.href);
    url.hash = hash;
    history.replaceState(history.state,"",url);
  }
  function writeFreeReadingLink() {
    const previous = new URLSearchParams(location.hash.slice(1));
    if ($("field-guide-dialog").open && previous.has("scene")) return;
    const link = new URLSearchParams();
    const reading = relations.isOpen() ? relations.chosen() : null;
    const place = relations.isOpen() ? relations.region() : selected;
    if (previous.get("record") === reading && previous.get("place") === place && !previous.has("period") && !previous.has("scene")) return;
    if (reading) link.set("record",reading);
    if (place) link.set("place",place);
    replaceMapHash(link.size ? "#"+link.toString() : "");
  }
  function writePeriodLink(event, subset) {
    const link = new URLSearchParams({period:event.id});
    const scope = window.ATLAS_HISTORY_SCOPE.forEvent(event.id);
    if (subset?.site) link.set("site",subset.site);
    if (subset?.area) link.set("area",subset.area);
    const windowAnchor = chrono.windowAnchor();
    if (windowAnchor) link.set("window",windowAnchor);
    if (!relations.isOpen()) link.set("view","map");
    if (relations.isOpen()) {
      const place = relations.region(), record = relations.chosen();
      if (scope.allowedRegionIds.includes(place)) link.set("place",place);
      if (record !== event.id && scope.records.some(row => row.id === record)) link.set("record",record);
    }
    replaceMapHash("#"+link.toString());
  }
  paintMarkers();
  if (events.length && events.every(event => window.ATLAS_HISTORY_SCOPE?.forEvent(event.id)))
    chrono = window.createChronometer($("chronometer"), events, {
      siteTrackFor,
      onTrackChange(event, subset) {
        relations.setTrackArea(subset?.area);
        writePeriodLink(event,subset);
      },
      onChange(event, index, subset) {
        if (!historyEvent) previousMapHash = new URLSearchParams(location.hash.slice(1)).has("period") ? "" : location.hash;
        showHistoricalEvent(event);
        writePeriodLink(event,subset);
      },
      onClose() {
        const restoreLink = new URLSearchParams(location.hash.slice(1)).has("period");
        leaveHistory();
        if (restoreLink) replaceMapHash(previousMapHash);
      },
      onInspect: event => openPanel("history", event.id),
    });
  refreshLayers();
  function openMapLink() {
    const link = new URLSearchParams(location.hash.slice(1));
    const requested = link.get("place");
    const eventIndex = events.findIndex(event => event.id === link.get("period"));
    if (link.has("period") && eventIndex < 0) return;
    const record = relations.record(link.get("record"));
    const placeOnly = !link.has("record") && !link.has("period") && byPlace.has(requested);
    if (eventIndex < 0 && !record && !placeOnly) {
      if (!window.ATLAS_LIBRARY_DATA && link.has("record")) pendingBookHash = location.hash;
      return;
    }
    if ($("field-guide-dialog").open) window.atlasFieldGuide.closeForNavigation();
    const apply = () => {
      if (eventIndex >= 0) {
        const area = link.get("area");
        const entries = area && regionSeries(area);
        const site = link.get("site");
        const local = entries && entries.includes(events[eventIndex]) ? {entries, area, label:regionTrackLabel(area,events[eventIndex])} : undefined;
        const subset = (site && siteTrackFor(events[eventIndex], site)) || local;
        chrono.open(eventIndex, subset, link.get("window"));
        if (link.get("view") === "map") {
          if (relations.isOpen()) {
            relations.close(false);
            showHistoricalEvent(events[eventIndex]);
          }
          return;
        }
        const scopedRecord = window.ATLAS_HISTORY_SCOPE.forEvent(events[eventIndex].id).records
          .find(row => row.id === link.get("record"));
        openRelations(eraPlaces.has(requested) ? requested : null, scopedRecord?.id);
      } else {
        if (historyEvent) chrono.close();
        if (placeOnly) {
          const scene = link.get("scene");
          const known = window.atlasScenery.get(requested)?.readings?.some(entry=>entry.record===scene);
          const saved = history.state?.atlasScene;
          const owner = known && saved?.region===requested && typeof saved.base==="string" ? saved : null;
          const beneath = owner && relations.record(new URLSearchParams(owner.base.slice(1)).get("record"));
          if (beneath) openRelations(requested,beneath.id,true);
          else {
            relations.close(false);
            pick(requested,true);
          }
          if (known) window.atlasFieldGuide?.openReading(requested,scene,owner);
          return;
        }
        const place = record.places.find(p=>p.region===requested) || record.places[0];
        openRelations(place?.region || null,record.id,true);
      }
    };
    if (stack.length) closePanel(apply); else apply();
  }
  window.addEventListener("hashchange",openMapLink);
  function initializeMap() {
    const period = new URLSearchParams(location.hash.slice(1)).get("period");
    const startsInHistory = chrono && period && events.some(event => event.id === period);
    // Measure with the final styles. Opening the period paints its own terrain.
    resize(!startsInHistory);
    openMapLink();
    new ResizeObserver(() => resize()).observe(field);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initializeMap, {once:true});
  else queueMicrotask(initializeMap);
})();
