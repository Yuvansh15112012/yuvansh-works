// Small interactions shared across all Yuvansh Works pages.
document.addEventListener('DOMContentLoaded', () => {
  const year = document.querySelector('[data-current-year]');
  if (year) year.textContent = new Date().getFullYear();

  const backToTop = document.querySelector('.back-to-top');
  if (backToTop) {
    const updateButton = () => backToTop.classList.toggle('is-visible', window.scrollY > 450);
    updateButton();
    window.addEventListener('scroll', updateButton, { passive: true });
    backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  // Keep the active navigation state in sync with the current page.
  const page = document.body.dataset.page;
  if (page) {
    document.querySelectorAll('.nav-link').forEach(link => {
      const href = link.getAttribute('href') || '';
      const isCurrent = (page === 'projects' && href === 'projects.html') || href === `${page}.html` || (page === 'home' && href === 'index.html');
      if (isCurrent) {
        link.classList.add('is-active');
        link.setAttribute('aria-current', 'page');
      }
    });
  }

  // Pre-fill the contact service field when a visitor follows a service CTA.
  const params = new URLSearchParams(window.location.search);
  const requestedService = params.get('service');
  const serviceSelect = document.querySelector('select[name="service"]');
  if (requestedService && serviceSelect) {
    const option = [...serviceSelect.options].find(item => item.text.toLowerCase().includes(requestedService.toLowerCase()) || requestedService.toLowerCase().includes(item.text.toLowerCase()));
    if (option) serviceSelect.value = option.value;
  }
});
