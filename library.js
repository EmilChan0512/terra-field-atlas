"use strict";

window.atlasPartSource = (book, part) => book.kind === "官方漫画"
  ? "https://comic.hypergryph.com/terra-historicus/comic/" + book.id.slice(6) + "/episode/" + part.key
  : window.ATLAS_LIBRARY_DATA.base + "story/" + part.key;

window.createAtlasLibrary = function createAtlasLibrary(knowledge, lore, escape) {
  const data = window.ATLAS_LIBRARY_DATA;
  const books = new Map(data.books.map(book => [book.id, book]));
  const bySource = new Map();
  const bookRecords = new Map();
  const regions = new Map();
  const related = new Map();
  const partURL = window.atlasPartSource;
  const partId = (book, part) => book.id + "~" + part.key;
  function add(map, key, value) {
    if (!map.has(key)) map.set(key, new Set());
    map.get(key).add(value);
  }
  for (const book of books.values()) {
    if (book.region) add(regions, book.region, book.id);
    for (const part of book.parts || []) bySource.set(partURL(book, part), partId(book, part));
  }
  for (const record of knowledge.records) {
    const matches = new Map();
    for (const id of record.entities) if (books.has(id)) matches.set(id, id);
    for (const ref of record.refs) {
      const match = bySource.get(knowledge.sources[ref].url.split("#")[0]);
      if (match) {
        matches.set(match.split("~")[0], match);
        add(bookRecords, match, record);
      }
    }
    for (const [bookId, match] of matches) {
      add(related, record.id, match);
      add(bookRecords, bookId, record);
      for (const place of record.places) add(regions, place.region, bookId);
    }
  }
  function resolve(id) {
    if (typeof id !== "string") return null;
    const [key, partKey] = id.split("~");
    const book = books.get(key);
    if (!book) return null;
    const part = partKey ? book.parts?.find(s => s.key === partKey) : book.parts?.[0];
    return partKey && !part ? null : {book, part};
  }
  const normalize = text => String(text || "").normalize("NFKC").toLowerCase().replace(/\s+/g, "");
  const searchIndex = data.books.map(book => ({
    book, name: normalize(book.name), alias: normalize(book.alias),
    parts: book.parts?.map(part => normalize(part.label))
  }));
  function find(term) {
    const q = normalize(term);
    if (!q) return [];
    const words = term.trim().split(/\s+/).map(normalize);
    const matches = [];
    for (const {book, name, alias, parts} of searchIndex) {
      if (name.includes(q) || alias.includes(q)) {
        matches.push({id:book.id, title:book.name, label:book.kind,
          rank:name === q || alias === q ? 0 : 1});
      } else if (parts) {
        for (let i = 0; i < parts.length; i++) {
          if (!words.every(word => parts[i].includes(word) || name.includes(word))) continue;
          const part = book.parts[i];
          matches.push({id:partId(book, part), title:book.name, label:part.label, rank:2});
        }
      }
    }
    return matches.sort((a,b) => a.rank - b.rank);
  }
  function row(id) {
    if (id?.startsWith("shelf:")) {
      const region = id.slice(6);
      if (!regions.has(region)) return null;
      return {id, title:"地区书目", kind:String(regions.get(region).size) + " 项", region, shelf:true, places:[], entities:[], times:[]};
    }
    const item = resolve(id);
    if (!item) return null;
    const {book, part} = item;
    const places = book.region ? [{region:book.region, role:book.profile["产地"] ? "产地":"出身地",
      name:book.profile["产地"] || book.profile["出身地"]}] : [];
    // The wire belongs to the cited passage. A different scene in this work has its own geography.
    const records = part && bookRecords.get(partId(book, part));
    if (records?.size === 1) {
      const [record] = records;
      if (record.refs.every(ref => knowledge.sources[ref].url.split("#")[0] === partURL(book,part)))
        places.push(...record.places);
    }
    return {id, title:book.name, kind:book.kind, book, part, places, entities:[], times:[]};
  }
  function button(id, label, extra = "") {
    return '<button type="button" class="library-link" data-read="' + escape(id) + '"' + extra + '>' + escape(label) + '</button>';
  }
  function relatedLinks(record) {
    return [...(related.get(record.id) || [])].map(id => {
      const {book} = resolve(id);
      const verb = book.kind === "官方漫画" ? "逐话阅读" : book.profile ? "干员档案" : "逐幕阅读";
      return button(id, verb + " · " + book.name);
    }).join("");
  }
  function renderShelf(region) {
    const groups = new Map();
    for (const id of regions.get(region) || []) {
      const book = books.get(id);
      add(groups, book.profile ? "档案人物" : "关联作品", book);
    }
    return '<h3>' + escape(lore[region].name) + '书目</h3>' + [...groups].reverse().map(([kind, list]) =>
      '<div class="library-group"><h4>' + kind + ' <small>' + list.size + '</small></h4><div class="library-titles">' +
      [...list].map(book => button(book.id, book.name)).join("") + '</div></div>').join("");
  }
  function anchor(url, label) {
    return '<a target="_blank" rel="noopener noreferrer" href="' + escape(url) + '">' + escape(label) + '</a>';
  }
  function reading(r) {
    if (r.shelf) return renderShelf(r.region);
    const {book, part} = r;
    const heading = '<small class="relation-kind">' + escape(book.kind) + '</small><h3>' + escape(book.name) + '</h3>';
    let body;
    if (book.profile) {
      const fields = Object.entries(book.profile).map(([key,value]) =>
        '<div><dt>' + escape(key) + '</dt><dd>' + escape(value) + '</dd></div>').join("");
      body = '<dl class="library-fields">' + fields + '</dl>' +
        (book.intro ? '<p>' + escape(book.intro) + '</p>' : "") +
        '<div class="library-origins"><small>鹰角网络 · 国服干员档案 · 社区镜像</small>' +
        anchor(data.handbook + "#L" + book.baseLine, "基础档案 · 第" + book.baseLine + "行") +
        (book.introLine ? anchor(data.handbook + "#L" + book.introLine, "客观履历 · 第" + book.introLine + "行") : "") + '</div>' +
        book.memories.map(id => button(id, "干员密录 · " + books.get(id).name)).join("");
    } else {
      const comic = book.kind === "官方漫画";
      const unit = comic ? "话" : "幕";
      const i = book.parts.indexOf(part);
      const picker = '<div class="library-pager"><button type="button" aria-label="上一' + unit + '" data-read="' +
        escape(i > 0 ? partId(book, book.parts[i - 1]) : "") + '"' + (i ? '' : ' disabled') + '>‹</button>' +
        '<label><span>' + (i+1) + ' / ' + book.parts.length + ' ' + unit + '</span><select aria-label="选择' + (comic ? "漫画话数" : "剧情场景") + '">' +
        book.parts.map((s,j) => '<option value="' + escape(partId(book,s)) + '"' + (i === j ? " selected" : "") + '>' +
          escape(s.label) + '</option>').join("") + '</select></label><button type="button" aria-label="下一' + unit +
        '" data-read="' + escape(i+1 < book.parts.length ? partId(book,book.parts[i+1]) : "") + '"' +
        (i+1 === book.parts.length ? ' disabled' : '') + '>›</button></div>';
      body = picker + (part.intro ? '<p>' + escape(part.intro) + '</p>' : "") +
        '<div class="library-origins"><small>' + (comic ? "鹰角网络 · 泰拉记事社" : "鹰角网络 · 国服剧情回顾 · 社区镜像") +
        '</small>' + anchor(partURL(book, part), comic ? "阅读本话" : "本幕脚本原文") +
        (part.intro ? anchor(data.base + "story/%5Buc%5Dinfo/" + part.key, "游戏内梗概") : "") + '</div>';
    }
    const facts = bookRecords.get(part ? partId(book,part) : book.id);
    const evidenceLinks = [...(facts || [])].map(rec => '<button type="button" class="library-link" data-fact="' +
      escape(rec.id) + '">地图记录 · ' + escape(rec.title) + '</button>').join("");
    return heading + body + evidenceLinks;
  }
  return {row, find, reading, relatedLinks};
};

