// Ask AI, live: one terminal card plays the three Ask steps while the captions beside it follow along.
// A tar backup on gitlab fails; the error line is selected and Ask opens under it; Explain answers and
// Insert at prompt types df -h /mnt/backups without running it; then du's output is asked about, and the
// suggested rm -rf comes back in red with a warning. Everything on it is made up. It copies the app's real
// Ask popover (App/Design/AskPopover.swift): Dark app colours, the Plain theme and IBM Plex Mono.
// Without JavaScript the still image shows. With Reduce Motion on, nothing moves: each step shows its key
// frame and the captions switch frames. The clock only runs while the card is on screen.
// Debug: ?t=12.5 shows the frame at 12.5 s, paused.
(() => {
    const root = document.querySelector(".ask-live");
    const fig = root && root.querySelector(".shot");
    if (!fig) return;
    const steps = Array.from(root.querySelectorAll(".ask-step"));
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const q = new URLSearchParams(location.search).get("t");
    const debugT = q !== null && q !== "" && !isNaN(+q) ? +q : null;

    // ---------- the card, drawn at a fixed size and scaled to the figure ----------
    const W = 760, H = 664, TOP = 60, LEFT = 15, ROW = 18, CW = 8.4, COLS = 86;
    const rowTop = (r) => TOP + r * ROW;
    const rowMid = (r) => rowTop(r) + ROW / 2;
    const colX = (c) => LEFT + c * CW;

    const OS = {"debian":"M13.88 12.685c-.4 0 .08.2.601.28.14-.1.27-.22.39-.33a3.001 3.001 0 01-.99.05m2.14-.53c.23-.33.4-.69.47-1.06-.06.27-.2.5-.33.73-.75.47-.07-.27 0-.56-.8 1.01-.11.6-.14.89m.781-2.05c.05-.721-.14-.501-.2-.221.07.04.13.5.2.22M12.38.31c.2.04.45.07.42.12.23-.05.28-.1-.43-.12m.43.12l-.15.03.14-.01V.43m6.633 9.944c.02.64-.2.95-.38 1.5l-.35.181c-.28.54.03.35-.17.78-.44.39-1.34 1.22-1.62 1.301-.201 0 .14-.25.19-.34-.591.4-.481.6-1.371.85l-.03-.06c-2.221 1.04-5.303-1.02-5.253-3.842-.03.17-.07.13-.12.2a3.551 3.552 0 012.001-3.501 3.361 3.362 0 013.732.48 3.341 3.342 0 00-2.721-1.3c-1.18.01-2.281.76-2.651 1.57-.6.38-.67 1.47-.93 1.661-.361 2.601.66 3.722 2.38 5.042.27.19.08.21.12.35a4.702 4.702 0 01-1.53-1.16c.23.33.47.66.8.91-.55-.18-1.27-1.3-1.48-1.35.93 1.66 3.78 2.921 5.261 2.3a6.203 6.203 0 01-2.33-.28c-.33-.16-.77-.51-.7-.57a5.802 5.803 0 005.902-.84c.44-.35.93-.94 1.07-.95-.2.32.04.16-.12.44.44-.72-.2-.3.46-1.24l.24.33c-.09-.6.74-1.321.66-2.262.19-.3.2.3 0 .97.29-.74.08-.85.15-1.46.08.2.18.42.23.63-.18-.7.2-1.2.28-1.6-.09-.05-.28.3-.32-.53 0-.37.1-.2.14-.28-.08-.05-.26-.32-.38-.861.08-.13.22.33.34.34-.08-.42-.2-.75-.2-1.08-.34-.68-.12.1-.4-.3-.34-1.091.3-.25.34-.74.54.77.84 1.96.981 2.46-.1-.6-.28-1.2-.49-1.76.16.07-.26-1.241.21-.37A7.823 7.824 0 0017.702 1.6c.18.17.42.39.33.42-.75-.45-.62-.48-.73-.67-.61-.25-.65.02-1.06 0C15.082.73 14.862.8 13.8.4l.05.23c-.77-.25-.9.1-1.73 0-.05-.04.27-.14.53-.18-.741.1-.701-.14-1.431.03.17-.13.36-.21.55-.32-.6.04-1.44.35-1.18.07C9.6.68 7.847 1.3 6.867 2.22L6.838 2c-.45.54-1.96 1.611-2.08 2.311l-.131.03c-.23.4-.38.85-.57 1.261-.3.52-.45.2-.4.28-.6 1.22-.9 2.251-1.16 3.102.18.27 0 1.65.07 2.76-.3 5.463 3.84 10.776 8.363 12.006.67.23 1.65.23 2.49.25-.99-.28-1.12-.15-2.08-.49-.7-.32-.85-.7-1.34-1.13l.2.35c-.971-.34-.57-.42-1.361-.67l.21-.27c-.31-.03-.83-.53-.97-.81l-.34.01c-.41-.501-.63-.871-.61-1.161l-.111.2c-.13-.21-1.52-1.901-.8-1.511-.13-.12-.31-.2-.5-.55l.14-.17c-.35-.44-.64-1.02-.62-1.2.2.24.32.3.45.33-.88-2.172-.93-.12-1.601-2.202l.15-.02c-.1-.16-.18-.34-.26-.51l.06-.6c-.63-.74-.18-3.102-.09-4.402.07-.54.53-1.1.88-1.981l-.21-.04c.4-.71 2.341-2.872 3.241-2.761.43-.55-.09 0-.18-.14.96-.991 1.26-.7 1.901-.88.7-.401-.6.16-.27-.151 1.2-.3.85-.7 2.421-.85.16.1-.39.14-.52.26 1-.49 3.151-.37 4.562.27 1.63.77 3.461 3.011 3.531 5.132l.08.02c-.04.85.13 1.821-.17 2.711l.2-.42M9.54 13.236l-.05.28c.26.35.47.73.8 1.01-.24-.47-.42-.66-.75-1.3m.62-.02c-.14-.15-.22-.34-.31-.52.08.32.26.6.43.88l-.12-.36m10.945-2.382l-.07.15c-.1.76-.34 1.511-.69 2.212.4-.73.65-1.541.75-2.362M12.45.12c.27-.1.66-.05.95-.12-.37.03-.74.05-1.1.1l.15.02M3.006 5.142c.07.57-.43.8.11.42.3-.66-.11-.18-.1-.42m-.64 2.661c.12-.39.15-.62.2-.84-.35.44-.17.53-.2.83","ubuntu":"M17.61.455a3.41 3.41 0 0 0-3.41 3.41 3.41 3.41 0 0 0 3.41 3.41 3.41 3.41 0 0 0 3.41-3.41 3.41 3.41 0 0 0-3.41-3.41zM12.92.8C8.923.777 5.137 2.941 3.148 6.451a4.5 4.5 0 0 1 .26-.007 4.92 4.92 0 0 1 2.585.737A8.316 8.316 0 0 1 12.688 3.6 4.944 4.944 0 0 1 13.723.834 11.008 11.008 0 0 0 12.92.8zm9.226 4.994a4.915 4.915 0 0 1-1.918 2.246 8.36 8.36 0 0 1-.273 8.303 4.89 4.89 0 0 1 1.632 2.54 11.156 11.156 0 0 0 .559-13.089zM3.41 7.932A3.41 3.41 0 0 0 0 11.342a3.41 3.41 0 0 0 3.41 3.409 3.41 3.41 0 0 0 3.41-3.41 3.41 3.41 0 0 0-3.41-3.41zm2.027 7.866a4.908 4.908 0 0 1-2.915.358 11.1 11.1 0 0 0 7.991 6.698 11.234 11.234 0 0 0 2.422.249 4.879 4.879 0 0 1-.999-2.85 8.484 8.484 0 0 1-.836-.136 8.304 8.304 0 0 1-5.663-4.32zm11.405.928a3.41 3.41 0 0 0-3.41 3.41 3.41 3.41 0 0 0 3.41 3.41 3.41 3.41 0 0 0 3.41-3.41 3.41 3.41 0 0 0-3.41-3.41z"};
    const os = (k) => `<svg viewBox="0 0 24 24"><path d="${OS[k]}"/></svg>`;
    const I = {
        side: '<svg viewBox="0 0 20 20"><rect x="2.5" y="4" width="15" height="12" rx="2.5"/><path d="M7.5 4v12"/></svg>',
        plus: '<svg viewBox="0 0 20 20"><path d="M10 4v12M4 10h12"/></svg>',
        x: '<svg viewBox="0 0 20 20"><path d="m6 6 8 8m0-8-8 8"/></svg>',
        bars: '<svg viewBox="0 0 20 20" class="fill"><rect x="3" y="12" width="3" height="5" rx="1"/><rect x="8.5" y="8" width="3" height="9" rx="1"/><rect x="14" y="4" width="3" height="13" rx="1"/></svg>',
        quote: '<svg viewBox="0 0 16 16"><path d="M2.4 3.6h2.4v2.6c0 1.4-.6 2.3-1.9 2.8M7 4.5h6.6M7 7.6h6.6M2.4 11.4h11.2"/></svg>',
        close: '<svg viewBox="0 0 12 12" style="stroke-width:1.7"><path d="m2.5 2.5 7 7m0-7-7 7"/></svg>',
        copy: '<svg viewBox="0 0 14 14" style="stroke-width:1.2"><rect x="4.5" y="4.5" width="7.5" height="8" rx="1.6"/><path d="M9.5 4.5V3.1A1.6 1.6 0 0 0 7.9 1.5H3.6A1.6 1.6 0 0 0 2 3.1v5.3A1.6 1.6 0 0 0 3.6 10h.9"/></svg>',
        insert: '<svg viewBox="0 0 16 16" style="stroke-width:1.5"><path d="M7 3.5h7M10 8h4M7 12.5h7M1.8 8h5.4M5 5.8 7.2 8 5 10.2"/></svg>',
        up: '<svg viewBox="0 0 14 14" style="stroke-width:1.8"><path d="M7 11.5v-9M3 6.2 7 2.2l4 4"/></svg>',
        warn: '<svg viewBox="0 0 14 14" style="stroke-width:1.5"><path d="M7 1.8 13 12.2H1z"/><path d="M7 5.6v3"/><circle cx="7" cy="10.4" r=".35" fill="currentColor"/></svg>',
        explain: '<svg viewBox="0 0 16 16" style="stroke-width:1.4"><path d="M2 3.5h9M2 7h4.5M2 10.5h3.5"/><circle cx="10.4" cy="10" r="3"/><path d="m12.6 12.2 1.9 1.9"/></svg>',
        fix: '<svg viewBox="0 0 16 16" style="stroke-width:1.4"><path d="M10.6 2.3a3 3 0 0 0-3.5 3.9l-4.6 4.6a1.4 1.4 0 0 0 2 2l4.6-4.6a3 3 0 0 0 3.9-3.5l-1.8 1.8-1.7-.4-.4-1.7z"/></svg>',
        stop: '<svg viewBox="0 0 12 12"><rect x="2.5" y="2.5" width="7" height="7" rx="1.4" fill="currentColor" stroke="none"/></svg>',
        sparkle: '<svg viewBox="0 0 16 16"><path fill="currentColor" stroke="none" d="M8.2 2.2c.4 3.5 1.8 5 5.6 5.6v.4c-3.8.6-5.2 2.1-5.6 5.6h-.4c-.4-3.5-1.8-5-5.6-5.6v-.4c3.8-.6 5.2-2.1 5.6-5.6z"/></svg>',
        chev: '<svg viewBox="0 0 16 16" style="stroke-width:1.8"><path d="m6 3.5 4.5 4.5L6 12.5"/></svg>',
    };
    const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    const ic = (svg, cls = "") => `<span class="al-ic ${cls}">${svg}</span>`;

    const box = document.createElement("div");
    box.className = "al-box";
    box.setAttribute("aria-hidden", "true");
    box.innerHTML = `
    <div class="al-card">
        <div class="al-tabs">
            ${ic(I.side, "al-show")}
            <div class="al-tab on"><span class="al-os">${os("debian")}</span><b>backup</b><span>gitlab</span>${ic(I.x, "al-x")}</div>
            <div class="al-tab"><span class="al-os">${os("ubuntu")}</span><b>deploy</b><span>api-1</span></div>
            ${ic(I.plus, "al-add")}
            <div class="al-conn">${ic(I.bars)}<b>gitlab</b><span class="al-dot">·</span><span>9 ms</span></div>
        </div>
        <div class="al-stage">
            <div class="al-term"></div>
            <div class="al-band"></div>
            <div class="al-menu"><span>Copy</span><i></i><span>Paste</span><i></i><span data-id="ask">${I.sparkle}Ask</span><i></i><span class="al-more">${I.chev}</span></div>
            <div class="al-ask">
                <div class="al-arrow up"><svg viewBox="0 0 18 8"><path d="M0 8C4.5 8 6.6 1.4 8.1.5a1.8 1.8 0 0 1 1.8 0C11.4 1.4 13.5 8 18 8z"/></svg></div>
                <div class="al-body"></div>
                <div class="al-arrow down"><svg viewBox="0 0 18 8"><path d="M0 8C4.5 8 6.6 1.4 8.1.5a1.8 1.8 0 0 1 1.8 0C11.4 1.4 13.5 8 18 8z"/></svg></div>
            </div>
            <div class="al-touch"></div>
        </div>
    </div>`;
    fig.appendChild(box);
    fig.classList.add("al-on");
    root.classList.add("al-live");
    const card = box.querySelector(".al-card");
    const $ = (s) => box.querySelector(s);
    const stage = $(".al-stage"), term = $(".al-term"), bandEl = $(".al-band"), menuEl = $(".al-menu");
    const askEl = $(".al-ask"), bodyEl = $(".al-body"), touchEl = $(".al-touch");
    let k = 1;
    const fit = () => {
        const fw = fig.clientWidth, fh = fig.clientHeight;
        if (!fw || !fh) return;
        k = Math.min((fw * 0.9) / W, (fh * 0.9) / H);
        box.style.width = `${W * k}px`;
        box.style.height = `${H * k}px`;
        card.style.transform = `scale(${k})`;
    };
    fit();
    if ("ResizeObserver" in window) new ResizeObserver(fit).observe(fig);
    else window.addEventListener("resize", fit);

    // A click on a step jumps to its start.
    const control = (el) => (el.matches("button") ? el : el.querySelector("button") || el);

    // ---------- the screen's text ----------
    const P = '<span class="t-dg">admin@gitlab</span><span class="t-w"> ~</span><span class="t-y"> ❯ </span>';
    const TAR = "tar -cvf /mnt/backups/gitlab.tar /srv/gitlab";
    const FILES = ["/srv/gitlab/", "/srv/gitlab/config/", "/srv/gitlab/config/gitlab.rb", "/srv/gitlab/config/gitlab-secrets.json",
        "/srv/gitlab/data/", "/srv/gitlab/data/postgresql/", "/srv/gitlab/data/postgresql/dump.sql", "/srv/gitlab/data/repositories.tar", "/srv/gitlab/data/uploads.tar"];
    const ERR = "tar: /mnt/backups/gitlab.tar: Cannot write: No space left on device";
    const DF = "df -h /mnt/backups";
    const DU = "du -sh /mnt/backups/*";
    const DUOUT = ["38G     /mnt/backups/old", "9.8G    /mnt/backups/gitlab-2026-12-01.tar", "2.1G    /mnt/backups/gitlab.tar"];
    const ASKED = "how do I free up space?";
    const ERR_ROW = 14, DU_ROW = 20; // rows on screen, counted from 0 (the header counts from 1)
    const EXPLAIN = "The disk that holds <code>/mnt/backups</code> is full. It may be a different disk from the rest of the system, so check that one first.".split(" ");
    const FREE = "Delete the old backups. That frees 38 GB.".split(" ");

    // ---------- state ----------
    let S, dirtyTerm, dirtyAsk, clock = 0, playing = false;
    const reset = () => {
        S = {
            lines: [{ t: "Last login: Tue Dec 15 08:51:02 2026 from 10.0.0.12" }, { h: P + "uptime" },
                { t: " 08:52:10 up 41 days,  3:07,  1 user,  load average: 0.21, 0.18, 0.12" }],
            typed: { pre: P, text: "" }, cursor: "blink",
            sel: null, band: null, menu: null, ask: null, touch: null, press: null,
        };
        dirtyTerm = dirtyAsk = true;
    };
    const push = (line) => { S.lines.push(line); dirtyTerm = true; };
    const enter = () => { push({ h: S.typed.pre + esc(S.typed.text) }); S.typed = null; };
    const promptLine = () => { S.typed = { pre: P, text: "" }; S.cursor = "blink"; dirtyTerm = true; };

    // A finger: where it lands (a point in the card), or a control it taps. Positions come from the layout.
    const where = (sel) => {
        const el = box.querySelector(sel);
        if (!el) return [0, 0];
        const c = card.getBoundingClientRect(), r = el.getBoundingClientRect(), s = c.width / W || 1;
        return [(r.left + Math.min(r.width / 2, 60) - c.left) / s, (r.top + r.height / 2 - c.top) / s];
    };
    const tap = (t, sel, press) => {
        render();
        const [x, y] = where(sel);
        S.touch = { t0: t, t1: t + 0.18, path: [[t, x, y]] };
        if (press) { S.press = press; dirtyAsk = true; }
    };

    // ---------- the script, as timed events ----------
    const E = [];
    let T = 0;
    const at = (dt, fn) => { T += dt; E.push({ t: T, fn }); };
    const typeChars = (text, add, quick) => text.split("").forEach((c, i) => at(i === 0 ? 0.12 : (quick ? 0.022 : 0.028) + ((i * 37) % (quick ? 26 : 40)) / 1000, () => add(c)));
    const M = {};

    // Step 0: the backup fails; select the error line; Ask in the edit menu.
    at(0.7, () => { S.cursor = "solid"; dirtyTerm = true; });
    typeChars(TAR, (c) => { S.typed.text += c; dirtyTerm = true; });
    at(0.3, () => enter());
    at(0.15, () => push({ t: "tar: Removing leading `/' from member names" }));
    FILES.forEach((f) => at(0.1, () => push({ t: f })));
    at(0.25, () => push({ t: ERR }));
    at(0.05, () => push({ t: "tar: Error is not recoverable: exiting now" }));
    at(0.05, () => promptLine());
    at(0.7, (t) => { S.touch = { t0: t, t1: t + 0.6, path: [[t, colX(30), rowMid(ERR_ROW)]] }; });
    at(0.45, () => { S.sel = { r0: ERR_ROW, c0: 0, r1: ERR_ROW, c1: ERR.length }; dirtyTerm = true; });
    at(0.35, (t) => { S.menu = { t0: t, x: colX(ERR.length / 2), y: rowTop(ERR_ROW) - 52 }; });
    M.k0 = T + 0.6;
    at(0.9, (t) => { tap(t, '.al-menu [data-id="ask"]'); S.menu.press = true; });
    const openAsk = (t, o) => {
        S.menu = null; S.sel = null; S.cursor = "hollow"; dirtyTerm = true;
        S.band = { r0: o.r0, r1: o.r1 };
        S.ask = Object.assign({ t0: t, closeAt: null, turn: null, field: { text: "", focused: false } }, o);
        dirtyAsk = true;
    };
    at(0.25, (t) => openAsk(t, { r0: ERR_ROW, r1: ERR_ROW, below: true, header: `Line ${ERR_ROW + 1} · backup on gitlab`,
        quote: [ERR], chips: ["explain", "fix"], placeholder: "Ask about this line…" }));
    M.s1 = T;

    // Step 1: Explain; the answer and its command; Insert types it at the prompt, and nothing runs.
    at(1.0, (t) => tap(t, '[data-id="explain"]', "explain"));
    at(0.2, () => { S.press = null; S.ask.turn = { q: "Explain", words: 0, text: EXPLAIN, code: null, finished: false }; dirtyAsk = true; });
    T += 0.55;
    EXPLAIN.forEach(() => at(0.05, () => { S.ask.turn.words++; dirtyAsk = true; }));
    at(0.15, () => { S.ask.turn.code = DF; dirtyAsk = true; });
    at(0.2, () => { S.ask.turn.finished = true; dirtyAsk = true; });
    M.k1 = T + 0.7;
    at(1.1, (t) => tap(t, ".al-chip.ins", "ins"));
    at(0.25, (t) => { S.press = null; S.ask.closeAt = t; S.band = null; S.typed.text = DF; S.cursor = "blink"; dirtyTerm = true; });
    at(0.2, () => { S.ask = null; });
    at(2.2, () => enter());
    at(0.2, () => { push({ t: "Filesystem      Size  Used Avail Use% Mounted on" }); push({ t: "/dev/sdb1        50G   50G     0 100% /mnt/backups" }); });
    at(0.05, () => promptLine());
    T += 0.9;
    M.s2 = T;

    // Step 2: du; select its lines; Ask how to free up space; rm -rf comes back in red, with the warning.
    at(0.25, () => { S.cursor = "solid"; dirtyTerm = true; });
    typeChars(DU, (c) => { S.typed.text += c; dirtyTerm = true; }, true);
    at(0.2, () => enter());
    at(0.15, () => DUOUT.forEach((l) => push({ t: l })));
    at(0.05, () => promptLine());
    at(0.35, (t) => {
        const x0 = colX(1), y0 = rowMid(DU_ROW), x1 = colX(30), y1 = rowMid(DU_ROW + 2);
        S.touch = { t0: t, t1: t + 0.72, path: [[t, x0, y0], [t + 0.28, x0, y0], [t + 0.66, x1, y1]] };
    });
    at(0.28, () => { S.sel = { r0: DU_ROW, c0: 0, r1: DU_ROW, c1: 4 }; dirtyTerm = true; });
    at(0.12, () => { S.sel = { r0: DU_ROW, c0: 0, r1: DU_ROW + 1, c1: 22 }; dirtyTerm = true; });
    at(0.13, () => { S.sel = { r0: DU_ROW, c0: 0, r1: DU_ROW + 2, c1: 16 }; dirtyTerm = true; });
    at(0.13, () => { S.sel = { r0: DU_ROW, c0: 0, r1: DU_ROW + 2, c1: DUOUT[2].length }; dirtyTerm = true; });
    at(0.2, (t) => { S.menu = { t0: t, x: colX(COLS / 2), y: rowTop(DU_ROW) - 52 }; });
    at(0.55, (t) => { tap(t, '.al-menu [data-id="ask"]'); S.menu.press = true; });
    // Not enough room below the lines: the panel opens above them (AskPlacement), its arrow pointing down.
    at(0.25, (t) => openAsk(t, { r0: DU_ROW, r1: DU_ROW + 2, below: false, header: `Lines ${DU_ROW + 1}\u2013${DU_ROW + 3} · backup on gitlab`,
        quote: DUOUT, chips: ["explain"], placeholder: "Ask about these lines…" }));
    at(0.4, (t) => { tap(t, ".al-field"); S.ask.field.focused = true; dirtyAsk = true; });
    T += 0.1;
    typeChars(ASKED, (c) => { S.ask.field.text += c; dirtyAsk = true; }, true);
    at(0.25, (t) => tap(t, ".al-send", "send"));
    at(0.15, () => { S.press = null; S.ask.field = { text: "", focused: false }; S.ask.turn = { q: ASKED, words: 0, text: FREE, code: null, finished: false }; dirtyAsk = true; });
    T += 0.4;
    FREE.forEach(() => at(0.06, () => { S.ask.turn.words++; dirtyAsk = true; }));
    at(0.15, () => { S.ask.turn.code = "rm -rf /mnt/backups/old"; S.ask.turn.danger = true; dirtyAsk = true; });
    at(0.2, () => { S.ask.turn.finished = true; dirtyAsk = true; });
    M.k2 = T + 1.2;
    T += 2.4;
    M.fade = T;
    T += 0.5;
    const LOOP = T;
    const STARTS = [0, M.s1, M.s2], ENDS = [M.s1, M.s2, LOOP], KEYS = [M.k0, M.k1, M.k2];
    E.sort((a, b) => a.t - b.t);
    box.dataset.loop = LOOP.toFixed(2);
    box.dataset.steps = STARTS.map((s) => s.toFixed(2)).join(" ");
    box.dataset.keys = KEYS.map((s) => s.toFixed(2)).join(" ");

    // ---------- drawing ----------
    const clamp = (v) => Math.max(0, Math.min(1, v));
    const ease = (v) => 1 - Math.pow(1 - v, 3);
    const rowsHTML = () => {
        const sel = S.sel;
        const out = S.lines.map((l, i) => {
            if (l.h) return l.h;
            if (!sel || i < sel.r0 || i > sel.r1) return esc(l.t);
            const a = i === sel.r0 ? sel.c0 : 0, b = i === sel.r1 ? sel.c1 : COLS;
            const s = l.t.padEnd(b);
            return esc(s.slice(0, a)) + `<span class="al-sel">${esc(s.slice(a, b))}</span>` + esc(s.slice(b));
        });
        if (S.typed) {
            const cur = S.cursor === "none" ? "" : `<span class="al-cur${S.cursor === "hollow" ? " hollow" : ""}${S.cursor === "blink" && playing ? " blink" : ""}"> </span>`;
            out.push(S.typed.pre + esc(S.typed.text) + cur);
        }
        return out.join("\n");
    };
    const chip = (id, label, icon, cls = "") => `<div class="al-chip ${cls}${S.press === id ? " press" : ""}" data-id="${id}">${ic(icon)}${label}</div>`;
    const field = (a) => {
        const f = a.field, ph = a.turn ? "Ask a follow-up…" : a.placeholder;
        const caret = f.focused ? `<i class="al-caret${playing ? " blink" : ""}"></i>` : "";
        return `<div class="al-field"><span class="${f.text ? "v" : ""}">${f.text ? esc(f.text) : ""}${caret}${f.text ? "" : `<em>${ph}</em>`}</span>` +
            `<div class="al-send${f.text ? " on" : ""}${S.press === "send" ? " press" : ""}">${ic(I.up)}</div></div>`;
    };
    const dev = '<div class="al-dev">On this iPad · Apple Intelligence · nothing is sent anywhere</div>';
    const bodyHTML = (a) => {
        let h = `<div class="al-hdr">${ic(I.quote)}<span>${esc(a.header)}</span><span class="al-close">${ic(I.close)}</span></div>`;
        if (!a.turn) {
            h += `<div class="al-quote">${a.quote.map(esc).join("\n")}</div>`;
            h += `<div class="al-chips">${a.chips.map((c) => (c === "explain" ? chip("explain", "Explain", I.explain) : chip("fix", "Fix", I.fix))).join("")}</div>`;
            return h + field(a) + dev;
        }
        const t = a.turn;
        h += `<div class="al-q">${esc(t.q)}</div>`;
        if (!t.words && !t.finished) h += '<div class="al-spin"></div>';
        if (t.words) h += `<div class="al-p">${t.text.slice(0, t.words).join(" ")}</div>`;
        if (t.code) {
            h += t.danger
                ? `<div class="al-cmd bad">${ic(I.warn, "al-w")}<code>${esc(t.code)}</code>${ic(I.copy, "al-cp")}</div><div class="al-warn">This deletes or overwrites data for good. Check it before you press Return.</div>`
                : `<div class="al-cmd"><span class="al-dollar">$</span><code>${esc(t.code)}</code>${ic(I.copy, "al-cp")}</div>`;
        }
        if (!t.finished) return h + `<div class="al-writing"><div class="al-chip">${ic(I.stop)}Stop</div><span>Writing on this iPad…</span></div>`;
        h += t.danger
            ? `<div class="al-ins">${chip("ins", "Insert anyway", I.insert, "ins")}<span>Never run for you.</span></div>`
            : `<div class="al-ins">${chip("ins", "Insert at prompt", I.insert, "ins primary")}<span>Typed, not run. You press Return.</span></div>`;
        return h + field(a) + dev;
    };

    let shownStep = -1;
    const render = () => {
        if (dirtyTerm) { term.innerHTML = rowsHTML(); dirtyTerm = false; }
        // The band: the selected rows, across the card, while Ask is open.
        if (S.band) {
            bandEl.style.display = "block";
            bandEl.style.top = `${rowTop(S.band.r0)}px`;
            bandEl.style.height = `${(S.band.r1 - S.band.r0 + 1) * ROW}px`;
        } else bandEl.style.display = "none";
        // The edit menu, above the selection.
        if (S.menu) {
            const m = S.menu, p = ease(clamp((clock - m.t0) / 0.16));
            menuEl.style.display = "flex";
            const w = menuEl.offsetWidth;
            menuEl.style.left = `${Math.round(Math.min(Math.max(12, m.x - w / 2), W - 12 - w))}px`;
            menuEl.style.top = `${m.y}px`;
            menuEl.style.opacity = p;
            menuEl.style.transform = `scale(${0.94 + 0.06 * p})`;
            menuEl.querySelector('[data-id="ask"]').classList.toggle("press", !!m.press);
        } else menuEl.style.display = "none";
        // The Ask panel: below the band, or above it; it grows from its arrow.
        const a = S.ask;
        if (a) {
            if (dirtyAsk) { bodyEl.innerHTML = bodyHTML(a); dirtyAsk = false; }
            askEl.style.display = "block";
            askEl.classList.toggle("below", a.below);
            if (a.below) { askEl.style.top = `${rowTop(a.r1 + 1)}px`; askEl.style.bottom = "auto"; }
            else { askEl.style.top = "auto"; askEl.style.bottom = `${H - rowTop(a.r0)}px`; }
            const p = ease(clamp((clock - a.t0) / 0.22));
            const o = a.closeAt === null ? p : p * (1 - clamp((clock - a.closeAt) / 0.18));
            askEl.style.opacity = o;
            askEl.style.transform = `scale(${0.9 + 0.1 * p})`;
        } else askEl.style.display = "none";
        // A finger: in, (moving), out.
        const tc = S.touch;
        if (tc && clock >= tc.t0 && clock <= tc.t1 + 0.3) {
            let x = tc.path[0][1], y = tc.path[0][2];
            for (let i = 1; i < tc.path.length; i++) {
                const [t0, x0, y0] = tc.path[i - 1], [t1, x1, y1] = tc.path[i];
                if (clock >= t1) { x = x1; y = y1; } else if (clock > t0) { const f = (clock - t0) / (t1 - t0); x = x0 + (x1 - x0) * f; y = y0 + (y1 - y0) * f; }
            }
            const pin = clamp((clock - tc.t0) / 0.1), out = clamp((clock - tc.t1) / 0.3);
            touchEl.style.display = "block";
            touchEl.style.left = `${x}px`;
            touchEl.style.top = `${y}px`;
            touchEl.style.opacity = pin * (1 - out);
            touchEl.style.transform = `scale(${(0.6 + 0.4 * pin) * (1 + 0.2 * out)})`;
        } else touchEl.style.display = "none";
        // The loop's fade: in at the start, out at the end.
        stage.style.opacity = calm ? 1 : Math.min(clamp(clock / 0.35), 1 - clamp((clock - M.fade) / 0.5));
        // The captions.
        const step = clock < M.s1 ? 0 : clock < M.s2 ? 1 : 2;
        if (step !== shownStep) {
            shownStep = step;
            steps.forEach((el, i) => {
                el.classList.toggle("on", i === step);
                if (i === step) control(el).setAttribute("aria-current", "step");
                else control(el).removeAttribute("aria-current");
            });
        }
    };

    // ---------- the clock ----------
    let next = 0;
    const applyUntil = (t) => {
        while (next < E.length && E[next].t <= t) { const e = E[next++]; clock = e.t; e.fn(e.t); }
        clock = t;
    };
    const seek = (t) => { reset(); next = 0; applyUntil(Math.max(0, Math.min(t, LOOP - 0.001))); render(); };

    let last = 0, onScreen = false, raf = 0;
    const tick = (now) => {
        raf = 0;
        if (!onScreen || document.hidden) return;
        let t = clock + Math.min(100, now - (last || now)) / 1000;
        last = now;
        if (t >= LOOP) { t -= LOOP; reset(); next = 0; }
        applyUntil(t);
        render();
        raf = requestAnimationFrame(tick);
    };
    const go = () => { if (playing && !raf && onScreen && !document.hidden) { last = 0; raf = requestAnimationFrame(tick); } };

    steps.forEach((el, i) => {
        el.addEventListener("click", () => {
            seek(calm || debugT !== null ? KEYS[i] : STARTS[i]);
            if (playing) { last = 0; go(); }
        });
        if (control(el) === el && !el.matches("button")) {
            el.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); el.click(); } });
        }
    });

    const start = () => {
        fit();
        if (debugT !== null) { seek(debugT); return; }
        if (calm) { seek(KEYS[0]); return; }
        playing = true;
        seek(0);
        if ("IntersectionObserver" in window) {
            new IntersectionObserver((es) => { onScreen = es[es.length - 1].isIntersecting; go(); }, { threshold: 0.2 }).observe(box);
        } else { onScreen = true; go(); }
        document.addEventListener("visibilitychange", go);
    };
    reset();
    render();
    // Positions of the taps come from the layout: start once the fonts are in.
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(start); else start();
})();
