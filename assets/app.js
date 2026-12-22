/* ============================================================
   PyPath — Python Basics portal
   Data comes from data/lectures.json (generated from the course files)
   ============================================================ */

const STATE_KEY = 'pypath.done.v1';
const THEME_KEY = 'pypath.theme.v1';

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

const esc = (s) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const durSec = (l) => {
  if (typeof l.duration === 'number' && l.duration) return l.duration;
  const m = /^(\d+):(\d\d)$/.exec(l.durationLabel || '');
  return m ? Number(m[1]) * 60 + Number(m[2]) : 0;
};
const fmtDur = (sec) => {
  const s = Math.round(sec || 0);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
};

const ICONS = {
  video: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="5" width="14" height="14" rx="3"/><path d="m16.5 10 5-3v10l-5-3z"/></svg>',
  ppt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg>',
  lab: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M9 3h6M10 3v6l-5 8a2 2 0 0 0 1.7 3h10.6A2 2 0 0 0 19 17l-5-8V3"/><path d="M7.5 14h9"/></svg>',
  doc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M6 2h8l5 5v15H6z"/><path d="M14 2v5h5"/><path d="M9 13h6M9 17h4"/></svg>',
  dl: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><path d="m7 11 5 5 5-5"/><path d="M4 20h16"/></svg>',
  go: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h13"/><path d="m12 5 7 7-7 7"/></svg>',
  info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5 9-10"/></svg>',
  copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h8"/></svg>',
  ext: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6"/><path d="M20 4 10 14"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>',
  trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M9 7V5h6v2M6 7l1 13h10l1-13"/></svg>',
  sound: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5v5h3l4.5 3.5v-12L7 9.5z"/><path d="M15.5 9a4 4 0 0 1 0 6"/><path d="M18 6.5a7.5 7.5 0 0 1 0 11"/></svg>',
  mute: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5v5h3l4.5 3.5v-12L7 9.5z"/><path d="m16 10 4 4M20 10l-4 4"/></svg>',
  play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>',
  pause: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="7" y="5" width="3.6" height="14" rx="1"/><rect x="13.4" y="5" width="3.6" height="14" rx="1"/></svg>',
  prev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>',
  next: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>',
  speak: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5v5h3l4.5 3.5v-12L7 9.5z"/><path d="M15.5 9a4 4 0 0 1 0 6"/><path d="M18 6.5a7.5 7.5 0 0 1 0 11"/></svg>',
};

let SECTIONS = [];            // filled from data/sections.json
const COURSES = [
  { id: '1a', title: 'Python Basics', blurb: 'Zero to practice: the language, end to end.' },
  { id: '1b', title: 'Python Advanced', blurb: 'Objects, files, errors, imports, libraries and patterns.' },
  { id: '1c', title: 'Python AI Projects', blurb: 'Projects, machine learning, AI, and interview practice.' },
];

/* ---------------- state ---------------- */

const loadDone = () => {
  try { return new Set(JSON.parse(localStorage.getItem(STATE_KEY) || '[]')); }
  catch { return new Set(); }
};
let done = loadDone();

const saveDone = () => {
  try { localStorage.setItem(STATE_KEY, JSON.stringify([...done])); } catch { /* private mode */ }
  updateProgressUI();
};

const applyTheme = (t) => {
  document.documentElement.dataset.theme = t;
  const btn = $('#themeBtn');
  btn.setAttribute('aria-label', t === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
  try { localStorage.setItem(THEME_KEY, t); } catch { /* ignore */ }
};

let LECTURES = [];

/* progress is per course: lecture 3 exists in all three, so key on the course too */
const keyOf = (l) => `${l.course || '1a'}:${l.lec}`;

/* ---------------- rendering: roadmap ---------------- */

function renderRoadmap() {
  const grid = $('#roadmapGrid');
  const groups = COURSES.map((c) => {
    const secs = SECTIONS.filter((s) => s.course === c.id);
    if (!secs.length) return '';
    const items = LECTURES.filter((l) => l.course === c.id);
    const mins = Math.round(items.reduce((a, l) => a + durSec(l), 0) / 60);
    return `
      <div class="course-band">
        <div class="course-band-head">
          <span class="course-tag">${esc(c.id.toUpperCase())}</span>
          <h3>${esc(c.title)}</h3>
          <span class="meta">${secs.length} sections · ${items.length} lessons · ${mins} min</span>
        </div>
        <div class="step-grid">
          ${secs.map((s) => {
    const items = LECTURES.filter((l) => l.section === s.n);
    const finished = items.filter((l) => done.has(keyOf(l))).length;
    const pct = items.length ? Math.round((finished / items.length) * 100) : 0;
    const mins = Math.round(items.reduce((a, l) => a + durSec(l), 0) / 60);
    return `
            <a class="step" href="#curriculum" data-jump="${s.n}">
              <span class="k">Section ${s.icon}</span>
              <h4>${esc(s.title)}</h4>
              <p>${esc(s.blurb || '')}</p>
              <div class="bar" aria-hidden="true"><i style="width:${pct}%"></i></div>
              <p style="margin-top:8px;font-family:var(--mono);font-size:.72rem">${finished}/${items.length} · ${mins} min</p>
            </a>`;
          }).join('')}
        </div>
      </div>`;
  }).filter(Boolean);
  grid.innerHTML = groups.join('');
}

/* ---------------- rendering: curriculum ---------------- */

function matches(lec, q, filter) {
  if (filter === 'lab' && !lec.lab) return false;
  if (filter === 'ppt' && !lec.pptx) return false;
  if (filter === 'video' && !lec.video) return false;
  if (!q) return true;
  const hay = [
    lec.title, lec.slug, `lecture ${lec.lec}`, `lesson ${lec.lec}`,
    SECTIONS.find((s) => s.n === lec.section)?.title,
    ...(lec.lab?.exercises || []).flatMap((e) => [e.title, e.prompt, e.starter, e.solution]),
  ].join(' ').toLowerCase();
  return q.toLowerCase().split(/\s+/).filter(Boolean).every((w) => hay.includes(w));
}

function renderCurriculum(q = '', filter = 'all') {
  const body = $('#curriculumBody');
  let shown = 0;
  const blocks = COURSES.map((c) => {
    const secs = SECTIONS.filter((s) => s.course === c.id);
    const inner = secs.map((s) => {
      const items = LECTURES.filter((l) => l.section === s.n && matches(l, q, filter));
      if (!items.length) return '';
      shown += items.length;
      const mins = Math.round(items.reduce((a, l) => a + durSec(l), 0) / 60);
      return `
        <div class="sec-block" id="sec-${s.n}" data-section="${s.n}">
          <div class="sec-head">
            <span class="sec-num">Section ${s.icon}</span>
            <h3>${esc(s.title)}</h3>
            <span class="meta">${items.length} lessons · ${mins} min</span>
          </div>
          <div class="cards">
            ${items.map(cardHTML).join('')}
          </div>
        </div>`;
    }).filter(Boolean).join('');
    if (!inner) return '';
    const all = LECTURES.filter((l) => l.course === c.id);
    return `
      <div class="course-block" data-course="${c.id}">
        <div class="course-head">
          <span class="course-tag">${esc(c.id.toUpperCase())}</span>
          <h2>${esc(c.title)}</h2>
          <p>${esc(c.blurb)}</p>
          <span class="meta">${all.length} lessons · ${Math.round(all.reduce((a, l) => a + durSec(l), 0) / 60)} min</span>
        </div>
        ${inner}
      </div>`;
  }).filter(Boolean);

  body.innerHTML = blocks.join('');
  $('#emptyState').hidden = shown > 0;
  $('#resultCount').textContent = `${shown} of ${LECTURES.length} lessons`;
}

function cardHTML(l) {
  const isDone = done.has(keyOf(l));
  const badges = [
    l.video ? '<span class="badge video">video</span>' : '',
    l.pptx ? '<span class="badge ppt">slides</span>' : '',
    l.lab ? '<span class="badge lab">lab</span>' : '',
  ].filter(Boolean).join('');
  const exCount = l.lab?.exercises?.length || 0;
  return `
    <button class="card ${isDone ? 'is-done' : ''}" data-open="${l.lec}" data-course="${esc(l.course || '1a')}">
      <div class="card-top">
        <span class="progress-dot" aria-hidden="true"></span>
        <span class="card-num">L${String(l.lec).padStart(2, '0')}</span>
        <span class="card-badges">${badges}</span>
      </div>
      <h4>${esc(l.title)}</h4>
      <p>${esc(l.blurb || sectionBlurb(l))}</p>
      <div class="card-foot">
        <span>${l.durationLabel || fmtDur(durSec(l))}</span>
        <span>·</span>
        <span>${exCount ? exCount + ' exercises' : 'no lab'}</span>
        <span class="go">${isDone ? 'review' : 'open'} ${ICONS.go}</span>
      </div>
    </button>`;
}

const BLURBS = {
  1: 'Welcome, and three ways to run your first Python file.',
  2: 'Leave notes in code so the next reader — including you — understands it.',
  3: 'Print text, numbers and collections; control layout with sep, end and f-strings.',
  4: 'Store a name, a score or a price, and print it back.',
  5: 'Numbers and text are different kinds of value — and they behave differently.',
  6: 'Calculate, compare and combine the values you have stored.',
  7: 'Make the program listen: read what the user types.',
  8: 'Give results back in a clear, readable way.',
  9: 'Pass or fail, allowed or not — let the program decide.',
  10: 'Do the repeating for you, one item at a time.',
  11: 'Repeat while a condition holds, when you know only when to stop.',
  12: 'Stop a loop the moment you have found what you need.',
  13: 'Skip one item, then keep the loop going.',
  14: 'The polite placeholder when a block is not written yet.',
  15: 'The engine behind most counting loops, in its three forms.',
  16: 'Write the same lines once, then use them anywhere.',
  17: 'Give a function values to work with, instead of hard-coding them.',
  18: 'Hand a result back to your program so it can keep working.',
  19: 'Hold a group of values in order — students, prices, scores.',
  20: 'For values that should never change, like a point on a map.',
  21: 'Remove duplicates and compare two groups in one step.',
  22: 'Find things by name instead of by position.',
  23: 'Names, messages, emails: in Python, text is a string.',
  24: 'The number operators, applied to text — with a twist.',
  25: 'Cut out exactly the part of a string you need.',
  26: 'A toolbox for cleaning up messy text.',
  27: 'The shortcut experienced Python developers use every day.',
};
const sectionBlurb = (l) => BLURBS[l.lec] || '';

/* ---------------- progress ---------------- */

function updateProgressUI() {
  const total = LECTURES.length || 27;
  const pct = Math.round((done.size / total) * 100);
  const st = $('#statDone');
  if (st) st.textContent = pct + '%';
  const fp = $('#footerProgress');
  if (fp) fp.textContent = `${done.size} of ${total} lessons complete`;
  $$('.card').forEach((c) => {
    const id = `${c.dataset.course || '1a'}:${Number(c.dataset.open)}`;
    c.classList.toggle('is-done', done.has(id));
    const go = $('.go', c);
    if (go) go.innerHTML = `${done.has(id) ? 'review' : 'open'} ${ICONS.go}`;
  });
  renderRoadmap();
}

/* ---------------- lecture viewer ---------------- */

let currentLec = null;

/* previous/next walk the current course only */
function stepLesson(delta) {
  if (!currentLec) return;
  const list = LECTURES.filter((x) => x.course === currentLec.course);
  const i = list.findIndex((x) => x.lec === currentLec.lec);
  const next = list[i + delta];
  if (next) openLesson(next.lec, next.course);
}

/* a file row with two separate actions: View (in-page) and Download */
const docRow = (href, icon, cls, title, sub, deck = false) => `
  <div class="asset doc-row">
    <span class="ico ${cls}">${ICONS[icon]}</span>
    <span class="doc-info"><strong>${esc(title)}</strong><span>${esc(sub)}</span></span>
    <span class="doc-actions">
      <button class="btn btn-ghost btn-sm" data-view="${esc(href)}" data-title="${esc(title)}" data-deck="${deck ? '1' : ''}">${ICONS.doc} View</button>
      <a class="btn btn-ghost btn-sm" href="${esc(href)}" target="_blank" rel="noopener" title="Open this file in a new tab">${ICONS.ext} Open</a>
      <a class="btn btn-ghost btn-sm" href="${esc(href)}" download>${ICONS.dl} Download</a>
    </span>
  </div>`;

const assetRow = (href, icon, cls, title, sub, download) => `
  <a class="asset" href="${esc(href)}" ${download ? 'download' : 'target="_blank" rel="noopener"'}>
    <span class="ico ${cls}">${ICONS[icon]}</span>
    <span><strong>${esc(title)}</strong><span>${esc(sub)}</span></span>
    <span class="dl">${download ? ICONS.dl : ICONS.go}</span>
  </a>`;

function openLesson(lecNo, courseId) {
  stopDeck();
  const l = LECTURES.find((x) => x.lec === lecNo && (!courseId || x.course === courseId))
    || LECTURES.find((x) => x.lec === lecNo);
  if (!l) return;
  currentLec = l;
  const sec = SECTIONS.find((s) => s.n === l.section);

  const inCourse = LECTURES.filter((x) => x.course === l.course);
  const pos = inCourse.findIndex((x) => x.lec === l.lec) + 1;
  const course = COURSES.find((c) => c.id === l.course);
  $('#viewerCrumbs').textContent = `${course ? course.id.toUpperCase() + ' · ' + course.title + ' · ' : ''}Section ${sec.icon} ${sec.title} · Lecture ${pos} of ${inCourse.length}`;
  $('#viewerTitle').textContent = l.title;

  // Lesson videos hosted on Google Drive (deck base name -> file ID).
  const DRIVE_VIDEOS = {
    'S01_L01_welcome-and-setup': '1iREmIiUJaRAe2kA437OJ1xR6Aou3w6x0',
    'S01_L02_comments': '1kNTbf1oXT6KNMF7g5IEfz-9pZm4iz2ky',
    'S01_L03_the-print-function': '13sJnCK_bhS--klTF9hS-eVZUEDZQbKEf',
    'S01_L04_variables': '13JISf1XWndqgh8ORjNljJec_k1UMXUyM',
    'S01_L05_data-types': '1GhcHNWNKuyVpvSUvs28TypEsuh8TcShW',
    'S01_L06_operators': '1B_yUyxWTJ4lyh_i4QF4LkHJm0hI4Do1j',
    'S02_L07_getting-input': '1rd2fa4l1tPnDSZMGUlFGHcdl-8yVrXUl',
    'S02_L08_formatting-output': '10f5kDIAXJxhXBffT8D5UKdd0TNld881X',
    'S02_L09_if-elif-and-else': '1UFwklUT7Cge2Q7FdwQEzW2d6UfNDuPzy',
    'S03_L10_the-for-loop': '1OfmgcYWhnMLwLmC3_vibnJOXtE0bW70d',
    'S03_L11_the-while-loop': '1BESuBYoAmcRpl11cNDm8sLBlaltqW2M7',
    'S03_L12_stopping-early-with-break': '1kyeSTEtu-HJYBBYOozbFdV8_3_mrpeCB',
    'S03_L13_skipping-with-continue': '1TguGaXePV1KAd2QItIgLDcqO0CMcsCjU',
    'S03_L14_the-pass-placeholder': '1prQdIxq2BbS5sQm_33NIK7_4lXlvMRhO',
    'S03_L15_counting-with-range': '1wgPJAG21OGTyS5nZSKVBd2K25tD9aZqU',
    'S04_L16_defining-functions': '1rA265hBayw0vK27uT7fiV-NnHP95gmhM',
    'S04_L17_function-parameters': '1aaJraGFCaQkK8K1o3qn7Swl3NYDkClFa',
    'S04_L18_return-values': '1a6S3IgHCOUt54oC8fvRIUvXog9auGbaB',
    'S05_L19_lists': '17cxyeFpnhI2vbeb3iF9mm2c-ye8TQbOD',
    'S05_L20_tuples': '1OmMttkE_5Ok7YmRhvD2cFy3ZsUn96pRF',
    'S05_L21_sets': '1tg3krwyfUE4zz4aEHIMfQiDOvo29Y3eO',
    'S05_L22_dictionaries': '1bbPjWwSHpJcbOCtP5kxnmCXJpkjHh5h2',
    'S06_L23_strings': '1BHm4KvYcFMEGiDq0hIFl-B9omKNQnSZS',
    'S06_L24_string-operators': '13rO5sYS6u4CHKzfyKM7ilCFiWRUOfZkv',
    'S06_L25_string-slicing': '13YTsVnLQ_JrsqNyj3y2QpY-vj68_2mLN',
    'S06_L26_string-methods': '1sWV1ZsHFsXhYAcBMYqFyEpl7mjD0uf39',
    'S06_L27_list-comprehensions': '1vE4b2w8jKWs2sxz0EmtJCRZq_Sdwpetp',
    'S07_L01_welcome-and-setup': '1gFx2tYys0l4ThrKkdifdH5TBLoGHSs9r',
    'S07_L02_classes-blueprints-for-objects': '1--KdSjW5I8kEn9rUF0d89N3r-Paeyt3l',
    'S07_L03_objects-instances-of-a-class': '1cxGAdtuvErxOXwDPNgkNkaFjTuzxAsyY',
    'S07_L04_the-init-constructor': '1k-oODTYpnxdYGqaWWGdnjcYpTwTxtfoZ',
    'S07_L05_inheritance': '1n3X4cpyLosHZU2-KOy_homnV0HWYuc5r',
    'S07_L06_polymorphism': '1Vo66JKUbs6FdfK7twOq8J7l34JMu4uW6',
    'S07_L07_encapsulation': '12wXcqt_VJlemcwIz9HE6cMDv9f-zFp5E',
    'S07_L08_abstraction-with-abstract-classes': '1dJ7hjO-GBOQ82h0U_KIiLpqDNZTyvn65',
    'S07_L09_class-methods-with-classmethod': '1Oo_YhAnaGHMPAPkF0Z7v9ZlEOWsT4rFN',
    'S07_L10_instance-methods': '1OfKXM_i6a_0zX6VQrT6w-yyaLXpvgOj7',
    'S08_L11_opening-and-reading-files': '1UVlMkIrjD7Q4XMTJOEfQpNzDFeAwLibF',
    'S08_L12_file-modes-read-write-append': '1gwgFp4vA3HNU1BfF9V28vc2oSOVw_Pdg',
    'S08_L13_handling-errors-with-try-and-except': '1Q7vrMlI_r72CyxATA6JLzMbfEiYCkRqh',
    'S08_L14_try-except-else-and-finally': '1-B13WvRGqQGHPGjgHpbMg8XQ8H8W5G49',
    'S09_L15_importing-modules-with-import': '10buWpUnH2AGVl9idDNzTk9Sj6TkAUdfO',
    'S09_L16_import-aliases-with-as': '1t6gLEKVa5EgXROCUFOd_xD8GdN8Lw9Kz',
    'S09_L17_importing-names-with-from': '1rgrdmwGPg5aEmDnLWTc0TpkuViGnuZUe',
    'S09_L18_importing-from-submodules': '1SNzfQuF4bimol8kAIoNSLmAC6_5Lsb4W',
    'S09_L19_star-imports-with-import': '1NGqb7dwxVqDmpnkQeFZp0WAFghicWr-J',
    'S09_L20_installing-packages-with-pip': '1G6sqnPjyG-ZfHtVJJTm5WvM-Lc7fvURM',
    'S09_L21_organising-code-with-packages': '1QMSmm3xSYS21xa_TkyMa6f1lLb0tm11a',
    'S10_L22_numpy-arrays': '1wF8Pimbr1-A-1BNzMkhLoWSDZAkvrcv_',
    'S10_L23_pandas-dataframes': '1xnb-T8wQ-8mD5sSvGMh-lJi0J70cpriL',
    'S10_L24_charts-with-matplotlib': '1cJF6yLOmNo_clMp7dDZiW8dKuunSc4KY',
    'S10_L25_machine-learning-with-scikit-learn': '1O_GtflKwljTCa12BqPRKRF0gUP-2qmnp',
    'S10_L26_getting-started-with-tensorflow': '1Bqu-MtKXS_51y0mXOC4TfPprXMJLPnnM',
    'S10_L27_getting-started-with-pytorch': '1RYqtcrSmB5gKaHXq557p3aLAA-YtAb1u',
    'S11_L28_project-password-generator': '1Fn9VynwTj58eEtmPIA3ljhL_AUCqZZ8D',
    'S11_L29_project-number-guessing-game': '1hbwmQmkC8Y6ln2hwoasl6R6DA1Yr8RqA',
    'S11_L30_project-dice-roller': '15fy-pUqYPtyOUbIm5DRSThNd36sVCDWn',
    'S11_L31_project-rock-paper-scissors': '1eE7q8vnCUkcHjoWPBoeSptYSuVOjb4UU',
    'S11_L32_project-simple-calculator': '1UOR-K590HwcccG1NSvUp4b8ri1jOCQBc',
    'S11_L33_project-countdown-timer': '11LGEv9FA4xANhuBcczDGdXouRJvgumbJ',
    'S11_L34_project-unit-converter': '1UHl_rSc5wz-r3LOHuWqkwr1cMOmsG1gQ',
    'S12A_L35_lambda-functions': '1GsK6vtJUgrByZUw5UFh-uVdsMDExnIxL',
    'S12A_L36_the-map-function': '1ROiaBRHJNHkpOfQ4Qv9LQewbDEUieoun',
    'S12A_L37_the-filter-function': '1ErN4S2-XoUI1RzK7cJAfemLvi5GV4GJO',
    'S12A_L38_the-reduce-function': '1H-GvPv8vFr3j58_ZfSJzs0DZcG_29zrW',
    'S12A_L39_advanced-list-comprehensions': '1OQFk-1dnTVZT7sZN0TMbkJCrRZNSq7GU',
    'S12A_L40_dictionary-comprehensions': '1axnyIEDSQAe3RnDygwqH61Xsca-pH2IX',
    'S12A_L41_set-comprehensions': '155WHLDujVgmZVAOMen-FVR8sZP8SHRKY',
    'S12A_L42_generator-expressions': '1pXXlbTZYe0QUZUIsO01FhUfwZj__hlu8',
    'S12A_L43_recursive-functions': '1i3kDdpaVuLDJHTwTn0hdo9MSK4ZoOpj6',
    'S12A_L44_nested-functions': '1a3npfzPTtAj1QyBJY0eaPb1oIW5qRM5D',
    'S12B_L45_f-strings': '1UH20SReeplv-wxzcSw03QGUbnTg4Iuwv',
    'S12B_L46_string-formatting-with-format': '1rgSEtCwHwbstQU6xAyBmluubzdQtDT70',
    'S12B_L47_raw-strings': '1mfT9vGeQXrgoihMGalXqFwR5xj5NpdpW',
    'S12B_L48_multiline-strings': '1QYOa9i2oy8Fek4L9Tw67GXc_4pGwdGbl',
    'S12B_L49_reverse-and-step-slicing': '1BsVvx8GxAJ8PomVgg8597pUCCc2zjoa5',
    'S12B_L50_regular-expressions': '1dAKKMWzOmIzLeNR6yXq7r2Hx_fWdwmXH',
    'S12B_L51_string-interpolation': '1477monYXtGmatW-rbxViSz5N_DStrLLJ',
    'S12C_L52_decorators': '1FWoGFFKwxXsmZ1T2XgROe1GAoW5mNh74',
    'S12C_L53_generators-and-yield': '1ThwG_qtuqtvWuOBWnqI0kU4DsdfscnsM',
    'S12C_L54_iterators-and-next': '1QGvkMPK1bmp8-cG3UgIpnV2UOCDWW_MW',
    'S12C_L55_closures-and-nonlocal': '1GNOoUWJN030I1peVuwmGj9Mv2PM6EevE',
    'S12C_L56_flexible-arguments-with-args': '1-CGXaSMaZ2IP0offk_zzFpZC8ivKgVaQ',
    'S12C_L57_keyword-arguments-with-kwargs': '1s2SPEifXRkUaSF2NGQmLmchPRRS36cnS',
    'S12C_L58_unpacking-values': '1yCnvt6h4DBBPhQyQ6DB7ltUuBNMhXx8E',
    'S12C_L59_context-managers-and-with': '1JH-uerCJvm7kKqfwr2oGGxlD-s6VniEX',
    'S12C_L60_counting-loops-with-enumerate': '1cg29lmqh3W30Y5ZhDEbprQ0-S5SpzOoN',
    'S12C_L61_pairing-data-with-zip': '1CPN_JB2cYgsccgw_Yu5FHPq54mLH03qA',
    'S12D_L62_advanced-inheritance-with-super': '1H3FPGwG_qgteWWUGukBM4T1oVXVMH18k',
    'S12D_L63_multiple-inheritance-and-the-mro': '1nHpNYjkx53C0t5m9Q-0BttISR9Zg7nu2',
    'S12D_L64_polymorphism-and-duck-typing': '19JRv4iXNR7-m5X6RHUQpMRwGwWeO46Ce',
    'S12D_L65_encapsulation-and-name-mangling': '1YdkTp__IKc5TXTF9P0T6T-G913sCernz',
    'S12D_L66_abstract-base-classes-with-abc': '1noWFtu9seyMYRB04w6Pp4oBgK2Y51DUj',
    'S12D_L67_static-methods-with-staticmethod': '1s7fdccKef4Ct-gjKyP7wN5fX_dQfPmuS',
    'S12D_L68_alternative-constructors-classmethod': '1-McA1CdjCCwBU5QcaqOQXzDPxqO_gavA',
    'S12D_L69_properties-with-getters-and-setters': '152x78qnumuArEXCDMjNnzuwQ5Si0HTAH',
    'S12D_L70_magic-methods-and-operator-overloading': '1bInq-UoaGGWBgQlPji3cZopvvIINH-Wi',
    'S12D_L71_dataclasses-and-field-options': '19uG6xG7itivtAn7H8WSasto_FoDVvLZM',
    'S12E_L72_exception-handling-and-custom-errors': '12n0iDZ9-GkcaAR1jushsnbCb6FXENnmx',
    'S12E_L73_file-handling-json-csv-and-binary': '1Jj4qBTk55SbgIaMbFGFcgIG5-G1z0W5L',
    'S12E_L74_creating-your-own-modules-and-packages': '1Tcp-d8K4Ug6HDk29WUTysigZL0tKgxHU',
    'S12E_L75_multithreading-with-threadpoolexecutor': '1fIKFMkC-vJAi-Lem_JgJ03aomBGwfk7h',
    'S12E_L76_multiprocessing-with-pool': '1Rqsv3WpE5NDn5pu4wrnMfrzBwDwTvJCF',
    'S12E_L77_asynchronous-programming-with-asyncio': '10l05kAfp2vMjzVBfXS3q8Cwh9wlCL6uE',
    'S12E_L78_the-asyncio-event-loop': '1VKzprIqjl3c8MK2OuYprK75ymagf4Ii3',
    'S12E_L79_type-hinting-in-python': '10-ZABi4INGVWgZddKRO1CnXu4F6HWmZU',
    'S12E_L80_functional-programming-basics': '1W9xlQD-SuaYWl0iac7J7y8rQHUu4-oRx',
    'S12E_L81_design-patterns-factory-and-singleton': '1wiOc8k1oV872et2Hzd-tE31T-zoO_0op',
    'S12E_L82_dependency-injection': '1Au7mcBoZqbbIRM4FvdAXyOY0cfYmP76G',
    'S12E_L83_memory-management-in-python': '1KbPJb6sa0D_SouegVXiZ2GgW_d5Wo78p',
    'S12E_L84_profiling-and-optimization': '1Hi0kPfC1d7BzpA091_OZLr2mxGg2LO4a',
    'S12F_L85_the-singleton-pattern': '1YW_VgcmhF04FIb5SCVtx_YLSXdkHcSYQ',
    'S12F_L86_the-factory-pattern': '1qxpChulMGW16t5DWXrypXrLJXuVFtTh9',
    'S12F_L87_the-builder-pattern': '1ygUzM3bub7is6YkI2uCexZRgqIMqSLKK',
    'S12F_L88_the-adapter-pattern': '1jGU1nLw0QnSuhvU2rzo01B364vff5yiU',
    'S12F_L89_the-decorator-pattern': '1A1FWdPU_xN88qFilBjvbiixWoMn0NnxU',
    'S12F_L90_the-facade-pattern': '1lVsXc1Lq1cLFxo8xF4MLvzrmeAThWAWx',
    'S12F_L91_the-observer-pattern': '1oTC2gOrin_-o6z0RsxaKVc07dqvARgcc',
    'S12F_L92_the-strategy-pattern': '1EdH59jc262YIC1AVK2_rYA-qwAlkOg38',
    'S12F_L93_the-command-pattern': '1J0r525URS_U9ExXeBortYAj0es3CbJfV',
    'S12F_L94_the-iterator-pattern': '1Lv382OAUcBab1PeoxPptwoBQ61FQaN5-',
    'S12F_L95_the-template-method-pattern': '165WXPVCV3_IbV95rMCFNMUhieubpsdTg',
    'S01_L01_ai-welcome-and-setup': '1poV5-lHSAOTMfhraOlXbq5g3XKno8OGB',
    'S01_L02_qr-code-generator': '18swFq6SgqWdzZj92nPNqLpIiYNVky80T',
    'S01_L03_password-generator': '1GBrpeQ7VS_M9UlKCKiKKAvEiiZq8q-1G',
    'S01_L04_expense-tracker': '1IvJzHVlNWqmgMZTxoOPLTh62bxK8FFaM',
    'S01_L05_text-to-speech': '1y-L1iKlrhdFttJlivkWH26JOq0QHiM1Y',
    'S01_L06_weather-app': '1TijpCrfOiXsFC0rAdNQCNf0mr-noBmDy',
    'S01_L07_pdf-text-extractor': '1EOLgF-t_5TQCev2QKIcxKaS6YyYYpi9p',
    'S01_L08_image-processing-tool': '1uJK0olvNoS4nVnVUSKsKf0ETtLvy9_lc',
    'S01_L09_website-data-extractor': '1Iajo9MxMJcz1uhJURnbm4ln3U-mrCdEd',
    'S01_L10_house-price-predictor': '1OxXsqIJ80qNVhZ0bYUPmGTWd1dPUuSb9',
    'S01_L11_spam-classifier': '1tmfZTji6Ut8ijd20RAuHrj_SF_zUZsyR',
    'S02_L12_linear-regression': '1SlG4TxUx0mWcga6-DMubhuoUMkKkVWOX',
    'S02_L13_logistic-regression': '1zV-nf7FHDX8SLX7mkvjuoh4sAwatJfIp',
    'S02_L14_decision-tree': '15TxU8keW6OhUNO94L_uOi987KX5OZBs6',
    'S02_L15_random-forest': '1PYw6y-17_OdM-neQtXO5GNNQ5TfnjKVU',
    'S02_L16_k-nearest-neighbors': '1YBxOZiaVgDCslSWD4-Qi0E7IHKdMfLX_',
    'S02_L17_support-vector-machine': '1kWMO2MGi_QwRBKHffhOXJ_yOLhKvOaHt',
    'S02_L18_naive-bayes': '10Uf4d5tGTO76mLxWJa4ra0iGNtyqFQcq',
    'S02_L19_k-means-clustering': '1BO8WGb2VxeYA0zb0LgDYP1x8KpdBImi8',
    'S02_L20_rnn-text-classifier': '1LXnvYjvDQMO0VEARX2iPj0M0hHdIanDY',
    'S02_L21_cnn-triangles-squares': '1dJ0EEYO3aQ6Tw2WWmBlzqG4JTo0UwXAK',
    'S03_L22_ai-sentiment-analyzer': '1rPeUgb3LPt6mw6ro0rfBdWAdauWvIn_E',
    'S03_L23_image-classification': '1IXrxUYh1NqAyDuD1wAz_KfPlpBdw3U7C',
    'S03_L24_digit-recognition': '13AR0vrSRDe-CazHWvcuH8gWy-4CrwbF6',
    'S03_L25_resume-analyzer': '17sTv8Yc7cfYXeWNI7WZ0Y-25azfqWYFc',
    'S03_L26_document-summarizer': '1-JBMgKXA-XAooYZe1EkqNtWgmdgAjc4u',
    'S03_L27_ai-chatbot': '1UU3UsgYR5SOX-lZqwei9EWowpqTdPt39',
    'S03_L28_langchain-qa-app': '1Bbf8PGil0DUXlXR06J7K3hZ828TV7a3J',
    'S03_L29_rag-document-qa': '1LdTnTF4IkmnDq8AgU8PMOFdRA38ogU9V',
    'S03_L30_pdf-ai-chatbot': '10XGpXAHpiVMKxz0R6HCXMrAGIIM6qtCP',
    'S03_L31_simple-ai-agent': '1YEUASm6cYJuXhKR08KRdYOhkzDogcL35',
    'S04_L32_interpreted-or-compiled': '1-vTJuvKgS8I0-kinNIRCo-0cCBOZ5_hf',
    'S04_L33_list-vs-tuple': '1FsjkfbcmDZVV66YG3zLm5p5skggIfVqS',
    'S04_L34_mutable-vs-immutable': '1JRo1jtzGYDRe7c-POVQ7n1zCbU_TZiTR',
    'S04_L35_equals-vs-is': '12LKj1ZJBGXmJ5lVvBxOhPwoLZr8sw2X5',
    'S04_L36_missing-dictionary-keys': '1zxK8jQYngZQOpRKvgx0N17Ar7pu4NXjp',
    'S04_L37_break-continue-pass': '1z5sAosH9ZUiAe2iFQUqMuhK_TxT8uh40',
    'S04_L38_truthy-and-falsy': '10zuvIP4tLNbCydULsES-blrAbVZLoX_A',
    'S04_L39_are-strings-mutable': '1s2RRuBho4Tpjzi4eNYPqPqkdOSokTt9W',
    'S04_L40_what-range-returns': '1fOSFt2mPJsjs4mDBKhv9iCx92bBXAn0A',
    'S04_L41_try-except-else-finally': '15IVN_Rf9mytiBp8kL17pUcFafrn4EWSr',
    'S05_L42_list-comprehension-vs-generator': '1PHNc9uHb7fH1M8qJnga_pnMFfAmf7w9J',
    'S05_L43_what-is-a-decorator': '1txQ9NcM0iDIahIgboG_BuFnSTGL4u5CL',
    'S05_L44_shallow-vs-deep-copy': '1QCDJUXjGrXZck_VdcpI6SINZm9Trp0in',
    'S05_L45_iterable-iterator-generator': '1M0lZQmLW3MjXTcd9AdJ06MX0nHhzKOSo',
    'S05_L46_mutable-default-argument': '1SY-P7mfCEdMX4BRbVQbicXJrT72cbfoH',
    'S05_L47_args-and-kwargs': '1L3L7yh6pbYB2Q7xloUVzymJo1PvcdgPB',
    'S05_L48_context-managers': '1WC2oGsMHWVuBS4OEA8UxAMfLJEK9mPkc',
    'S05_L49_instance-class-static-methods': '1SzsK2OLMykP-IA43x-0kOFX336qmyHL4',
    'S05_L50_scope-and-legb': '1kHRyfB9fF_y0sTUDw1-pQKw9Dn6CaS-8',
    'S05_L51_sorted-and-key-functions': '1TL3oD1hnQgY8vv0bf_RKysHnBrXrHNU-',
    'S06_L52_the-gil': '1kUNEqDEcPQKqL1-9wrdRS-hqH2q9XNO7',
    'S06_L53_method-resolution-order': '18c2vV_S3lP7rzOllm9zi10i9HsKIhNDw',
    'S06_L54_metaclasses': '1ZG69hLlziibsvqgBnvRyeIVAMBwKNflq',
    'S06_L55_descriptors-and-property': '1ysE8uymko3tvlk805H83Jm-oc9Q8y0Bz',
    'S06_L56_garbage-collection': '1VIHbTIH0A1sYaW33O-Rojy4IqnRWcx8K',
    'S06_L57_asyncio-threads-or-processes': '1sdYdomsDTCWKxsFYuDEReChDqNZw1KV0',
    'S06_L58_late-binding-closures': '1jaTEir69LTcnLDe5Gjv32mLsq_04Nipj',
    'S06_L59_memoization-lru-cache': '1cVR1RNdufPQukkwv_5xhAqWzT8H7TOYF',
    'S06_L60_implement-lru-cache': '1A_5b0EMH4IOVUJBxFaBLHa7mjPs9J1N8',
    'S06_L61_eq-and-hash': '1yc1lE5kP3zCZHho0RBsfB8GRDdthwD2K',
    'S07_L62_huge-log-file': '1LyRtH6SYuvMO67y7UwYoPR0VAFT17RR8',
    'S07_L63_remove-duplicates': '1PQe9DJko2U_ygR4KJWlXquOMN-Tuk2Gy',
    'S07_L64_most-common-words': '11IYpfY2am6Q61upGHnQxJqM2C48Z3v9W',
    'S07_L65_parse-api-response': '1UsAXoAzKv3uNRBMNb7zmFpgxIdSxbZnz',
    'S07_L66_retry-with-backoff': '1BIdqjPQsiCA-DZR1Il4IVIJykJCuF66K',
    'S07_L67_clean-messy-data': '18vC7F_bQUDITfXW7DVBFQNDxZkq3luOK',
    'S07_L68_validate-user-input': '1fHgRAWHRmOkJN4ngEmhtfLEvsdDPyXfc',
    'S07_L69_rate-limiter': '1qTF3wLHplbhav5SBrOQzaSMP64rt9H6t',
    'S07_L70_logging-in-production': '1czGM4MUFWkpxeeBdfhSjp35UGZ4S0Yen',
    'S07_L71_unit-test-your-code': '1xXwO0HSdiIVNfYVk8zaVp6pU988wsJqI',
    'S08_L72_naming-and-pep8-style': '1sCMtRlQgVXV3v9rVe-IYECzQV-tRRPee',
    'S08_L73_type-hints-docstrings': '1218uRqKFOVYsblgyLEQ7FCJ4dk0x2VYi',
    'S08_L74_with-statement-resources': '1m6YXDYCSUnzGOPTpX36Bj9nx6n7JR75F',
    'S08_L75_catch-specific-exceptions': '1TbP5RfdSuZAoK7vTAM8i0mHz4fDZODG6',
    'S08_L76_mutable-default-arguments': '10iSObr1sDiEigkzdZ0sLoP7tnzVZvqDC',
    'S08_L77_pythonic-loops': '1l5aZUr70KhXPEHcOvoC8dDqs3H3OK__o',
    'S08_L78_dataclasses-for-data': '1IXFnSlgipPX45QBZy66LoxXyf8fMV_E2',
    'S08_L79_pathlib-and-f-strings': '1qtvmzKBpG3j5WH3zisc2Bh9ofT_oipGx',
    'S08_L80_right-data-structure': '1f_mTIk0fHkc5-jMPSzzNoXfHv-O6rljt',
    'S08_L81_config-secrets-main-guard': '154mVgJKxmn1V4ZcJmU2IZjWSADKtNxJ0',
  };
  const driveId = DRIVE_VIDEOS[(l.pptx || '').replace(/\.pptx$/, '')];
  const driveHTML = driveId ? `<div class="video-shell">
        <iframe src="https://drive.google.com/file/d/${driveId}/preview" title="${esc(l.title)}" allow="autoplay; fullscreen" allowfullscreen></iframe>
      </div>` : '';
  const narrated = l.narrated || (l.video ? `${l.video.replace(/\.mp4$/, '')}_voiced_female.mp4` : '');
  const fileBase = (l.pptx || l.video || '').split('/').pop().replace(/\.(pptx|mp4)$/, '');

  const tabs = [
    ['video', 'Watch'],
    ['lab', 'Lab'],
    ['files', 'Files'],
  ];

  $('#viewerMain').innerHTML = `
    <div class="deck-host" id="deckHost">
      ${driveId ? driveHTML : l.video ? `<div class="video-shell">
        <video id="player" controls autoplay preload="metadata" playsinline>
          <source src="${esc(narrated)}" type="video/mp4">
          <source src="${esc(l.video)}" type="video/mp4">
          Your browser cannot play this video. Use the link in the Files tab.
        </video>
      </div>` : ''}
    </div>
    <p class="video-note" id="videoNote">${ICONS.info}
      <span>Female voice-over version · ${l.slides} slides · ${(l.durationLabel || fmtDur(durSec(l)))}</span>
    </p>

    <div class="tabs" role="tablist" aria-label="Lesson material">
      ${tabs.map(([k, label], i) => `<button class="tab" role="tab" data-tab="${k}" aria-selected="${i === 0}">${label}</button>`).join('')}
    </div>

    <div class="tabpanel" data-panel="video">
      <div class="version-switch" role="group" aria-label="Audio version">
        <button class="vsw" data-version="narrated" aria-pressed="true">${ICONS.sound} Voice-over</button>
        <button class="vsw" data-version="silent" aria-pressed="false">${ICONS.mute} Silent slides</button>
        <span class="vsw-hint">plays right here</span>
      </div>
      <div class="asset-list">
        <button class="asset asset-btn" data-open-deck>
          <span class="ico i-ppt">${ICONS.ppt}</span>
          <span><strong>Open the slide deck</strong><span>${l.slides} slides · play them here, step by step</span></span>
          <span class="dl">${ICONS.play}</span>
        </button>
        <button class="asset asset-btn" data-play="narrated">
          <span class="ico i-video">${ICONS.sound}</span>
          <span><strong>Replay with voice-over</strong><span>female narration · ${(l.durationLabel || fmtDur(durSec(l)))}</span></span>
          <span class="dl">${ICONS.play}</span>
        </button>
        <button class="asset asset-btn" data-play="silent">
          <span class="ico i-video">${ICONS.mute}</span>
          <span><strong>Replay silent slides</strong><span>${l.slides} slides · ${(l.durationLabel || fmtDur(durSec(l)))}</span></span>
          <span class="dl">${ICONS.play}</span>
        </button>
        <a class="asset" href="files/${fileBase}.pptx" download>
          <span class="ico i-ppt">${ICONS.ppt}</span>
          <span><strong>Download the slides (.pptx)</strong><span>PowerPoint file · ${l.slides} slides · speaker notes inside</span></span>
          <span class="dl">${ICONS.dl}</span>
        </a>
      </div>
    </div>

    <div class="tabpanel" data-panel="lab" hidden>
      ${/* Trial on one lesson */ (l.pptx || '').startsWith('S01_L02_comments') && l.code ? `<div class="asset-list" style="margin-bottom:16px">
        <a class="asset" href="https://github.com/srinipusuluri/python_course_repo/tree/main/${l.code}" target="_blank" rel="noopener">
          <span class="ico i-lab">${ICONS.info}</span>
          <span><strong>Open this lab on GitHub</strong><span>lab sheet, starter and solution</span></span>
          <span class="dl">${ICONS.play}</span>
        </a>
      </div>` : ''}
      ${consoleHTML(l)}
      ${l.lab ? labHTML(l) : '<p class="video-note">This lesson has no lab of its own — use the console above to try the code.</p>'}
    </div>

    <div class="tabpanel" data-panel="files" hidden>
      <div class="asset-list">
        <button class="asset asset-btn" data-open-deck>
          <span class="ico i-ppt">${ICONS.ppt}</span>
          <span><strong>Slide deck</strong><span>${l.slides} slides · plays in the player above</span></span>
          <span class="dl">${ICONS.play}</span>
        </button>
        ${docRow(`files/${fileBase}.pptx`, 'ppt', 'i-ppt', 'PowerPoint file (.pptx)', `${l.slides} slides · speaker notes inside`, true)}
        ${l.lab ? docRow(`files/${l.lab.file}`, 'lab', 'i-lab', 'Lab files (zip)', 'sheet, starter and solution', true) : ''}
        ${l.code ? `<a class="asset" href="https://github.com/srinipusuluri/python_course_repo/tree/main/${l.code}" target="_blank" rel="noopener">
          <span class="ico i-lab">${ICONS.info}</span>
          <span><strong>Code on GitHub</strong><span>lab sheet, starter and solution in python_course_repo</span></span>
          <span class="dl">${ICONS.play}</span>
        </a>` : ''}
        ${docRow(`files/${fileBase}_script.md`, 'doc', 'i-script', 'Narration script', 'slide by slide, with timings')}
      </div>
      <p class="video-note">${ICONS.info}<span>View opens the file right here; Download saves it to your computer.</span></p>
    </div>
  `;

  const list = LECTURES.filter((x) => x.section === l.section);
  $('#viewerSide').innerHTML = `
    <p class="side-head">In this section</p>
    <div class="lesson-list">
      ${list.map((x) => `
        <button class="lesson-item" data-open="${x.lec}" data-course="${esc(x.course || '1a')}" aria-current="${x.lec === l.lec}">
          <span class="n">${done.has(keyOf(x)) ? '✓' : x.lec}</span>
          <span class="t">${esc(x.title)}</span>
          <span class="dur">${x.durationLabel || fmtDur(durSec(x))}</span>
        </button>`).join('')}
    </div>
    <div class="done-row">
      <button class="btn ${done.has(keyOf(l)) ? 'btn-ghost' : 'btn-primary'} btn-sm" id="doneBtn">
        ${done.has(keyOf(l)) ? 'Mark as not done' : 'Mark lesson complete'}
      </button>
    </div>
  `;

  const dlg = $('#viewer');
  if (!dlg.open) dlg.showModal();
  dlg.scrollTop = 0;
  $('.viewer-body', dlg).scrollTop = 0;
  history.replaceState(null, '', `#lesson-${l.lec}`);
  bindLessonActions(l);
  if (driveId) $$('.version-switch, [data-play]', dlg).forEach((el) => { el.style.display = 'none'; });

  const idx = inCourse.findIndex((x) => x.lec === l.lec);
  $('#viewerPrev').disabled = idx <= 0;
  $('#viewerNext').disabled = idx === inCourse.length - 1;

  const player = $('#player');
  const setVersion = (version) => {
    if (!player) { openDeck(l); return; }
    const src = version === 'narrated' ? narrated : l.video;
    $$('.vsw', dlg).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.version === version)));
    if (player.getAttribute('src') !== src) {
      // keep the user's volume, never start muted
      player.src = src;
      player.muted = false;
      player.volume = Number(localStorage.getItem('pypath.volume') ?? 1) || 1;
      player.load();
    }
    player.play().catch(() => { /* autoplay blocked until a click */ });
    $('#videoNote').innerHTML = `${ICONS.info}<span>${
      version === 'narrated'
        ? `Female voice-over version · ${l.slides} slides · ${(l.durationLabel || fmtDur(durSec(l)))}`
        : `Silent slides version · ${l.slides} slides · ${(l.durationLabel || fmtDur(durSec(l)))}`}</span>`;
  };
  $$('.vsw', dlg).forEach((b) => b.addEventListener('click', () => setVersion(b.dataset.version)));
  $$('[data-play]', dlg).forEach((b) => b.addEventListener('click', () => setVersion(b.dataset.play)));
  $$('[data-open-deck]', dlg).forEach((b) => b.addEventListener('click', () => openDeck(l)));
  if (driveId) return;
  if (!player) { openDeck(l); return; }
  player.addEventListener('volumechange', () => {
    try { localStorage.setItem('pypath.volume', String(player.volume)); } catch { /* private mode */ }
  });
  player.addEventListener('loadedmetadata', () => {
    if (!player.muted && player.volume === 0) player.volume = 1;
  });
  player.addEventListener('error', () => {
    const err = player.error;
    toast(`This video could not load (${err ? 'code ' + err.code : 'unknown'}). Try the silent version.`);
  }, { once: true });
}

/* Runs after every openLesson(): wires the buttons that exist on that render
   (the lab panel is rebuilt each time, so its handlers must be re-bound). */
function toggleInlineEdit(b) {
  const card = b.closest('[data-card]');
  const pre = card.querySelector('pre');
  const on = b.getAttribute('aria-pressed') === 'true';
  if (on) {
    const ta = card.querySelector('textarea.inline-editor');
    if (ta) {
      const text = ta.value;
      pre.dataset.code = text;
      pre.textContent = text;
      ta.remove();
      pre.hidden = false;
    }
    b.setAttribute('aria-pressed', 'false');
    b.innerHTML = `${PENCIL} Edit`;
  } else {
    const ta = document.createElement('textarea');
    ta.className = 'inline-editor';
    ta.spellcheck = false;
    ta.value = pre.dataset.code || pre.textContent || '';
    ta.rows = Math.max(2, ta.value.split('\n').length + 1);
    ta.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') { e.preventDefault(); b.closest('.code-card').querySelector('[data-try]').click(); }
      if (e.key === 'Tab') {
        e.preventDefault();
        const { selectionStart: a2, selectionEnd: b2 } = ta;
        ta.value = ta.value.slice(0, a2) + '    ' + ta.value.slice(b2);
        ta.selectionStart = ta.selectionEnd = a2 + 4;
      }
    });
    pre.hidden = true;
    card.insertBefore(ta, pre);
    ta.focus();
    ta.setSelectionRange(ta.value.length, ta.value.length);
    b.setAttribute('aria-pressed', 'true');
    b.innerHTML = `${ICONS.check} Done`;
  }
}

function bindLessonActions(l) {
  const dlg = $('#viewer');

  $$('[data-copy]', dlg).forEach((b) => b.addEventListener('click', async (ev) => {
    ev.preventDefault();
    const pre = b.closest('.code-card').querySelector('pre');
    const ok = await copyText(pre.dataset.code || '');
    if (ok) {
      b.classList.add('done');
      b.innerHTML = `${ICONS.check} Copied`;
      setTimeout(() => { b.classList.remove('done'); b.innerHTML = `${ICONS.copy} Copy`; }, 1600);
    }
  }));

  // Colab links are real <a href=... target=_blank> links: let the browser open the
  // tab itself (never blocked), and copy the code alongside.
  $$('[data-colab]', dlg).forEach((a) => a.addEventListener('click', async () => {
    const card = a.closest('.code-card');
    const pre = card.querySelector('pre');
    const ta = card.querySelector('textarea.inline-editor');
    await copyText((ta ? ta.value : pre.dataset.code) || '', 'Code copied — paste it into Colab and press ▶');
  }));

  bindConsole();

  $$('[data-view]', dlg).forEach((b) => b.addEventListener('click', (ev) => {
    ev.preventDefault();
    ev.stopPropagation();
    const href = b.dataset.view;
    const title = b.dataset.title || 'File';
    if (/\.pptx$/i.test(b.dataset.view)) { openDeck(l); return; }
    if (href.endsWith('.zip')) { viewDoc(href, title, { kind: 'zip', files: l.lab?.files }); return; }
    viewDoc(href, title);
  }));

  const notebook = l.lab ? labNotebook(l) : null;
  const copyAll = $('#copyAllBtn', dlg);
  if (copyAll && notebook) {
    copyAll.addEventListener('click', async () => {
      const code = (l.lab.exercises || []).map((e, i) => `# Exercise ${i + 1}: ${e.title.replace(/^Exercise \d+:\s*/, '')}\n${e.starter || ''}`).join('\n\n');
      const ok = await copyText(code, 'Whole lab copied — paste into Colab');
      if (ok) { copyAll.innerHTML = `${ICONS.check} Copied`; setTimeout(() => { copyAll.innerHTML = `${ICONS.copy} Copy the whole lab`; }, 1600); }
    });
  }
  const openAll = $('#openAllColab', dlg);
  if (openAll && notebook) {
    openAll.addEventListener('click', async () => {
      const code = (l.lab.exercises || []).map((e, i) => `# Exercise ${i + 1}: ${e.title.replace(/^Exercise \d+:\s*/, '')}\n${e.starter || ''}`).join('\n\n');
      await copyText(code, 'Whole lab copied — paste it into Colab');
      openColab();
    });
  }
  const dlNb = $('#downloadNotebook', dlg);
  if (dlNb && notebook) {
    dlNb.addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(notebook, null, 1)], { type: 'application/x-ipynb+json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `Lecture_${String(l.lec).padStart(2, '0')}_${l.slug}.ipynb`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
      toast('Notebook saved — upload it to Colab');
    });
  }

  const doneBtn = $('#doneBtn', dlg);
  if (doneBtn) doneBtn.addEventListener('click', () => {
    if (done.has(keyOf(l))) { done.delete(keyOf(l)); toast('Marked as not done'); }
    else { done.add(l.lec); toast('Nice — lesson complete'); }
    saveDone();
    openLesson(l.lec);
  });
}

/* One code block with Copy + "Run in Colab" actions.
   data-code holds the exact text; the visible <pre> is escaped. */
/* Every "Colab" action on the site opens exactly this page — no generated URLs. */
const COLAB_URL = 'https://colab.research.google.com/notebook#create=true';
const openColab = () => {
  const w = window.open(COLAB_URL, '_blank', 'noopener');
  if (!w) window.location.href = COLAB_URL;   // popup blocked: same-tab fallback
};

const PENCIL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>';

const codeBlock = (code, { label, kind = '' } = {}) => `
  <div class="code-card" data-card>
    <div class="code-head">
      <span class="lbl">${esc(label || '')}</span>
      <span class="code-actions">
        <button class="code-btn run" data-try aria-label="Run this code in the console">
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
          Run
        </button>
        <button class="code-btn" data-edit aria-pressed="false" aria-label="Edit this code here">${PENCIL} Edit</button>
        <button class="code-btn" data-copy aria-label="Copy this code">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h8"/></svg>
          Copy
        </button>
        <a class="code-btn colab" data-colab href="${COLAB_URL}" target="_blank" rel="noopener" title="Open Google Colab in a new tab">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M9 3h6M10 3v6l-5 8a2 2 0 0 0 1.7 3h10.6A2 2 0 0 0 19 17l-5-8V3"/></svg>
          Colab
        </a>
      </span>
    </div>
    <pre class="code ${kind}" data-code="${esc(code)}">${esc(code)}</pre>
  </div>`;

function labHTML(l) {
  const ex = l.lab.exercises || [];
  if (!ex.length) return '<p class="video-note">No exercises parsed for this lesson.</p>';
  return `
    <div class="lab-top">
      <p class="side-head" style="margin:0">${ex.length} exercises · copy, run, then check</p>
      <span class="lab-actions">
        <button class="btn btn-ghost btn-sm" id="copyAllBtn">${ICONS.copy} Copy the whole lab</button>
        <button class="btn btn-primary btn-sm" id="openAllColab">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M9 3h6M10 3v6l-5 8a2 2 0 0 0 1.7 3h10.6A2 2 0 0 0 19 17l-5-8V3"/></svg>
          Open the whole lab in Colab
        </button>
        <button class="icon-btn" id="downloadNotebook" title="Download a .ipynb for Colab" aria-label="Download a Colab notebook">${ICONS.dl}</button>
      </span>
    </div>
    <p class="video-note" style="margin-bottom:16px">${ICONS.info}<span>Colab opens a notebook with the code already in it — press ▶ there to run it.</span></p>
    ${ex.map((e, i) => `
      <div class="ex">
        <h5>${i + 1}. ${esc(e.title.replace(/^Exercise \d+:\s*/, ''))}</h5>
        <p>${esc(e.prompt)}</p>
        ${e.starter ? codeBlock(e.starter, { label: 'Starter — paste into Colab' }) : ''}
        ${e.expected ? `<div class="lbl" style="margin:14px 0 6px">Expected output</div><pre class="code out">${esc(e.expected)}</pre>` : ''}
        ${e.solution ? `<details class="sol"><summary>Show solution</summary>${codeBlock(e.solution, { label: 'Solution' })}</details>` : ''}
      </div>`).join('')}
    <p class="video-note">${ICONS.info}<span>Full sheet, starter and solution files are in the Files tab.</span></p>
  `;
}

/* Google Colab notebook (.ipynb) built in the browser from the lesson's code */
function labNotebook(l) {
  const ex = l.lab?.exercises || [];
  const cells = [];
  const md = (src) => ({ cell_type: 'markdown', metadata: {}, source: src });
  const code = (src) => ({
    cell_type: 'code', execution_count: null, metadata: {}, outputs: [],
    source: src.endsWith('\n') ? src : src + '\n',
  });
  cells.push(md([
    `# Lecture ${l.lec}: ${l.title}`,
    '',
    `Python Basics: Zero to Practice · ${ex.length} lab exercises.`,
    '',
    'Run each cell with **Shift + Enter**. Edit the starter code, then compare your output with the expected output printed above the cell.',
    '',
  ].join('\n')));
  ex.forEach((e, i) => {
    cells.push(md([`## ${e.title}`, '', e.prompt, '', '**Expected output**', '```', e.expected || '', '```', ''].join('\n')));
    cells.push(code(e.starter || e.solution || ''));
    if (e.solution) {
      cells.push(md(`<details><summary>Show solution</summary>

\`\`\`python
${e.solution}
\`\`\`

</details>`));
    }
  });
  return {
    nbformat: 4, nbformat_minor: 0,
    metadata: {
      colab: { name: `Lecture ${String(l.lec).padStart(2, '0')} - ${l.title}.ipynb`, provenance: [] },
      kernelspec: { name: 'python3', display_name: 'Python 3' },
      language_info: { name: 'python' },
    },
    cells,
  };
}

/* Colab's plain "new notebook" page. The code is put on the clipboard first,
   so one paste into the first cell runs it. */

async function copyText(text, msg = 'Copied — paste it into Colab') {
  try {
    await navigator.clipboard.writeText(text);
    toast(msg);
    return true;
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch { ok = false; }
    ta.remove();
    toast(ok ? msg : 'Copy failed — select the code and press ⌘C');
    return ok;
  }
}

const closeLesson = () => {
  stopDeck();
  const dlg = $('#viewer');
  if (dlg.open) dlg.close();
  $$('#deckHost iframe').forEach((f) => f.remove()); // stops Drive playback
  const v = $('#player');
  if (v) { v.pause(); v.removeAttribute('src'); }
  if (location.hash.startsWith('#lesson-')) history.replaceState(null, '', location.pathname + '#curriculum');
};

/* ---------------- interactive slide deck player ---------------- */

const deckCache = new Map();
let deckState = null;

const shapeHTML = (sh, W, H) => {
  const pct = (v, base) => `${(v / base) * 100}%`;
  const style = [
    `left:${pct(sh.x, W)}`, `top:${pct(sh.y, H)}`,
    `width:${pct(sh.w, W)}`, `height:${pct(sh.h, H)}`,
  ];
  if (sh.fill) style.push(`background:${sh.fill}`);
  if (sh.ln) style.push(`border:1px solid ${sh.ln}`);
  let cls = 'sh';
  if (sh.g === 'roundRect') cls += ' r';
  if (sh.g === 'ellipse') cls += ' c';
  const text = (sh.p || []).map((p) => {
    const runs = p.r.map((r) => {
      const s = [];
      if (r.c) s.push(`color:${r.c}`);
      if (r.b) s.push('font-weight:700');
      if (r.i) s.push('font-style:italic');
      // a font the machine does not have renders as tofu boxes — drop it
  const known = /^(Aptos|Calibri|Arial|Helvetica|Georgia|Times New Roman|Courier New|Consolas|Verdana|Tahoma|Segoe UI|Inter|Roboto|Menlo|Monaco)$/i;
  if (r.f && known.test(String(r.f).split(' ')[0])) s.push(`font-family:"${r.f}"`);
      if (r.sz) s.push(`font-size:${(r.sz * 1.3333).toFixed(1)}px`);
      const st = s.length ? ` style="${s.join(';')}"` : '';
      return `<span${st}>${esc(r.t)}</span>`;
    }).join('');
    const ps = [];
    if (p.a === 'ctr') ps.push('text-align:center');
    if (p.a === 'r') ps.push('text-align:right');
    if (p.lh) ps.push(`line-height:${p.lh}`);
    // PowerPoint vertically centres text in its box by default; keep that
    ps.push('margin:0');
    return `<p${ps.length ? ` style="${ps.join(';')}"` : ''}>${runs}</p>`;
  }).join('');
  return `<div class="${cls}" style="${style.join(';')}">${text}</div>`;
};

async function openDeck(l) {
  const key = l.pptx ? l.pptx.replace(/\.pptx$/, '') : null;
  if (!key) { toast('This lesson has no slide deck.'); return; }

  const shell = $('#deckHost');
  if (!shell) return;
  shell.innerHTML = '<div class="deck-loading" style="position:relative;height:180px">Loading slides…</div>';

  if (!deckCache.has(key)) {
    try {
      const res = await fetch(`data/slides/${key}.json`);
      if (!res.ok) throw new Error(res.status);
      deckCache.set(key, await res.json());
    } catch {
      shell.innerHTML = '<p class="video-note">The slide deck could not be loaded. Check that data/slides/' + esc(key) + '.json exists and that the page is served from the portal folder.</p>';
      return;
    }
  }
  const deck = deckCache.get(key);
  deckState = { deck, l, i: 0, speaking: false };
  const player = $('#player');
  if (player) { player.pause(); }
  shell.classList.add('deck-shell');
  shell.innerHTML = `
    <div class="deck" id="deck" style="aspect-ratio:${deck.w}/${deck.h}">
      <div class="deck-slide" id="deckSlide"></div>
      <div class="deck-loading">Loading slides…</div>
    </div>
    <div class="deck-bar">
      <button class="deck-btn" id="deckPrev" aria-label="Previous slide">${ICONS.prev}</button>
      <button class="deck-btn primary" id="deckPlay" aria-label="Play slideshow">${ICONS.play}</button>
      <button class="deck-btn" id="deckNext" aria-label="Next slide">${ICONS.next}</button>
      <span class="deck-count"><b id="deckNum">1</b> / ${deck.slides.length}</span>
      <div class="deck-dots" id="deckDots" role="tablist" aria-label="Slides"></div>
      <button class="deck-btn" id="deckSpeak" aria-label="Read the slide aloud" title="Read this slide aloud">${ICONS.speak}</button>
      <button class="deck-btn" id="deckBack" aria-label="Back to video">${ICONS.video}</button>
      <a class="deck-btn" id="deckDl" href="files/${key}.pptx" download title="Download this deck as PowerPoint (.pptx)" aria-label="Download this deck as PowerPoint">${ICONS.dl}</a>
    </div>
    <div class="deck-notes" id="deckNotes"></div>
  `;

  const slideEl = $('#deckSlide');
  const notesEl = $('#deckNotes');
  const deckEl = $('#deck');
  const fitDeck = () => {
    const w = deckEl.clientWidth;
    if (w) slideEl.style.transform = `scale(${w / 1600})`;
  };
  fitDeck();
  window.addEventListener('resize', fitDeck);

  const show = (i) => {
    deckState.i = Math.max(0, Math.min(deck.slides.length - 1, i));
    const s = deck.slides[deckState.i];
    // fixed 1600x900 stage, scaled by CSS transform to whatever width the deck has
    slideEl.style.background = s.bg || '#eef3fa';
    slideEl.innerHTML = s.shapes.map((sh) => shapeHTML(sh, deck.w, deck.h)).join('');
    slideEl.classList.remove('anim');
    void slideEl.offsetWidth;
    slideEl.classList.add('anim');
    $('#deckNum').textContent = deckState.i + 1;
    $$('#deckDots button').forEach((b, k) => b.setAttribute('aria-selected', String(k === deckState.i)));
    notesEl.textContent = s.notes || '';
    notesEl.hidden = !s.notes;
    if (deckState.speaking) speak(notesEl.textContent || '');
    // keep the whole slide in view (it can sit under the dialog header)
    const box = $('#deck');
    if (box && box.getBoundingClientRect().top < 90) {
      box.scrollIntoView({ block: 'start', behavior: 'smooth' });
    }
  };

  $('#deckDots').innerHTML = deck.slides.map((_, k) =>
    `<button role="tab" aria-label="Slide ${k + 1}" aria-selected="${k === 0}"></button>`).join('');
  $$('#deckDots button').forEach((b, k) => b.addEventListener('click', () => show(k)));

  const stopSpeaking = () => {
    deckState.speaking = false;
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    const sp = $('#deckSpeak');
    if (sp) sp.classList.remove('on');
  };
  const speak = (text) => {
    if (!('speechSynthesis' in window) || !text) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.rate = 0.98;
    u.onend = () => { if (deckState && deckState.speaking && !deckState.autoplay) stopSpeaking(); };
    window.speechSynthesis.speak(u);
  };

  const stopAutoplay = () => {
    if (deckState && deckState.timer) clearInterval(deckState.timer);
    if (deckState) { deckState.timer = null; deckState.autoplay = false; }
    const p = $('#deckPlay');
    if (p) { p.classList.remove('on'); p.innerHTML = ICONS.play; p.setAttribute('aria-label', 'Play slideshow'); }
  };

  $('#deckPrev').addEventListener('click', () => { stopAutoplay(); show(deckState.i - 1); });
  $('#deckNext').addEventListener('click', () => { stopAutoplay(); show(deckState.i + 1); });
  $('#deckPlay').addEventListener('click', () => {
    if (deckState.autoplay) { stopAutoplay(); return; }
    deckState.autoplay = true;
    const p = $('#deckPlay');
    p.classList.add('on');
    p.innerHTML = ICONS.pause;
    p.setAttribute('aria-label', 'Pause slideshow');
    deckState.timer = setInterval(() => {
      if (deckState.i >= deck.slides.length - 1) { stopAutoplay(); return; }
      show(deckState.i + 1);
    }, 6000);
  });
  $('#deckSpeak').addEventListener('click', (e) => {
    if (deckState.speaking) { stopSpeaking(); return; }
    if (!('speechSynthesis' in window)) { toast('This browser cannot read text aloud.'); return; }
    deckState.speaking = true;
    e.currentTarget.classList.add('on');
    speak(notesEl.textContent || '');
  });
  $('#deckBack').addEventListener('click', () => { stopAutoplay(); stopSpeaking(); openLesson(l.lec); });

  show(0);
  $('.deck-loading')?.remove();

  $('.viewer-body', dlgRoot()).scrollTop = 0;
}

const dlgRoot = () => $('#viewer');

function stopDeck() {
  if (!deckState) return;
  if (deckState.timer) clearInterval(deckState.timer);
  if (window.speechSynthesis) window.speechSynthesis.cancel();
  deckState = null;
}

/* ---------------- in-page document viewer (PDF, Word, text, zip) ---------------- */

const VIEWERS = {
  pdf:  { label: 'PDF', icon: 'doc' },
  docx: { label: 'Word', icon: 'doc' },
  md:   { label: 'Markdown', icon: 'script' },
  py:   { label: 'Python', icon: 'lab' },
  zip:  { label: 'Lab files', icon: 'lab' },
};

const docKind = (href) => {
  const ext = href.split('.').pop().toLowerCase();
  if (ext === 'pdf' || ext === 'docx' || ext === 'md' || ext === 'py' || ext === 'zip') return ext;
  return 'other';
};

/* minimal markdown → HTML for lab sheets (headings, lists, code, bold, inline code) */
function mdToHTML(md) {
  const lines = md.replace(/\r/g, '').split('\n');
  let html = '';
  let inCode = false;
  let list = false;
  const inline = (t) => esc(t)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  for (const line of lines) {
    if (line.startsWith('```')) {
      if (inCode) { html += '</pre>'; inCode = false; }
      else { html += '<pre class="code">'; inCode = true; }
      continue;
    }
    if (inCode) { html += esc(line) + '\n'; continue; }
    const h = line.match(/^(#{1,4})\s+(.*)$/);
    if (h) {
      if (list) { html += '</ul>'; list = false; }
      const lvl = Math.min(h[1].length, 4);
      html += `<h${lvl}>${inline(h[2])}</h${lvl}>`;
      continue;
    }
    const li = line.match(/^\s*[-*]\s+(.*)$/);
    if (li) {
      if (!list) { html += '<ul>'; list = true; }
      html += `<li>${inline(li[1])}</li>`;
      continue;
    }
    if (list) { html += '</ul>'; list = false; }
    if (line.trim() === '---') { html += '<hr>'; continue; }
    if (line.trim() === '') continue;
    html += `<p>${inline(line)}</p>`;
  }
  if (list) html += '</ul>';
  if (inCode) html += '</pre>';
  return html;
}

/* PDFs are drawn page by page with pdf.js (the browser's built-in viewer
   needs the application/pdf content type, which the local server does not send). */
async function renderPDF(href, body) {
  body.innerHTML = '<p class="video-note">Rendering pages…</p>';
  if (!window.pdfjsLib) {
    body.innerHTML = `<p class="video-note">The PDF renderer (vendor/pdfjs/pdf.min.js) did not load. Use <a href="${esc(href)}" target="_blank" rel="noopener">Open in a new tab</a> or Download.</p>`;
    return;
  }
  window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'vendor/pdfjs/pdf.worker.min.js';
  const res = await fetch(href);
  const buf = await res.arrayBuffer();
  const pdf = await window.pdfjsLib.getDocument({ data: buf }).promise;
  body.innerHTML = `<div class="pdf-head"><span>${pdf.numPages} pages</span><span>Scroll to read · zoom with the buttons</span>
      <span class="pdf-zoom"><button class="code-btn" data-zoom="-1">−</button><button class="code-btn" data-zoom="1">+</button></span></div>
    <div class="pdf-pages" id="pdfPages"></div>`;
  const pages = $('#pdfPages', body);
  let zoom = 1;
  const width = () => Math.min(900, pages.clientWidth || 760);
  const draw = async () => {
    pages.innerHTML = '';
    for (let n = 1; n <= pdf.numPages; n++) {
      const page = await pdf.getPage(n);
      const base = page.getViewport({ scale: 1 });
      const scale = (width() * zoom) / base.width;
      const vp = page.getViewport({ scale });
      const canvas = document.createElement('canvas');
      canvas.width = Math.floor(vp.width);
      canvas.height = Math.floor(vp.height);
      canvas.className = 'pdf-page';
      canvas.setAttribute('aria-label', `Page ${n} of ${pdf.numPages}`);
      pages.appendChild(canvas);
      await page.render({ canvasContext: canvas.getContext('2d'), viewport: vp }).promise;
    }
  };
  $$('[data-zoom]', body).forEach((b) => b.addEventListener('click', () => {
    zoom = Math.max(0.5, Math.min(2.5, zoom + Number(b.dataset.zoom) * 0.25));
    draw();
  }));
  await draw();
}

async function viewDoc(href, title, opts = {}) {
  const kind = opts.kind || docKind(href);
  const dlg = $('#docViewer');
  $('#docTitle').textContent = title;
  $('#docKind').textContent = (VIEWERS[kind]?.label || 'File') + ' · in-page viewer';
  const dl = $('#docDownload');
  dl.href = href;
  dl.setAttribute('download', href.split('/').pop());
  const nt = $('#docNewTab');
  nt.href = href;
  nt.hidden = false;
  const body = $('#docBody');
  if (!dlg.open) dlg.showModal();
  body.innerHTML = '<p class="video-note">Loading…</p>';

  try {
    if (kind === 'pdf') {
      await renderPDF(href, body);
    } else if (kind === 'docx') {
      const res = await fetch(href);
      const buf = await res.arrayBuffer();
      const zip = await JSZip.loadAsync(buf);
      const xml = await zip.file('word/document.xml').async('string');
      const doc = new DOMParser().parseFromString(xml, 'application/xml');
      const W = 'http://schemas.openxmlformats.org/wordprocessingml/2006/main';
      const paras = [...doc.getElementsByTagNameNS(W, 'p')].map((p) => {
        const runs = [...p.getElementsByTagNameNS(W, 't')].map((t) => t.textContent).join('');
        const styleEl = p.getElementsByTagNameNS(W, 'pStyle')[0];
        const style = styleEl ? styleEl.getAttributeNS(W, 'val') : '';
        if (!runs.trim()) return '';
        const tag = /Heading(\d)/.test(style) ? 'h' + Math.min(Number(RegExp.$1) + 1, 4) : /Title/.test(style) ? 'h1' : 'p';
        return `<${tag}>${esc(runs)}</${tag}>`;
      }).join('');
      body.innerHTML = `<article class="doc-text">${paras}</article>`;
    } else if (kind === 'md' || kind === 'py') {
      const res = await fetch(href);
      const text = await res.text();
      body.innerHTML = kind === 'md'
        ? `<article class="doc-text">${mdToHTML(text)}</article>`
        : `<pre class="code">${esc(text)}</pre>`;
    } else if (kind === 'zip') {
      let files = opts.files || [];
      if (!files.length) {
        const zip = await JSZip.loadAsync(await (await fetch(href)).arrayBuffer());
        const names = Object.keys(zip.files).filter((n) => !zip.files[n].dir && /\.(md|py)$/.test(n));
        names.sort((x, y) => (/\.md$/.test(y) - /\.md$/.test(x)) || x.localeCompare(y));
        files = await Promise.all(names.map(async (n) => ({ name: n.split('/').pop(), text: await zip.files[n].async('string') })));
      }
      body.innerHTML = files.map((f) => {
        const isPy = f.name.endsWith('.py');
        return `<section class="zip-file">
          <div class="code-head">
            <span class="lbl">${esc(f.name)}</span>
            <span class="code-actions">
              <button class="code-btn" data-copy-text="${esc(f.text)}">${ICONS.copy} Copy</button>
            </span>
          </div>
          ${isPy ? `<pre class="code">${esc(f.text)}</pre>` : `<article class="doc-text">${mdToHTML(f.text)}</article>`}
        </section>`;
      }).join('');
      $$('[data-copy-text]', body).forEach((b) => b.addEventListener('click', () => copyText(b.dataset.copyText, 'Copied')));
    } else {
      body.innerHTML = '<p class="video-note">This file type cannot be previewed — use Download.</p>';
    }
  } catch (err) {
    body.innerHTML = `<p class="video-note">Could not open this file in the page. Use Download instead.</p>`;
  }
}

const closeDoc = () => { const d = $('#docViewer'); if (d.open) d.close(); };

/* ---------------- in-page Python console ---------------- */

let pyodide = null;              // the loaded Pyodide runtime
let pyodideLoading = null;       // promise while it loads
const runHistory = [];           // ↑ recall of earlier runs

const consoleHTML = (l) => {
  const first = (l.lab?.exercises?.[0]?.starter || '').trimEnd();
  const seed = first || 'print("Hello, Python!")';
  return `
  <section class="console" data-console>
    <div class="console-head">
      <span class="dot-row"><i></i><i></i><i></i></span>
      <span class="console-title">Python console <em>· runs in this page</em></span>
      <span class="runner-state" data-runner-state>starting…</span>
      <span class="spacer"></span>
      <button class="code-btn" data-console-load="${esc(seed)}" title="Put this lesson's starter code in the editor">${ICONS.copy} Load starter</button>
      <button class="code-btn" data-console-clear title="Clear everything">${ICONS.trash} Clear</button>
      <button class="code-btn run" data-console-run title="Run (⌘/Ctrl + Enter)">${ICONS.play} Run</button>
    </div>
    <textarea class="console-code" data-console-code spellcheck="false" autocomplete="off" aria-label="Python code">${esc(seed)}</textarea>
    <div class="console-io">
      <label class="console-in"><span>Program input (stdin)</span>
        <textarea data-console-stdin spellcheck="false" rows="2" placeholder="Answers for input() — one per line"></textarea>
      </label>
      <div class="console-out" data-console-out><p class="muted">Press Run to see the output.</p></div>
    </div>
  </section>`;
};

/* Python runs inside the page with Pyodide (CPython compiled to WebAssembly),
   so nothing has to be installed and nothing leaves the browser. */
const PYODIDE_INDEX = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/';

function loadPyodideRuntime() {
  if (pyodide) return Promise.resolve(pyodide);
  if (pyodideLoading) return pyodideLoading;
  pyodideLoading = new Promise((resolve, reject) => {
    let waited = 0;
    const ready = () => {
      if (window.loadPyodide) {
        // boot the interpreter once; Pyodide fetches its stdlib on first use
        window.loadPyodide({ indexURL: PYODIDE_INDEX })
          .then((py) => { pyodide = py; resolve(py); })
          .catch((err) => { pyodideLoading = null; reject(err); });
        return;
      }
      waited += 100;
      if (waited > 20000) { pyodideLoading = null; reject(new Error('pyodide.js did not load')); return; }
      setTimeout(ready, 100);
    };
    ready();
  });
  return pyodideLoading;
}

/* Primary path: a small local helper on 127.0.0.1:8770 (started by the app)
   runs the code with this machine's own python3. Pyodide is only the fallback. */
const LOCAL_RUNNER = 'http://127.0.0.1:8770/run';
/* On GitHub Pages there is no helper: go straight to the in-page interpreter. */
const IS_LOCAL = ['127.0.0.1', 'localhost', ''].includes(location.hostname);
let runnerProbe = null;

/* Ask the app to start the local runner (it lives outside the page), then check. */
function ensureRunner() {
  if (!IS_LOCAL) return Promise.resolve(false);
  if (runnerProbe) return runnerProbe;
  runnerProbe = (async () => {
    for (let i = 0; i < 3; i++) {
      try {
        const r = await fetch('http://127.0.0.1:8770/', { cache: 'no-store' });
        if (r.ok && (await r.json()).runner === 'pypath') return true;
      } catch { /* not up yet */ }
      await new Promise((r) => setTimeout(r, 700));
    }
    return false;
  })();
  return runnerProbe;
}

async function runOnServer(code, stdin) {
  const res = await fetch(LOCAL_RUNNER, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ code, stdin, timeout: 20 }),
  });
  if (!res.ok) throw new Error(`runner answered ${res.status}`);
  return res.json();
}

async function runPython(code, stdin) {
  try {
    if (!IS_LOCAL) throw new Error('no local runner on a public site');
    return await runOnServer(code, stdin);
  } catch (err) {
    // fall back to the in-page interpreter (Pyodide) if the server cannot run it
    if (window.PYPATH_FORCE_PYODIDE !== true) {
      const py = await loadPyodideRuntime();
      return runInPage(py, code, stdin);
    }
    throw err;
  }
}

async function runInPage(py, code, stdin) {
  const out = [];
  py.setStdout({ batched: (t) => out.push(t) });
  py.setStderr({ batched: (t) => out.push(t) });
  py.setStdin({ stdin: () => (stdin.length ? stdin.shift() + '\n' : '') });
  const result = { stdout: '', stderr: '', exit: 0, timeout: false };
  try {
    await py.runPythonAsync(code);
    result.stdout = out.join('\n');
  } catch (err) {
    result.stdout = out.join('\n');
    result.stderr = String(err.message || err).trim();
    result.exit = 1;
  } finally {
    py.setStdout({});
    py.setStderr({});
    py.setStdin({});
  }
  return result;
}

/* Runs whatever is in a console card. Self-contained so it can be called from a
   delegated click handler (works even if bindConsole never ran). */
async function runConsole(box) {
  const codeEl = $('[data-console-code]', box);
  const stdinEl = $('[data-console-stdin]', box);
  const outEl = $('[data-console-out]', box);
  const stateEl = $('[data-runner-state]', box);
  const runBtn = $('[data-console-run]', box);
  if (!codeEl || !outEl) return;
  const setOut = (html) => { outEl.innerHTML = html; };
  const setState = (text, bad = false) => { stateEl.textContent = text; stateEl.classList.toggle('bad', bad); };
  const code = codeEl.value;
  if (!code.trim()) { setOut('<p class="muted">Type some Python first.</p>'); return; }
  runHistory.push(code);
  if (runBtn) runBtn.disabled = true;
  setOut('<p class="muted">Running…</p>');
  const t0 = performance.now();
  try {
    await ensureRunner();
    const r = await runPython(code, stdinEl.value.split('\n').filter((x) => x !== ''));
    const ms = Math.round(performance.now() - t0);
    setState('Python ready');
    const parts = [];
    if (r.stdout) parts.push(`<pre class="code out">${esc(r.stdout)}</pre>`);
    if (r.stderr) parts.push(`<pre class="code err">${esc(r.stderr)}</pre>`);
    if (!parts.length) parts.push('<p class="muted">(no output)</p>');
    parts.push(`<p class="run-meta">${r.exit === 0 ? 'finished' : 'error'} · ${ms} ms</p>`);
    setOut(parts.join(''));
  } catch (err) {
    setState('Python could not load', true);
    setOut(`<p class="err">Python could not start in this page.</p>
      <p class="muted">The in-page interpreter (Pyodide) downloads once on first use and needs an internet connection. Meanwhile, copy the code into Colab and run it there.</p>
      <pre class="code">${esc(String(err && err.message ? err.message : err))}</pre>`);
  } finally {
    if (runBtn) runBtn.disabled = false;
    codeEl.focus();
  }
}

function bindConsole() {
  const box = $('[data-console]');
  if (!box) return;
  const codeEl = $('[data-console-code]', box);
  const stdinEl = $('[data-console-stdin]', box);
  const outEl = $('[data-console-out]', box);
  const stateEl = $('[data-runner-state]', box);
  const runBtn = $('[data-console-run]', box);
  const setOut = (html) => { outEl.innerHTML = html; };

  const setState = (text, bad = false) => {
    stateEl.textContent = text;
    stateEl.classList.toggle('bad', bad);
  };

  // the badge reflects the server runner first; Pyodide only warms up if needed
  ensureRunner()
    .then((up) => (up ? runOnServer('# pypath ready check', '') : Promise.reject(new Error('runner off'))))
    .then(() => setState('Python ready'))
    .catch(() => {
      setState('starting…');
      loadPyodideRuntime().then(
        () => setState('Python ready'),
        () => setState('Python could not load', true),
      );
    });

  const run = () => runConsole(box);
  runBtn.addEventListener('click', run);
  codeEl.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') { e.preventDefault(); run(); return; }
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); run(); }
    if (e.key === 'Tab') {
      e.preventDefault();
      const { selectionStart: a, selectionEnd: b } = codeEl;
      codeEl.value = codeEl.value.slice(0, a) + '    ' + codeEl.value.slice(b);
      codeEl.selectionStart = codeEl.selectionEnd = a + 4;
    }
    if (e.key === 'ArrowUp' && !codeEl.value.trim() && runHistory.length) {
      e.preventDefault();
      codeEl.value = runHistory[runHistory.length - 1];
    }
  });
  $('[data-console-clear]', box).addEventListener('click', () => {
    codeEl.value = '';
    stdinEl.value = '';
    setOut('<p class="muted">Press Run to see the output.</p>');
    codeEl.focus();
  });
  $('[data-console-load]', box).addEventListener('click', (e) => {
    codeEl.value = e.currentTarget.dataset.consoleLoad;
    codeEl.focus();
  });
}

/* ---------------- toast ---------------- */

let toastTimer;
function toast(msg) {
  const el = $('#toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 1900);
}

/* ---------------- wiring ---------------- */

function initEvents() {
  $('#themeBtn').addEventListener('click', () => {
    applyTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
  });

  const search = $('#searchInput');
  let filter = 'all';
  let t;
  const apply = () => renderCurriculum(search.value.trim(), filter);
  search.addEventListener('input', () => { clearTimeout(t); t = setTimeout(apply, 120); });

  $$('.chip').forEach((c) => c.addEventListener('click', () => {
    $$('.chip').forEach((x) => x.setAttribute('aria-pressed', String(x === c)));
    filter = c.dataset.filter;
    apply();
  }));

  document.addEventListener('keydown', (e) => {
    const dlg = $('#viewer');
    if (e.key === '/' && !dlg.open && document.activeElement.tagName !== 'INPUT') {
      e.preventDefault(); search.focus();
    }
    if (dlg.open) {
      if (e.key === 'ArrowRight' && currentLec && currentLec.lec < LECTURES.length) openLesson(currentLec.lec + 1);
      if (e.key === 'ArrowLeft' && currentLec && currentLec.lec > 1) openLesson(currentLec.lec - 1);
    }
  });

  document.addEventListener('click', (e) => {
    const openBtn = e.target.closest('[data-open]');
    if (openBtn) { e.preventDefault(); openLesson(Number(openBtn.dataset.open), openBtn.dataset.course); return; }

    const jump = e.target.closest('[data-jump]');
    if (jump) {
      setTimeout(() => {
        const el = $('#sec-' + jump.dataset.jump);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 40);
    }
  });

  // Run on a code block: delegated, so it works however the panel was rendered
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-try]');
    if (!btn) return;
    e.preventDefault();
    const card = btn.closest('.code-card');
    const pre = card && card.querySelector('pre');
    const ta = card && card.querySelector('textarea.inline-editor');
    if (!pre) return;
    if (ta) { pre.dataset.code = ta.value; pre.textContent = ta.value; }
    const box = btn.closest('.tabpanel') && btn.closest('.tabpanel').querySelector('[data-console]')
      || document.querySelector('[data-console]');
    if (!box) return;
    const codeEl = $('[data-console-code]', box);
    if (!codeEl) return;
    codeEl.value = pre.dataset.code || '';
    $$('.tab', box.closest('dialog') || document).forEach((t) => {
      const on = t.dataset.tab === 'lab';
      t.setAttribute('aria-selected', String(on));
      $$('.tabpanel', box.closest('dialog') || document).forEach((p) => (p.hidden = p.dataset.panel !== t.dataset.tab));
    });
    runConsole(box);
  }, true);

  // Edit on a code block: delegated, same reason
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-edit]');
    if (!b) return;
    e.preventDefault();
    toggleInlineEdit(b);
  }, true);

  // console Run button: delegated + capture phase, so it never depends on
  // bindConsole() having run for the current render
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-console-run]');
    if (!btn) return;
    e.preventDefault();
    e.stopPropagation();
    const box = btn.closest('[data-console]');
    if (box) runConsole(box);
  }, true);

  // lesson tabs: one delegated handler, so it survives every re-render
  document.addEventListener('click', (e) => {
    const t = e.target.closest('.tab');
    if (!t) return;
    const dlg = t.closest('#viewer');
    if (!dlg) return;
    e.preventDefault();
    $$('.tab', dlg).forEach((x) => x.setAttribute('aria-selected', String(x === t)));
    $$('.tabpanel', dlg).forEach((p) => (p.hidden = p.dataset.panel !== t.dataset.tab));
  });

  // resources section: View buttons (Download is a plain link)
  document.addEventListener('click', (e) => {
    const v = e.target.closest('[data-view]');
    if (v && !v.closest('#viewer')) {
      e.preventDefault();
      viewDoc(v.dataset.view, v.dataset.title || 'File');
    }
  });
  $('#docClose').addEventListener('click', closeDoc);
  $('#docViewer').addEventListener('cancel', (e) => { e.preventDefault(); closeDoc(); });
  $('#docViewer').addEventListener('click', (e) => {
    if (e.target.id === 'docViewer') closeDoc();
  });

  $('#viewerClose').addEventListener('click', closeLesson);
  $('#viewer').addEventListener('cancel', (e) => { e.preventDefault(); closeLesson(); });
  $('#viewerPrev').addEventListener('click', () => stepLesson(-1));
  $('#viewerNext').addEventListener('click', () => stepLesson(1));

  $('#startBtn').addEventListener('click', (e) => {
    e.preventDefault();
    const next = LECTURES.find((l) => !done.has(keyOf(l))) || LECTURES[0];
    if (next) openLesson(next.lec);
  });
}

function initReveal() {
  if (!('IntersectionObserver' in window)) { $$('.reveal').forEach((n) => n.classList.add('in')); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    });
  }, { threshold: 0.12 });
  $$('.reveal').forEach((el) => io.observe(el));
}

async function boot() {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    applyTheme(saved || (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'));
  } catch { applyTheme('dark'); }

  initEvents();
  initReveal();

  try {
    const [lecRes, secRes, labRes] = await Promise.all([
      fetch('data/lectures.json', { cache: 'no-store' }),
      fetch('data/sections.json', { cache: 'no-store' }),
      fetch('data/labs.json', { cache: 'no-store' }),
    ]);
    LECTURES = await lecRes.json();
    SECTIONS = await secRes.json();
    const LABS = await labRes.json();
    LECTURES.forEach((l) => {
      if (!l.lab) return;
      const key = (l.pptx || '').replace(/\.pptx$/, '');
      const ex = LABS[key];
      if (ex && ex.length) l.lab.exercises = ex;
    });
  } catch {
    LECTURES = [];
  }

  if (!LECTURES.length) {
    $('#curriculumBody').innerHTML =
      '<div class="empty"><strong>The course index could not be loaded.</strong>Open this page through the local server (not by double-clicking the file) so data/lectures.json can load.</div>';
    return;
  }

  renderRoadmap();
  renderCurriculum();
  updateProgressUI();

  const totalMin = Math.round(LECTURES.reduce((a, l) => a + durSec(l), 0) / 60);
  const labs = LECTURES.reduce((a, l) => a + (l.lab?.exercises?.length || 0), 0);
  $('#statLessons').textContent = LECTURES.length;
  $('#statMinutes').textContent = totalMin;
  $('#statLabs').textContent = labs;

  const params = new URLSearchParams(location.search);
  if (params.get('view')) {
    viewDoc(params.get('view'), params.get('title') || params.get('view').split('/').pop());
  }
  const m = location.hash.match(/^#lesson-(\d+)$/);
  if (m) openLesson(Number(m[1]));
}

boot();
