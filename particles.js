// ===== WAVY HEART BALLOONS — canvas based, instant on load =====
(function () {
  const container = document.getElementById('particles');
  if (!container) return;

  const canvas = document.createElement('canvas');
  canvas.style.cssText = `
    position: fixed;
    inset: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    z-index: 999;
  `;
  document.body.appendChild(canvas);

  // Remove the old div-based container (not needed anymore)
  container.style.display = 'none';

  const ctx = canvas.getContext('2d');

  const COLORS = [
    '#ff2d6f', '#ff6b9d', '#ff4081', '#e040fb',
    '#ff80ab', '#f50057', '#ce93d8', '#ff6ec7',
    '#ff1744', '#d500f9', '#ff69b4', '#ff85c2',
  ];

  let W, H;
  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  // ---- Heart drawing function ----
  function drawHeart(ctx, x, y, size, color, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha;

    // Heart path
    ctx.beginPath();
    ctx.moveTo(x, y + size * 0.3);
    // Left curve
    ctx.bezierCurveTo(
      x - size * 0.5, y - size * 0.1,
      x - size,       y + size * 0.3,
      x,              y + size
    );
    // Right curve
    ctx.bezierCurveTo(
      x + size,       y + size * 0.3,
      x + size * 0.5, y - size * 0.1,
      x,              y + size * 0.3
    );
    ctx.fillStyle = color;
    ctx.fill();

    // Shine
    ctx.beginPath();
    ctx.ellipse(
      x - size * 0.25, y + size * 0.15,
      size * 0.18, size * 0.1,
      -Math.PI / 4, 0, Math.PI * 2
    );
    ctx.fillStyle = 'rgba(255,255,255,0.35)';
    ctx.fill();

    // String
    ctx.beginPath();
    ctx.moveTo(x, y + size * 1.05);
    ctx.quadraticCurveTo(x + size * 0.3, y + size * 1.4, x, y + size * 1.8);
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.5;
    ctx.globalAlpha = alpha * 0.7;
    ctx.stroke();

    ctx.restore();
  }

  // ---- Balloon class ----
  class Balloon {
    constructor(immediate) {
      this.reset(immediate);
    }

    reset(immediate) {
      this.x      = Math.random() * W;
      this.size   = Math.random() * 22 + 18;       // 18–40px
      this.color  = COLORS[Math.floor(Math.random() * COLORS.length)];
      this.speed  = Math.random() * 0.8 + 0.6;     // px per frame
      this.waveAmp   = Math.random() * 40 + 20;    // wave width 20–60px
      this.waveFreq  = Math.random() * 0.02 + 0.015; // wave frequency
      this.waveOffset = Math.random() * Math.PI * 2; // random phase
      this.originX = this.x;
      this.alpha  = Math.random() * 0.4 + 0.6;     // 0.6–1.0 opacity

      if (immediate) {
        // Spread balloons across full screen height on load
        this.y = Math.random() * (H + 200) - 100;
      } else {
        this.y = H + 80;
      }
    }

    update() {
      this.y -= this.speed;
      // Sine wave horizontal movement
      this.x = this.originX + Math.sin(this.y * this.waveFreq + this.waveOffset) * this.waveAmp;
    }

    draw() {
      drawHeart(ctx, this.x, this.y, this.size, this.color, this.alpha);
    }

    isDone() {
      return this.y < -this.size * 2;
    }
  }

  // ---- Create initial balloons spread across screen immediately ----
  const balloons = [];
  const COUNT = 18;
  for (let i = 0; i < COUNT; i++) {
    balloons.push(new Balloon(true)); // true = spread immediately
  }

  // ---- Animation loop ----
  function loop() {
    ctx.clearRect(0, 0, W, H);

    for (let i = balloons.length - 1; i >= 0; i--) {
      balloons[i].update();
      balloons[i].draw();

      if (balloons[i].isDone()) {
        balloons[i].reset(false); // respawn from bottom
      }
    }

    requestAnimationFrame(loop);
  }

  loop(); // start immediately
})();
