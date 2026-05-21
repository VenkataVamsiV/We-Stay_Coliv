// Mobile menu toggle
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');
const closeMenuBtn = document.getElementById('closeMenu');

function toggleMenu() {
  navLinks.classList.toggle('active');
}
if (menuBtn) menuBtn.addEventListener('click', toggleMenu);
if (closeMenuBtn) closeMenuBtn.addEventListener('click', toggleMenu);

// Close menu on link click
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', (e) => {
    navLinks.classList.remove('active');
    const targetId = link.getAttribute('href').substring(1);
    if (targetId && targetId !== '') {
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        e.preventDefault();
        targetEl.scrollIntoView({ behavior: 'smooth' });
      }
    }
  });
});

// Scroll reveal
const revealElements = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
revealElements.forEach(el => observer.observe(el));

// Animated counters
const counters = document.querySelectorAll('.counter-number');
function startCounter(counter) {
  const target = parseInt(counter.getAttribute('data-target'));
  let current = 0;
  const increment = Math.ceil(target / 40);
  const update = () => {
    current += increment;
    if (current >= target) {
      counter.innerText = target;
      return;
    }
    counter.innerText = current;
    requestAnimationFrame(update);
  };
  update();
}
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      startCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });
counters.forEach(c => counterObserver.observe(c));

// Visitor tracking helpers
async function trackVisitor(data) {
  try {
    await fetch(‘/api/track-visitor’, {
      method: ‘POST’,
      headers: { ‘Content-Type’: ‘application/json’ },
      body: JSON.stringify({ pageUrl: window.location.href, ...data }),
    });
  } catch (_) {}
}

// Track page view on load
trackVisitor({ source: ‘page_view’ });

// Contact form submission
const form = document.getElementById(‘leadForm’);
const feedback = document.getElementById(‘formFeedback’);
if (form) {
  form.addEventListener(‘submit’, async (e) => {
    e.preventDefault();
    const name = form.querySelector(‘[name="name"]’)?.value || ‘’;
    const email = form.querySelector(‘[name="email"]’)?.value || ‘’;
    const phone = form.querySelector(‘[name="phone"]’)?.value || ‘’;
    const message = form.querySelector(‘[name="message"]’)?.value || ‘’;
    await trackVisitor({ source: ‘contact_form’, name, email, phone, message });
    feedback.innerHTML = ‘✅ Thank you! We’ll call you within 24 hours.’;
    feedback.style.color = ‘#00F0C0’;
    form.reset();
    setTimeout(() => feedback.innerHTML = ‘’, 4000);
  });
}

// Enquire buttons (simple alert for demo, can be replaced with form prefill)
const enquireBtns = document.querySelectorAll('.enquire-btn');
enquireBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const room = btn.getAttribute('data-room');
    const message = `Hi, I'm interested in the ${room} room. Please share details.`;
    window.location.href = `https://wa.me/916302687396?text=${encodeURIComponent(message)}`;
  });
});

// Button scroll actions
document.getElementById('exploreBtn')?.addEventListener('click', () => {
  document.getElementById('rooms')?.scrollIntoView({ behavior: 'smooth' });
});
document.getElementById('contactBtn')?.addEventListener('click', () => {
  window.location.href = 'tel:6302687396';
});

// Active nav highlight on scroll
const sections = document.querySelectorAll('section');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    const top = sec.offsetTop - 120;
    if (pageYOffset >= top) current = sec.getAttribute('id');
  });
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) link.classList.add('active');
  });
});