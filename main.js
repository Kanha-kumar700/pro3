// ===== HOME PAGE =====

// Typing effect for the name line
(function () {
  const nameEl = document.querySelector('.name');
  if (!nameEl) return;

  const text = nameEl.textContent;
  nameEl.textContent = '';
  nameEl.style.opacity = '1';
  nameEl.style.animation = 'none';

  let i = 0;
  const type = () => {
    if (i < text.length) {
      nameEl.textContent += text[i++];
      setTimeout(type, 45);
    }
  };
  setTimeout(type, 900);
})();

// Blow out candles on click
document.querySelectorAll('.candle').forEach(candle => {
  candle.addEventListener('click', () => {
    const flame = candle.querySelector('.flame');
    if (flame) {
      flame.style.display = 'none';
      // small smoke puff
      const smoke = document.createElement('div');
      smoke.style.cssText = `
        position:absolute; top:-24px; left:50%;
        transform:translateX(-50%);
        width:8px; height:8px;
        background:rgba(255,255,255,0.6);
        border-radius:50%;
        animation:smokeUp 1s ease forwards;
      `;
      candle.appendChild(smoke);
      setTimeout(() => smoke.remove(), 1000);
    }
  });
});

// Inject smoke keyframe
const s = document.createElement('style');
s.textContent = `@keyframes smokeUp { to { transform:translateX(-50%) translateY(-30px); opacity:0; } }`;
document.head.appendChild(s);
