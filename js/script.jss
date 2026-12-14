document.querySelectorAll('.product-card button').forEach(btn => {
  btn.addEventListener('click', () => {
    btn.textContent = 'Added ✓';
    btn.style.background = '#ff4e8d';
    setTimeout(() => { btn.textContent = 'Add to Cart'; btn.style.background = '#333'; }, 1500);
  });
});