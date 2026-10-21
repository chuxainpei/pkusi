!(function () {
  "use strict";
  const e = document.currentScript,
    t = new Set();
  try {
    JSON.parse(sessionStorage.getItem("counted") || "[]").forEach((e) =>
      t.add(e),
    );
  } catch (w) {}
  const n = [];
  function o(e) {
    if (!t.has(e)) {
      t.add(e);
      try {
        sessionStorage.setItem("counted", JSON.stringify([...t]));
      } catch (e) {}
      window.umami ? window.umami.track(e) : n.push(e);
    }
  }
  const i = () => {
    window.umami && n.splice(0).forEach((e) => window.umami.track(e));
  };
  (addEventListener("load", () => {
    (i(), setTimeout(i, 3e3));
  }),
    (window.track = o));
  const s = [
      [/drive\.google\.com/, "opened resume"],
      [/^mailto:/, "clicked email"],
      [/linkedin\.com\/in\//, "clicked linkedin"],
      [/github\.com\/chuxainpei/, "clicked github"],
      [/instagram\.com\//, "clicked instagram"],
      [/play\.google\.com/, "clicked play store"],
      [/apps\.apple\.com/, "clicked app store"],
    ],
    a = (e) => {
      const t = e.target;
      if (!(t instanceof Element)) return;
      (t.closest("[data-copy]") && o("copied email"),
        t.closest('a.pill[href="#connect"]') && o("clicked say hi"),
        t.closest("a.old-site") && o("opened the old site"),
        t.closest("[data-sound-toggle]") &&
          setTimeout(
            () =>
              o(
                d.classList.contains("sound-off")
                  ? "muted sound"
                  : "turned sound on",
              ),
            0,
          ));
      const n = t.closest("a[href]");
      if (n)
        for (const [e, t] of s)
          if (e.test(n.getAttribute("href"))) {
            o(t);
            break;
          }
    };
  (document.addEventListener("click", a),
    document.addEventListener("auxclick", a));
  const c = (e, t) => {
      if (!e || !("IntersectionObserver" in window)) return;
      const n = new IntersectionObserver(
        ([e]) => {
          e.isIntersecting && (o(t), n.disconnect());
        },
        { threshold: 0.4 },
      );
      n.observe(e);
    },
    r = document.querySelector(".cs-article > .cs:last-of-type");
  (r &&
    c(
      r,
      /calls/.test(location.pathname)
        ? "read the calls case study to the end"
        : "read the chat case study to the end",
    ),
    document.getElementById("work") &&
      c(document.querySelector("[data-pile]"), "reached the bottom of home"));
  const d = document.documentElement,
    l = document.querySelector('meta[name="theme-color"]'),
    m = () => {
      l && (l.content = d.classList.contains("dark") ? "#0a0a0a" : "#fdfdfc");
    };
  m();
  const u = document.getElementById("theme-btn");
  (u &&
    u.addEventListener("click", (e) => {
      const t = !d.classList.contains("dark");
      t && o("switched to dark");
      try {
        localStorage.setItem("theme", t ? "dark" : "light");
      } catch (e) {}
      (window.motion && window.motion.haptics.play("tap"),
        window.sound && window.sound.play("toggle", { x: e.clientX }),
        (function (e, t) {
          const n = () => {
            (d.classList.toggle("dark", e), m());
          };
          if (!t || !document.startViewTransition) return n();
          const o = t.getBoundingClientRect();
          (d.style.setProperty("--vt-x", o.left + o.width / 2 + "px"),
            d.style.setProperty("--vt-y", o.top + o.height / 2 + "px"),
            d.classList.add("theme-vt"),
            document
              .startViewTransition(n)
              .finished.finally(() => d.classList.remove("theme-vt")));
        })(t, u));
    }),
    addEventListener("pageswap", (e) => {
      const t = e.viewTransition,
        n = e.activation && e.activation.entry && e.activation.entry.url;
      t &&
        n &&
        /\/v1\//.test(new URL(n).pathname) &&
        ([t.ready, t.finished, t.updateCallbackDone].forEach(
          (e) => e && e.catch(() => {}),
        ),
        t.skipTransition());
    }));
  const p = document.querySelector("[data-progress]");
  if (
    (p &&
      window.motion &&
      window.motion.onScroll(() => {
        const e = document.documentElement.scrollHeight - innerHeight;
        p.style.transform =
          "scaleX(" + (e > 0 ? Math.min(1, scrollY / e) : 0).toFixed(4) + ")";
      }),
    matchMedia("(hover: hover) and (pointer: fine)").matches &&
      document.querySelector("[data-pile]"))
  ) {
    const v = 98,
      g = 2.6,
      y = document.createElement("div");
    ((y.className = "page-magnifier"),
      y.setAttribute("aria-hidden", "true"),
      (y.innerHTML =
        '<span class="pm-handle"><i></i><i></i><i></i></span><div class="pm-glass"><div class="pm-copy"></div><span class="pm-glint"></span><span class="pm-power">2.6&times;</span></div>'),
      document.body.appendChild(y));
    const L = y.querySelector(".pm-copy");
    let E = !1,
      x = null,
      k = innerWidth / 2,
      S = innerHeight / 2,
      b = 0,
      q = 0;
    const M = (e, t, n) => Math.max(t, Math.min(n, e));
    function A() {
      const e = document.querySelector(".page");
      if (!e) return;
      const t = e.cloneNode(!0);
      (t.querySelectorAll(".reveal, .reveal-split").forEach((e) => {
        e.classList.add("visible", "settled");
      }),
        t
          .querySelectorAll("[inert]")
          .forEach((e) => e.removeAttribute("inert")),
        (t.inert = !0),
        L.replaceChildren(t),
        (L.style.width = document.documentElement.clientWidth + "px"),
        (L.style.height = document.documentElement.scrollHeight + "px"));
      const n = e.querySelectorAll("canvas");
      t.querySelectorAll("canvas").forEach((e, t) => {
        const o = n[t];
        if (o) {
          ((e.width = o.width), (e.height = o.height));
          try {
            e.getContext("2d").drawImage(o, 0, 0);
          } catch (e) {}
        }
      });
    }
    function T() {
      const e = L.querySelector(".nav");
      e && (e.style.transform = "translateY(" + scrollY + "px)");
    }
    function F() {
      if (((b = 0), !E)) return;
      const e = M(k, v + 10, innerWidth - v - 10),
        t = M(S, v + 10, innerHeight - v - 10),
        n = e + scrollX,
        o = t + scrollY;
      ((y.style.transform =
        "translate3d(" +
        (e - v).toFixed(1) +
        "px," +
        (t - v).toFixed(1) +
        "px,0)"),
        (L.style.transform =
          "translate3d(" +
          (v - n * g).toFixed(1) +
          "px," +
          (v - o * g).toFixed(1) +
          "px,0) scale(" +
          g +
          ")"));
    }
    function I() {
      b || (b = requestAnimationFrame(F));
    }
    function C(e) {
      if (!E) return;
      ((E = !1),
        cancelAnimationFrame(b),
        (b = 0),
        y.classList.remove("on", "away"),
        document.body.classList.remove("magnifier-active"),
        document.removeEventListener("pointerdown", H, !0));
      const t = x;
      ((x = null),
        t && t(e || {}),
        (e && e.silent) ||
          (window.motion && window.motion.haptic("detent", k),
          window.sound && window.sound.impact("glass", 0.35, k)),
        setTimeout(() => {
          E || L.replaceChildren();
        }, 260));
    }
    function H(e) {
      (e.preventDefault(),
        e.stopImmediatePropagation(),
        (k = e.clientX),
        (S = e.clientY),
        C());
    }
    function Y(e, t, n) {
      return (
        !E &&
        ((E = !0),
        (x = n || null),
        (k = t.clientX),
        (S = t.clientY),
        A(),
        T(),
        F(),
        document.body.classList.add("magnifier-active"),
        requestAnimationFrame(() => y.classList.add("on")),
        document.addEventListener("pointerdown", H, !0),
        window.motion &&
          (window.motion.haptic("tap", t.clientX),
          window.motion.toast(
            "move to inspect &middot; click or esc to put it down",
            3200,
          )),
        !0)
      );
    }
    (addEventListener(
      "pointermove",
      (e) => {
        E &&
          ((k = e.clientX), (S = e.clientY), y.classList.remove("away"), I());
      },
      { passive: !0 },
    ),
      document.documentElement.addEventListener("pointerleave", () => {
        E && y.classList.add("away");
      }),
      addEventListener(
        "scroll",
        () => {
          E && (T(), I());
        },
        { passive: !0 },
      ),
      addEventListener("resize", () => {
        E &&
          (clearTimeout(q),
          (q = setTimeout(() => {
            (A(), T(), I());
          }, 120)));
      }),
      document.addEventListener("keydown", (e) => {
        E && "Escape" === e.key && C();
      }),
      (window.pageMagnifier = { pickup: Y, putDown: C, isActive: () => E }));
  }
  const h = document.querySelector(".old-site");
  if (h && e && matchMedia("(hover: hover) and (pointer: fine)").matches) {
    const X = document.createElement("div");
    ((X.className = "vhs"),
      X.setAttribute("aria-hidden", "true"),
      (X.innerHTML =
        '<div class="vhs-roll"><div class="vhs-page"></div></div><span class="vhs-osd"></span><span class="vhs-count"></span>'),
      document.body.appendChild(X));
    const O = X.querySelector(".vhs-page"),
      R = X.querySelector(".vhs-osd"),
      W = X.querySelector(".vhs-count"),
      B = 1100,
      N = 277;
    let P = !1,
      D = [],
      z = null,
      J = 0;
    const U = () => {
      P ||
        ((P = !0),
        (O.style.backgroundImage =
          'url("' + new URL("v1/preview.webp", e.src).href + '")'));
    };
    new IntersectionObserver(
      (e, t) => {
        e[0].isIntersecting && (U(), t.disconnect());
      },
      { rootMargin: "400px" },
    ).observe(h);
    const V = (e) =>
      "0:" +
      String(Math.floor(e / 60)).padStart(2, "0") +
      ":" +
      String(Math.floor(e % 60)).padStart(2, "0");
    function j() {
      const e = h.getBoundingClientRect(),
        t = X.offsetWidth,
        n = X.offsetHeight,
        o = Math.max(
          12,
          Math.min(innerWidth - t - 12, e.left + e.width / 2 - t / 2),
        );
      ((X.style.left = o + "px"),
        (X.style.top = Math.max(12, e.top - n - 12) + "px"),
        (X.style.transformOrigin = e.left + e.width / 2 - o + "px 100%"));
    }
    function G() {
      (D.forEach(clearTimeout),
        (D = []),
        cancelAnimationFrame(J),
        X.classList.remove("rew", "quiet"));
    }
    function K(e) {
      (o("old site rewind"),
        U(),
        G(),
        z && z.cancel(),
        j(),
        X.classList.add("on"));
      const t = O.offsetHeight - X.offsetHeight;
      (X.classList.add("rew"),
        (R.textContent = "◀◀ REW"),
        window.sound && window.sound.play("rewind", { x: e }),
        (z = O.animate(
          [{ transform: "translateY(" + -t + "px)" }, { transform: "none" }],
          {
            duration: B,
            easing: "cubic-bezier(0.5, 0, 0.3, 1)",
            fill: "forwards",
          },
        )));
      const n = performance.now(),
        i = () => {
          const e = Math.min(1, (performance.now() - n) / B);
          ((W.textContent = V(N * (1 - e))),
            e < 1 && (J = requestAnimationFrame(i)));
        };
      (i(),
        D.push(
          setTimeout(() => {
            (X.classList.remove("rew"),
              (R.textContent = "▶ PLAY"),
              window.motion && window.motion.haptics.play("detent"));
          }, B + 20),
        ),
        D.push(setTimeout(() => X.classList.add("quiet"), B + 1400)));
    }
    const Q = () => {
      (G(), X.classList.remove("on"));
    };
    (h.addEventListener("pointerenter", (e) => {
      "mouse" === e.pointerType && K(e.clientX);
    }),
      h.addEventListener("pointerleave", Q),
      addEventListener(
        "scroll",
        () => {
          X.classList.contains("on") && Q();
        },
        { passive: !0 },
      ));
  }
  const f = [...document.querySelectorAll(".eyes svg")];
  if (f.length) {
    let Z = 0,
      $ = 0,
      _ = 0;
    const ee = () => {
      Z = 0;
      for (const e of f) {
        const t = e.getBoundingClientRect();
        if (!t.width) continue;
        const n = t.left + t.width / 2,
          o = t.top + t.height / 2,
          i = Math.hypot($ - n, _ - o),
          s = Math.atan2(_ - o, $ - n),
          a = i < 140 ? Math.min(1.3, i / 30) : 0,
          c = a
            ? "translate(" +
              (Math.cos(s) * a).toFixed(2) +
              "px," +
              (Math.sin(s) * a).toFixed(2) +
              "px)"
            : "";
        e.querySelectorAll("circle").forEach((e) => {
          e.style.transform = c;
        });
      }
    };
    addEventListener(
      "pointermove",
      (e) => {
        "mouse" === e.pointerType &&
          (($ = e.clientX),
          (_ = e.clientY),
          Z || (Z = requestAnimationFrame(ee)));
      },
      { passive: !0 },
    );
  }
})();
