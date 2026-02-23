/* ==========================================
   PARTICLES & EFFECTS JS
   Confetti, Fireworks, Stars, Particles
   ========================================== */

// ==========================================
// CONFETTI SYSTEM
// ==========================================

class ConfettiParticle {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.size = Math.random() * 8 + 4;
        this.speedX = Math.random() * 4 - 2;
        this.speedY = Math.random() * -8 - 2;
        this.color = this.randomColor();
        this.rotation = Math.random() * 360;
        this.rotationSpeed = Math.random() * 10 - 5;
        this.gravity = 0.3;
        this.opacity = 1;
        this.shape = Math.random() > 0.5 ? 'rect' : 'circle';
    }
    
    randomColor() {
        const colors = ['#FFD700', '#FF6B9D', '#FF8C42', '#9D4EDD', '#4CC9F0'];
        return colors[Math.floor(Math.random() * colors.length)];
    }
    
    update() {
        this.speedY += this.gravity;
        this.x += this.speedX;
        this.y += this.speedY;
        this.rotation += this.rotationSpeed;
        this.opacity -= 0.005;
    }
    
    draw(ctx) {
        ctx.save();
        ctx.globalAlpha = this.opacity;
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation * Math.PI / 180);
        
        ctx.fillStyle = this.color;
        
        if (this.shape === 'rect') {
            ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
        } else {
            ctx.beginPath();
            ctx.arc(0, 0, this.size / 2, 0, Math.PI * 2);
            ctx.fill();
        }
        
        ctx.restore();
    }
    
    isOffScreen(height) {
        return this.y > height + 50 || this.opacity <= 0;
    }
}

let confettiParticles = [];
let confettiAnimationId = null;

function startConfetti() {
    const canvas = document.getElementById('confettiCanvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    // Create initial burst
    for (let i = 0; i < 100; i++) {
        const x = Math.random() * canvas.width;
        const y = -50;
        confettiParticles.push(new ConfettiParticle(x, y));
    }
    
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        confettiParticles.forEach((particle, index) => {
            particle.update();
            particle.draw(ctx);
            
            if (particle.isOffScreen(canvas.height)) {
                confettiParticles.splice(index, 1);
            }
        });
        
        // Add new particles occasionally
        if (Math.random() < 0.1 && confettiParticles.length < 150) {
            const x = Math.random() * canvas.width;
            confettiParticles.push(new ConfettiParticle(x, -50));
        }
        
        confettiAnimationId = requestAnimationFrame(animate);
    }
    
    animate();
    
    // Stop after 10 seconds
    setTimeout(() => {
        if (confettiAnimationId) {
            cancelAnimationFrame(confettiAnimationId);
        }
    }, 10000);
}

function createConfettiBurst(x, y, count) {
    const canvas = document.getElementById('confettiBurstCanvas') || 
                   document.getElementById('confettiCanvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const particles = [];
    
    for (let i = 0; i < count; i++) {
        particles.push(new ConfettiParticle(x, y));
    }
    
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        let allDone = true;
        particles.forEach(particle => {
            particle.update();
            particle.draw(ctx);
            
            if (!particle.isOffScreen(canvas.height)) {
                allDone = false;
            }
        });
        
        if (!allDone) {
            requestAnimationFrame(animate);
        }
    }
    
    animate();
}

// Export for global use
window.startConfetti = startConfetti;
window.createConfettiBurst = createConfettiBurst;

// ==========================================
// FIREWORKS SYSTEM
// ==========================================

class Firework {
    constructor(x, y, targetX, targetY) {
        this.x = x;
        this.y = y;
        this.targetX = targetX;
        this.targetY = targetY;
        this.distanceToTarget = this.calculateDistance(x, y, targetX, targetY);
        this.distanceTraveled = 0;
        this.trail = [];
        this.trailLength = 10;
        this.color = this.randomColor();
        
        const angle = Math.atan2(targetY - y, targetX - x);
        this.speed = 3;
        this.vx = Math.cos(angle) * this.speed;
        this.vy = Math.sin(angle) * this.speed;
    }
    
    randomColor() {
        const colors = ['#FFD700', '#FF6B9D', '#FF8C42', '#9D4EDD', '#4CC9F0', '#FF1744'];
        return colors[Math.floor(Math.random() * colors.length)];
    }
    
    calculateDistance(x1, y1, x2, y2) {
        return Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));
    }
    
    update() {
        // Store trail
        this.trail.push({ x: this.x, y: this.y });
        if (this.trail.length > this.trailLength) {
            this.trail.shift();
        }
        
        // Move
        this.x += this.vx;
        this.y += this.vy;
        
        this.distanceTraveled = this.calculateDistance(
            this.x, this.y, 
            this.x - this.vx, this.y - this.vy
        );
    }
    
    draw(ctx) {
        ctx.beginPath();
        ctx.moveTo(this.trail[0]?.x || this.x, this.trail[0]?.y || this.y);
        
        this.trail.forEach(point => {
            ctx.lineTo(point.x, point.y);
        });
        
        ctx.strokeStyle = this.color;
        ctx.lineWidth = 3;
        ctx.stroke();
        
        // Draw head
        ctx.beginPath();
        ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
    }
    
    hasReachedTarget() {
        return this.distanceTraveled >= this.distanceToTarget;
    }
}

class Particle {
    constructor(x, y, color) {
        this.x = x;
        this.y = y;
        this.color = color;
        
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 5 + 2;
        this.vx = Math.cos(angle) * speed;
        this.vy = Math.sin(angle) * speed;
        
        this.gravity = 0.05;
        this.friction = 0.98;
        this.opacity = 1;
        this.size = Math.random() * 3 + 1;
    }
    
    update() {
        this.vy += this.gravity;
        this.vx *= this.friction;
        this.vy *= this.friction;
        
        this.x += this.vx;
        this.y += this.vy;
        
        this.opacity -= 0.015;
    }
    
    draw(ctx) {
        ctx.save();
        ctx.globalAlpha = this.opacity;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
        ctx.restore();
    }
    
    isDead() {
        return this.opacity <= 0;
    }
}

let fireworks = [];
let particles = [];
let fireworksAnimationId = null;

function startFireworks() {
    const canvas = document.getElementById('fireworksCanvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    function launchFirework() {
        const startX = Math.random() * canvas.width;
        const startY = canvas.height;
        const targetX = Math.random() * canvas.width;
        const targetY = Math.random() * (canvas.height * 0.6);
        
        fireworks.push(new Firework(startX, startY, targetX, targetY));
    }
    
    function animate() {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // Update and draw fireworks
        fireworks.forEach((firework, index) => {
            firework.update();
            firework.draw(ctx);
            
            if (firework.hasReachedTarget()) {
                fireworks.splice(index, 1);
                
                // Create explosion
                for (let i = 0; i < 50; i++) {
                    particles.push(new Particle(firework.x, firework.y, firework.color));
                }
            }
        });
        
        // Update and draw particles
        particles.forEach((particle, index) => {
            particle.update();
            particle.draw(ctx);
            
            if (particle.isDead()) {
                particles.splice(index, 1);
            }
        });
        
        fireworksAnimationId = requestAnimationFrame(animate);
    }
    
    // Launch fireworks periodically
    const launchInterval = setInterval(() => {
        launchFirework();
    }, 800);
    
    animate();
    
    // Store interval ID for cleanup
    canvas.dataset.launchInterval = launchInterval;
}

function stopFireworks() {
    if (fireworksAnimationId) {
        cancelAnimationFrame(fireworksAnimationId);
    }
    
    const canvas = document.getElementById('fireworksCanvas');
    if (canvas && canvas.dataset.launchInterval) {
        clearInterval(parseInt(canvas.dataset.launchInterval));
    }
    
    fireworks = [];
    particles = [];
}

window.startFireworks = startFireworks;
window.stopFireworks = stopFireworks;

// ==========================================
// STARS SYSTEM
// ==========================================

function createStars(container, count) {
    if (!container) return;
    
    for (let i = 0; i < count; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.style.cssText = `
            position: absolute;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            width: ${Math.random() * 3 + 1}px;
            height: ${Math.random() * 3 + 1}px;
            background: white;
            border-radius: 50%;
            animation: twinkle ${2 + Math.random() * 2}s infinite;
            animation-delay: ${Math.random() * 3}s;
        `;
        container.appendChild(star);
    }
}

window.createStars = createStars;

// ==========================================
// SPARKLES SYSTEM
// ==========================================

function createSparkle(x, y) {
    const sparkle = document.createElement('div');
    sparkle.className = 'sparkle';
    sparkle.style.cssText = `
        position: fixed;
        left: ${x}px;
        top: ${y}px;
        width: 10px;
        height: 10px;
        background: radial-gradient(circle, #FFD700, transparent);
        border-radius: 50%;
        pointer-events: none;
        z-index: 10000;
        animation: sparkle 1s ease-out forwards;
    `;
    
    document.body.appendChild(sparkle);
    setTimeout(() => sparkle.remove(), 1000);
}

window.createSparkle = createSparkle;

// ==========================================
// FLOATING HEARTS
// ==========================================

function createFloatingHearts(count = 10) {
    const hearts = ['❤️', '💕', '💖', '💗', '💓', '💝'];
    
    for (let i = 0; i < count; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
            heart.style.cssText = `
                position: fixed;
                left: ${Math.random() * 100}%;
                bottom: -50px;
                font-size: ${Math.random() * 20 + 20}px;
                pointer-events: none;
                z-index: 1000;
                animation: floatUp ${5 + Math.random() * 3}s linear forwards;
            `;
            
            document.body.appendChild(heart);
            setTimeout(() => heart.remove(), 8000);
        }, i * 500);
    }
}

// Add CSS for floating hearts
const style = document.createElement('style');
style.textContent = `
    @keyframes floatUp {
        0% {
            bottom: -50px;
            opacity: 0;
            transform: translateX(0) rotate(0deg);
        }
        10% {
            opacity: 1;
        }
        90% {
            opacity: 0.5;
        }
        100% {
            bottom: 110%;
            opacity: 0;
            transform: translateX(${Math.random() * 100 - 50}px) rotate(360deg);
        }
    }
`;
document.head.appendChild(style);

window.createFloatingHearts = createFloatingHearts;

// ==========================================
// RIBBON EFFECTS
// ==========================================

function createRibbonEffect(element) {
    const rect = element.getBoundingClientRect();
    const particles = [];
    
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: fixed;
            left: ${rect.left + rect.width / 2}px;
            top: ${rect.top + rect.height / 2}px;
            width: 5px;
            height: 15px;
            background: ${Math.random() > 0.5 ? '#FF6B9D' : '#FFD700'};
            pointer-events: none;
            z-index: 10000;
        `;
        
        const angle = (Math.PI * 2 * i) / 20;
        const distance = 100 + Math.random() * 50;
        const tx = Math.cos(angle) * distance;
        const ty = Math.sin(angle) * distance;
        
        particle.animate([
            { transform: 'translate(0, 0) rotate(0deg)', opacity: 1 },
            { transform: `translate(${tx}px, ${ty}px) rotate(${Math.random() * 720}deg)`, opacity: 0 }
        ], {
            duration: 1000,
            easing: 'ease-out'
        });
        
        document.body.appendChild(particle);
        setTimeout(() => particle.remove(), 1000);
    }
}

window.createRibbonEffect = createRibbonEffect;

// ==========================================
// INITIALIZATION
// ==========================================

console.log('✨ Particles & Effects System Loaded');

// Handle window resize
window.addEventListener('resize', () => {
    const confettiCanvas = document.getElementById('confettiCanvas');
    const fireworksCanvas = document.getElementById('fireworksCanvas');
    
    if (confettiCanvas) {
        confettiCanvas.width = window.innerWidth;
        confettiCanvas.height = window.innerHeight;
    }
    
    if (fireworksCanvas) {
        fireworksCanvas.width = window.innerWidth;
        fireworksCanvas.height = window.innerHeight;
    }
});
