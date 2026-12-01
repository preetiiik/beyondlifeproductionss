(function () {
  'use strict';
  var activePlayer = null;
  document.querySelectorAll('.film-story__button[data-video]').forEach(function (button) {
    button.addEventListener('click', function () {
      if (activePlayer) activePlayer.remove();
      var player = document.createElement('div');
      player.className = 'film-story__player';
      var iframe = document.createElement('iframe');
      iframe.src = 'https://player.vimeo.com/video/' + encodeURIComponent(button.dataset.video) + '?autoplay=1&playsinline=1';
      iframe.title = button.dataset.title + ' wedding film';
      iframe.allow = 'autoplay; fullscreen; picture-in-picture';
      iframe.allowFullscreen = true;
      var close = document.createElement('button');
      close.type = 'button';
      close.className = 'film-story__player-close';
      close.setAttribute('aria-label', 'Close film');
      close.textContent = '\u00d7';
      close.addEventListener('click', function () {
        player.remove();
        activePlayer = null;
        button.focus();
      });
      player.append(iframe, close);
      button.parentElement.appendChild(player);
      activePlayer = player;
      close.focus();
    });
  });
  var scrollLink = document.querySelector('.films-hero .about-intro__scroll');
  scrollLink.addEventListener('click', function (event) {
    event.preventDefault();
    document.getElementById('film-stories').scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  });
})();

(function () {
  'use strict';
  var motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var stories = Array.from(document.querySelectorAll('.film-story'));
  var queued = false;
  var previousTime = 0;
  var zoomValues = new Array(stories.length);
  function update(time) {
    queued = false;
    var smoothing = previousTime ? 1 - Math.exp(-Math.min(time - previousTime, 64) / 120) : 1;
    previousTime = time;
    var animating = false;
    if (motion.matches) return;
    var viewportHeight = window.innerHeight;
    var viewportWidth = document.documentElement.clientWidth;
    stories.forEach(function (story, index) {
      var rect = story.getBoundingClientRect();
      var travel = Math.max(1, rect.height - viewportHeight);
      var progress = Math.max(0, Math.min(1, -rect.top / travel));
      var target = Math.min(1, progress / .6);
      target = target * target * (3 - 2 * target);
      if (zoomValues[index] === undefined) zoomValues[index] = target;
      zoomValues[index] += (target - zoomValues[index]) * smoothing;
      if (Math.abs(target - zoomValues[index]) < .001) zoomValues[index] = target;
      else animating = true;
      var zoom = zoomValues[index];
      var available = story.parentElement.clientWidth;
      var baseWidth = index === 1 && viewportWidth > 560 ? Math.min(available * .85, 860) : Math.min(available, 1000);
      var baseHeight = baseWidth * 9 / 16;
      story.querySelector('.film-story__stage').style.setProperty('--film-width', (baseWidth + (viewportWidth - baseWidth) * zoom) + 'px');
      story.querySelector('.film-story__stage').style.setProperty('--film-height', (baseHeight + (viewportHeight - baseHeight) * zoom) + 'px');
    });
    if (animating) requestUpdate();
    else previousTime = 0;
  }
  function requestUpdate() { if (!queued) { queued = true; requestAnimationFrame(update); } }
  function configure() {
    document.body.classList.toggle('has-film-zoom', !motion.matches);
    requestUpdate();
  }
  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', requestUpdate);
  if (motion.addEventListener) motion.addEventListener('change', configure);
  configure();
})();

(function () {
  'use strict';
  var section = document.querySelector('.films-introduction');
  if (!section || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      entry.target.classList.toggle('is-visible', entry.isIntersecting);
    });
  }, { threshold: 0.12 });
  section.classList.add('has-text-reveal');
  observer.observe(section);
})();
