// ===== Mobile menu =====
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');
function setMenu(open) {
  navLinks.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', String(open));
  menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}
menuBtn.addEventListener('click', () => setMenu(!navLinks.classList.contains('open')));
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

// ===== Scroll reveal =====
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); revealObserver.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ===== Active navigation highlighting =====
const sections = document.querySelectorAll('main section[id]');
const links = document.querySelectorAll('.nav-links a');
const navObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id));
    }
  });
}, { rootMargin: '-45% 0px -50% 0px' });
sections.forEach(s => navObserver.observe(s));

// ===== Back-to-top button =====
const toTop = document.getElementById('toTop');
window.addEventListener('scroll', () => toTop.classList.toggle('show', window.scrollY > 500), { passive: true });
toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// ===== Contact form validation =====
const form = document.getElementById('contactForm');
const status = document.getElementById('formStatus');
function check(id, test, msg) {
  const field = document.getElementById(id);
  const err = document.getElementById(id + 'Err');
  const ok = test(field.value.trim());
  err.textContent = ok ? '' : msg;
  field.setAttribute('aria-invalid', String(!ok));
  return ok;
}
form.addEventListener('submit', e => {
  e.preventDefault();
  status.textContent = '';
  const results = [
    check('name', v => v.length >= 2, 'Enter your name.'),
    check('email', v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), 'Enter a valid email address.'),
    check('subject', v => v.length >= 3, 'Enter a subject.'),
    check('message', v => v.length >= 10, 'Write at least 10 characters.')
  ];
  if (results.includes(false)) { form.querySelector('[aria-invalid="true"]').focus(); return; }
  // No backend here: open the visitor's email app with the message filled in.
  const body = `${message.value}\n\nFrom: ${name.value} (${email.value})`;
  window.location.href = `mailto:suganthamathiyarasan327@gmail.com?subject=${encodeURIComponent(subject.value)}&body=${encodeURIComponent(body)}`;
  status.textContent = 'Opening your email app to send the message.';
  form.reset();
});

// ===== Footer year =====
document.getElementById('year').textContent = new Date().getFullYear();