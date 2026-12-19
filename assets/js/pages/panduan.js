(function () {
  'use strict';
  var E = window.Emodul;
  var btn = E.$('#reset-progres'), msg = E.$('#reset-msg');
  if (!btn) return;
  btn.addEventListener('click', function () {
    if (!window.confirm('Hapus semua tanda selesai di perangkat ini? Tindakan ini tidak bisa dibatalkan.')) return;
    E.progress.reset();
    msg.textContent = 'Progres belajar di perangkat ini sudah dihapus.';
  });
})();
