if (window.parent !== window && new URLSearchParams(location.search).get("map") === "1") {
  document.documentElement.classList.add("from-atlas");
  document.querySelector('[data-view="live"]').click();
  document.addEventListener("keydown", event => {
    if (event.key !== "Escape" || document.fullscreenElement || document.querySelector(".fallback-full")) return;
    event.preventDefault();
    window.parent.postMessage("terra:close-region-scene", "*");
  },true);
}
