(function () {
  'use strict';
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var lenis = !reduceMotion && window.Lenis ? new window.Lenis({ lerp: 0.065, wheelMultiplier: 0.8, touchMultiplier: 1.1, smoothWheel: true }) : null;
  if (lenis) {
    window.beyondLifeLenis = lenis;
    var animateScroll = function (time) { lenis.raf(time); requestAnimationFrame(animateScroll); };
    requestAnimationFrame(animateScroll);
  }
  window.beyondLifeScrollTo = function (target) {
    if (lenis) lenis.scrollTo(target, { duration: 1.8, easing: function (t) { return 1 - Math.pow(1 - t, 4); } });
    else target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
  };
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    if (document.body.classList.contains('photography-page') || link.matches('.films-hero .about-intro__scroll')) return;
    link.addEventListener('click', function (event) {
      var target = document.getElementById(link.getAttribute('href').slice(1));
      if (!target) return;
      event.preventDefault();
      window.beyondLifeScrollTo(target);
    });
  });
  document.body.classList.add('about-motion-ready');
  requestAnimationFrame(function () {
    requestAnimationFrame(function () { document.body.classList.add('is-loaded'); });
  });
  window.addEventListener('pageshow', function (event) {
    if (!event.persisted || !document.documentElement.classList.contains('about-hero-motion')) return;
    document.body.classList.remove('is-loaded');
    void document.body.offsetWidth;
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { document.body.classList.add('is-loaded'); });
    });
  });
  var button = document.querySelector('.nav__toggle');
  var nav = document.querySelector('.nav');
  var menu = document.getElementById('about-menu');
  button.addEventListener('click', function () {
    var open = button.getAttribute('aria-expanded') !== 'true';
    button.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
    if (lenis) { if (open) lenis.stop(); else lenis.start(); }
  });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
      button.setAttribute('aria-expanded', 'false');
      nav.classList.remove('is-open');
      document.body.style.overflow = '';
      if (lenis) lenis.start();
    }
  });
  var watermark = document.querySelector('.founder__watermark');
  var founder = document.querySelector('.founder');
  if (founder && 'IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    founder.classList.add('has-reveal');
    var founderObserver = new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting) {
        founder.classList.add('is-visible');
        founderObserver.disconnect();
      }
    }, { threshold: 0.1 });
    founderObserver.observe(founder);
  }
  var storyImages = document.querySelectorAll('.about-story__images');
  var story = document.querySelector('.about-story');
  if (story && 'IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    story.classList.add('has-text-reveal');
    var textObserver = new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting) {
        story.classList.add('is-text-visible');
        textObserver.disconnect();
      }
    }, { threshold: 0, rootMargin: '0px 0px -10% 0px' });
    textObserver.observe(story.querySelector('.about-story__heading'));
  }
  if (storyImages.length && 'IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var imageObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.intersectionRatio >= 0.3) {
          entry.target.classList.add('is-visible');
          if (window.matchMedia('(max-width: 560px)').matches) imageObserver.unobserve(entry.target);
        } else if (!entry.isIntersecting) entry.target.classList.remove('is-visible');
      });
    }, { threshold: [0, 0.3] });
    storyImages.forEach(function (row) {
      row.classList.add('has-reveal');
      imageObserver.observe(row);
    });
  }
  var banner = document.querySelector('.founder-banner');
  if (watermark && banner && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var queued = false;
    function updateWatermark() {
      var rect = banner.getBoundingClientRect();
      var progress = Math.max(0, Math.min(1, 1 - rect.top / window.innerHeight));
      watermark.style.transform = 'translateX(' + ((progress - 0.5) * 8).toFixed(2) + '%)';
      queued = false;
    }
    window.addEventListener('scroll', function () {
      if (!queued) { queued = true; requestAnimationFrame(updateWatermark); }
    }, { passive: true });
    updateWatermark();
  }
})();

