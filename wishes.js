// ===== WISHES PAGE =====

// -------------------------------------------------------
// CUSTOMIZE YOUR WISHES HERE
// -------------------------------------------------------
const wishes = [
  {
    icon:  '🌟',
    title: 'Endless Happiness',
    text:  'May every single day bring you the kind of joy that makes your eyes light up. jab tum muzse kuch kahte ho jese ki chooraaaaaa ya fir itna marungi na is the best thing that blow up my Heart.',
  },
  {
    icon:  '💪',
    title: 'Strength & Courage',
    text:  'May you always have the strength to chase your dreams and the courage to never give up.or mere body kis din kaam aayege , hehehe .',
  },
  {
    icon:  '🌺',
    title: 'Good Health',
    text:  'May you be healthy, vibrant, and full of energy for all the adventures ahead.',
  },
  {
    icon:  '💖',
    title: 'Unconditional Love',
    text:  'You are loved more than you know — kabhi mere nazro se dekhna, every single day, without condition.tumhara diya hua har ek gift mere dil ke bohot pass he.',
  },
  {
    icon:  '✈️',
    title: 'New Adventures',
    text:  'May this year take you to places that take your breath away — and I hope I\'m there with you.',
  },
  {
    icon:  '🎯',
    title: 'All Your Goals',
    text:  'May every dream you\'ve whispered to yourself come true this year and beyond and i am super excited about your college your dream is very awesome yrr its unique and make a seperate space in my heart ',
  },
];

// -------------------------------------------------------
// WRITE YOUR PERSONAL LOVE LETTER HERE
// -------------------------------------------------------
const loveLetter = `My dearest Chuzi,

Words can barely hold what I feel for you. You make ordinary moments extraordinary just by being in them.

20 years of you — and the world doesn't deserve how wonderful you are. But I'm so grateful you're in mine.

On your birthday, I want you to know: you are the best thing that has ever happened to me. Your smile is my favourite sight, your laugh is my favourite sound, and you are my favourite person.

Happy 20th Birthday, Chuzi. Here's to forever with you. 💖

Always yours ❤️`;

// -------------------------------------------------------

const cardsContainer = document.getElementById('wishes-cards');

wishes.forEach((wish, idx) => {
  const card = document.createElement('div');
  card.className = 'wish-card';
  card.style.animationDelay = (idx * 0.12) + 's';
  card.innerHTML = `
    <span class="wish-icon">${wish.icon}</span>
    <div class="wish-title">${wish.title}</div>
    <p class="wish-text">${wish.text}</p>
  `;
  cardsContainer.appendChild(card);
});

// Envelope / Letter
const envelope = document.getElementById('envelope');
const letter   = document.getElementById('letter');
const letterText = document.getElementById('letter-text');

letterText.textContent = loveLetter;

envelope.addEventListener('click', () => {
  envelope.classList.toggle('open');
  if (envelope.classList.contains('open')) {
    setTimeout(() => {
      letter.classList.remove('hidden');
      envelope.style.display = 'none';
    }, 500);
  }
});

// ---- Secret Unlock ----
const SECRET_CODE = '3027186';

const secretInput = document.getElementById('secret-input');
const secretBtn   = document.getElementById('secret-btn');
const secretError = document.getElementById('secret-error');
const secretReveal = document.getElementById('secret-reveal');

secretBtn.addEventListener('click', checkCode);
secretInput.addEventListener('keydown', e => {
  if (e.key === 'Enter') checkCode();
});

function checkCode() {
  const val = secretInput.value.trim();
  if (val === SECRET_CODE) {
    secretError.classList.add('hidden');
    secretReveal.classList.remove('hidden');
    secretReveal.scrollIntoView({ behavior: 'smooth', block: 'center' });
    // launch fireworks on success
    document.getElementById('fireworks-btn').click();
  } else {
    secretError.classList.remove('hidden');
    secretInput.value = '';
    secretInput.classList.add('shake');
    setTimeout(() => secretInput.classList.remove('shake'), 500);
  }
}
