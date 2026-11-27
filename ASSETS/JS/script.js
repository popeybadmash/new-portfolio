gsap.registerPlugin(ScrollTrigger, Draggable);

/* ---------- 1. Hero photo ---------- */
document.getElementById("photo").src = "ASSETS/IMAGES/ceo-img.webp";

/* ---------- 2. Split headline into letters ---------- */
document.querySelectorAll("[data-split]").forEach(el => {
    const text = el.textContent; el.textContent = "";
    [...text].forEach(c => {
        const s = document.createElement("span");
        if (c === " ") { s.className = "sp"; }
        else { s.className = "ch"; s.textContent = c; }
        el.appendChild(s);
    });
});

const hero = document.getElementById("hero");
const photo = document.getElementById("photo");
const back = document.getElementById("back");
const front = document.getElementById("front");
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;

/* ---------- 3. Intro ---------- */
if (!reduce) {
    const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
    tl.from(".hello", { y: -16, opacity: 0, duration: .7 })
        .from(".back .ch", { yPercent: 60, opacity: 0, duration: .9, stagger: .03 }, "-=.4")
        .from(".front .l1 .ch", { opacity: 0, duration: .6, stagger: .03 }, "<")
        .from(".photo", { y: 60, opacity: 0, duration: 1.1 }, "-=.9")
        .from(".where,.logos", { opacity: 0, y: 14, duration: .7, stagger: .1 }, "-=.6");
}

/* ---------- 4. Letter colour change on hover ---------- */
const L1 = back.querySelector(".l1"), L2 = back.querySelector(".l2"), lines = [L1, L2];
gsap.set(L1, { "--a": 1 }); gsap.set(L2, { "--a": 0 });
let active = null, curOn = false;
function setActive(a) {
    if (a === active) return; active = a;
    const solid = a || L1;
    lines.forEach(l => gsap.to(l, { "--a": l === solid ? 1 : 0, duration: .55, ease: "power2.out", overwrite: "auto" }));
}
function hit(l, x, y) {
    const cs = l.querySelectorAll(".ch"), f = cs[0].getBoundingClientRect(), t = cs[cs.length - 1].getBoundingClientRect(), r = l.getBoundingClientRect();
    return x >= f.left && x <= t.right && y >= r.top && y <= r.bottom;
}

/* circular ↗ cursor shown over the headline */
const cur = document.getElementById("cur");
gsap.set(cur, { scale: 0, opacity: 0, x: -100, y: -100 });
const cx = gsap.quickTo(cur, "x", { duration: .35, ease: "power3.out" });
const cy = gsap.quickTo(cur, "y", { duration: .35, ease: "power3.out" });
function onMove(e) {
    const x = e.clientX, y = e.clientY;
    const a = hit(L1, x, y) ? L1 : hit(L2, x, y) ? L2 : null;
    setActive(a);
    cx(x); cy(y);
    const on = !!a;
    if (on !== curOn) {
        curOn = on; document.body.classList.toggle("on-title", on);
        gsap.to(cur, { scale: on ? 1 : 0, opacity: on ? 1 : 0, duration: .3, ease: "power3.out", overwrite: "auto" });
    }
}

/* ---------- 5. Subtle mouse-follow ---------- */
const MAX_PHOTO = { x: 16, y: 10 };
const MAX_TEXT = { x: -6, y: -4 };
const px = gsap.quickTo(photo, "x", { duration: 1, ease: "power3.out" });
const py = gsap.quickTo(photo, "y", { duration: 1, ease: "power3.out" });
const bx = gsap.quickTo([back, front], "x", { duration: 1.2, ease: "power3.out" });
const by = gsap.quickTo([back, front], "y", { duration: 1.2, ease: "power3.out" });

function follow(e) {
    const nx = (e.clientX / innerWidth - .5) * 2;
    const ny = (e.clientY / innerHeight - .5) * 2;
    px(nx * MAX_PHOTO.x); py(ny * MAX_PHOTO.y);
    bx(nx * MAX_TEXT.x); by(ny * MAX_TEXT.y);
}

if (fine && !reduce) {
    hero.addEventListener("pointermove", e => { onMove(e); follow(e); });
    hero.addEventListener("pointerleave", () => {
        px(0); py(0); bx(0); by(0);
        setActive(null);
        if (curOn) { curOn = false; document.body.classList.remove("on-title"); gsap.to(cur, { scale: 0, opacity: 0, duration: .25, overwrite: "auto" }); }
    });
}

/* ---------- 7. CTA section ---------- */

/* ---------- 7. CTA + STATS COUNTER ---------- */
(function () {

    const sec = document.querySelector(".cta-section");
    const stats = document.querySelector(".cta-stats");

    if (reduce) return;

    /* CTA SECTION ANIMATION */
    if (sec) {

        gsap.timeline({
            defaults: { ease: "power4.out" },
            scrollTrigger: {
                trigger: sec,
                start: "top 65%",
                once: true
            }
        })
            .from(".cta-status", {
                y: 24,
                opacity: 0,
                duration: .7
            })
            .from(".cta-line-inner", {
                yPercent: 110,
                duration: 1.1,
                stagger: .12
            }, "-=.3")
            .from(".cta-text", {
                y: 24,
                opacity: 0,
                duration: .8
            }, "-=.6")
            .from(".cta-actions > *", {
                y: 24,
                opacity: 0,
                duration: .8,
                stagger: .1
            }, "-=.55");

        gsap.to(".cta-orb-1", {
            yPercent: 40,
            ease: "none",
            scrollTrigger: {
                trigger: sec,
                start: "top bottom",
                end: "bottom top",
                scrub: true
            }
        });

        gsap.to(".cta-orb-2", {
            yPercent: -40,
            ease: "none",
            scrollTrigger: {
                trigger: sec,
                start: "top bottom",
                end: "bottom top",
                scrub: true
            }
        });

        /* CTA BUTTON MAGNETIC EFFECT */
        const btn = sec.querySelector(".cta-btn");

        if (btn && fine) {

            const mx = gsap.quickTo(btn, "x", {
                duration: .5,
                ease: "power3.out"
            });

            const my = gsap.quickTo(btn, "y", {
                duration: .5,
                ease: "power3.out"
            });

            btn.addEventListener("pointermove", e => {

                const r = btn.getBoundingClientRect();

                mx((e.clientX - (r.left + r.width / 2)) * .25);
                my((e.clientY - (r.top + r.height / 2)) * .35);

            });

            btn.addEventListener("pointerleave", () => {
                mx(0);
                my(0);
            });
        }
    }

    /* STATS SECTION ANIMATION */
    if (stats) {

        const statItems = stats.querySelectorAll(".cta-stat");

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: stats,
                start: "top 88%",
                once: true
            }
        });

        tl.from(statItems, {
            y: 40,
            opacity: 0,
            duration: .9,
            stagger: .15,
            ease: "power4.out"
        });

        tl.from(stats.querySelectorAll(".top-rated-icon svg"), {
            scale: 0,
            rotate: -60,
            transformOrigin: "50% 50%",
            duration: .7,
            ease: "back.out(2)"
        }, "-=.3");

        /* NUMBER COUNTERS */
        /* NUMBER COUNTERS */
        const counters = stats.querySelectorAll("[data-count]");

        counters.forEach(el => {

            const end = Number(el.dataset.count);
            const counter = { value: 0 };

            el.textContent = "0";
            el.style.display = "inline-block";

            gsap.to(counter, {
                value: end,
                duration: 2.2,
                ease: "power2.out",

                scrollTrigger: {
                    trigger: stats,
                    start: "top 88%",
                    once: true
                },

                onUpdate: () => {
                    el.textContent = Math.round(counter.value);
                }
            });

        });
    }

})();


/* ---------- 8. Footer ---------- */
(function () {
    const footer = document.querySelector("footer");
    if (!footer) return;
    if (reduce) return;

    const h2 = footer.querySelector(".footer-head h2");
    const grey = h2.querySelector("span");
    const line = content => {
        const outer = document.createElement("div");
        outer.style.cssText = "overflow:hidden;padding-bottom:.08em";
        const inner = document.createElement("div");
        inner.className = "ft-line-inner";
        inner.style.willChange = "transform";
        inner.append(content);
        outer.append(inner);
        return outer;
    };
    h2.replaceChildren(line("Let’s build"), line(grey));

    const at = (trigger, start) => ({ trigger, start, once: true });

    gsap.from(footer.querySelector(".eyebrow"), {
        y: 20, opacity: 0, duration: .8, ease: "power3.out",
        scrollTrigger: at(".eyebrow", "top 92%")
    });

    gsap.timeline({
        defaults: { ease: "power4.out" },
        scrollTrigger: at(".footer-head", "top 85%")
    })
        .from(".footer-head .ft-line-inner", { yPercent: 110, duration: 1.1, stagger: .12 })
        .from(".small-text-flex p", { y: 24, opacity: 0, duration: .8, stagger: .12 }, "-=.7")
        .from(".social-wrapper", { y: 24, opacity: 0, duration: .8, stagger: .12 }, "-=.7");

    gsap.from(".mail-flex", {
        y: 40, opacity: 0, borderBottomColor: "rgba(255,255,255,0)",
        duration: 1, ease: "power3.out",
        scrollTrigger: at(".mail-flex", "top 92%")
    });

    gsap.timeline({
        defaults: { ease: "power3.out" },
        scrollTrigger: at(".quick-links", "top 98%")
    })
        .from(".quick-links p", { y: 20, opacity: 0, duration: .7 })
        .from(".quick-links li", { y: 20, opacity: 0, duration: .6, stagger: .1 }, "-=.4");
})();

/* ---------- 9. Header + scroll spy + smooth links ---------- */
(function () {
    const nav = document.querySelector("header nav");
    const TOP = 40;
    let isOpen = null;
    function syncHeader() {
        const open = window.scrollY < TOP;
        if (open !== isOpen) { isOpen = open; nav.classList.toggle("is-open", open); }
    }
    window.addEventListener("scroll", syncHeader, { passive: true });
    syncHeader();

    const sections = [
        { id: "hero", offset: 0 },
        { id: "about", offset: 0 },
        { id: "work", offset: 0 },
        { id: "testimonial", offset: 0 },
        { id: "contact", offset: 0 }
    ].map(s => ({ ...s, el: document.getElementById(s.id) })).filter(s => s.el);

    const headerLinks = [...document.querySelectorAll("header nav a[href^='#']")];
    const footerLinks = [...document.querySelectorAll("footer .quick-links a[href^='#']")];

    let current = null, locked = false, lockTimer;

    function setActive(id) {
        if (id === current) return;
        current = id;
        headerLinks.forEach(a => {
            const on = a.getAttribute("href") === "#" + id;
            a.classList.toggle("active-link", on);
            on ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current");
        });
        footerLinks.forEach(a => a.classList.toggle("is-current", a.getAttribute("href") === "#" + id));
    }

    const markers = sections.map(s => ScrollTrigger.create({ trigger: s.el, start: "top 50%" }));
    function check() {
        if (locked) return;
        const y = window.scrollY;
        let idx = 0;
        markers.forEach((m, i) => { if (y >= m.start) idx = i; });
        setActive(sections[idx].id);
    }
    ScrollTrigger.create({ start: 0, end: "max", onUpdate: check });
    ScrollTrigger.addEventListener("refresh", check);
    check();

    function goTo(id) {
        const s = sections.find(x => x.id === id);
        if (!s) return;
        const y = id === "hero" ? 0 : s.el.getBoundingClientRect().top + window.scrollY - s.offset;
        window.scrollTo({ top: Math.max(0, y), behavior: reduce ? "auto" : "smooth" });
    }
    function release() { locked = false; check(); }

    document.addEventListener("click", e => {
        const a = e.target.closest("a[href^='#']");
        if (!a) return;
        const id = a.getAttribute("href").slice(1);
        if (!sections.some(s => s.id === id)) return;
        e.preventDefault();
        a.blur();
        locked = true;
        setActive(id);
        clearTimeout(lockTimer); lockTimer = setTimeout(release, 200);
        goTo(id);
    });
    window.addEventListener("scroll", () => {
        if (!locked) return;
        clearTimeout(lockTimer); lockTimer = setTimeout(release, 150);
    }, { passive: true });
})();

/* ---------- 10. 3D project slider ---------- */
gsap.set(".box", { yPercent: -50 });

const STAGGER = 0.1;
const DURATION = 1;
const BOXES = gsap.utils.toArray(".box");

BOXES.forEach((box) => {
    const src = box.querySelector("img").getAttribute("src");
    if (src) box.style.setProperty("--src", `url(${src})`);
});

const LOOP = gsap.timeline({ paused: true, repeat: -1, ease: "none" });
const SHIFTS = [...BOXES, ...BOXES, ...BOXES];

SHIFTS.forEach((BOX, index) => {
    const BOX_TL = gsap
        .timeline()
        .set(BOX, { xPercent: 250, rotateY: -50, opacity: 0, scale: 0.5 })
        .to(BOX, { opacity: 1, scale: 1, duration: 0.1 }, 0)
        .to(BOX, { opacity: 0, scale: 0.5, duration: 0.1 }, 0.9)
        .fromTo(BOX, { xPercent: 250 },
            { xPercent: -350, duration: 1, immediateRender: false, ease: "power1.inOut" }, 0)
        .fromTo(BOX, { rotateY: -50 },
            { rotateY: 50, duration: 1, immediateRender: false, ease: "power4.inOut" }, 0)
        .to(BOX, { z: 100, scale: 1.25, duration: 0.1, repeat: 1, yoyo: true }, 0.4)
        .fromTo(BOX, { zIndex: 1 },
            { zIndex: BOXES.length, repeat: 1, yoyo: true, ease: "none", duration: 0.5, immediateRender: false }, 0);
    LOOP.add(BOX_TL, index * STAGGER);
});

const CYCLE_DURATION = STAGGER * BOXES.length;
const START_TIME = CYCLE_DURATION + DURATION * 0.5;

const LOOP_HEAD = gsap.fromTo(
    LOOP,
    { totalTime: START_TIME },
    { totalTime: `+=${CYCLE_DURATION}`, duration: 1, ease: "none", repeat: -1, paused: true }
);

const PLAYHEAD = { position: 0 };
const POSITION_WRAP = gsap.utils.wrap(0, LOOP_HEAD.duration());
let targetPosition = 0;

const SCRUB = gsap.to(PLAYHEAD, {
    position: 0,
    paused: true,
    duration: 0.25,
    ease: "power3",
    onUpdate: () => LOOP_HEAD.totalTime(POSITION_WRAP(PLAYHEAD.position))
});

const moveTo = (position) => {
    targetPosition = position;
    SCRUB.vars.position = position;
    SCRUB.invalidate().restart();
};

const SNAP = gsap.utils.snap(1 / BOXES.length);
const snapTo = (position) => moveTo(SNAP(position));

const NEXT = () => snapTo(targetPosition - 1 / BOXES.length);
const PREV = () => snapTo(targetPosition + 1 / BOXES.length);

document.querySelector(".next").addEventListener("click", NEXT);
document.querySelector(".prev").addEventListener("click", PREV);

document.addEventListener("keydown", (e) => {
    if (e.code === "ArrowLeft" || e.code === "KeyA") NEXT();
    if (e.code === "ArrowRight" || e.code === "KeyD") PREV();
});

let dragged = false;

Draggable.create(".drag-proxy", {
    type: "x",
    trigger: ".boxes",
    onPress() {
        this.startOffset = targetPosition;
        dragged = false;
    },
    onDrag() {
        if (Math.abs(this.x - this.startX) > 5) dragged = true;
        moveTo(this.startOffset + (this.startX - this.x) * 0.001);
    },
    onDragEnd() {
        snapTo(targetPosition);
    },
    onRelease() {
        setTimeout(() => (dragged = false), 50);
    }
});

document.querySelector(".boxes").addEventListener("click", (e) => {
    const link = e.target.closest(".box a");
    if (!link) return;
    if (dragged) {
        e.preventDefault();
        return;
    }
    if (!link.getAttribute("href")) e.preventDefault();
});

gsap.set(".box", { display: "block" });
gsap.set(".controls button", { z: 200 });

(() => {
    const cards = document.querySelectorAll(".card");
    let card = null, cardImg = null;          // the card that is currently open
    const overlay = document.getElementById("overlay");
    const backdrop = document.getElementById("backdrop");
    const dialog = document.getElementById("dialog");
    const dialogImg = document.getElementById("dialogImg");
    const dialogTitle = document.getElementById("dialog-title");
    const dialogSub = document.getElementById("dialogSub");
    const body = document.getElementById("dialogBody");
    const desc = document.getElementById("dialogDesc");
    const closeBtn = document.getElementById("dialogClose");

    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const CARD_RADIUS = 12, DIALOG_RADIUS = 24, GAP = 32;
    let isOpen = false, tl = null;

    /* Final centred size of the dialog (measured, so it works for any content) */
    function measure() {
        const W = Math.min(500, innerWidth - GAP);
        gsap.set(dialog, { width: W, height: "auto", left: 0, top: 0, clearProps: "overflowY" });
        gsap.set(dialogImg, { clearProps: "height" });
        const H = Math.min(dialog.offsetHeight, innerHeight - GAP);
        return {
            W, H,
            imgH: dialogImg.offsetHeight,
            left: (innerWidth - W) / 2,
            top: (innerHeight - H) / 2
        };
    }

    async function open(clicked) {
        if (isOpen) return;
        isOpen = true;
        if (tl) tl.kill();

        // fill the shared dialog from the clicked card
        card = clicked;
        cardImg = card.querySelector(".card-img");
        dialogImg.src = cardImg.src;
        dialogImg.alt = cardImg.alt;
        dialogTitle.textContent = card.querySelector(".card-title").textContent;
        dialogSub.textContent = card.querySelector(".card-subtitle").textContent;
        desc.innerHTML = "";
        desc.append(card.querySelector(".card-desc").content.cloneNode(true));

        try { await dialogImg.decode(); } catch (e) { }

        const r = card.getBoundingClientRect();
        const ir = cardImg.getBoundingClientRect();

        overlay.hidden = false;
        document.documentElement.classList.add("dialog-open");
        document.body.classList.add("dialog-open");
        const f = measure();
        card.style.visibility = "hidden";

        tl = gsap.timeline({
            defaults: { ease: "power3.out" },
            onComplete: () => {
                gsap.set(dialog, { height: "auto", overflowY: "auto" });
                gsap.set(dialogImg, { height: "auto" });
                closeBtn.focus({ preventScroll: true });
            }
        });

        tl.fromTo(backdrop, { opacity: 0 }, { opacity: 1, duration: .3 }, 0)
            .fromTo(dialog,
                { left: r.left, top: r.top, width: r.width, height: r.height, borderRadius: CARD_RADIUS, overflowY: "hidden" },
                { left: f.left, top: f.top, width: f.W, height: f.H, borderRadius: DIALOG_RADIUS, duration: .5 }, 0)
            .fromTo(dialogImg, { height: ir.height }, { height: f.imgH, duration: .5 }, 0)
            .fromTo(body, { opacity: 0 }, { opacity: 1, duration: .3 }, .15)
            .fromTo(desc, { opacity: 0, scale: .8, y: 100 }, { opacity: 1, scale: 1, y: 0, duration: .45 }, .2)
            .fromTo(closeBtn, { opacity: 0, scale: .8 }, { opacity: 1, scale: 1, duration: .3 }, .3);

        if (reduce) tl.timeScale(100);
    }

    function close() {
        if (!isOpen) return;
        isOpen = false;
        if (tl) tl.kill();

        const r = card.getBoundingClientRect();   // re-measure: page may have scrolled
        const ir = cardImg.getBoundingClientRect();
        const d = dialog.getBoundingClientRect();

        // freeze current state as explicit numbers so we can tween from it
        gsap.set(dialog, { left: d.left, top: d.top, width: d.width, height: d.height, overflowY: "hidden" });
        gsap.set(dialogImg, { height: dialogImg.offsetHeight });

        tl = gsap.timeline({
            defaults: { ease: "power3.inOut" },
            onComplete: () => {
                overlay.hidden = true;
                document.documentElement.classList.remove("dialog-open");
                document.body.classList.remove("dialog-open");
                card.style.visibility = "";
                card.focus({ preventScroll: true });
            }
        });

        tl.to([body, closeBtn], { opacity: 0, duration: .15, ease: "power1.out" }, 0)
            .to(dialog, { left: r.left, top: r.top, width: r.width, height: r.height, borderRadius: CARD_RADIUS, duration: .4 }, 0)
            .to(dialogImg, { height: ir.height, duration: .4 }, 0)
            .to(backdrop, { opacity: 0, duration: .3 }, .1);

        if (reduce) tl.timeScale(100);
    }

    /* ---------- events ---------- */
    cards.forEach(c => {
        c.addEventListener("click", () => open(c));
        c.addEventListener("keydown", e => {
            if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(c); }
        });
    });
    closeBtn.addEventListener("click", close);
    const blockScroll = e => { if (!dialog.contains(e.target)) e.preventDefault(); };
    overlay.addEventListener("wheel", blockScroll, { passive: false });
    overlay.addEventListener("touchmove", blockScroll, { passive: false });

    /* keep the open dialog centred on resize */
    addEventListener("resize", () => {
        if (!isOpen || (tl && tl.isActive())) return;
        const W = Math.min(500, innerWidth - GAP);
        gsap.set(dialog, { width: W });
        gsap.set(dialog, { left: (innerWidth - W) / 2, top: (innerHeight - dialog.offsetHeight) / 2 });
    });
})();
(() => {
    const data = [
        {
            name: "Lorne Thomas", role: "CEO & Founder - Bluetroop.com",
            avatar: "ASSETS/IMAGES/lorne.webp",
            logo: '<img src="ASSETS/IMAGES/upwork-trans.webp" height="24" alt="Upwork">',
            quote: "Excellent work from a skilled and reliable developer. Communication was smooth and the custom development was spot-on. Highly recommended!"
        },
        {
            name: "Stacey Jacobs", role: "Project Manager - Totalrollforming",
            avatar: "ASSETS/IMAGES/stacey.webp",
            logo: '<img src="ASSETS/IMAGES/upwork-trans.webp" height="24" alt="Upwork">',
            quote: "Wonderful team! Infyras took over after a rough start and delivered everything on time with top-notch quality and great collaboration throughout."
        },
        {
            name: "Bhav Bains", role: "CEO - Fadeway Creatives",
            avatar: "ASSETS/IMAGES/bhav.webp",
            logo: '<img src="ASSETS/IMAGES/upwork-trans.webp" height="24" alt="Upwork">',
            quote: "Professional, punctual, and easy to communicate with. Highly recommended for any custom development needs!"
        },
        {
            name: "Stephen Peters", role: "CEO - SP Web Design",
            avatar: "ASSETS/IMAGES/stephen.webp",
            logo: '<img src="ASSETS/IMAGES/upwork-trans.webp" height="24" alt="Upwork">',
            quote: "Great web development team! They fixed what others couldn’t—quickly, clearly, and with no hidden costs. Highly recommended!"
        },
        {
            name: "Shelly Prasad", role: "CEO - E P Daycare",
            avatar: "ASSETS/IMAGES/shelly.webp",
            logo: '<img src="ASSETS/IMAGES/clutch.webp" height="24" alt="Upwork">',
            quote: "Super professional and easy to work with! They nailed exactly what we needed - our daycare website looks amazing, and parents love it. Highly recommended!"
        },
        {
            name: "Jasvir Kaur", role: "CEO - Harmony Homeopathy",
            avatar: "ASSETS/IMAGES/Fav_PNG.webp",
            logo: '<img src="ASSETS/IMAGES/search.webp" height="24" alt="Upwork">',
            quote: "I highly recommend Infyras. They were proactive from day one, built our homeopathy website, helped us with our domain, hosting, Google Business Profile, and SEO, and continue to bring us new clients."
        }
    ];

    const N = data.length;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

    const stage = document.getElementById("tStage");
    const logosEl = document.getElementById("tLogos");
    const quotesEl = document.getElementById("tQuotes");
    const avaEl = document.getElementById("tAvatars");
    const metasEl = document.getElementById("tMetas");

    /* ---------- build the DOM from the data ---------- */
    data.forEach((d, i) => {
        logosEl.insertAdjacentHTML("beforeend", `<div class="logo" data-i="${i}">${d.logo}</div>`);
        avaEl.insertAdjacentHTML("beforeend",
            `<div class="avatar" data-i="${i}">
       <img src="${d.avatar}" alt="${d.name}" draggable="false">
       <span class="ring"></span>
     </div>`);
        quotesEl.insertAdjacentHTML("beforeend", `<blockquote class="quote"><p>${d.quote}</p></blockquote>`);
        metasEl.insertAdjacentHTML("beforeend", `<div class="meta"><b>${d.name}</b><span>${d.role}</span></div>`);
    });

    const logos = [...logosEl.children];
    const avatars = [...avaEl.children];
    const rings = avatars.map(a => a.querySelector(".ring"));
    const quotes = [...quotesEl.children];
    const metas = [...metasEl.children];

    /* ---------- layout numbers (update on resize) ---------- */
    let LOGO_STEP = 260, AVA_STEP = 210;
    function measure() {
        const w = stage.clientWidth;
        LOGO_STEP = Math.min(260, w * 0.27);
        AVA_STEP = Math.min(210, w * 0.24);
    }
    measure();

    /* ---------- helpers ---------- */
    const state = { pos: 0 };            // float index, can grow forever (infinite loop)
    let active = -1;

    // piecewise-linear lookup: values at distance 0, 1, 2, 3 from the centre
    const lerp = (abs, v) => {
        const a = Math.min(abs, 3), k = Math.min(Math.floor(a), 2);
        return v[k] + (v[k + 1] - v[k]) * (a - k);
    };
    // shortest signed distance from the centre, wrapped to [-N/2, N/2)
    const wrapD = (i, pos) => {
        let d = (((i - pos) % N) + N) % N;
        return d >= N / 2 ? d - N : d;
    };

    /* ---------- active quote: cross-fade ---------- */
    function setActive(idx) {
        if (idx === active) return;
        const prev = active;
        active = idx;

        if (prev >= 0) {
            gsap.to([quotes[prev], metas[prev]], { opacity: 0, y: -14, duration: 0.3, ease: "power2.in", overwrite: true });
        }
        gsap.fromTo([quotes[idx], metas[idx]],
            { opacity: 0, y: 16 },
            { opacity: 1, y: 0, duration: 0.6, delay: prev >= 0 ? 0.18 : 0, ease: "power3.out", overwrite: true });
    }

    /* ---------- render: called on every frame of the movement ---------- */
    function render() {
        for (let i = 0; i < N; i++) {
            const d = wrapD(i, state.pos), abs = Math.abs(d);

            // logos: fade + blur + shrink as they leave the centre
            logos[i].style.transform =
                `translate(-50%,-50%) translate3d(${d * LOGO_STEP}px,0,0) scale(${lerp(abs, [1, .9, .85, .8])})`;
            logos[i].style.opacity = lerp(abs, [1, .32, .1, 0]);
            logos[i].style.filter = `blur(${lerp(abs, [0, 2.5, 5, 7])}px)`;

            // avatars: big + coloured in the centre, small + grey at the sides
            avatars[i].style.transform =
                `translate(-50%,-50%) translate3d(${d * AVA_STEP}px,0,0) scale(${lerp(abs, [1, .62, .5, .4])})`;
            avatars[i].style.opacity = lerp(abs, [1, .55, .15, 0]);
            avatars[i].style.filter = `grayscale(${Math.min(1, abs * 1.2)})`;
            rings[i].style.opacity = Math.max(0, 1 - abs * 1.4);
        }
        setActive(((Math.round(state.pos) % N) + N) % N);
    }

    /* ---------- movement ---------- */
    let timer;
    function schedule() {
        if (reduce) return;
        timer && timer.kill();
        timer = gsap.delayedCall(3.6, () => goTo(Math.round(state.pos) + 1, 1.1, "power3.inOut"));
    }
    function goTo(target, duration = 0.9, ease = "power3.out") {
        gsap.to(state, { pos: target, duration, ease, overwrite: true, onUpdate: render, onComplete: schedule });
    }

    /* ---------- drag (pointer events, works with mouse + touch) ---------- */
    let down = false, moved = false, startX = 0, startPos = 0, target = 0;
    let lastX = 0, lastT = 0, vel = 0, downEl = null;

    stage.addEventListener("pointerdown", e => {
        if (e.pointerType === "mouse" && e.button !== 0) return;
        down = true; moved = false;
        startX = lastX = e.clientX;
        lastT = performance.now(); vel = 0;
        startPos = target = state.pos;
        downEl = e.target.closest("[data-i]");
        timer && timer.kill();
        gsap.killTweensOf(state);
        stage.setPointerCapture(e.pointerId);
    });

    stage.addEventListener("pointermove", e => {
        if (!down) return;
        const dx = e.clientX - startX;
        if (!moved && Math.abs(dx) > 5) { moved = true; stage.classList.add("dragging"); }
        if (!moved) return;

        const now = performance.now();
        vel = 0.8 * vel + 0.2 * ((e.clientX - lastX) / Math.max(1, now - lastT));  // px per ms, smoothed
        lastX = e.clientX; lastT = now;

        target = startPos - dx / AVA_STEP;
        // small tween = the smooth "catch-up" feel while dragging
        gsap.to(state, { pos: target, duration: 0.35, ease: "power3.out", overwrite: true, onUpdate: render });
    });

    function release() {
        if (!down) return;
        down = false;
        stage.classList.remove("dragging");

        if (moved) {
            // fling: project forward with the release velocity, then snap to a whole index
            const projected = target - (vel * 220) / AVA_STEP;
            const snapped = Math.round(gsap.utils.clamp(target - 3, target + 3, projected));
            goTo(snapped, 1, "power3.out");
        } else if (downEl) {
            // plain click on a logo / avatar: go to it
            const i = +downEl.dataset.i;
            const delta = wrapD(i, state.pos);
            Math.abs(delta) > 0.4 ? goTo(Math.round(state.pos + delta), 1, "power3.inOut") : schedule();
        } else {
            schedule();
        }
    }
    stage.addEventListener("pointerup", release);
    stage.addEventListener("pointercancel", release);

    /* ---------- keyboard ---------- */
    stage.addEventListener("keydown", e => {
        if (e.key === "ArrowRight") { timer && timer.kill(); goTo(Math.round(state.pos) + 1, 0.9, "power3.inOut"); }
        if (e.key === "ArrowLeft") { timer && timer.kill(); goTo(Math.round(state.pos) - 1, 0.9, "power3.inOut"); }
    });

    /* ---------- resize ---------- */
    addEventListener("resize", () => { measure(); render(); });

    /* ---------- go ---------- */
    render();
    schedule();

})();


/* ---------- About section animation ---------- */
(() => {
    if (reduce) return;
    const sec = document.querySelector(".about-main-content");
    if (!sec) return;

    const at = (trigger, start = "top 80%") => ({ trigger, start, once: true });

    // eyebrow + heading
    gsap.timeline({ defaults: { ease: "power3.out" }, scrollTrigger: at(".content-head-about") })
        .from(".content-head-about .eyebrow", { y: 20, opacity: 0, duration: .6 })
        .from(".content-head-about h2", { y: 50, opacity: 0, duration: .9 }, "-=.3")
        // highlighted words "light up" after the heading lands
        .from(".content-head-about .highlight", { color: "#12141F", duration: .8, stagger: .25 }, "-=.2");

    // career table: title, then each row slides in with its logo popping
    const rows = gsap.utils.toArray(".wrapper-for-table");
    gsap.timeline({ defaults: { ease: "power3.out" }, scrollTrigger: at(".career-table", "top 82%") })
        .from(".title-career", { y: 20, opacity: 0, duration: .6 })
        .from(rows, { x: -40, opacity: 0, duration: .8, stagger: .14 }, "-=.3")
        .from(".oragnization-logo", { scale: 0, duration: .6, stagger: .14, ease: "back.out(2)" }, "<.1");

    // paragraphs on the right
    gsap.from(".right-side-main-content p", {
        y: 40, opacity: 0, duration: .9, stagger: .18, ease: "power3.out",
        scrollTrigger: at(".right-side-main-content", "top 85%")
    });
})();
/* ---------- About section animation ---------- */
(() => {
    if (reduce) return;
    const serviceSection = document.querySelector(".services-sections");
    if (!serviceSection) return;

    const atb = (trigger, start = "top 80%") => ({ trigger, start, once: true });

    // eyebrow + heading
    gsap.timeline({ defaults: { ease: "power3.out" }, scrollTrigger: atb(".parent-for-services") })
        .from(".parent-for-services .eyebrow", { y: 20, opacity: 0, duration: .6 })
        .from(".parent-for-services h2", { y: 50, opacity: 0, duration: .9 }, "-=.3")
        // highlighted words "light up" after the heading lands
        .from(".parent-for-services .highlight", { color: "#12141F", duration: .8, stagger: .25 }, "-=.2");


    // paragraphs on the right
    gsap.from(".grid .card", {
        y: 40, opacity: 0, duration: .9, stagger: .18, ease: "power3.out",
        scrollTrigger: atb(".wrapper-for-services", "top 50%")
    });
})();
(() => {
    if (reduce) return;
    const workSection = document.querySelector(".work-section");
    if (!workSection) return;

    const atw = (trigger, start = "top 80%") => ({ trigger, start, once: true });

    // eyebrow + heading
    gsap.timeline({ defaults: { ease: "power3.out" }, scrollTrigger: atw(".wrapper-for-work") })
        .from(".wrapper-for-work .eyebrow", { y: 20, opacity: 0, duration: .6 })
        .from(".wrapper-for-work h2", { y: 50, opacity: 0, duration: .9 }, "-=.3")
        // highlighted words "light up" after the heading lands
        .from(".wrapper-for-work .highlight", { color: "#12141F", duration: .8, stagger: .25 }, "-=.2");


})();
(() => {
    if (reduce) return;
    const testSection = document.querySelector(".testimonial-section");
    if (!testSection) return;

    const att = (trigger, start = "top 80%") => ({ trigger, start, once: true });

    // eyebrow + heading
    gsap.timeline({ defaults: { ease: "power3.out" }, scrollTrigger: att(".wrapper-for-testimonials") })
        .from(".wrapper-for-testimonials .eyebrow", { y: 20, opacity: 0, duration: .6 })
        .from(".wrapper-for-testimonials h2", { y: 50, opacity: 0, duration: .9 }, "-=.3")
        // highlighted words "light up" after the heading lands
        .from(".wrapper-for-testimonials .highlight", { color: "#12141F", duration: .8, stagger: .25 }, "-=.2");


})();


/* ---------- Dot grid that reacts to the mouse ---------- */
(() => {
    const canvas = document.getElementById("dotGrid");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    const SPACING = 44;                  // distance between dots (px)
    const RADIUS  = 130;                 // how far the mouse pushes dots (px)
    const PUSH    = 30;                  // max push distance (px)
    const DOT     = 1.1;                 // dot radius (px)
    const EASE    = 0.14;                // lower = floatier, higher = snappier
    const COLOR   = "rgba(0,0,0,0.28)";

    const mouse = { x: -9999, y: -9999 };
    let w, h, dots = [], running = false, idleSince = 0;

    function resize() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        w = innerWidth; h = innerHeight;
        canvas.width = w * dpr; canvas.height = h * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        const cols = Math.ceil(w / SPACING) + 1, rows = Math.ceil(h / SPACING) + 1;
        const offX = (w - (cols - 1) * SPACING) / 2, offY = (h - (rows - 1) * SPACING) / 2;
        dots = [];
        for (let r = 0; r < rows; r++)
            for (let c = 0; c < cols; c++)
                dots.push({ x: offX + c * SPACING, y: offY + r * SPACING, ox: 0, oy: 0 });
        draw();
    }

    function draw() {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = COLOR;
        ctx.beginPath();
        for (const d of dots) {
            ctx.moveTo(d.x + d.ox + DOT, d.y + d.oy);
            ctx.arc(d.x + d.ox, d.y + d.oy, DOT, 0, Math.PI * 2);
        }
        ctx.fill();
    }

    function tick() {
        let moving = false;
        for (const d of dots) {
            const dx = d.x - mouse.x, dy = d.y - mouse.y, dist = Math.hypot(dx, dy);
            let tx = 0, ty = 0;
            if (dist < RADIUS && dist > 0.01) {
                const f = Math.pow(1 - dist / RADIUS, 2) * PUSH;   // strongest near the cursor
                tx = (dx / dist) * f; ty = (dy / dist) * f;        // push away from it
            }
            d.ox += (tx - d.ox) * EASE;
            d.oy += (ty - d.oy) * EASE;
            if (Math.abs(d.ox) > 0.02 || Math.abs(d.oy) > 0.02) moving = true;
        }
        draw();
        // stop the loop when everything has settled (saves battery)
        if (!moving && performance.now() - idleSince > 300) { running = false; return; }
        requestAnimationFrame(tick);
    }

    function wake() {
        idleSince = performance.now();
        if (!running) { running = true; requestAnimationFrame(tick); }
    }

    addEventListener("resize", resize);
    resize();

    if (reduce) return;                  // reduced motion: static dots only

    addEventListener("pointermove", e => { mouse.x = e.clientX; mouse.y = e.clientY; wake(); });
    document.documentElement.addEventListener("pointerleave", () => { mouse.x = mouse.y = -9999; wake(); });
})();
