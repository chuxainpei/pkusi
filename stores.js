!(function () {
  "use strict";
  const t = [...document.querySelectorAll("a[data-store-app]")];
  if (!t.length || !window.motion) return;
  const { finePointer: e, reduced: s, haptic: n, sound: a } = window.motion;
  if (!e) return;
  const o = document.createElement("div");
  ((o.className = "store-card"),
    o.setAttribute("aria-hidden", "true"),
    (o.innerHTML =
      '<span class="sc-icon"></span><span class="sc-text"><b class="sc-name"></b><span class="sc-where"></span></span><span class="sc-btn"><i class="sc-track"></i><span class="sc-label"></span><svg class="sc-ring" viewBox="0 0 28 28"><circle cx="14" cy="14" r="11.5" /><circle class="sc-fill" cx="14" cy="14" r="11.5" /><rect x="10.5" y="10.5" width="7" height="7" rx="1.5" /></svg></span>'),
    document.body.appendChild(o));
  const c = o.querySelector(".sc-icon"),
    i = o.querySelector(".sc-name"),
    l = o.querySelector(".sc-where"),
    r = o.querySelector(".sc-label");
  let d = null,
    p = [];
  const u = () => {
    (p.forEach(clearTimeout), (p = []));
  };
  function m(t) {
    ((r.textContent = t),
      s ||
        r.animate(
          [
            { opacity: 0, transform: "translateY(3px)" },
            { opacity: 1, transform: "none" },
          ],
          { duration: 220, easing: "ease-out" },
        ));
  }
  function f(t, e) {
    u();
    const s = /apple\.com/.test(t.href);
    (o.classList.toggle("ios", s),
      o.classList.toggle("play", !s),
      o.classList.remove("loading", "done"),
      (c.innerHTML = '<img src="' + t.dataset.storeIcon + '" alt="">'),
      (i.textContent = t.dataset.storeApp),
      (l.textContent = s ? "App Store" : "Google Play"),
      m(s ? "GET" : "Install"),
      (function (t) {
        const e = t.getBoundingClientRect(),
          s = o.offsetWidth,
          n = o.offsetHeight,
          a = Math.max(
            12,
            Math.min(innerWidth - s - 12, e.left + e.width / 2 - s / 2),
          ),
          c = e.top - n - 10 > 64;
        ((o.style.left = a + "px"),
          (o.style.top = (c ? e.top - n - 10 : e.bottom + 10) + "px"),
          (o.style.transformOrigin =
            e.left + e.width / 2 - a + "px " + (c ? "100%" : "0%")));
      })(t),
      o.classList.contains("on") || a("pop", { x: e }),
      o.classList.add("on"),
      (d = t),
      p.push(
        setTimeout(() => {
          (o.classList.add("loading"),
            m(s ? "" : "Installing"),
            a("tap", { x: e }));
        }, 600),
      ),
      p.push(
        setTimeout(() => {
          (o.classList.replace("loading", "done"),
            m(s ? "OPEN" : "Open"),
            n("success", e));
        }, 2050),
      ));
  }
  function h(t) {
    d === t && ((d = null), u(), o.classList.remove("on"));
  }
  (t.forEach((t) => {
    (t.addEventListener("pointerenter", (e) => {
      "mouse" === e.pointerType && f(t, e.clientX);
    }),
      t.addEventListener("pointerleave", () => h(t)),
      t.addEventListener("focus", () => {
        t.matches(":focus-visible") && f(t);
      }),
      t.addEventListener("blur", () => h(t)));
  }),
    addEventListener(
      "scroll",
      () => {
        d && h(d);
      },
      { passive: !0 },
    ));
})();
