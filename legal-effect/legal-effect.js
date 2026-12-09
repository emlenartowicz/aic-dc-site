// aic-dc.net/legal-effect: the menu button, and the search box that opens a jurisdiction's card.
(function () {
  var b = document.querySelector('.mb'), m = document.getElementById('sitemenu');
  function close() { m.hidden = true; b.setAttribute('aria-expanded', 'false'); }
  b.addEventListener('click', function (ev) { ev.stopPropagation(); var o = m.hidden; m.hidden = !o; b.setAttribute('aria-expanded', o ? 'true' : 'false'); });
  document.addEventListener('click', function (ev) { if (!m.hidden && !m.contains(ev.target)) close(); });
  document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape' && !m.hidden) { close(); b.focus(); } });

  var inp = document.getElementById('jur'), rows = [].slice.call(document.querySelectorAll('.all li'));
  function norm(s) { return s.normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase().trim(); }
  function go() {
    var q = norm(inp.value); if (!q) return;
    var hit = rows.filter(function (r) { return norm(r.textContent).indexOf(q) === 0 || r.getAttribute('data-n').indexOf(q) === 0; })[0]
           || rows.filter(function (r) { return r.getAttribute('data-n').indexOf(q) >= 0; })[0];
    if (hit) { location.hash = hit.querySelector('a').getAttribute('href'); }
  }
  inp.addEventListener('input', function () {
    var q = norm(inp.value);
    rows.forEach(function (r) { r.hidden = q && r.getAttribute('data-n').indexOf(q) < 0; });
    if (rows.some(function (r) { return norm(r.querySelector('a').textContent) === q; })) go();
  });
  inp.addEventListener('keydown', function (ev) { if (ev.key === 'Enter') { ev.preventDefault(); go(); } });
})();
