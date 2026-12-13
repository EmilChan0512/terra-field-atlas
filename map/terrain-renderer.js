"use strict";

(() => {
  const root = document.currentScript?.src
    ? new URL(".", document.currentScript.src)
    : new URL("map/", document.baseURI);
  const WORLD_WIDTH = 1600;
  const WORLD_HEIGHT = 1000;
  const LEVELS = {
    3: { span: 200, columns: 8, rows: 5 },
    8: { span: 100, columns: 16, rows: 10 },
  };
  let vectorPromise;
  let vectors;

  function prepareVectors() {
    if (!vectorPromise) {
      vectorPromise = new Promise((resolve) => {
        function build() {
          const data = window.TerraTerrainVectors;
          if (data) {
            const paths = (segments) => segments.map(([left, top, right, bottom, path]) =>
              ({ left, top, right, bottom, path: new Path2D(path) }));
            vectors = { coast: paths(data.coast), streams: paths(data.streams) };
          }
          resolve();
        }
        if (window.TerraTerrainVectors) return build();
        const script = document.createElement("script");
        script.onload = build;
        script.onerror = () => resolve();
        script.src = new URL("terrain-vectors.js", root).href;
        document.head.append(script);
      });
    }
    return vectorPromise;
  }

  function visibleTiles(level, view) {
    const grid = LEVELS[level];
    const halfWidth = view.width / (2 * view.scale);
    const halfHeight = view.height / (2 * (view.scaleY || view.scale));
    const left = Math.max(0, Math.floor((view.x - halfWidth) / grid.span));
    const right = Math.min(grid.columns - 1, Math.floor((view.x + halfWidth) / grid.span));
    const top = Math.max(0, Math.floor((view.y - halfHeight) / grid.span));
    const bottom = Math.min(grid.rows - 1, Math.floor((view.y + halfHeight) / grid.span));
    const result = [];
    for (let row = top; row <= bottom; row++) {
      for (let column = left; column <= right; column++) {
        result.push({
          key: "tiles/" + view.palette + "/" + level + "/" + column + "-" + row + ".webp",
          x: column * grid.span,
          y: row * grid.span,
          span: grid.span,
        });
      }
    }
    result.sort((a, b) =>
      Math.hypot(a.x + a.span / 2 - view.x, a.y + a.span / 2 - view.y) -
      Math.hypot(b.x + b.span / 2 - view.x, b.y + b.span / 2 - view.y));
    return result;
  }

  function coastline(ctx, view) {
    if (!vectors) return;
    const s = view.scale;
    const film = view.palette !== "survey";
    ctx.save();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = .8 / s;
    ctx.strokeStyle = film ? "rgba(254,255,253,.49)" : "rgba(211,216,174,.63)";
    const halfWidth = view.width / (2 * s);
    const halfHeight = view.height / (2 * (view.scaleY || s));
    const inView = (g) => g.right >= view.x - halfWidth && g.left <= view.x + halfWidth &&
      g.bottom >= view.y - halfHeight && g.top <= view.y + halfHeight;
    // The white relief uses a column coastline. A survey outline belongs only to the survey sheet.
    if (!film) for (const section of vectors.coast) if (inView(section)) ctx.stroke(section.path);
    ctx.lineWidth = .64 / s + .18;
    ctx.strokeStyle = film ? "rgba(85,139,151,.56)" : "rgba(44,78,65,.82)";
    for (const section of vectors.streams) if (inView(section)) ctx.stroke(section.path);
    ctx.restore();
  }

  function featherEdges(ctx) {
    ctx.save();
    ctx.globalCompositeOperation = "destination-out";
    const strip = (ax, ay, bx, by, x, y, w, h) => {
      const fade = ctx.createLinearGradient(ax, ay, bx, by);
      fade.addColorStop(0, "#000");
      fade.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = fade;
      ctx.fillRect(x, y, w, h);
    };
    strip(0, 0, 35, 0, 0, 0, 35, WORLD_HEIGHT);
    strip(WORLD_WIDTH, 0, WORLD_WIDTH - 35, 0, WORLD_WIDTH - 35, 0, 35, WORLD_HEIGHT);
    strip(0, 0, 0, 29, 0, 0, WORLD_WIDTH, 29);
    strip(0, WORLD_HEIGHT, 0, WORLD_HEIGHT - 29, 0, WORLD_HEIGHT - 29, WORLD_WIDTH, 29);
    ctx.restore();
  }

  function create(canvas) {
    const ctx = canvas.getContext("2d", { alpha: true });
    // P02 at 03:29 lights the relief from the east. Keep the light fixed to the plate
    // so the overview and every native tile pick up the same colour at a map point.
    const daylight = ctx?.createLinearGradient(0, 0, 466, 1382);
    if (daylight) {
      daylight.addColorStop(0, "#22322e");
      daylight.addColorStop(.35, "#695950");
      daylight.addColorStop(.65, "#a5a49a");
      daylight.addColorStop(1, "#c2b7ab");
    }
    const images = new Map();
    const previews = new Map();
    const budget = 96 * 1024 * 1024;
    let decodedBytes = 0;
    let loading = 0;
    let pending = [];
    let drawFrame = 0;
    let frame = 0;
    let view;
    let destroyed = false;
    let vectorsRequested = false;

    function invalidate() {
      if (destroyed || drawFrame || !view) return;
      drawFrame = requestAnimationFrame(() => {
        drawFrame = 0;
        paint();
      });
    }

    function loadPreview(palette) {
      if (previews.has(palette)) return previews.get(palette);
      const image = new Image();
      previews.set(palette, image);
      image.decoding = "async";
      image.onload = invalidate;
      image.onerror = () => {
        image.onerror = null;
        image.src += (image.src.includes("?") ? "&" : "?") + "retry=1";
      };
      const file = palette === "survey" ? "terrain.webp" : "terrain-" + palette + ".webp";
      image.src = new URL(file + (palette === "survey" ? "" : "?rev=6"), root).href;
      return image;
    }

    function trimCache() {
      if (decodedBytes <= budget) return;
      const old = [...images.entries()]
        .filter(([, v]) => v.ready && v.seen !== frame)
        .sort((a, b) => a[1].seen - b[1].seen);
      for (const [key, entry] of old) {
        if (decodedBytes <= budget) break;
        images.delete(key);
        decodedBytes -= entry.bytes;
      }
    }

    function replenish() {
      while (!destroyed && loading < 6 && pending.length) {
        const tile = pending.shift();
        const previous = images.get(tile.key);
        if (previous && (!previous.failed || Date.now() < previous.failed + 15000)) continue;
        const image = new Image();
        const entry = { image, ready: false, seen: frame, bytes: 0 };
        images.set(tile.key, entry);
        loading++;
        image.decoding = "async";
        image.onload = () => {
          if (destroyed) return;
          entry.ready = true;
          entry.bytes = image.naturalWidth * image.naturalHeight * 4;
          decodedBytes += entry.bytes;
          loading--;
          replenish();
          invalidate();
        };
        image.onerror = () => {
          if (destroyed) return;
          entry.failed = Date.now();
          loading--;
          replenish();
        };
        image.src = new URL(tile.key + (tile.key.startsWith("tiles/survey/") ? "" : "?rev=6"), root).href;
      }
    }

    function paint() {
      if (!view || destroyed || !ctx) return;
      frame++;
      const { width, height, x, y, scale, palette } = view;
      const dpr = window.devicePixelRatio || 1;
      const backingWidth = Math.max(1, Math.round(width * dpr));
      const backingHeight = Math.max(1, Math.round(height * dpr));
      if (canvas.width !== backingWidth || canvas.height !== backingHeight) {
        canvas.width = backingWidth;
        canvas.height = backingHeight;
        canvas.style.width = width + "px";
        canvas.style.height = height + "px";
      }
      const sx = scale * backingWidth / width;
      const sy = (view.scaleY || scale) * backingHeight / height;
      const ox = backingWidth / 2 - x * sx;
      const oy = backingHeight / 2 - y * sy;
      const world = () => ctx.setTransform(sx, 0, 0, sy, ox, oy);
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      const preview = loadPreview(palette);
      const density = Math.max(sx, sy);
      const closePlate = density > 3.55 || (scale >= 2.35 && density >= 2.65);
      const level = closePlate ? 8 : density > 1.53 ? 3 : 0;
      const wanted = level ? visibleTiles(level, view) : [];
      // All atlas relief plates are opaque. Once the visible native tiles are
      // ready, neither the overview nor a coarser plate can contribute a pixel.
      const nativeReady = wanted.length>0 && wanted.every(tile=>images.get(tile.key)?.ready);
      const previewReady = preview.complete && preview.naturalWidth>0;
      const touchesEdge = ox > -35*sx || oy > -29*sy ||
        ox+(WORLD_WIDTH-35)*sx < backingWidth || oy+(WORLD_HEIGHT-29)*sy < backingHeight;
      const needsSea = touchesEdge || (!nativeReady && !previewReady);
      if (needsSea) ctx.clearRect(0, 0, backingWidth, backingHeight);
      if (!nativeReady && previewReady) {
        world();
        ctx.drawImage(preview, 0, 0, WORLD_WIDTH, WORLD_HEIGHT);
      }
      const layers = level === 8 && !nativeReady ? [visibleTiles(3, view), wanted] : [wanted];
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      for (const layer of layers) {
        for (const tile of layer) {
          const entry = images.get(tile.key);
          if (!entry?.ready) continue;
          entry.seen = frame;
          // Adjacent tiles share device-pixel endpoints at fractional zoom and DPR.
          const l = Math.round(ox + sx * tile.x);
          const t = Math.round(oy + sy * tile.y);
          const r = Math.round(ox + sx * (tile.x + tile.span));
          const b = Math.round(oy + sy * (tile.y + tile.span));
          ctx.drawImage(entry.image, l, t, r - l, b - t);
        }
      }
      world();
      if (level && (palette === "survey" || scale > 1.65)) {
        if (!vectorsRequested) {
          vectorsRequested = true;
          prepareVectors().then(invalidate);
        }
        coastline(ctx, view);
      }
      if (touchesEdge) featherEdges(ctx);
      if (needsSea) {
        const sea = ctx.createLinearGradient(0, 0, 0, WORLD_HEIGHT);
        sea.addColorStop(0, palette === "survey" ? "#19312d" : "#759aa6");
        sea.addColorStop(1, palette === "survey" ? "#182e2b" : "#304c5c");
        ctx.globalCompositeOperation = "destination-over";
        ctx.fillStyle = sea;
        ctx.fillRect(-ox / sx - 1, -oy / sy - 1, backingWidth / sx + 2, backingHeight / sy + 2);
        ctx.globalCompositeOperation = "source-over";
      }
      if (palette === "film") {
        ctx.save();
        ctx.globalCompositeOperation = "color-dodge";
        ctx.globalAlpha = .55;
        ctx.fillStyle = daylight;
        ctx.fillRect(-ox / sx - 1, -oy / sy - 1, backingWidth / sx + 2, backingHeight / sy + 2);
        ctx.restore();
      }
      pending = wanted.filter((tile) => !images.get(tile.key)?.ready);
      trimCache();
      replenish();
    }

    return {
      render(next) {
        if (destroyed || !(next.width > 0 && next.height > 0 && next.scale > 0)) return;
        const palette = ["film", "survey", "history"].includes(next.palette) ? next.palette : "film";
        view = { ...next, palette };
        cancelAnimationFrame(drawFrame);
        drawFrame=0;
        paint();
      },
      destroy() {
        destroyed = true;
        cancelAnimationFrame(drawFrame);
        pending = [];
        for (const entry of images.values()) entry.image.onload = entry.image.onerror = null;
        for (const image of previews.values()) image.onload = null;
        images.clear();
        previews.clear();
      },
    };
  }

  window.TerraTerrain = { create };
})();
