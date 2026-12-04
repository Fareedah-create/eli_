(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Sticker sheet ---------- */
  const sheet = document.getElementById("sheet");
  const stickers = [...sheet.querySelectorAll(".sticker")];
  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  const rand = (lo, hi) => lo + Math.random() * (hi - lo);

  const place = (el, x, y, r) => {
    el.style.setProperty("--x", x.toFixed(4));
    el.style.setProperty("--y", y.toFixed(4));
    if (r !== undefined) el.style.setProperty("--r", r.toFixed(1));
  };

  stickers.forEach((el) => {
    el.style.setProperty("--w", el.dataset.w);
    place(el, +el.dataset.x, +el.dataset.y, +el.dataset.r);
  });

  let drag = null;

  sheet.addEventListener("pointerdown", (e) => {
    const el = e.target.closest(".sticker");
    if (!el) return;
    e.preventDefault();
    const box = sheet.getBoundingClientRect();
    const x = +el.style.getPropertyValue("--x");
    const y = +el.style.getPropertyValue("--y");
    drag = {
      el,
      box,
      dx: (e.clientX - box.left) / box.width - x,
      dy: (e.clientY - box.top) / box.height - y,
    };
    el.setPointerCapture(e.pointerId);
    el.classList.add("is-lifted");
  });

  sheet.addEventListener("pointermove", (e) => {
    if (!drag) return;
    const { el, box, dx, dy } = drag;
    const x = clamp((e.clientX - box.left) / box.width - dx, 0.05, 0.95);
    const y = clamp((e.clientY - box.top) / box.height - dy, 0.05, 0.95);
    place(el, x, y);
  });

  const drop = () => {
    if (!drag) return;
    const { el } = drag;
    el.classList.remove("is-lifted");
    // a small new tilt, like a sticker pressed down by hand
    const r = clamp(+el.style.getPropertyValue("--r") + rand(-7, 7), -16, 16);
    el.style.setProperty("--r", r.toFixed(1));
    drag = null;
  };
  sheet.addEventListener("pointerup", drop);
  sheet.addEventListener("pointercancel", drop);

  // Shuffle: scatter stickers on a ring around the stamp, never on top of it
  document.getElementById("shuffle").addEventListener("click", () => {
    const start = rand(0, Math.PI * 2);
    const order = [...stickers].sort(() => Math.random() - 0.5);
    sheet.classList.add("is-shuffling");
    order.forEach((el, i) => {
      const a = start + (i / order.length) * Math.PI * 2 + rand(-0.25, 0.25);
      const rad = rand(0.34, 0.41);
      place(
        el,
        clamp(0.5 + Math.cos(a) * rad, 0.08, 0.92),
        clamp(0.48 + Math.sin(a) * rad, 0.08, 0.92),
        rand(-14, 14)
      );
    });
    setTimeout(() => sheet.classList.remove("is-shuffling"), reduceMotion ? 0 : 700);
  });

  /* ---------- Ribbon text drifts along the curve as you scroll ---------- */
  const ribbon = document.querySelector(".ribbon");
  const textPath = document.getElementById("ribbonText");
  if (ribbon && textPath && !reduceMotion) {
    let ticking = false;
    const update = () => {
      const r = ribbon.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = clamp((vh - r.top) / (vh + r.height), 0, 1);
      textPath.setAttribute("startOffset", (-p * 900).toFixed(1));
      ticking = false;
    };
    window.addEventListener("scroll", () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    }, { passive: true });
    update();
  }
})();
