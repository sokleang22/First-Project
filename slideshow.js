/* Placeholder image helper: shows the photo if the file exists, otherwise a blue gradient + icon. */
function ph(src, icon, alt, hue) {
  return `<div class="ph" style="--h:${hue || 215}"><i class="fa-solid ${icon}"></i><img src="${src}" alt="${alt}" loading="lazy" onerror="this.remove()"></div>`;
}

/* Reusable autoplay slideshow: fade, arrows, dots, pause/resume, hover pause, swipe. */
class Slideshow {
  constructor(root, slides, opts = {}) {
    this.root = root; this.n = slides.length; this.i = 0; this.playing = true; this.hover = false; this.delay = opts.delay || 4000;
    root.innerHTML = slides.map((s, k) => `<div class="slide${k ? '' : ' on'}">${ph(s.src, s.icon, s.cap, s.h)}<span class="cap">${s.cap}</span></div>`).join('');
    this.slides = [...root.querySelectorAll('.slide')];
    const host = opts.ctrl || root, c = document.createElement('div');
    c.className = 'ctrl';
    c.innerHTML = `<button class="pv" aria-label="Previous slide"><i class="fa-solid fa-chevron-left"></i></button>` +
      slides.map((_, k) => `<button class="dot${k ? '' : ' on'}" aria-label="Go to slide ${k + 1}"></button>`).join('') +
      `<button class="nx" aria-label="Next slide"><i class="fa-solid fa-chevron-right"></i></button>`;
    host.appendChild(c);
    this.dots = [...c.querySelectorAll('.dot')];
    c.querySelector('.pv').onclick = () => this.go(this.i - 1, true);
    c.querySelector('.nx').onclick = () => this.go(this.i + 1, true);
    this.dots.forEach((d, k) => d.onclick = () => this.go(k, true));
    [host, root].forEach(e => { e.addEventListener('mouseenter', () => this.hover = true); e.addEventListener('mouseleave', () => this.hover = false); });
    let x0 = 0;
    root.addEventListener('touchstart', e => x0 = e.touches[0].clientX, { passive: true });
    root.addEventListener('touchend', e => { const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) this.go(this.i + (dx < 0 ? 1 : -1), true); });
    this.start();
  }
  go(k) {
    this.slides[this.i].classList.remove('on'); this.dots[this.i].classList.remove('on');
    this.i = (k + this.n) % this.n;
    this.slides[this.i].classList.add('on'); this.dots[this.i].classList.add('on');
    if (this.playing) this.start();
  }
  start() { clearInterval(this.t); this.t = setInterval(() => { if (this.playing && !this.hover && !document.hidden) this.go(this.i + 1); }, this.delay); }
}

/* Slides are editable: change src (your own photo), icon and caption. */
const HERO_SLIDES = [
  { src: '/image/1.jpg', icon: 'fa-school', cap: 'School building', h: 215 },
  { src: '/image/2.jpg', icon: 'fa-chalkboard-user', cap: 'English classes', h: 205 },
  { src: '/image/3.jpg', icon: 'fa-laptop', cap: 'Computer classes', h: 225 },
  { src: '/image/4.jpg', icon: 'fa-people-group', cap: 'Student activities', h: 195 }
];
const GALLERY_SLIDES = [
  { src: 'assets/images/gallery/slide1.jpg', icon: 'fa-school', cap: 'School building', h: 215 },
  { src: 'assets/images/gallery/slide2.jpg', icon: 'fa-book-open-reader', cap: 'Students studying', h: 200 },
  { src: 'assets/images/gallery/slide3.jpg', icon: 'fa-chalkboard-user', cap: 'Teachers teaching', h: 230 },
  { src: 'assets/images/gallery/slide4.jpg', icon: 'fa-laptop-code', cap: 'Digital learning', h: 220 },
  { src: 'assets/images/gallery/slide5.jpg', icon: 'fa-champagne-glasses', cap: 'School events', h: 190 }
];
new Slideshow(document.getElementById('heroSlides'), HERO_SLIDES, { ctrl: document.getElementById('home'), delay: 4500 });
new Slideshow(document.getElementById('galSlides'), GALLERY_SLIDES, { delay: 4000 });
