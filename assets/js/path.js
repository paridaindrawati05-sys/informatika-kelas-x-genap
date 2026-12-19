/* ============================================================
   path.js: menggambar "jalur belajar" (dipakai Beranda dan Materi)
   Urutan mengikuti ATP: pertemuan dan asesmen berselang-seling.
   ============================================================ */
(function () {
  'use strict';
  var E = window.Emodul, D = window.EMODUL, esc = E.esc, icon = E.icon;

  function groups() {
    var out = [], cur = null;
    E.urutan().forEach(function (it) {
      if (it.t === 'materi') {
        if (!cur || cur.unit !== it.d.unit) { cur = { type: 'unit', unit: it.d.unit, items: [] }; out.push(cur); }
        cur.items.push(it.d);
      } else {
        cur = null;
        out.push({ type: 'asesmen', a: it.d });
      }
    });
    return out;
  }

  function range(items) {
    var a = items[0].tm, b = items[items.length - 1].tm;
    return a === b ? 'TM ' + a : 'TM ' + a + ' sampai ' + b;
  }

  function milestone(a) {
    var aktif = E.asesmenAktif(a);
    var status = aktif ? '<span class="chip is-ok">Tersedia</span>' : '<span class="chip is-soon">Segera hadir</span>';
    return '<li class="milestone reveal"><span class="node" aria-hidden="true">' + icon('check') + '</span>' +
      '<div class="milestone-card"><div class="grow"><strong>' + esc(a.judul) + '</strong>' +
      '<small>' + (a.setelah > D.materi.length ? 'Di akhir semester' : 'Setelah TM ' + a.setelah) + ', ' + a.jp + ' JP</small></div>' +
      status + '<a class="btn btn-line btn-sm" href="asesmen.html#' + a.id + '">Lihat</a></div></li>';
  }

  function meetingRow(m) {
    var done = E.progress.isDone(m.tm);
    return '<article class="meeting u' + m.unit + (done ? ' is-done' : '') + '" id="tm' + m.tm + '" data-tm="' + m.tm + '">' +
      '<div><div class="m-head"><div class="m-no"><small>TM</small>' + m.tm + '</div><div>' +
      '<h4 class="m-title">' + esc(m.judul) + '</h4>' +
      '<div class="m-tags"><span class="chip">' + icon('target') + esc(m.kode) + '</span>' +
      '<span class="chip">' + icon('clock') + m.jp + ' JP</span>' +
      (m.sumber ? '<span class="chip">' + icon('book') + esc(m.sumber) + '</span>' : '') + '</div></div></div>' +
      '<p class="m-tp" style="margin-top:10px">' + esc(m.tp) + '</p>' +
      '<details class="m-detail"><summary>Indikator pencapaian' + icon('chev') + '</summary><ul>' +
      m.indikator.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></details></div>' +
      '<div class="m-actions"><a class="btn btn-solid" href="belajar.html?tm=' + m.tm + '">' + icon('play') + 'Buka materi</a>' +
      '<button type="button" class="done-toggle" aria-pressed="' + done + '" data-tm="' + m.tm + '"><span class="box">' + icon('tick') + '</span><span class="lbl">' + (done ? 'Selesai' : 'Tandai selesai') + '</span></button></div>' +
      '</article>';
  }

  function miniRow(m) {
    var done = E.progress.isDone(m.tm);
    return '<a href="belajar.html?tm=' + m.tm + '"><span class="tag">TM ' + m.tm + '</span><span class="t">' + esc(m.judul) + '</span>' +
      (done ? '<span class="ok" title="Selesai">' + icon('check-circle') + '</span>' : '') + '</a>';
  }

  /* opsi: { detail:boolean, query:string, status:'semua'|'belum'|'selesai' } */
  E.renderPath = function (el, opt) {
    opt = opt || {};
    var q = (opt.query || '').trim().toLowerCase();
    var st = opt.status || 'semua';
    var filtering = !!q || st !== 'semua';
    var html = '', shown = 0;

    groups().forEach(function (g) {
      if (g.type === 'asesmen') { if (!filtering) html += milestone(g.a); return; }
      var u = E.unitBy(g.unit);
      var items = g.items.filter(function (m) {
        if (st === 'belum' && E.progress.isDone(m.tm)) return false;
        if (st === 'selesai' && !E.progress.isDone(m.tm)) return false;
        if (!q) return true;
        var hay = (m.judul + ' ' + m.tp + ' ' + m.kode + ' ' + m.elemen + ' ' + m.indikator.join(' ') + ' tm' + m.tm + ' tm ' + m.tm).toLowerCase();
        return hay.indexOf(q) > -1;
      });
      if (!items.length) return;
      shown += items.length;
      var doneN = g.items.filter(function (m) { return E.progress.isDone(m.tm); }).length;
      var jp = g.items.reduce(function (s, m) { return s + m.jp; }, 0);
      html += '<li class="stop u' + u.id + ' reveal" id="unit-' + u.id + '"><span class="node" aria-hidden="true">' + icon(u.ikon) + '</span>' +
        '<div class="panel"><div class="panel-top"><h3>' + esc(u.judul) + '</h3><p>' + esc(u.deskripsi) + '</p>' +
        '<div class="meta"><span class="chip">' + icon('book') + range(g.items) + '</span><span class="chip">' + icon('clock') + jp + ' JP</span>' +
        '<span class="chip' + (doneN === g.items.length ? ' is-ok' : '') + '">' + icon('check-circle') + doneN + ' dari ' + g.items.length + ' selesai</span></div></div>';
      if (opt.detail) {
        html += '<div class="meetings">' + items.map(meetingRow).join('') + '</div></div></li>';
      } else {
        html += '<div class="panel-foot"><div class="mini-list">' + items.map(miniRow).join('') + '</div></div></div></li>';
      }
    });
    el.innerHTML = html;
    E.reveal(el);
    return shown;
  };

  /* tombol "tandai selesai" (delegasi) */
  E.bindDone = function (root, after) {
    root.addEventListener('click', function (e) {
      var b = e.target.closest('.done-toggle');
      if (!b) return;
      var n = parseInt(b.getAttribute('data-tm'), 10);
      var on = E.progress.toggle(n);
      b.setAttribute('aria-pressed', String(on));
      var lbl = b.querySelector('.lbl'); if (lbl) lbl.textContent = on ? 'Selesai' : 'Tandai selesai';
      var row = b.closest('.meeting'); if (row) row.classList.toggle('is-done', on);
      if (after) after(n, on);
    });
  };
})();
