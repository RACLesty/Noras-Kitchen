
const canvas = document.getElementById("fireCanvas");
const ctx = canvas.getContext("2d");

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);

let particles = [];
let width;
let height;

function resizeCanvas() {
    width = window.innerWidth;
    height = window.innerHeight;

    canvas.width = width;
    canvas.height = height;
}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);

/* Fire Particle */

class Particle {

    constructor() {
        this.reset();
        this.life = Math.random();
    }

    reset() {
        this.x = Math.random() * width;
        this.y = height + Math.random() * 40;

        this.size = Math.random() * 5 + 1;
        this.speedY = Math.random() * 2.5 + 0.5;
        this.speedX = (Math.random() - 0.5) * 1.8;

        this.life = 1;
        this.decay = Math.random() * 0.005 + 0.002;

        this.hue = Math.random() * 40 + 5;
    }

    update() {
        this.y -= this.speedY;
        this.x += this.speedX;

        this.life -= this.decay;
        this.size *= 0.999;

        if (this.life <= 0 || this.y < 0) {
            this.reset();
        }
    }

    draw() {
        ctx.save();

        ctx.globalAlpha = Math.max(0, this.life);

        ctx.shadowBlur = 15;
        ctx.shadowColor = "orange";

        ctx.fillStyle =
            `hsl(${this.hue}, 100%, 55%)`;

        ctx.beginPath();

        ctx.arc(
            this.x,
            this.y,
            this.size,
            0,
            Math.PI * 2
        );

        ctx.fill();
        ctx.restore();
    }
}

/* Create Fire Particles */

const particleCount = width < 768 ? 70 : 140;

for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
}

/* Animated Fire Glow */

function drawFireGlow(time) {

    const flicker = 0.25 + Math.sin(time * 0.004) * 0.1;

    const gradient = ctx.createLinearGradient(
        0, height,
        0, height * 0.65
    );

    gradient.addColorStop(
        0, `rgba(255, 80, 0, ${flicker})`
    );

    gradient.addColorStop(
        0.5, "rgba(255, 40, 0, 0.08)"
    );

    gradient.addColorStop(
        1, "rgba(255, 0, 0, 0)"
    );

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);
}

/* Animation Loop */

function animate(time = 0) {

    ctx.clearRect(0, 0, width, height);

    if (!reducedMotion.matches) {

        drawFireGlow(time);

        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });
    }

    requestAnimationFrame(animate);
}

animate();
