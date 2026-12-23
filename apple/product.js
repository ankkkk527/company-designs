// Color / band picker
document.querySelectorAll('.color-opt, .band-opt').forEach(opt => {
  opt.addEventListener('click', () => {
    // Remove active from siblings
    opt.closest('.color-options, .watch-band-options')
       ?.querySelectorAll('.color-opt, .band-opt')
       .forEach(o => o.classList.remove('active'));

    opt.classList.add('active');

    const name = opt.dataset.name;
    const price = opt.dataset.price;
    if (name) {
      const nameEl = document.getElementById('color-name');
      const priceEl = document.getElementById('color-price');
      if (nameEl) nameEl.textContent = name;
      if (priceEl) priceEl.textContent = `from ${price}`;
    }
  });
});

// Navbar scroll effect
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 10) {
    navbar.style.boxShadow = '0 1px 0 rgba(0,0,0,0.1)';
  } else {
    navbar.style.boxShadow = 'none';
  }
});

// Scroll-in animations
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.pf-item, .spec-item, .buy-card').forEach((el, i) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = `opacity 0.6s ease ${i * 0.1}s, transform 0.6s ease ${i * 0.1}s`;
  observer.observe(el);
});
