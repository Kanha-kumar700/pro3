// ===== SECRET PAGE =====
const SECRET_CODE  = '3027186';
const MAX_ATTEMPTS = 5;
let attempts = 0;

// All secret images from img2 folder
const secretImages = [
  
  { src: 'WhatsApp Image 2026-04-18 at 12.53.40 AM.jpeg',     caption: '🌸 So beautiful' },
  { src: 'WhatsApp Image 2026-04-18 at 12.53.41 AM (1).jpeg', caption: '💫 My world' },
  { src: 'WhatsApp Image 2026-04-18 at 12.53.41 AM.jpeg',     caption: '🌺 Chuzi 💕' },
  { src: 'WhatsApp Image 2026-04-18 at 12.53.42 AM (1).jpeg', caption: '☀️ Sunshine' },
  { src: 'WhatsApp Image 2026-04-18 at 12.53.42 AM (2).jpeg', caption: '🎀 Just for you' },
  { src: 'WhatsApp Image 2026-04-18 at 12.53.42 AM (4).jpeg', caption: '💌 Secret moment' },
  { src: 'WhatsApp Image 2026-04-18 at 12.53.42 AM.jpeg',     caption: '🌹 My love' },
  { src: 'WhatsApp Image 2026-04-18 at 12.53.43 AM (1).jpeg', caption: '💖 Happy 20th' },
  { src: 'WhatsApp Image 2026-04-18 at 12.53.43 AM (2).jpeg', caption: '🎉 ye nazare' },
  { src: 'WhatsApp Image 2026-04-18 at 12.53.43 AM.jpeg',     caption: '✨ Forever mine' },
  { src: 'WhatsApp Image 2026-04-18 at 12.53.45 AM (1).jpeg', caption: '💫 My everything' },
  { src: 'WhatsApp Image 2026-04-18 at 12.53.45 AM.jpeg',     caption: '🎂 20 & stunning' },
];

const secretInput     = document.getElementById('secret-input');
const secretBtn       = document.getElementById('secret-btn');
const errorMsg        = document.getElementById('error-msg');
const attemptsMsg     = document.getElementById('attempts-msg');
const lockWrapper     = document.getElementById('lock-wrapper');
const unlockedWrapper = document.getElementById('unlocked-wrapper');
const lockIcon        = document.getElementById('lock-icon');
const cardsGrid       = document.getElementById('secret-cards-grid');

secretBtn.addEventListener('click', checkCode);
secretInput.addEventListener('keydown', e => {
  if (e.key === 'Enter') checkCode();
});

function checkCode() {
  const val = secretInput.value.trim();

  if (val === SECRET_CODE) {
    errorMsg.classList.add('hidden');
    attemptsMsg.textContent = '';
    lockIcon.style.animation = 'unlockPop 0.6s ease forwards';
    lockIcon.textContent = '🔓';

    setTimeout(() => {
      lockWrapper.classList.add('hidden');
      buildCards();
      unlockedWrapper.classList.remove('hidden');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      const fwBtn = document.getElementById('fireworks-btn');
      if (fwBtn) fwBtn.click();
    }, 700);

  } else {
    attempts++;
    secretInput.value = '';
    errorMsg.classList.remove('hidden');

    secretInput.classList.add('shake');
    setTimeout(() => secretInput.classList.remove('shake'), 500);

    lockIcon.style.animation = 'none';
    lockIcon.offsetHeight;
    lockIcon.style.animation = 'shake 0.4s ease';
    setTimeout(() => lockIcon.style.animation = 'float 2.5s ease-in-out infinite', 500);

    const remaining = MAX_ATTEMPTS - attempts;
    if (remaining > 0) {
      attemptsMsg.textContent = `${remaining} attempt${remaining > 1 ? 's' : ''} left 💭`;
    } else {
      attemptsMsg.textContent = "Too many wrong tries... but I know you'll figure it out 💖";
      attempts = 0;
    }
  }
}

function buildCards() {
  cardsGrid.innerHTML = '';
  secretImages.forEach((img, idx) => {
    const card = document.createElement('div');
    card.className = 'secret-card';
    card.style.animationDelay = (idx * 0.08) + 's';
    card.innerHTML = `
      <div class="secret-card-img-wrap">
        <img src="${img.src}" alt="${img.caption}" loading="lazy" />
        <div class="secret-card-overlay"><span>${img.caption}</span></div>
      </div>
      <p class="secret-card-caption">${img.caption}</p>
    `;
    card.addEventListener('click', () => openLightbox(idx));
    cardsGrid.appendChild(card);
  });
}

// ---- Lightbox ----
let currentLbIdx = 0;

function openLightbox(idx) {
  currentLbIdx = idx;
  document.getElementById('slb-img').src = secretImages[idx].src;
  document.getElementById('slb-caption').textContent = secretImages[idx].caption;
  document.getElementById('secret-lightbox').classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

document.addEventListener('DOMContentLoaded', () => {
  // Inject lightbox
  const lb = document.createElement('div');
  lb.id = 'secret-lightbox';
  lb.className = 'secret-lightbox hidden';
  lb.innerHTML = `
    <button class="slb-close" id="slb-close">✕</button>
    <button class="slb-arrow slb-prev" id="slb-prev">‹</button>
    <img id="slb-img" src="" alt="" />
    <p id="slb-caption" class="slb-caption"></p>
    <button class="slb-arrow slb-next" id="slb-next">›</button>
  `;
  document.body.appendChild(lb);

  const closeLb = () => { lb.classList.add('hidden'); document.body.style.overflow = ''; };

  document.getElementById('slb-close').addEventListener('click', closeLb);
  lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });

  document.getElementById('slb-prev').addEventListener('click', () => {
    currentLbIdx = (currentLbIdx - 1 + secretImages.length) % secretImages.length;
    document.getElementById('slb-img').src = secretImages[currentLbIdx].src;
    document.getElementById('slb-caption').textContent = secretImages[currentLbIdx].caption;
  });
  document.getElementById('slb-next').addEventListener('click', () => {
    currentLbIdx = (currentLbIdx + 1) % secretImages.length;
    document.getElementById('slb-img').src = secretImages[currentLbIdx].src;
    document.getElementById('slb-caption').textContent = secretImages[currentLbIdx].caption;
  });
  document.addEventListener('keydown', e => {
    if (lb.classList.contains('hidden')) return;
    if (e.key === 'ArrowLeft')  document.getElementById('slb-prev').click();
    if (e.key === 'ArrowRight') document.getElementById('slb-next').click();
    if (e.key === 'Escape')     closeLb();
  });
});

secretInput.focus();
