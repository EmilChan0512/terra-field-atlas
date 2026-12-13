"use strict";

window.createRegionPin = function createRegionPin() {
  const root = document.getElementById("region-pin");
  const card = document.getElementById("pin-card");
  const arrival = card.querySelector(".pin-arrival");
  const leader = document.getElementById("pin-leader");
  const photo = document.getElementById("pin-photo");
  const scenery = document.getElementById("pin-scenery");
  const date = document.getElementById("pin-date");
  const clue = document.getElementById("pin-clue");
  const action = document.getElementById("dossier-open");
  const closeButton = document.getElementById("pin-close");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const snap = (n) => Math.round(n * devicePixelRatio) / devicePixelRatio;
  const clamp = (n, min, max) => Math.max(min, Math.min(n, max));
  const ease = "cubic-bezier(.2,.74,.22,1)";
  let width = 0, height = 0, obstacles = [];
  let corner = null, entrance = null, trace = null, closing = null;

  function measure() {
    width = card.offsetWidth;
    height = card.offsetHeight;
    obstacles = [...document.querySelectorAll(
      ".atlas-mast,.archive-rail,.layer-tools,.navigation-tools,.compass,#chronometer[data-open=true] .ct-panel,.ct-mode-switch"
    )].filter(el => !el.hidden && el.getClientRects().length).map(el => el.getBoundingClientRect());
  }

  function resetTilt() {
    card.style.removeProperty("--turn");
    card.style.removeProperty("--tip");
    card.style.removeProperty("--light");
  }
  card.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse" || reduced.matches) return;
    const box = card.getBoundingClientRect();
    const u = clamp((event.clientX - box.left) / box.width, 0, 1);
    const v = clamp((event.clientY - box.top) / box.height, 0, 1);
    card.style.setProperty("--turn", ((u - .5) * 11).toFixed(2) + "deg");
    card.style.setProperty("--tip", ((.5 - v) * 10).toFixed(2) + "deg");
    card.style.setProperty("--light", (u * 84 + 8).toFixed(1) + "%");
  });
  card.addEventListener("pointerleave", resetTilt);

  function show(place, record, art, event = null, approaching = false) {
    if (closing) {
      closing.onfinish = null;
      closing.cancel();
      closing = null;
    }
    const wasVisible = !root.hidden && !root.inert;
    const samePlace = wasVisible && card.dataset.region === place.id;
    if (!samePlace) corner = null;
    root.hidden = false;
    root.inert = false;
    root.classList.toggle("event-pin", !!event);
    root.classList.toggle("world-event", !!event && !event.regions.length);
    document.getElementById("pin-title").textContent = event?.title || record.name;
    date.hidden = !event;
    date.textContent = event?.date || "";
    const excerpt = !art && event?.sceneText;
    root.classList.toggle("text-scene",!!excerpt);
    clue.hidden = !!event && !excerpt;
    clue.textContent = excerpt ? excerpt.kind+"　“"+excerpt.text+"”" : event ? "" : record.clue || "";
    photo.hidden = !event || !art;
    const scene = !event && window.atlasScenery.get(place.id);
    scenery.hidden = !scene;
    root.classList.toggle("scenic-pin",!!scene);
    if (scene && scenery.dataset.sceneOpen !== place.id) {
      scenery.dataset.sceneOpen = place.id;
      scenery.setAttribute("aria-label","展开"+scene.title);
      const caption = document.createElement("span");
      caption.className = "scene-peek";
      caption.textContent = scene.name;
      scenery.replaceChildren(window.atlasScenery.view(place.id),caption);
    } else if (!scene && scenery.hasChildNodes()) {
      scenery.replaceChildren();
      delete scenery.dataset.sceneOpen;
      scenery.removeAttribute("aria-label");
    }
    photo.classList.toggle("memory-scene", !!event?.grayscale);
    if (event && art) {
      photo.src = art;
      photo.alt = event.imageAlt || event.title + " · 原片画面";
    } else {
      photo.removeAttribute("src");
      photo.alt = "";
    }
    action.setAttribute("aria-label", event ? "查阅历史事件" : "查阅地区档案");
    const description = event ? "pin-date pin-title" : "pin-title";
    action.setAttribute("aria-describedby", description+(!clue.hidden ? " pin-clue" : ""));
    closeButton.setAttribute("aria-label", event ? "收起事件卡片" : "收起地区卡片");
    card.dataset.region = place.id;
    resetTilt();
    measure();
    entrance?.cancel();
    trace?.cancel();
    if (reduced.matches) return;
    // On a flight from a coastal photo let the lens settle before unfolding the glass.
    const approach = approaching && !samePlace ? 185 : 0;
    if (!samePlace && !root.classList.contains("world-event")) {
      trace = leader.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }],
        { duration: 200, delay:approach, fill:"backwards", easing: ease });
    }
    const hingeIn = samePlace ? "translateY(3px)" :
      "perspective(760px) rotateX(-24deg) rotateY(12deg) scale(.86)";
    entrance = arrival.animate([
      { opacity:0, transform:hingeIn },
      { opacity:1, offset:.64 },
      { opacity:1, transform:"none" }
    ], { duration:samePlace ? 190 : 350, delay:samePlace ? 0 : 75 + approach, fill:"backwards", easing:ease });
  }

  function overlap(left, top, side, rects) {
    // The free edge projects outward and upward from the hinge at rest.
    const right = left + width + (side === 1 ? width * .09 : 2);
    const bottom = top + height + 3;
    left -= side === -1 ? width * .09 : 2;
    top -= width * .10;
    return rects.reduce((sum, r) => sum +
      Math.max(0, Math.min(right, r.right + 4) - Math.max(left, r.left - 4)) *
      Math.max(0, Math.min(bottom, r.bottom + 4) - Math.max(top, r.top - 4)) * (r.weight ?? 1), 0);
  }
  function hinge(x, y, left, top, side) {
    if (x >= left && x <= left + width) return {
      x:clamp(x + 18 * side, left + 14, left + width - 14),
      y:y < top ? top : top + height
    };
    return {x:x < left ? left : left + width, y:top + height / 2};
  }
  function leaderCost(x, y, end, rects) {
    const dx = end.x - x, dy = end.y - y, length = Math.hypot(dx, dy);
    let cost = length * .15;
    for (const r of rects) {
      if (x >= r.left && x <= r.right && y >= r.top && y <= r.bottom) continue;
      // Clip the segment to each printed name. A near miss costs nothing.
      const ax = (r.left - 2 - x) / (dx || 1e-9), bx = (r.right + 2 - x) / (dx || 1e-9);
      const ay = (r.top - 2 - y) / (dy || 1e-9), by = (r.bottom + 2 - y) / (dy || 1e-9);
      const enter = Math.max(0, Math.min(ax,bx), Math.min(ay,by));
      const leave = Math.min(1, Math.max(ax,bx), Math.max(ay,by));
      if (leave > enter) cost += (18 + (leave-enter)*length) * (r.weight ?? 1);
    }
    return cost;
  }
  function position(x, y, w, h, subjects = [], area = null) {
    if (root.hidden) return;
    const margin = Math.ceil(width * .09) + (w < 580 ? 7 : 11);
    if (root.classList.contains("world-event")) {
      root.style.visibility = "";
      card.dataset.side = "left";
      card.style.removeProperty("--pivot");
      card.style.left = snap(w - width - margin) + "px";
      const toolbar = obstacles[0];
      card.style.top = snap((toolbar?.bottom ?? 77) + 18) + "px";
      return;
    }
    const outside = x < -5 || y < -5 || x > w + 5 || y > h + 5;
    root.style.visibility = outside ? "hidden" : "";
    if (outside) return;
    const dx = w < 580 ? 32 : 59;
    const dy = w < 580 ? 23 : 30;
    const rects = obstacles.concat(subjects);
    const faces = area ? rects.concat(area) : rects;
    let best;
    for (const side of [1, -1]) {
      for (const above of [true, false]) {
        const offsets = [[0, 0], [-width / 2, 0], [0, 28], [-width / 2, 28], [28, 36], [0, 54]];
        // Let the leader cross the tinted territory, but keep the title clear of its silhouette.
        if (area) {
          const rise = (above ? y-area.top+14 : area.bottom-y+width*.10+10) - dy;
          if (rise > 0 && rise < h*.25) offsets.push([0,rise],[-width/2,rise]);
        }
        for (const [slide, rise] of offsets) {
          const idealX = (side === 1 ? x + dx : x - dx - width) + side * slide;
          const idealY = above ? y - dy - height - rise : y + dy + rise;
          const left = clamp(idealX, margin, w - width - margin);
          const top = clamp(idealY, margin, h - height - margin);
          const coversPoint = x > left - 9 && x < left + width + 9 && y > top - 9 && y < top + height + 9;
          const joint = hinge(x,y,left,top,side);
          const score = leaderCost(x,y,joint,rects) + Math.abs(idealX - left) + Math.abs(idealY - top) +
            Math.abs(slide) * .18 + rise * .6 + overlap(left, top, side, faces) * .18 +
            (coversPoint ? 1500 : 0) + (above ? 0 : 9) + (side === 1 ? 0 : 4) +
            (corner && (corner.side !== side || corner.above !== above) ? 16 : 0);
          if (!best || score < best.score) best = { left, top, side, above, score };
        }
      }
    }
    corner = best;
    const left = snap(best.left), top = snap(best.top);
    card.dataset.side = best.side === 1 ? "right" : "left";
    card.style.left = left + "px";
    card.style.top = top + "px";
    // Both glass transforms pivot on this edge, so even a tilted face meets the line.
    const joint = hinge(x,y,left,top,best.side);
    const jointX = joint.x - left, jointY = joint.y - top;
    card.style.setProperty("--pivot", jointX + "px " + jointY + "px");
    leader.setAttribute("d", "M" + snap(x) + " " + snap(y) + "L" + snap(left + jointX) + " " + snap(top + jointY));
    return {x:snap(left+jointX), y:snap(top+jointY)};
  }

  function hide() {
    if (root.hidden || root.inert) return;
    root.inert = true;
    entrance?.cancel();
    trace?.cancel();
    resetTilt();
    if (reduced.matches) {
      root.hidden = true;
      return;
    }
    entrance = arrival.animate([{ opacity: 1 }, { opacity: 0, transform: "perspective(550px) rotateX(-18deg) scale(.97)" }],
      { duration: 140, easing: "ease-in", fill: "forwards" });
    trace = leader.animate([{ strokeDashoffset: 0 }, { strokeDashoffset: 1 }],
      { delay: 55, duration: 115, easing: "ease-in", fill: "forwards" });
    closing = root.animate([{ opacity: 1 }, { opacity: 0 }], { delay: 90, duration: 90 });
    closing.onfinish = () => { root.hidden = true; root.style.visibility = ""; closing = null; };
  }
  return { show, position, measure, hide };
};
