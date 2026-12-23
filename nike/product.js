// Size picker
document.querySelectorAll('.size-btn:not(.unavailable)').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  });
});

// Color picker
document.querySelectorAll('.detail-color-opt').forEach(opt => {
  opt.addEventListener('click', () => {
    document.querySelectorAll('.detail-color-opt').forEach(o => o.classList.remove('active'));
    opt.classList.add('active');
    const shoe = document.querySelector('.big-shoe');
    if (shoe && opt.dataset.color) {
      const colorMap = {
        'White/White': '#e0e0e0',
        'Black/Black': '#111',
        'University Red': '#e53935',
        'Royal Blue': '#1565c0',
        'Blue/Black': '#1565c0',
        'Black/White': '#111',
        'Red/White': '#e53935',
        'Cool Grey': '#757575',
      };
      const c = colorMap[opt.dataset.color];
      if (c) shoe.style.background = c;
    }
  });
});

// Add to bag feedback
const addBtn = document.querySelector('.btn-add-bag');
if (addBtn) {
  addBtn.addEventListener('click', () => {
    const hasSize = document.querySelector('.size-btn.active');
    if (!hasSize) {
      addBtn.textContent = 'Please select a size';
      addBtn.style.background = '#e53935';
      setTimeout(() => {
        addBtn.textContent = 'Add to Bag';
        addBtn.style.background = '#111';
      }, 2000);
      return;
    }
    addBtn.textContent = '✓ Added to Bag!';
    addBtn.style.background = '#2e7d32';
    setTimeout(() => {
      addBtn.textContent = 'Add to Bag';
      addBtn.style.background = '#111';
    }, 2000);
  });
}

// Favorite toggle
const favBtn = document.querySelector('.btn-favorite');
if (favBtn) {
  let faved = false;
  favBtn.addEventListener('click', () => {
    faved = !faved;
    favBtn.textContent = faved ? '♥ Favorited' : '♡ Favorite';
    favBtn.style.borderColor = faved ? '#e53935' : '#ddd';
    favBtn.style.color = faved ? '#e53935' : '#111';
  });
}

// Scroll fade-in
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.opacity = '1';
      e.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.product-card, .strip-item').forEach((el, i) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = `opacity 0.5s ease ${i*0.08}s, transform 0.5s ease ${i*0.08}s`;
  observer.observe(el);
});

// Color selection with live shoe color change
function selectColor(wrap, name, bg, note) {
  document.querySelectorAll('.color-swatch-wrap').forEach(w =>
    w.querySelector('.detail-color-opt')?.classList.remove('active'));
  wrap.querySelector('.detail-color-opt')?.classList.add('active');

  const display = document.getElementById('color-display');
  if (display) display.innerHTML = `${name} <span>— ${note || ''}</span>`;

  const shoe = document.querySelector('.big-shoe');
  if (shoe && bg) {
    shoe.style.background = `linear-gradient(135deg, ${bg}, ${bg}cc)`;
    shoe.style.boxShadow = `0 20px 50px ${bg}66`;
  }
}
