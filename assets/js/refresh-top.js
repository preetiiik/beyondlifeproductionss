(function () {
  var navigation = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
  var isReload = navigation ? navigation.type === 'reload' : performance.navigation && performance.navigation.type === 1;
  if (!isReload) return;

  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  if (location.hash) history.replaceState(history.state, '', location.pathname + location.search);
  window.scrollTo(0, 0);
  window.addEventListener('load', function () {
    if (window.beyondLifeLenis) window.beyondLifeLenis.scrollTo(0, { immediate: true, force: true });
    else window.scrollTo(0, 0);
    if ('scrollRestoration' in history) history.scrollRestoration = 'auto';
  }, { once: true });
})();

(function () {
  function updateHeader() {
    document.documentElement.classList.toggle('header-scrolled', window.scrollY > 40);
  }
  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();
})();
