
/* ==========================================
   ROAMX — GOLD CINEMATIC AUDIO ENGINE
   NSITE 2K26 EXPO EDITION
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
    let masterGain = null;
    let musicGain = null;
    let musicStarted = false;
    let musicTimer = null;
    let musicStep = 0;

    const totalScenes = scenes.length;

    /* ======================================
       AUDIO INITIALIZATION
    ====================================== */

    function initializeAudio() {

        if (audioContext) return;

        const AudioEngine =
            window.AudioContext || window.webkitAudioContext;

        if (!AudioEngine) {
            console.warn("Web Audio is not supported.");
            return;
        }

        audioContext = new AudioEngine();

        masterGain = audioContext.createGain();
        masterGain.gain.value = 0;

        masterGain.connect(audioContext.destination);

        musicGain = audioContext.createGain();
        musicGain.gain.value = 0.65;

        musicGain.connect(masterGain);

    }

    function setVolume(value) {

        if (!masterGain || !audioContext) return;

        masterGain.gain.cancelScheduledValues(audioContext.currentTime);

        masterGain.gain.setTargetAtTime(
            value,
            audioContext.currentTime,
            0.12
        );

    }

    /* ======================================
       CINEMATIC BACKGROUND MUSIC
       ORIGINAL SYNTHESIZED TECH SOUNDTRACK
    ====================================== */

    function startBackgroundMusic() {

        if (!audioContext || musicStarted) return;

        musicStarted = true;

        const now = audioContext.currentTime;

        // Deep cinematic atmospheric foundation

        const droneFrequencies = [55, 82.41, 110, 164.81];

        droneFrequencies.forEach((frequency, index) => {

            const oscillator = audioContext.createOscillator();
            const gain = audioContext.createGain();

            oscillator.type = index === 1 ? "triangle" : "sine";

            oscillator.frequency.value = frequency;

            gain.gain.value = [0.12, 0.035, 0.055, 0.018][index];

            oscillator.connect(gain);
            gain.connect(musicGain);

            oscillator.start(now);

        });

        // Soft atmospheric shimmer

        const shimmer = audioContext.createOscillator();
        const shimmerGain = audioContext.createGain();

        shimmer.type = "sine";
        shimmer.frequency.value = 440;

        shimmerGain.gain.value = 0.012;

        shimmer.connect(shimmerGain);
        shimmerGain.connect(musicGain);

        shimmer.start();

        // Slow pulsing electronic atmosphere

        const lfo = audioContext.createOscillator();
        const lfoGain = audioContext.createGain();

        lfo.frequency.value = 0.12;
        lfoGain.gain.value = 0.025;

        lfo.connect(lfoGain);
        lfoGain.connect(shimmerGain.gain);

        lfo.start();

        // Cinematic electronic musical sequence

        const notes = [
            220, 261.63, 329.63, 392,
            329.63, 261.63, 293.66, 392,
            440, 392, 329.63, 261.63,
            220, 293.66, 349.23, 440
        ];

        function playMusicNote() {

            if (!soundEnabled || !audioContext) return;

            const frequency = notes[musicStep % notes.length];

            const oscillator = audioContext.createOscillator();
            const gain = audioContext.createGain();

            const time = audioContext.currentTime;

            oscillator.type = "sine";

            oscillator.frequency.setValueAtTime(
                frequency,
                time
            );

            gain.gain.setValueAtTime(0.001, time);

            gain.gain.exponentialRampToValueAtTime(
                0.022,
                time + 0.08
            );

            gain.gain.exponentialRampToValueAtTime(
                0.001,
                time + 0.58
            );

            oscillator.connect(gain);
            gain.connect(musicGain);

            oscillator.start(time);
            oscillator.stop(time + 0.62);

            musicStep++;

        }

        playMusicNote();

        musicTimer = setInterval(playMusicNote, 650);

    }

    /* ======================================
       SCI-FI SLICING / WHOOSH SOUND
    ====================================== */

    function playSliceSound() {

        if (!soundEnabled || !audioContext) return;

        const duration = 0.32;
        const sampleCount = Math.floor(
            audioContext.sampleRate * duration
        );

        const buffer = audioContext.createBuffer(
            1,
            sampleCount,
            audioContext.sampleRate
        );

        const data = buffer.getChannelData(0);

        for (let i = 0; i < sampleCount; i++) {

            const progress = i / sampleCount;

            const envelope = Math.sin(Math.PI * progress);

            data[i] = (Math.random() * 2 - 1) * envelope;

        }

        const source = audioContext.createBufferSource();
        const filter = audioContext.createBiquadFilter();
        const gain = audioContext.createGain();

        const now = audioContext.currentTime;

        source.buffer = buffer;

        filter.type = "bandpass";
        filter.frequency.setValueAtTime(4500, now);
        filter.frequency.exponentialRampToValueAtTime(
            700,
            now + duration
        );

        filter.Q.value = 0.7;

        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.11, now + 0.045);
        gain.gain.exponentialRampToValueAtTime(
            0.001,
            now + duration
        );

        source.connect(filter);
        filter.connect(gain);
        gain.connect(masterGain);

        source.start(now);
        source.stop(now + duration);

    }

    /* ======================================
       METALLIC CARD IMPACT
    ====================================== */

    function playImpact() {

        if (!soundEnabled || !audioContext) return;

        const now = audioContext.currentTime;

        const oscillator = audioContext.createOscillator();
        const gain = audioContext.createGain();

        oscillator.type = "triangle";

        oscillator.frequency.setValueAtTime(180, now);
        oscillator.frequency.exponentialRampToValueAtTime(
            65,
            now + 0.4
        );

        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.13, now + 0.015);
        gain.gain.exponentialRampToValueAtTime(
            0.001,
            now + 0.45
        );

        oscillator.connect(gain);
        gain.connect(masterGain);

        oscillator.start(now);
        oscillator.stop(now + 0.5);

    }

    /* ======================================
       DEEP FINAL REVEAL IMPACT
    ====================================== */

    function playFinalImpact() {

        if (!soundEnabled || !audioContext) return;

        const now = audioContext.currentTime;

        const oscillator = audioContext.createOscillator();
        const gain = audioContext.createGain();

        oscillator.type = "sine";

        oscillator.frequency.setValueAtTime(85, now);
        oscillator.frequency.exponentialRampToValueAtTime(
            32,
            now + 1.1
        );

        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.22, now + 0.04);
        gain.gain.exponentialRampToValueAtTime(
            0.001,
            now + 1.25
        );

        oscillator.connect(gain);
        gain.connect(masterGain);

        oscillator.start(now);
        oscillator.stop(now + 1.3);

    }

    /* ======================================
       SOUND CONTROL
    ====================================== */

    function updateSoundUI() {

        soundIcon.textContent = soundEnabled ? "♫" : "♪";

        soundText.textContent =
            soundEnabled ? "SOUND ON" : "SOUND OFF";

        soundToggle.setAttribute(
            "aria-label",
            soundEnabled ? "Mute sound" : "Enable sound"
        );

    }

    soundToggle.addEventListener("click", async () => {

        initializeAudio();

        if (!audioContext) return;

        if (audioContext.state === "suspended") {
            await audioContext.resume();
        }

        soundEnabled = !soundEnabled;

        if (soundEnabled) {

            setVolume(0.85);

            startBackgroundMusic();

            // Musical welcome confirmation
            playFinalImpact();

        } else {

            setVolume(0);

        }

        updateSoundUI();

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

                // Sharp cinematic slicing sound
                playSliceSound();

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

                // Impact when the card lands
                setTimeout(playImpact, 750);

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

        if (index === 6 && previousIndex !== 6) {
            playFinalImpact();
        }

        // Cinematic transition sound
        if (previousIndex !== index) {
            playSliceSound();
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
        "%cNSITE 2K26 | SOUND ENGINE INITIALIZED",
        "color:#e8d2a0;font-size:12px"
    );

});
