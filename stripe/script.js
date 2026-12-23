// Navbar scroll effect
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 20) {
    navbar.style.boxShadow = '0 4px 20px rgba(10,37,64,0.08)';
  } else {
    navbar.style.boxShadow = 'none';
  }
});

// Fade-up on scroll
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.feature-card, .stat-item, .service-item').forEach((el, i) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = `opacity 0.6s ease ${i * 0.1}s, transform 0.6s ease ${i * 0.1}s`;
  observer.observe(el);
});

// Animated counter for stats
function animateCounter(el, target, suffix = '') {
  let start = 0;
  const duration = 2000;
  const step = target / (duration / 16);
  
  const timer = setInterval(() => {
    start += step;
    if (start >= target) {
      start = target;
      clearInterval(timer);
    }
    el.textContent = Math.floor(start).toLocaleString() + suffix;
  }, 16);
}

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const nums = entry.target.querySelectorAll('.stat-number');
      nums.forEach(num => {
        const text = num.textContent;
        if (text.includes('T')) animateCounter(num, 1, 'T+');
        else if (text.includes('135')) animateCounter(num, 135, '+');
        else if (text.includes('99')) num.textContent = '99.99%';
        else if (text.includes('50')) animateCounter(num, 50, 'M+');
      });
      statsObserver.disconnect();
    }
  });
}, { threshold: 0.3 });

const statsSection = document.querySelector('.stats');
if (statsSection) statsObserver.observe(statsSection);

// Live transaction counter simulation
const amounts = ['$1,200.00', '$340.50', '$8,900.00', '$2,450.00', '$780.25'];
let txIndex = 0;

setInterval(() => {
  const txItems = document.querySelectorAll('.tx-amount');
  if (txItems.length) {
    txItems[0].style.transform = 'scale(1.1)';
    setTimeout(() => { txItems[0].style.transform = 'scale(1)'; }, 200);
  }
}, 3000);
