// ===== SITE GATE — runs on every page =====
(function () {
  // ---- CONFIG ----
  const SITE_PASSWORD   = 'chuzi20';      // change this to whatever you want
  const SESSION_KEY     = 'hbd_unlocked';
  const SESSION_EXPIRY  = 60 * 60 * 1000; // 1 hour in ms
  // ----------------

  // Check if already unlocked in this session
  function isUnlocked() {
    try {
      const data = JSON.parse(sessionStorage.getItem(SESSION_KEY));
      if (!data) return false;
      if (Date.now() - data.ts > SESSION_EXPIRY) {
        sessionStorage.removeItem(SESSION_KEY);
        return false;
      }
      return data.ok === true;
    } catch { return false; }
  }

  function setUnlocked() {
    sessionStorage.setItem(SESSION_KEY, JSON.stringify({ ok: true, ts: Date.now() }));
  }

  // If already unlocked, do nothing
  if (isUnlocked()) return;

  // Block page rendering — hide body content immediately
  document.documentElement.style.overflow = 'hidden';

  // Inject gate styles link
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = 'gate.css';
  document.head.appendChild(link);

  // Also load fonts if not already loaded
  if (!document.querySelector('link[href*="Dancing+Script"]')) {
    const font = document.createElement('link');
    font.rel = 'stylesheet';
    font.href = 'https://fonts.googleapis.com/css2?family=Dancing+Script:wght@600;700&family=Poppins:wght@300;400;600&display=swap';
    document.head.appendChild(font);
  }

  // Build gate HTML
  const gate = document.createElement('div');
  gate.id = 'site-gate';
  gate.innerHTML = `
    <div class="gate-particles" id="gate-particles"></div>
    <div class="gate-box">
      <span class="gate-lock">🔒</span>
      <h1 class="gate-title">Private Page</h1>
      <p class="gate-sub">This is a personal surprise. Enter the password to continue.</p>
      <input
        type="password"
        id="gate-input"
        class="gate-input"
        placeholder="Enter password..."
        maxlength="30"
        autocomplete="off"
        autofocus
      />
      <button id="gate-btn" class="gate-btn">Enter 💖</button>
      <p class="gate-error" id="gate-error"></p>
      <p class="gate-hint">Hint: her nickname + her age</p>
    </div>
  `;

  // Wait for DOM then inject
  function inject() {
    document.body.appendChild(gate);
    spawnGateHearts();

    const input = document.getElementById('gate-input');
    const btn   = document.getElementById('gate-btn');
    const err   = document.getElementById('gate-error');

    input.focus();

    btn.addEventListener('click', attempt);
    input.addEventListener('keydown', e => { if (e.key === 'Enter') attempt(); });

    function attempt() {
      const val = input.value.trim();
      if (val === SITE_PASSWORD) {
        // Correct
        setUnlocked();
        err.textContent = '';
        gate.classList.add('unlocking');
        document.getElementById('gate-input').blur();
        setTimeout(() => {
          gate.remove();
          document.documentElement.style.overflow = '';
        }, 650);
      } else {
        // Wrong
        input.value = '';
        err.textContent = '❌ Wrong password, try again!';
        input.classList.add('gate-shake');
        setTimeout(() => input.classList.remove('gate-shake'), 450);
      }
    }
  }

  if (document.body) {
    inject();
  } else {
    document.addEventListener('DOMContentLoaded', inject);
  }

  // Floating hearts in gate background
  function spawnGateHearts() {
    const container = document.getElementById('gate-particles');
    if (!container) return;
    const emojis = ['💖', '💕', '✨', '🌸', '💫'];
    for (let i = 0; i < 20; i++) {
      const el = document.createElement('span');
      el.className = 'gate-heart';
      el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      Object.assign(el.style, {
        left:            Math.random() * 100 + '%',
        bottom:          '-40px',
        fontSize:        (Math.random() * 16 + 10) + 'px',
        animationDuration: (Math.random() * 8 + 6) + 's',
        animationDelay:  (Math.random() * 8) + 's',
      });
      container.appendChild(el);
    }
  }
})();
