// aic-dc.net/legal-effect: the search box that opens a jurisdiction's card (the site menu's script comes from site-menu/site_menu.py).
(function () {
  var inp = document.getElementById('jur'), rows = [].slice.call(document.querySelectorAll('.all li'));
  function norm(s) { return s.normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase().trim(); }
  function go(fill) {
    var q = norm(inp.value); if (!q) return;
    var hit = rows.filter(function (r) { return norm(r.textContent).indexOf(q) === 0 || r.getAttribute('data-n').indexOf(q) === 0; })[0]
           || rows.filter(function (r) { return r.getAttribute('data-n').indexOf(q) >= 0; })[0];
    if (hit) { location.hash = hit.querySelector('a').getAttribute('href'); if (fill) inp.value = hit.querySelector('a').textContent; rows.forEach(function (r) { r.hidden = false; }); }  // the card is open: the whole table comes back, as when a row is clicked (Em, 2026-12-09)
  }
  inp.addEventListener('input', function () {
    var q = norm(inp.value);
    rows.forEach(function (r) { r.hidden = q && r.getAttribute('data-n').indexOf(q) < 0; });
    if (rows.some(function (r) { return norm(r.querySelector('a').textContent) === q; })) { go(); inp.focus({ preventScroll: true }); }   // opening a card takes the focus away; give it back, so that Niger can still become Nigeria
  });
  inp.addEventListener('keydown', function (ev) { if (ev.key === 'Enter') { ev.preventDefault(); go(true); } });
  // the field shows the jurisdiction whose card is open, however it was opened: typed, a row of the table, or an address (Em, 2026-12-11)
  function show() {
    var h = decodeURIComponent(location.hash || '');
    if (h.length < 2 || document.activeElement === inp) return;   // never over a reader who is typing
    var hit = rows.filter(function (r) { return r.querySelector('a').getAttribute('href') === h; })[0];
    if (hit) { inp.value = hit.querySelector('a').textContent; rows.forEach(function (r) { r.hidden = false; }); }
  }
  window.addEventListener('hashchange', show);
  show();
})();
