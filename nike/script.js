// Navbar scroll — add shadow on scroll
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  navbar.style.boxShadow = window.scrollY > 10
    ? '0 2px 20px rgba(0,0,0,0.1)'
    : 'none';
});

// Fade-up on scroll via IntersectionObserver
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.product-card, .story-card, .cat-card').forEach((el, i) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = `opacity 0.5s ease ${i * 0.1}s, transform 0.5s ease ${i * 0.1}s`;
  observer.observe(el);
});

// Member bar animation
const memberFill = document.querySelector('.member-fill');
const memberObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting && memberFill) {
      memberFill.style.width = '62%';
      memberObserver.disconnect();
    }
  });
}, { threshold: 0.5 });

const membership = document.querySelector('.membership');
if (membership) {
  memberFill.style.width = '0';
  memberObserver.observe(membership);
}

// Color swatch switching on product cards
document.querySelectorAll('.product-card').forEach(card => {
  const dots = card.querySelectorAll('.color-dot');
  const shoe = card.querySelector('.product-shoe');
  if (!shoe || !dots.length) return;

  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      const color = dot.style.background;
      shoe.style.background = color;
      dots.forEach(d => d.style.outline = 'none');
      dot.style.outline = '2px solid #111';
      dot.style.outlineOffset = '2px';
    });
  });
});

// Shoe floating parallax on mouse move
const heroShoe = document.querySelector('.hero-shoe');
document.querySelector('.hero')?.addEventListener('mousemove', (e) => {
  if (!heroShoe) return;
  const x = (e.clientX / window.innerWidth - 0.5) * 20;
  const y = (e.clientY / window.innerHeight - 0.5) * 10;
  heroShoe.style.transform = `translateY(calc(-50% + ${y}px)) rotate(${-5 + x * 0.1}deg)`;
});
