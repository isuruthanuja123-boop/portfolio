/*
 * Minimal interaction layer.
 *
 * The site intentionally has almost no interaction.
 * The goal is to keep it calm and cinematic.
 */

document.addEventListener("DOMContentLoaded", () => {

    const hero = document.querySelector(".hero");
    const background = document.querySelector(".background");

    /*
     * Very subtle mouse movement on desktop.
     * Disabled on touch devices.
     */

    const isTouchDevice =
        window.matchMedia("(pointer: coarse)").matches;

    if (!isTouchDevice) {

        hero.addEventListener("mousemove", (event) => {

            const x =
                (event.clientX / window.innerWidth - 0.5);

            const y =
                (event.clientY / window.innerHeight - 0.5);

            const moveX = x * 8;
            const moveY = y * 5;

            background.style.transform =
                `scale(1.05) translate(${moveX}px, ${moveY}px)`;
        });

        hero.addEventListener("mouseleave", () => {

            background.style.transform =
                "scale(1.05)";
        });
    }

});
