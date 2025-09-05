// Hero Image Animation
gsap.from(".hero_imgage img", {
    duration: 1.5,     // animation ka time
    x: -200,           // left se aayega
    opacity: 0,        // start invisible
    ease: "power3.out" // smooth effect
});

// Hero Content Animation
gsap.from(".hero_content", {
    duration: 1.5,
    x: 200,          // right se aayega
    opacity: 0,
    delay: 0.5,      // thoda late start
    ease: "power3.out"
});

gsap.from(".explore_btn", {
    duration: 1,
    scale: 0,
    delay: 1.2,
    ease: "bounce.out"
});

gsap.from(" .divider .menu .tag",
    {
        opacity:0,
    delay:1,
    duration:1,
    scrollTrigger:".gallery h1 span"
    }
)
// Hero Image Click Rotation
let heroImg = document.querySelector(".hero_imgage img");

heroImg.addEventListener("click", () => {
    gsap.to(heroImg, {
        rotation: 360,    // full round
        duration: 1.5,    // kitne sec me ghoome
        ease: "power2.inOut", // smooth rotate
        onComplete: () => {
            gsap.set(heroImg, { rotation: 0 }); // wapas 0° pe reset ho jaye
        }
    });
});
