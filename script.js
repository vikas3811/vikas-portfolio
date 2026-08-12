// ============================================================
// mobile nav toggle
// ============================================================
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

if (navToggle) {
  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// ============================================================
// scroll reveal
// ============================================================
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && revealEls.length) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => io.observe(el));
} else {
  revealEls.forEach(el => el.classList.add('in'));
}

// ============================================================
// live IST clock in nav status pill
// ============================================================
const clockEl = document.getElementById('clock');
function tickClock() {
  if (!clockEl) return;
  const now = new Date();
  const ist = new Date(now.toLocaleString('en-US', { timeZone: 'Asia/Kolkata' }));
  const hh = String(ist.getHours()).padStart(2, '0');
  const mm = String(ist.getMinutes()).padStart(2, '0');
  const ss = String(ist.getSeconds()).padStart(2, '0');
  clockEl.textContent = `${hh}:${mm}:${ss}`;
}
tickClock();
setInterval(tickClock, 1000);

// ============================================================
// typewriter for hero role line
// ============================================================
const twEl = document.getElementById('typewriter');
const twText = '// builds production REST systems, not toy CRUD apps';
if (twEl) {
  let i = 0;
  function typeStep() {
    if (i <= twText.length) {
      twEl.textContent = twText.slice(0, i);
      i++;
      setTimeout(typeStep, 28);
    }
  }
  setTimeout(typeStep, 400);
}

// ============================================================
// animated DSA counter (0 -> 390+)
// ============================================================
const dsaCounterEl = document.getElementById('dsaCounter');
if (dsaCounterEl) {
  let counted = false;
  const target = 390;
  const dsaObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !counted) {
        counted = true;
        const start = performance.now();
        const duration = 1400;
        function step(now) {
          const p = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - p, 3);
          const val = Math.floor(eased * target);
          dsaCounterEl.textContent = val + (p >= 1 ? '+' : '');
          if (p < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
        dsaObserver.disconnect();
      }
    });
  }, { threshold: 0.4 });
  dsaObserver.observe(dsaCounterEl);
}

// ============================================================
// command palette (Ctrl/Cmd + K)
// ============================================================
const paletteOverlay = document.getElementById('paletteOverlay');
const paletteInput = document.getElementById('paletteInput');
const paletteList = document.getElementById('paletteList');

const paletteCommands = [
  { label: 'Terminal',    tag: 'section', target: '#terminal' },
  { label: 'Architecture', tag: 'section', target: '#architecture' },
  { label: 'Experience',  tag: 'section', target: '#experience' },
  { label: 'Projects',    tag: 'section', target: '#projects' },
  { label: 'Skills',      tag: 'section', target: '#skills' },
  { label: 'DSA / Codolio', tag: 'section', target: '#dsa' },
  { label: 'Credentials', tag: 'section', target: '#credentials' },
  { label: 'Education',   tag: 'section', target: '#education' },
  { label: 'Contact',     tag: 'section', target: '#contact' },
  { label: 'Open Résumé', tag: 'link', target: 'https://drive.google.com/file/d/1VouQNbMENvBKD_9bRPQ1Hfxauh2_VStw/view?usp=sharing' },
  { label: 'GitHub',      tag: 'link', target: 'https://github.com/vikas3811' },
  { label: 'LinkedIn',    tag: 'link', target: 'https://linkedin.com/in/vikas3811' },
  { label: 'Codolio',     tag: 'link', target: 'https://codolio.com/profile/vikaskr_01' },
  { label: 'Email Vikas', tag: 'action', target: 'mailto:vikaskr3811@gmail.com' },
];

let paletteActiveIndex = 0;
let paletteFiltered = paletteCommands.slice();

function renderPalette() {
  paletteList.innerHTML = '';
  paletteFiltered.forEach((cmd, idx) => {
    const li = document.createElement('li');
    li.textContent = cmd.label;
    const tag = document.createElement('span');
    tag.className = 'tag';
    tag.textContent = cmd.tag;
    li.appendChild(tag);
    if (idx === paletteActiveIndex) li.classList.add('active');
    li.addEventListener('click', () => goToCommand(cmd));
    paletteList.appendChild(li);
  });
}

function goToCommand(cmd) {
  closePalette();
  if (cmd.target.startsWith('#')) {
    const el = document.querySelector(cmd.target);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  } else {
    window.open(cmd.target, '_blank', 'noopener');
  }
}

function openPalette() {
  paletteOverlay.classList.add('open');
  paletteInput.value = '';
  paletteFiltered = paletteCommands.slice();
  paletteActiveIndex = 0;
  renderPalette();
  setTimeout(() => paletteInput.focus(), 30);
}
function closePalette() {
  paletteOverlay.classList.remove('open');
}

document.addEventListener('keydown', (e) => {
  const isK = e.key === 'k' || e.key === 'K';
  if ((e.ctrlKey || e.metaKey) && isK) {
    e.preventDefault();
    if (paletteOverlay.classList.contains('open')) closePalette();
    else openPalette();
  }
  if (e.key === 'Escape' && paletteOverlay.classList.contains('open')) {
    closePalette();
  }
});

if (paletteOverlay) {
  paletteOverlay.addEventListener('click', (e) => {
    if (e.target === paletteOverlay) closePalette();
  });
}

if (paletteInput) {
  paletteInput.addEventListener('input', () => {
    const q = paletteInput.value.toLowerCase();
    paletteFiltered = paletteCommands.filter(c => c.label.toLowerCase().includes(q));
    paletteActiveIndex = 0;
    renderPalette();
  });
  paletteInput.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      paletteActiveIndex = Math.min(paletteActiveIndex + 1, paletteFiltered.length - 1);
      renderPalette();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      paletteActiveIndex = Math.max(paletteActiveIndex - 1, 0);
      renderPalette();
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const cmd = paletteFiltered[paletteActiveIndex];
      if (cmd) goToCommand(cmd);
    }
  });
}

// clicking the kbd hint chip opens the palette too
const kbdHint = document.getElementById('kbdHint');
if (kbdHint) kbdHint.addEventListener('click', openPalette);

// ============================================================
// interactive terminal
// ============================================================
const termBody = document.getElementById('termBody');
const termInput = document.getElementById('termInput');

function termPrint(text, cls) {
  const line = document.createElement('div');
  line.className = 'term-line' + (cls ? ' ' + cls : '');
  line.innerHTML = text;
  termBody.appendChild(line);
  termBody.scrollTop = termBody.scrollHeight;
}

const termCommands = {
  help: () => `Available commands:
  <b>whoami</b>       — who I am
  <b>experience</b>   — internship summary
  <b>skills</b>       — tech stack
  <b>projects</b>     — TaskFlow, ReadSphere
  <b>dsa</b>          — problem-solving stats
  <b>contact</b>      — how to reach me
  <b>resume</b>       — open résumé
  <b>sudo hire-me</b> — try it
  <b>clear</b>        — clear the screen`,

  whoami: () => `Vikas Kumar — Backend Developer (Java / Spring Boot)
B.Tech CSE, Galgotias University · Based in India
Shipped 15+ production REST endpoints in 5 months at LettrBlack.`,

  experience: () => `Backend Developer Intern @ LettrBlack Technologies (5 months, completed)
→ Streak, Wallet, Leaderboard, Daily Challenge modules — 15+ REST endpoints
→ Badges & Achievements system, 8 badge types, automated evaluation
→ Reels API — Cloudinary upload + paginated feed with cold-start fallback
→ 2 AI endpoints on Groq (llama-3.3-70b-versatile, llama-4-scout-17b)`,

  skills: () => `Java · Spring Boot · Spring MVC · Spring Security · Hibernate/JPA
PostgreSQL · SQL · JDBC · Liquibase
JWT · Firebase Auth · RBAC
Postman · IntelliJ IDEA · Git`,

  projects: () => `TaskFlow    — team task manager, JWT auth, RBAC, 8+ REST endpoints
ReadSphere  — digital library, 8-table schema, recommendation engine
Type "open taskflow" or "open readsphere" to view on GitHub.`,

  dsa: () => `390+ problems solved across GeeksforGeeks, LeetCode, HackerRank.
Full log → type "open codolio"`,

  contact: () => `Email   : vikaskr3811@gmail.com
Phone   : +91 6202776466
LinkedIn: linkedin.com/in/vikas3811
GitHub  : github.com/vikas3811`,

  resume: () => {
    window.open('https://drive.google.com/file/d/1VouQNbMENvBKD_9bRPQ1Hfxauh2_VStw/view?usp=sharing', '_blank', 'noopener');
    return 'Opening résumé in a new tab…';
  },

  clear: () => { termBody.innerHTML = ''; return null; },
};

function termRunOpen(target) {
  const map = {
    taskflow: 'https://github.com/vikas3811',
    readsphere: 'https://github.com/vikas3811',
    codolio: 'https://codolio.com/profile/vikaskr_01',
    github: 'https://github.com/vikas3811',
    linkedin: 'https://linkedin.com/in/vikas3811',
  };
  const url = map[target];
  if (url) {
    window.open(url, '_blank', 'noopener');
    return `Opening ${target}…`;
  }
  return `nothing to open for "${target}"`;
}

function runCommand(raw) {
  const cmd = raw.trim();
  if (!cmd) return;
  termPrint(cmd, 'cmd');

  const lower = cmd.toLowerCase();

  if (lower === 'sudo hire-me') {
    termPrint('[sudo] password for recruiter: ••••••••••');
    setTimeout(() => {
      termPrint('Permission granted. Redirecting to inbox…');
      setTimeout(() => { window.location.href = 'mailto:vikaskr3811@gmail.com'; }, 500);
    }, 500);
    return;
  }

  if (lower.startsWith('open ')) {
    termPrint(termRunOpen(lower.replace('open ', '').trim()));
    return;
  }

  if (termCommands[lower]) {
    const out = termCommands[lower]();
    if (out) termPrint(out);
    return;
  }

  termPrint(`command not found: ${cmd} — type <b>help</b>`, 'err');
}

if (termInput) {
  termInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      runCommand(termInput.value);
      termInput.value = '';
    }
  });
  termBody.addEventListener('click', () => termInput.focus());
}

// ============================================================
// shared toast helper
// ============================================================
const easterToast = document.getElementById('easterToast');
let toastTimer = null;
function showToast(html, ms) {
  if (!easterToast) return;
  easterToast.innerHTML = html;
  easterToast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => easterToast.classList.remove('show'), ms || 5000);
}

// ============================================================
// konami code easter egg
// ============================================================
const konami = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
let konamiProgress = 0;

document.addEventListener('keydown', (e) => {
  const key = e.key;
  const expected = konami[konamiProgress];
  if (key === expected) {
    konamiProgress++;
    if (konamiProgress === konami.length) {
      konamiProgress = 0;
      showToast('🎉 You found it. Most people just scroll — you dug in. That\'s the same instinct behind 390+ DSA problems. Let\'s talk: <a href="mailto:vikaskr3811@gmail.com">vikaskr3811@gmail.com</a>', 6000);
    }
  } else {
    konamiProgress = (key === konami[0]) ? 1 : 0;
  }
});

// ============================================================
// ladybug mascot — "zero known bugs in production"
// ============================================================
const bugMascot = document.getElementById('bugMascot');
if (bugMascot) {
  const bugMessages = [
    '🐞 Zero known bugs in production. (That we know of.)',
    '🐞 This bug passed code review. Unlike the Firebase null-principal one.',
    '🐞 Fun fact: this is the only bug allowed near this codebase.',
  ];
  let bugMsgIndex = 0;
  function triggerBug() {
    bugMascot.classList.remove('jump');
    void bugMascot.offsetWidth; // restart animation
    bugMascot.classList.add('jump');
    showToast(bugMessages[bugMsgIndex % bugMessages.length], 4000);
    bugMsgIndex++;
  }
  bugMascot.addEventListener('click', triggerBug);
  bugMascot.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      triggerBug();
    }
  });
}
