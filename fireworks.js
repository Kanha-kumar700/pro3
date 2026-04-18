// ===== FIREWORKS =====
(function () {
  const canvas = document.getElementById('fireworks-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let particles = [];
  let animId = null;
  let running = false;

  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  class Particle {
    constructor(x, y, color) {
      this.x = x; this.y = y;
      this.color = color;
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 6 + 2;
      this.vx = Math.cos(angle) * speed;
      this.vy = Math.sin(angle) * speed;
      this.alpha = 1;
      this.decay = Math.random() * 0.015 + 0.01;
      this.radius = Math.random() * 3 + 1;
      this.gravity = 0.08;
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      this.vy += this.gravity;
      this.vx *= 0.99;
      this.alpha -= this.decay;
    }
    draw() {
      ctx.save();
      ctx.globalAlpha = Math.max(0, this.alpha);
      ctx.fillStyle = this.color;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  const colors = [
    '#f4a7b9','#ffe082','#ce93d8','#b2ebf2',
    '#ffb3c6','#e1bee7','#f9c6d0','#ffc8dd',
  ];

  function burst(x, y) {
    const color = colors[Math.floor(Math.random() * colors.length)];
    for (let i = 0; i < 80; i++) {
      particles.push(new Particle(x, y, color));
    }
  }

  function randomBurst() {
    const x = Math.random() * canvas.width;
    const y = Math.random() * canvas.height * 0.6;
    burst(x, y);
  }

  function loop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles = particles.filter(p => p.alpha > 0);
    particles.forEach(p => { p.update(); p.draw(); });
    animId = requestAnimationFrame(loop);
  }

  let burstInterval = null;

  function startFireworks() {
    if (running) return;
    running = true;
    loop();
    randomBurst();
    burstInterval = setInterval(randomBurst, 600);
    // Stop after 6 seconds
    setTimeout(stopFireworks, 6000);
  }

  function stopFireworks() {
    running = false;
    clearInterval(burstInterval);
    // Let remaining particles fade
    setTimeout(() => {
      cancelAnimationFrame(animId);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }, 3000);
  }

  const btn = document.getElementById('fireworks-btn');
  if (btn) {
    btn.addEventListener('click', () => {
      startFireworks();
      btn.disabled = true;
      setTimeout(() => { btn.disabled = false; }, 7000);
    });
  }

  // Auto-launch once on page load
  setTimeout(startFireworks, 800);
})();
