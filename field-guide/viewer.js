(() => {
  "use strict";
  const dialog = document.getElementById("field-guide-dialog");
  const closeButton = dialog.querySelector("button");
  const title = document.getElementById("field-guide-title");
  const source = dialog.querySelector(".scene-source");
  const period = dialog.querySelector(".scene-period");
  let opener;
  let leaving;
  function dismiss() {
    if (leaving || !dialog.open) return;
    if (!dialog.classList.contains("scene-dialog") || matchMedia("(prefers-reduced-motion: reduce)").matches) return dialog.close();
    leaving = dialog.animate([{opacity:1,transform:"none"},{opacity:0,transform:"translateY(5px) scale(.985)"}],
      {duration:140,easing:"ease-in",fill:"forwards"});
    leaving.onfinish=()=>dialog.close();
  }

  document.addEventListener("click", (event) => {
    const entry = event.target.closest("[data-field-guide],[data-scene-open]");
    if (!entry || dialog.open || event.defaultPrevented || event.button !== 0 ||
        event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    opener = entry;
    const region = entry.dataset.sceneOpen;
    const scene = window.atlasScenery.get(region);
    title.textContent = scene?.title || "地点与生物图鉴";
    source.hidden = !scene;
    period.hidden = !scene?.period;
    if (scene?.period) {
      period.href = scene.period;
      period.textContent = scene.date + " · 在年表定位";
    } else period.removeAttribute("href");
    if (scene) {
      source.href=scene.url;
      source.textContent=scene.sourceLabel || scene.film+" · 原片";
    }
    dialog.classList.toggle("scene-dialog",!!scene);
    if (scene && !scene.frame) {
      dialog.append(window.atlasScenery.view(region,true));
    } else {
      const frame = document.createElement("iframe");
      frame.title = scene?.title || entry.getAttribute("aria-label") || entry.textContent.trim();
      frame.allowFullscreen = true;
      frame.src = scene?.frame || entry.getAttribute("href") || entry.dataset.fieldGuide;
      dialog.append(frame);
    }
    dialog.showModal();
    (dialog.querySelector("terra-scenery") || closeButton).focus({ preventScroll: true });
  });
  closeButton.addEventListener("click",dismiss);
  dialog.addEventListener("cancel",event=>{
    if (dialog.classList.contains("scene-dialog")) {event.preventDefault(); dismiss();}
  });
  window.addEventListener("message",event=>{
    const frame=dialog.querySelector("iframe");
    if (dialog.open && frame && event.source===frame.contentWindow && event.data==="terra:close-region-scene") dismiss();
  });
  dialog.addEventListener("close", () => {
    leaving?.cancel(); leaving=null;
    dialog.querySelector("iframe,terra-scenery")?.remove();
    if (opener?.isConnected && opener.offsetWidth) opener.focus({ preventScroll: true });
    opener = null;
  });
})();
