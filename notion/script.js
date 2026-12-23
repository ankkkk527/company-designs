// Navbar scroll shadow
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  navbar.style.boxShadow = window.scrollY > 10
    ? '0 1px 0 rgba(0,0,0,0.08), 0 4px 16px rgba(0,0,0,0.04)'
    : 'none';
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

document.querySelectorAll(
  '.visual-card, .price-card, .testi-card, .feature-item'
).forEach((el, i) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = `opacity 0.5s ease ${i * 0.08}s, transform 0.5s ease ${i * 0.08}s`;
  observer.observe(el);
});

// Billing toggle
const billingToggle = document.getElementById('billing-toggle');
const prices = {
  plus: { monthly: '$10', annual: '$8' },
  business: { monthly: '$18', annual: '$15' }
};

if (billingToggle) {
  billingToggle.addEventListener('change', () => {
    const annual = billingToggle.checked;
    const planPrices = document.querySelectorAll('.plan-price');
    planPrices.forEach((el, i) => {
      if (i === 0) return; // Free plan unchanged
      const key = i === 1 ? 'plus' : 'business';
      el.innerHTML = `${annual ? prices[key].annual : prices[key].monthly}<span>/mo</span>`;
    });
  });
}

// AI chips — click to fill input
const chips = document.querySelectorAll('.ai-chip');
const aiInput = document.querySelector('.ai-input');

chips.forEach(chip => {
  chip.addEventListener('click', () => {
    if (aiInput) {
      aiInput.textContent = chip.textContent;
      aiInput.style.color = '#37352f';

      // Simulate typing effect
      chips.forEach(c => c.style.borderColor = '');
      chip.style.borderColor = '#c4b5fd';
      chip.style.color = '#7c3aed';

      setTimeout(() => {
        chip.style.borderColor = '';
        chip.style.color = '';
        if (aiInput) aiInput.style.color = '#9b9a97';
        if (aiInput) aiInput.textContent = 'Ask AI anything about your workspace...';
      }, 2000);
    }
  });
});

// Sidebar item active state
document.querySelectorAll('.sidebar-item').forEach(item => {
  item.addEventListener('click', () => {
    document.querySelectorAll('.sidebar-item').forEach(i => i.classList.remove('active'));
    item.classList.add('active');
  });
});

// Kanban card hover glow
document.querySelectorAll('.kanban-card').forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.style.boxShadow = '0 4px 12px rgba(0,0,0,0.08)';
    card.style.transform = 'translateY(-2px)';
    card.style.transition = 'transform 0.2s, box-shadow 0.2s';
  });
  card.addEventListener('mouseleave', () => {
    card.style.boxShadow = '';
    card.style.transform = '';
  });
});
