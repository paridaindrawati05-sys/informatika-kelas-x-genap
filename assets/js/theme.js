/* Diterapkan di <head> agar tema tidak berkedip saat halaman dimuat. */
(function () {
  var t = null;
  try { t = localStorage.getItem('emodul.tema'); } catch (e) {}
  if (!t) {
    t = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  document.documentElement.setAttribute('data-theme', t);
})();
