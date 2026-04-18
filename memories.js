// ===== MEMORIES / TIMELINE PAGE =====

// -------------------------------------------------------
// CUSTOMIZE YOUR MEMORIES HERE
// Add as many items as you like.
// Set img to '' if you don't have a photo for that memory.
// -------------------------------------------------------
const memories = [
  {
    date:  'The Day We Met(30may2023)',
    emoji: '💫',
    title: 'Our First Hello',
    desc:  'The moment I saw your artwork , I knew something special was beginning.your Artwork gonna change my whole world .',
    img:   '',
  },
  {
    date:  'Our First Date',
    emoji: '🌹',
    title: 'Just the Two of Us',
    desc:  'Nervous, excited, and completely enchanted by you. Every second felt like magic . tab mene tumhare beautiful eyes pahle baar dekhe the ',
    img:   '',
  },
  {
    date:  'A Random Day',
    emoji: '☕',
    title: 'Coffee & Laughter',
    desc:  'Nothing special on the calendar — but laughing with you made it the best day.tumxhare sath har ek din mera best day hota he devi jii',
    img:   '',
  },
  {
    date:  'Our Adventure',
    emoji: '🌄',
    title: 'Exploring Together',
    desc:  'Every place is better when you\'re by my side. I want to see the whole world with you.the best date jese ki Barsana prr tumne  pahlebaar bike chalaye the , park me jhule prr masti krna hamare adventure me se kuch cheeze hh or abhi toh pura india ghumna he tumhare sathh devii jii  ',
    img:   '',
  },
  {
    date:  'Today 🎂',
    emoji: '🎉',
    title: 'Chuzi turns 20!',
    desc:  'Twenty years of you — and every single one has made the world brighter. Here\'s to the most amazing chapter yet. I love you, Chuzi! 💖',
    img:   '',
  },
];

// -------------------------------------------------------

const timeline = document.getElementById('timeline');

memories.forEach((mem, idx) => {
  const item = document.createElement('div');
  item.className = 'timeline-item';
  item.setAttribute('data-emoji', mem.emoji);
  item.style.animationDelay = (idx * 0.2) + 's';

  item.innerHTML = `
    <div class="timeline-card">
      ${mem.img ? `<img src="${mem.img}" alt="${mem.title}" />` : ''}
      <div class="timeline-date">${mem.date}</div>
      <div class="timeline-title">${mem.title}</div>
      <p class="timeline-desc">${mem.desc}</p>
    </div>
  `;

  timeline.appendChild(item);
});

// Intersection Observer for scroll animations
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.timeline-item').forEach(el => {
  el.style.transform = 'translateY(30px)';
  observer.observe(el);
});
