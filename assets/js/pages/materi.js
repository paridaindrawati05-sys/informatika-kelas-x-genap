(function () {
  'use strict';
  var E = window.Emodul;
  var list = E.$('#jalur'), box = E.$('#kosong'), q = E.$('#cari'), segBtns = E.$$('.seg button');
  var state = { query: '', status: 'semua' };

  function draw() {
    var n = E.renderPath(list, { detail: true, query: state.query, status: state.status });
    box.hidden = n > 0;
    list.hidden = n === 0;
    var c = E.$('#hasil'); if (c) c.textContent = n + ' pertemuan ditampilkan';
  }

  q.addEventListener('input', function () { state.query = q.value; draw(); });
  segBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      segBtns.forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
      b.setAttribute('aria-pressed', 'true');
      state.status = b.getAttribute('data-status');
      draw();
    });
  });
  E.$('#reset-filter').addEventListener('click', function () {
    q.value = ''; state.query = ''; state.status = 'semua';
    segBtns.forEach(function (x) { x.setAttribute('aria-pressed', x.getAttribute('data-status') === 'semua' ? 'true' : 'false'); });
    draw();
  });

  E.bindDone(list, function () { if (state.status !== 'semua') setTimeout(draw, 350); });
  draw();

  /* lompat ke pertemuan tertentu, mis. materi.html#tm5 */
  if (location.hash) {
    var t = document.getElementById(location.hash.slice(1));
    if (t) { t.classList.add('in'); setTimeout(function () { t.scrollIntoView({ block: 'start' }); }, 60); }
  }
})();
