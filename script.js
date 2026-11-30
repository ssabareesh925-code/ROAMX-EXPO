
/* ==========================================
   ROAMX — NSITE 2K26
   CINEMATIC EXPERIENCE ENGINE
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

    let currentScene = 0;
    let soundEnabled = false;
    let audioContext = null;

    const totalScenes = scenes.length;

    /* ======================================
       CINEMATIC SCENE NAVIGATION
    ====================================== */

    function showScene(index) {

        if (index < 0 || index >= totalScenes) return;

        scenes.forEach((scene, i) => {

            scene.classList.remove("active");

            if (i === index) {
                scene.classList.add("active");
            }

        });

        currentScene = index;

        progressBar.style.width =
            `${((currentScene + 1) / totalScenes) * 100}%`;

        document.querySelectorAll(".scene-counter").forEach(counter => {
            counter.style.opacity = "0";
        });

        const activeCounter =
            scenes[currentScene].querySelector(".scene-counter");

        if (activeCounter) {
            activeCounter.style.opacity = "1";
        }

        animateScene(currentScene);

        if (soundEnabled) {
            playTransitionSound();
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
       KEYBOARD NAVIGATION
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
                event.preventDefault();
                showScene(0);
                break;

            case "End":
                event.preventDefault();
                showScene(totalScenes - 1);
                break;

            case "f":
            case "F":
                toggleFullscreen();
                break;

            case "Escape":
                break;

        }

    });


    /* ======================================
       FULLSCREEN EXPERIENCE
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
       GOLDEN PARTICLE UNIVERSE
    ====================================== */

    const canvas = document.getElementById("particleCanvas");
    const ctx = canvas.getContext("2d");

    let width = 0;
    let height = 0;

    let particles = [];

    const PARTICLE_COUNT = 125;

    function resizeCanvas() {

        const ratio = Math.min(window.devicePixelRatio || 1, 2);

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

            this.twinkle = Math.random() * .025 + .005;

        }

        update() {

            this.y -= this.speedY;

            this.x += this.speedX + Math.sin(this.phase) * .15;

            this.phase += .012;

            this.opacity += Math.sin(this.phase) * this.twinkle;

            if (this.y < -10) {
                this.reset();
            }

        }

        draw() {

            const alpha = Math.max(
                .05,
                Math.min(.9, this.opacity)
            );

            ctx.beginPath();

            ctx.arc(
                this.x,
                this.y,
                this.size,
                0,
                Math.PI * 2
            );

            ctx.fillStyle = `rgba(235, 190, 104, ${alpha})`;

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
       FEATURE CARD CINEMATIC ENTRANCE
    ====================================== */

    function animateScene(index) {

        if (index !== 2) return;

        const cards = document.querySelectorAll(".feature-card");

        cards.forEach((card, i) => {

            card.animate([

                {
                    opacity: 0,
                    transform:
                        `translate3d(${i % 2 === 0 ? -180 : 180}px,
                        -220px, -350px) rotateX(65deg) rotateZ(${i % 2 === 0 ? -45 : 45}deg) scale(.4)`,
                    filter: "blur(12px)"
                },

                {
                    opacity: 1,
                    transform:
                        "translate3d(0,0,0) rotateX(0deg) rotateZ(0deg) scale(1)",
                    filter: "blur(0px)"
                }

            ], {

                duration: 1150 + i * 160,

                delay: i * 130,

                easing: "cubic-bezier(.16,1,.3,1)",

                fill: "both"

            });

        });

    }


    /* ======================================
       CINEMATIC SOUND ENGINE
       ORIGINAL SYNTHESIZED SOUND EFFECTS
    ====================================== */

    function initializeAudio() {

        if (audioContext) return;

        const AudioEngine =
            window.AudioContext || window.webkitAudioContext;

        if (!AudioEngine) return;

        audioContext = new AudioEngine();

    }

    function playTone(
        frequency,
        duration,
        volume = .08,
        type = "sine",
        delay = 0
    ) {

        if (!soundEnabled || !audioContext) return;

        const oscillator = audioContext.createOscillator();

        const gain = audioContext.createGain();

        oscillator.type = type;

        oscillator.frequency.setValueAtTime(
            frequency,
            audioContext.currentTime + delay
        );

        gain.gain.setValueAtTime(
            .001,
            audioContext.currentTime + delay
        );

        gain.gain.exponentialRampToValueAtTime(
            volume,
            audioContext.currentTime + delay + .08
        );

        gain.gain.exponentialRampToValueAtTime(
            .001,
            audioContext.currentTime + delay + duration
        );

        oscillator.connect(gain);

        gain.connect(audioContext.destination);

        oscillator.start(audioContext.currentTime + delay);

        oscillator.stop(
            audioContext.currentTime + delay + duration + .1
        );

    }

    function playTransitionSound() {

        playTone(110, .7, .07, "sine");
        playTone(220, .6, .035, "triangle", .05);
        playTone(440, .35, .025, "sine", .12);

    }

    function playWelcomeSound() {

        playTone(65, 1.5, .11, "sine");
        playTone(130, 1.2, .06, "triangle", .1);
        playTone(196, 1, .04, "sine", .3);
        playTone(392, .8, .035, "triangle", .6);

    }

    function updateSoundUI() {

        soundIcon.textContent = soundEnabled ? "♫" : "♪";

        soundText.textContent =
            soundEnabled ? "SOUND ON" : "SOUND OFF";

    }

    soundToggle.addEventListener("click", async () => {

        initializeAudio();

        if (!audioContext) return;

        if (audioContext.state === "suspended") {
            await audioContext.resume();
        }

        soundEnabled = !soundEnabled;

        updateSoundUI();

        if (soundEnabled) {
            playWelcomeSound();
        }

    });


    /* ======================================
       SCENE-SPECIFIC REVEALS
    ====================================== */

    const sceneObservers = new MutationObserver(() => {

        const active = scenes[currentScene];

        if (!active) return;

        const elements = active.querySelectorAll(
            ".eyebrow, .cinematic-heading, .profile-name, .college-title, .final-logo, .large-description"
        );

        elements.forEach((element, index) => {

            element.animate([

                {
                    opacity: 0,
                    transform: "translateY(22px)",
                    filter: "blur(7px)"
                },

                {
                    opacity: 1,
                    transform: "translateY(0)",
                    filter: "blur(0)"
                }

            ], {

                duration: 900,
                delay: index * 130,
                easing: "cubic-bezier(.16,1,.3,1)",
                fill: "both"

            });

        });

    });

    scenes.forEach(scene => {

        sceneObservers.observe(scene, {
            attributes: true,
            attributeFilter: ["class"]
        });

    });


    /* ======================================
       INITIALIZE EXPERIENCE
    ====================================== */

    showScene(0);

    updateSoundUI();

    console.log(
        "%cROAMX — NSITE 2K26",
        "color:#d6ad55;font-size:24px;font-weight:bold;"
    );

    console.log(
        "%cTHE GOLDEN EXPO EXPERIENCE",
        "color:#e8d2a0;font-size:13px;"
    );

});
