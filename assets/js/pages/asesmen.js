(function () {
  'use strict';
  var E = window.Emodul, D = window.EMODUL, esc = E.esc, icon = E.icon;
  var el = E.$('#daftar-asesmen');

  function setelah(a) {
    if (a.setelah > D.materi.length) return 'Dikerjakan di akhir semester';
    return 'Dikerjakan setelah TM ' + a.setelah;
  }

  el.innerHTML = D.asesmen.map(function (a) {
    var aktif = E.asesmenAktif(a);
    var ext = !!a.tautan;
    var cakupan = a.cakupan[0] === a.cakupan[1] ? 'TM ' + a.cakupan[0] : 'TM ' + a.cakupan[0] + ' sampai ' + a.cakupan[1];
    var cta = aktif
      ? '<a class="btn btn-solid" href="' + esc(E.asesmenHref(a)) + '"' + (ext ? ' target="_blank" rel="noopener"' : '') + '>' + icon(ext ? 'external' : 'play') + 'Kerjakan asesmen</a>'
      : '<span class="btn btn-line" aria-disabled="true">' + icon('clock') + 'Belum tersedia</span>';
    return '<li class="as-item reveal" id="' + esc(a.id) + '"><div class="as-meta">' +
      '<span class="chip">' + icon('check') + esc(a.jenis) + '</span>' +
      '<span class="chip">' + icon('clock') + a.jp + ' JP</span>' +
      '<span class="chip">' + icon('book') + cakupan + '</span>' +
      (aktif ? '<span class="chip is-ok">Tersedia</span>' : '<span class="chip is-soon">Segera hadir</span>') + '</div>' +
      '<div><h3>' + esc(a.judul) + '</h3><p style="margin-top:4px">' + esc(a.deskripsi) + '</p>' +
      '<p style="margin-top:6px;font-size:.92rem">' + setelah(a) + '</p></div>' +
      '<div>' + cta + '</div></li>';
  }).join('');
  E.reveal(el);

  if (location.hash) {
    var t = document.getElementById(location.hash.slice(1));
    if (t) { t.classList.add('in'); setTimeout(function () { t.scrollIntoView({ block: 'center' }); }, 60); }
  }
})();
