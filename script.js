gsap.registerPlugin(ScrollTrigger);



const tlm = gsap.timeline();

tlm.to(".loading", {
    position: "fixed",
    display: "flex"
});

tlm.to("#icon_dumble", {
    rotate: 720,
    duration: 3
}, "-=1");

tlm.to(".loading", {
    opacity: 0,
    display: "none"
});

tlm.to("#icon_dumble", {
    opacity: 0
}, "-=1");

tlm.to(".main", {
    opacity: 1,
    duration: 2
});

tlm.from(".nav_continer", {
    y: -200,
    duration: 1.5
}, "-=1.5");

tlm.from(".workut_hd", {
    x: -200,
    duration: 1.5
}, "-=1.5");

tlm.from(".nav_icon", {
    x: 200,
    duration: 1.5
}, "-=1.5");

tlm.from(".button", {
    y: 500,
    duration: 1.5
}, "-=1");

tlm.from(".lan_text_main", {
    opacity: 0,
    duration: 2
}, "-=1");

/* =========================
   SCROLL ANIMATIONS
========================= */

gsap.to(".span_1", {
    x: "-1000",
    scrollTrigger: {
        trigger: ".span_1",
        scrub: 2,
        start: "top bottom",
        end: "bottom top"
    }
});

gsap.to(".lets_start", {
    fontSize: "10vw",
    opacity: 0,
    marginTop: "80px",
    scrollTrigger: {
        trigger: ".lets_start",
        scrub: 1,
        start: "bottom center",
        end: "bottom top"
    }
});

gsap.from(".about_main_txt", {
    y: -100,
    opacity: 0,
    duration: 1,
    scrollTrigger: {
        trigger: ".about_us",
        start: "30% bottom"
    }
});

gsap.from(".partner_text_main_01", {
    y: 200,
    duration: 1,
    scrollTrigger: {
        trigger: ".partner_text"
    }
});

gsap.from(".partner_text_main_02", {
    y: 200,
    duration: 1,
    delay: 0.2,
    scrollTrigger: {
        trigger: ".partner_text"
    }
});

gsap.from(".partner_text_main_03", {
    y: 200,
    duration: 1,
    delay: 0.4,
    scrollTrigger: {
        trigger: ".partner_text"
    }
});

/* =========================
   NAVIGATION SCROLL (PURE JS)
========================= */

document.querySelectorAll(".nav_content a[data-target]").forEach(link => {
    link.addEventListener("click", () => {
        const id = link.getAttribute("data-target");
        const target = document.getElementById(id);
        if (!target) return;

        target.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    });
});

/* Hero button */
const heroBtn = document.getElementById("heroStartBtn");
if (heroBtn) {
    heroBtn.addEventListener("click", () => {
        document.getElementById("membership-id")
            .scrollIntoView({ behavior: "smooth" });
    });
}
