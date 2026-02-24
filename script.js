document.addEventListener("DOMContentLoaded", () => {
    const scenes = document.querySelectorAll('.scene');
    const startBtn = document.getElementById('startBtn');
    const music = document.getElementById('bgMusic');
    const canvas = document.getElementById('fireworks');
    const ctx = canvas.getContext('2d');
    let activeIdx = 0;

    const updateScenes = () => {
        scenes.forEach((scene, i) => {
            scene.classList.remove('active', 'exit');
            if (i === activeIdx) scene.classList.add('active');
            else if (i < activeIdx) scene.classList.add('exit');
        });
    };

    const nextStep = () => {
        if (activeIdx < scenes.length - 1) {
            activeIdx++;
            updateScenes();
            const delays = [0, 5000, 5000, 0]; 
            if (activeIdx < scenes.length - 1) setTimeout(nextStep, delays[activeIdx]);
            if (activeIdx === 3) startFireworks();
        }
    };

    startBtn.addEventListener('click', () => {
        music.play().catch(() => {});
        music.volume = 0.5;
        nextStep();
    });

    let particles = [];
    function resize() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
    window.addEventListener('resize', resize);
    resize();

    class Particle {
        constructor(x, y, color) {
            this.x = x; this.y = y;
            this.color = color;
            this.speed = Math.random() * 4 + 1;
            this.angle = Math.random() * Math.PI * 2;
            this.vx = Math.cos(this.angle) * this.speed;
            this.vy = Math.sin(this.angle) * this.speed;
            this.alpha = 1;
        }
        update() { this.x += this.vx; this.y += this.vy; this.vy += 0.04; this.alpha -= 0.01; }
        draw() {
            ctx.fillStyle = this.color.replace('1)', `${this.alpha})`);
            ctx.beginPath(); ctx.arc(this.x, this.y, 1.5, 0, Math.PI * 2); ctx.fill();
        }
    }

    function startFireworks() {
        const colors = ['rgba(255,215,0,1)', 'rgba(255,255,255,1)', 'rgba(197,160,89,1)'];
        setInterval(() => {
            if(activeIdx !== 3) return;
            const x = Math.random() * canvas.width;
            const y = Math.random() * canvas.height * 0.4;
            const color = colors[Math.floor(Math.random()*colors.length)];
            for(let i=0; i<60; i++) particles.push(new Particle(x, y, color));
        }, 700);
        animate();
    }

    function animate() {
        ctx.fillStyle = 'rgba(10, 10, 10, 0.15)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        particles.forEach((p, i) => {
            p.update(); p.draw();
            if (p.alpha <= 0) particles.splice(i, 1);
        });
        requestAnimationFrame(animate);
    }
});