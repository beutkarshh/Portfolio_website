/* =========================================================
   UtkarshOS: window manager + apps
   Content comes from js/data.js (PROJECTS, SKILLS) plus the extras below.
   ========================================================= */
'use strict';

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const isMobile = () => matchMedia('(max-width: 760px)').matches;
const sleep = (ms) => new Promise((r) => setTimeout(r, reduceMotion ? 0 : ms));

const RESUME = 'assets/Utkarsh_Waghmare_Resume.pdf';
const LINKS = {
  github: 'https://github.com/beutkarshh',
  linkedin: 'https://www.linkedin.com/in/utkarsh-waghmare-39a068254/',
  tableau: 'https://public.tableau.com/app/profile/utkarsh.waghmare/',
};

/* ---------- Extra content ---------- */
const FILTER_LABELS = { ai: 'AI / GenAI', fullstack: 'Full-Stack', infra: 'Backend & Infra', data: 'Data', lab: 'Lab' };

const LAB = [
  {
    id: 'kgx', title: 'KnowledgeGraphX', filters: ['lab', 'ai', 'infra'], role: '',
    summary: 'A Java 17 / Spring Boot RAG platform with hybrid pgvector + keyword search, async multi-format ingestion, Redis, WebSockets and JWT/OAuth2.',
    stack: ['Java 17', 'Spring Boot', 'PostgreSQL', 'pgvector', 'Redis', 'WebSockets', 'JWT/OAuth2'],
    metrics: [['50', 'candidate re-rank pool'], ['7', 'JPA entities'], ['3', 'formats: PDF, DOCX, CSV']],
    features: [
      'Asynchronous multi-threaded ingestion for PDF, DOCX and CSV, with Redis caching',
      'Hybrid retrieval: semantic vector search + keyword re-ranking over a 50-candidate pool',
      'Embedding-based chunking that splits documents at topic boundaries (cosine similarity)',
      'JWT and OAuth2 authentication end-to-end',
    ],
    challenges: [], links: [],
  },
  {
    id: 'tableau', title: 'Sales Performance Dashboard', filters: ['lab', 'data'], role: 'Solo',
    summary: 'Tableau KPIs, segment profitability and month-over-month trends.',
    stack: ['Tableau', 'Data visualisation'], metrics: [], features: ['KPI overview', 'Segment profitability', 'Month-over-month trends'],
    challenges: [],
    links: [['Tableau Public', 'https://public.tableau.com/app/profile/utkarsh.waghmare/viz/SalesPerformance_17216480998410/SalesPerformance']],
  },
];
const ALL_PROJECTS = [...PROJECTS, ...LAB];

const INCIDENTS = [
  {
    id: 'INC-001', sev: 'SEV-2', title: 'Silent data loss in ingestion', project: 'Lenny Growth Assistant',
    impact: '22% of conversation turns dropped across 74% of the corpus. No error was raised.',
    cause: 'A regex using \\s+ matched across newlines, merging separate speaker turns into one.',
    detect: 'A unit test on the data pipeline, not manual checking and not the API tests.',
    fix: 'Fixed the pattern, added regression tests, re-ingested the full corpus.',
    lesson: 'Test the data, not just the code.',
  },
  {
    id: 'INC-002', sev: 'SEV-2', title: 'Intermittent 502 Bad Gateway', project: 'Elevra.ai',
    impact: '~25 failed requests for logged-in users before the fix.',
    cause: 'nginx error log: "upstream sent too big header". Large auth cookies overflowed the proxy buffers.',
    detect: 'Read the nginx error log before guessing.',
    fix: 'Raised proxy buffers in our own site config only, after a backup and nginx -t. Zero errors after.',
    lesson: 'Change only what you own on a shared server.',
  },
  {
    id: 'INC-003', sev: 'SEV-3', title: 'Login redirected users to localhost', project: 'Elevra.ai',
    impact: 'Users were sent to an internal address after signing in.',
    cause: 'Behind the reverse proxy, the Next.js middleware built redirects from the internal host.',
    detect: 'Reproduced through the public URL and traced the Location header.',
    fix: 'proxy_redirect in the nginx server block.',
    lesson: 'Proxies change what "the host" means. Check the headers.',
  },
  {
    id: 'INC-004', sev: 'SEV-3', title: 'LLM-written search queries were unreliable', project: 'Lenny Growth Assistant',
    impact: 'Retrieval succeeded only ~33% of the time in trials.',
    cause: 'The model was asked to write search queries, and it often wrote bad ones.',
    detect: 'Measured success rate across repeated trials.',
    fix: 'Built queries deterministically in plain code. Success rose to 100% in trials.',
    lesson: "Don't hand the LLM what plain code can do.",
  },
  {
    id: 'CHG-001', sev: 'CHANGE', title: 'Deploy onto a server already running 21 apps', project: 'Elevra.ai',
    impact: 'Risk: breaking 21 co-hosted applications.',
    cause: 'Shared production server, no isolation by default.',
    detect: 'Audited ports, services and nginx config before touching anything.',
    fix: 'Dedicated service user, own ports, systemd units, own nginx server block, Let\'s Encrypt TLS.',
    lesson: 'All 21 apps stayed up. Leave shared spaces as you found them.',
  },
];

const TRASH = [
  ['skill-bars.png', 'A progress bar saying "Python 95%". Nobody knows what that means.'],
  ['llm_writes_my_queries.py', '33% success rate. Replaced with plain, boring, working code.'],
  ['regex_v1.txt', '\\s+ ate 22% of my dataset. Survived by a unit test.'],
  ['restart-nginx-and-pray.sh', 'Always run nginx -t first. Always.'],
  ['portfolio_v1.html', 'Too normal. Replaced by an operating system.'],
];

/* ---------- App registry ---------- */
const APPS = {
  welcome:    { title: 'Welcome',          glyph: '👋', bg: 'linear-gradient(135deg,#e4ff8a,#7cb518)', w: 620, h: 610, render: renderWelcome },
  about:      { title: 'About Me',         glyph: '🧑‍💻', bg: 'linear-gradient(135deg,#7cc4ff,#2f6fed)', w: 820, h: 600, render: renderAbout },
  projects:   { title: 'Projects',         glyph: '📁', bg: 'linear-gradient(135deg,#ffd36b,#f59e0b)', w: 860, h: 560, render: renderFinder },
  terminal:   { title: 'Terminal',         text: '>_',  bg: 'linear-gradient(135deg,#262b35,#0b0d11)', w: 660, h: 420, render: renderTerminal },
  resume:     { title: 'Resume.pdf',       glyph: '📄', bg: 'linear-gradient(135deg,#ffffff,#d9dde5)', w: 760, h: 680, render: renderResume },
  skills:     { title: 'Activity Monitor', glyph: '📊', bg: 'linear-gradient(135deg,#6ee7b7,#059669)', w: 740, h: 540, render: renderSkills },
  experience: { title: 'Experience',       glyph: '🏆', bg: 'linear-gradient(135deg,#c4b5fd,#7c3aed)', w: 720, h: 600, render: renderExperience },
  notes:      { title: 'Incidents.log',    glyph: '🚨', bg: 'linear-gradient(135deg,#fca5a5,#dc2626)', w: 820, h: 540, render: renderIncidents },
  contact:    { title: 'Mail',             glyph: '✉️', bg: 'linear-gradient(135deg,#7dd3fc,#0284c7)', w: 640, h: 580, render: renderMail },
  trash:      { title: 'Trash',            glyph: '🗑️', bg: 'linear-gradient(135deg,#d1d5db,#6b7280)', w: 560, h: 440, render: renderTrash },
};
const DESKTOP_ICONS = ['about', 'projects', 'resume', 'terminal', 'skills', 'experience', 'notes', 'contact'];
const DOCK = ['projects', 'about', 'terminal', 'skills', 'experience', 'notes', 'contact', '|', 'resume', 'trash'];

const tile = (app, size = '') => `<span class="tile ${size}" style="background:${app.bg}" aria-hidden="true">${app.text ? `<b>${app.text}</b>` : app.glyph}</span>`;

/* =========================================================
   Window manager
   ========================================================= */
const layer = $('#windows');
const wins = new Map();
let zTop = 20;
let cascade = 0;

function openApp(appId, arg) {
  const app = APPS[appId];
  if (!app) return null;
  const win = openWindow(appId, { ...app, app: appId, arg });
  if (arg && win.onArg) win.onArg(arg);
  return win;
}

function openProject(id) {
  const p = ALL_PROJECTS.find((x) => x.id === id);
  if (!p) return null;
  return openWindow('project:' + id, {
    title: p.title.split(':')[0] + '.app', glyph: '📦', bg: APPS.projects.bg, w: 780, h: 620,
    app: 'projects', render: (body) => renderProject(p, body),
  });
}

function openWindow(id, opt) {
  if (wins.has(id)) {
    const w = wins.get(id);
    w.el.classList.remove('is-min');
    focusWin(w);
    return w;
  }
  const el = document.createElement('section');
  el.className = 'win';
  el.setAttribute('role', 'dialog');
  el.setAttribute('aria-label', opt.title);
  el.tabIndex = -1;
  el.innerHTML = `
    <header class="win__bar">
      <div class="win__lights">
        <button class="light light--close" data-act="close" title="Close" aria-label="Close ${esc(opt.title)}"></button>
        <button class="light light--min" data-act="min" title="Minimise" aria-label="Minimize ${esc(opt.title)}"></button>
        <button class="light light--max" data-act="max" title="Maximise" aria-label="Maximize ${esc(opt.title)}"></button>
      </div>
      <div class="win__title">${tile(opt, 'tile--xs')}<span>${esc(opt.title)}</span></div>
    </header>
    <div class="win__body"></div>
    <div class="win__grip" aria-hidden="true"></div>`;

  const vw = innerWidth, vh = innerHeight;
  const W = Math.min(opt.w || 640, vw - 32);
  const H = Math.min(opt.h || 460, vh - 30 - 110);
  const off = (cascade++ % 7) * 26;
  let x = Math.round((vw - W) / 2) - 70 + off;
  let y = 30 + Math.round((vh - 30 - 96 - H) / 2) - 30 + off;
  x = Math.max(12, Math.min(x, vw - W - 12));
  y = Math.max(40, Math.min(y, vh - H - 96));
  Object.assign(el.style, { left: x + 'px', top: y + 'px', width: W + 'px', height: H + 'px' });
  if (isMobile()) el.classList.add('is-max');

  layer.appendChild(el);
  const win = { id, el, title: opt.title, app: opt.app || id, body: $('.win__body', el) };
  wins.set(id, win);
  opt.render(win.body, win);
  wireWindow(win);
  focusWin(win);
  updateDock();
  return win;
}

function wireWindow(win) {
  const { el } = win;
  const bar = $('.win__bar', el);

  el.addEventListener('pointerdown', () => focusWin(win), true);
  $$('.light', el).forEach((b) => b.addEventListener('click', (e) => {
    e.stopPropagation();
    const act = b.dataset.act;
    if (act === 'close') closeWin(win);
    if (act === 'min') minimizeWin(win);
    if (act === 'max') el.classList.toggle('is-max');
  }));
  bar.addEventListener('dblclick', (e) => { if (!e.target.closest('button') && !isMobile()) el.classList.toggle('is-max'); });

  // Drag
  bar.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button') || el.classList.contains('is-max') || isMobile() || e.button !== 0) return;
    const sx = e.clientX, sy = e.clientY, ox = el.offsetLeft, oy = el.offsetTop;
    bar.setPointerCapture(e.pointerId);
    el.classList.add('is-dragging');
    const move = (ev) => {
      const nx = Math.min(Math.max(ox + ev.clientX - sx, -el.offsetWidth + 80), innerWidth - 80);
      const ny = Math.min(Math.max(oy + ev.clientY - sy, 30), innerHeight - 60);
      el.style.left = nx + 'px'; el.style.top = ny + 'px';
    };
    const up = () => { el.classList.remove('is-dragging'); bar.removeEventListener('pointermove', move); bar.removeEventListener('pointerup', up); };
    bar.addEventListener('pointermove', move);
    bar.addEventListener('pointerup', up);
  });

  // Resize
  const grip = $('.win__grip', el);
  grip.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    const sx = e.clientX, sy = e.clientY, ow = el.offsetWidth, oh = el.offsetHeight;
    grip.setPointerCapture(e.pointerId);
    const move = (ev) => {
      el.style.width = Math.max(340, ow + ev.clientX - sx) + 'px';
      el.style.height = Math.max(220, oh + ev.clientY - sy) + 'px';
    };
    const up = () => { grip.removeEventListener('pointermove', move); grip.removeEventListener('pointerup', up); };
    grip.addEventListener('pointermove', move);
    grip.addEventListener('pointerup', up);
  });
}

function focusWin(win) {
  if (!win) { $('#mbApp').textContent = 'Desktop'; return; }
  win.el.style.zIndex = ++zTop;
  wins.forEach((w) => w.el.classList.toggle('is-focused', w === win));
  $('#mbApp').textContent = win.title;
  win.el.focus({ preventScroll: true });
  const input = $('input, textarea', win.body);
  if (input && win.app === 'terminal') input.focus({ preventScroll: true });
}

function topWin() {
  let best = null;
  wins.forEach((w) => {
    if (w.el.classList.contains('is-min')) return;
    if (!best || +w.el.style.zIndex > +best.el.style.zIndex) best = w;
  });
  return best;
}

function closeWin(win) {
  win.el.classList.add('is-closing');
  wins.delete(win.id);
  setTimeout(() => win.el.remove(), reduceMotion ? 0 : 160);
  updateDock();
  focusWin(topWin());
}

function minimizeWin(win) {
  win.el.classList.add('is-min');
  win.el.classList.remove('is-focused');
  updateDock();
  focusWin(topWin());
}

/* =========================================================
   Desktop: icons, dock, menubar, context menu, toasts
   ========================================================= */
$('#icons').innerHTML = DESKTOP_ICONS.map((id) =>
  `<button class="icon" data-open="${id}">${tile(APPS[id])}<span>${esc(APPS[id].title)}</span></button>`).join('');

$('#dock').innerHTML = DOCK.map((id) => id === '|'
  ? '<span class="dock__sep" aria-hidden="true"></span>'
  : `<button class="dock__item" data-dock="${id}" aria-label="${esc(APPS[id].title)}">${tile(APPS[id], 'tile--dock')}<span class="dock__label">${esc(APPS[id].title)}</span><i class="dock__dot"></i></button>`).join('');

function updateDock() {
  $$('.dock__item').forEach((b) => {
    const open = [...wins.values()].some((w) => w.app === b.dataset.dock);
    b.classList.toggle('is-open', open);
  });
}

$('#dock').addEventListener('click', (e) => {
  const b = e.target.closest('[data-dock]');
  if (!b) return;
  const id = b.dataset.dock;
  b.classList.remove('is-bouncing'); void b.offsetWidth; b.classList.add('is-bouncing');
  const mine = [...wins.values()].filter((w) => w.app === id);
  if (!mine.length) return openApp(id);
  mine.sort((a, c) => +c.el.style.zIndex - +a.el.style.zIndex);
  mine.forEach((w) => w.el.classList.remove('is-min'));
  focusWin(mine[0]);
  updateDock();
});

document.addEventListener('click', (e) => {
  const o = e.target.closest('[data-open]');
  if (o) { openApp(o.dataset.open); return; }
  const p = e.target.closest('[data-project]');
  if (p) openProject(p.dataset.project);
});

// Keyboard: Esc closes the focused window
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (!$('#ctx').hidden) { $('#ctx').hidden = true; return; }
    closeMenus();
    const w = [...wins.values()].find((x) => x.el.classList.contains('is-focused'));
    if (w && !e.target.closest('.term')) closeWin(w);
  }
});

/* Menubar */
const MENUS = {
  sys: [
    ['About UtkarshOS', 'open:welcome'], ['Classic view (normal website)', 'classic'], '-',
    ['Change wallpaper', 'wallpaper'], '-', ['Restart…', 'restart'], ['Shut Down…', 'shutdown'],
  ],
  apps: Object.keys(APPS).map((id) => [APPS[id].title, 'open:' + id]),
  go: [['GitHub ↗', 'url:' + LINKS.github], ['LinkedIn ↗', 'url:' + LINKS.linkedin], ['Tableau Public ↗', 'url:' + LINKS.tableau],
    '-', ['Elevra.ai (live) ↗', 'url:https://elevra.engimind.cloud'], ['Lenny demo video ↗', 'url:https://youtu.be/xEUvi81DIfg']],
  help: [['Getting started', 'open:welcome'], ['Terminal commands', 'term:help'], ['Download resume', 'resume'], '-', ['Classic view', 'classic']],
};
$$('[data-menu]').forEach((btn) => {
  const items = MENUS[btn.dataset.menu];
  const dd = document.createElement('div');
  dd.className = 'dropdown';
  dd.innerHTML = items.map((it) => it === '-' ? '<hr />' : `<button data-action="${esc(it[1])}">${esc(it[0])}</button>`).join('');
  btn.after(dd);
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const was = btn.parentElement.classList.contains('is-open');
    closeMenus();
    if (!was) btn.parentElement.classList.add('is-open');
  });
  btn.addEventListener('mouseenter', () => {
    if ($('.menu.is-open') && !btn.parentElement.classList.contains('is-open')) { closeMenus(); btn.parentElement.classList.add('is-open'); }
  });
});
function closeMenus() { $$('.menu.is-open').forEach((m) => m.classList.remove('is-open')); }
document.addEventListener('click', (e) => {
  const a = e.target.closest('[data-action]');
  if (a) runAction(a.dataset.action);
  closeMenus();
  if (!e.target.closest('#ctx')) $('#ctx').hidden = true;
});

function runAction(act) {
  const [k, ...rest] = act.split(':');
  const v = rest.join(':');
  if (k === 'open') openApp(v);
  else if (k === 'url') window.open(v, '_blank', 'noopener');
  else if (k === 'classic') location.href = 'classic.html';
  else if (k === 'wallpaper') cycleWallpaper();
  else if (k === 'restart') boot(true);
  else if (k === 'shutdown') shutdown();
  else if (k === 'resume') downloadResume();
  else if (k === 'term') { const w = openApp('terminal'); w.run?.(v); }
}

/* Right-click context menu on the desktop */
$('#desktop').addEventListener('contextmenu', (e) => {
  if (e.target.closest('.win') || isMobile()) return;
  e.preventDefault();
  const ctx = $('#ctx');
  ctx.innerHTML = [
    ['Open Terminal here', 'open:terminal'], ['New Folder', 'nope'], '-',
    ['Change Wallpaper', 'wallpaper'], ['Classic view', 'classic'], '-', ['About UtkarshOS', 'open:welcome'],
  ].map((it) => it === '-' ? '<hr />' : `<button data-action="${it[1]}">${it[0]}</button>`).join('');
  ctx.hidden = false;
  ctx.style.left = Math.min(e.clientX, innerWidth - 220) + 'px';
  ctx.style.top = Math.min(e.clientY, innerHeight - 240) + 'px';
});
document.addEventListener('click', (e) => {
  if (e.target.closest('[data-action="nope"]')) toast({ glyph: '📁', title: 'Permission denied', text: 'This desktop is curated. Only shipped projects allowed.' });
});

/* Wallpaper */
const WALLS = ['aurora', 'grid', 'sunset', 'midnight'];
function cycleWallpaper() {
  const cur = document.body.dataset.wall || 'aurora';
  const next = WALLS[(WALLS.indexOf(cur) + 1) % WALLS.length];
  document.body.dataset.wall = next;
  localStorage.setItem('wall', next);
}
document.body.dataset.wall = localStorage.getItem('wall') || 'aurora';

/* Clock */
function tick() {
  const d = new Date();
  $('#clock').textContent = d.toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' }) + '  ' +
    d.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' });
}
tick(); setInterval(tick, 15000);

/* Toast notifications */
function toast({ glyph = '🔔', title, text, onClick, timeout = 7000 }) {
  const t = document.createElement('button');
  t.className = 'toast';
  t.innerHTML = `<span class="toast__icon">${glyph}</span><span><strong>${esc(title)}</strong><small>${esc(text)}</small></span>`;
  t.addEventListener('click', () => { onClick?.(); t.remove(); });
  $('#toasts').appendChild(t);
  setTimeout(() => { t.classList.add('is-out'); setTimeout(() => t.remove(), 300); }, timeout);
}

function downloadResume() {
  const a = document.createElement('a');
  a.href = RESUME; a.download = 'Utkarsh_Waghmare_Resume.pdf'; a.click();
}

/* =========================================================
   Apps
   ========================================================= */
function renderWelcome(body) {
  body.innerHTML = `
  <div class="welcome">
    <img class="welcome__avatar" src="assets/utkarsh.webp" alt="Utkarsh Waghmare" width="96" height="96" />
    <h1>Hi, I'm Utkarsh <span class="wave">👋</span></h1>
    <p class="welcome__role">Full-Stack &amp; AI Engineer · PICT Pune · 2027 batch</p>
    <p class="welcome__lead">I build AI-powered web apps that cite their sources, survive real users, and stay up in production.</p>
    <span class="pill pill--live"><i></i>Open to internships &amp; full-time SDE / AI roles</span>
    <div class="welcome__grid">
      <button data-open="projects">${tile(APPS.projects)}<span>Projects</span></button>
      <button data-open="about">${tile(APPS.about)}<span>About</span></button>
      <button data-open="resume">${tile(APPS.resume)}<span>Resume</span></button>
      <button data-open="contact">${tile(APPS.contact)}<span>Hire me</span></button>
    </div>
    <p class="welcome__tip">💡 Windows drag, resize and minimise. Open <button class="linkish" data-open="terminal">Terminal</button> and type <code>help</code>, or peek in the <button class="linkish" data-open="trash">Trash</button>.</p>
    <p class="welcome__classic">In a hurry? <a href="classic.html">Switch to the classic website →</a></p>
  </div>`;
}

function renderAbout(body) {
  body.innerHTML = `
  <div class="about">
    <aside class="about__side">
      <picture><source srcset="assets/utkarsh.webp" type="image/webp" /><img src="assets/utkarsh.jpg" alt="Portrait of Utkarsh Waghmare" width="800" height="1000" /></picture>
      <h2>Utkarsh Waghmare</h2>
      <p class="muted">Full-Stack &amp; AI Engineer</p>
      <dl class="spec">
        <div><dt>Location</dt><dd>Pune, India</dd></div>
        <div><dt>Studying</dt><dd>B.E. E&amp;TC, PICT</dd></div>
        <div><dt>CGPA</dt><dd>8.52 / 10</dd></div>
        <div><dt>Graduating</dt><dd>2027</dd></div>
      </dl>
      <button class="btn btn--primary" data-action="resume">Download CV</button>
      <div class="about__links">
        <a href="${LINKS.github}" target="_blank" rel="noopener">GitHub ↗</a>
        <a href="${LINKS.linkedin}" target="_blank" rel="noopener">LinkedIn ↗</a>
      </div>
    </aside>
    <div class="about__main">
      <h3 class="label">Story</h3>
      <p>I'm studying Electronics &amp; Telecommunication at PICT, but most of my time goes into software. It started with hackathons: building a web-browsing AI agent in a weekend and placing 1st runner-up showed me how much I liked turning an idea into something that runs.</p>
      <p>Since then, I've built a RAG assistant that refuses to guess when it doesn't know, a voice agent that handles real phone calls, and deployed a team platform onto a live shared server. At CampusDekho.ai I saw the other side too: talking to 500+ students who used the products I helped build.</p>
      <p>I'm heading toward <strong>AI engineering and backend roles</strong> where reliability matters as much as the model.</p>

      <h3 class="label">What I do</h3>
      <div class="cards2">
        <div><b>🧠 AI applications</b><small>RAG, embeddings, LLM tool-calling, multi-agent pipelines</small></div>
        <div><b>🔧 Backend &amp; APIs</b><small>FastAPI, Node.js, Spring Boot, PostgreSQL</small></div>
        <div><b>🖥️ Frontend</b><small>React, Next.js, Tailwind</small></div>
        <div><b>🚀 Deployment &amp; ops</b><small>Linux, nginx, systemd, Docker Compose</small></div>
      </div>

      <h3 class="label">How I work</h3>
      <ul class="rules">
        <li><b>Evidence over assumption.</b> I measure before claiming a fix works (retrieval ~33% → 100%).</li>
        <li><b>Fail loudly, not silently.</b> My apps say "not covered" instead of hallucinating.</li>
        <li><b>Test the data, not just the code.</b> A unit test caught a bug dropping 22% of my dataset.</li>
        <li><b>Leave shared spaces as I found them.</b> I audit a server before I touch it.</li>
      </ul>

      <h3 class="label">Education</h3>
      <ul class="edu">
        <li><span><b>B.E. Electronics &amp; Telecommunication</b><small>Pune Institute of Computer Technology</small></span><em>2023–27 · 8.52</em></li>
        <li><span><b>HSC</b><small>Mahatma Phule College, Sangamner</small></span><em>2022 · 76.83%</em></li>
        <li><span><b>SSC (CBSE)</b><small>Amrutvahini International School</small></span><em>2020 · 92.6%</em></li>
      </ul>
    </div>
  </div>`;
}

function renderFinder(body) {
  const filters = ['all', 'ai', 'fullstack', 'infra', 'data', 'lab'];
  let current = 'all';
  body.innerHTML = `
  <div class="finder">
    <nav class="finder__side" aria-label="Project folders">
      <p class="finder__group">Favourites</p>
      ${filters.map((f) => `<button data-f="${f}" class="${f === 'all' ? 'is-active' : ''}">${f === 'all' ? '🗂️ All Projects' : (f === 'lab' ? '🧪 ' : '📁 ') + FILTER_LABELS[f]}</button>`).join('')}
      <p class="finder__group">Elsewhere</p>
      <a href="${LINKS.github}" target="_blank" rel="noopener">🐙 GitHub ↗</a>
    </nav>
    <div class="finder__main">
      <div class="finder__path"><span>~/projects/</span><b class="finder__cwd">all</b></div>
      <div class="finder__grid"></div>
      <div class="finder__status"></div>
    </div>
  </div>`;
  const draw = () => {
    const list = ALL_PROJECTS.filter((p) => current === 'all' || p.filters.includes(current));
    $('.finder__grid', body).innerHTML = list.map((p) => `
      <button class="file" data-project="${p.id}">
        <span class="file__icon">${LAB.includes(p) ? '🧪' : '📁'}${p.award ? '<i class="file__badge">🏆</i>' : ''}${p.featured ? '<i class="file__star">★</i>' : ''}</span>
        <span class="file__name">${esc(p.title.split(':')[0])}</span>
        <span class="file__meta">${esc(p.stack.slice(0, 3).join(' · '))}</span>
      </button>`).join('');
    $('.finder__cwd', body).textContent = current;
    $('.finder__status', body).textContent = `${list.length} items · ★ featured · 🏆 award-winning · click to open`;
  };
  $$('[data-f]', body).forEach((b) => b.addEventListener('click', () => {
    current = b.dataset.f;
    $$('[data-f]', body).forEach((x) => x.classList.toggle('is-active', x === b));
    draw();
  }));
  draw();
}

function renderProject(p, body) {
  const list = (arr) => arr.map((x) => `<li>${esc(x)}</li>`).join('');
  body.innerHTML = `
  <article class="proj">
    <header class="proj__head">
      <p class="proj__tags">${p.filters.map((f) => FILTER_LABELS[f]).join(' · ')}</p>
      <h2>${esc(p.title)}</h2>
      ${p.award ? `<p class="proj__award">${esc(p.award)}</p>` : ''}
      ${p.role ? `<p class="proj__role"><b>Role:</b> ${esc(p.role)}</p>` : ''}
      <p class="proj__lead">${esc(p.summary)}</p>
      ${p.links.length ? `<div class="proj__links">${p.links.map(([l, u]) => `<a class="btn btn--primary btn--sm" href="${esc(u)}" target="_blank" rel="noopener">${esc(l)} ↗</a>`).join('')}</div>` : ''}
    </header>
    ${p.image ? `<img class="proj__shot" src="${esc(p.image)}" alt="${esc(p.title)} screenshot" loading="lazy" />` : ''}
    ${p.metrics.length ? `<div class="proj__metrics">${p.metrics.map(([n, l]) => `<div><b>${esc(n)}</b><small>${esc(l)}</small></div>`).join('')}</div>` : ''}
    ${p.problem ? `<div class="psr">
      <div><span>Problem</span><p>${esc(p.problem)}</p></div>
      <div><span>Solution</span><p>${esc(p.solution)}</p></div>
      <div><span>Result</span><p>${esc(p.result)}</p></div></div>` : ''}
    ${p.features.length ? `<h3 class="label">Key features</h3><ul class="ticks">${list(p.features)}</ul>` : ''}
    ${p.challenges.length ? `<h3 class="label">Challenges &amp; lessons</h3>${p.challenges.map(([t, d]) => `<details><summary>${esc(t)}</summary><p>${esc(d)}</p></details>`).join('')}` : ''}
    <h3 class="label">Stack</h3>
    <ul class="chips">${list(p.stack)}</ul>
  </article>`;
}

function renderResume(body) {
  body.innerHTML = `
  <div class="pdf">
    <div class="pdf__bar">
      <span>📄 Utkarsh_Waghmare_Resume.pdf</span>
      <span class="pdf__actions">
        <a class="btn btn--ghost btn--sm" href="${RESUME}" target="_blank" rel="noopener">Open in new tab ↗</a>
        <button class="btn btn--primary btn--sm" data-action="resume">Download</button>
      </span>
    </div>
    <object class="pdf__view" data="${RESUME}#view=FitH&toolbar=0" type="application/pdf" aria-label="Resume PDF">
      <div class="pdf__fallback">
        <p>Your browser can't show PDFs inline.</p>
        <a class="btn btn--primary" href="${RESUME}" target="_blank" rel="noopener">Open the resume ↗</a>
      </div>
    </object>
  </div>`;
}

function renderSkills(body) {
  const groups = ['All', ...SKILLS.map((g) => g.group)];
  const rows = SKILLS.flatMap((g) => g.items.map(([name, icon]) => ({ name, icon, group: g.group })));
  let pid = 1000;
  rows.forEach((r) => { r.pid = pid += 7 + (r.name.length % 13); });
  body.innerHTML = `
  <div class="monitor">
    <div class="monitor__tabs" role="tablist">${groups.map((g, i) => `<button role="tab" class="${i ? '' : 'is-active'}" data-g="${esc(g)}">${esc(g)}</button>`).join('')}</div>
    <div class="monitor__load">
      <span>System load: <b>shipping</b></span>
      <svg viewBox="0 0 200 30" preserveAspectRatio="none" aria-hidden="true"><polyline class="spark" points="0,22 15,18 30,20 45,12 60,15 75,8 90,14 105,6 120,10 135,4 150,9 165,5 180,7 200,3" /></svg>
    </div>
    <div class="monitor__table" role="table">
      <div class="tr th" role="row"><span>PID</span><span>Process</span><span>Group</span><span>Status</span></div>
      <div class="tbody"></div>
    </div>
    <p class="monitor__foot">Processes: ${rows.length} · Threads: too many · Zombie processes: 0 (all skill bars killed)</p>
  </div>`;
  const draw = (g) => {
    $('.tbody', body).innerHTML = rows.filter((r) => g === 'All' || r.group === g).map((r) => `
      <div class="tr" role="row"><span class="mono">${r.pid}</span><span>${r.icon ? `<i class="${r.icon}"></i>` : '<i class="dotico"></i>'}${esc(r.name)}</span><span class="muted">${esc(r.group)}</span><span class="ok">● running</span></div>`).join('');
  };
  $$('[data-g]', body).forEach((b) => b.addEventListener('click', () => {
    $$('[data-g]', body).forEach((x) => x.classList.toggle('is-active', x === b));
    draw(b.dataset.g);
  }));
  draw('All');
}

function renderExperience(body) {
  body.innerHTML = `
  <div class="xp">
    <h3 class="label">Work</h3>
    <ol class="tl">
      <li>
        <span class="tl__date">Apr 2025 – Sep 2025 · Pune</span>
        <h4>Project Development Intern · <em>CampusDekho.ai</em></h4>
        <ul class="ticks">
          <li>Co-developed a <b>College Predictor</b> and <b>Preference List Generator</b> that earned <b>INR 5L in their first year</b>.</li>
          <li>Integrated <b>payment gateway and UPI APIs</b>; testing, debugging, code reviews and deployment.</li>
          <li>Counselled <b>500+ Class 12 applicants</b>, turning rank and cutoff data into personal shortlists.</li>
          <li>Sized the market and found counsellor capacity was the growth bottleneck.</li>
        </ul>
      </li>
      <li><span class="tl__date">Leadership</span><h4>Department Representative (E&amp;TC) · <em>PICT Training &amp; Placement Cell</em></h4></li>
      <li><span class="tl__date">Leadership</span><h4>Marketing Head · <em>PICT Entrepreneurship Development Cell</em></h4></li>
    </ol>
    <h3 class="label">Trophy shelf</h3>
    <div class="shelf">
      <div class="trophy"><span>🥇</span><b>1st Runner-Up</b><small>HackXLerate 2025 · ByteXL</small><button class="linkish" data-project="webnav">Web Navigator AI →</button></div>
      <div class="trophy"><span>🥈</span><b>2nd Runner-Up</b><small>Global Digital Health Summit 2025</small><button class="linkish" data-project="meds">Meds-AI →</button></div>
      <div class="trophy"><span>🏅</span><b>Finalist · Top 8</b><small>Cavista Technologies Hackathon 2026</small></div>
      <div class="trophy"><span>🏅</span><b>Finalist</b><small>Odoo x SNS Coimbatore Hackathon 2026</small></div>
    </div>
  </div>`;
}

function renderIncidents(body) {
  body.innerHTML = `
  <div class="inc">
    <nav class="inc__list" aria-label="Incidents">${INCIDENTS.map((n, i) => `
      <button data-i="${i}" class="${i ? '' : 'is-active'}">
        <span class="inc__id">${n.id} <i class="sev sev--${n.sev === 'CHANGE' ? 'chg' : n.sev.slice(-1)}">${n.sev}</i></span>
        <b>${esc(n.title)}</b><small>${esc(n.project)} · RESOLVED</small>
      </button>`).join('')}</nav>
    <article class="inc__doc"></article>
  </div>`;
  const show = (i) => {
    const n = INCIDENTS[i];
    $('.inc__doc', body).innerHTML = `
      <p class="inc__meta"><span class="mono">${n.id}</span> · ${esc(n.project)} · <span class="ok">● RESOLVED</span></p>
      <h2>${esc(n.title)}</h2>
      <dl class="pm">
        <dt>Impact</dt><dd>${esc(n.impact)}</dd>
        <dt>Root cause</dt><dd>${esc(n.cause)}</dd>
        <dt>Detection</dt><dd>${esc(n.detect)}</dd>
        <dt>Fix</dt><dd>${esc(n.fix)}</dd>
      </dl>
      <p class="pm__lesson">💡 ${esc(n.lesson)}</p>`;
  };
  $$('[data-i]', body).forEach((b) => b.addEventListener('click', () => {
    $$('[data-i]', body).forEach((x) => x.classList.toggle('is-active', x === b));
    show(+b.dataset.i);
  }));
  show(0);
}

function renderMail(body, win) {
  body.innerHTML = `
  <form class="mail" novalidate>
    <div class="mail__toolbar">
      <button class="btn btn--primary btn--sm" type="submit">Send ➤</button>
      <span class="muted">New message</span>
    </div>
    <label class="mail__row"><span>To:</span><input value="Utkarsh Waghmare <${CONTACT_EMAIL}>" readonly tabindex="-1" /></label>
    <label class="mail__row"><span>Name:</span><input name="name" required autocomplete="name" placeholder="Your name" /></label>
    <label class="mail__row"><span>Email:</span><input name="email" type="email" required autocomplete="email" placeholder="you@company.com" /></label>
    <label class="mail__row"><span>Subject:</span><input name="subject" placeholder="Let's talk about a role" /></label>
    <textarea name="message" required placeholder="Hi Utkarsh, …"></textarea>
    <input type="text" name="_gotcha" tabindex="-1" autocomplete="off" aria-hidden="true" class="hp" />
    <div class="mail__foot">
      <p class="mail__status" role="status"></p>
      <span class="muted">or <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a> · <a href="${LINKS.linkedin}" target="_blank" rel="noopener">LinkedIn ↗</a></span>
    </div>
  </form>`;
  const form = $('form', body);
  const status = $('.mail__status', body);
  win.onArg = (arg) => { if (arg.subject) form.subject.value = arg.subject; form.name.focus(); };
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!form.checkValidity()) { status.textContent = 'Please add your name, a valid email and a message.'; status.className = 'mail__status is-err'; return; }
    const d = Object.fromEntries(new FormData(form));
    if (d._gotcha) return;
    status.textContent = 'Sending…'; status.className = 'mail__status';
    try {
      const how = await submitContact({ name: d.name, email: d.email, message: (d.subject ? `Subject: ${d.subject}\n\n` : '') + d.message });
      if (how === 'mailto') { status.textContent = 'Opening your email app…'; return; }
      form.reset();
      status.textContent = '✓ Delivered. I\'ll reply soon!'; status.className = 'mail__status is-ok';
      toast({ glyph: '✉️', title: 'Message sent', text: 'Thanks for reaching out. Utkarsh will get back to you.' });
    } catch {
      status.textContent = `Couldn't send. Email me at ${CONTACT_EMAIL}.`; status.className = 'mail__status is-err';
    }
  });
}

function renderTrash(body) {
  body.innerHTML = `
  <div class="trash">
    <p class="muted">Ideas I tried, learned from, and threw away.</p>
    <ul>${TRASH.map(([f, d]) => `<li><span class="trash__file">🗎</span><span><b>${esc(f)}</b><small>${esc(d)}</small></span></li>`).join('')}</ul>
    <button class="btn btn--ghost btn--sm trash__empty">Empty Trash</button>
  </div>`;
  $('.trash__empty', body).addEventListener('click', () =>
    toast({ glyph: '🗑️', title: "Can't empty Trash", text: 'These are lessons learned. They stay.' }));
}

/* ---------- Terminal ---------- */
function renderTerminal(body, win) {
  body.innerHTML = `
  <div class="term">
    <div class="term__out" aria-live="polite"></div>
    <form class="term__line" autocomplete="off">
      <label class="term__prompt">utkarsh@os <span>~</span> $</label>
      <input type="text" spellcheck="false" aria-label="Terminal command" />
    </form>
  </div>`;
  const out = $('.term__out', body);
  const input = $('input', body);
  const term = $('.term', body);
  const hist = [];
  let hi = 0;
  const print = (html, cls = '') => {
    const d = document.createElement('div');
    d.className = 'tline ' + cls; d.innerHTML = html; out.appendChild(d);
    term.scrollTop = term.scrollHeight;
  };
  const C = {
    help: () => [
      'UtkarshOS shell. Commands:',
      '  <b>whoami</b>  <b>neofetch</b>  <b>about</b>  <b>skills</b>  <b>awards</b>',
      '  <b>ls</b>                 list projects',
      '  <b>open</b> &lt;name&gt;        open a project or app (e.g. open lenny, open mail)',
      '  <b>apps</b>               list apps',
      '  <b>incidents</b>          debugging postmortems',
      '  <b>contact</b> · <b>resume</b> · <b>wallpaper</b> · <b>clear</b> · <b>exit</b>',
      '  <span class="t-dim">psst: sudo hire-me</span>',
    ],
    whoami: () => ['<span class="t-acc">Utkarsh Waghmare</span>, Full-Stack &amp; AI Engineer', 'B.E. E&amp;TC @ PICT Pune · 2027 · open to SDE / AI roles'],
    neofetch: () => {
      const art = [
        ' _   ___      __    ',
        '| | | \\ \\    / /    ',
        '| |_| |\\ \\/\\/ /  _  ',
        ' \\___/  \\_/\\_/  (_) ',
      ].map((l) => `<span class="t-acc">${esc(l)}</span>`);
      const blank = ' '.repeat(20);
      const info = [
        '<span class="t-acc">utkarsh</span>@<span class="t-acc">utkarshOS</span>',
        '-------------------',
        '<b>OS</b>: UtkarshOS 2027.1 (Final Year)',
        '<b>Host</b>: PICT, Pune',
        '<b>Role</b>: Full-Stack &amp; AI Engineer',
        '<b>Shell</b>: zsh + too much coffee',
        '<b>Stack</b>: Python, FastAPI, React, PostgreSQL',
        '<b>AI</b>: RAG, agents, LangGraph, Claude, Gemini',
        '<b>Status</b>: <span class="t-ok">open to SDE / AI roles</span>',
      ];
      return info.map((l, i) => (art[i] || blank) + '  ' + l);
    },
    about: () => ['I build AI-powered web apps that cite their sources,', 'survive real users, and stay up in production.', 'Type <b>open about</b> for the full story.'],
    skills: () => SKILLS.slice(0, 7).map((g) => `<span class="t-acc">${esc(g.group.padEnd(15))}</span>${g.items.map((i) => esc(i[0])).join(', ')}`),
    ls: () => [...ALL_PROJECTS.map((p) => `<span class="t-acc">${p.id.padEnd(9)}</span>${esc(p.title)}${p.award ? ' 🏆' : ''}`), '', 'Type <b>open &lt;name&gt;</b> to open one.'],
    apps: () => [Object.keys(APPS).map((k) => `<span class="t-acc">${k}</span>`).join('  ')],
    open: (a) => {
      const alias = { mail: 'contact', cv: 'resume', incidents: 'notes', monitor: 'skills', finder: 'projects', me: 'about' };
      const key = alias[a] || a;
      if (ALL_PROJECTS.some((p) => p.id === key)) { openProject(key); return [`Opening ${key}…`]; }
      if (APPS[key]) { openApp(key); return [`Opening ${APPS[key].title}…`]; }
      return [`open: "${esc(a)}" not found. Try <b>ls</b> or <b>apps</b>.`];
    },
    incidents: () => INCIDENTS.map((n) => `<span class="t-acc">${n.id}</span>  ${esc(n.title)}  <span class="t-ok">RESOLVED</span>`).concat(['', 'Type <b>open incidents</b> for the postmortems.']),
    awards: () => ['🥇 1st Runner-Up · HackXLerate 2025', '🥈 2nd Runner-Up · Global Digital Health Summit 2025', '🏅 Finalist (Top 8) · Cavista Technologies Hackathon 2026', '🏅 Finalist · Odoo x SNS Coimbatore Hackathon 2026'],
    contact: () => [`email     <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>`, `github    <a href="${LINKS.github}" target="_blank" rel="noopener">github.com/beutkarshh</a>`, `linkedin  <a href="${LINKS.linkedin}" target="_blank" rel="noopener">in/utkarsh-waghmare</a>`, 'or type <b>open mail</b>'],
    resume: () => { downloadResume(); return ['Downloading Utkarsh_Waghmare_Resume.pdf…']; },
    wallpaper: () => { cycleWallpaper(); return [`Wallpaper → ${document.body.dataset.wall}`]; },
    date: () => [new Date().toString()],
    echo: (a, raw) => [esc(raw)],
    history: () => hist.map((h, i) => `  ${i + 1}  ${esc(h)}`),
    clear: () => { out.innerHTML = ''; return null; },
    exit: () => { closeWin(win); return null; },
    sudo: (a) => {
      if (!a.startsWith('hire')) return ['Nice try. 😄 Try <b>sudo hire-me</b>.'];
      setTimeout(() => openApp('contact', { subject: "Let's talk about a role" }), 900);
      return ['[sudo] password for recruiter: ********', '<span class="t-ok">Access granted.</span> Opening Mail…'];
    },
    rm: () => ['rm: refusing. I leave shared servers as I found them.'],
    reboot: () => { boot(true); return ['Rebooting…']; },
    shutdown: () => { shutdown(); return null; },
    vim: () => ['You are now trapped in vim. Just kidding. Type <b>help</b>.'],
    coffee: () => ['☕ Brewing… done. Productivity +20%.'],
  };
  const run = (raw) => {
    const line = raw.trim();
    print(`<span class="term__prompt">utkarsh@os <span>~</span> $</span> ${esc(line)}`);
    if (!line) return;
    hist.push(line); hi = hist.length;
    const [cmd, ...rest] = line.split(/\s+/);
    const restRaw = rest.join(' ');
    const fn = C[cmd.toLowerCase()];
    const res = fn ? fn(restRaw.toLowerCase(), restRaw) : [`zsh: command not found: ${esc(cmd)}. Type <b>help</b>.`];
    res?.forEach((l) => print(l, 'tline--out'));
  };
  win.run = run;
  $('form', body).addEventListener('submit', (e) => { e.preventDefault(); run(input.value); input.value = ''; });
  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowUp' && hi > 0) { input.value = hist[--hi]; e.preventDefault(); }
    else if (e.key === 'ArrowDown') { hi = Math.min(hi + 1, hist.length); input.value = hist[hi] || ''; e.preventDefault(); }
    else if (e.key === 'Tab') {
      e.preventDefault();
      const [c, arg] = input.value.split(' ');
      if (arg !== undefined && c === 'open') {
        const m = [...ALL_PROJECTS.map((p) => p.id), ...Object.keys(APPS)].filter((x) => x.startsWith(arg));
        if (m.length === 1) input.value = 'open ' + m[0];
      } else {
        const m = Object.keys(C).filter((x) => x.startsWith(c));
        if (m.length === 1) input.value = m[0] + ' ';
      }
    }
  });
  term.addEventListener('click', () => { if (!getSelection().toString()) input.focus(); });
  print('Last login: ' + new Date().toDateString() + ' on ttys001');
  print('Type <b>help</b> to get started. Try <b>neofetch</b>.', 'tline--dim');
}

/* =========================================================
   Boot / shutdown
   ========================================================= */
const BOOT_LINES = [
  'UtkarshOS BIOS v20.27  (c) Utkarsh Waghmare',
  'CPU: Caffeinated Engineer @ 8.52 GHz (CGPA-boosted)',
  'Memory test: 1,500 students ......... OK',
  'Detecting drives: /projects (6)  /lab (2)  /incidents (5)',
  '',
  '[  <g>OK</g>  ] Started postgresql.service (pgvector enabled)',
  '[  <g>OK</g>  ] Started fastapi.service on :8000',
  '[  <g>OK</g>  ] Started nginx.service (21 co-hosted apps untouched)',
  '[  <g>OK</g>  ] Test suite: 230 passed, 0 failed',
  '[  <g>OK</g>  ] Loaded hallucination-guard: answers cite sources',
  '[ <y>WARN</y> ] Coffee level low',
  '[  <g>OK</g>  ] Reached target <b>hireable.target</b>',
];

let booting = false;
async function boot(force = false) {
  if (booting) return;
  booting = true;
  const el = $('#boot');
  const log = $('#bootLog');
  const quick = !force && sessionStorage.getItem('booted');
  let skipped = false;
  const skip = () => { skipped = true; };
  el.hidden = false; el.classList.remove('is-done', 'is-logo');
  log.innerHTML = '';
  wins.forEach((w) => w.el.remove()); wins.clear(); updateDock(); focusWin(null);
  addEventListener('keydown', skip, { once: true });
  el.addEventListener('click', skip, { once: true });

  if (!quick) {
    for (const l of BOOT_LINES) {
      if (skipped) break;
      log.innerHTML += (l || '&nbsp;') + '\n';
      await sleep(l.startsWith('[') ? 160 : 110);
    }
    await sleep(skipped ? 0 : 350);
  }
  el.classList.add('is-logo');
  await sleep(skipped ? 250 : (quick ? 700 : 1300));
  el.classList.add('is-done');
  await sleep(450);
  el.hidden = true;
  removeEventListener('keydown', skip);
  sessionStorage.setItem('booted', '1');
  booting = false;
  openApp('welcome');
  setTimeout(() => toast({
    glyph: '📬', title: 'Utkarsh is open to work',
    text: 'Internships & full-time SDE / AI roles. Click to send a message.',
    onClick: () => openApp('contact', { subject: "Let's talk about a role" }), timeout: 9000,
  }), 2500);
}

function shutdown() {
  const s = $('#shutdown');
  s.hidden = false;
  wins.forEach((w) => w.el.remove()); wins.clear(); updateDock(); focusWin(null);
  $('button', s).onclick = () => { s.hidden = true; boot(true); };
}

boot();
