/* Gallery items are editable. Put photos in assets/images/gallery/ and update src. */
const GALLERY = [
  ['School Building', 'fa-school', 'School building'],
  ['School Building', 'fa-door-open', 'Main entrance'],
  ['Students', 'fa-user-graduate', 'Students on campus'], 
  ['Students', 'fa-book-open-reader', 'Students studying'],
  ['English Classes', 'fa-language', 'English speaking practice'], 
  ['English Classes', 'fa-pen-nib', 'Writing lesson'],
  ['Teachers', 'fa-chalkboard-user', 'Teacher in class'], 
  ['Teachers', 'fa-people-roof', 'Teaching team'],
  ['Computer Classes', 'fa-laptop', 'Computer lesson'], 
  ['Computer Classes', 'fa-keyboard', 'Typing practice'],
  ['School Activities', 'fa-people-group', 'Group activity'], 
  ['Events', 'fa-champagne-glasses', 'School event'],
  ['Events', 'fa-trophy', 'English competition'], 
  ['Computer Classes', 'fa-file-excel', 'Excel practice'], 
  ['Classrooms', 'fa-chalkboard', 'Classroom'], 
  ['Classrooms', 'fa-desktop', 'Computer room'],
  ['Classrooms', 'fa-desktop', 'Computer room'],
  ['Classrooms', 'fa-desktop', 'Computer room'],
  ['Classrooms', 'fa-desktop', 'Computer room'],
].map(([cat, icon, cap], k) => ({ cat, icon, cap, h: 190 + (k * 17) % 50, src: `/image/${k + 1}.jpg` }));

(function () {
  const fl = document.getElementById('galFilters'), grid = document.getElementById('galGrid');
  const lb = document.getElementById('lb'), img = document.getElementById('lbImg'), cap = document.getElementById('lbCap');
  let list = GALLERY, cur = 0;
  fl.innerHTML = '';
  grid.innerHTML = GALLERY.map((g, k) => `<figure data-k="${k}" data-cat="${g.cat}" tabindex="0">${ph(g.src, g.icon, g.cap, g.h)}</figure>`).join('');
  function show(n) {
    cur = (n + list.length) % list.length; const g = GALLERY[list[cur]];
    img.innerHTML = ph(g.src, g.icon, g.cap, g.h); cap.textContent = `${g.cap} (${cur + 1}/${list.length})`;
  }
  const open = f => { list = GALLERY.map((_, k) => k); show(list.indexOf(+f.dataset.k)); lb.hidden = false; document.body.style.overflow = 'hidden'; lb.querySelector('.x').focus(); };
  const close = () => { lb.hidden = true; document.body.style.overflow = ''; };
  grid.onclick = e => { const f = e.target.closest('figure'); if (f) open(f); };
  grid.onkeydown = e => { if (e.key === 'Enter' && e.target.matches('figure')) open(e.target); };
  lb.querySelector('.x').onclick = close;
  lb.querySelector('.pv').onclick = () => show(cur - 1);
  lb.querySelector('.nx').onclick = () => show(cur + 1);
  lb.onclick = e => { if (e.target === lb) close(); };
  document.addEventListener('keydown', e => { if (lb.hidden) return; if (e.key === 'Escape') close(); if (e.key === 'ArrowLeft') show(cur - 1); if (e.key === 'ArrowRight') show(cur + 1); });
})();
