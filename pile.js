!(function () {
  "use strict";
  const t = document.querySelector("[data-pile]"),
    e = document.currentScript ? document.currentScript.src : location.href;
  if (!t || !window.PILE_ITEMS) return;
  const o = t.querySelector(".pile-items"),
    n = t.querySelector("[data-me]"),
    i = document.querySelector("[data-tidy]"),
    a = (t, e) => window.motion && window.motion.haptic(t, e),
    s = (t) => window.motion && window.motion.haptics.play(t),
    r = () => window.sound,
    l = () => n && n._me,
    c = [
      "book",
      "nokia",
      "hourglass",
      "flute",
      "magnifier",
      "tripod",
    ],
    d = 1e3 / 60;
  let h = null,
    p = null,
    u = 0,
    m = 0,
    y = 1,
    f = [],
    g = 0,
    w = 0,
    b = 0,
    x = !1,
    v = !1,
    M = 0,
    k = null,
    A = 0,
    S = -1e9,
    L = null,
    C = null,
    E = 0;
  function B() {
    ((h = window.Matter),
      (p = h.Engine.create({
        enableSleeping: !0,
        positionIterations: 8,
        velocityIterations: 6,
      })),
      (p.gravity.y = 1),
      (p.constraintIterations = 4),
      h.Events.on(p, "collisionStart", O),
      Z ||
        ((Z = document.createElement("canvas")),
        (Z.className = "pile-tape"),
        Z.setAttribute("aria-hidden", "true"),
        t.appendChild(Z),
        (tt = Z.getContext("2d")),
        new MutationObserver(() => vt()).observe(document.documentElement, {
          attributes: !0,
          attributeFilter: ["class"],
        })),
      T(),
      (function () {
        (o.addEventListener("pointerdown", (e) => {
          const o = e.target.closest(".pile-item"),
            i = o && f.find((t) => t.el === o);
          if (!i || k) return;
          (e.preventDefault(), o.setPointerCapture(e.pointerId));
          const s = P(e),
            c = i.body;
          (h.Sleeping.set(c, !1),
            i === ot.cas && xt(),
            "tripod" === i.def.id && ($t.touched = !0));
          const d = s.x - c.position.x,
            u = s.y - c.position.y,
            m = h.Constraint.create({
              pointA: s,
              bodyB: c,
              pointB: { x: d, y: u },
              stiffness: 0.16,
              damping: 0.08,
              length: 0,
            });
          (h.Composite.add(p.world, m),
            (k = {
              it: i,
              c: m,
              id: e.pointerId,
              startX: e.clientX,
              startY: e.clientY,
              moved: 0,
            }),
            o.classList.add("held"),
            t.classList.add("holding"),
            (S = performance.now()),
            n && (n._busy = !0),
            i.onHead && ((i.onHead = !1), l() && l().react("offhead")),
            (C = null),
            a("tick", e.clientX),
            r() && r().pickup(i.def.id, e.clientX),
            "camera" === i.def.id &&
              (o.classList.remove("flash"),
              o.offsetWidth,
              o.classList.add("flash")),
            W());
        }),
          o.addEventListener("pointermove", (t) => {
            if (!k || t.pointerId !== k.id) return;
            const e = P(t);
            ((k.c.pointA = {
              x: Math.max(0, Math.min(u, e.x)),
              y: Math.max(2 * -m, Math.min(m, e.y)),
            }),
              (k.moved = Math.max(
                k.moved,
                Math.hypot(t.clientX - k.startX, t.clientY - k.startY),
              )),
              k.moved > 7 &&
                (k.it === $t.cam || (k.it === $t.it && $t.cam)) &&
                me(),
              "camera" === k.it.def.id && le(k.it),
              (S = performance.now()),
              l() && l().look(t.clientX, t.clientY));
          }));
        const s = (i) => {
          if (!k || i.pointerId !== k.id) return;
          const s = k,
            c = s.it.body;
          if (
            (h.Composite.remove(p.world, s.c),
            s.it.el.classList.remove("held"),
            t.classList.remove("holding"),
            "tripod" === s.it.def.id && s.moved < 7 && $t.standing)
          )
            return (
              (k = null),
              (S = performance.now()),
              n && (n._busy = !1),
              $t.cam &&
                (function (t) {
                  const e = $t.cam;
                  if (!e || e.turning) return;
                  e.turning = !0;
                  const o = e.mirror ? -1 : 1,
                    n = -o,
                    i = performance.now();
                  (r() && r().play("tick", { x: t }), a("tick", t));
                  const s = (a) => {
                    const l = Math.min(1, (a - i) / 420),
                      c = 0.5 - 0.5 * Math.cos(Math.PI * l);
                    if (
                      ((e.turnX = o + (n - o) * c),
                      he(),
                      (e.drawn = !1),
                      z(!0),
                      l < 1)
                    )
                      return requestAnimationFrame(s);
                    ((e.mirror = -1 === n),
                      delete e.turnX,
                      (e.turning = !1),
                      he(),
                      z(!0),
                      r() && r().play("tick", { x: t }),
                      ue(150));
                  };
                  requestAnimationFrame(s);
                })(i.clientX),
              void W()
            );
          if (
            ("tripod" === s.it.def.id &&
              (($t.it = s.it),
              ($t.standing = !1),
              ($t.righting = c.speed < 4 && Math.abs(ae(c.angle)) < 0.6)),
            le(null),
            "camera" === s.it.def.id && s.moved >= 7 && se(s.it))
          )
            return (
              (k = null),
              (S = performance.now()),
              n && (n._busy = !1),
              (d = s.it),
              (u = i.clientX),
              ($t.cam = d),
              (d.mirror = Math.abs(ae(d.body.angle)) > Math.PI / 2),
              h.Body.setStatic(d.body, !0),
              he(),
              (d.drawn = !1),
              r() && r().play("tap", { x: u }),
              a("detent", u),
              ue(300),
              window.track && window.track("put the camera on the tripod"),
              void W()
            );
          var d, u;
          if ("camera" === s.it.def.id && s.moved < 7)
            return (
              (k = null),
              (S = performance.now()),
              n && (n._busy = !1),
              void (function (i, s) {
                if (!p) return;
                (!(function (e) {
                  Tt ||
                    ((Tt = document.createElement("div")),
                    (Tt.className = "pile-flash"),
                    Tt.setAttribute("aria-hidden", "true"),
                    t.appendChild(Tt));
                  const o = Tt.getBoundingClientRect(),
                    n = e.el.getBoundingClientRect();
                  (Tt.style.setProperty(
                    "--fx",
                    n.left + n.width / 2 - o.left + "px",
                  ),
                    Tt.style.setProperty(
                      "--fy",
                      n.top + n.height / 2 - o.top + "px",
                    ),
                    Tt.classList.remove("on"),
                    Tt.offsetWidth,
                    Tt.classList.add("on"));
                })(i),
                  a("tap", s),
                  window.track && window.track("took a photo"));
                const c = $t.cam === i,
                  d = c && pe(),
                  u = c && !d,
                  m = d,
                  g = l(),
                  w = d ? K(ie) : null,
                  b = d && n && Ft(i).onTop.length > 0,
                  x = u && Wt(Rt(i), i).length > 0;
                if (g && d) {
                  g.mood(w.mood, 2400);
                  const t = i.el.getBoundingClientRect(),
                    e = n.getBoundingClientRect(),
                    o = e.left + e.width / 2,
                    a = e.top + 0.4 * e.height,
                    s = t.left + t.width / 2 < o ? 1 : -1,
                    r = {
                      camera: [t.left + t.width / 2, t.top + t.height / 2],
                      down: [o - 40 * s, a + 400],
                      away: [o + 500 * s, a - 30],
                      up: [o + 260 * s, a - 400],
                    }[w.gaze];
                  (g.look(r[0], r[1]),
                    setTimeout(
                      () =>
                        g.say(
                          b
                            ? K(oe)
                            : w.say[Math.floor(Math.random() * w.say.length)],
                          2e3,
                        ),
                      900,
                    ),
                    window.track &&
                      window.track(
                        b ? "took a portrait with a hat" : "took a portrait",
                      ));
                } else
                  g && u
                    ? setTimeout(() => g.say(K(x ? te : Kt), 1800), 700)
                    : g && (!Et || (!Bt && Math.random() < 0.25))
                      ? ((Et = Bt = !0),
                        setTimeout(() => {
                          (g.mood(["mouth-smile"], 1600), g.say(K(St), 2e3));
                        }, 1500))
                      : (Bt = !1);
                setTimeout(() => {
                  const t = 64 * y,
                    a = 83 * y,
                    l = document.createElement("div");
                  ((l.className = "pile-item pile-polaroid"),
                    (l.style.width = t + "px"),
                    (l.style.height = a + "px"),
                    (l.style.transformOrigin = t / 2 + "px " + a / 2 + "px"),
                    (l.innerHTML =
                      '<div class="pol-frame"><div class="pol-win"></div><span class="pol-cap"></span></div>'),
                    o.appendChild(l));
                  const c = l.querySelector(".pol-win"),
                    d = l.querySelector(".pol-cap"),
                    g = u
                      ? (function (t, e) {
                          const o = Rt(e);
                          if (Wt(o, e).length)
                            return (zt(t, o, e, null), K(Zt));
                          const n = document.createElement("div");
                          return (
                            (n.className = "pol-wall"),
                            t.appendChild(n),
                            K(Qt)
                          );
                        })(c, i)
                      : (function (t, o, i, a) {
                          if (o && n) {
                            const { r: e, onTop: o } = Ft(a);
                            return (
                              zt(t, e, a, i),
                              o.length ? K(ee) : i ? i.cap : ""
                            );
                          }
                          const s = new Image();
                          return (
                            (s.alt = ""),
                            (s.draggable = !1),
                            (s.src = new URL(K(At), e).href),
                            t.appendChild(s),
                            ""
                          );
                        })(c, m, w, i);
                  d.textContent = g;
                  let b = 8;
                  for (; d.scrollWidth > d.clientWidth + 0.5 && b > 6.5;)
                    d.style.fontSize = (b -= 0.25) + "px";
                  d.scrollWidth > d.clientWidth + 0.5 &&
                    d.classList.add("wrap");
                  const x = i.body,
                    v = h.Bodies.rectangle(
                      x.position.x,
                      x.position.y - 0.5 * i.h - 0.3 * a,
                      t,
                      a,
                      {
                        restitution: 0.15,
                        friction: 0.5,
                        frictionStatic: 0.8,
                        frictionAir: 0.035,
                        density: 9e-4,
                        sleepThreshold: 45,
                        chamfer: { radius: 2 * y },
                        collisionFilter: { category: N },
                      },
                    ),
                    M = {
                      def: { id: "polaroid", mat: "paper" },
                      body: v,
                      el: l,
                      w: t,
                      h: a,
                      oy: 0,
                      heard: 0,
                      inWorld: !0,
                      print: !0,
                    };
                  ((v.plugin = { item: M }),
                    h.Body.setAngle(v, 0.4 * (Math.random() - 0.5)),
                    h.Body.setVelocity(v, {
                      x: 3 * (Math.random() - 0.5),
                      y: -7 - 2 * Math.random(),
                    }),
                    h.Body.setAngularVelocity(v, 0.12 * (Math.random() - 0.5)),
                    h.Composite.add(p.world, v),
                    f.push(M),
                    Ct.push(M),
                    l.classList.add("in"),
                    r() && r().play("flick", { x: s }),
                    requestAnimationFrame(() =>
                      requestAnimationFrame(() => l.classList.add("developed")),
                    ),
                    Ct.length > Lt && Pt(Ct[0]),
                    W());
                }, 260);
              })(s.it, i.clientX)
            );
          if (s.it.print && s.moved < 7)
            return (
              (k = null),
              (S = performance.now()),
              n && (n._busy = !1),
              h.Body.setVelocity(c, { x: 0, y: 0 }),
              h.Body.setAngularVelocity(c, 0),
              (async function (t) {
                if (Gt) return;
                let e;
                ((Gt = { it: t }),
                  r() && r().play("open"),
                  window.track && window.track("looked at a photo"));
                try {
                  e = await (async function (t, e) {
                    await Promise.all([
                      document.fonts.load('40px "Architects Daughter"'),
                      document.fonts.load('28px "Geist Mono"'),
                    ]).catch(() => {});
                    const o = t.el.offsetWidth || t.w,
                      n = t.el.offsetHeight || t.h,
                      i = document.createElement("canvas");
                    return (
                      (i.width = e),
                      (i.height = Math.round((e * n) / o)),
                      await Yt(i.getContext("2d"), t.el, e),
                      i
                    );
                  })(t, 1200);
                } catch (t) {
                  return void (Gt = null);
                }
                const o = document.createElement("div");
                ((o.className = "pol-view"),
                  o.setAttribute("role", "dialog"),
                  o.setAttribute("aria-label", "a photo from the pile"));
                const n = new Image();
                ((n.className = "pol-view-photo"),
                  (n.alt =
                    "a polaroid from the pile" +
                    (t.el.querySelector(".pol-cap")
                      ? ": " +
                        t.el.querySelector(":scope > .pol-frame > .pol-cap")
                          .textContent
                      : "")),
                  (n.src = e.toDataURL("image/png")));
                const i = document.createElement("div");
                ((i.className = "pol-view-bar"),
                  (i.innerHTML =
                    '<button type="button" data-save>save</button><button type="button" data-close>close</button>'),
                  o.append(n, i),
                  document.body.appendChild(o));
                const a = e.height / e.width,
                  s = Math.min(380, 0.78 * innerWidth, (innerHeight - 150) / a),
                  c = s * a,
                  d = (innerWidth - s) / 2,
                  h = (innerHeight - c) / 2 - 22;
                (Object.assign(n.style, {
                  left: d + "px",
                  top: h + "px",
                  width: s + "px",
                  height: c + "px",
                }),
                  (i.style.top = h + c + 22 + "px"));
                const p = () => {
                    const e = t.el.getBoundingClientRect(),
                      o = e.left + e.width / 2,
                      n = e.top + e.height / 2;
                    return (
                      "translate(" +
                      (o - (d + s / 2)) +
                      "px," +
                      (n - (h + c / 2)) +
                      "px) rotate(" +
                      t.body.angle +
                      "rad) scale(" +
                      t.w / s +
                      ")"
                    );
                  },
                  u = "rotate(-2deg)";
                ((n.style.transform = u),
                  n.animate([{ transform: p() }, { transform: u }], {
                    duration: 520,
                    easing: "cubic-bezier(0.2, 0.9, 0.25, 1.08)",
                  }),
                  (t.el.style.visibility = "hidden"),
                  requestAnimationFrame(() => o.classList.add("on")));
                const m = async () => {
                    if (!Gt || Gt.closing) return;
                    ((Gt.closing = !0),
                      removeEventListener("keydown", y),
                      r() && r().play("close"),
                      o.classList.remove("on"));
                    const e = t.el.isConnected
                      ? { transform: p() }
                      : { transform: u + " scale(0.9)", opacity: 0 };
                    (await n
                      .animate([{ transform: u, opacity: 1 }, e], {
                        duration: 380,
                        easing: "cubic-bezier(0.4, 0, 0.6, 1)",
                        fill: "forwards",
                      })
                      .finished.catch(() => {}),
                      (t.el.style.visibility = ""),
                      o.remove(),
                      (Gt = null));
                  },
                  y = (t) => {
                    "Escape" === t.key && m();
                  };
                (addEventListener("keydown", y),
                  o.addEventListener("click", (t) => {
                    t.target === o && m();
                  }),
                  i.querySelector("[data-close]").addEventListener("click", m));
                const f = i.querySelector("[data-save]");
                (f.addEventListener("click", async () => {
                  const t = await new Promise((t) =>
                    (function (t) {
                      const e = Math.round(0.14 * t.width),
                        o = document.createElement("canvas");
                      ((o.width = t.width + 2 * e),
                        (o.height = t.height + 2 * e + Math.round(0.35 * e)));
                      const n = o.getContext("2d");
                      return (
                        (n.fillStyle = "#f2f0eb"),
                        n.fillRect(0, 0, o.width, o.height),
                        n.save(),
                        (n.shadowColor = "rgba(0, 0, 0, 0.16)"),
                        (n.shadowBlur = 0.28 * e),
                        (n.shadowOffsetY = 0.1 * e),
                        (n.fillStyle = "#f7f4ec"),
                        n.fillRect(e, e, t.width, t.height),
                        n.restore(),
                        n.drawImage(t, e, e),
                        (n.fillStyle = "#a7a296"),
                        (n.textAlign = "center"),
                        (n.font =
                          Math.round(0.19 * e) + 'px "Geist Mono", monospace'),
                        n.fillText(
                          "pkusi.com",
                          o.width / 2,
                          o.height - 0.62 * e,
                        ),
                        o
                      );
                    })(e).toBlob(t, "image/png"),
                  );
                  if (!t) return;
                  const o = new File([t], "pkusi-polaroid.png", {
                    type: "image/png",
                  });
                  if (
                    matchMedia("(pointer: coarse)").matches &&
                    navigator.canShare &&
                    navigator.canShare({ files: [o] })
                  )
                    try {
                      await navigator.share({ files: [o] });
                    } catch (t) {}
                  else {
                    const e = document.createElement("a");
                    ((e.href = URL.createObjectURL(t)),
                      (e.download = o.name),
                      document.body.appendChild(e),
                      e.click(),
                      e.remove(),
                      setTimeout(() => URL.revokeObjectURL(e.href), 5e3));
                  }
                  (r() && r().play("success"),
                    window.track && window.track("saved a photo"),
                    (f.textContent = "saved"),
                    l() && setTimeout(() => l().say(K(Dt), 2e3), 500));
                }),
                  f.focus({ preventScroll: !0 }));
              })(s.it),
              void W()
            );
          if ("cassette" === s.it.def.id && s.moved < 7)
            return (
              (k = null),
              (S = performance.now()),
              n && (n._busy = !1),
              void (function (t, o) {
                if ("waiting" !== ot.state && "spilling" !== ot.state) {
                  if (((ot.cas = t), "out" === ot.state))
                    (xt(),
                      (ot.state = "winding"),
                      (ot.acc = 0),
                      kt(),
                      r() && r().play("rewind", { x: o }),
                      a("tick", o));
                  else {
                    const n = t.body;
                    let i = n.angle % (2 * Math.PI);
                    (i > Math.PI && (i -= 2 * Math.PI),
                      i < -Math.PI && (i += 2 * Math.PI),
                      h.Sleeping.set(n, !1),
                      h.Body.setVelocity(n, { x: 0, y: -6 }),
                      h.Body.setAngularVelocity(n, -i / 38));
                    const s = _();
                    ((ot.state = "waiting"),
                      (ot.startAt = performance.now() + s),
                      (function (t) {
                        if (
                          document.documentElement.classList.contains(
                            "sound-off",
                          )
                        )
                          return;
                        (document
                          .querySelectorAll("audio")
                          .forEach((t) => t.pause()),
                          nt ||
                            (nt = {
                              audio: new Audio(new URL(Mt, e).href),
                              run: 0,
                            }));
                        const o = nt.audio;
                        ((o.preservesPitch = !1),
                          (o.webkitPreservesPitch = !1),
                          (o.currentTime = 0),
                          (o.volume = 0),
                          (o.playbackRate = 1),
                          o.play().catch(() => {}),
                          (nt.run = (nt.run || 0) + 1));
                        const n = performance.now(),
                          i = nt.run,
                          a = (e) => {
                            if (nt.run !== i) return;
                            const s = Math.max(0, (e - n) / 1e3),
                              r = t / 1e3;
                            if (s < r)
                              ((o.volume = 0.5 * Math.min(1, s / 0.35)),
                                (o.playbackRate = 1));
                            else {
                              const t = Math.min(1, (s - r) / 5),
                                e =
                                  0.05 * Math.sin(2 * s * Math.PI * 4.2) +
                                  0.022 * Math.sin(2 * s * Math.PI * 9.3 + 1) +
                                  0.02 * (Math.random() - 0.5);
                              if (
                                ((o.playbackRate = Math.max(
                                  0.3,
                                  Math.min(
                                    1.1,
                                    1 - 0.5 * Math.pow(t, 1.4) + e * (0.5 + t),
                                  ),
                                )),
                                (o.volume = Math.max(
                                  0,
                                  Math.min(1, 0.5 * Math.pow(1 - t, 0.7)),
                                )),
                                t >= 1)
                              )
                                return void kt();
                            }
                            requestAnimationFrame(a);
                          };
                        requestAnimationFrame(a);
                      })(s),
                      r() && r().play("tap", { x: o }),
                      a("tap", o),
                      window.track && window.track("played the cassette"));
                  }
                  W();
                }
              })(s.it, i.clientX)
            );
          if (
            "magnifier" === s.it.def.id &&
            s.moved < 7 &&
            window.pageMagnifier
          ) {
            if (
              (s.it.el.classList.add("magnifier-picked"),
              window.pageMagnifier.pickup(s.it.el, i, () => {
                (s.it.el.classList.remove("magnifier-picked"),
                  h.Sleeping.set(c, !1),
                  W());
              }))
            )
              return (
                h.Body.setVelocity(c, { x: 0, y: 0 }),
                h.Body.setAngularVelocity(c, 0),
                h.Sleeping.set(c, !0),
                (k = null),
                (S = performance.now()),
                void (n && (n._busy = !1))
              );
            s.it.el.classList.remove("magnifier-picked");
          }
          const m = c.velocity,
            g = Math.hypot(m.x, m.y);
          (g > 42 &&
            h.Body.setVelocity(c, { x: (42 * m.x) / g, y: (42 * m.y) / g }),
            g > 7 &&
              window.sound &&
              window.sound.play("whoosh", {
                x: i.clientX,
                strength: Math.min(1, (g - 7) / 30),
              }),
            g > 7 &&
              window.track &&
              window.track("threw something in the pile"),
            clearTimeout(E),
            (C = g > 7 ? c : null),
            C &&
              (E = setTimeout(() => {
                ((C = null), !k && n && (n._busy = !1));
              }, 1400)),
            (k = null),
            (S = performance.now()),
            n && !C && (n._busy = !1),
            W());
        };
        (o.addEventListener("pointerup", s),
          o.addEventListener("pointercancel", s),
          o.addEventListener("lostpointercapture", s),
          i && i.addEventListener("click", ye));
        let c = 0,
          d = u;
        addEventListener("resize", () => {
          (clearTimeout(c),
            (c = setTimeout(() => {
              Math.abs(t.clientWidth - d) < 2 ||
                ((d = t.clientWidth), T(), I(f, !0));
            }, 250)));
        });
      })());
    const s = new IntersectionObserver(
      ([t]) => {
        t.isIntersecting && (s.disconnect(), I(f, !1));
      },
      { threshold: 0.35 },
    );
    (s.observe(t), t.classList.add("pile-ready"));
  }
  function T() {
    (window.pageMagnifier &&
      window.pageMagnifier.isActive() &&
      window.pageMagnifier.putDown({ silent: !0 }),
      (u = t.clientWidth),
      (m = t.clientHeight),
      (y = Math.max(0.62, Math.min(1, u / 1e3))),
      A++,
      (M = 0),
      (k = null),
      t.classList.remove("holding"),
      h.Composite.clear(p.world, !1),
      (o.textContent = ""),
      kt(),
      (Ct = []),
      Object.assign($t, {
        it: null,
        standing: !1,
        righting: !1,
        cam: null,
        touched: !1,
      }),
      Object.assign(ot, {
        segs: [],
        ca: null,
        cb: null,
        cas: null,
        state: "in",
        acc: 0,
        damped: !1,
        frozen: !1,
      }),
      Z &&
        ((et = Math.min(2, window.devicePixelRatio || 1)),
        (rt = Math.round(Math.min(2.2 * m, 900))),
        (Z.width = Math.round(u * et)),
        (Z.height = Math.round((m + rt) * et)),
        (Z.style.width = u + "px"),
        (Z.style.height = m + rt + "px"),
        (Z.style.top = -rt + "px")));
    const e = 240,
      i = [
        h.Bodies.rectangle(u / 2, m + 120, u + 960, e, {
          isStatic: !0,
          friction: 0.9,
          label: "desk",
        }),
        h.Bodies.rectangle(-120, -m, e, 5 * m, { isStatic: !0 }),
        h.Bodies.rectangle(u + 120, -m, e, 5 * m, { isStatic: !0 }),
        h.Bodies.rectangle(u / 2, 2.2 * -m - 120, u + 960, e, { isStatic: !0 }),
      ];
    if ((h.Composite.add(p.world, i), n)) {
      const e = n.getBoundingClientRect(),
        o = t.getBoundingClientRect(),
        i = e.width,
        a = e.left - o.left,
        s = e.top - o.top,
        r = { isStatic: !0, restitution: 0.45, friction: 0.4, label: "me" };
      ((L = h.Bodies.circle(a + 0.5 * i, s + 0.31 * i, 0.23 * i, r)),
        h.Composite.add(p.world, [
          L,
          h.Bodies.rectangle(
            a + 0.49 * i,
            s + 0.49 * i,
            0.3 * i,
            0.26 * i,
            Object.assign({ chamfer: { radius: 0.09 * i } }, r),
          ),
          h.Bodies.fromVertices(
            a + 0.5 * i,
            s + 0.84 * i,
            [
              [
                { x: 0.2 * -i, y: 0.17 * -i },
                { x: 0.22 * i, y: 0.17 * -i },
                { x: 0.43 * i, y: 0.17 * i },
                { x: 0.43 * -i, y: 0.17 * i },
              ],
            ],
            Object.assign({}, r, { label: "shoulders" }),
          ),
        ]));
    }
    const a =
      u < 620 ? PILE_ITEMS.filter((t) => !c.includes(t.id)) : PILE_ITEMS;
    f = a.map((t) => {
      const e = t.w * y,
        n = t.h * y;
      let i = (t.oy || 0) * y;
      const a = {
          restitution: 0.2,
          friction: 0.6,
          frictionStatic: 0.9,
          frictionAir: 0.014,
          density: 0.0016,
          sleepThreshold: 45,
        },
        s =
          "circle" === t.shape
            ? h.Bodies.circle(0, 0, t.r * y, a)
            : "trapezoid" === t.shape
              ? h.Bodies.trapezoid(
                  0,
                  0,
                  t.bodyW * y,
                  t.bodyH * y,
                  t.slope,
                  Object.assign({}, a, { density: 0.003 }),
                )
              : h.Bodies.rectangle(
                  0,
                  0,
                  (t.bodyW || t.w) * y,
                  (t.bodyH || t.h) * y,
                  Object.assign(
                    { chamfer: { radius: (t.chamfer || 4) * y } },
                    a,
                  ),
                );
      ((s.collisionFilter.category = "cassette" === t.id ? V : N),
        "tripod" === t.id &&
          Object.assign(s.collisionFilter, { category: 16, mask: 1 }),
        "trapezoid" === t.shape &&
          (i = s.position.y - n / 2 + t.feetY * y - s.bounds.max.y));
      const r = document.createElement("div");
      ((r.className = "pile-item"),
        (r.dataset.pileItem = t.id),
        "magnifier" === t.id && (r.title = "click to inspect · drag to throw"),
        (r.style.width = e + "px"),
        (r.style.height = n + "px"),
        (r.style.transformOrigin = e / 2 + "px " + (n / 2 + i) + "px"),
        (r.innerHTML = t.svg),
        o.appendChild(r));
      const l = { def: t, body: s, el: r, w: e, h: n, oy: i, heard: 0 };
      return ((s.plugin = { item: l }), l);
    });
  }
  function I(t, e) {
    const o = (n ? n.offsetLeft : u) - 10,
      i = A;
    (M++,
      t.forEach((n, a) =>
        setTimeout(
          () => {
            i === A &&
              (((n, i) => {
                const a = Math.max(8, o - 12 - n.w),
                  s = e
                    ? 12 +
                      n.w / 2 +
                      a * ((i + 0.5) / t.length) +
                      30 * (Math.random() - 0.5)
                    : 12 + n.w / 2 + Math.random() * a;
                (h.Body.setPosition(n.body, { x: s, y: 0.6 * -n.h - 20 }),
                  h.Body.setAngle(
                    n.body,
                    "tripod" === n.def.id
                      ? (Math.random() < 0.5 ? -1 : 1) *
                          (1.4 + 0.25 * Math.random())
                      : (Math.random() - 0.5) * (e ? 0.4 : 1.4),
                  ),
                  h.Body.setVelocity(n.body, { x: 0, y: e ? 2 : 0 }),
                  h.Body.setAngularVelocity(n.body, 0),
                  h.Composite.add(p.world, n.body),
                  (n.inWorld = !0),
                  n.el.classList.remove("poof"),
                  n.el.classList.add("in"));
              })(n, a),
              W(),
              a === t.length - 1 && M--);
          },
          a * (e ? 90 : 120),
        ),
      ),
      W());
  }
  function q(t) {
    if (((g = 0), document.documentElement.classList.contains("theme-vt")))
      return ((w = 0), void (g = requestAnimationFrame(q)));
    const e = w ? Math.min(50, t - w) : d;
    ((w = t), (b += e));
    let o = 0;
    for (; b >= d && o < 4;) (h.Engine.update(p, d), (b -= d), o++);
    (4 === o && (b = 0),
      (function () {
        for (const t of f) {
          if (!t.inWorld || (k && k.it === t)) continue;
          const e = t.body.position;
          (e.x > -20 && e.x < u + 20 && e.y < m + 40) ||
            ((t !== $t.cam && t !== $t.it) || me(),
            t === $t.it && Object.assign($t, { standing: !1, righting: !1 }),
            t === ot.cas && (kt(), wt()),
            h.Composite.remove(p.world, t.body),
            (t.inWorld = !1),
            I([t], !1));
        }
      })(),
      (function (t) {
        if ("waiting" === ot.state && performance.now() >= ot.startAt)
          ot.cas && ot.cas.inWorld
            ? (function () {
                const t = yt(-1),
                  e = yt(1),
                  o = Math.max(
                    3,
                    Math.round(Math.hypot(e.x - t.x, e.y - t.y) / at()) + 1,
                  ),
                  n = it({ x: 0, y: 1 }, ot.cas.body.angle),
                  i = 6 * Math.random();
                ot.segs = [];
                for (let a = 0; a < o; a++) {
                  const s = a / (o - 1),
                    r = lt(
                      t.x + (e.x - t.x) * s + 1.5 * n.x,
                      t.y + (e.y - t.y) * s + 1.5 * n.y,
                      i + 0.3 * a,
                    );
                  ht(r);
                  const l = ot.segs.length;
                  (l && mt(r, ot.segs[l - 1], ot.segs[l - 2], ot.segs[l - 3]),
                    ot.segs.push(r));
                }
                ((ot.ca = dt(ot.segs[0], -1, 0.8)),
                  (ot.cb = dt(ot.segs[o - 1], 1, 0.8)),
                  ht(ot.ca, ot.cb),
                  (ot.state = "spilling"),
                  (ot.acc = 0),
                  (ot.damped = ot.frozen = !1));
                const a = l();
                if (a) {
                  a.mood(["brows-up", "mouth-o"], 1400);
                  const t = R(ot.cas.body);
                  (a.look(t.x, t.y), setTimeout(() => a.say(Q(), 2200), 500));
                }
                s("detent");
              })()
            : (ot.state = "in");
        else if ("spilling" === ot.state) {
          ot.acc += t;
          const e = Y / U;
          for (; ot.acc >= e && ot.segs.length < U;) ((ot.acc -= e), ft());
          ot.segs.length >= U && ((ot.state = "out"), (ot.quiet = 0));
        } else if ("out" !== ot.state || ot.frozen) {
          if ("winding" === ot.state)
            for (ot.acc += t; ot.acc >= 9;)
              if (((ot.acc -= 9), !gt())) {
                const t = l();
                t && (t.mood(["mouth-smile"], 1600), t.say(K(G), 1600));
                break;
              }
        } else {
          const t = performance.now();
          ot.damped ||
            (ot.segs.forEach((t) => {
              t.frictionAir = 0.18;
            }),
            (ot.damped = !0),
            (ot.outAt = t));
          const e = ot.segs.reduce((t, e) => Math.max(t, e.speed), 0),
            o =
              (ot.cas.body.isSleeping || ot.cas.body.speed < 0.3) &&
              (e < 0.5 || (t - ot.outAt > 4e3 && e < 1.2));
          ((ot.quiet = o ? (ot.quiet || 0) + 1 : 0),
            ot.quiet > 30 &&
              (pt(ot.ca, ot.cb),
              (ot.ca = ot.cb = null),
              (ot.restAt = {
                x: ot.cas.body.position.x,
                y: ot.cas.body.position.y,
              }),
              ot.cas &&
                Object.assign(ot.cas.body.constraintImpulse, {
                  x: 0,
                  y: 0,
                  angle: 0,
                }),
              ot.segs.forEach((t) => h.Body.setStatic(t, !0)),
              (ot.frozen = !0),
              vt()));
        }
        (k &&
          k.it === ot.cas &&
          ot.segs.length &&
          ot.segs.forEach((t) => h.Sleeping.set(t, !1)),
          ot.frozen &&
            ot.cas &&
            ot.restAt &&
            Math.hypot(
              ot.cas.body.position.x - ot.restAt.x,
              ot.cas.body.position.y - ot.restAt.y,
            ) > 3 &&
            xt());
      })(e),
      (function () {
        $t.it ||
          ($t.it = f.find((t) => "tripod" === t.def.id && t.inWorld) || null);
        const t = $t.it;
        if (!t || !t.inWorld || (k && k.it === t)) return;
        const e = t.body,
          o = ae(e.angle),
          n = e.bounds.max.y > m - 8 * y;
        $t.righting
          ? Math.abs(o) > 0.9
            ? ($t.righting = !1)
            : n &&
              e.speed < 2 &&
              (h.Sleeping.set(e, !1),
              h.Body.setAngularVelocity(e, 0.12 * -o),
              Math.abs(o) < 0.03 && e.angularSpeed < 0.01 && de(e))
          : $t.touched &&
              !$t.standing &&
              n &&
              Math.abs(o) < 0.06 &&
              e.speed < 0.3
            ? de(e)
            : ($t.standing &&
                Math.abs(o) > 0.35 &&
                (($t.standing = !1), me(!0)),
              $t.cam && !e.isSleeping && he());
      })(),
      z(!1),
      (function (t) {
        const e = l();
        if (!L || !e) return;
        const o = L.position,
          n = L.circleRadius;
        if (C) {
          const t = R(C);
          e.look(t.x, t.y);
        }
        if (k) {
          const i = k.it.body.position;
          Math.abs(i.x - o.x) < 1.4 * n && i.y < o.y - n - 6
            ? k.aboveAt
              ? !k.aboveSaid &&
                t - k.aboveAt > 600 &&
                ((k.aboveSaid = !0), e.react("above"))
              : (k.aboveAt = t)
            : (k.aboveAt = 0);
        }
        for (const i of f) {
          if (!i.inWorld || (k && k.it === i)) continue;
          const a = i.body,
            s = Math.hypot(a.velocity.x, a.velocity.y);
          if (
            s > 12 &&
            !i.nearAt &&
            t - S < 2600 &&
            Math.hypot(a.position.x - o.x, a.position.y - o.y) <
              n + 0.5 * Math.max(i.w, i.h) + 26
          ) {
            const o = (i.nearAt = t);
            setTimeout(() => {
              i.hitMeAt >= o || e.react("close");
            }, 140);
          }
          (s < 6 && (i.nearAt = 0),
            i.onHead && !F(a, 10) && (i.onHead = !1),
            !i.onHead &&
              !i.headCheck &&
              s < 0.8 &&
              a.position.y < o.y - 0.3 * n &&
              F(a, 4) &&
              ((i.headCheck = !0),
              setTimeout(() => {
                ((i.headCheck = !1),
                  !i.inWorld ||
                    (k && k.it === i) ||
                    i.body.position.y > o.y - 0.3 * n ||
                    !F(i.body, 4) ||
                    ((i.onHead = !0), e.react("onhead", R(i.body))));
              }, 1e3)));
        }
      })(t),
      (k ||
        M ||
        bt() ||
        $t.righting ||
        f.some((t) => t.inWorld && !t.body.isSleeping)) &&
      (x || k)
        ? (g = requestAnimationFrame(q))
        : (w = 0));
  }
  function W() {
    !g && p && (g = requestAnimationFrame(q));
  }
  function F(t, e) {
    const o = L.position,
      n = L.circleRadius + e,
      i = t.vertices;
    for (let t = 0; t < i.length; t++) {
      const e = i[t],
        a = i[(t + 1) % i.length],
        s = a.x - e.x,
        r = a.y - e.y,
        l = Math.max(
          0,
          Math.min(
            1,
            ((o.x - e.x) * s + (o.y - e.y) * r) / (s * s + r * r || 1),
          ),
        );
      if (Math.hypot(e.x + s * l - o.x, e.y + r * l - o.y) < n) return !0;
    }
    return !1;
  }
  new IntersectionObserver(
    ([o]) => {
      ((x = o.isIntersecting),
        x && !v
          ? ((v = !0),
            (window.Matter
              ? Promise.resolve()
              : new Promise((t, o) => {
                  const n = document.createElement("script");
                  ((n.src = new URL("vendor/matter.min.js", e).href),
                    (n.onload = t),
                    (n.onerror = o),
                    document.head.appendChild(n));
                })
            )
              .then(B)
              .catch(() => t.classList.add("pile-off")))
          : x && W());
    },
    { rootMargin: "300px 0px" },
  ).observe(t);
  const R = (e) => {
    const o = t.getBoundingClientRect();
    return { x: o.left + e.position.x, y: o.top + e.position.y };
  };
  function z(t) {
    for (const e of f) {
      const o = e.body;
      !e.inWorld ||
        (!t && o.isSleeping && e.drawn) ||
        ((e.drawn = !0),
        (e.el.style.transform =
          "translate3d(" +
          (o.position.x - e.w / 2).toFixed(1) +
          "px," +
          (o.position.y - e.h / 2 - e.oy).toFixed(1) +
          "px,0) rotate(" +
          o.angle.toFixed(4) +
          "rad)" +
          (void 0 !== e.turnX
            ? " scaleX(" + e.turnX.toFixed(3) + ")"
            : e.mirror
              ? " scaleX(-1)"
              : "")));
    }
    ot.segs.length && vt();
  }
  function P(e) {
    const o = t.getBoundingClientRect();
    return { x: e.clientX - o.left, y: e.clientY - o.top };
  }
  let X = 0,
    H = 0;
  function O(e) {
    const o = performance.now(),
      n = o - S < 2600,
      i = t.getBoundingClientRect().left;
    o - H > 1e3 && ((H = o), (X = 0));
    for (const t of e.pairs) {
      const e = t.bodyA,
        c = t.bodyB;
      if ((e.plugin && e.plugin.tape) || (c.plugin && c.plugin.tape)) continue;
      const d = Math.hypot(
          e.velocity.x - c.velocity.x,
          e.velocity.y - c.velocity.y,
        ),
        h = t.collision.supports && t.collision.supports[0],
        p = i + (h ? h.x : (e.position.x + c.position.x) / 2),
        u =
          "me" === e.label || "shoulders" === e.label
            ? e
            : "me" === c.label || "shoulders" === c.label
              ? c
              : null,
        m = u === e ? c : e;
      if (u && !m.isStatic && n) {
        const t = "me" === u.label;
        if (d > (t ? 6 : 9)) {
          const e = m.plugin && m.plugin.item;
          (e && (e.hitMeAt = o),
            l() &&
              l().react("hit", {
                strength: Math.min(1, (d - 6) / 14) * (t ? 1 : 0.5),
                id: e && e.def.id,
              }),
            a("bonk", p));
          continue;
        }
      }
      (n && d > 8 && s("detent"),
        r() &&
          d > 1.6 &&
          X < 30 &&
          [e, c].forEach((t) => {
            const e = t.plugin && t.plugin.item;
            !e ||
              o - e.heard < 70 ||
              ((e.heard = o),
              X++,
              r().impact(e.def.mat, Math.min(1, (d - 1.2) / 11), p));
          }));
    }
  }
  const j = 2,
    V = 4,
    N = 8,
    _ = () => 3500 + 1500 * Math.random(),
    U = 140,
    Y = 3200,
    D = [
      "noo, my mixtape.",
      "my mixtape :(",
      "nooo.",
      "not again.",
      "not side a.",
      "get a pencil. quick.",
      "pencil. now.",
      "that was my favourite one.",
      "my best mix :(",
      "i made that one myself.",
      "who pressed play?",
    ],
    G = [
      "phew.",
      "you saved it.",
      "good as new.",
      "thank you :)",
      "okay, it lives.",
      "side a lives.",
      "my mixtape :)",
      "that was close.",
      "it still plays. i think.",
      "back where it belongs.",
      "you're a hero.",
      "maybe don't press play again.",
    ],
    $ = new Map(),
    J = new Map(),
    K = (t) => {
      let e = $.get(t);
      if (!e || !e.length) {
        e = t.slice().sort(() => Math.random() - 0.5);
        const o = e.length - 1;
        (o > 0 && e[o] === J.get(t) && ([e[0], e[o]] = [e[o], e[0]]),
          $.set(t, e));
      }
      const o = e.pop();
      return (J.set(t, o), o);
    },
    Q = () => K(D);
  let Z = null,
    tt = null,
    et = 1;
  const ot = {
    segs: [],
    ca: null,
    cb: null,
    cas: null,
    state: "in",
    acc: 0,
    side: 0,
    startAt: 0,
  };
  let nt = null;
  const it = (t, e) => ({
      x: t.x * Math.cos(e) - t.y * Math.sin(e),
      y: t.x * Math.sin(e) + t.y * Math.cos(e),
    }),
    at = () => 5.5 * y,
    st = (t) => ({ x: (t < 0 ? -24 : 24) * y, y: 33 * y });
  let rt = 0;
  function lt(t, e, o) {
    const n = 1.6 * y,
      i = h.Bodies.circle(t, e, n, {
        frictionAir: 0.03,
        friction: 0.25,
        frictionStatic: 0.4,
        restitution: 0,
        density: 5e-4,
        sleepThreshold: 40,
        collisionFilter: { category: j, mask: 4294967295 & ~V & ~N },
      });
    return ((i.plugin = { tape: !0 }), (i.tw = o), (i.cons = []), i);
  }
  const ct = (t, e, o, n) =>
      h.Constraint.create({
        bodyA: t,
        bodyB: e,
        length: o,
        stiffness: n,
        damping: 0.08,
      }),
    dt = (t, e, o) =>
      h.Constraint.create({
        bodyA: ot.cas.body,
        pointA: it(st(e), ot.cas.body.angle),
        bodyB: t,
        length: 0.5 * at(),
        stiffness: o,
        damping: 0.1,
      }),
    ht = (...t) => h.Composite.add(p.world, t.filter(Boolean)),
    pt = (...t) => t.forEach((t) => t && h.Composite.remove(p.world, t));
  function ut(t, e, o, n) {
    const i = ct(t, e, o, n);
    (t.cons.push(i), e.cons.push(i), ht(i));
  }
  function mt(t, e, o, n) {
    (ut(t, e, at(), 0.95),
      o && ut(t, o, 2 * at(), 0.42),
      n && ut(t, n, 3 * at(), 0.16));
  }
  function yt(t) {
    const e = ot.cas.body,
      o = it(st(t), e.angle);
    return { x: e.position.x + o.x, y: e.position.y + o.y };
  }
  function ft() {
    const t = ot.side++ % 2 == 0,
      e = ot.segs,
      o = yt(t ? -1 : 1),
      n = ot.cas.body.angle,
      i = it({ x: 0, y: 1 }, n),
      a = it({ x: t ? -1 : 1, y: 0 }, n),
      s = t ? e[0] : e[e.length - 1],
      r = lt(
        o.x + 1.5 * a.x + 0.5 * i.x,
        o.y + 1.5 * a.y + 0.5 * i.y,
        s.tw + 0.7 * (Math.random() - 0.5),
      ),
      l = 2 + 1.6 * Math.random();
    if (
      (h.Body.setVelocity(r, {
        x: a.x * l + 0.6 * (Math.random() - 0.5),
        y: a.y * l - 0.6 - 2 * Math.random(),
      }),
      ht(r),
      t)
    )
      (pt(ot.ca),
        mt(r, e[0], e[1], e[2]),
        e.unshift(r),
        (ot.ca = dt(r, -1, 0.8)),
        ht(ot.ca));
    else {
      pt(ot.cb);
      const t = e.length;
      (mt(r, e[t - 1], e[t - 2], e[t - 3]),
        e.push(r),
        (ot.cb = dt(r, 1, 0.8)),
        ht(ot.cb));
    }
  }
  function gt() {
    if (ot.segs.length <= 3) return (wt(), !1);
    const t = ot.side++ % 2 == 0,
      e = t ? ot.segs.shift() : ot.segs.pop();
    return (
      pt(e, ...e.cons, t ? ot.ca : ot.cb),
      t
        ? ((ot.ca = dt(ot.segs[0], -1, 0.3)), ht(ot.ca))
        : ((ot.cb = dt(ot.segs[ot.segs.length - 1], 1, 0.3)), ht(ot.cb)),
      ot.segs.forEach((t) => h.Sleeping.set(t, !1)),
      !0
    );
  }
  function wt() {
    (p && pt(...ot.segs, ...ot.segs.flatMap((t) => t.cons), ot.ca, ot.cb),
      Object.assign(ot, {
        segs: [],
        ca: null,
        cb: null,
        state: "in",
        acc: 0,
        damped: !1,
        frozen: !1,
      }),
      vt());
  }
  const bt = () =>
    "waiting" === ot.state ||
    "spilling" === ot.state ||
    "winding" === ot.state ||
    (!ot.frozen && ot.segs.some((t) => !t.isSleeping));
  function xt() {
    ot.frozen &&
      (ot.segs.forEach((t) => {
        (h.Body.setStatic(t, !1), h.Sleeping.set(t, !1));
      }),
      (ot.ca = dt(ot.segs[0], -1, 0.8)),
      (ot.cb = dt(ot.segs[ot.segs.length - 1], 1, 0.8)),
      ht(ot.ca, ot.cb),
      (ot.frozen = !1),
      (ot.outAt = performance.now()),
      (ot.quiet = 0));
  }
  function vt() {
    if (!tt) return;
    (tt.setTransform(et, 0, 0, et, 0, rt * et),
      tt.clearRect(0, -rt, u, m + rt));
    const t = ot.segs;
    if (t.length < 2 || !ot.cas) return;
    const e = document.documentElement.classList.contains("dark"),
      o = e ? [104, 76, 58] : [36, 24, 18],
      n = e ? [205, 168, 138] : [150, 112, 84],
      i = [yt(-1), ...t.map((t) => t.position), yt(1)],
      a = [t[0].tw, ...t.map((t) => t.tw), t[t.length - 1].tw],
      s = 3.8 * y;
    tt.lineCap = "round";
    for (let t = 1; t < i.length - 1; t++) {
      const e = i[t - 1],
        r = i[t],
        l = i[t + 1],
        c = Math.abs(Math.cos(a[t])),
        d = Math.pow(0.5 + 0.5 * Math.cos(a[t] - 0.9), 3),
        h = (t) => Math.round(o[t] + (n[t] - o[t]) * d * c);
      ((tt.strokeStyle = "rgb(" + h(0) + "," + h(1) + "," + h(2) + ")"),
        (tt.lineWidth = Math.max(0.7, s * c)),
        tt.beginPath(),
        tt.moveTo((e.x + r.x) / 2, (e.y + r.y) / 2),
        tt.quadraticCurveTo(r.x, r.y, (r.x + l.x) / 2, (r.y + l.y) / 2),
        tt.stroke());
    }
  }
  const Mt = "cassette.mp3";
  function kt() {
    nt &&
      ((nt.run = (nt.run || 0) + 1),
      nt.audio.pause(),
      (nt.audio.playbackRate = 1));
  }
  const At = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12].map(
      (t) => "human/photo-" + t + ".jpeg",
    ),
    St = [
      "i took that one.",
      "that's one of mine.",
      "oh, i like that one.",
      "that one took a while.",
      "i was out walking when i took that.",
      "there are more on the human side.",
      "that's my favourite.",
    ],
    Lt = 7;
  let Ct = [],
    Et = !1,
    Bt = !1,
    Tt = null;
  const It = (t, e) =>
      !(
        t.max.x < e.x ||
        t.min.x > e.x + e.w ||
        t.max.y < e.y ||
        t.min.y > e.y + e.h
      ),
    qt = (t) =>
      t.inWorld &&
      t.el.classList.contains("in") &&
      !t.el.classList.contains("poof") &&
      !t.el.classList.contains("magnifier-picked");
  function Wt(t, e) {
    return f.filter(
      (o) =>
        qt(o) &&
        o !== e &&
        !($t.cam === e && o === $t.it) &&
        It(o.body.bounds, t),
    );
  }
  function Ft(t) {
    const e = n.offsetWidth,
      o = {
        x: n.offsetLeft + 0.22 * e,
        y: n.offsetTop + 0.05 * e,
        w: 0.56 * e,
        h: 0.56 * e,
      },
      i = L
        ? f.filter((e) => qt(e) && e !== t && e !== $t.it && F(e.body, 12))
        : [],
      a = i.filter(
        (t) =>
          !t.print && t.body.position.y < L.position.y - 0.3 * L.circleRadius,
      );
    if (!i.length) return { r: o, onTop: a };
    const s = o.x + o.w / 2,
      r = 8 * y;
    let l = o.w / 2,
      c = o.y;
    for (const t of i) {
      const e = t.body.bounds;
      ((l = Math.max(l, s - e.min.x + r, e.max.x + r - s)),
        (c = Math.min(c, e.min.y - r)));
    }
    let d = Math.min(Math.max(2 * l, o.y + o.h - c), 1.9 * o.w);
    const h = o.y + o.h + 0.3 * (d - o.w);
    return (
      (d = Math.min(Math.max(d, h - c), 1.9 * o.w)),
      { r: { x: s - d / 2, y: h - d, w: d, h: d }, onTop: a }
    );
  }
  function Rt(t) {
    const e = (void 0 !== t.turnX ? t.turnX : t.mirror ? -1 : 1) > 0 ? -1 : 1,
      o = 0.95 * (n ? n.offsetWidth : 200),
      i = t.body.position.x + e * t.w * 0.5,
      a = 10 * y;
    return { x: e < 0 ? i - a - o : i + a, y: m + 4 * y - o, w: o, h: o };
  }
  function zt(t, e, o, i) {
    const a = (t.offsetWidth || 50) / e.w,
      s = document.createElement("div");
    ((s.className = "pol-scene"),
      (s.dataset.r = e.x + "," + e.y + "," + e.w),
      (s.style.width = u + "px"),
      (s.style.height = m + "px"),
      (s.style.transform =
        "scale(" + a + ") translate(" + -e.x + "px," + -e.y + "px)"));
    const r = document.createElement("div");
    if (
      ((r.className = "pol-floor"),
      (r.style.top = m + "px"),
      s.appendChild(r),
      n &&
        It(
          {
            min: { x: n.offsetLeft, y: n.offsetTop },
            max: {
              x: n.offsetLeft + n.offsetWidth,
              y: n.offsetTop + n.offsetHeight,
            },
          },
          e,
        ))
    ) {
      const t = n.cloneNode(!0);
      (t.removeAttribute("data-me"),
        t.removeAttribute("aria-label"),
        t.querySelectorAll("[id]").forEach((t) => t.removeAttribute("id")),
        t.querySelectorAll(".me-say, .me-zzz").forEach((t) => t.remove()),
        t.classList.remove("pile-me"),
        t.classList.add("pol-me"),
        t.querySelectorAll("img").forEach((t) => {
          t.src = t.src
            .replace(/me-dark\.svg$/, "me.webp")
            .replace(/brow-(l|r)-dark\.svg$/, "brow-$1.webp");
        }),
        (t.style.cssText =
          "position:absolute;left:" +
          n.offsetLeft +
          "px;top:" +
          n.offsetTop +
          "px;width:" +
          n.offsetWidth +
          "px;height:" +
          n.offsetHeight +
          "px"));
      const e = (t) => {
        const e = parseFloat(t.getAttribute("ry")) || 0,
          o = parseFloat(t.getAttribute("cy")) || 0;
        (t.setAttribute("cy", (o - e + 3).toFixed(2)),
          t.setAttribute("ry", "3"));
      };
      if (i) {
        const o = t.querySelectorAll(".me-pupil");
        ("closed" === i.eyes && o.forEach(e),
          "wink" === i.eyes && o[1] && e(o[1]));
      }
      s.appendChild(t);
    }
    const l = Wt(e, o);
    for (const t of l) {
      const e = t.el.cloneNode(!0);
      if (
        ((e.className =
          "pol-thing" + (t.print ? " pile-polaroid developed" : "")),
        e.removeAttribute("aria-label"),
        (e.dataset.thing = t.def.id),
        t.print)
      ) {
        const o = t.el.querySelectorAll("canvas");
        (e.querySelectorAll("canvas").forEach((t, e) => {
          o[e] && o[e].width && t.getContext("2d").drawImage(o[e], 0, 0);
        }),
          e.querySelectorAll(".pol-scene .pol-win").forEach((t) => {
            t.textContent = "";
          }));
      }
      s.appendChild(e);
    }
    if (Z && ot.segs.length) {
      const t = Math.min(2, window.devicePixelRatio || 1),
        o = document.createElement("canvas");
      ((o.width = Math.max(1, Math.round(e.w * a * t))),
        (o.height = Math.max(1, Math.round(e.h * a * t))),
        (o.style.cssText =
          "position:absolute;left:" +
          e.x +
          "px;top:" +
          e.y +
          "px;width:" +
          e.w +
          "px;height:" +
          e.h +
          "px"),
        o
          .getContext("2d")
          .drawImage(
            Z,
            e.x * et,
            (e.y + rt) * et,
            e.w * et,
            e.h * et,
            0,
            0,
            o.width,
            o.height,
          ),
        s.appendChild(o));
    }
    return (t.appendChild(s), l);
  }
  function Pt(t) {
    ((Ct = Ct.filter((e) => e !== t)),
      (f = f.filter((e) => e !== t)),
      t.inWorld && h.Composite.remove(p.world, t.body),
      (t.inWorld = !1),
      t.el.classList.add("poof"),
      setTimeout(() => t.el.remove(), 400));
  }
  const Xt = "#141414",
    Ht = "'Architects Daughter', cursive",
    Ot = (t) =>
      new Promise((e, o) => {
        const n = new Image();
        ((n.onload = () => e(n)), (n.onerror = o), (n.src = t));
      }),
    jt = (t) =>
      Ot(
        "data:image/svg+xml;charset=utf-8," +
          encodeURIComponent(
            new XMLSerializer()
              .serializeToString(t)
              .replace(/var\(--pile-ink\)/g, Xt)
              .replace(/var\(--pile-fill\)/g, "#ffffff"),
          ),
      );
  function Vt(t, e) {
    const o = getComputedStyle(e);
    if (!o.transform || "none" === o.transform) return;
    const n = new DOMMatrix(o.transform),
      i = o.transformOrigin.split(" ").map(parseFloat);
    (t.translate(i[0], i[1]),
      t.transform(n.a, n.b, n.c, n.d, n.e, n.f),
      t.translate(-i[0], -i[1]));
  }
  const Nt = (t) => ({
    w: parseFloat(t.style.width) || t.offsetWidth,
    h: parseFloat(t.style.height) || t.offsetHeight,
  });
  async function _t(t, e) {
    const o = e.querySelector("svg");
    if (!o) return;
    const { w: n, h: i } = Nt(e),
      a = o.cloneNode(!0),
      s = [...a.querySelectorAll("text")].map((t) => {
        t.remove();
        const e = (t.getAttribute("style") || "").includes("--hand")
          ? Ht
          : t.getAttribute("font-family") || Ht;
        return {
          x: +t.getAttribute("x") || 0,
          y: +t.getAttribute("y") || 0,
          size: +t.getAttribute("font-size") || 8,
          anchor: t.getAttribute("text-anchor"),
          fam: e,
          text: t.textContent,
        };
      }),
      r = await jt(a);
    (t.save(), Vt(t, e), t.drawImage(r, 0, 0, n, i));
    const l = o.viewBox && o.viewBox.baseVal;
    if (s.length && l && l.width) {
      (t.translate((-l.x * n) / l.width, (-l.y * i) / l.height),
        t.scale(n / l.width, i / l.height),
        (t.fillStyle = Xt));
      for (const e of s)
        ((t.font = e.size + "px " + e.fam),
          (t.textAlign =
            "middle" === e.anchor
              ? "center"
              : "end" === e.anchor
                ? "right"
                : "left"),
          t.fillText(e.text, e.x, e.y));
    }
    t.restore();
  }
  async function Ut(t, e) {
    const o = e.querySelector(".me-art");
    if (!o) return;
    const n = parseFloat(e.style.left) || 0,
      i = parseFloat(e.style.top) || 0,
      { w: a, h: s } = Nt(e);
    (t.save(), t.translate(n, i), Vt(t, o));
    const r = o.querySelector(".me-base");
    r && t.drawImage(await Ot(r.src), 0, 0, a, s);
    for (const e of o.querySelectorAll(".me-brow")) {
      const o = await Ot(e.src);
      (t.save(), Vt(t, e), t.drawImage(o, 0, 0, a, s), t.restore());
    }
    const l = o.querySelector(".me-face");
    if (l) {
      const o = l.cloneNode(!0),
        n = e.classList,
        i = n.contains("mouth-o")
          ? "me-mouth-o"
          : n.contains("mouth-smile")
            ? "me-mouth-smile"
            : "me-mouth-rest";
      (o
        .querySelectorAll(".me-pupil")
        .forEach((t) => t.setAttribute("fill", "#1a1a1a")),
        o.querySelectorAll(".me-mouth").forEach((t) => {
          if (!t.classList.contains(i)) return t.remove();
          "me-mouth-o" === i
            ? t.setAttribute("fill", "#1a1a1a")
            : (t.setAttribute("fill", "none"),
              t.setAttribute("stroke", "#1a1a1a"),
              t.setAttribute("stroke-linecap", "round"),
              t.setAttribute(
                "stroke-width",
                "me-mouth-smile" === i ? "12" : "14",
              ));
        }),
        n.contains("blush") ||
          o.querySelectorAll(".me-blush").forEach((t) => t.remove()),
        t.drawImage(await jt(o), 0, 0, a, s));
    }
    t.restore();
  }
  async function Yt(t, e, o) {
    const n = e.offsetWidth || parseFloat(e.style.width) || 64,
      i = e.offsetHeight || parseFloat(e.style.height) || 83,
      a = o / n,
      s = i * a,
      r = 0.07 * o,
      l = o - 2 * r;
    (t.save(),
      (t.fillStyle = "#f7f4ec"),
      t.beginPath(),
      t.roundRect(0, 0, o, s, Math.min(2 * a, 0.012 * o)),
      t.fill(),
      (t.lineWidth = Math.min(0.5 * a, 1.5)),
      (t.strokeStyle = "rgba(0, 0, 0, 0.14)"),
      t.stroke(),
      (t.fillStyle = "#ffffff"),
      t.fillRect(r, r, l, l),
      t.save(),
      t.beginPath(),
      t.rect(r, r, l, l),
      t.clip());
    const c = e.querySelector(".pol-win"),
      d = c && c.firstElementChild;
    if (d && "IMG" === d.tagName) {
      const e = await Ot(d.src),
        o = Math.max(l / e.naturalWidth, l / e.naturalHeight);
      t.drawImage(
        e,
        r + (l - e.naturalWidth * o) / 2,
        r + (l - e.naturalHeight * o) / 2,
        e.naturalWidth * o,
        e.naturalHeight * o,
      );
    } else if (d && d.classList.contains("pol-wall"))
      ((t.fillStyle = "#e9e6df"),
        t.fillRect(r, r, l, 0.78 * l),
        (t.fillStyle = "#d6d1c6"),
        t.fillRect(r, r + 0.78 * l, l, 0.22 * l));
    else if (d && d.classList.contains("pol-scene") && d.dataset.r) {
      const [e, o, n] = d.dataset.r.split(",").map(Number),
        i = l / n;
      (t.translate(r, r), t.scale(i, i), t.translate(-e, -o));
      for (const o of d.children)
        if (o.classList.contains("pol-floor")) {
          t.fillStyle = "#9a9a9a";
          const i = parseFloat(o.style.top) || 0;
          for (let o = 4 * Math.floor(e / 4); o < e + n; o += 4)
            t.fillRect(o, i, 1, 1);
        } else
          o.classList.contains("pol-me")
            ? await Ut(t, o)
            : o.classList.contains("pile-polaroid")
              ? (t.save(), Vt(t, o), await Yt(t, o, Nt(o).w), t.restore())
              : o.classList.contains("pol-thing")
                ? await _t(t, o)
                : "CANVAS" === o.tagName &&
                  o.width &&
                  t.drawImage(
                    o,
                    parseFloat(o.style.left),
                    parseFloat(o.style.top),
                    parseFloat(o.style.width),
                    parseFloat(o.style.height),
                  );
    }
    t.restore();
    const h = e.querySelector(":scope > .pol-frame > .pol-cap"),
      p = h ? h.textContent.trim() : "";
    if (p) {
      const e = (parseFloat(h.style.fontSize) || 8) * a;
      ((t.fillStyle = "#4a4a4a"),
        (t.textAlign = "center"),
        (t.textBaseline = "alphabetic"),
        (t.font = e + "px " + Ht));
      let n = [p];
      if (h.classList.contains("wrap")) {
        n = [];
        let e = "";
        for (const i of p.split(" ")) {
          const s = e ? e + " " + i : i;
          e && t.measureText(s).width > o - 4 * a
            ? (n.push(e), (e = i))
            : (e = s);
        }
        n.push(e);
      }
      const i = e * (n.length > 1 ? 1.05 : 1.2),
        s = r + l + (n.length > 1 ? 1 : 2) * a;
      n.forEach((n, r) =>
        t.fillText(n, o / 2, s + i * r + 0.95 * e, o - 4 * a),
      );
    }
    return (t.restore(), s);
  }
  const Dt = [
    "tag me in it.",
    "frame that one.",
    "send me a copy.",
    "that one's going on your wall?",
  ];
  let Gt = null;
  const $t = { it: null, standing: !1, righting: !1, cam: null },
    Jt = [
      "oh, a photoshoot?",
      "is that for me?",
      "it still stands!",
      "careful, that leg's taped.",
      "ooh, fancy.",
    ],
    Kt = [
      "i'm over here.",
      "wrong way.",
      "turn it around.",
      "that's just the wall.",
      "over here!",
    ],
    Qt = [
      "just the wall",
      "nothing here",
      "the other way",
      "nice wall",
      "very empty",
      "a wall, sadly",
      "who's this?",
      "abstract art",
      "missed me",
      "wrong side",
      "a nice nothing",
      "plain wall",
    ],
    Zt = [
      "still life",
      "my stuff",
      "the collection",
      "kabadiwala things",
      "evidence",
      "found objects",
      "the pile",
    ],
    te = [
      "that's just my stuff.",
      "photographing my junk?",
      "i'm over here, you know.",
      "nice still life.",
    ],
    ee = ["nice hat", "new hat", "don't ask", "hat day", "fashion"],
    oe = [
      "wait, is something on my head?",
      "is that on my head?",
      "what's on my head?",
      "it's a look.",
    ],
    ne = [
      "okay, i'm ready.",
      "wait, let me fix my hair.",
      "get my good side.",
      "is this on?",
      "okay, now take it.",
    ],
    ie = [
      {
        mood: ["mouth-smile", "brows-up"],
        gaze: "camera",
        eyes: "open",
        cap: "finally, a good one",
        say: ["send me that one.", "now that's a photo."],
      },
      {
        mood: ["blush", "mouth-smile"],
        gaze: "down",
        eyes: "open",
        cap: "shy one",
        say: ["don't post that one.", "stop looking at it."],
      },
      {
        mood: ["mouth-smile"],
        gaze: "camera",
        eyes: "wink",
        cap: "the wink",
        say: ["did you see that?", "smooth, right?"],
      },
      {
        mood: ["mouth-o", "brows-up"],
        gaze: "camera",
        eyes: "open",
        cap: "wasn't ready",
        say: ["that one's going in the bin.", "i wasn't ready!"],
      },
      {
        mood: ["brows-cross"],
        gaze: "away",
        eyes: "open",
        cap: "model mode",
        say: ["serious face. very serious.", "is it giving?"],
      },
      {
        mood: ["brow-skeptic"],
        gaze: "camera",
        eyes: "open",
        cap: "unimpressed",
        say: ["you call that a photo?", "try again."],
      },
      {
        mood: ["mouth-smile"],
        gaze: "camera",
        eyes: "closed",
        cap: "eyes closed",
        say: ["i was smiling inside.", "every time."],
      },
      {
        mood: ["mouth-smile"],
        gaze: "up",
        eyes: "open",
        cap: "candid",
        say: ["i didn't know you were taking it.", "act natural, they said."],
      },
      {
        mood: ["blush", "mouth-o"],
        gaze: "down",
        eyes: "open",
        cap: "flustered",
        say: ["warn me first!", "okay, that's enough."],
      },
    ],
    ae = (t) => (
      (t %= 2 * Math.PI) > Math.PI && (t -= 2 * Math.PI),
      t < -Math.PI && (t += 2 * Math.PI),
      t
    );
  function se(t) {
    if (!$t.standing || $t.cam || !$t.it || "camera" !== t.def.id) return !1;
    const e = t.body,
      o = ce($t.it);
    return (
      Math.hypot(e.position.x - o.x, e.position.y - o.y) < 150 * y &&
      e.position.y < o.y + 25 * y
    );
  }
  let re = !1;
  function le(t) {
    const e = !!t && se(t);
    (e && !re && $t.it && a("tick", R($t.it.body).x), (re = e));
  }
  function ce(t) {
    const e = t.body,
      o = it({ x: 0, y: -t.h / 2 - t.oy + 5 * y }, e.angle);
    return { x: e.position.x + o.x, y: e.position.y + o.y };
  }
  function de(t) {
    (h.Body.setAngle(t, 0),
      h.Body.setAngularVelocity(t, 0),
      ($t.righting = !1),
      ($t.standing = !0),
      r() && r().play("tap", { x: R(t).x }),
      a("detent", R(t).x));
    const e = l();
    (e && (e.look(R(t).x, R(t).y), e.say(K(Jt), 1800)),
      window.track && window.track("stood the tripod up"));
  }
  function he() {
    const t = $t.it,
      e = $t.cam,
      o = t.body.angle,
      n = ce(t),
      i = void 0 !== e.turnX ? e.turnX : e.mirror ? -1 : 1,
      a = it({ x: -29 * i * y, y: -38 * y }, o);
    (h.Body.setPosition(e.body, { x: n.x + a.x, y: n.y + a.y }),
      h.Body.setAngle(e.body, o),
      h.Body.setVelocity(e.body, { x: 0, y: 0 }),
      h.Body.setAngularVelocity(e.body, 0));
  }
  function pe() {
    if (!$t.cam || !L) return !1;
    const t = L.position.x > $t.it.body.position.x;
    return $t.cam.mirror ? t : !t;
  }
  function ue(t) {
    const e = l();
    if (!e || !$t.cam) return;
    const o = $t.cam.el.getBoundingClientRect();
    (e.look(o.left + o.width / 2, o.top + o.height / 2),
      pe()
        ? (e.mood(["brows-up"], 1400), setTimeout(() => e.say(K(ne), 1800), t))
        : setTimeout(() => e.say(K(Kt), 1800), t));
  }
  function me(t) {
    const e = $t.cam;
    e &&
      (($t.cam = null),
      (e.mirror = !1),
      delete e.turnX,
      (e.turning = !1),
      (e.drawn = !1),
      h.Body.setStatic(e.body, !1),
      h.Sleeping.set(e.body, !1),
      t && h.Body.setVelocity(e.body, { x: 3 * (Math.random() - 0.5), y: -2 }),
      W());
  }
  function ye() {
    if (!p || k) return;
    ((S = performance.now()),
      kt(),
      wt(),
      Ct.slice().forEach(Pt),
      me(),
      Object.assign($t, { it: null, standing: !1, righting: !1, touched: !1 }),
      l() && l().react("surprise"));
    const t = f.slice().sort((t, e) => e.w * e.h - t.w * t.h);
    f.forEach((t) => t.el.classList.add("poof"));
    const e = A;
    setTimeout(() => {
      e === A &&
        (f.forEach((t) => {
          (t.inWorld && h.Composite.remove(p.world, t.body),
            (t.inWorld = !1),
            (t.drawn = !1));
        }),
        I(t, !0));
    }, 260);
  }
  t._pile = {
    get tripod() {
      const e = $t.it || f.find((t) => "tripod" === t.def.id),
        o = f.find((t) => "camera" === t.def.id),
        n = e ? ce(e) : null,
        i = t.getBoundingClientRect();
      return e
        ? {
            head: n && {
              x: Math.round(i.left + n.x),
              y: Math.round(i.top + n.y),
            },
            gap:
              o && n
                ? Math.round(
                    Math.hypot(
                      o.body.position.x - n.x,
                      o.body.position.y - n.y,
                    ),
                  )
                : null,
            standing: $t.standing,
            righting: $t.righting,
            mounted: !!$t.cam,
            angle: +ae(e.body.angle).toFixed(3),
            y: Math.round(e.body.position.y),
            bottom: Math.round(e.body.bounds.max.y),
            floor: Math.round(m),
          }
        : null;
    },
    get tape() {
      return {
        state: ot.state,
        length: ot.segs.length,
        asleep: ot.segs.filter((t) => t.isSleeping).length,
        frozen: !!ot.frozen,
        running: !!g,
        highest: ot.segs.length
          ? Math.round(Math.min(...ot.segs.map((t) => t.position.y)))
          : null,
        floor: Math.round(m),
      };
    },
    get items() {
      return f.map((t) => ({
        id: t.def.id,
        x: Math.round(t.body.position.x),
        y: Math.round(t.body.position.y),
        angle: +ae(t.body.angle).toFixed(2),
        inWorld: !!t.inWorld,
        sleeping: t.body.isSleeping,
      }));
    },
    get facing() {
      return $t.cam ? (pe() ? "at me" : "away") : "not mounted";
    },
    get portrait() {
      if (!$t.cam || !n) return null;
      const { r: t, onTop: e } = Ft($t.cam);
      return {
        r: { x: Math.round(t.x), y: Math.round(t.y), w: Math.round(t.w) },
        onTop: e.map((t) => t.def.id),
        inFrame: Wt(t, $t.cam).map((t) => t.def.id),
      };
    },
  };
})();
