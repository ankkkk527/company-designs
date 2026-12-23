// Navbar scroll effect
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 10) {
    navbar.style.background = 'rgba(255,255,255,0.95)';
    navbar.style.boxShadow = '0 1px 0 rgba(0,0,0,0.1)';
  } else {
    navbar.style.background = 'rgba(255,255,255,0.85)';
    navbar.style.boxShadow = 'none';
  }
});

// Intersection Observer — fade-up on scroll
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.product-card, .service-item').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});

// Dynamic Island pulse animation
const island = document.querySelector('.dynamic-island');
if (island) {
  setInterval(() => {
    island.style.boxShadow = '0 0 20px rgba(41, 151, 255, 0.5)';
    setTimeout(() => {
      island.style.boxShadow = 'none';
    }, 500);
  }, 3000);
}
