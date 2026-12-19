(function () {
  'use strict';
  var E = window.Emodul, D = window.EMODUL, esc = E.esc;
  var total = D.materi.length;

  /* kartu "lanjutkan belajar" */
  function renderResume() {
    var el = E.$('#resume'), n = E.progress.count(), pct = n / total, nx = E.progress.next();
    var C = 2 * Math.PI * 36;
    var title, text, btn;
    if (n === 0) {
      var m1 = D.materi[0];
      title = 'Siap mulai?';
      text = 'Belum ada pertemuan yang selesai. Mulai dari TM 1: ' + m1.judul + '.';
      btn = '<a class="btn btn-solid" href="belajar.html?tm=1">' + E.icon('play') + 'Mulai TM 1</a>';
    } else if (nx === null) {
      title = 'Semua pertemuan selesai';
      text = 'Kamu sudah menyelesaikan ' + total + ' pertemuan. Cek jadwal asesmen berikutnya.';
      btn = '<a class="btn btn-solid" href="asesmen.html">' + E.icon('check') + 'Lihat asesmen</a>';
    } else {
      var m = E.materiBy(nx);
      title = 'Lanjutkan belajar';
      text = n + ' dari ' + total + ' pertemuan selesai. Berikutnya TM ' + nx + ': ' + m.judul + '.';
      btn = '<a class="btn btn-solid" href="belajar.html?tm=' + nx + '">' + E.icon('play') + 'Lanjut TM ' + nx + '</a>';
    }
    el.innerHTML =
      '<div class="ring" role="img" aria-label="Progres ' + n + ' dari ' + total + ' pertemuan"><svg viewBox="0 0 84 84"><circle class="bg" cx="42" cy="42" r="36"/>' +
      '<circle class="fg" cx="42" cy="42" r="36" stroke-dasharray="' + C.toFixed(1) + '" stroke-dashoffset="' + C.toFixed(1) + '"/></svg><b>' + Math.round(pct * 100) + '%</b></div>' +
      '<div><h2>' + esc(title) + '</h2><p>' + esc(text) + '</p></div>' + btn;
    var fg = E.$('.fg', el);
    requestAnimationFrame(function () { requestAnimationFrame(function () { fg.style.strokeDashoffset = (C * (1 - pct)).toFixed(1); }); });
  }

  renderResume();
  E.renderPath(E.$('#jalur'), { detail: false });
  E.reveal(document);
})();
