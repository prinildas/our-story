// ==========================================================================
// 1. TIMING CORE ENGINE
// ==========================================================================
// We dynamically generate a timestamp representing exactly 10 years ago from today
const START_DATE = new Date();
START_DATE.setDate(START_DATE.getDate() - 3652); 

function updateRelationshipClock() {
    const now = new Date();
    const difference = now - START_DATE;

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);

    // Render directly to UI
    document.getElementById("days").innerText = String(days).padStart(3, '0');
    document.getElementById("hours").innerText = String(hours).padStart(2, '0');
    document.getElementById("minutes").innerText = String(minutes).padStart(2, '0');
    document.getElementById("seconds").innerText = String(seconds).padStart(2, '0');
}
setInterval(updateRelationshipClock, 1000);
updateRelationshipClock();

// ==========================================================================
// 2. CANVAS CELEBRATION SHIMMER SYSTEM
// ==========================================================================
const canvas = document.getElementById("space-canvas");
const ctx = canvas.getContext("2d");

let fireworks = [];
let particles = [];
let stars = [];
let celebrateMode = false;

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

// Initialize twinkling stars background array
for (let i = 0; i < 60; i++) {
    stars.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        size: Math.random() * 2 + 0.5,
        alpha: Math.random(),
        speed: Math.random() * 0.02 + 0.005
    });
}

function launchFirework() {
    const startX = Math.random() * canvas.width;
    const startY = canvas.height;
    const targetX = Math.random() * canvas.width;
    const targetY = Math.random() * (canvas.height * 0.5);
    const speedY = (targetY - startY) / 60;
    const speedX = (targetX - startX) / 60;
    
    const colors = ['#ff2d55', '#ff3b30', '#ff9500', '#ffcc00', '#ff2d85'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];

    fireworks.push({ x: startX, y: startY, targetY: targetY, vx: speedX, vy: speedY, color: randomColor });
}

function explodeFirework(x, y, color) {
    const lovePalette = ['#ff2d55', '#ff3b30', '#ff9500', '#ffcc00', '#ff2d85'];
    const particleCount = 85; 
    
    for (let i = 0; i < particleCount; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 5 + 2; 
        const finalColor = lovePalette[Math.floor(Math.random() * lovePalette.length)];

        particles.push({
            x: x,
            y: y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            alpha: 1,
            size: Math.random() * 3.5 + 1.5, 
            color: finalColor
        });
    }
}

function renderLoop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    stars.forEach(star => {
        star.alpha += star.speed;
        if (star.alpha > 1 || star.alpha < 0) star.speed = -star.speed;
        ctx.fillStyle = `rgba(255, 255, 255, ${Math.abs(star.alpha) * 0.6})`;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fill();
    });

    if (celebrateMode) {
        if (Math.random() < 0.06) launchFirework();

        fireworks.forEach((fw, index) => {
            fw.y += fw.vy;
            fw.x += fw.vx;
            fw.vy += 0.05; 
            
            ctx.beginPath();
            ctx.arc(fw.x, fw.y, 3, 0, Math.PI * 2);
            ctx.fillStyle = fw.color;
            ctx.fill();

            if (fw.vy >= 0 || fw.y <= fw.targetY) {
                explodeFirework(fw.x, fw.y, fw.color);
                fireworks.splice(index, 1);
            }
        });

        particles.forEach((p, index) => {
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.06; 
            p.alpha -= 0.012;

            if (p.alpha <= 0) {
                particles.splice(index, 1);
            } else {
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fillStyle = p.color.replace('rgb', 'rgba').replace(')', `, ${p.alpha})`);
                ctx.shadowBlur = 6;
                ctx.shadowColor = p.color;
                ctx.fill();
                ctx.shadowBlur = 0;
            }
        });
    }
    requestAnimationFrame(renderLoop);
}
requestAnimationFrame(renderLoop);

// ==========================================================================
// 3. SECURE QUIZ VERIFICATION ENGINE
// ==========================================================================
const secretInput = document.getElementById("secret-input");
const secretBtn = document.getElementById("secret-btn");
const errorLog = document.getElementById("error-log");
const surpriseContainer = document.getElementById("surprise-container");

secretBtn.addEventListener("click", () => {
    const rawAnswer = secretInput.value.trim().toLowerCase();
    
    if (rawAnswer === "jurassic world") {
        errorLog.innerText = "";
        surpriseContainer.classList.remove("hidden");
        celebrateMode = true;
        
        for(let i=0; i<5; i++) {
            setTimeout(launchFirework, i * 200);
        }
    } else {
        errorLog.innerText = "❌ That's not the one! Try looking back at our first cinema date.";
        surpriseContainer.classList.add("hidden");
    }
});

// Allow hitting the "Enter" key inside the input box to submit
secretInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        secretBtn.click();
    }
});

// ==========================================================================
// 4. INTERACTIVE ENVELOPE HANDLE & MUSIC CONTROLLER
// ==========================================================================
const envelope = document.getElementById("love-envelope");
envelope.addEventListener("click", () => {
    envelope.classList.toggle("open");
});

const audio = document.getElementById("bg-music");
const audioBtn = document.getElementById("play-pause-btn");
const audioStatus = document.querySelector(".track-status");

audioBtn.addEventListener("click", () => {
    if (audio.paused) {
        audio.play().catch(err => console.log("Audio play deferred setup: ", err));
        audioBtn.innerText = "⏸";
        audioStatus.innerText = "Playing";
    } else {
        audio.pause();
        audioBtn.innerText = "▶";
        audioStatus.innerText = "Paused";
    }
});

// ==========================================================================
// 5. INTERSECTION OBSERVER SCROLL REVEAL SYSTEM
// ==========================================================================
const revealElements = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
        }
    });
}, { threshold: 0.15 });

revealElements.forEach(element => observer.observe(element));
