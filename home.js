"use strict";
/* The sky behind the whole page. Real stars (Wikidata, CC0) and a real photo of the Milky Way (ESO/S. Brunier, CC BY 4.0).
   The camera follows the scroll through one soft spring. Three scenes use the stars: servers fly into one list, a closed tab stays behind as a star, the last star is the cursor.
   Reduce Motion: the sky stands still and every scene shows how it ends. No WebGL: a still picture of the same sky. */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const SITE = new URL(".", document.currentScript.src).href, DE = document.documentElement.lang === "de", say = (en, de) => DE ? de : en;
const RM = matchMedia("(prefers-reduced-motion: reduce)").matches, root = document.documentElement, clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const io = x => { x = clamp(x); return x * x * (3 - 2 * x); }, mix = (a, b, t) => a + (b - a) * t, seg = (p, a, b) => clamp((p - a) / (b - a)), outq = x => 1 - Math.pow(1 - clamp(x), 3);
const cv = $("#sky"), ground = document.createElement("div"); ground.id = "ground"; cv.after(ground); let gWas = -1; let tuckAt = 0, pWas = -1;
root.dataset.top = "2"; root.dataset.look = "2"; root.dataset.space = "3";

/* ---------- the sky ---------- */
const { mul, tr, rotZ } = window.SkyUtil || {}, D2R = Math.PI / 180, E2G = new Float32Array([-.0548755604, .4941094279, -.8676661490, -.8734370902, -.4448296300, -.1980763734, -.4838350155, .7469822445, .4559837762]);
const gal = roll => { const f = [1, 0, 0], e = [0, 1, 0], u = [0, 0, 1]; return mul(rotZ(roll * D2R), new Float32Array([-e[0], -u[0], f[0], -e[1], -u[1], f[1], -e[2], -u[2], f[2]])); };
let sky = null, D = null, W = innerWidth, H = innerHeight, SH = H, phone = W < 760, F = 900, core, sun, keys = [], born = 0, dpr = 0;
const load = async () => {
  const sb = Uint8Array.from(atob(window.STARS), c => c.charCodeAt(0)).buffer, img = await createImageBitmap(await fetch(SITE + "band-eso.webp").then(r => r.blob())), c = document.createElement("canvas"); c.width = img.width; c.height = img.height; const g = c.getContext("2d", { willReadFrequently: true }); g.drawImage(img, 0, 0);
  const a = g.getImageData(0, 0, c.width, c.height).data, d = new Uint8Array(c.width * c.height); for (let i = 0; i < d.length; i++) d[i] = a[i * 4];
  const v = new DataView(sb), n = v.byteLength / 8, s = new Float32Array(n * 4), mag = new Float32Array(n); for (let i = 0; i < n; i++) { const o = i * 8, m = v.getUint16(o + 6, true) / 1000 - 2; mag[i] = m; s[i * 4] = v.getInt16(o, true) / 32767; s[i * 4 + 1] = v.getInt16(o + 2, true) / 32767; s[i * 4 + 2] = v.getInt16(o + 4, true) / 32767; s[i * 4 + 3] = Math.min(12, .9 * Math.pow(10, -.4 * (m - 4.4))); }
  return { img, md: { w: c.width, h: c.height, d }, stars: s, mag, n };
};
const star = i => [D.stars[i * 4], D.stars[i * 4 + 1], D.stars[i * 4 + 2]];
const base = () => ({ yaw: 0, pitch: 0, roll: 0, f: F, cx: W / 2, cy: SH / 2 });
/* turn the camera until a direction lands on a point of the screen */
const aim = (dir, to) => { const p = base(); for (let i = 0; i < 80; i++) { const s = sky.project(dir, p); if (!s) { p.yaw += .2; continue; } const ex = s[0] - to[0], ey = s[1] - to[1]; if (Math.abs(ex) + Math.abs(ey) < .05) break; const a = p.yaw, b = p.pitch; p.yaw = a + clamp(ex / F, -.4, .4) * .8; p.pitch = b + clamp(ey / F, -.4, .4) * .8; const q = sky.project(dir, p); if (q && Math.hypot(q[0] - to[0], q[1] - to[1]) > Math.hypot(ex, ey)) { p.yaw = a - clamp(ex / F, -.4, .4) * .8; p.pitch = b - clamp(ey / F, -.4, .4) * .8; } } return { yaw: p.yaw, pitch: p.pitch }; };
const best = () => Math.min(phone ? 1.6 : 1.75, Math.sqrt(4.2e6 / (W * SH))); /* never more than 4.2 million pixels */
const size = () => { const w = innerWidth, h = innerHeight; W = w; H = h; phone = W < 760; SH = cv.clientHeight || h; F = clamp(Math.max(W, SH) * .74, 640, 1250); if (!sky) return; sky.W = W; sky.H = SH; const k = Math.min(devicePixelRatio || 1, dpr || best()); sky.resize(Math.round(W * k), Math.round(SH * k)); };
/* one view per section: where the bright heart of the Milky Way or the scene's star sits, and how bright the sky may be behind the words */
const VIEWS = {
  hero: () => ({ ...aim(core, phone ? [W * .70, SH * .60] : [W * .80, SH * .42]), light: 1 }), device: () => ({ ...aim(core, phone ? [W * .6, SH * .34] : [W * .66, SH * .60]), light: .8 }),
  dawn: () => ({ ...VIEWS.phone(), light: .36 }),
  prices: () => ({ ...aim(sun, [W * .5, SH * .2]), light: 1 }),
  phone: () => ({ ...aim(core, phone ? [W * .7, SH * .3] : [W * .22, SH * .45]), light: 1 }), people: () => ({ ...aim(sun, [W * .82, SH * .5]), light: 1 }), close: () => ({ ...aim(core, [W * .5, SH * .34]), light: 1 }),
  /* where the app's own windows stand, the page is a calm dark gray: black windows keep their edge */
  servers: () => ({ ...VIEWS.device(), light: 0 }), beside1: () => ({ ...VIEWS.device(), light: 0 }), beside2: () => ({ ...VIEWS.device(), light: 0 }), calm: () => ({ ...VIEWS.phone(), light: 0 }), core: () => ({ ...VIEWS.people(), light: 0 }), high: () => ({ ...VIEWS.people(), light: 0 })
};
const place = () => {
  if (!sky) return; keys = $$("[data-view]").map(e => { const r = e.getBoundingClientRect(), top = r.top + scrollY, mid = top + r.height / 2 - H / 2; return { a: mid, b: mid, ...VIEWS[e.dataset.view]() }; }).sort((p, q) => p.a - q.a);
};
const pose = yy => { if (!keys.length) return { yaw: 0, pitch: 0, light: 1 }; if (RM) return { ...keys[0], light: .5 }; let i = 0; while (i < keys.length - 1 && yy > keys[i].b) i++; const k = keys[i]; if (yy >= k.a || !i) return k; const j = keys[i - 1], u = io(seg(yy, j.b, k.a)); return { yaw: mix(j.yaw, k.yaw, u), pitch: mix(j.pitch, k.pitch, u), light: mix(j.light, k.light, u) }; };

let y = scrollY, vy = 0, route = "", trip = null; const heroes = [];

/* ---------- pictures move a little slower than the page ---------- */
const par = $$("[data-par]"), dev = $(".device");
let riseWas = "";
/* all reading happens before any writing, so a frame never lays the page out twice */
const look = () => {
  const d = dev.getBoundingClientRect(), jobs = []; if (!RM) for (const e of par) { const r = e.getBoundingClientRect(), near = r.bottom > -200 && r.top < H + 200; jobs.push([e, near, r.top + r.height / 2]); }
  return { d, jobs };
};
const rise = ({ d, jobs }) => {
  if (d.bottom > 0) { const v = RM ? "1" : io(seg(H - d.top, H * .08, H * .75)).toFixed(3); if (v !== riseWas) dev.style.setProperty("--rise", riseWas = v); }
  for (const [e, near, mid] of jobs) { if (e._n !== near) { e._n = near; e.classList.toggle("near", near); } if (!near) continue; if (!phone) { const v = ((mid - H / 2) / H * (+e.dataset.par || 26)).toFixed(1); if (e._v !== v) e.style.setProperty("--py", (e._v = v) + "px"); } if (!e._s && e.classList.contains("in")) { e._s = 1; setTimeout(() => e.classList.add("still"), 1150); } }
};

/* ---------- each frame: full speed while something moves, half speed while you read ---------- */
let last = 0, moved = 0, prev = null, drift = 0, avg = 16, slow = 0, dirty = 2, skyY = 0, good = 0, ups = 0, cur = { yaw: 0, pitch: 0, light: 1 }, flown = 0;
const ease5 = x => { x = clamp(x); return x * x * x * (x * (x * 6 - 15) + 10); };
const frame = now => {
  requestAnimationFrame(frame); if (document.hidden) return; const gap = now - last, target = scrollY; if (Math.abs(target - y) > .3 || dirty || trip) moved = now; if (now - moved > 1800 && (RM ? gap < 1e9 && !dirty : gap < 30)) return; if (gap < 7) return; last = now; if (dirty) dirty--;
  const dt = clamp(gap || 16, 4, 64); if (now - moved < 200 && gap < 80 && now - born > 2500) { avg += (gap - avg) * .06; slow = avg > 25 ? slow + 1 : 0; good = avg < 18 ? good + 1 : 0; if (slow > 45 && sky) { slow = 0; avg = 16; const cur = Math.min(devicePixelRatio || 1, dpr || best()); if (cur > 1.05) { dpr = Math.max(1, cur * .8); size(); } } if (good > 420 && dpr && ups < 2) { good = 0; ups++; dpr = Math.min(best(), dpr * 1.25); size(); } }
  const was = y; if (RM || Math.abs(target - y) > H * 3) { y = target; vy = 0; } else { const w = phone ? 17 : 12, h = dt / 1000, x = y - target, e = Math.exp(-w * h), q = (vy + w * x) * h; vy = (vy - w * q) * e; y = target + (x + q) * e; if (Math.abs(target - y) < .15 && Math.abs(vy) < 3) { y = target; vy = 0; } } skyY += y - was; heroes.length = 0; if (!RM) drift += dt / 1000; root.classList.toggle("scrolled", target > 24); { const p = route ? 1 : RM ? +(y > 90) : +clamp(y / 260).toFixed(3); if (p !== pWas) { root.style.setProperty("--p", pWas = p); root.classList.toggle("past", p > .72); } if (Math.abs(target - tuckAt) > 10) { root.classList.toggle("up", target < tuckAt && target > 160); tuckAt = target; } }
  const seenNow = route ? null : look(), goal = route ? spot(route) : pose(y); let k = goal; if (trip) { const u = ease5((now - trip.t0) / trip.ms), g = trip.to || goal; k = { yaw: mix(trip.from.yaw, g.yaw, u), pitch: mix(trip.from.pitch, g.pitch, u), light: mix(trip.from.light, g.light, u) }; flown = trip.z0 + trip.dz * u; if (u >= 1) trip = null; } cur = k;
  if (sky) {
    const open = RM ? 1 : outq((now - born) / 2600), away = RM ? 0 : flown + (route ? 0 : io(seg(y, 0, H * .95)) * .9), P = sky.p, Q = sky.q, n = { yaw: k.yaw + Math.sin(drift * .05) * .006, pitch: k.pitch + Math.sin(drift * .037) * .004, roll: Math.sin(drift * .03) * .004, f: F * (1 + (1 - open) * .05), cx: W / 2, cy: SH / 2, x: Math.sin(drift * .06) * .05, y: RM ? 0 : skyY * .00042, z: drift * .022 + (RM ? 0 : skyY * .0003) - (1 - open) * 1.3 + away };
    Object.assign(P, n);
    const end = 1; const q = prev || n, sh = RM ? 0 : clamp(32 / dt, 0, 1.4); for (const a in n) Q[a] = n[a] + (q[a] - n[a]) * sh; prev = n; P.adapt = Math.min(open, end); P.haze = k.light * io(end * 1.5 - .5); P.speck = k.light; P.near = .55 * end; P.far = 1; P.exp = 1.06; P.tw = RM ? 0 : 1; P.shoot = null;
  }
  const gr = route ? 0 : +(1 - io(seg(k.light, .01, .92))).toFixed(3); if (gr !== gWas) ground.style.opacity = gWas = gr; if (sky && gr < .995) { sky.setHeroes(heroes); sky.render(20 + drift); } if (seenNow) rise(seenNow);
};

/* ---------- the headline always fits: some apps show text larger, and a font can be missing ---------- */
const fit = () => { const h = $("#title"); if (!h) return; h.style.fontSize = ""; const have = h.parentElement.clientWidth - parseFloat(getComputedStyle(h.parentElement).paddingLeft) - parseFloat(getComputedStyle(h.parentElement).paddingRight), need = h.scrollWidth; if (need > have + 1) h.style.fontSize = Math.floor(parseFloat(getComputedStyle(h).fontSize) * have / need * 10) / 10 + "px"; };

/* ---------- measuring ---------- */
let stale = false;
const layout = () => {
  if (route) { size(); line(); dirty = 3; stale = true; return; } stale = false;
  size(); fit();
  place(); measure(); dirty = 3;
};
addEventListener("relayout", () => layout());
let rz = 0, lw = innerWidth, lh = innerHeight; addEventListener("resize", () => { if (innerWidth === lw && Math.abs(innerHeight - lh) < 140 && matchMedia("(pointer: coarse)").matches) { H = innerHeight; return; } lw = innerWidth; lh = innerHeight; clearTimeout(rz); rz = setTimeout(layout, 120); });

/* ---------- one page: Help, Compare, Privacy and Developer open in place, and the sky flies on ---------- */
/* Each one is also a real page at its own address, so links, search engines and no-JavaScript still work. */
const home = $("#main"), view = document.createElement("div"), PAGE = /^(help(\/[\w-]+)?|compare|changelog|privacy|developer)$/, cache = new Map(), wait = ms => new Promise(r => setTimeout(r, ms)), twoFrames = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
view.id = "view"; view.hidden = true; home.after(view); const homeTitle = document.title; let homeY = 0, turn = 0, stopHelp = null, TOPS = {};
const file = p => p === "help" ? "help/index.html" : p + ".html", at = (href, from) => new URL(href.startsWith(SITE) ? "https://here/" + href.slice(SITE.length) : href, "https://here/" + (DE ? "de/" : "") + (from ? file(from) : "index.html"));
const routeOf = (href, from) => { const u = at(href, from); if (u.host !== "here") return null; let p = u.pathname.slice(1); if (DE !== p.startsWith("de/")) return null; if (DE) p = p.slice(3); return { page: p.replace(/(^|\/)index\.html$/, "").replace(/\.html$/, "").replace(/\/$/, "").replace(/^support$/, "help/contact"), hash: decodeURIComponent(u.hash.slice(1)) }; };
const grab = p => { if (!cache.has(p)) cache.set(p, fetch(file(p)).then(r => { if (!r.ok) throw new Error("page " + r.status); return r.text(); }).then(t => new DOMParser().parseFromString(t, "text/html")).catch(e => { cache.delete(p); throw e; })); return cache.get(p); };
/* every page has its own spot in the sky; Help articles sit next to each other */
const spots = {}; const spot = p => { if (!sky) return { yaw: 0, pitch: 0, light: .45 }; if (RM) return { ...(keys[0] || cur), light: .4 }; const id = p + W + "x" + SH; if (spots[id]) return spots[id]; const [a, b] = p.split("/"); let v = a === "help" ? aim(core, [W * (phone ? .8 : .97), SH * .16]) : a === "compare" ? aim(sun, [W * .10, SH * .16]) : a === "privacy" ? aim(core, [W * .04, SH * .9]) : aim(sun, [W * .88, SH * .72]); if (b) { let n = 0; for (const c of b) n = (n * 31 + c.charCodeAt(0)) % 997; v = { yaw: v.yaw + (n / 997 - .5) * .5, pitch: v.pitch + ((n * 7 % 997) / 997 - .5) * .16 }; } return spots[id] = { ...v, light: a === "developer" ? .62 : .42 }; };
const fly = (to, dir, ms) => { if (!RM && sky) trip = { t0: performance.now(), ms, from: cur, to, z0: flown, dz: 1.7 * dir }; };
const jump = top => { scrollTo({ top, behavior: "instant" }); y = scrollY; vy = 0; dirty = 3; };
const measure = () => { TOPS = {}; for (const e of $$("main section[id]")) { const r = e.getBoundingClientRect(); TOPS[e.id] = [r.top + scrollY, r.height, e.classList.contains("scene")]; } };
/* a link into a scene lands where there is something to see */
const LAND = { servers: .06, sessions: .04, close: .97 }, landing = id => { const t = TOPS[id]; if (!t) return 0; return Math.max(0, Math.round(t[2] && !RM ? t[0] + (LAND[id] || 0) * (t[1] - H) : t[0] + (id === "servers" || t[2] ? 0 : phone ? 40 : 96))); };
const seen = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); seen.unobserve(e.target); } }), { rootMargin: "0px 0px -6% 0px" }) : null;
const put = (doc, to, keep) => {
  const m = document.importNode(doc.querySelector("main"), true); for (const i of $$("img[src]", m)) i.setAttribute("src", SITE + at(i.getAttribute("src"), to).pathname.slice(1)); for (const a of $$("a[href]", m)) { const h = a.getAttribute("href"); if (/^https?:/.test(h)) { a.target = "_blank"; a.rel = "noopener"; } else if (!/^(#|mailto:)/.test(h)) { const u = at(h, to); a.setAttribute("href", SITE + u.pathname.slice(1) + u.hash); } }
  for (const s of $$("symbol[id]", doc)) if (!document.getElementById(s.id)) $("body > svg").append(document.importNode(s, true));
  if (stopHelp) { stopHelp(); stopHelp = null; } let w = $(".sheet", view);
  if (keep && w) { [...w.children].forEach(e => { if (!e.classList.contains("help-side")) e.remove(); }); w.append(...[...m.children].filter(e => !e.classList.contains("help-side"))); const list = $(".help-side", w), on = $('[aria-current="page"]', $(".help-side", m) || m); $$(".help-nav a", list).forEach(a => a.removeAttribute("aria-current")); if (on) { const t = $$(".help-nav a", list).find(a => a.getAttribute("href") === on.getAttribute("href")); if (t) t.setAttribute("aria-current", "page"); } const q = $("input", list); if (q) { q.value = ""; q.dispatchEvent(new Event("input")); q.blur(); } }
  else { w = document.createElement("div"); w.className = "sheet " + m.className; w.append(...m.childNodes); const b = document.createElement("button"); b.type = "button"; b.className = "back"; b.innerHTML = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="m12 5-5 5 5 5"/></svg>' + say("Back", "Zurück"); b.onclick = () => open("", { back: true }); view.replaceChildren(b, w); }
  for (const e of $$(".reveal", w)) RM || !seen ? e.classList.add("in") : seen.observe(e);
  if (window.initHelp) stopHelp = window.initHelp(w, to.startsWith("help") ? "help/" : "", u => follow(u, route));
};
/* Back stands exactly over the left edge of the text, whatever page it is */
const line = () => { const b = $(".back", view), e = b && ($(".help-side", view) || $("h1:not(.sr)", $(".help-land, .page:not(.dev)", view) || document.createElement("i")) || $(".why-body, .story-head", view)); if (e) b.style.left = Math.round(e.getBoundingClientRect().left) + "px"; };
const address = (to, hash) => to ? "#" + to + (hash ? "/" + hash : "") : location.pathname + location.search, write = (kind, to, hash) => { try { history[kind + "State"]({ to, y: scrollY }, "", address(to, hash)); } catch (e) { /* a frame without history: the links still work */ } };
const within = (hash, soft) => { const t = hash && view.querySelector("#" + CSS.escape(hash)); if (t) scrollTo({ top: t.getBoundingClientRect().top + scrollY - 84, behavior: soft && !RM ? "smooth" : "instant" }); return !!t; };
/* to: "" is the home page. back: fly the other way and return to where you were */
const open = async (to, { hash = "", back = false, push = true, top = null, still = false } = {}) => {
  const id = ++turn, keep = route.startsWith("help/") && to.startsWith("help/"), dest = to ? null : hash ? landing(hash) : top ?? (back ? homeY : 0), ms = still || RM ? 0 : keep ? 190 : 300;
  if (push) { try { history.replaceState({ to: route, y: scrollY }, "", location.href); } catch (e) { /* as above */ } } root.classList.add(keep ? "swap" : "switch"); fly(to ? spot(to) : pose(dest), back ? -1 : keep ? .35 : 1, still ? 1 : keep ? 800 : 1300);
  const [doc] = await Promise.all([to ? grab(to).catch(() => null) : null, wait(ms)]); if (id !== turn) return; if (to && !doc) { root.classList.remove("switch", "swap"); note(say("That page didn’t load. Please try again.", "Die Seite ließ sich nicht laden. Bitte versuch es noch einmal.")); return; }
  if (!route) homeY = scrollY; if (to) { put(doc, to, keep); home.hidden = true; view.hidden = false; } else { if (stopHelp) { stopHelp(); stopHelp = null; } view.hidden = true; view.replaceChildren(); home.hidden = false; }
  route = to; document.title = to ? doc.title : homeTitle; $$(".bar nav a").forEach(a => { const t = routeOf(a.getAttribute("href"), ""); t && t.page && to.startsWith(t.page) ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"); }); jump(to ? top || 0 : dest); if (to) line(); if (to && hash) within(hash); y = scrollY; if (push) write("push", to, hash);
  if (!to && stale) layout(); await twoFrames(); if (id !== turn) return; root.classList.remove("switch", "swap"); const h = to && $("h1", view); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); }
};
/* a far jump on the home page is a short flight, not a race through every scene */
const hop = async id => { const top = landing(id), t = ++turn; if (RM || Math.abs(top - scrollY) < H * 1.6) { scrollTo({ top, behavior: RM ? "instant" : "smooth" }); return; } root.classList.add("switch"); fly(pose(top), top > scrollY ? .8 : -.8, 1100); await wait(280); if (t !== turn) return; jump(top); await twoFrames(); if (t === turn) root.classList.remove("switch"); };
const follow = (href, from) => { const t = routeOf(href, from); if (!t) return false; if (!t.page) { if (route) open("", { hash: t.hash === "main" ? "" : t.hash, back: !t.hash || t.hash === "main" }); else if (!t.hash || t.hash === "main") RM || scrollY < H * 1.6 ? scrollTo({ top: 0, behavior: RM ? "instant" : "smooth" }) : hop("top"); else hop(t.hash); return true; } if (!PAGE.test(t.page)) return false; if (t.page === route) { if (!within(t.hash, true)) scrollTo({ top: 0, behavior: RM ? "instant" : "smooth" }); return true; } open(t.page, { hash: t.hash }); return true; };
addEventListener("click", e => { if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; const a = e.target.closest && e.target.closest("a[href]"); if (!a) return; const h = a.getAttribute("href"); if (a.hreflang) { if (route) { e.preventDefault(); location.href = a.href.split("#")[0] + location.hash; } return; } if (/^(https?|mailto):/.test(h) && !h.startsWith(SITE)) return; if (follow(h, view.contains(a) ? route : "")) e.preventDefault(); });
/* the page is ready before the finger lifts */
for (const t of ["pointerover", "touchstart", "focusin"]) addEventListener(t, e => { const a = e.target.closest && e.target.closest("a[href]"); if (!a) return; const r = routeOf(a.getAttribute("href"), view.contains(a) ? route : ""); if (r && PAGE.test(r.page)) grab(r.page).catch(() => {}); }, { passive: true });
const read = () => { const s = location.hash.slice(1).split("/"), p = s[0] === "help" && s[1] ? "help/" + s[1] : s[0]; return PAGE.test(p) ? { to: p, hash: s[p.includes("/") ? 2 : 1] || "" } : { to: "", hash: s[0] }; };
addEventListener("popstate", e => { const g = read(); if (g.to === route) { if (e.state && e.state.y != null) scrollTo({ top: e.state.y, behavior: "instant" }); return; } open(g.to, { hash: g.to ? g.hash : "", push: false, back: true, top: e.state && e.state.y != null ? e.state.y : null }); });
try { history.scrollRestoration = "manual"; } catch (e) { /* fine */ }
let nt = 0; const note = text => { let n = $(".pv-note"); if (!n) { n = document.createElement("div"); n.className = "pv-note"; n.setAttribute("role", "status"); document.body.append(n); } n.textContent = text; n.classList.add("on"); clearTimeout(nt); nt = setTimeout(() => n.classList.remove("on"), 2200); };
if ("ResizeObserver" in window) { let q = 0; new ResizeObserver(() => { clearTimeout(q); q = setTimeout(() => { if (!route) { place(); measure(); dirty = 3; } }, 90); }).observe(home); }

const start = async () => {
  if (RM) root.classList.add("calm"); layout(); requestAnimationFrame(frame);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { layout(); setTimeout(layout, 400); }); addEventListener("load", () => setTimeout(layout, 200));
  try {
    D = await load(); size(); sky = new Sky(cv, { w: W, h: SH, stars: D.stars, map: D.img, mapData: D.md, g2e: tr(E2G), base: mul(gal(-48), E2G), f: F, lmid: 12 * D2R, lspan: phone ? 2.2 : 2.8, specks: phone ? 15000 : 32000, near: phone ? 170 : 360, box: [3.4, 2.7, 2.2] });
    const ra = 247.3519 * D2R, de = -26.432 * D2R, a = [Math.cos(de) * Math.cos(ra), Math.cos(de) * Math.sin(ra), Math.sin(de)]; core = [E2G[0], E2G[3], E2G[6]]; let best = 0, bd = -1; for (let i = 0; i < 60; i++) { const s = star(i), d = s[0] * a[0] + s[1] * a[1] + s[2] * a[2]; if (d > bd) { bd = d; best = i; } } sun = star(best);
    cv.addEventListener("webglcontextlost", e => { e.preventDefault(); sky = null; root.classList.remove("sky-on"); root.classList.add("sky-off"); }); layout(); born = performance.now(); root.classList.add("sky-on");
  } catch (e) { sky = null; root.classList.add("sky-off"); console.warn("no moving sky here:", e.message); }
  window.ready = 1; const g = read(); if (g.to) open(g.to, { hash: g.hash, push: false, still: true }); else if (g.hash && TOPS[g.hash]) jump(landing(g.hash)); setTimeout(() => grab("help").catch(() => {}), 2500);
};
window.__home = { layout, get sky() { return sky; }, get avg() { return avg; }, get dpr() { return dpr; }, get keys() { return keys; }, get route() { return route; }, open, hop, landing }; start();
})();
