/* ===== MAP: paste your school's location here =====
   Option A (easiest): type your school name/address in query.
   Option B (exact pin): Google Maps > Share > Embed a map > copy ONLY the src="..." link into embedUrl. */
const MAP = { query: 'International English Language School', embedUrl: '', link: 'https://maps.app.goo.gl/XJx7kiSDCZXUH85UA' };
/* ===== Editable content (all sample text: replace with real IELS information) ===== */
const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '');
const SKILLS = [
  ['English Speaking', 'fa-microphone', 'Speak clearly and confidently in everyday situations.', ['Fluency', 'Confidence']],
  ['English Listening', 'fa-headphones', 'Understand teachers, conversations and audio.', ['Understanding', 'Focus']],
  ['English Reading', 'fa-book-open', 'Read stories and texts and understand the main ideas.', ['Comprehension', 'Vocabulary']],
  ['English Writing', 'fa-pen-nib', 'Write sentences, messages and short essays.', ['Clarity', 'Structure']],
  ['English Grammar', 'fa-spell-check', 'Learn how English sentences are built.', ['Accuracy', 'Sentence building']],
  ['English Vocabulary', 'fa-font', 'Build useful words for school, work and life.', ['Word power', 'Memory']],
  ['English Pronunciation', 'fa-volume-high', 'Practise sounds, stress and rhythm.', ['Clear sounds', 'Intonation']],
  ['English Communication', 'fa-comments', 'Use English for conversations and presentations.', ['Teamwork', 'Presenting']]
];
const LEVELS = [
  ['Beginner English', 'fa-seedling', 'First steps in English: letters, greetings and simple sentences.', ['Basic words', 'Simple speaking']],
  ['Elementary English', 'fa-stairs', 'Talk about daily life and write short, simple texts.', ['Daily topics', 'Short writing']],
  ['Intermediate English', 'fa-mountain', 'Express ideas, read longer texts and join discussions.', ['Discussion', 'Longer reading']],
  ['Advanced English', 'fa-rocket', 'Use English fluently for study, presentations and work.', ['Fluency', 'Presentations']]
];
const TESTS = [
  ['IELTS Standard Test', 'fa-file-pen', 'Preparation for the IELTS Standard Test.', ['Test practice', 'Exam skills']],
  ['Duolingo Test', 'fa-mobile-screen', 'Preparation for the Duolingo English Test.', ['Test practice', 'Online test skills']],
  ['English Competition', 'fa-trophy', 'Join English competitions to practise and show your skills.', ['Speaking', 'Confidence']]
];
const COMPUTER = [
  ['Computer Basics', 'fa-computer', 'How to use a computer and digital basics, such as files, internet and email.'],
  ['Microsoft Word', 'fa-file-word', 'Type, format and print documents.'],
  ['Microsoft Excel', 'fa-file-excel', 'Make simple tables and formulas.'],
  ['Microsoft PowerPoint', 'fa-file-powerpoint', 'Make slides and present your ideas.'],
  ['Computer Typing', 'fa-keyboard', 'Type faster and more accurately.'],
  ['Canva', 'fa-palette', 'Design posters and simple graphics with Canva.']
];
const FAC = [
  ['School Building', 'fa-school', 'A safe, welcoming campus for learning.'], ['English Classrooms', 'fa-chalkboard', 'Bright rooms made for speaking and group work.'],
  ['Computer Classroom', 'fa-desktop', 'A classroom with computers for basic computer lessons.'], ['Reception and Enrolment', 'fa-clipboard-list', 'Ask questions and register for a class.'],
  ['Student Learning Spaces', 'fa-users', 'Quiet places to study and work together.'], ['Library / Reading Area', 'fa-book', 'English books and a calm reading corner.'],
  ['School Environment', 'fa-tree', 'A friendly, clean environment.'], ['Student Activity Areas', 'fa-people-group', 'Space for events and activities.']
];
const LIFE = [
  ['English Speaking Activities', 'fa-microphone-lines', 'Speaking games and conversation practice.'], ['Group Discussions', 'fa-comments', 'Share opinions and listen to others.'],
  ['English Presentations', 'fa-person-chalkboard', 'Present topics in front of the class.'], ['Teamwork and Events', 'fa-handshake', 'Projects, events and school activities.'],
  ['Computer Learning', 'fa-laptop', 'Practise typing, Word, Excel, PowerPoint and Canva.'], ['English Competitions', 'fa-trophy', 'Compete, practise and build confidence.']
];
const TEACHERS = [['Teacher Name', 'English Speaking and Listening'], ['Teacher Name', 'English Reading and Writing'], ['Teacher Name', 'English Grammar'], ['Teacher Name', 'Basic Computer Skills']];
const ACH = [['English Learning', 'fa-language'], ['Student Presentations', 'fa-person-chalkboard'], ['English Competitions', 'fa-trophy'], ['Test Preparation', 'fa-file-pen']];
const STATS = [[500, '+', 'Students (sample)'], [20, '+', 'Teachers (sample)'], [12, '', 'Classes (sample)'], [8, '', 'Years teaching (sample)']];
const SOCIAL = [
  ['Facebook', 'facebook-f', 'https://www.facebook.com/profile.php?id=61591866887229'],
  ['TikTok', 'tiktok', 'https://www.tiktok.com/@ielschool'],
  ['Telegram', 'telegram', 'https://t.me/ielschool'],
  ['Instagram', 'instagram', '#'],
  ['YouTube', 'youtube', '#']
];

/* ===== Rendering ===== */
const $ = s => document.querySelector(s);
const img = (dir, name, icon, i) => `<div class="im">${ph(`assets/images/${dir}/${slug(name)}.jpg`, icon, name, 200 + (i * 14) % 45)}</div>`;
const card = (dir, [t, ic, d], i, extra = '', cls = '') => `<article class="card rv ${cls}">${img(dir, t, ic, i)}<div class="bd"><h3>${t}</h3><p>${d}</p>${extra}</div></article>`;
const chips = a => `<div class="chips">${a.map(x => `<span>${x}</span>`).join('')}</div>`;

$('#courseGrid').innerHTML = [...SKILLS.map(c => ['skill', c]), ...LEVELS.map(c => ['level', c]), ...TESTS.map(c => ['test', c])].map(([type, c], i) =>
  `<article class="card rv" data-type="${type}">${img('english-classes', c[0], c[1], i)}<div class="bd"><h3>${c[0]}</h3><p>${c[2]}</p>${chips(c[3])}<button class="btn btn-blue" data-i="${i}">Learn More</button></div></article>`).join('');
$('#compGrid').innerHTML = COMPUTER.map((c, i) => card('computer-classes', c, i)).join('');
$('#facGrid').innerHTML = FAC.map((c, i) => card('facilities', c, i)).join('');
$('#lifeGrid').innerHTML = LIFE.map((c, i) => card('students', c, i)).join('');
$('#teachGrid').innerHTML = TEACHERS.map(([n, s], i) => `<article class="card tc rv">${img('teachers', 'teacher-' + (i + 1), 'fa-user-tie', i)}<div class="bd"><h3>${n}</h3><p><b>${s}</b></p><p>Short introduction: add a few sentences about this teacher.</p></div></article>`).join('');
$('#achGrid').innerHTML = ACH.map(([t, ic]) => `<article class="card pad tc rv"><i class="fa-solid ${ic}" style="color:var(--gold)"></i><h3>${t}</h3><p>Add a verified achievement here.</p></article>`).join('');
$('#stats').innerHTML = STATS.map(([n, s, l]) => `<div><b data-n="${n}" data-s="${s}">0${s}</b><span>${l}</span></div>`).join('');
const soc = SOCIAL.map(([n, i, url]) => `<a href="${url}" target="_blank" rel="noopener" aria-label="${n}"><i class="fa-brands fa-${i}"></i></a>`).join('');
$('#social1').innerHTML = soc; $('#social2').innerHTML = soc;
$('#yr').textContent = new Date().getFullYear();
document.querySelectorAll('[data-ph]').forEach((el, i) => { el.innerHTML = ph(el.dataset.src, el.dataset.icon, el.dataset.alt, 205 + i * 12); });

/* Course filter + "Learn More" dialog */
$('#courseFilters').onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  document.querySelectorAll('#courseFilters button').forEach(x => x.classList.toggle('on', x === b));
  document.querySelectorAll('#courseGrid .card').forEach(c => c.classList.toggle('hide', b.dataset.f !== 'all' && c.dataset.type !== b.dataset.f));
};
const ALL_COURSES = [...SKILLS, ...LEVELS, ...TESTS], modal = $('#modal');
$('#courseGrid').onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  const c = ALL_COURSES[b.dataset.i];
  $('#modalBody').innerHTML = `<h3>${c[0]}</h3><p>${c[2]}</p><ul>${c[3].map(x => `<li>${x}</li>`).join('')}</ul><p style="margin-top:14px"><a class="btn btn-gold" href="#contact" onclick="modal.close()">Ask about this course</a></p>`;
  modal.showModal();
};
modal.querySelector('.x').onclick = () => modal.close();
modal.onclick = e => { if (e.target === modal) modal.close(); };

/* ===== Behaviour ===== */
const nav = $('#nav'), menu = $('#menu'), burger = $('#burger'), toTop = $('#toTop');
const links = [...menu.querySelectorAll('a:not(.btn)')], alias = { teachers: 'student-life', achievements: 'student-life' };
burger.onclick = () => {
  const o = menu.classList.toggle('open'); nav.classList.toggle('open', o);
  burger.setAttribute('aria-expanded', o); burger.firstElementChild.className = `fa-solid fa-${o ? 'xmark' : 'bars'}`;
};
menu.onclick = e => { if (e.target.closest('a') && menu.classList.contains('open')) burger.click(); };
function onScroll() {
  nav.classList.toggle('scrolled', scrollY > 40); toTop.classList.toggle('show', scrollY > 600);
  let cur = 'home';
  document.querySelectorAll('section[id]').forEach(s => { if (s.getBoundingClientRect().top <= 140) cur = s.id; });
  cur = alias[cur] || cur;
  links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + cur));
}
addEventListener('scroll', onScroll, { passive: true }); onScroll();
toTop.onclick = () => scrollTo({ top: 0, behavior: 'smooth' });

const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return; e.target.classList.add('in'); io.unobserve(e.target);
}), { threshold: .12 });
document.querySelectorAll('.rv').forEach(el => io.observe(el));

const cio = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return; cio.unobserve(e.target);
  const b = e.target, end = +b.dataset.n, t0 = performance.now();
  (function step(t) { const p = Math.min((t - t0) / 1600, 1); b.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))) + b.dataset.s; if (p < 1) requestAnimationFrame(step); })(t0);
}), { threshold: .6 });
document.querySelectorAll('[data-n]').forEach(b => cio.observe(b));

const hideLoader = () => $('#loader').classList.add('done');
addEventListener('load', () => setTimeout(hideLoader, 400)); setTimeout(hideLoader, 3000);

/* Google Map */
document.getElementById('mapFrame').src = MAP.embedUrl || 'https://www.google.com/maps?q=' + encodeURIComponent(MAP.query) + '&output=embed';
document.getElementById('mapLink').href = MAP.link || 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(MAP.query);
