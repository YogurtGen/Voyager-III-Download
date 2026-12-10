const cards = document.querySelectorAll('.card');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if ('IntersectionObserver' in window && !reducedMotion.matches) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('dealt');
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.18 });

  for (const card of cards) observer.observe(card);
}
