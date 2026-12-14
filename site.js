// Reveals sections as they scroll in, and plays each iPad's clip only while it's on screen.
// With Reduce Motion on, nothing moves by itself: clips wait for their play button.
(() => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");

    // Reveal on scroll
    const reveals = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window && !calm.matches) {
        const seen = new IntersectionObserver((entries) => {
            for (const e of entries) {
                if (e.isIntersecting) {
                    e.target.classList.add("in");
                    seen.unobserve(e.target);
                }
            }
        }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
        reveals.forEach((el) => seen.observe(el));
    } else {
        reveals.forEach((el) => el.classList.add("in"));
    }

    // Clips
    // Stages with a still image instead of a clip are left alone.
    const stages = Array.from(document.querySelectorAll(".stage")).filter((s) => s.querySelector("video"));
    const clips = stages.map((stage) => {
        const video = stage.querySelector("video");
        const button = stage.querySelector(".toggle");
        return { stage, video, button, visible: false, userPaused: calm.matches };
    });

    const show = (c) => {
        const paused = c.video.paused;
        c.button.classList.toggle("paused", paused);
        c.button.setAttribute("aria-label", paused ? "Play the video" : "Pause the video");
    };

    const play = (c) => {
        if (c.userPaused || document.hidden) return;
        const p = c.video.play();
        // Low Power Mode and some browsers refuse autoplay: then the play button stays visible.
        if (p && p.catch) p.catch(() => { show(c); c.button.classList.add("show"); });
    };

    for (const c of clips) {
        c.video.addEventListener("play", () => show(c));
        c.video.addEventListener("pause", () => show(c));
        c.button.addEventListener("click", () => {
            if (c.video.paused) {
                c.userPaused = false;
                c.video.play().catch(() => show(c));
            } else {
                c.userPaused = true;
                c.video.pause();
            }
        });
        if (calm.matches) c.button.classList.add("show");
    }

    if ("IntersectionObserver" in window) {
        const watch = new IntersectionObserver((entries) => {
            for (const e of entries) {
                const c = clips.find((x) => x.stage === e.target);
                if (!c) continue;
                c.visible = e.isIntersecting;
                if (c.visible) play(c);
                else if (!c.video.paused) c.video.pause();
            }
        }, { threshold: 0.35 });
        clips.forEach((c) => watch.observe(c.stage));
    }

    document.addEventListener("visibilitychange", () => {
        for (const c of clips) {
            if (document.hidden) c.video.pause();
            else if (c.visible) play(c);
        }
    });

    // Features: one open at a time (details name="feat"); the picture follows the open one.
    const shotFig = document.querySelector(".feat-shot");
    if (shotFig) {
        const img = shotFig.querySelector(".screen");
        const glyph = shotFig.querySelector(".glyph use");
        document.querySelectorAll('.feat-list details').forEach((d) => {
            d.addEventListener("toggle", () => {
                if (!d.open) return;
                if (d.dataset.img) {
                    img.src = d.dataset.img;
                    img.alt = d.dataset.alt || "";
                    shotFig.classList.remove("no-img");
                } else {
                    glyph.setAttribute("href", "#" + d.dataset.icon);
                    shotFig.classList.add("no-img");
                }
            });
        });
    }
})();

// German browsers on the English home page get one quiet line pointing at /de/. Closing it lasts for this visit only.
(() => {
    if (document.documentElement.lang !== "en" || !document.querySelector(".hero")) return;
    const langs = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ""]).map((l) => l.toLowerCase());
    if (!langs.some((l) => l === "de" || l.startsWith("de-"))) return;
    try { if (sessionStorage.getItem("astro-terminal-de-hint") === "closed") return; } catch (e) { /* storage blocked: show it */ }
    const hint = document.createElement("div");
    hint.className = "lang-hint";
    hint.lang = "de";
    hint.innerHTML = '<span>Astro Terminal gibt es auch auf Deutsch.</span><a href="de/">Zur deutschen Seite</a><button type="button" aria-label="Schließen">×</button>';
    hint.querySelector("button").addEventListener("click", () => {
        hint.remove();
        try { sessionStorage.setItem("astro-terminal-de-hint", "closed"); } catch (e) { /* fine */ }
    });
    document.querySelector(".bar").after(hint);
})();
