// Case-study pages: show or hide the technical detail section.
(function () {
  'use strict';
  var btn = document.getElementById('tech-toggle');
  var panel = document.getElementById('tech-detail');
  if (!btn || !panel) return;
  btn.addEventListener('click', function () {
    var open = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', open ? 'false' : 'true');
    btn.textContent = open ? 'Show technical detail' : 'Hide technical detail';
    panel.hidden = open;
  });
})();
