/* LOTTE Hotel & Resort — Figma 1:1 (1920) + Plus X style motion */
(function () {
  'use strict';
  var STAGE_W = 1920, STAGE_H = 7723;
  var stage = document.getElementById('stage');
  var frame = document.getElementById('frame');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 1. keep the 1920 composition: centred on wide monitors, scaled down below 1920 */
  function fit() {
    // window width (incl. scrollbar) so a 1920 monitor renders 1:1, crisp
    var s = Math.min(1, window.innerWidth / STAGE_W);
    stage.style.transform = s < 1 ? 'scale(' + s + ')' : '';
    frame.style.height = (STAGE_H * s) + 'px';
  }
  fit();
  window.addEventListener('resize', fit, { passive: true });

  /* 2. smooth inertial scroll (Plus X feel). Optional: page works without it. */
  if (!reduce && window.Lenis) {
    var lenis = new window.Lenis({ lerp: 0.09, smoothWheel: true });
    (function raf(t) { lenis.raf(t); requestAnimationFrame(raf); })(performance.now());
  }

  /* 3. reveal: each element / text line fades up once when it enters (WOW.js offset 50) */
  var items = Array.prototype.slice.call(document.querySelectorAll('.rv'));
  if (reduce || !('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('is-in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -50px 0px', threshold: 0 });
    items.forEach(function (el) { io.observe(el); });
  }

  /* 4. header video plays only while on screen (Plus X: ScrollTrigger onToggle) */
  var v = document.getElementById('headerVideo');
  if (v) {
    var play = function () { var p = v.play(); if (p && p.catch) p.catch(function () {}); };
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) {
        en.forEach(function (e) { e.isIntersecting ? play() : v.pause(); });
      }, { threshold: 0.05 }).observe(v);
    } else { play(); }
  }
})();
