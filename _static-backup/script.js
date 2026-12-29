// ===== Apna number yahan daalo (country code ke saath, bina + ya space) =====
const PHONE = '910000000000';

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Call / WhatsApp links
$$('[data-call]').forEach(a => a.href = `tel:+${PHONE}`);
$$('[data-wa]').forEach(a => {
  const service = a.dataset.wa;
  const text = `Hi Laskar, I want to book ${service || 'a home deep cleaning'}.`;
  a.href = `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;
  a.target = '_blank';
  a.rel = 'noopener';
});
$('#year').textContent = new Date().getFullYear();

// Mobile menu
const burger = $('#burger'), links = $('#links');
const setMenu = open => {
  links.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', open);
};
burger.addEventListener('click', () => setMenu(!links.classList.contains('open')));
links.addEventListener('click', e => e.target.tagName === 'A' && setMenu(false));

// Scroll progress, nav shadow, hero parallax
function onScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  $('#progress').style.transform = `scaleX(${max ? scrollY / max : 0})`;
  $('#nav').classList.toggle('scrolled', scrollY > 10);
  if (!calm && scrollY < 800) $('#heroBg').style.translate = `0 ${scrollY * 0.18}px`;
}
addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Marquee: duplicate content for a seamless loop
const track = $('#track');
track.innerHTML += track.innerHTML;

// Soap bubbles in hero
if (!calm) {
  for (let i = 0; i < 14; i++) {
    const b = document.createElement('i');
    const size = 10 + Math.random() * 34;
    b.style.cssText = `width:${size}px;height:${size}px;left:${Math.random() * 100}%;` +
      `animation-duration:${9 + Math.random() * 10}s;animation-delay:${-Math.random() * 15}s`;
    $('#bubbles').append(b);
  }
}

// Price count-up
function countUp(el) {
  const end = +el.dataset.count, start = performance.now();
  (function step(now) {
    const p = Math.min(Math.max((now - start) / 1400, 0), 1);
    el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))).toLocaleString('en-IN');
    if (p < 1) requestAnimationFrame(step);
  })(start);
}

// Reveal on scroll (with stagger between siblings)
const io = new IntersectionObserver(entries => {
  entries.forEach(({ target, isIntersecting }) => {
    if (!isIntersecting) return;
    target.classList.add('show');
    const price = $('[data-count]', target);
    if (price && !calm) countUp(price);
    io.unobserve(target);
  });
}, { threshold: 0.12 });

$$('.reveal').forEach(el => {
  const siblings = $$(':scope > .reveal', el.parentElement);
  el.style.setProperty('--delay', `${(siblings.indexOf(el) % 3) * 0.12}s`);
  io.observe(el);
});

// 3D tilt on service cards (mouse only)
if (!calm && matchMedia('(hover: hover)').matches) {
  $$('.tilt').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${-y * 6}deg) rotateY(${x * 6}deg) translateY(-6px)`;
    });
    card.addEventListener('mouseleave', () => card.style.transform = '');
  });
}

// Review slider
const slides = $$('.slides figure');
const dots = $('.dots');
let current = 0, timer;

function show(i) {
  current = (i + slides.length) % slides.length;
  slides.forEach((s, n) => s.classList.toggle('on', n === current));
  $$('button', dots).forEach((d, n) => d.classList.toggle('on', n === current));
  clearInterval(timer);
  if (!calm) timer = setInterval(() => show(current + 1), 5000);
}
slides.forEach((_, i) => {
  const d = document.createElement('button');
  d.setAttribute('aria-label', `Review ${i + 1}`);
  d.onclick = () => show(i);
  dots.append(d);
});
$('.prev').onclick = () => show(current - 1);
$('.next').onclick = () => show(current + 1);
show(0);
