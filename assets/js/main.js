// Homepage behaviour: particle background, its sliders, the "What I do" accordion
// and the "Skills, with receipts" column picker.
(function () {
  'use strict';

  // ---------- Particle background (particles.js) ----------
  var PARTICLE_COLOR = '#8A94A3';
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var speedInput = document.getElementById('ps-speed');
  var countInput = document.getElementById('ps-count');
  var sizeInput = document.getElementById('ps-size');

  function particleConfig(speed, count, size) {
    return {
      particles: {
        number: { value: count, density: { enable: false } },
        color: { value: PARTICLE_COLOR },
        shape: { type: 'circle' },
        opacity: { value: 0.55, random: false },
        size: { value: size, random: true },
        line_linked: { enable: true, distance: 150, color: PARTICLE_COLOR, opacity: 0.28, width: 1 },
        move: { enable: !reduceMotion && speed > 0, speed: speed, direction: 'none', random: false, straight: false, out_mode: 'out', bounce: false }
      },
      interactivity: {
        detect_on: 'window',
        events: { onhover: { enable: true, mode: 'repulse' }, onclick: { enable: false }, resize: true },
        modes: { repulse: { distance: 110, duration: 0.4 } }
      },
      retina_detect: true
    };
  }

  function startParticles() {
    if (!window.particlesJS || !document.getElementById('particles-js')) return;
    // Remove any running instance before starting a new one.
    if (window.pJSDom && window.pJSDom.length) {
      window.pJSDom.forEach(function (p) { p.pJS.fn.vendors.destroypJS(); });
      window.pJSDom = [];
    }
    window.particlesJS('particles-js', particleConfig(
      Number(speedInput ? speedInput.value : 1),
      Number(countInput ? countInput.value : 70),
      Number(sizeInput ? sizeInput.value : 3)
    ));
  }

  var restartTimer;
  function restartSoon() {
    clearTimeout(restartTimer);
    restartTimer = setTimeout(startParticles, 120);
  }
  [speedInput, countInput, sizeInput].forEach(function (el) {
    if (el) el.addEventListener('input', restartSoon);
  });
  startParticles();

  // ---------- "What I do" accordion ----------
  document.querySelectorAll('.acc-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') === 'true';
      document.querySelectorAll('.acc-btn').forEach(function (other) {
        other.setAttribute('aria-expanded', 'false');
        other.textContent = 'Read more';
        var panel = document.getElementById(other.getAttribute('aria-controls'));
        if (panel) panel.hidden = true;
      });
      if (!open) {
        btn.setAttribute('aria-expanded', 'true');
        btn.textContent = 'Close';
        var panel = document.getElementById(btn.getAttribute('aria-controls'));
        if (panel) panel.hidden = false;
      }
    });
  });

  // ---------- Skills matrix: pick a column to highlight it ----------
  var colButtons = document.querySelectorAll('.col-btn');
  colButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var col = btn.getAttribute('data-col');
      var wasOn = btn.getAttribute('aria-pressed') === 'true';
      colButtons.forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
      document.querySelectorAll('.cell').forEach(function (c) { c.classList.remove('col-lit'); });
      if (!wasOn) {
        btn.setAttribute('aria-pressed', 'true');
        document.querySelectorAll('.cell.on[data-col="' + col + '"]').forEach(function (c) { c.classList.add('col-lit'); });
      }
    });
  });
})();
