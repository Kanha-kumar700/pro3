// ===== GALLERY PAGE =====

// -------------------------------------------------------
// ADD YOUR GIRLFRIEND'S PHOTOS HERE
// Replace the src values with paths to real images, e.g.:
//   src: 'photo1.jpg'
// Leave src as '' to show a placeholder card instead.
// -------------------------------------------------------
const photos = [
  { src: 'WhatsApp Image 2026-04-17 at 11.37.26 PM (1).jpeg', caption: '💖 My favourite girl' },
  { src: 'WhatsApp Image 2026-04-17 at 11.37.26 PM (2).jpeg', caption: '✨ Always glowing' },
  { src: 'img1.jpeg', caption: '✨ chuzii' },
  { src: 'img2.jpeg', caption: '💖 taekwondo champp' },
  { src: 'img3.jpeg', caption: '✨ ye lahare ' },
  { src: 'img4.jpeg', caption: '💖 ye looks' },
  { src: 'img5.jpeg', caption: '✨ a phool with another phool' },
  { src: 'img6.jpeg', caption: '💖 a beautiful park' },
  { src: 'img7.jpeg', caption: '✨ ye nazare' },
  { src: 'img8.jpeg', caption: '💖 ye mahandi' },
  { src: 'img9.jpeg', caption: '✨ great moment' },
  { src: 'img10.jpeg', caption: '💖 first pic you send' },
  { src: 'img11.jpeg', caption: '✨ frooti' },
  { src: 'img12.jpeg', caption: '💖 a true devotee' },
  { src: 'img13.jpeg', caption: '✨ puppy ' },
  
  
];

// -------------------------------------------------------

const grid = document.getElementById('gallery-grid');
const lightbox  = document.getElementById('lightbox');
const lbImg     = document.getElementById('lb-img');
const lbCaption = document.getElementById('lb-caption');
const lbClose   = document.getElementById('lb-close');
const lbPrev    = document.getElementById('lb-prev');
const lbNext    = document.getElementById('lb-next');

let currentIndex = 0;
const realPhotos = photos.filter(p => p.src);

// Build grid
photos.forEach((photo, idx) => {
  const card = document.createElement('div');
  card.className = 'gallery-card' + (photo.src ? '' : ' placeholder');
  card.style.animationDelay = (idx * 0.1) + 's';

  if (photo.src) {
    card.innerHTML = `
      <img src="${photo.src}" alt="${photo.caption}" loading="lazy" />
      <div class="card-overlay">
        <span class="card-caption">${photo.caption}</span>
      </div>
    `;
    card.addEventListener('click', () => openLightbox(idx));
  } else {
    card.innerHTML = `
      <span class="ph-icon">🖼️</span>
      <span>Your photo here</span>
    `;
  }

  grid.appendChild(card);
});

// Lightbox
function openLightbox(idx) {
  const realIdx = realPhotos.findIndex((_, i) => photos.indexOf(realPhotos[i]) === idx);
  currentIndex = realIdx >= 0 ? realIdx : 0;
  showPhoto(currentIndex);
  lightbox.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function showPhoto(idx) {
  if (!realPhotos.length) return;
  const p = realPhotos[idx];
  lbImg.src = p.src;
  lbCaption.textContent = p.caption;
}

lbClose.addEventListener('click', () => {
  lightbox.classList.add('hidden');
  document.body.style.overflow = '';
});

lbPrev.addEventListener('click', () => {
  currentIndex = (currentIndex - 1 + realPhotos.length) % realPhotos.length;
  showPhoto(currentIndex);
});

lbNext.addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % realPhotos.length;
  showPhoto(currentIndex);
});

// Keyboard nav
document.addEventListener('keydown', e => {
  if (lightbox.classList.contains('hidden')) return;
  if (e.key === 'ArrowLeft')  lbPrev.click();
  if (e.key === 'ArrowRight') lbNext.click();
  if (e.key === 'Escape')     lbClose.click();
});

// Close on backdrop click
lightbox.addEventListener('click', e => {
  if (e.target === lightbox) lbClose.click();
});
