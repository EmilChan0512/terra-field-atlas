"use strict";

// Ordered by the scenes in the main story. The clock text always comes from each source record.
window.createOperationRoute = function createOperationRoute(root, records) {
  const stations = [
    ["chernobog-doctor-awakens","博士苏醒"],
    ["chernobog-field-command","接手指挥"],
    ["chernobog-rescue-third-phase","穿越街区"],
    ["chernobog-final-retreat","最终撤退"],
    ["lungmen-rescue-four-days","外环简报"],
    ["lungmen-quarantine-arrival","检疫口会合"]
  ].map(([key,label]) => ({record:records.get("note:"+key),label})).filter(station=>station.record);
  let keyboardDestination = null;

  function stationLink(station) {
    const link = document.createElement("a");
    link.href = "#" + new URLSearchParams({record:station.record.id,place:station.record.places[0].region});
    link.dataset.operationRecord = station.record.id;
    return link;
  }
  function centerStation(track, link, animate = false) {
    const left = link.offsetLeft - (track.clientWidth - link.offsetWidth) / 2;
    const smooth = animate && !matchMedia("(prefers-reduced-motion:reduce)").matches;
    track.scrollTo({left,behavior:smooth ? "smooth" : "auto"});
  }
  root.addEventListener("click", event => {
    const link = event.target.closest("a[data-operation-record]");
    if (!link || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    keyboardDestination = event.detail === 0 && link.hash !== location.hash ? link.dataset.operationRecord : null;
  });
  root.addEventListener("keydown", event => {
    const link = event.target.closest(".operation-stations a");
    if (!link || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const track = link.parentElement;
    let target;
    switch (event.key) {
      case "ArrowLeft": target = link.previousElementSibling; break;
      case "ArrowRight": target = link.nextElementSibling; break;
      case "Home": target = track.firstElementChild; break;
      case "End": target = track.lastElementChild; break;
      default: return;
    }
    event.preventDefault();
    event.stopPropagation();
    if (target) {
      target.focus({preventScroll:true});
      centerStation(track,target,true);
    }
  });

  return function showRoute(content, record, historical) {
    const station = stations.find(item=>item.record.id === record.id);
    if (!station) return;
    if (historical) {
      const link = stationLink(station);
      link.className = "operation-entry";
      link.textContent = "在自由探索追踪行动";
      content.querySelector(".relation-evidence").after(link);
      return;
    }
    const route = document.createElement("nav");
    route.className = "operation-route";
    route.setAttribute("aria-label","切尔诺伯格营救行动 · 剧情顺序");
    const header = document.createElement("div");
    header.className = "operation-caption";
    const heading = document.createElement("strong");
    heading.textContent = "营救行动 · 剧情顺序";
    const clock = document.createElement("span");
    clock.textContent = station.record.times[0].raw;
    header.append(heading,clock);
    const track = document.createElement("div");
    track.className = "operation-stations";
    let active;
    for (const item of stations) {
      const link = stationLink(item);
      link.textContent = item.label;
      link.title = item.record.title;
      link.setAttribute("aria-description",item.record.times[0].raw + "，" + item.record.title);
      if (item === station) {
        link.setAttribute("aria-current","step");
        active = link;
      }
      track.append(link);
    }
    route.append(header,track);
    content.querySelector(".relation-tags").after(route);
    centerStation(track,active);
    if (keyboardDestination === record.id) {
      keyboardDestination = null;
      active.focus({preventScroll:true});
    }
  };
};
