/* LOTTE Hotel & Resort — faithful 1920 board + motion */
(function () {
  'use strict';
  var STAGE_W = 1920;
  var STAGE_H = 7723;
  var stage = document.getElementById('stage');
  var frame = document.getElementById('frame');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- scale the fixed 1920 stage to fit narrower screens (never upscale) ---- */
  function fit() {
    var s = Math.min(1, window.innerWidth / STAGE_W);
    stage.style.transform = 'translateX(-50%) scale(' + s + ')';
    frame.style.height = (STAGE_H * s) + 'px';
  }
  fit();
  window.addEventListener('resize', fit, { passive: true });
  window.addEventListener('orientationchange', fit, { passive: true });

  /* ---- scroll-reveal for each section band ---- */
  var els = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -10% 0px' });
    els.forEach(function (el) { io.observe(el); });
  } else {
    els.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---- keep the header video playing (some browsers pause offscreen) ---- */
  var v = document.getElementById('headerVideo');
  if (v) {
    var tryPlay = function () { var p = v.play(); if (p && p.catch) p.catch(function () {}); };
    v.addEventListener('canplay', tryPlay);
    document.addEventListener('visibilitychange', function () { if (!document.hidden) tryPlay(); });
    tryPlay();
  }
})();
