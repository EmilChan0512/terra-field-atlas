"use strict";

(() => {
  document.getElementById("film-edition-list").innerHTML = window.ATLAS_ORIGINAL_SOURCES.renderFilmList();
  const data = window.ATLAS_LIBRARY_DATA;
  const shelf = document.getElementById("library-sources");
  const category = shelf.querySelector("[data-category]");
  const pick = shelf.querySelector("[data-book]");
  const list = shelf.querySelector("ol");
  const mapLink = shelf.querySelector("[data-map-link]");
  const makeLink = (title, url) => {
    const a = document.createElement("a");
    a.href = url;
    a.textContent = title;
    return a;
  };
  for (const kind of ["主题曲", "活动长篇", "故事集", "干员密录", "干员档案", "官方漫画"])
    category.add(new Option(kind, kind));
  function showBook() {
    const book = data.books.find(b => b.id === pick.value);
    if (!book) return;
    mapLink.href = "../index.html#record=" + encodeURIComponent(book.id);
    mapLink.textContent = "在地图上读《" + book.name + "》";
    const rows = document.createDocumentFragment();
    function add(title, url) {
      const li = document.createElement("li");
      li.append(makeLink(title, url));
      rows.append(li);
      return li;
    }
    if (book.profile) {
      add("基础档案 · 第" + book.baseLine + "行", data.handbook + "#L" + book.baseLine);
      if (book.introLine) add("客观履历 · 第" + book.introLine + "行", data.handbook + "#L" + book.introLine);
    } else for (const part of book.parts) {
      const li = add(part.label, window.atlasPartSource(book, part));
      if (part.intro) li.append(" · ", makeLink("国服梗概", data.base + "story/%5Buc%5Dinfo/" + part.key));
    }
    list.replaceChildren(rows);
  }
  function showCategory() {
    pick.replaceChildren();
    for (const book of data.books) if (book.kind === category.value) pick.add(new Option(book.name,book.id));
    showBook();
  }
  category.addEventListener("change",showCategory);
  pick.addEventListener("change",showBook);
  showCategory();

  const kb = window.TERRA_KNOWLEDGE;
  const notes = document.getElementById("editorial-captions");
  // Imported official evidence already has individual cards earlier in this catalogue.
  const additions = kb.records.filter(r => r.id.startsWith("doc:") || r.id.startsWith("note:") ||
    (r.id.startsWith("evt:") && r.refs.some(ref => !ref.startsWith("orig:"))));
  for (const row of additions) {
    const li = document.createElement("li");
    li.id = row.id;
    li.append(makeLink(row.title, "../index.html#record=" + encodeURIComponent(row.id)));
    const evidence = document.createElement("details");
    const summary = document.createElement("summary");
    summary.textContent = "原作依据 · " + row.refs.length;
    evidence.append(summary);
    for (const ref of row.refs) {
      const s = kb.sources[ref];
      const entry = document.createElement("div");
      entry.className = "original-entry";
      const host = new URL(s.url,document.baseURI).hostname;
      const access = host === "github.com" ? "国服原文镜像" : host === "prts.wiki" ? "社区对读" : "";
      entry.append(makeLink([s.publisher,s.title,s.locator,access].filter(Boolean).join(" · "),s.url));
      if (s.scope) {
        const scope = document.createElement("p");
        scope.textContent = s.scope;
        entry.append(scope);
      }
      if (s.officialUrl) entry.append(" · ",makeLink(s.officialRole || "官方入口",s.officialUrl));
      if (s.assetUrl) entry.append(" · ", makeLink("游戏美术资源镜像", s.assetUrl));
      evidence.append(entry);
    }
    li.append(evidence);
    notes.append(li);
  }
  function revealCitation() {
    let id;
    try { id = decodeURIComponent(location.hash.slice(1)); } catch { return; }
    const item = document.getElementById(id);
    if (item?.parentNode !== notes) return;
    item.querySelector("details").open = true;
    item.scrollIntoView({block:"start"});
  }
  revealCitation();
  window.addEventListener("hashchange",revealCitation);
})();

