(() => {
  "use strict";
  const dialog = document.getElementById("field-guide-dialog");
  const closeButton = dialog.querySelector("button");
  const title = document.getElementById("field-guide-title");
  const source = dialog.querySelector(".scene-source");
  const period = dialog.querySelector(".scene-period");
  let opener;
  let leaving;
  let address;
  function markReading(record) {
    if (!address || record === address.record) return;
    const first = !address.record;
    address.record = record;
    const hash = "#" + new URLSearchParams({place:address.region,scene:record});
    const state = {...history.state,atlasScene:{region:address.region,base:address.base,pushed:address.pushed}};
    if (first && address.newEntry) history.pushState(state,"",hash);
    else history.replaceState(state,"",hash);
  }
  function showReadings(scene, region, preferred) {
    const notes = document.createElement("section");
    notes.className = "city-notes";
    notes.setAttribute("aria-label","街巷场记");
    const kb = window.TERRA_KNOWLEDGE;
    const pictures = new Map();
    for (const entry of scene.readings) {
      const row = kb.records.find(item=>item.id === entry.record);
      if (!row) continue;
      const article = document.createElement("article");
      article.dataset.record = row.id;
      article.setAttribute("aria-label",entry.title);
      const caption = document.createElement("small");
      const clock = row.times.find(time=>time.clock)?.clock;
      const place = row.places.find(place=>place.region === region);
      caption.textContent = clock
        ? [clock.hour,clock.minute].map(part=>String(part).padStart(2,"0")).join(":")+" · 年份未定"
        : scene.followArtwork ? row.times[0]?.raw : place.role+" · "+place.name;
      const heading = document.createElement("h2");
      const link = document.createElement("a");
      link.href = "#"+new URLSearchParams({record:row.id,place:entry.region});
      link.textContent = entry.title;
      link.addEventListener("click",event=>{
        if (link.hash === location.hash && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey)
          dismiss();
      });
      heading.append(link);
      const copy = document.createElement("p");
      copy.textContent = entry.body || row.text;
      const details = document.createElement("details");
      const summary = document.createElement("summary");
      summary.textContent = "原作出处";
      details.append(summary);
      const refs = new Map(row.refs.map(id=>kb.sources[id]).map(item=>[item.url,item]));
      for (const ref of refs.values()) {
        const sourceLink = document.createElement("a");
        sourceLink.href = ref.url;
        sourceLink.target = "_blank";
        sourceLink.rel = "noopener";
        sourceLink.textContent = ref.title.replace("《明日方舟》国服客户端 · ","")+" · "+ref.locator;
        details.append(sourceLink);
      }
      article.append(caption,heading,copy,details);
      notes.append(article);
      if (scene.followArtwork && row.sceneArt) {
        const art = [...refs.values()].find(item=>item.assetUrl);
        if (art) pictures.set(article,{art,picture:row.sceneArt});
      }
    }
    dialog.append(notes);
    if (notes.children.length) followReadings(notes,pictures,scene.journey,preferred);
  }
  function followReadings(notes,pictures,hasJourney,preferred) {
    const view = dialog.querySelector("terra-scenery");
    const image = view?.querySelector("image");
    const credit = document.createElement("span");
    credit.className = "scenery-credit";
    credit.hidden = true;
    if (pictures.size) view.append(credit);
    let active, frame, jumpPosition;
    const items = [...notes.children];
    const articles = new Map(items.map(article=>[article.dataset.record,article]));
    const first = articles.has(preferred) ? preferred : articles.keys().next().value;
    const journey = hasJourney ? window.createJourneyMap?.(window.TERRA_KNOWLEDGE.records, jumpTo, first) : null;
    if (journey) notes.before(journey.element);
    function jumpTo(id) {
      const article = articles.get(id);
      if (!article) return;
      select(article);
      const offset = article.getBoundingClientRect().top - notes.getBoundingClientRect().top;
      notes.scrollTop += offset - 6;
      jumpPosition = notes.scrollTop;
    }
    function select(article) {
      if (!article || active === article) return;
      active?.removeAttribute("data-current");
      active = article;
      journey?.select(article.dataset.record);
      article.setAttribute("data-current","");
      markReading(article.dataset.record);
      if (!pictures.has(article)) return;
      const {art,picture} = pictures.get(article);
      view.setAttribute("aria-busy","true");
      const loaded = new Image();
      loaded.src = picture.image;
      loaded.decode().then(()=>{
        if (active !== article || !notes.isConnected) return;
        const changed = image.getAttribute("href") !== picture.image;
        image.setAttribute("href",picture.image);
        view.setAttribute("aria-busy","false");
        view.setAttribute("aria-label",picture.alt);
        credit.textContent = picture.caption || "";
        credit.hidden = !picture.caption;
        source.href = art.url;
        source.textContent = art.title+" · 原作场景";
        if (changed && !matchMedia("(prefers-reduced-motion:reduce)").matches)
          view.animate([{opacity:.65},{opacity:1}],{duration:210,easing:"ease-out"});
      }).catch(()=>{
        if (active !== article || !notes.isConnected) return;
        image.removeAttribute("href");
        credit.hidden = true;
        view.setAttribute("aria-busy","false");
        view.setAttribute("aria-label",picture.alt+" · 图片未能载入");
        source.href = art.url;
        source.textContent = "查看原作场景";
      });
    }
    function followScroll() {
      frame = 0;
      if (!notes.isConnected || jumpPosition === notes.scrollTop) return;
      jumpPosition = undefined;
      const viewport = notes.getBoundingClientRect();
      const last = items.at(-1);
      if (notes.scrollTop > 0 && last.getBoundingClientRect().bottom <= viewport.bottom + 2) return select(last);
      const readingLine = viewport.top + notes.clientHeight * .35;
      select(items.find(item=>item.getBoundingClientRect().bottom > readingLine) || items.at(-1));
    }
    notes.addEventListener("scroll",()=>{
      if (!frame) frame = requestAnimationFrame(followScroll);
    },{passive:true});
    notes.addEventListener("focusin",event=>{
      cancelAnimationFrame(frame); frame = 0;
      select(event.target.closest("article"));
      jumpPosition = notes.scrollTop;
    });
    select(articles.get(first));
    if (preferred && articles.has(preferred)) requestAnimationFrame(()=>{
      if (notes.isConnected) jumpTo(preferred);
    });
  }
  function dismiss() {
    if (leaving || !dialog.open) return;
    function finish() {
      const last = address;
      dialog.close();
      if (!last) return;
      if (last.pushed) history.back();
      else {
        const state = {...history.state};
        delete state.atlasScene;
        history.replaceState(state,"",last.base);
      }
    }
    if (!dialog.classList.contains("scene-dialog") || matchMedia("(prefers-reduced-motion: reduce)").matches) return finish();
    leaving = dialog.animate([{opacity:1,transform:"none"},{opacity:0,transform:"translateY(5px) scale(.985)"}],
      {duration:140,easing:"ease-in",fill:"forwards"});
    leaving.onfinish=finish;
  }

  function open(entry,region,preferred,saved,fromLink) {
    const scene = window.atlasScenery.get(region);
    opener = entry;
    if (scene?.readings) {
      address = {region,base:saved?.base || location.hash || "#" + new URLSearchParams({place:region}),
        pushed:fromLink ? !!saved?.pushed : true, newEntry:!fromLink};
    }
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
    dialog.classList.toggle("with-readings",!!scene?.readings);
    dialog.classList.toggle("reading-walk",!!scene?.followArtwork);
    if (scene && !scene.frame) {
      dialog.append(window.atlasScenery.view(region,true));
    } else {
      const frame = document.createElement("iframe");
      frame.title = scene?.title || entry.getAttribute("aria-label") || entry.textContent.trim();
      frame.allowFullscreen = true;
      frame.src = scene?.frame || entry.getAttribute("href") || entry.dataset.fieldGuide;
      dialog.append(frame);
    }
    dialog.classList.toggle("with-journey",!!scene?.journey);
    if (scene?.readings) showReadings(scene,region,preferred);
    dialog.showModal();
    (dialog.querySelector("terra-scenery") || closeButton).focus({ preventScroll: true });
  }

  document.addEventListener("click",event=>{
    const entry = event.target.closest("[data-field-guide],[data-scene-open]");
    if (!entry || dialog.open || event.defaultPrevented || event.button !== 0 ||
        event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const chosen = entry.closest(".relation-dock")?.querySelector(".relation-list [aria-pressed=true]")?.dataset.record;
    open(entry,entry.dataset.sceneOpen,chosen);
  });
  window.atlasFieldGuide = {
    openReading(region,record,saved) {
      const entry = document.querySelector('#pin-scenery[data-scene-open="'+CSS.escape(region)+'"]');
      open(entry,region,record,saved,true);
    },
    closeForNavigation() {
      if (!dialog.open) return;
      dialog.close();
      clear(false);
    }
  };
  closeButton.addEventListener("click",dismiss);
  dialog.addEventListener("cancel",event=>{
    if (dialog.classList.contains("scene-dialog")) {event.preventDefault(); dismiss();}
  });
  window.addEventListener("message",event=>{
    const frame=dialog.querySelector("iframe");
    if (dialog.open && frame && event.source===frame.contentWindow && event.data==="terra:close-region-scene") dismiss();
  });
  function clear(restoreFocus) {
    leaving?.cancel(); leaving=null;
    address = null;
    dialog.querySelector("iframe,terra-scenery")?.remove();
    dialog.querySelector(".city-notes")?.remove();
    dialog.querySelector(".journey-map")?.remove();
    if (restoreFocus && opener?.isConnected && opener.offsetWidth) opener.focus({ preventScroll: true });
    opener = null;
  }
  dialog.addEventListener("close",()=>{ if (!dialog.open) clear(true); });
})();
