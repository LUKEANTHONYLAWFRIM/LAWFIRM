const body = document.body;
const pageShell = document.getElementById('pageShell');
const loader = document.getElementById('loader');
const backToTop = document.getElementById('backToTop');
const progressBar = document.getElementById('progressBar');
const notification = document.getElementById('notification');
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
const themeToggle = document.getElementById('themeToggle');
const faqSearch = document.getElementById('faqSearch');
const faqCategory = document.getElementById('faqCategory');
const attorneySearch = document.getElementById('attorneySearch');
const attorneyFilter = document.getElementById('attorneyFilter');
const testimonialButtons = document.querySelectorAll('.slider-button');
const testimonialCards = document.querySelectorAll('.testimonial-card');
const faqCards = document.querySelectorAll('.faq-card');
const counters = document.querySelectorAll('.counter');
const passwordToggle = document.getElementById('passwordToggle');
const clientPassword = document.getElementById('clientPassword');
const loginForm = document.getElementById('loginForm');
const contactForm = document.getElementById('contactForm');
const newsletterForm = document.getElementById('newsletterForm');
const bookingForm = document.getElementById('bookingForm');
const nextStepBtn = document.getElementById('nextStep');
const prevStepBtn = document.getElementById('prevStep');
const confirmBookingBtn = document.getElementById('confirmBooking');
const bookingSteps = document.querySelectorAll('.form-step');
const bookingStepper = document.querySelectorAll('.booking-stepper span');
const summaryText = document.getElementById('summaryText');
const progressChart = document.getElementById('progressChart');

function hideLoader() {
  if (loader) loader.style.display = 'none';
}

function applyTheme(theme) {
  body.classList.toggle('dark', theme === 'dark');
  if (themeToggle) themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
}

function loadTheme() {
  const saved = localStorage.getItem('lawFirmTheme') || 'dark';
  applyTheme(saved);
}

function showNotification(message) {
  if (!notification) return;
  notification.textContent = message;
  notification.classList.add('show');
  setTimeout(() => notification.classList.remove('show'), 3800);
}

function handleScroll() {
  const scrollTop = window.scrollY;
  if (backToTop) backToTop.style.display = scrollTop > 400 ? 'flex' : 'none';
  if (progressBar) {
    const progress = (scrollTop / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
    progressBar.style.width = `${progress}%`;
  }
}

function toggleNav() {
  if (!navLinks) return;
  navLinks.classList.toggle('show');
}

function smoothLinks() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      e.preventDefault();
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  });
}

function animateCounters() {
  if (!counters.length) return;
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.target, 10);
      let current = 0;
      const step = Math.max(1, Math.floor(target / 120));
      const interval = setInterval(() => {
        current += step;
        el.textContent = current >= target ? target : current;
        if (current >= target) clearInterval(interval);
      }, 16);
      observer.unobserve(el);
    });
  }, { threshold: 0.4 });
  counters.forEach(counter => observer.observe(counter));
}

function initTestimonials() {
  if (!testimonialButtons.length) return;
  testimonialButtons.forEach(button => {
    button.addEventListener('click', () => {
      const index = parseInt(button.dataset.slide, 10);
      testimonialButtons.forEach(btn => btn.classList.toggle('active', btn === button));
      testimonialCards.forEach((card, idx) => card.classList.toggle('active', idx === index));
    });
  });
}

function initFaq() {
  if (!faqCards.length) return;
  faqCards.forEach(card => {
    const trigger = card.querySelector('.faq-question');
    trigger.addEventListener('click', () => card.classList.toggle('active'));
  });
}

function filterFaq() {
  if (!faqCards.length || !faqSearch) return;
  const query = faqSearch.value.toLowerCase();
  const category = faqCategory ? faqCategory.value : 'all';
  faqCards.forEach(card => {
    const text = card.textContent.toLowerCase();
    const matchesCategory = category === 'all' || card.dataset.category === category;
    const matchesSearch = !query || text.includes(query);
    card.style.display = matchesCategory && matchesSearch ? 'block' : 'none';
  });
}

function filterAttorneys() {
  const cards = document.querySelectorAll('.attorney-card');
  if (!cards.length) return;
  const query = attorneySearch ? attorneySearch.value.toLowerCase() : '';
  const category = attorneyFilter ? attorneyFilter.value : 'all';
  cards.forEach(card => {
    const text = card.textContent.toLowerCase();
    const matchesCategory = category === 'all' || card.dataset.category === category;
    const matchesSearch = !query || text.includes(query);
    card.style.display = matchesCategory && matchesSearch ? 'grid' : 'none';
  });
}

function togglePassword() {
  if (!clientPassword || !passwordToggle) return;
  const type = clientPassword.type === 'password' ? 'text' : 'password';
  clientPassword.type = type;
  passwordToggle.textContent = type === 'password' ? 'Show' : 'Hide';
}

function handleContactSubmit(e) {
  if (!contactForm) return;
  e.preventDefault();
  showNotification('Your message has been submitted. Our team will follow up shortly.');
  contactForm.reset();
}

function handleNewsletterSubmit(e) {
  if (!newsletterForm) return;
  e.preventDefault();
  showNotification('Thank you for subscribing to our premium insights.');
  newsletterForm.reset();
}

function initBooking() {
  if (!bookingForm) return;
  let currentStep = 0;
  const totalSteps = bookingSteps.length;
  const updateStep = () => {
    bookingSteps.forEach((step, index) => {
      step.classList.toggle('active', index === currentStep);
    });
    bookingStepper.forEach((dot, index) => dot.classList.toggle('active', index === currentStep));
    if (nextStepBtn) nextStepBtn.textContent = currentStep === totalSteps - 1 ? 'Review' : 'Continue';
    prevStepBtn.style.display = currentStep === 0 ? 'none' : 'inline-flex';
    updateSummary();
  };

  const updateSummary = () => {
    if (!summaryText) return;
    const attorney = document.getElementById('attorneySelect')?.value || 'Not selected';
    const type = document.getElementById('caseType')?.value || 'Not selected';
    const date = document.getElementById('bookingDate')?.value || 'No date chosen';
    const time = document.getElementById('bookingTime')?.value || 'No time chosen';
    summaryText.textContent = `Attorney: ${attorney}. Case type: ${type}. Appointment: ${date} at ${time}.`;
  };

  if (nextStepBtn) {
    nextStepBtn.addEventListener('click', () => {
      if (currentStep < totalSteps - 1) currentStep += 1;
      updateStep();
    });
  }
  if (prevStepBtn) {
    prevStepBtn.addEventListener('click', () => {
      if (currentStep > 0) currentStep -= 1;
      updateStep();
    });
  }
  if (confirmBookingBtn) {
    confirmBookingBtn.addEventListener('click', () => {
      showNotification('Your consultation request has been sent. Our team will confirm within 24 hours.');
    });
  }
  updateStep();
}

function initContactForm() {
  if (loginForm) {
    loginForm.addEventListener('submit', e => {
      e.preventDefault();
      showNotification('Access granted. Your account is ready.');
    });
  }
  if (contactForm) contactForm.addEventListener('submit', handleContactSubmit);
  if (newsletterForm) newsletterForm.addEventListener('submit', handleNewsletterSubmit);
}

function setMinBookingDate() {
  const dateInput = document.getElementById('bookingDate');
  if (!dateInput) return;
  const today = new Date().toISOString().split('T')[0];
  dateInput.setAttribute('min', today);
}

function buildProgressChart() {
  if (!progressChart) return;
  const ctx = progressChart.getContext('2d');
  const data = [75, 55, 90, 68];
  const labels = ['Diligence', 'Hearings', 'Negotiations', 'Documents'];
  const colors = ['#d4af37', 'rgba(212,175,55,0.7)', 'rgba(255,255,255,0.8)', 'rgba(255,255,255,0.5)'];
  const width = progressChart.width;
  const height = progressChart.height;
  ctx.clearRect(0, 0, width, height);
  ctx.font = '700 14px Inter';
  ctx.fillStyle = '#fff';
  labels.forEach((label, index) => {
    const barWidth = (width - 120) * (data[index] / 100);
    const y = 40 + index * 40;
    ctx.fillStyle = 'rgba(255,255,255,0.1)';
    ctx.fillRect(100, y, width - 120, 22);
    ctx.fillStyle = colors[index];
    ctx.fillRect(100, y, barWidth, 22);
    ctx.fillStyle = '#fff';
    ctx.fillText(label, 14, y + 16);
    ctx.fillText(`${data[index]}%`, width - 10, y + 16);
  });
}

function initLoginToggle() {
  if (passwordToggle) passwordToggle.addEventListener('click', togglePassword);
}

function registerEvents() {
  if (navToggle) navToggle.addEventListener('click', toggleNav);
  if (themeToggle) themeToggle.addEventListener('click', () => {
    const now = body.classList.contains('dark') ? 'light' : 'dark';
    applyTheme(now);
    localStorage.setItem('lawFirmTheme', now);
  });
  if (backToTop) backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  window.addEventListener('scroll', handleScroll);
  if (faqSearch) faqSearch.addEventListener('input', filterFaq);
  if (faqCategory) faqCategory.addEventListener('change', filterFaq);
  if (attorneySearch) attorneySearch.addEventListener('input', filterAttorneys);
  if (attorneyFilter) attorneyFilter.addEventListener('change', filterAttorneys);
  smoothLinks();
}

function initPage() {
  hideLoader();
  loadTheme();
  registerEvents();
  animateCounters();
  initTestimonials();
  initFaq();
  initContactForm();
  initBooking();
  initLoginToggle();
  setMinBookingDate();
  buildProgressChart();
  handleScroll();
  showNotification('Welcome to Luke Anthony Law Firm');
}

window.addEventListener('DOMContentLoaded', initPage);
