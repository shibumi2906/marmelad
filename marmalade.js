const contactDialog = document.querySelector('#telegram-placeholder');

document.querySelectorAll('a[href="#telegram-placeholder"]').forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    contactDialog.showModal();
  });
});

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if (!reducedMotion.matches && 'IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-revealed');
        revealObserver.unobserve(entry.target);
      }
    }
  }, { threshold: 0.15 });

  document.querySelectorAll('.product, .party img, .faq-list').forEach((element) => {
    revealObserver.observe(element);
  });
}
