(() => {
  const services = document.querySelector('.home-services');
  if (!services) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  services.addEventListener('click', (event) => {
    const link = event.target.closest('.home-service-card-link');
    if (!link || !services.contains(link) || event.defaultPrevented) return;
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (link.target && link.target !== '_self') return;
    if (reduceMotion.matches) return;

    const card = link.closest('.home-service-card');
    if (!card) return;

    event.preventDefault();
    if (card.dataset.navigationPending) return;

    card.classList.add('is-selected');
    card.dataset.navigationPending = 'true';
    window.setTimeout(() => window.location.assign(link.href), 480);
  });
})();
