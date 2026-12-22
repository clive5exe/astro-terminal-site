// Help search: a small static index (search-index.json, built by docs/design/website/make_help.py) searched in the browser.
// Nothing is sent anywhere. Prefix and fuzzy matching, highlighted matches, ↑ ↓ to move, Return to open, Esc to clear, / or ⌘K to focus.
// The same script serves English and German; its words come from the page (data-* on the search box).
// In the one-page site this runs each time a Help page is shown: root is the shown page, go() opens an address in place.
// It gives back a function that removes its document listeners.
window.initHelp = (root, base, go) => {
    const off = new AbortController(), sig = { signal: off.signal };
    const box = root.querySelector(".hs");
    if (!box) return () => {};
    const input = box.querySelector("input");
    const list = box.querySelector(".hs-list");
    const status = box.querySelector(".hs-status");
    const L = box.dataset;
    let docs = null;
    let loading = null;
    let hits = [];
    let active = -1;

    // Folding keeps one character for one character, so match positions map straight back onto the text.
    const foldChar = (c) => {
        const f = c.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
        return f.length === 1 ? f : c.toLowerCase().length === 1 ? c.toLowerCase() : c;
    };
    const fold = (s) => Array.from(s, foldChar).join("");
    const WORD = /[\p{L}\p{N}]+/gu;
    const words = (s) => {
        const out = [];
        for (const m of s.matchAll(WORD)) out.push({ w: m[0], i: m.index, e: m.index + m[0].length });
        return out;
    };
    // Each word, plus each pair of neighbours run together, so "hostkey" finds "host key"
    // and "Hostschlüssel" finds "Host-Schlüssel".
    const tokens = (s) => {
        const ws = words(s), out = ws.slice();
        for (let n = 1; n < ws.length; n++) {
            if (ws[n].i - ws[n - 1].e <= 1) out.push({ w: ws[n - 1].w + ws[n].w, i: ws[n - 1].i, e: ws[n].e, pair: ws[n - 1].w.length });
        }
        return out;
    };

    // Optimal string alignment distance, stopping once it passes max.
    const near = (a, b, max) => {
        if (Math.abs(a.length - b.length) > max) return max + 1;
        let prev2 = null, prev = Array.from({ length: b.length + 1 }, (_, j) => j);
        for (let i = 1; i <= a.length; i++) {
            const cur = [i];
            let low = i;
            for (let j = 1; j <= b.length; j++) {
                const cost = a[i - 1] === b[j - 1] ? 0 : 1;
                let v = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + cost);
                if (prev2 && i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) v = Math.min(v, prev2[j - 2] + 1);
                cur.push(v);
                if (v < low) low = v;
            }
            if (low > max) return max + 1;
            prev2 = prev;
            prev = cur;
        }
        return prev[b.length];
    };

    const load = () => {
        if (!loading) {
            loading = fetch(base + (L.index || "search-index.json"))
                .then((r) => r.json())
                .then((data) => {
                    docs = data.map((d) => {
                        const ft = fold(d.t), fa = fold(d.a), fx = fold(d.x), fk = fold(d.k || "");
                        return { ...d, f: [[tokens(ft), 3], [tokens(fk), 3], [tokens(fa), 1.6], [tokens(fx), 1]], fx, xw: tokens(fx) };
                    });
                })
                .catch(() => { docs = []; });
        }
        return loading;
    };

    // How well one query term matches one word: whole word, start of word, inside it, or nearly.
    const quality = (term, tok, last) => {
        const w = tok.w;
        // A pair only counts when the term runs on past its first word: "hostkey", not "host".
        if (tok.pair) return term.length > tok.pair && w.startsWith(term) ? (w === term ? 0.95 : 0.75) : 0;
        if (w === term) return 1;
        if (w.startsWith(term) && (term.length > 1 || last)) return 0.8;
        if (term.length >= 3 && w.includes(term)) return 0.45;
        if (term.length >= 4) {
            const max = term.length >= 7 ? 2 : 1;
            let d = near(term, w, max);
            // The word still being typed may be a misspelt start of a longer word.
            if (d > max && last && w.length > term.length) d = near(term, w.slice(0, term.length), max);
            if (d <= max) return d <= 1 ? 0.4 : 0.28;
        }
        return 0;
    };

    const search = (q) => {
        const terms = Array.from(fold(q).matchAll(WORD), (m) => m[0]);
        if (!terms.length || !docs) return [];
        const out = [];
        for (const d of docs) {
            let score = 0, ok = true;
            terms.forEach((term, n) => {
                if (!ok) return;
                const last = n === terms.length - 1;
                let best = 0;
                for (const [ws, weight] of d.f) for (const tok of ws) {
                    const s = quality(term, tok, last) * weight;
                    if (s > best) best = s;
                }
                if (best === 0) ok = false;
                score += best;
            });
            if (!ok) continue;
            const ft = fold(d.t), fq = terms.join(" ");
            if (ft.startsWith(fq)) score += 1.5;
            if (!d.u.includes("#")) score += 0.3;
            out.push({ d, score, terms });
        }
        return out.sort((a, b) => b.score - a.score).slice(0, 8);
    };

    const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

    // Marks every word a term matched (just the matching start for prefix matches).
    const mark = (text, folded, ws, terms) => {
        const spans = [];
        for (const tok of ws) {
            const { w, i, e, pair } = tok;
            for (const [n, term] of terms.entries()) {
                const q = quality(term, tok, n === terms.length - 1);
                if (!q) continue;
                if (pair) spans.push([i, e]);
                else if (w.startsWith(term)) spans.push([i, i + term.length]);
                else if (w.includes(term)) { const k = w.indexOf(term); spans.push([i + k, i + k + term.length]); }
                else spans.push([i, e]);
                break;
            }
        }
        spans.sort((a, b) => a[0] - b[0] || b[1] - a[1]);
        let html = "", at = 0;
        for (const [s, e] of spans) {
            if (s < at) continue;
            html += esc(text.slice(at, s)) + "<mark>" + esc(text.slice(s, e)) + "</mark>";
            at = e;
        }
        return html + esc(text.slice(at));
    };

    const snippet = (d, terms) => {
        let first = -1;
        for (const tok of d.xw) {
            if (terms.some((t, n) => quality(t, tok, n === terms.length - 1))) { first = tok.i; break; }
        }
        const text = d.x;
        let s = first < 0 ? 0 : Math.max(0, first - 50);
        if (s > 0) { const sp = text.indexOf(" ", s); s = sp > -1 && sp < first ? sp + 1 : s; }
        let e = Math.min(text.length, s + 150);
        if (e < text.length) { const sp = text.lastIndexOf(" ", e); if (sp > s + 60) e = sp; }
        const part = text.slice(s, e), fpart = d.fx.slice(s, e);
        return (s > 0 ? "… " : "") + mark(part, fpart, tokens(fpart), terms) + (e < text.length ? " …" : "");
    };

    const setActive = (n) => {
        const opts = list.querySelectorAll("[role=option]");
        opts.forEach((o, i) => o.setAttribute("aria-selected", i === n ? "true" : "false"));
        active = n;
        if (n >= 0 && opts[n]) {
            input.setAttribute("aria-activedescendant", opts[n].id);
            opts[n].scrollIntoView({ block: "nearest" });
        } else {
            input.removeAttribute("aria-activedescendant");
        }
    };

    const close = () => {
        list.hidden = true;
        list.innerHTML = "";
        box.classList.remove("open");
        input.setAttribute("aria-expanded", "false");
        input.removeAttribute("aria-activedescendant");
        hits = [];
        active = -1;
    };

    const render = () => {
        const q = input.value.trim();
        if (!q) { close(); status.textContent = ""; return; }
        hits = search(q);
        if (!hits.length) {
            list.innerHTML = `<div class="hs-empty"><p>${esc(L.none).replace("%s", "<b>" + esc(q) + "</b>")}</p><p><a href="${esc(L.contactUrl)}">${esc(L.contact)}</a></p></div>`;
            status.textContent = L.noneShort;
        } else {
            list.innerHTML = hits.map(({ d, terms }, i) => {
                const ft = fold(d.t);
                return `<a class="hs-hit" role="option" id="hs-o${i}" aria-selected="false" href="${esc(d.u)}">`
                    + `<span class="hs-path">${esc(d.g)}${d.u.includes("#") ? " › " + esc(d.a) : ""}</span>`
                    + `<span class="hs-title">${mark(d.t, ft, tokens(ft), terms)}</span>`
                    + `<span class="hs-snip">${snippet(d, terms)}</span></a>`;
            }).join("");
            status.textContent = (hits.length === 1 ? L.one : L.many).replace("%d", hits.length);
        }
        list.hidden = false;
        box.classList.add("open");
        input.setAttribute("aria-expanded", "true");
        setActive(hits.length ? 0 : -1);
    };

    input.addEventListener("focus", load);
    input.addEventListener("input", () => { load().then(render); });
    input.addEventListener("keydown", (e) => {
        if (e.key === "ArrowDown" || e.key === "ArrowUp") {
            if (!hits.length) return;
            e.preventDefault();
            const step = e.key === "ArrowDown" ? 1 : -1;
            setActive((active + step + hits.length) % hits.length);
        } else if (e.key === "Enter") {
            if (hits.length) {
                e.preventDefault();
                go(hits[Math.max(active, 0)].d.u);
            }
        } else if (e.key === "Escape") {
            e.preventDefault();
            if (input.value) { input.value = ""; close(); status.textContent = ""; }
            else input.blur();
        }
    });
    // Hovering moves the highlight, so ↑ ↓ carry on from where the pointer is.
    list.addEventListener("mousemove", (e) => {
        const o = e.target.closest("[role=option]");
        if (o) { const n = Number(o.id.slice(4)); if (n !== active) setActive(n); }
    });
    // A tap or click outside closes the results; the text stays.
    document.addEventListener("pointerdown", (e) => { if (!box.contains(e.target)) close(); }, sig);
    input.addEventListener("focus", () => { if (input.value.trim()) load().then(render); });

    // / or ⌘K (Ctrl K) from anywhere on the page.
    document.addEventListener("keydown", (e) => {
        const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName) || document.activeElement?.isContentEditable;
        if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey) && !e.altKey) {
            e.preventDefault();
            input.focus();
            input.select();
        } else if (e.key === "/" && !typing && !e.metaKey && !e.ctrlKey && !e.altKey) {
            e.preventDefault();
            input.focus();
        }
    }, sig);

    // The topic list scrolls on its own; start it with the current topic in view.
    const side = root.querySelector(".help-nav");
    const here = side && side.querySelector('[aria-current="page"]');
    if (here && side.scrollHeight > side.clientHeight) {
        const top = here.getBoundingClientRect().top - side.getBoundingClientRect().top;
        if (top + here.offsetHeight > side.clientHeight - 24) side.scrollTop = top - side.clientHeight / 2;
    }

    // On this page: the section you're reading is the bright one.
    const toc = root.querySelectorAll(".toc a");
    if (toc.length && "IntersectionObserver" in window) {
        const byId = new Map(Array.from(toc, (a) => [a.hash.slice(1), a]));
        const seen = new Map();
        const pick = () => {
            let best = null;
            for (const [id, top] of seen) if (top !== null && (best === null || top < seen.get(best))) best = id;
            toc.forEach((a) => a.removeAttribute("aria-current"));
            if (best) byId.get(best)?.setAttribute("aria-current", "true");
        };
        const io = new IntersectionObserver((entries) => {
            for (const e of entries) seen.set(e.target.id, e.isIntersecting ? e.boundingClientRect.top : null);
            pick();
        }, { rootMargin: "-80px 0px -55% 0px" });
        byId.forEach((_, id) => { const el = root.querySelector("#" + CSS.escape(id)); if (el) io.observe(el); });
    }
    return () => off.abort();
};
