"use strict";

(() => {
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
  const additions = kb.records.filter(r => r.id.startsWith("note:") ||
    (r.id.startsWith("evt:") && r.refs.some(ref => !ref.startsWith("orig:"))));
  for (const row of additions) {
    const li = document.createElement("li");
    li.id = row.id;
    li.append(makeLink(row.title, "../index.html#record=" + encodeURIComponent(row.id)));
    for (const ref of row.refs) {
      const s = kb.sources[ref];
      li.append(" · ", makeLink([s.publisher, s.title, s.locator].filter(Boolean).join(" · "), s.url));
      if (s.assetUrl) li.append(" · ", makeLink("游戏美术资源镜像", s.assetUrl));
    }
    notes.append(li);
  }
})();

