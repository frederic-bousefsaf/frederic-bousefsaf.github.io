(() => {
  const switcher = document.getElementById('langSwitch');
  const menuToggle = document.getElementById('menuToggle');
  const nav = document.getElementById('mainNav');
  let language = 'en';
  function setLanguage(next) {
    language = next;
    document.documentElement.lang = next;
    document.querySelectorAll('[data-en][data-fr]').forEach((el) => {
      const value = el.getAttribute('data-' + next);
      if (value !== null) el.textContent = value;
    });
    switcher.innerHTML = next === 'en' ? 'FR <span>↗</span>' : 'EN <span>↗</span>';
    switcher.setAttribute('aria-label', next === 'en' ? 'Passer en français' : 'Switch to English');
    document.title = next === 'en'
      ? 'Frédéric Bousefsaf, PhD — Biomedical Engineering & AI'
      : 'Frédéric Bousefsaf, PhD — Ingénierie biomédicale & IA';
    try { localStorage.setItem('fb-language', next); } catch (_) {}
  }
  switcher.addEventListener('click', () => setLanguage(language === 'en' ? 'fr' : 'en'));
  menuToggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(open));
  });
  nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  }));
  document.getElementById('year').textContent = new Date().getFullYear();
  try { const saved = localStorage.getItem('fb-language'); if (saved === 'fr') setLanguage('fr'); } catch (_) {}
  const sections = [...document.querySelectorAll('main section[id]')];
  const links = [...document.querySelectorAll('.main-nav a[href^="#"]')];
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          links.forEach((link) => link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id));
        }
      });
    }, { rootMargin: '-30% 0px -60% 0px' });
    sections.forEach((section) => observer.observe(section));
  }
})();