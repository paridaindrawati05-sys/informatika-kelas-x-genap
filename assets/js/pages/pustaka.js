(function () {
  'use strict';
  var E = window.Emodul, D = window.EMODUL, esc = E.esc, icon = E.icon;

  function host(u) { try { return new URL(u).hostname.replace(/^www\./, ''); } catch (e) { return ''; } }
  function links(arr, pdf) {
    return '<div class="link-list">' + arr.map(function (l) {
      var isPdf = /\.pdf(\?|$)/i.test(l.url);
      return '<a href="' + esc(l.url) + '" target="_blank" rel="noopener noreferrer">' + icon(isPdf ? 'pdf' : 'globe') +
        '<span>' + esc(l.judul) + '<small>' + esc(host(l.url)) + '</small></span>' + icon('external') + '</a>';
    }).join('') + '</div>';
  }

  var buku = E.$('#buku'), portal = E.$('#portal'), per = E.$('#per-materi');
  if (buku) buku.innerHTML = links(D.pustaka.buku);
  if (portal) portal.innerHTML = links(D.pustaka.portal);
  if (per) {
    per.innerHTML = '<div class="faq">' + D.materi.map(function (m) {
      var arr = D.bacaan[m.tm] || [];
      return '<details id="bacaan-' + m.tm + '"><summary><span>TM ' + m.tm + '. ' + esc(m.judul) + ' <span class="chip" style="margin-left:6px">' + arr.length + ' tautan</span></span>' + icon('chev') + '</summary>' +
        (arr.length ? links(arr) : '<p>Belum ada bacaan tambahan.</p>') + '<div style="height:14px"></div></details>';
    }).join('') + '</div>';
    if (location.hash) {
      var t = document.getElementById(location.hash.slice(1));
      if (t && t.tagName === 'DETAILS') { t.open = true; setTimeout(function () { t.scrollIntoView({ block: 'start' }); }, 60); }
    }
  }

  /* halaman Tentang: tabel alokasi waktu */
  var alok = E.$('#alokasi');
  if (alok) {
    var jp = D.materi.reduce(function (s, m) { return s + m.jp; }, 0);
    var asJp = D.asesmen.reduce(function (s, a) { return s + a.jp; }, 0);
    alok.innerHTML = '<tr><td>Pembelajaran (' + D.materi.length + ' tatap muka)</td><td>' + jp + ' JP</td></tr>' +
      '<tr><td>Asesmen formatif (3 kali)</td><td>6 JP</td></tr>' +
      '<tr><td>Asesmen tengah semester</td><td>2 JP</td></tr>' +
      '<tr><td>Asesmen sumatif semester genap</td><td>2 JP</td></tr>' +
      '<tr><td><strong>Total</strong></td><td><strong>' + (jp + asJp) + ' JP</strong></td></tr>';
  }
  var cp = E.$('#cp-tabel');
  if (cp) {
    var seen = {}, rows = '';
    D.materi.forEach(function (m) {
      if (seen[m.kode]) { seen[m.kode].tm.push(m.tm); return; }
      seen[m.kode] = { kode: m.kode, elemen: m.elemen, cp: m.cp, tm: [m.tm] };
    });
    Object.keys(seen).forEach(function (k) {
      var r = seen[k];
      rows += '<tr><td><strong>' + esc(r.kode) + '</strong></td><td>' + esc(r.elemen) + '</td><td>' + esc(r.cp) + '</td><td>TM ' + r.tm.join(', ') + '</td></tr>';
    });
    cp.innerHTML = rows;
  }
})();
