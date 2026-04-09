// 3D Canvas Background Animation

const canvas = document.createElement('canvas');
canvas.id = 'bg-canvas';
canvas.style.position = 'fixed';
canvas.style.top = '0';
canvas.style.left = '0';
canvas.style.width = '100vw';
canvas.style.height = '100vh';
canvas.style.zIndex = '0';
canvas.style.pointerEvents = 'none';

// Replace the old bg-effects div with our canvas
const oldBg = document.querySelector('.bg-effects');
if (oldBg) {
    oldBg.parentNode.replaceChild(canvas, oldBg);
} else {
    document.body.prepend(canvas);
}

const ctx = canvas.getContext('2d');
let width, height;

function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

// Particle setup
const particles = [];
const particleCount = Math.min(Math.floor((window.innerWidth * window.innerHeight) / 15000), 100);

for (let i = 0; i < particleCount; i++) {
    particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.8,
        vy: (Math.random() - 0.5) * 0.8,
        radius: Math.random() * 2 + 1
    });
}

const connectionDistance = 150;

function animate() {
    requestAnimationFrame(animate);

    // Check theme dynamically
    const isLightMode = document.documentElement.classList.contains('light-mode');
    
    // Background clear with subtle gradient
    ctx.clearRect(0, 0, width, height);

    // Base colors
    const r = isLightMode ? 5 : 16;
    const g = isLightMode ? 150 : 185;
    const b = isLightMode ? 105 : 129;

    particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;

        // Bounce off edges smoothly
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        // Draw particle
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, 0.8)`;
        ctx.fill();

        // Add glow to particle
        ctx.shadowBlur = 10;
        ctx.shadowColor = `rgba(${r}, ${g}, ${b}, 1)`;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;
    });

    // Reset shadow for lines
    ctx.shadowBlur = 0;

    // Draw connections
    for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < connectionDistance) {
                const alpha = 1 - (dist / connectionDistance);
                ctx.beginPath();
                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(particles[j].x, particles[j].y);
                ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${alpha * 0.5})`;
                ctx.lineWidth = 1;
                ctx.stroke();
            }
        }
    }
}

animate();
