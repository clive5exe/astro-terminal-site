// phone-live.js: the iPhone in the iPad and iPhone section (#iphone), live: a 30-second loop drawn from the approved phone
// boards (docs/design/screens/iphone: home, term, swipe, agent, states), 402 x 874 pt, scaled into the screen
// opening of Apple's iPhone 18 Pro bezel. Without JavaScript the bezel shows an empty black screen.
//  0.0  the server list; a tap on deploy (api-1)
//  1.8  deploy: Claude Code runs a dry run of the playbook, the output streams
//  7.6  a swipe to the next session, backup on api-2, which finishes; a swipe back
// 11.6  Claude asks before rm -rf build
// 15.6  the phone locks; the Live Activity on the Lock Screen: Deny, Approve
// 18.6  Approve, Face ID in the island; unlock, back in deploy: Removed build/
// 23.6  Wi-Fi drops: the frame freezes, the small bar says Reconnecting, and it comes back
// 27.4  back to the list, where the loop starts again
// Everything is made up. Reduce Motion shows one still. The clock only runs while the phone is on screen.
(() => {
    const box = document.querySelector("#iphone .iph");
    if (!box) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // ---------- the live screen, under the bezel ----------
    const scr = document.createElement("div");
    scr.className = "iph-scr";
    scr.setAttribute("aria-hidden", "true");
    box.insertBefore(scr, box.firstChild);
    const isl = document.createElement("div");
    isl.className = "iph-isl";
    isl.setAttribute("aria-hidden", "true");
    box.appendChild(isl);

    const W = 402, H = 874;
    const S = (d) => `<svg viewBox="0 0 20 20">${d}</svg>`;
    const OS = {
        ubuntu: "M17.61.455a3.41 3.41 0 0 0-3.41 3.41 3.41 3.41 0 0 0 3.41 3.41 3.41 3.41 0 0 0 3.41-3.41 3.41 3.41 0 0 0-3.41-3.41zM12.92.8C8.923.777 5.137 2.941 3.148 6.451a4.5 4.5 0 0 1 .26-.007 4.92 4.92 0 0 1 2.585.737A8.316 8.316 0 0 1 12.688 3.6 4.944 4.944 0 0 1 13.723.834 11.008 11.008 0 0 0 12.92.8zm9.226 4.994a4.915 4.915 0 0 1-1.918 2.246 8.36 8.36 0 0 1-.273 8.303 4.89 4.89 0 0 1 1.632 2.54 11.156 11.156 0 0 0 .559-13.089zM3.41 7.932A3.41 3.41 0 0 0 0 11.342a3.41 3.41 0 0 0 3.41 3.409 3.41 3.41 0 0 0 3.41-3.41 3.41 3.41 0 0 0-3.41-3.41zm2.027 7.866a4.908 4.908 0 0 1-2.915.358 11.1 11.1 0 0 0 7.991 6.698 11.234 11.234 0 0 0 2.422.249 4.879 4.879 0 0 1-.999-2.85 8.484 8.484 0 0 1-.836-.136 8.304 8.304 0 0 1-5.663-4.32zm11.405.928a3.41 3.41 0 0 0-3.41 3.41 3.41 3.41 0 0 0 3.41 3.41 3.41 3.41 0 0 0 3.41-3.41 3.41 3.41 0 0 0-3.41-3.41z",
        redhat: "M16.009 13.386c1.577 0 3.86-.326 3.86-2.202a1.765 1.765 0 0 0-.04-.431l-.94-4.08c-.216-.898-.406-1.305-1.982-2.093-1.223-.625-3.888-1.658-4.676-1.658-.733 0-.947.946-1.822.946-.842 0-1.467-.706-2.255-.706-.757 0-1.25.515-1.63 1.576 0 0-1.06 2.99-1.197 3.424a.81.81 0 0 0-.028.245c0 1.162 4.577 4.974 10.71 4.974m4.101-1.435c.218 1.032.218 1.14.218 1.277 0 1.765-1.984 2.745-4.593 2.745-5.895.004-11.06-3.451-11.06-5.734a2.326 2.326 0 0 1 .19-.925C2.746 9.415 0 9.794 0 12.217c0 3.969 9.405 8.861 16.851 8.861 5.71 0 7.149-2.582 7.149-4.62 0-1.605-1.387-3.425-3.887-4.512",
        arch: "M11.39.605C10.376 3.092 9.764 4.72 8.635 7.132c.693.734 1.543 1.589 2.923 2.554-1.484-.61-2.496-1.224-3.252-1.86C6.86 10.842 4.596 15.138 0 23.395c3.612-2.085 6.412-3.37 9.021-3.862a6.61 6.61 0 01-.171-1.547l.003-.115c.058-2.315 1.261-4.095 2.687-3.973 1.426.12 2.534 2.096 2.478 4.409a6.52 6.52 0 01-.146 1.243c2.58.505 5.352 1.787 8.914 3.844-.702-1.293-1.33-2.459-1.929-3.57-.943-.73-1.926-1.682-3.933-2.713 1.38.359 2.367.772 3.137 1.234-6.09-11.334-6.582-12.84-8.67-17.74z",
        rocky: "M23.332 15.957c.433-1.239.668-2.57.668-3.957 0-6.627-5.373-12-12-12S0 5.373 0 12c0 3.28 1.315 6.251 3.447 8.417L15.62 8.245l3.005 3.005zm-2.192 3.819l-5.52-5.52L6.975 22.9c1.528.706 3.23 1.1 5.025 1.1 3.661 0 6.94-1.64 9.14-4.224z",
    };
    const os = (k) => `<svg class="os" viewBox="0 0 24 24"><path d="${OS[k]}"/></svg>`;
    const ic = {
        search: S('<circle cx="8.5" cy="8.5" r="5.5"/><path d="m12.6 12.6 4.4 4.4"/>'),
        plus: S('<path d="M10 4v12M4 10h12"/>'),
        chev: S('<path d="m6 8 4 4 4-4"/>'),
        chev2: S('<path d="m8 6 4 4-4 4"/>'),
        back: S('<path d="m12.2 4.6-5.4 5.4 5.4 5.4"/>'),
        compose: S('<path d="M9.2 3.6H5a2 2 0 0 0-2 2V15a2 2 0 0 0 2 2h9.4a2 2 0 0 0 2-2v-4.2"/><path d="m14.6 2.8 2.6 2.6-7 7-3.3.7.7-3.3z"/>'),
        bars: '<svg class="f" viewBox="0 0 20 20"><rect x="3" y="12" width="3" height="5" rx="1"/><rect x="8.5" y="8" width="3" height="9" rx="1"/><rect x="14" y="4" width="3" height="13" rx="1"/></svg>',
        power: S('<path d="M10 3.2v6.6"/><path d="M6.1 5.6a6.2 6.2 0 1 0 7.8 0"/>'),
        spin: window.AstroDots.svg, retry: window.AstroDots.retry, work: window.AstroDots.work,
        gear: '<svg viewBox="0 0 24 24"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>',
        hand: '<svg class="f" viewBox="0 0 20 20"><path d="M8.2 3.2a1.1 1.1 0 0 1 2.2 0v5.4h.5V4.1a1.1 1.1 0 0 1 2.2 0v4.6h.5V5.6a1.1 1.1 0 0 1 2.2 0v6.2c0 3.3-2.2 5.6-5.3 5.6-2 0-3.3-.9-4.4-2.6L3.6 11a1.2 1.2 0 0 1 1.9-1.4l1.3 1.6V5a1.1 1.1 0 0 1 2.2 0v3.6h.2z"/></svg>',
        lines: S('<path d="M4 6h12M4 10h12M4 14h8"/>'),
        check: S('<path d="m5 10.5 3.2 3.1L15 6.8"/>'),
        x: S('<path d="m6 6 8 8m0-8-8 8"/>'),
        lock: S('<rect x="4.5" y="8.8" width="11" height="8.4" rx="2"/><path d="M7 8.8V6.4a3 3 0 0 1 6 0v2.4"/>'),
        unlock: S('<rect x="4.5" y="8.8" width="11" height="8.4" rx="2"/><path d="M7 8.8V6.4a3 3 0 0 1 5.8-1"/>'),
        faceid: S('<path d="M3 7.2V5.4A2.4 2.4 0 0 1 5.4 3h1.8M12.8 3h1.8A2.4 2.4 0 0 1 17 5.4v1.8M17 12.8v1.8a2.4 2.4 0 0 1-2.4 2.4h-1.8M7.2 17H5.4A2.4 2.4 0 0 1 3 14.6v-1.8M7.3 7.6v1.2M12.7 7.6v1.2M10 7.6v3.6h-.9M7.7 13.1c1.4 1.1 3.2 1.1 4.6 0"/>'),
        ret: S('<path d="M15.5 4.5v5a2 2 0 0 1-2 2H5M8.2 8.3 5 11.5l3.2 3.2"/>'),
        kbShow: S('<rect x="2" y="6" width="16" height="10.4" rx="2"/><path d="M5 9.4h.01M8 9.4h.01M11 9.4h.01M14 9.4h.01M5 12.6h.01M14 12.6h.01M7.6 13h4.8M8 3.8l2-1.6 2 1.6"/>'),
        flash: S('<path d="M7 2.8h6l-.8 4.4H7.8z"/><path d="M7.8 7.2v8.4a1 1 0 0 0 1 1h2.4a1 1 0 0 0 1-1V7.2"/>'),
        camera: S('<path d="M3 7.2a1.6 1.6 0 0 1 1.6-1.6h2l1.4-1.8h4l1.4 1.8h2a1.6 1.6 0 0 1 1.6 1.6v7.4a1.6 1.6 0 0 1-1.6 1.6H4.6A1.6 1.6 0 0 1 3 14.6z"/><circle cx="10" cy="10.6" r="3"/>'),
    };
    const SIG = '<svg viewBox="0 0 18 12" width="18" height="12"><rect x="0" y="8" width="3.2" height="4" rx=".8"/><rect x="4.9" y="5.5" width="3.2" height="6.5" rx=".8"/><rect x="9.8" y="3" width="3.2" height="9" rx=".8"/><rect x="14.7" y="0" width="3.2" height="12" rx=".8"/></svg>';
    const WIFI = '<svg viewBox="0 0 16 12" width="16" height="12"><path d="M8 2.2c2.4 0 4.6.9 6.3 2.5l1.1-1.2A10.6 10.6 0 0 0 8 .6 10.6 10.6 0 0 0 .6 3.5l1.1 1.2A9 9 0 0 1 8 2.2zm0 3.4c1.5 0 2.9.6 3.9 1.5l1.1-1.2A7.3 7.3 0 0 0 8 4a7.3 7.3 0 0 0-5 1.9l1.1 1.2c1-.9 2.4-1.5 3.9-1.5zm0 3.3c.6 0 1.2.2 1.6.6L8 11.4 6.4 9.5c.4-.4 1-.6 1.6-.6z"/></svg>';
    const BAT = '<svg viewBox="0 0 28 13" width="28" height="13"><rect x=".5" y=".5" width="24" height="12" rx="3.8" fill="none" stroke="#fff" stroke-opacity=".4"/><rect x="2.2" y="2.2" width="17" height="8.6" rx="2.3"/><path d="M26 4.4v4.2a2.2 2.2 0 0 0 0-4.2z" fill-opacity=".45"/></svg>';

    // ---------- the server list (board 1, d-ph-home) ----------
    const ag = (k) => k === "hand" ? `<span class="ag hand">${ic.hand}</span>` : k === "fail" ? `<span class="ag fail">${ic.x}</span>`
        : k === "done" ? `<span class="ag done">${ic.check}</span>` : `<span class="ag atwork">${ic.work}</span>`;
    const ses = (srvOs, x) => `<div class="ph-ses${x.lit ? " lit" : ""}${x.st === "fail" ? " fail" : ""}" data-ses="${x.id}"><span class="g">${x.st ? ag(x.st) : `<span class="o">${os(srvOs)}</span>`}</span><span class="tx"><b>${x.id}</b><span>${x.sub}</span></span></div>`;
    const srv = (s) => {
        const has = !!(s.sessions && s.sessions.length);
        const mk = s.off ? `<span class="mk pw">${ic.power}</span>` : `<span class="mk">${os(s.os)}</span>`;
        const st = s.crit ? `<span class="st crit">${s.crit}</span>` : s.state ? `<span class="st">${s.state}</span>` : "";
        return `<div class="ph-srv${s.off ? " off" : ""}" data-srv="${s.id}">${mk}<b>${s.id}</b>${st}<span class="cv${has ? " open" : ""}">${ic.chev2}</span></div>`
            + (has ? `<div class="ph-tree">${s.sessions.map((x) => ses(s.os, x)).join("")}</div>` : "");
    };
    const groups = [
        { tag: "AWS", name: "shop-prod", servers: [
            { id: "api-1", os: "ubuntu", sessions: [{ id: "deploy", sub: "Claude · working · 2 min", st: "work" }] },
            { id: "api-2", os: "ubuntu", sessions: [{ id: "backup", sub: "nightly · new output", lit: true }] },
            { id: "worker-1", os: "arch", sessions: [{ id: "migrate", sub: "failed · exit 1", st: "fail" }] },
            { id: "pg-primary", os: "redhat", crit: "disk 93%", sessions: [{ id: "htop", sub: "db" }] },
            { id: "staging", os: "ubuntu", sessions: [{ id: "review", sub: "Codex · working · 6 min", st: "work" }] },
            { id: "staging-db", os: "rocky", state: "Stopped", off: true },
        ] },
        { tag: "Hetzner", name: "tools", n: 2, closed: true },
    ];
    const grp = (g, i) => `<div class="ph-grp${i === 0 ? " first" : ""}${g.closed ? " closed" : ""}"><span class="cv">${ic.chev}</span><i>${g.tag}</i>${g.name}<span class="n">${g.n || ""}</span></div>`;
    const home = `<div class="hp-home">
        <div class="ph-top"><div class="ph-search">${ic.search}Search</div></div>
        <div class="ph-list"><div class="ph-h">Servers<span class="cv">${ic.chev}</span><span class="ic">${ic.plus}</span></div>
            ${groups.map((g, i) => grp(g, i) + (g.closed ? "" : g.servers.map(srv).join(""))).join("")}</div>
        <div class="ph-foot"><span class="gear">${ic.gear}</span>Settings</div>
    </div>`;

    // ---------- a terminal page (board 2, d-ph-term): the bar, the terminal, its state line ----------
    const page = (id, host, ms) => `<div class="hp-page" data-page="${id}">
        <div class="ph-bar"><span class="bk">${ic.back}</span><div class="tt"><span class="og">${os("ubuntu")}</span><span class="og sp">${ic.spin}</span><b>${id}</b><span>${host}</span></div>
            <span class="cmp">${ic.compose}</span><div class="ph-pill"><span class="pi">${ic.bars}</span><b>${ms} ms</b></div></div>
        <div class="ph-tw"><div class="ph-term"></div>
            <div class="ph-line"><span class="g">${ic.spin}</span><b>Reconnecting</b><span class="r">${ic.retry}</span></div></div>
    </div>`;
    // The key bar, docked (keyboard hidden): return takes the place of "-" (KeyBarView, phone size).
    const KEYS = [["esc", 40], ["ctrl", 42], ["⌥", 32], ["tab", 40], ["pad", 50], ["~", 29, "mono"], ["/", 29, "mono"], ["|", 29, "mono"], ["ret", 29], ["kb", 38]];
    const pad = '<svg viewBox="0 0 11 11" style="left:20.5px;top:3px"><path d="m2 7 3.5-3.5L9 7"/></svg><svg viewBox="0 0 11 11" style="left:20.5px;bottom:3px"><path d="m2 4 3.5 3.5L9 4"/></svg><svg viewBox="0 0 11 11" style="left:5px;top:14.5px"><path d="M7 2 3.5 5.5 7 9"/></svg><svg viewBox="0 0 11 11" style="right:5px;top:14.5px"><path d="m4 2 3.5 3.5L4 9"/></svg>';
    let kx = Math.round((W - KEYS.reduce((a, k) => a + k[1], 0) - 4 * (KEYS.length - 1)) / 2);
    const keybar = `<div class="ph-kb">${KEYS.map(([k, w, cls]) => { const el = `<div class="k${k === "pad" ? " pad" : ""}${cls ? " " + cls : ""}" style="left:${kx}px;width:${w}px">${k === "pad" ? pad : k === "ret" ? ic.ret : k === "kb" ? ic.kbShow : k}</div>`; kx += w + 4; return el; }).join("")}</div>`;

    // ---------- the Lock Screen with the Live Activity (board 8, d-ph-agent) ----------
    const lock = `<div class="hp-lock">
        <span class="lki">${ic.lock}${ic.unlock}</span><div class="date">Wednesday 16 December</div><div class="time">9:41</div>
        <div class="ph-la"><div class="h"><span class="ag hand">${ic.hand}</span><span class="t">Claude asks · deploy on api-1</span><span class="w">now</span></div>
            <div class="one"><code>rm -rf build</code><span class="btn deny">Deny</span><span class="btn pri ok">Approve</span><span class="done">${ic.check}Approved</span></div></div>
        <span class="qb" style="left:46px">${ic.flash}</span><span class="qb" style="right:46px">${ic.camera}</span>
    </div>`;

    scr.innerHTML = `<div class="hp">
        ${home}
        <div class="hp-app"><div class="hp-strip">${page("deploy", "api-1", 4)}${page("backup", "api-2", 5)}</div>${keybar}</div>
        ${lock}
        <div class="hp-sb"><span>9:41</span><span class="r">${SIG}${WIFI}${BAT}</span></div>
        <span class="hp-hi"></span><span class="hp-touch"></span><div class="hp-off"></div>
    </div>`;
    isl.innerHTML = `<span class="fi">${ic.faceid}</span><span class="fc">${ic.check}</span>`;
    const hp = scr.querySelector(".hp");
    const $ = (s) => hp.querySelector(s);
    const K = () => scr.clientWidth / W;
    const fit = () => { hp.style.transform = `scale(${K()})`; };
    fit();
    if ("ResizeObserver" in window) new ResizeObserver(fit).observe(scr); else window.addEventListener("resize", fit);
    const PLAIN = ["#000000", "#ff5f56", "#28fe14", "#cdcd00", "#3b78ff", "#cd00cd", "#00cdcd", "#bfbfbf", "#767676", "#ff6e67", "#5ffa68", "#fffc67", "#6871ff", "#ff77ff", "#60fdff", "#ffffff"];
    hp.style.setProperty("--tf", "#e5e5e5");
    hp.style.setProperty("--tc", "#e5e5e5");
    PLAIN.forEach((c, i) => hp.style.setProperty(`--t${i}`, c));

    // ---------- terminal text: 52 columns, 12 pt Plex Mono on 16 pt rows ----------
    const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    const sp = (cls, s) => `<span class="${cls}">${esc(s)}</span>`;
    const prompt = (h, d) => sp("t-dg", `deploy@${h}`) + sp("t-w", ` ${d}`) + sp("t-y", " ❯ ");
    const P1 = prompt("api-1", "~/infra"), P2 = prompt("api-2", "~");
    const stars = (head) => sp("t-W", head + " " + "*".repeat(Math.max(3, 51 - head.length)));
    const dot = sp("t-W", "●") + " ";
    const sub = sp("t-dg", "  ⎿  ");
    const ROWS = 42;
    const pane = (id) => ({ el: hp.querySelector(`[data-page="${id}"] .ph-term`), lines: [], cur: null, dirty: true });
    const D = pane("deploy"), B = pane("backup");
    const push = (p, h) => { p.lines.push(h); p.dirty = true; };
    const draw = (p) => {
        if (!p.dirty) return;
        p.dirty = false;
        const l = p.lines.slice(-ROWS + (p.cur !== null ? 1 : 0));
        p.el.innerHTML = l.join("\n") + (p.cur !== null ? (l.length ? "\n" : "") + p.cur + '<span class="t-cur blink"> </span>' : "");
    };
    const render = () => { draw(D); draw(B); };

    const HIST = [
        stars("TASK [api : Deploy app config]"),
        sp("t-y", "changed: [api-1]"), sp("t-y", "changed: [api-2]"), "",
        stars("RUNNING HANDLER [api : reload nginx]"),
        sp("t-y", "changed: [api-1]"), sp("t-y", "changed: [api-2]"), "",
        stars("PLAY RECAP"),
        sp("t-y", "api-1") + "      : " + sp("t-g", "ok=5") + "  " + sp("t-y", "changed=3") + "  unreachable=0", "             failed=0",
        sp("t-y", "api-2") + "      : " + sp("t-g", "ok=5") + "  " + sp("t-y", "changed=3") + "  unreachable=0", "             failed=0", "",
        P1 + "git pull", "Updating 3f2c1a9..8be04d2", " roles/api/templates/nginx.conf.j2 | 6 " + sp("t-g", "++++") + sp("t-r", "--"),
        " 1 file changed, 4 insertions(+), 2 deletions(-)",
        P1 + "claude", "",
        sp("t-dg", "> ") + "Ship the nginx change to api-1 and api-2", "",
        dot + "I'll check it with a dry run of the playbook.", "",
        dot + "Read(inventory.ini)", sub + sp("t-dg", "Read 14 lines"), "",
    ];
    const DRY = [
        dot + sp("t-b", "Bash") + "(ansible-playbook site.yml --check)",
        sub + "PLAY [API servers]",
        "     TASK [Gathering Facts]",
        "     " + sp("t-g", "ok: [api-1]"), "     " + sp("t-g", "ok: [api-2]"),
        "     TASK [api : Deploy app config]",
        "     " + sp("t-y", "changed: [api-1]"), "     " + sp("t-y", "changed: [api-2]"),
        "     PLAY RECAP",
        "     api-1 : " + sp("t-g", "ok=5") + " " + sp("t-y", "changed=3") + " failed=0",
        "     api-2 : " + sp("t-g", "ok=5") + " " + sp("t-y", "changed=3") + " failed=0",
        "",
        dot + "The dry run looks right. First I'll clear the",
        "  old build so the template step starts clean.", "",
    ];
    const ASK = [
        dot + sp("t-b", "Bash") + "(rm -rf build)", "",
        sp("t-dg", " ────────────────────────────────────────────────"),
        sp("t-b", " Bash command"), "",
        "   rm -rf build",
        sp("t-dg", "   Remove the old build output"), "",
        " Do you want to proceed?",
        sp("t-W", " ❯ 1. Yes"),
        "   2. Yes, and don't ask again for rm commands",
        "   3. No, and tell Claude what to do " + sp("t-dg", "(esc)"),
    ];
    const WORK = sp("t-dg", "✻ Working… (esc to interrupt)");
    const BHIST = [
        P2 + "uptime", " 09:38:52 up 12 days,  3:14,  1 user,  load: 0.31",
        P2 + "df -h /", "Filesystem      Size  Used Avail Use% Mounted on", "/dev/nvme0n1p1   97G   58G   39G  60% /",
        P2 + "ls backups/", "shop-2026-12-01.sql.zst  shop-2026-12-09.sql.zst", "shop-2026-12-02.sql.zst  shop-2026-12-15.sql.zst",
        P2 + "sudo ./bin/backup-nightly",
        sp("t-W", "==> Dumping the shop database"),
        'pg_dump: dumping contents of table "orders"', 'pg_dump: dumping contents of table "line_items"',
        'pg_dump: dumping contents of table "customers"', 'pg_dump: dumping contents of table "stock"',
        sp("t-W", "==> Compressing"), "shop-2026-12-16.sql.zst  412 MB",
        sp("t-W", "==> Uploading"), "to s3://backups.example.net/shop/", "upload: 412 MB in 38 s",
    ];
    const BEND = [sp("t-W", "==> Pruning backups older than 14 days"), "removed shop-2026-12-01.sql.zst", "removed shop-2026-12-02.sql.zst", sp("t-G", "==> Done in 2m 41s")];

    // ---------- helpers ----------
    const touch = $(".hp-touch");
    const at = (el) => { const a = hp.getBoundingClientRect(), r = el.getBoundingClientRect(), k = K(); return { x: (r.left - a.left) / k, y: (r.top - a.top) / k, w: r.width / k, h: r.height / k }; };
    const tap = (el, dx) => {
        const r = at(el);
        touch.style.transition = "none";
        touch.style.left = `${r.x + (dx ?? r.w / 2)}px`;
        touch.style.top = `${r.y + r.h / 2}px`;
        touch.className = "hp-touch"; void touch.offsetWidth; touch.className = "hp-touch tap";
        el.classList.add("press");
        setTimeout(() => el.classList.remove("press"), 320);
    };
    // A finger dragging across the terminal: down at x0, along to x1.
    const drag = (x0, x1, y) => {
        touch.style.transition = "none";
        touch.style.left = `${x0}px`; touch.style.top = `${y}px`;
        touch.className = "hp-touch down"; void touch.offsetWidth;
        touch.style.transition = "left 0.42s cubic-bezier(0.3, 0.6, 0.3, 1), opacity 0.25s";
        touch.style.left = `${x1}px`;
        setTimeout(() => { touch.className = "hp-touch"; }, 470);
    };
    const pageEl = (id) => hp.querySelector(`[data-page="${id}"]`);
    const reconnect = (on) => {
        const p = pageEl("deploy");
        p.classList.toggle("re", on); if (!on) p.classList.remove("open", "full");
        p.querySelector(".ph-pill").classList.toggle("busy", on);
        p.querySelector(".ph-pill").innerHTML = on ? "reconnecting" : `<span class="pi">${ic.bars}</span><b>6 ms</b>`;
    };
    const reset = () => {
        hp.className = hp.classList.contains("snap") ? "hp snap" : "hp";
        isl.className = "iph-isl";
        D.lines = [...HIST]; D.cur = null; D.dirty = true;
        B.lines = [...BHIST]; B.cur = null; B.dirty = true;
        reconnect(false);
        pageEl("deploy").querySelector(".ph-pill").innerHTML = `<span class="pi">${ic.bars}</span><b>4 ms</b>`;
        $('[data-ses="deploy"] .tx span').textContent = "Claude · working · 2 min";
    };

    // ---------- the script ----------
    const events = [];
    let t0 = 0;
    const scene = (t) => { t0 = t; };
    const ev = (dt, fn) => { t0 += dt; events.push({ t: t0, fn }); };
    const stream = (p, lines, gap) => lines.forEach((l, i) => ev(i ? gap : 0, () => push(p, l)));

    // 1 (0–1.8 s): the list; a tap on deploy.
    scene(0);
    ev(0, reset);
    ev(1300, () => tap($('[data-ses="deploy"]')));
    ev(300, () => hp.classList.add("in"));
    // 2 (1.8–7.6 s): Claude Code runs the dry run.
    scene(2300);
    ev(0, () => push(D, WORK));
    ev(700, () => { D.lines.pop(); push(D, DRY[0]); });
    stream(D, DRY.slice(1, 11), 260);
    ev(300, () => push(D, ""));
    ev(500, () => { push(D, DRY[12]); push(D, DRY[13]); push(D, ""); push(D, WORK); });
    // 3 (7.6–11.6 s): a swipe to backup on api-2, which finishes; a swipe back.
    scene(7600);
    ev(0, () => drag(330, 70, 520));
    ev(60, () => hp.classList.add("next"));
    ev(600, () => push(B, BEND[0]));
    stream(B, BEND.slice(1), 320);
    ev(200, () => { B.cur = P2; B.dirty = true; });
    scene(10900);
    ev(0, () => drag(70, 330, 520));
    ev(60, () => hp.classList.remove("next"));
    // 4 (11.6–15.6 s): Claude asks before rm -rf build.
    scene(11800);
    ev(0, () => { D.lines.pop(); D.lines.pop(); });
    stream(D, ASK, 110);
    // 5 (15.6–18.6 s): the phone locks; the Live Activity wakes the Lock Screen.
    scene(15400);
    ev(0, () => hp.classList.add("off"));
    ev(900, () => { hp.classList.add("locked"); hp.classList.remove("off"); });
    ev(500, () => hp.classList.add("la"));
    // 6 (18.6–23.6 s): Approve; Face ID in the island; unlocked, back in deploy.
    scene(18600);
    ev(0, () => tap($(".ph-la .ok")));
    ev(250, () => isl.classList.add("on"));
    ev(800, () => isl.classList.add("ok"));
    ev(500, () => { isl.classList.remove("on"); hp.classList.add("approved"); });
    ev(200, () => { isl.className = "iph-isl"; });
    ev(700, () => {
        D.lines = D.lines.slice(0, -(ASK.length - 1));
        push(D, sub + sp("t-G", "✔") + " Removed build/"); push(D, "");
        hp.classList.add("unlock");
    });
    ev(900, () => { hp.classList.remove("locked", "la", "approved", "unlock"); });
    ev(500, () => { push(D, dot + sp("t-b", "Bash") + "(ansible-playbook site.yml)"); push(D, sub + sp("t-dg", "Running…")); });
    // 7 (23.6–27.4 s): Wi-Fi drops: the frame freezes, one line; it comes back.
    scene(23600);
    ev(0, () => reconnect(true));
    ev(260, () => pageEl("deploy").classList.add("open"));
    ev(1700, () => pageEl("deploy").classList.add("full"));
    ev(400, () => {
        reconnect(false);
        D.lines.pop();
        push(D, sub + "PLAY RECAP  api-1 " + sp("t-g", "ok=5") + " " + sp("t-y", "changed=3") + " failed=0");
        push(D, "                api-2 " + sp("t-g", "ok=5") + " " + sp("t-y", "changed=3") + " failed=0");
        push(D, ""); push(D, WORK);
    });
    // 8 (27.4–30 s): back to the list, where the next pass starts.
    scene(27400);
    ev(0, () => tap($('[data-page="deploy"] .bk')));
    ev(250, () => hp.classList.remove("in"));
    scene(30000);
    ev(0, () => {});
    const LOOP = 30000;
    events.sort((a, b) => a.t - b.t);

    let clock = 0, next = 0, last = 0, onScreen = false, raf = 0, still = false;
    const restart = () => { clock = 0; next = 0; last = 0; events[0].fn(); next = 1; render(); };
    if (calm) {
        // One still: deploy, with Claude asking.
        hp.classList.add("snap");
        reset(); hp.classList.add("in");
        D.lines.push(...DRY, ...ASK); D.dirty = true; render();
        still = true;
    } else {
        restart();
        // For checking frames: ?phone-t=<ms> jumps the script to that moment and holds it.
        const q = /[?&]phone-t=(\d+)/.exec(location.search);
        if (q) { hp.classList.add("snap"); const T = +q[1]; while (next < events.length && events[next].t <= T) { events[next++].fn(); render(); } window.AstroDots.run(hp.querySelectorAll(".re .dm"), 350); still = true; }
    }
    const tick = (now) => {
        raf = 0;
        if (!onScreen || document.hidden || still) return;
        clock += Math.min(100, now - (last || now));
        last = now;
        while (next < events.length && events[next].t <= clock) events[next++].fn();
        if (clock >= LOOP) { clock = 0; next = 0; }
        render(); window.AstroDots.run(hp.querySelectorAll(".re .dm"), now);
        raf = requestAnimationFrame(tick);
    };
    const go = () => { if (!raf && onScreen && !document.hidden && !still) { last = 0; raf = requestAnimationFrame(tick); } };
    if ("IntersectionObserver" in window) new IntersectionObserver((es) => { onScreen = es[0].isIntersecting; go(); }, { threshold: 0.2 }).observe(scr);
    else { onScreen = true; go(); }
    document.addEventListener("visibilitychange", go);
})();
