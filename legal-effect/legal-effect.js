// aic-dc.net/legal-effect: the search box that opens a jurisdiction's card (the site menu's script comes from site-menu/site_menu.py).
(function () {
  var inp = document.getElementById('jur'), rows = [].slice.call(document.querySelectorAll('.all li'));
  function norm(s) { return s.normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase().trim(); }
  function go() {
    var q = norm(inp.value); if (!q) return;
    var hit = rows.filter(function (r) { return norm(r.textContent).indexOf(q) === 0 || r.getAttribute('data-n').indexOf(q) === 0; })[0]
           || rows.filter(function (r) { return r.getAttribute('data-n').indexOf(q) >= 0; })[0];
    if (hit) { location.hash = hit.querySelector('a').getAttribute('href'); rows.forEach(function (r) { r.hidden = false; }); }  // the card is open: the whole table comes back, as when a row is clicked (Em, 2026-12-09)
  }
  inp.addEventListener('input', function () {
    var q = norm(inp.value);
    rows.forEach(function (r) { r.hidden = q && r.getAttribute('data-n').indexOf(q) < 0; });
    if (rows.some(function (r) { return norm(r.querySelector('a').textContent) === q; })) go();
  });
  inp.addEventListener('keydown', function (ev) { if (ev.key === 'Enter') { ev.preventDefault(); go(); } });
})();
