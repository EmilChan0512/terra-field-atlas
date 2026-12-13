(() => {
  "use strict";

  window.createArchiveMotion = function createArchiveMotion(drawer, content, scrim) {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const compact = window.matchMedia("(max-width: 700px)");
    const arrive = "cubic-bezier(.18,.8,.21,1)";
    const depart = "cubic-bezier(.48,.03,.78,.32)";
    let phase = "idle";
    let origin = null;
    let finishClose = null;
    let oldPage = null;
    const shell = [];
    const pages = [];

    function cancel(group) {
      for (const animation of group.splice(0)) {
        animation.onfinish = null;
        animation.cancel();
      }
    }

    function clearPages() {
      cancel(pages);
      oldPage?.remove();
      oldPage = null;
      drawer.querySelector(".film-transfer")?.remove();
    }

    function animate(group, target, frames, duration, easing = arrive) {
      const animation = target.animate(frames, {duration, easing});
      group.push(animation);
      return animation;
    }

    function rectTransform() {
      if (!origin || origin.width < 2 || origin.height < 2) {
        return (compact.matches ? "translateY(40px)" : "translateX(34px)") + " scale(.975)";
      }
      const end = drawer.getBoundingClientRect();
      if (!end.width || !end.height) return "scale(.96)";
      const x = origin.left + origin.width / 2 - (end.left + end.width / 2);
      const y = origin.top + origin.height / 2 - (end.top + end.height / 2);
      return "translate(" + x + "px," + y + "px) scale(" + origin.width / end.width + "," + origin.height / end.height + ")";
    }

    function shellState() {
      const style = getComputedStyle(drawer);
      return {transform: style.transform, opacity: style.opacity};
    }

    function useMotion() {
      return !reduced.matches && typeof drawer.animate === "function";
    }

    function focusFilm(id) {
      const sheet = content.querySelector(".film-contacts");
      const target = id ? sheet.querySelector('[data-episode="' + id + '"]') : sheet.firstElementChild;
      target.focus({preventScroll:true});
      if (sheet.classList.contains("film-reel")) {
        // Arrow keys change films. Tab reaches the selected film's player in one step.
        for (const frame of sheet.children) frame.tabIndex = frame === target ? 0 : -1;
        sheet.scrollLeft = target.offsetLeft - (sheet.clientWidth - target.offsetWidth) / 2;
        const grid = oldPage?.querySelector(".film-contacts:not(.film-reel)");
        if (grid) {
          const tile = [...grid.children].find(button => button.title === target.title);
          if (tile) expandStill(tile.querySelector("img"), content.querySelector(".panel-hero"));
        }
      } else {
        target.scrollIntoView({block:"nearest", inline:"nearest"});
      }
    }

    function expandStill(tile, poster) {
      const start = tile.getBoundingClientRect();
      const end = poster.getBoundingClientRect();
      const frame = drawer.getBoundingClientRect();
      if (!start.width || !end.width || start.bottom < frame.top || start.top > frame.bottom) return;
      const still = document.createElement("img");
      still.className = "film-transfer";
      still.alt = "";
      still.src = tile.getAttribute("src");
      Object.assign(still.style, {
        left: end.left - frame.left - drawer.clientLeft + "px", top: end.top - frame.top - drawer.clientTop + "px",
        width: end.width + "px", height: end.height + "px"
      });
      drawer.append(still);
      const x = start.left - end.left, y = start.top - end.top;
      const transform = "translate(" + x + "px," + y + "px) scale(" + start.width / end.width + "," + start.height / end.height + ")";
      animate(pages, still, [
        {transform, opacity:1},
        {transform:"none", opacity:1, offset:.81},
        {transform:"none", opacity:0}
      ], 310).onfinish = () => still.remove();
    }

    content.addEventListener("keydown", event => {
      const button = event.target.closest(".film-contacts button");
      if (!button || event.altKey || event.ctrlKey || event.metaKey) return;
      const sheet = button.parentElement;
      const reel = sheet.classList.contains("film-reel");
      const buttons = [...sheet.children];
      const index = buttons.indexOf(button);
      const columns = reel ? 0 : getComputedStyle(sheet).gridTemplateColumns.split(" ").length;
      const positions = {
        ArrowLeft:index - 1, ArrowRight:index + 1, Home:0, End:buttons.length - 1,
        ArrowUp:index - columns, ArrowDown:index + columns
      };
      if (!Object.hasOwn(positions, event.key) || (reel && ["ArrowUp","ArrowDown"].includes(event.key))) return;
      event.preventDefault();
      const next = buttons[positions[event.key]];
      if (reel) next?.click();
      else next?.focus();
    });

    function open(from = null) {
      const interrupted = phase === "closing" || phase === "opening";
      const current = interrupted ? shellState() : null;
      const dim = interrupted ? getComputedStyle(scrim).opacity : 0;
      finishClose = null;
      cancel(shell);
      clearPages();
      origin = from;
      phase = "open";
      if (!useMotion()) return;

      phase = "opening";
      const duration = from ? 380 : 245;
      const start = current || {transform: rectTransform(), opacity: from ? .38 : 0};
      animate(shell, scrim, [{opacity: dim}, {opacity: 1}], duration);
      const panel = animate(shell, drawer, [start, {transform: "none", opacity: 1}], duration);
      if (!interrupted) {
        animate(pages, content, [
          {opacity: 0, offset: 0},
          {opacity: 0, offset: from ? .25 : .07},
          {opacity: 1, offset: 1}
        ], duration);
      }
      panel.onfinish = () => {
        phase = "open";
        cancel(shell);
      };
    }

    function closed() {
      const done = finishClose;
      finishClose = null;
      phase = "idle";
      cancel(shell);
      clearPages();
      if (done) done();
    }

    function close(onDone) {
      finishClose = onDone;
      if (phase === "closing") return;
      const current = shellState();
      const dim = getComputedStyle(scrim).opacity;
      cancel(shell);
      clearPages();
      if (!useMotion() || drawer.hidden) {
        closed();
        return;
      }
      phase = "closing";
      const duration = origin ? 235 : 170;
      animate(shell, scrim, [{opacity: dim}, {opacity: 0}], duration, "ease-out");
      animate(pages, content, [{opacity: 1}, {opacity: 0, offset: .77}, {opacity: 0}], duration);
      const panel = animate(shell, drawer, [current, {transform: rectTransform(), opacity: 0}], duration, depart);
      panel.onfinish = closed;
    }

    /* Only the visible fragments are needed to fade out the old reading position.
       Detached copies have no IDs, navigation targets or media players of their own. */
    function capturePage() {
      const area = content.getBoundingClientRect();
      const frame = drawer.getBoundingClientRect();
      const ghost = document.createElement("div");
      ghost.className = "archive-exit";
      ghost.inert = true;
      ghost.setAttribute("aria-hidden", "true");
      Object.assign(ghost.style, {
        top: area.top - frame.top - drawer.clientTop + "px",
        left: area.left - frame.left - drawer.clientLeft + "px",
        height: area.height + "px",
        width: area.width + "px"
      });
      const sections = Array.from(content.children).flatMap(element =>
        element.id === "results" ? Array.from(element.children) : [element]
      );
      for (const element of sections) {
        const r = element.getBoundingClientRect();
        if (r.bottom <= area.top || r.top >= area.bottom || !r.height || element.querySelector("iframe")) continue;
        const copy = element.cloneNode(true);
        for (const node of [copy, ...copy.querySelectorAll("[id], [href], button, input, [data-landmark]")]) {
          node.removeAttribute("id");
          node.removeAttribute("href");
          for (const key of Object.keys(node.dataset)) delete node.dataset[key];
        }
        Object.assign(copy.style, {
          position: "absolute", margin: "0", top: r.top - area.top + "px",
          left: r.left - area.left + "px", width: r.width + "px", height: r.height + "px"
        });
        ghost.append(copy);
      }
      drawer.append(ghost);
      const reel = content.querySelector(".film-reel");
      const reelCopy = ghost.querySelector(".film-reel");
      if (reelCopy) reelCopy.scrollLeft = reel.scrollLeft;
      return ghost;
    }

    function turn(direction, render) {
      clearPages();
      if (!useMotion() || drawer.hidden || phase === "closing") {
        render();
        return;
      }
      if (phase === "open") oldPage = capturePage();
      try {
        render();
      } catch (error) {
        clearPages();
        throw error;
      }
      const sign = direction === "back" || direction === -1 ? -1 : 1;
      if (oldPage) animate(pages, oldPage, [
        {opacity: .95, transform: "none"},
        {opacity: 0, transform: "translateX(" + -sign * 19 + "px)"}
      ], 140, "ease-out").onfinish = () => {
        oldPage?.remove();
        oldPage = null;
      };
      animate(pages, content, [
        {opacity: 0, transform: "translateX(" + sign * 32 + "px)"},
        {opacity: 1, transform: "none"}
      ], 230);
    }

    /* Respect an accessibility preference changed with the reader already open. */
    reduced.addEventListener("change", () => {
      if (!reduced.matches) return;
      if (phase === "closing") closed();
      else {
        cancel(shell);
        clearPages();
        if (phase === "opening") phase = "open";
      }
    });
    return {open, close, turn, focusFilm};
  };
})();
