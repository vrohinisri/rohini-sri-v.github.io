const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) e.target.style.opacity = '1'; });
}, { threshold: 0.1 });
document.querySelectorAll('section').forEach(s => {
  s.style.opacity = '0';
  s.style.transition = 'opacity 0.6s ease';
  observer.observe(s);
});
