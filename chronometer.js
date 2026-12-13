"use strict";

(() => {
  const HOLD_MS = 4800;
  const DETAIL_STOPS = 5;
  const icons = {
    map: '<path d="m2 6 7-3 6 3 7-3v14l-7 4-6-4-7 3Zm7-3v14m6-11v15"/>',
    ruler: '<path d="M2 16h24M4 16v-4m5 4V9m5 7v-4m5 4V6m5 10v-4"/><path class="ct-icon-cursor" d="m16 3 3 3 3-3"/>',
    previous: '<path d="M5 5v14m12-12-7 5 7 5Z"/>',
    next: '<path d="M19 5v14M7 7l7 5-7 5Z"/>',
    play: '<path d="m8 5 11 7-11 7Z"/>',
    pause: '<path d="M8 5v14m8-14v14" stroke-width="3.2"/>',
    close: '<path d="m6 9 6 6 6-6"/>',
  };
  const svg = (name, wide = false) =>
    '<svg aria-hidden="true" viewBox="' + (wide ? '0 0 28 20' : '0 0 24 24') +
    '" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' +
    icons[name] + '</svg>';

  window.createChronometer = (host, allEntries, { onChange, onClose, onInspect, siteTrackFor, onTrackChange } = {}) => {
    let entries = allEntries, total = entries.length, last = Math.max(0, total - 1);
    let trackScope = null, availableSite = null;
    let magnified = false, firstTick = 0, lastTick = last;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let selected = 0;
    let opened = false;
    let playing = false;
    let timer = 0;
    let countdown = null;
    let previewIndex = -1;
    let touchPointer = null;

    host.innerHTML = '<div class="ct-mode-switch" role="group" aria-label="探索模式">' +
      '<button type="button" class="ct-free" aria-pressed="true">' + svg('map') + '自由探索</button>' +
      '<button type="button" class="ct-launch" aria-pressed="false" aria-expanded="false">' +
      svg('ruler', true) + '历史探索</button></div>' +
      '<div class="ct-panel" role="group" aria-label="时间轴" aria-hidden="true" inert>' +
        '<div class="ct-caption">' +
          '<button type="button" class="ct-date" aria-label="查阅当前历史事件"></button>' +
          '<div class="ct-scope"><button type="button" class="ct-site" hidden>' +
            '<span class="ct-place-name"></span><span class="ct-place-short">同地年表</span></button>' +
            '<span class="ct-series"></span></div>' +
        '</div>' +
        '<div class="ct-tools">' +
          '<button class="ct-world" type="button" aria-label="全域年表" hidden>' +
            '<span class="ct-place-name"></span><span class="ct-place-short">全域年表</span></button>' +
          '<button type="button" class="ct-lens"><i aria-hidden="true"></i><b></b></button>' +
          '<div class="ct-controls">' +
            '<button type="button" class="ct-previous" aria-label="上一事件" title="上一事件">' + svg('previous') + '</button>' +
            '<button type="button" class="ct-play" aria-label="播放时间轴" title="播放时间轴">' +
              '<span class="ct-play-symbol">' + svg('play') + '</span><i class="ct-countdown" aria-hidden="true"></i></button>' +
            '<button type="button" class="ct-next" aria-label="下一事件" title="下一事件">' + svg('next') + '</button>' +
            '<button type="button" class="ct-close" aria-label="收起时间轴" title="收起时间轴">' + svg('close') + '</button>' +
          '</div></div>' +
        '<div class="ct-track"><div class="ct-rail" aria-hidden="true"><div class="ct-axis"></div><div class="ct-ticks"></div><i class="ct-needle"></i></div>' +
          '<input class="ct-range" aria-label="选择时间轴事件" type="range" min="0" step="1" value="0"></div>' +
        '<div class="ct-preview" aria-hidden="true"><div><b></b><span></span></div><strong></strong></div>' +
        '<div class="ct-ends"><span aria-hidden="true"></span><span aria-hidden="true"></span></div>' +
        '<div class="ct-site-stops" role="group" aria-label="此地的事件日期" hidden></div>' +
      '</div>';

    const find = (name) => host.querySelector(".ct-" + name);
    const launch = find("launch");
    const free = find("free");
    const panel = find("panel");
    const play = find("play");
    const playSymbol = find("play-symbol");
    const previous = find("previous");
    const next = find("next");
    const range = find("range");
    const track = find("track");
    const rail = find("rail");
    const preview = find("preview");
    const series = find("series");
    const date = find("date");
    const ends = find("ends");
    const lens = find("lens");
    const ticks = [];
    panel.id = host.id + "-panel";
    panel.tabIndex = -1;
    launch.setAttribute("aria-controls", panel.id);
    launch.disabled = total === 0;
    host.dataset.open = "false";
    host.dataset.playing = "false";
    const world = find("world");
    const site = find("site");
    const siteStops = find("site-stops");
    const dateAt = event => trackScope?.dates?.get(event.id) || event.date;
    function buildTrack(subset) {
      trackScope = subset || null;
      entries = subset?.entries || allEntries;
      total = entries.length;
      last = Math.max(0, total - 1);
      range.disabled = total < 2;
      world.hidden = !subset;
      world.querySelector(".ct-place-name").textContent = subset ? subset.label + " ×" : "";
      world.title = subset ? "从" + subset.label + "切换到全域年表" : "";
      siteStops.replaceChildren();
      siteStops.hidden = !subset?.site;
      panel.classList.toggle("ct-local", !siteStops.hidden);
      ends.hidden = !!subset?.site;
      if (subset?.site) {
        const dates = entries.map(dateAt);
        const days = dates.map(value => value.split(" ")[0]);
        const sameDay = new Set(days).size === 1;
        entries.forEach((entry, index) => {
          const stop = document.createElement("button");
          stop.type = "button";
          stop.dataset.index = index;
          const day = days[index];
          const time = dates[index].slice(day.length).trim();
          const sharedDate = dates.indexOf(dates[index]) !== dates.lastIndexOf(dates[index]);
          stop.textContent = day;
          if (sharedDate) {
            stop.textContent = entry.stopLabel || entry.title;
            stop.classList.add("ct-scene-stop");
            stop.title = dates[index] + " · " + entry.title;
          } else if (time && days.indexOf(day) !== days.lastIndexOf(day))
            stop.textContent = sameDay ? time : dates[index];
          stop.setAttribute("aria-label", "定位到" + dates[index] + (sharedDate ? "，" + stop.textContent : ""));
          stop.setAttribute("aria-description", entry.title);
          siteStops.append(stop);
        });
      }
      lens.hidden = !!subset || total <= DETAIL_STOPS;
      drawTicks();
    }

    function firstNear(index) {
      return Math.max(0, Math.min(total - DETAIL_STOPS, index - Math.floor(DETAIL_STOPS / 2)));
    }
    function tickPosition(index) {
      return lastTick > firstTick ? (index - firstTick) / (lastTick - firstTick) * 100 : 0;
    }
    function drawTicks(start = null) {
      magnified = start !== null;
      firstTick = start ?? 0;
      lastTick = magnified ? firstTick + DETAIL_STOPS - 1 : last;
      range.min = String(firstTick);
      range.max = String(lastTick);
      lens.setAttribute("aria-pressed",String(magnified));
      lens.setAttribute("aria-label",magnified ? "显示全域时间轴刻度" : "放大时间轴刻度");
      lens.title = magnified ? "还原全部事件刻度" : "放大当前事件附近的五个刻度";
      lens.querySelector("b").textContent = magnified ? "还原刻度" : "放大刻度";
      lens.style.setProperty("--window-left", magnified ? firstTick / total * 100 + "%" : "30%");
      lens.style.setProperty("--window-size", magnified ? DETAIL_STOPS / total * 100 + "%" : "40%");
      ends.firstElementChild.textContent = entries[firstTick]?.date || "";
      ends.lastElementChild.textContent = total > 1 ? entries[lastTick].date : "";
      const fragment = document.createDocumentFragment();
      ticks.length = 0;
      for (let i = firstTick; i <= lastTick && i < total; i++) {
        const tick = document.createElement("i");
        tick.style.left = tickPosition(i) + "%";
        tick.className = magnified || i % 5 === 0 || i === last ? "ct-major" : "";
        ticks.push(tick);
        fragment.append(tick);
      }
      find("ticks").replaceChildren(fragment);
    }
    buildTrack();

    function clearPreview() {
      previewIndex = -1;
      delete track.dataset.preview;
    }

    function previewAt(index) {
      if (index === selected || total < 2) return clearPreview();
      if (index === previewIndex) return;
      const entry = entries[index];
      const scope = window.ATLAS_HISTORY_SCOPE.forEvent(entry.id);
      const places = scope.eventRegionIds.map(id => scope.placeLabels[id]);
      preview.querySelector("b").textContent = dateAt(entry);
      preview.querySelector("span").textContent = places.join(" · ");
      preview.querySelector("strong").textContent = entry.title;
      previewIndex = index;
      panel.style.setProperty("--ct-hover", tickPosition(index) + "%");
      track.dataset.preview = "true";
    }

    function updateSelection() {
      const event = entries[selected];
      range.value = String(selected);
      track.style.setProperty("--ct-progress", tickPosition(selected) + "%");
      previous.disabled = !total || selected === 0;
      next.disabled = selected >= last;
      play.disabled = total < 2;
      if (!event) return;
      availableSite = !trackScope?.site && siteTrackFor?.(event);
      site.hidden = !availableSite;
      if (availableSite) {
        site.title = availableSite.label + "年表";
        site.setAttribute("aria-label",site.title);
        site.classList.toggle("ct-long-name", site.title.length > 6);
        site.querySelector(".ct-place-name").textContent = site.title;
      }
      series.hidden = !!availableSite || !!trackScope?.site;
      date.textContent = dateAt(event);
      date.title = dateAt(event) + " · " + event.title;
      series.textContent = (magnified ? (firstTick + 1) + "–" + (lastTick + 1) : selected + 1) + " / " + total;
      const windowText = magnified ? "，当前放大第 " + (firstTick + 1) + " 至 " + (lastTick + 1) + " 个事件" : "";
      const indexText = siteStops.children[selected]?.classList.contains("ct-scene-stop") ? "" :
        "，第 " + (selected + 1) + " 个事件，共 " + total + " 个";
      range.setAttribute("aria-valuetext", dateAt(event) + "，" + event.title + indexText + windowText);
      for (const stop of siteStops.children)
        stop.setAttribute("aria-current", Number(stop.dataset.index) === selected ? "date" : "false");
      ticks.forEach((tick, offset) => {
        const i = firstTick + offset;
        tick.classList.toggle("ct-past", i < selected);
        tick.classList.toggle("ct-current", i === selected);
      });
    }

    function select(index, force = false) {
      const numeric = Number(index);
      const bounded = Number.isFinite(numeric) ? Math.max(0, Math.min(last, Math.round(numeric))) : selected;
      const direction = Math.sign(bounded - selected);
      selected = bounded;
      if (magnified && (selected < firstTick || selected > lastTick)) drawTicks(firstNear(selected));
      updateSelection();
      if (opened && total && (direction || force)) onChange?.(entries[selected], selected, trackScope);
      if (opened && direction && !force && !track.dataset.scrubbing && !reducedMotion.matches) {
        date.getAnimations().forEach(animation => animation.cancel());
        date.animate([{opacity:.55, translate:"0 " + direction * 4 + "px"}, {opacity:1, translate:"0 0"}],
          {duration:180, easing:"cubic-bezier(.2,.8,.24,1)"});
      }
    }

    function showPlayback() {
      const label = playing ? "暂停时间轴" : "播放时间轴";
      host.dataset.playing = String(playing);
      play.setAttribute("aria-label", label);
      play.title = label;
      playSymbol.innerHTML = svg(playing ? "pause" : "play");
    }

    function pause() {
      clearTimeout(timer);
      countdown?.cancel();
      countdown = null;
      if (!playing) return;
      playing = false;
      showPlayback();
    }

    function schedule() {
      if (!opened || !playing) return;
      countdown?.cancel();
      if (!reducedMotion.matches) {
        countdown = find("countdown").animate([{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }],
          { duration: HOLD_MS, easing: "linear", fill: "both" });
      }
      timer = setTimeout(() => {
        if (!opened || !playing) return;
        select(selected + 1);
        if (selected === last) pause();
        else schedule();
      }, HOLD_MS);
    }

    function togglePlayback() {
      if (!opened || total < 2) return;
      if (playing) return pause();
      clearPreview();
      if (selected === last) select(0);
      if (!opened) return;
      playing = true;
      showPlayback();
      schedule();
    }

    function set(index) {
      pause();
      clearPreview();
      select(index);
    }

    function open(globalIndex = 0, subset, windowAnchor) {
      if (!allEntries.length) return;
      const event = allEntries[globalIndex] || allEntries[0];
      pause();
      clearPreview();
      buildTrack(subset);
      const index = Math.max(0, entries.indexOf(event));
      if (windowAnchor && !lens.hidden) {
        const start = entries.findIndex(entry => entry.id === windowAnchor);
        if (start >= 0 && start + DETAIL_STOPS <= total && index >= start && index < start + DETAIL_STOPS)
          drawTicks(start);
      }
      if (opened) return select(index, true);
      const fromLaunch = document.activeElement === launch;
      const usingKeyboard = document.activeElement?.matches(":focus-visible") &&
        (fromLaunch || document.activeElement.closest(".relation-branch,.relation-leaf"));
      opened = true;
      host.dataset.open = "true";
      launch.setAttribute("aria-expanded", "true");
      launch.setAttribute("aria-pressed", "true");
      free.setAttribute("aria-pressed", "false");
      panel.inert = false;
      panel.setAttribute("aria-hidden", "false");
      select(index, true);
      if (opened && (fromLaunch || usingKeyboard)) {
        const target = usingKeyboard ? (range.disabled ? find("close") : range) : panel;
        target.focus({ preventScroll: true });
      }
    }

    function close() {
      if (!opened) return;
      const returnFocus = host.contains(document.activeElement);
      pause();
      clearPreview();
      opened = false;
      host.dataset.open = "false";
      launch.setAttribute("aria-expanded", "false");
      launch.setAttribute("aria-pressed", "false");
      free.setAttribute("aria-pressed", "true");
      panel.inert = true;
      panel.setAttribute("aria-hidden", "true");
      onClose?.();
      if (returnFocus && !opened) free.focus({ preventScroll: true });
    }

    launch.addEventListener("click", () => {
      if (opened) range.focus({ preventScroll: true });
      else open(allEntries.indexOf(entries[selected]));
    });
    function switchTrack(subset) {
      const current = entries[selected];
      pause();
      clearPreview();
      buildTrack(subset);
      selected = entries.indexOf(current);
      finishScaleChange(current);
    }
    function finishScaleChange(current) {
      updateSelection();
      if (!reducedMotion.matches)
        find("ticks").animate([{opacity:.2,transform:"translateY(-3px)"},{opacity:1,transform:"none"}],
          {duration:170,easing:"ease-out"});
      onTrackChange?.(current,trackScope);
      range.focus({preventScroll:true});
    }
    lens.addEventListener("click", () => {
      pause();
      clearPreview();
      drawTicks(magnified ? null : firstNear(selected));
      finishScaleChange(entries[selected]);
    });
    world.addEventListener("click", () => switchTrack(null));
    site.addEventListener("click", () => { if (availableSite) switchTrack(availableSite); });
    siteStops.addEventListener("click", e => {
      const stop = e.target.closest("button[data-index]");
      if (stop) set(Number(stop.dataset.index));
    });
    function previewStop(event) {
      const stop = event.target.closest("button[data-index]");
      if (stop) previewAt(Number(stop.dataset.index));
    }
    siteStops.addEventListener("pointerover", event => {
      if (event.pointerType !== "touch") previewStop(event);
    });
    siteStops.addEventListener("pointerleave", clearPreview);
    siteStops.addEventListener("focusin", previewStop);
    siteStops.addEventListener("focusout", clearPreview);
    free.addEventListener("click", close);
    date.addEventListener("click", () => { pause(); onInspect?.(entries[selected]); });
    find("close").addEventListener("click", close);
    play.addEventListener("click", togglePlayback);
    previous.addEventListener("click", () => set(selected - 1));
    next.addEventListener("click", () => set(selected + 1));
    range.addEventListener("input", () => {
      if (touchPointer === null) set(range.valueAsNumber);
      else range.value = String(selected);
    });
    range.addEventListener("pointerdown", event => {
      if (!event.isPrimary) return;
      pause();
      clearPreview();
      track.dataset.scrubbing = "true";
      if (event.pointerType === "touch") {
        event.preventDefault();
        touchPointer = event.pointerId;
        range.setPointerCapture(touchPointer);
        previewAt(tickAt(event.clientX));
      }
    });
    function tickAt(clientX) {
      const box = rail.getBoundingClientRect();
      const fraction = (clientX - box.left) / Math.max(1, box.width);
      return firstTick + Math.round(Math.max(0, Math.min(1, fraction)) * (lastTick - firstTick));
    }
    range.addEventListener("pointerup", (event) => {
      if (event.pointerId === touchPointer) {
        touchPointer = null;
        set(tickAt(event.clientX));
      }
    });
    for (const type of ["pointerup", "pointercancel", "lostpointercapture", "blur"]) {
      range.addEventListener(type, event => {
        if (touchPointer !== null && event.pointerId !== undefined && event.pointerId !== touchPointer) return;
        touchPointer = null;
        delete track.dataset.scrubbing;
        clearPreview();
      });
    }
    range.addEventListener("pointerleave", () => { if (touchPointer === null) clearPreview(); });
    range.addEventListener("pointermove", (event) => {
      if (event.pointerType === "touch" && event.pointerId !== touchPointer) return;
      if (touchPointer === null && event.buttons) return clearPreview();
      previewAt(tickAt(event.clientX));
    });
    host.addEventListener("keydown", (event) => {
      if (!opened) return;
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        close();
      } else if (event.target === range && event.key === " ") {
        event.preventDefault();
        event.stopPropagation();
        togglePlayback();
      } else if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End", "PageUp", "PageDown"].includes(event.key)) {
        event.stopPropagation();
        if (event.target !== range) return;
        pause();
        const forward = event.key === "ArrowRight" || event.key === "ArrowUp";
        const backward = event.key === "ArrowLeft" || event.key === "ArrowDown";
        if (magnified && ((forward && selected === lastTick && selected < last) ||
            (backward && selected === firstTick && selected > 0))) {
          event.preventDefault();
          set(selected + (forward ? 1 : -1));
        }
      }
    });
    document.addEventListener("visibilitychange", () => { if (document.hidden) pause(); });
    updateSelection();
    return { open, close, set, pause, switchTrack, isOpen: () => opened, scope: () => trackScope,
      windowAnchor: () => magnified ? entries[firstTick].id : null };
  };
})();
