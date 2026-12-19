/* Penampil: membuka berkas materi (atau asesmen) di dalam bingkai. */
(function () {
  'use strict';
  var E = window.Emodul, D = window.EMODUL, esc = E.esc, icon = E.icon;
  var params = new URLSearchParams(location.search);
  var root = E.$('#viewer');
  var item = null, kind = null;

  if (params.get('tm')) {
    item = E.materiBy(parseInt(params.get('tm'), 10)); kind = 'materi';
  } else if (params.get('as')) {
    item = D.asesmen.filter(function (a) { return a.id === params.get('as'); })[0]; kind = 'asesmen';
  }

  function pesan(judul, teks, href, label) {
    root.innerHTML = '<div class="vframe"><div class="vload"><div class="vmsg"><strong style="font-size:1.2rem;display:block;margin-bottom:6px">' + esc(judul) + '</strong><p>' + esc(teks) + '</p>' +
      '<a class="btn btn-solid" href="' + href + '">' + esc(label) + '</a></div></div></div>';
  }

  if (!item) { document.title = 'Materi tidak ditemukan | E-Modul Informatika'; pesan('Materi tidak ditemukan', 'Alamat yang kamu buka tidak cocok dengan pertemuan mana pun. Pilih dari daftar materi.', 'materi.html', 'Ke daftar materi'); return; }
  var berkas = kind === 'materi' ? item.berkas : item.berkas;
  if (!berkas) { pesan(item.judul, 'Berkas ini belum tersedia. Cek lagi nanti.', kind === 'materi' ? 'materi.html' : 'asesmen.html', 'Kembali'); return; }

  var back = kind === 'materi' ? 'materi.html#tm' + item.tm : 'asesmen.html#' + item.id;
  var label = kind === 'materi' ? 'TM ' + item.tm + ' dari ' + D.materi.length : item.jenis;
  document.title = item.judul + ' | E-Modul Informatika';
  if (kind === 'materi') E.progress.setLast(item.tm);

  var prev = kind === 'materi' ? E.materiBy(item.tm - 1) : null;
  var next = kind === 'materi' ? E.materiBy(item.tm + 1) : null;
  function navBtn(m, dir) {
    var ic = dir < 0 ? 'chev-left' : 'chev-right', t = dir < 0 ? 'Pertemuan sebelumnya' : 'Pertemuan berikutnya';
    if (!m) return '<span class="icon-btn" aria-disabled="true" title="' + t + '">' + icon(ic) + '</span>';
    return '<a class="icon-btn" href="belajar.html?tm=' + m.tm + '" title="' + t + ': ' + esc(m.judul) + '" aria-label="' + t + ': ' + esc(m.judul) + '">' + icon(ic) + '</a>';
  }

  var done = kind === 'materi' && E.progress.isDone(item.tm);
  var bar = '<div class="vbar"><div class="wrap">' +
    '<a class="icon-btn" href="' + back + '" aria-label="Kembali ke daftar">' + icon('arrow-left') + '</a>' +
    '<div class="vtitle"><small>' + esc(label) + '</small><strong>' + esc(item.judul) + '</strong></div>' +
    (kind === 'materi' ? '<button type="button" class="done-toggle vdone" id="vdone" aria-pressed="' + done + '" data-tm="' + item.tm + '"><span class="box">' + icon('tick') + '</span><span class="lbl">' + (done ? 'Selesai' : 'Tandai selesai') + '</span></button>' : '') +
    (kind === 'materi' ? navBtn(prev, -1) + navBtn(next, 1) : '') +
    '<a class="icon-btn" href="' + esc(berkas) + '" target="_blank" rel="noopener" title="Buka di tab baru" aria-label="Buka di tab baru">' + icon('expand') + '</a>' +
    '</div></div>';

  root.innerHTML = bar +
    '<div class="vframe"><div class="vload" id="vload"><div><div class="spin"></div>Memuat materi...</div></div>' +
    '<iframe id="vf" title="' + esc(item.judul) + '" src="' + esc(berkas) + '" allow="fullscreen; clipboard-write" referrerpolicy="no-referrer-when-downgrade"></iframe></div>';

  var f = E.$('#vf'), load = E.$('#vload');
  function syncTheme() {
    try { f.contentDocument.documentElement.setAttribute('data-theme', document.documentElement.getAttribute('data-theme')); } catch (e) {}
  }
  f.addEventListener('load', function () { syncTheme(); load.classList.add('hide'); });
  document.addEventListener('emodul:tema', syncTheme);
  setTimeout(function () { load.classList.add('hide'); }, 12000);

  var vd = E.$('#vdone');
  if (vd) vd.addEventListener('click', function () {
    var on = E.progress.toggle(item.tm);
    vd.setAttribute('aria-pressed', String(on));
    E.$('.lbl', vd).textContent = on ? 'Selesai' : 'Tandai selesai';
  });
})();
