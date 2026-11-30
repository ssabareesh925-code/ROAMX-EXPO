
/* ==========================================
   ROAMX — GOLD CINEMATIC EXPERIENCE
   NSITE 2K26 EXPO EDITION
   ORIGINAL SOUNDTRACK INTEGRATION
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    const scenes = [...document.querySelectorAll(".scene")];

    const nextButton = document.getElementById("nextScene");
    const previousButton = document.getElementById("previousScene");
    const fullscreenButton = document.getElementById("fullscreenButton");

    const progressBar = document.getElementById("progressBar");

    const soundToggle = document.getElementById("soundToggle");
    const soundIcon = document.getElementById("soundIcon");
    const soundText = document.getElementById("soundText");

    // ORIGINAL DOWNLOADED SOUNDTRACK
    const roamxMusic = document.getElementById("roamxMusic");

    let currentScene = 0;
    let soundEnabled = false;

    const totalScenes = scenes.length;

    /* ======================================
       ORIGINAL SOUNDTRACK ENGINE
    ====================================== */

    function updateSoundUI() {

        soundIcon.textContent = soundEnabled ? "♫" : "♪";

        soundText.textContent =
            soundEnabled ? "SOUND ON" : "SOUND OFF";

        soundToggle.setAttribute(
            "aria-label",
            soundEnabled ? "Mute soundtrack" : "Enable soundtrack"
        );

    }

    if (roamxMusic) {

        roamxMusic.loop = true;
        roamxMusic.volume = 0.75;
        roamxMusic.preload = "auto";

        roamxMusic.addEventListener("error", () => {
            console.error(
                "ROAMX soundtrack could not load. Check roamx-theme.mp3."
            );
        });

    } else {

        console.error(
            "ROAMX soundtrack element missing. Add the audio element to index.html."
        );

    }

    soundToggle.addEventListener("click", async () => {

        if (!roamxMusic) return;

        if (!soundEnabled) {

            try {

                await roamxMusic.play();

                soundEnabled = true;
                updateSoundUI();

                console.log("ROAMX original soundtrack started.");

            } catch (error) {

                soundEnabled = false;
                updateSoundUI();

                console.error(
                    "Unable to play ROAMX soundtrack:",
                    error
                );

            }

        } else {

            roamxMusic.pause();

            soundEnabled = false;

            updateSoundUI();

            console.log("ROAMX soundtrack paused.");

        }

    });

    /* ======================================
       CINEMATIC FEATURE ENTRANCE
    ====================================== */

    function animateFeatures() {

        const cards = [
            ...document.querySelectorAll(".feature-card")
        ];

        cards.forEach((card, index) => {

            setTimeout(() => {

                card.animate([

                    {
                        opacity: 0,
                        transform:
                            `translate3d(${index % 2 === 0 ? -180 : 180}px,
                            -250px, -400px)
                            rotateX(65deg)
                            rotateZ(${index % 2 === 0 ? -65 : 65}deg)
                            scale(.3)`,
                        filter: "blur(15px)"
                    },

                    {
                        opacity: 1,
                        transform:
                            "translate3d(0,0,0) rotateX(0) rotateZ(0) scale(1)",
                        filter: "blur(0)"
                    }

                ], {

                    duration: 1150,
                    easing: "cubic-bezier(.16,1,.3,1)",
                    fill: "both"

                });

            }, index * 220);

        });

    }

    /* ======================================
       TEXT REVEAL ANIMATIONS
    ====================================== */

    function animateSceneText(scene) {

        const elements = scene.querySelectorAll(
            ".eyebrow, .cinematic-heading, .profile-name, " +
            ".college-title, .final-logo, .large-description"
        );

        elements.forEach((element, index) => {

            element.animate([

                {
                    opacity: 0,
                    transform: "translateY(25px)",
                    filter: "blur(8px)"
                },

                {
                    opacity: 1,
                    transform: "translateY(0)",
                    filter: "blur(0)"
                }

            ], {

                duration: 950,
                delay: index * 150,
                easing: "cubic-bezier(.16,1,.3,1)",
                fill: "both"

            });

        });

    }

    /* ======================================
       SCENE NAVIGATION
    ====================================== */

    function showScene(index) {

        if (index < 0 || index >= totalScenes) return;

        const previousIndex = currentScene;

        scenes.forEach(scene => {
            scene.classList.remove("active");
        });

        scenes[index].classList.add("active");

        currentScene = index;

        progressBar.style.width =
            `${((index + 1) / totalScenes) * 100}%`;

        scenes.forEach((scene, i) => {

            const counter = scene.querySelector(".scene-counter");

            if (counter) {
                counter.style.opacity = i === index ? "1" : "0";
            }

        });

        animateSceneText(scenes[index]);

        if (index === 2) {
            animateFeatures();
        }

    }

    function nextScene() {

        if (currentScene < totalScenes - 1) {
            showScene(currentScene + 1);
        }

    }

    function previousScene() {

        if (currentScene > 0) {
            showScene(currentScene - 1);
        }

    }

    nextButton.addEventListener("click", nextScene);
    previousButton.addEventListener("click", previousScene);

    /* ======================================
       INDIVIDUAL SCENE BUTTONS
    ====================================== */

    document.querySelectorAll("[data-next]").forEach(button => {

        button.addEventListener("click", () => {

            const target = button.getAttribute("data-next");

            const targetIndex = scenes.findIndex(
                scene => scene.id === target
            );

            if (targetIndex !== -1) {
                showScene(targetIndex);
            }

        });

    });

    /* ======================================
       KEYBOARD CONTROLS
    ====================================== */

    document.addEventListener("keydown", event => {

        if (
            event.target.matches("input, textarea") ||
            event.altKey ||
            event.ctrlKey ||
            event.metaKey
        ) return;

        switch (event.key) {

            case "ArrowRight":
            case " ":
            case "PageDown":
                event.preventDefault();
                nextScene();
                break;

            case "ArrowLeft":
            case "PageUp":
                event.preventDefault();
                previousScene();
                break;

            case "Home":
                showScene(0);
                break;

            case "End":
                showScene(totalScenes - 1);
                break;

            case "f":
            case "F":
                toggleFullscreen();
                break;

        }

    });

    /* ======================================
       FULLSCREEN CONTROL
    ====================================== */

    async function toggleFullscreen() {

        try {

            if (!document.fullscreenElement) {

                await document.documentElement.requestFullscreen();

            } else {

                await document.exitFullscreen();

            }

        } catch (error) {

            console.warn("Fullscreen unavailable:", error);

        }

    }

    fullscreenButton.addEventListener("click", toggleFullscreen);

    document.addEventListener("fullscreenchange", () => {

        fullscreenButton.textContent =
            document.fullscreenElement ? "×" : "⛶";

    });

    /* ======================================
       GOLDEN PARTICLE SYSTEM
    ====================================== */

    const canvas = document.getElementById("particleCanvas");
    const ctx = canvas.getContext("2d");

    let width = 0;
    let height = 0;

    let particles = [];

    const PARTICLE_COUNT = 125;

    function resizeCanvas() {

        const ratio = Math.min(
            window.devicePixelRatio || 1,
            2
        );

        width = window.innerWidth;
        height = window.innerHeight;

        canvas.width = width * ratio;
        canvas.height = height * ratio;

        canvas.style.width = width + "px";
        canvas.style.height = height + "px";

        ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

    }

    class Particle {

        constructor() {
            this.reset(true);
        }

        reset(initial = false) {

            this.x = Math.random() * width;

            this.y = initial
                ? Math.random() * height
                : height + 10;

            this.size = Math.random() * 2.1 + .3;

            this.speedY = Math.random() * .55 + .12;

            this.speedX = (Math.random() - .5) * .35;

            this.opacity = Math.random() * .65 + .15;

            this.phase = Math.random() * Math.PI * 2;

        }

        update() {

            this.y -= this.speedY;

            this.x += this.speedX + Math.sin(this.phase) * .15;

            this.phase += .012;

            if (this.y < -10) {
                this.reset();
            }

        }

        draw() {

            ctx.beginPath();

            ctx.arc(
                this.x,
                this.y,
                this.size,
                0,
                Math.PI * 2
            );

            ctx.fillStyle =
                `rgba(235,190,104,${this.opacity})`;

            ctx.shadowBlur = this.size * 7;
            ctx.shadowColor = "#d6ad55";

            ctx.fill();

            ctx.shadowBlur = 0;

        }

    }

    function createParticles() {

        particles = [];

        for (let i = 0; i < PARTICLE_COUNT; i++) {
            particles.push(new Particle());
        }

    }

    function animateParticles() {

        ctx.clearRect(0, 0, width, height);

        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });

        requestAnimationFrame(animateParticles);

    }

    window.addEventListener("resize", resizeCanvas);

    resizeCanvas();
    createParticles();
    animateParticles();

    /* ======================================
       START EXPERIENCE
    ====================================== */

    updateSoundUI();

    showScene(0);

    console.log(
        "%cROAMX — GOLD CINEMATIC EXPERIENCE",
        "color:#d6ad55;font-size:22px;font-weight:bold"
    );

    console.log(
        "%cNSITE 2K26 | ORIGINAL SOUNDTRACK READY",
        "color:#e8d2a0;font-size:12px"
    );

});
