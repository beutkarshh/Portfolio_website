/* =========================================================
   Portfolio interactions
   ========================================================= */

const EMAIL = 'utkarshwaghmare2004@gmail.com';

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Theme ---------- */
$('#themeToggle').addEventListener('click', () => {
  const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
});

/* ---------- Mobile menu ---------- */
const menuBtn = $('#menuToggle');
const navLinks = $('#navLinks');
menuBtn.addEventListener('click', () => {
  const open = navLinks.classList.toggle('is-open');
  menuBtn.setAttribute('aria-expanded', open);
  menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
});
$$('a', navLinks).forEach((a) => a.addEventListener('click', () => {
  navLinks.classList.remove('is-open');
  menuBtn.setAttribute('aria-expanded', 'false');
}));

/* ---------- Skills ---------- */
$('#skillsGrid').innerHTML = SKILLS.map((g) => `
  <div class="skill-group card reveal">
    <h3>${esc(g.group)}</h3>
    <ul>${g.items.map(([name, icon]) => `<li>${icon ? `<i class="${icon}" aria-hidden="true"></i>` : ''}${esc(name)}</li>`).join('')}</ul>
  </div>`).join('');

/* ---------- Projects ---------- */
const FILTER_LABELS = { ai: 'AI / GenAI', fullstack: 'Full-Stack', infra: 'Backend & Infra', data: 'Data' };

function projectCard(p) {
  const thumb = p.image
    ? `<img src="${esc(p.image)}" alt="${esc(p.title)} screenshot" loading="lazy" />`
    : `<div class="thumb-fallback" aria-hidden="true"><span>${esc(p.title.split(':')[0])}</span></div>`;
  return `
  <article class="project card reveal${p.featured ? ' project--featured' : ''}" data-filters="${p.filters.join(' ')}">
    <div class="project__thumb">${thumb}${p.featured ? '<span class="ribbon">Featured</span>' : ''}</div>
    <div class="project__body">
      <ul class="project__tags">${p.filters.map((f) => `<li>${FILTER_LABELS[f]}</li>`).join('')}</ul>
      <h3>${esc(p.title)}</h3>
      ${p.award ? `<p class="project__award">${esc(p.award)}</p>` : ''}
      <p>${esc(p.summary)}</p>
      ${p.metrics.length ? `<ul class="metrics">${p.metrics.map(([n, l]) => `<li><strong>${esc(n)}</strong><span>${esc(l)}</span></li>`).join('')}</ul>` : ''}
      <ul class="stack">${p.stack.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
      <div class="project__actions">
        <button class="btn btn--small btn--primary" data-open="${p.id}">Case study</button>
        ${p.links.map(([l, u]) => `<a class="btn btn--small btn--ghost" href="${esc(u)}" target="_blank" rel="noopener">${esc(l)} ↗</a>`).join('')}
      </div>
    </div>
  </article>`;
}
$('#projectsGrid').innerHTML = PROJECTS.map(projectCard).join('');

// Filters
$$('.filters .chip').forEach((btn) => btn.addEventListener('click', () => {
  $$('.filters .chip').forEach((b) => b.classList.toggle('is-active', b === btn));
  const f = btn.dataset.filter;
  $$('.project').forEach((card) => {
    const show = f === 'all' || card.dataset.filters.split(' ').includes(f);
    card.hidden = !show;
  });
}));

// Case-study modal
const modal = $('#projectModal');
function openProject(id) {
  const p = PROJECTS.find((x) => x.id === id);
  if (!p) return;
  const section = (title, body) => body ? `<h4>${title}</h4>${body}` : '';
  $('#modalContent').innerHTML = `
    <p class="eyebrow">${p.filters.map((f) => FILTER_LABELS[f]).join(' · ')}</p>
    <h3 id="modalTitle">${esc(p.title)}</h3>
    ${p.award ? `<p class="project__award">${esc(p.award)}</p>` : ''}
    ${p.role ? `<p class="muted"><strong>Role:</strong> ${esc(p.role)}</p>` : ''}
    <p>${esc(p.summary)}</p>
    ${p.problem ? `<div class="psr">
      <div><span>Problem</span><p>${esc(p.problem)}</p></div>
      <div><span>Solution</span><p>${esc(p.solution)}</p></div>
      <div><span>Result</span><p>${esc(p.result)}</p></div>
    </div>` : ''}
    ${section('Key features', p.features.length ? `<ul class="ticks">${p.features.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>` : '')}
    ${section('Challenges &amp; what I learned', p.challenges.length ? p.challenges.map(([t, d]) => `<details><summary>${esc(t)}</summary><p>${esc(d)}</p></details>`).join('') : '')}
    ${section('Stack', `<ul class="stack">${p.stack.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>`)}
    ${p.links.length ? `<div class="project__actions">${p.links.map(([l, u]) => `<a class="btn btn--small btn--primary" href="${esc(u)}" target="_blank" rel="noopener">${esc(l)} ↗</a>`).join('')}</div>` : ''}
  `;
  modal.showModal();
  modal.scrollTop = 0;
}
document.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-open]');
  if (btn) openProject(btn.dataset.open);
});
$('#modalClose').addEventListener('click', () => modal.close());
modal.addEventListener('click', (e) => { if (e.target === modal) modal.close(); });

/* ---------- Scroll reveal ---------- */
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add('is-visible'); revealObs.unobserve(en.target); }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
$$('.reveal').forEach((el) => revealObs.observe(el));

/* ---------- Counters ---------- */
const countObs = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (!en.isIntersecting) return;
    const el = en.target;
    const target = +el.dataset.count;
    const suffix = el.dataset.suffix || '';
    countObs.unobserve(el);
    if (reduceMotion) { el.textContent = target.toLocaleString('en-IN') + suffix; return; }
    const start = performance.now();
    const dur = 1400;
    (function tick(now) {
      const t = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = Math.round(target * eased).toLocaleString('en-IN') + suffix;
      if (t < 1) requestAnimationFrame(tick);
    })(start);
  });
}, { threshold: 0.6 });
$$('[data-count]').forEach((el) => countObs.observe(el));

/* ---------- Active nav link + back-to-top ---------- */
const sections = $$('main section[id]');
const toTop = $('#toTop');
const header = $('.nav');
function onScroll() {
  const y = scrollY;
  toTop.classList.toggle('is-visible', y > 600);
  header.classList.toggle('is-scrolled', y > 10);
  let current = '';
  sections.forEach((s) => { if (y >= s.offsetTop - 120) current = s.id; });
  $$('.nav__links a').forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === '#' + current));
}
addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* ---------- Interactive terminal ---------- */
const termOut = $('#termOut');
const termInput = $('#termInput');
const termBody = $('#termBody');
const history = [];
let histIdx = 0;

const COMMANDS = {
  help: () => [
    'Available commands:',
    '  <b>whoami</b>      who is this guy?',
    '  <b>about</b>       short bio',
    '  <b>skills</b>      tech I use',
    '  <b>projects</b>    things I built (try: <b>open lenny</b>)',
    '  <b>awards</b>      hackathon results',
    '  <b>contact</b>     ways to reach me',
    '  <b>resume</b>      download my CV',
    '  <b>theme</b>       toggle light/dark',
    '  <b>clear</b>       clear the screen',
  ],
  whoami: () => ['<span class="t-accent">Utkarsh Waghmare</span>, Full-Stack &amp; AI Engineer', 'B.E. E&amp;TC @ PICT Pune · 2027 batch · open to SDE / AI roles'],
  about: () => ['I build AI-powered web apps that cite their sources,', 'survive real users, and stay up in production.', 'Into: RAG, AI agents, FastAPI, React, PostgreSQL, Linux ops.'],
  skills: () => SKILLS.slice(0, 7).map((g) => `<span class="t-accent">${esc(g.group.padEnd(15))}</span>${g.items.map((i) => esc(i[0])).join(', ')}`),
  ls: () => COMMANDS.projects(),
  projects: () => [...PROJECTS.map((p) => `  <span class="t-accent">${p.id.padEnd(8)}</span> ${esc(p.title)}`), '', 'Type <b>open &lt;name&gt;</b> to read the case study.'],
  open: (arg) => {
    const p = PROJECTS.find((x) => x.id === arg);
    if (!p) return [`open: project "${esc(arg || '')}" not found. Try <b>projects</b>.`];
    setTimeout(() => openProject(p.id), 250);
    return [`Opening ${esc(p.title)}…`];
  },
  awards: () => ['🥇 1st Runner-Up · HackXLerate 2025', '🥈 2nd Runner-Up · Global Digital Health Summit 2025', '🏅 Finalist (Top 8) · Cavista Technologies Hackathon 2026', '🏅 Finalist · Odoo x SNS Coimbatore Hackathon 2026'],
  contact: () => [`email    <a href="mailto:${EMAIL}">${EMAIL}</a>`, 'github   <a href="https://github.com/beutkarshh" target="_blank" rel="noopener">github.com/beutkarshh</a>', 'linkedin <a href="https://www.linkedin.com/in/utkarsh-waghmare-39a068254/" target="_blank" rel="noopener">in/utkarsh-waghmare</a>'],
  resume: () => { const a = document.createElement('a'); a.href = 'assets/Utkarsh_Waghmare_Resume.pdf'; a.download = ''; a.click(); return ['Downloading CV…']; },
  theme: () => { $('#themeToggle').click(); return [`Theme set to ${document.documentElement.getAttribute('data-theme')}.`]; },
  clear: () => { termOut.innerHTML = ''; return null; },
  sudo: (arg) => {
    if (!arg.startsWith('hire')) return ['Nice try. 😄 Try <b>sudo hire-me</b>.'];
    setTimeout(() => { location.hash = '#contact'; }, 900);
    return ['[sudo] password for recruiter: ********', '<span class="t-accent">Access granted.</span> Redirecting to contact…'];
  },
  'rm': () => ['rm: refusing to delete production. I leave shared servers as I found them.'],
  exit: () => ['There is no escape. Try <b>help</b>.'],
};

function print(html, cls = '') {
  const line = document.createElement('div');
  line.className = 'term-line ' + cls;
  line.innerHTML = html;
  termOut.appendChild(line);
}
function run(raw) {
  const input = raw.trim();
  print(`<span class="prompt">➜ <span>~</span></span> ${esc(input)}`);
  if (!input) return;
  history.push(input); histIdx = history.length;
  const [cmd, ...rest] = input.split(/\s+/);
  const fn = COMMANDS[cmd.toLowerCase()];
  const out = fn ? fn(rest.join(' ').toLowerCase()) : [`command not found: ${esc(cmd)}. Type <b>help</b>.`];
  if (out) out.forEach((l) => print(l, 'out'));
  termBody.scrollTop = termBody.scrollHeight;
}

$('#termForm').addEventListener('submit', (e) => {
  e.preventDefault();
  run(termInput.value);
  termInput.value = '';
});
termInput.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowUp' && histIdx > 0) { termInput.value = history[--histIdx]; e.preventDefault(); }
  if (e.key === 'ArrowDown') { histIdx = Math.min(histIdx + 1, history.length); termInput.value = history[histIdx] || ''; e.preventDefault(); }
  if (e.key === 'Tab') {
    e.preventDefault();
    const m = Object.keys(COMMANDS).filter((c) => c.startsWith(termInput.value));
    if (m.length === 1) termInput.value = m[0] + ' ';
  }
});
termBody.addEventListener('click', () => { if (!getSelection().toString()) termInput.focus({ preventScroll: true }); });

// Intro: auto-type "whoami", then hand over
(async function intro() {
  const type = async (text) => {
    const line = document.createElement('div');
    line.className = 'term-line';
    line.innerHTML = '<span class="prompt">➜ <span>~</span></span> <span class="typed"></span>';
    termOut.appendChild(line);
    const t = $('.typed', line);
    for (const ch of text) { t.textContent += ch; await new Promise((r) => setTimeout(r, reduceMotion ? 0 : 70)); }
    await new Promise((r) => setTimeout(r, reduceMotion ? 0 : 250));
  };
  await type('whoami');
  COMMANDS.whoami().forEach((l) => print(l, 'out'));
  print('');
  print('Type <b>help</b> to explore. Try <b>projects</b> or <b>sudo hire-me</b>.', 'out muted');
})();

/* ---------- Contact form (Google Form via js/contact.js) ---------- */
$('#contactForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const form = e.target;
  const status = $('#formStatus');
  if (!form.checkValidity()) { status.textContent = 'Please fill in every field with a valid email.'; status.className = 'form__status is-error'; return; }
  const data = Object.fromEntries(new FormData(form));
  if (data._gotcha) return; // honeypot filled → bot
  status.textContent = 'Sending…'; status.className = 'form__status';
  try {
    const how = await submitContact(data);
    if (how === 'mailto') { status.textContent = 'Opening your email app…'; return; }
    form.reset();
    status.textContent = "Thanks! I'll get back to you soon."; status.className = 'form__status is-ok';
  } catch {
    status.textContent = `Couldn't send. Please email me at ${EMAIL}.`; status.className = 'form__status is-error';
  }
});
