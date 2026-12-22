// Which scene of the app plays where. Each window only runs while you can see it.
"use strict";
(() => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // the finished deploy, for scenes that start from a quiet terminal
    const quiet = (a) => { a.setTab("deploy"); a.app.classList.remove("split"); a.set(a.L, [a.P1 + "git pull --ff-only", "Updating 9c41e2a..f07b3d1", " api/cart.ts | 18 ++++++++++++------", a.P1 + "./deploy.sh v1.8.3", ...a.steps.map((x) => x[1])], a.P1); };
    const closing = (k) => {
        const { ev, scene, press, setTab, set, L, $, span, esc, PB, P1, steps, reset, ic } = k, TOTAL = 1280, W = 34;
        const line = (n) => { const f = Math.round(W * n / TOTAL); return "    [" + "#".repeat(f) + ".".repeat(W - f) + "] " + String(Math.floor(n / TOTAL * 100)).padStart(3) + "%  " + n.toLocaleString("en-US") + " of 1,280 files"; };
        const top = [PB + esc("./backup.sh"), span("t-W", "==> ") + "Dumping shop to /srv/backups/shop.sql.gz", span("t-dg", "    2.1 GB in 48 s"), span("t-W", "==> ") + "Uploading to the backup server"];
        const ses = (sub, mark, on) => { const e = $('[data-ses="backup"]'); e.querySelector(".hb-tx span").textContent = sub; e.querySelector(".hb-os").innerHTML = mark; e.classList.toggle("lit", !!on); };
        const deployed = () => { setTab("deploy"); set(L, [P1 + "./deploy.sh v1.8.3", ...steps.map((x) => x[1])], P1); };
        scene(0); ev(0, () => {
            reset(); if (!$('[data-tab="backup"]')) {
                const t = $('[data-tab="deploy"]').cloneNode(true), r = $('[data-ses="deploy"]').cloneNode(true); t.dataset.tab = "backup"; t.querySelector("b").textContent = "backup"; r.dataset.ses = "backup"; r.querySelector(".hb-tx b").textContent = "backup"; $('[data-tab="deploy"]').after(t); $('[data-ses="deploy"]').after(r);
            }
            $('[data-tab="backup"]').style.display = ""; ses("shell · ./backup.sh", ic.lines); setTab("backup"); set(L, [...top, line(310)]);
        });
        for (let i = 1; i <= 15; i++) { scene(200 * i); ev(0, () => { if ($('[data-tab="backup"]').style.display !== "none") set(L, [...top, line(310 + i * 27)]); }); }
        scene(3200); ev(0, () => press($('[data-tab="backup"] .hb-x')));
        scene(3500); ev(0, () => { $('[data-tab="backup"]').style.display = "none"; deployed(); ses("shell · ./backup.sh · 3 min", ic.lines, true); });
        scene(6200); ev(0, () => ses("shell · exit 0 · 4 min 12 s", ic.done, true));
        scene(7800); ev(0, () => press($('[data-ses="backup"]')));
        scene(8100); ev(0, () => { $('[data-tab="backup"]').style.display = ""; setTab("backup"); set(L, [...top, line(TOTAL), span("t-W", "==> ") + span("t-G", "Done") + " in 4 min 12 s"], PB); });
        scene(10600); ev(0, () => {});
    };
    const SCENES = {
        // ⌘K, a pasted command, the fingerprint, the shell
        paste: { size: [980, 700], from: 9600, to: 14900, rest: 2200, lead: 500, holds: [[10100, 900], [11500, 2000]], small: { size: [640, 690], full: true, from: 11060, holds: [[11500, 2400]] } },
        // a press on the error, the answer beside it, the command at the prompt
        ask: { size: [1240, 700], from: 5650, to: 9560, rest: 2600, lead: 500, holds: [[6500, 3600]], small: { size: [640, 560], full: true } },
        // the tab is closed, the job stays in the list, one tap brings it back
        close: { size: [980, 640], from: 1, to: 10600, rest: 2200, script: closing, small: { size: [640, 560] } },
        // the line drops, the last screen stays, the tests go on
        drop: { size: [980, 610], scroll: 372, from: 37300, to: 41500, rest: 2000, small: { size: [600, 470], full: true, scroll: 0, short: true } },
        // amber, red, and the numbers behind it
        health: { size: [1240, 720], from: 19750, to: 23650, rest: 2600, lead: 700, pre: quiet, small: { size: [640, 520], full: true } },
        // one command on a group, exit codes as they come in
        run: { size: [980, 640], from: 25180, to: 28640, rest: 3200, lead: 300, pre: quiet, small: { size: [690, 590], full: true } },
        // a pod crashes and goes to the top
        k8s: { size: [1376, 800], from: 29230, to: 33750, rest: 2200, lead: 900, holds: [[30500, 900]], small: { size: [700, 620], full: true } },
        // Claude asks, you say yes, it goes on
        agent: { size: [980, 640], scroll: 352, from: 35030, to: 37950, rest: 2000, holds: [[35060, 2600]], small: { size: [640, 520], full: true, scroll: 0 } }
    };
    // built again when the page changes between phone and desktop size: some apps open a page small and then grow it
    const mq = window.matchMedia("(max-width: 759px)"), dev = document.querySelector(".hero .device"), pic = dev && dev.querySelector(".device-img");
    const mount = () => {
        for (const f of document.querySelectorAll("[data-live]")) {
            const img = f.querySelector("img"), o = SCENES[f.dataset.live]; if (!o || !window.AstroLive) continue;
            if (img) { f.setAttribute("role", "img"); f.setAttribute("aria-label", img.alt); } f.classList.add("on"); f.replaceChildren(); f.lv = window.AstroLive(f, o);
        }
        if (!pic || !window.AstroLive) return;
        dev.replaceChildren(); dev.classList.toggle("lv", mq.matches); dev.setAttribute("role", "img"); dev.setAttribute("aria-label", pic.alt);
        if (mq.matches) dev.lv = window.AstroLive(dev, { size: [640, 520], full: true, from: 1, to: 3300, rest: 3000 });
        else { const box = document.createElement("div"); box.className = "ipad"; box.append(pic); dev.append(box); dev.lv = window.AstroLive(box); }
    };
    mount(); mq.addEventListener("change", mount);

    // Six consoles: the list, as it stands in the app
    const list = document.querySelector("#servers .list");
    if (list) {
        const M = { ...(window.OSMARKS || {}), arch: "M12 1.2 2 22.6c2.4-1.6 4.7-2.6 7-3-.2-.6-.2-1.2-.2-1.9 0-2.4 1.4-4.3 3.2-4.3s3.2 1.9 3.2 4.3c0 .7-.1 1.3-.2 1.9 2.2.4 4.5 1.4 7 3z" }, chev = '<svg viewBox="0 0 20 20"><path d="m6 8 4 4 4-4"/></svg>', more = '<svg viewBox="0 0 20 20"><path d="m8 6 4 4-4 4"/></svg>', rack = '<svg viewBox="0 0 20 20"><rect x="3" y="3.5" width="14" height="5.5" rx="1.6"/><rect x="3" y="11" width="14" height="5.5" rx="1.6"/></svg>', power = '<svg viewBox="0 0 20 20"><path d="M10 3.2v6.6"/><path d="M6.1 5.6a6.2 6.2 0 1 0 7.8 0"/></svg>';
        const G = [["AWS", "shop-prod", [["api-1", "ubuntu", "healthy", "g"], ["api-2", "ubuntu", "Stopped", "off"], ["pg-primary", "redhat", "disk 93%", "r"]]], ["Azure", "shop-staging", [["staging", "ubuntu", "healthy", "g"]]], ["Google Cloud", "analytics", [["airflow", "debian", "healthy", "g"]]], ["Hetzner", "tools", [["ci-runner", "alpinelinux", "load 5.2", "a"], ["grafana", "debian", "healthy", "g"]]], ["DigitalOcean", "edge", [["edge-nyc", "ubuntu", "healthy", "g"]]], ["Proxmox", "office", [["gitlab", "debian", "healthy", "g"]]], ["", "Server room", [["backup-01", "debian", "healthy", "g"], ["core-switch", "", "", ""]]]];
        list.innerHTML = G.map(([t, n, R]) => `<div class="hb-grp"><span class="hb-ic hb-chev">${chev}</span>${t ? `<i>${t}</i>` : ""}${n}</div>` + R.map(([s, o, h, c]) => `<div class="hb-srv in${c === "off" ? " off" : ""}">${c === "off" ? `<span class="hb-st">${power}</span>` : M[o] ? `<span class="hb-os"><svg viewBox="0 0 24 24"><path d="${M[o]}"/></svg></span>` : `<span class="hb-tile">${rack}</span>`}<b>${s}</b>${h ? `<span class="hb-state ${c === "off" ? "chip done" : c}">${h}</span>` : ""}<span class="hb-ic hb-more">${more}</span></div>`).join("")).join("");
    }

    // the shell on the device types its commands
    const pre = document.querySelector(".tshell pre");
    if (!pre || calm || !("IntersectionObserver" in window)) return;
    const END = "❯</span> ", rows = pre.innerHTML.split("\n").map((h) => { const i = h.indexOf(END); return i < 0 ? { h } : { p: h.slice(0, i + END.length), c: h.slice(i + END.length) }; }), cur = '<span class="tc"></span>';
    const last = rows[rows.length - 1]; last.c = last.c.replace(cur, "");
    let run = 0, seen = false, first = true; const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    const play = async () => {
        const me = ++run; pre.style.height = pre.offsetHeight + "px"; if (first) { first = false; await wait(4200); }
        while (me === run) {
            const out = []; const show = (x) => { pre.innerHTML = out.concat(x == null ? [] : x).join("\n"); };
            for (const [n, r] of rows.entries()) {
                if (me !== run) return;
                if (r.p == null) { out.push(r.h); show(); await wait(70); continue; }
                show(r.p + cur); await wait(n ? 620 : 300);
                for (let i = 1; i <= r.c.length; i++) { if (me !== run) return; if (r.c[i - 1] === "&") i = r.c.indexOf(";", i) + 1; show(r.p + r.c.slice(0, i) + cur); await wait(34 + Math.random() * 40); }
                await wait(280); if (r !== last) out.push(r.p + r.c);
            }
            await wait(4200);
        }
    };
    new IntersectionObserver((es) => { const on = es[0].isIntersecting; if (on === seen) return; seen = on; if (on) play(); else run++; }, { threshold: 0.35 }).observe(pre);
})();
