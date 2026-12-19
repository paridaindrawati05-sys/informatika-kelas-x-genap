/* ============================================================
   core.js: dipakai semua halaman
   - sprite ikon, header, navigasi (desktop + bawah HP), footer
   - tema terang/gelap, penyimpanan progres, utilitas kecil
   ============================================================ */
(function () {
  'use strict';
  var D = window.EMODUL;
  var E = (window.Emodul = {});

  /* ---------- utilitas ---------- */
  E.$ = function (s, r) { return (r || document).querySelector(s); };
  E.$$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  E.esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  E.store = {
    get: function (k, d) { try { var v = localStorage.getItem('emodul.' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem('emodul.' + k, JSON.stringify(v)); } catch (e) {} },
    del: function (k) { try { localStorage.removeItem('emodul.' + k); } catch (e) {} }
  };
  E.icon = function (n, cls) {
    return '<svg class="i ' + (cls || '') + '" aria-hidden="true" focusable="false"><use href="#i-' + n + '"/></svg>';
  };

  /* ---------- sprite ikon (gaya garis, tanpa pustaka luar) ---------- */
  var P = {
    home: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
    book: '<path d="M2 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H2z"/><path d="M22 4h-7a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h8z"/>',
    check: '<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>',
    help: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4"/><path d="m4.9 4.9 4.3 4.3M14.8 14.8l4.3 4.3M14.8 9.2l4.3-4.3M4.9 19.1l4.3-4.3"/>',
    library: '<path d="M16 6l4 14"/><path d="M12 6v14"/><path d="M8 8v12"/><path d="M4 4v16"/>',
    cpu: '<rect x="5" y="5" width="14" height="14" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/>',
    layers: '<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 12 10 5 10-5"/><path d="m2 17 10 5 10-5"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',
    'file-text': '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h6"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
    share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/>',
    landmark: '<path d="M3 22h18M6 18v-7M10 18v-7M14 18v-7M18 18v-7M12 2 3 7v2h18V7z"/>',
    scale: '<path d="M12 3v18M5 21h14M3 7h18"/><path d="m6 7-3 8a4 4 0 0 0 6 0z"/><path d="m18 7-3 8a4 4 0 0 0 6 0z"/>',
    briefcase: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
    network: '<rect x="9" y="2" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="16" y="16" width="6" height="6" rx="1"/><path d="M12 8v4M5 16v-2h14v2"/>',
    wifi: '<path d="M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M2 9a15 15 0 0 1 20 0"/><path d="M12 20h.01"/>',
    smartphone: '<rect x="6" y="2" width="12" height="20" rx="2"/><path d="m9.5 11 2 2 3.5-4"/><path d="M11 18h2"/>',
    filter: '<path d="M22 3H2l8 9.5V19l4 2v-8.5z"/>',
    key: '<circle cx="7.5" cy="15.5" r="4.5"/><path d="m10.7 12.3 9.8-9.8M16 7l3 3M14 9l2 2"/>',
    'user-check': '<circle cx="9" cy="7" r="4"/><path d="M3 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2"/><path d="m16 11 2 2 4-4"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
    tick: '<path d="m5 12.5 4.5 4.5L19 7"/>',
    'check-circle': '<circle cx="12" cy="12" r="10"/><path d="m8 12 3 3 5-6"/>',
    'arrow-right': '<path d="M5 12h14M13 5l7 7-7 7"/>',
    'arrow-left': '<path d="M19 12H5M11 5l-7 7 7 7"/>',
    chev: '<path d="m6 9 6 6 6-6"/>',
    'chev-left': '<path d="m15 18-6-6 6-6"/>',
    'chev-right': '<path d="m9 18 6-6-6-6"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
    external: '<path d="M15 3h6v6M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
    play: '<path d="m7 4 13 8-13 8z"/>',
    flag: '<path d="M4 22V4M4 4h13l-2 4 2 4H4"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
    pdf: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M9 15h1.5a1.5 1.5 0 0 0 0-3H9v5M15 12h-2v5M13 14.5h1.8"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20"/>',
    reset: '<path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/>',
    grad: '<path d="m22 10-10-5L2 10l10 5z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/><path d="M22 10v6"/>',
    chip: '<rect x="5" y="5" width="14" height="14" rx="2"/><path d="M9 9h6v6H9z"/><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/>',
    phone: '<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M11 18h2"/>',
    expand: '<path d="M8 3H3v5M21 8V3h-5M3 16v5h5M16 21h5v-5"/>',
    users: '<circle cx="9" cy="8" r="4"/><path d="M2 21v-1a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v1"/><path d="M17 4a4 4 0 0 1 0 8M22 21v-1a6 6 0 0 0-4-5.6"/>'
  };
  var sprite = '<svg xmlns="http://www.w3.org/2000/svg" style="position:absolute;width:0;height:0;overflow:hidden" aria-hidden="true"><defs>';
  Object.keys(P).forEach(function (k) { sprite += '<symbol id="i-' + k + '" viewBox="0 0 24 24">' + P[k] + '</symbol>'; });
  sprite += '</defs></svg>';
  document.body.insertAdjacentHTML('afterbegin', sprite);

  /* ---------- progres belajar ---------- */
  E.progress = {
    done: function () { return E.store.get('selesai', []); },
    isDone: function (n) { return this.done().indexOf(n) > -1; },
    toggle: function (n) {
      var d = this.done(), i = d.indexOf(n);
      if (i > -1) d.splice(i, 1); else d.push(n);
      E.store.set('selesai', d);
      return i === -1;
    },
    setLast: function (n) { E.store.set('terakhir', n); },
    last: function () { return E.store.get('terakhir', null); },
    reset: function () { E.store.del('selesai'); E.store.del('terakhir'); },
    count: function () { return this.done().length; },
    next: function () { // pertemuan berikutnya yang belum selesai
      var d = this.done(), last = this.last(), i, m = D.materi;
      if (last && d.indexOf(last) === -1) return last;
      if (last) { for (i = last + 1; i <= m.length; i++) if (d.indexOf(i) === -1) return i; }
      for (i = 1; i <= m.length; i++) if (d.indexOf(i) === -1) return i;
      return null;
    }
  };
  E.materiBy = function (n) { return D.materi.filter(function (m) { return m.tm === n; })[0]; };
  E.unitBy = function (n) { return D.unit.filter(function (u) { return u.id === n; })[0]; };
  E.urutan = function () { /* urutan ATP: pertemuan dan asesmen berselang-seling */
    var seq = [];
    D.materi.forEach(function (m) {
      seq.push({ t: 'materi', d: m });
      D.asesmen.forEach(function (a) { if (a.setelah === m.tm) seq.push({ t: 'asesmen', d: a }); });
    });
    D.asesmen.forEach(function (a) { if (a.setelah > D.materi.length) seq.push({ t: 'asesmen', d: a }); });
    return seq;
  };
  E.asesmenAktif = function (a) { return a.status === 'tersedia' && (a.berkas || a.tautan); };
  E.asesmenHref = function (a) {
    if (a.tautan) return a.tautan;
    if (a.berkas) return 'belajar.html?as=' + encodeURIComponent(a.id);
    return '#';
  };

  /* ---------- header, navigasi, footer ---------- */
  var page = document.body.getAttribute('data-page') || '';
  var s = D.situs;

  var nav = [
    { id: 'beranda', label: 'Beranda', href: 'index.html', icon: 'home' },
    { id: 'kelas', label: 'Kelas', icon: 'book', children: [
      { id: 'materi', label: 'Materi', href: 'materi.html', icon: 'book', desc: '16 pertemuan sesuai urutan ATP' },
      { id: 'asesmen', label: 'Asesmen', href: 'asesmen.html', icon: 'check', desc: 'Formatif, tengah semester, sumatif' }
    ] },
    { id: 'panduan', label: 'Panduan', href: 'panduan.html', icon: 'help' },
    { id: 'pustaka', label: 'Pustaka', icon: 'library', children: [
      { id: 'sumber', label: 'Sumber Belajar', href: 'sumber.html', icon: 'library', desc: 'Buku, portal, dan bacaan tambahan' },
      { id: 'tentang', label: 'Tentang', href: 'tentang.html', icon: 'info', desc: 'Capaian, alokasi waktu, dan pengampu' }
    ] }
  ];
  function isActive(item) {
    if (item.id === page) return true;
    return !!(item.children && item.children.some(function (c) { return c.id === page; }));
  }
  function cur(item) { return item.id === page ? ' aria-current="page"' : ''; }

  var logo = '<svg class="brand-mark" viewBox="0 0 34 34" aria-hidden="true"><rect width="34" height="34" rx="9" fill="#1F4E79"/><rect x="9" y="9" width="16" height="16" rx="3" fill="none" stroke="#fff" stroke-width="2"/><path d="M13 14h8M13 17h5M13 20h6" stroke="#F07A2E" stroke-width="2" stroke-linecap="round"/><path d="M13 4v5M21 4v5M13 25v5M21 25v5M4 13h5M4 21h5M25 13h5M25 21h5" stroke="#8EBBE8" stroke-width="1.6" stroke-linecap="round"/></svg>';

  var dnav = '<nav class="nav-desktop" aria-label="Menu utama"><ul>';
  nav.forEach(function (it) {
    if (!it.children) {
      dnav += '<li><a class="nav-link" href="' + it.href + '"' + cur(it) + '>' + E.icon(it.icon) + it.label + '</a></li>';
    } else {
      dnav += '<li class="nav-item' + (isActive(it) ? ' is-active' : '') + '">' +
        '<button type="button" class="nav-trigger" aria-expanded="false" aria-haspopup="true" aria-controls="dd-' + it.id + '">' + E.icon(it.icon) + it.label + E.icon('chev', 'i-chev') + '</button>' +
        '<div class="dropdown" id="dd-' + it.id + '" hidden>';
      it.children.forEach(function (c) {
        dnav += '<a href="' + c.href + '"' + cur(c) + '>' + E.icon(c.icon) + '<span><b>' + c.label + '</b><small>' + c.desc + '</small></span></a>';
      });
      dnav += '</div></li>';
    }
  });
  dnav += '</ul></nav>';

  var hdr = '<a class="skip" href="#konten">Lewati ke konten</a>' +
    '<header class="site-header"><div class="wrap">' +
    '<a class="brand" href="index.html" aria-label="' + E.esc(s.nama) + ', ke Beranda">' + logo +
    '<span class="brand-text"><strong>' + E.esc(s.nama) + '</strong><span>' + E.esc(s.kelas + ' ' + s.semester) + '</span></span></a>' +
    dnav + '<span class="spacer"></span>' +
    '<button type="button" class="icon-btn theme-toggle" id="theme-btn" aria-label="Ganti tema terang atau gelap">' + E.icon('moon', 'i-moon') + E.icon('sun', 'i-sun') + '</button>' +
    '</div></header>';
  var hMount = document.getElementById('site-header');
  if (hMount) hMount.outerHTML = hdr;

  var tabs = [
    { id: 'beranda', label: 'Beranda', href: 'index.html', icon: 'home' },
    { id: 'materi', label: 'Materi', href: 'materi.html', icon: 'book' },
    { id: 'asesmen', label: 'Asesmen', href: 'asesmen.html', icon: 'check' },
    { id: 'panduan', label: 'Panduan', href: 'panduan.html', icon: 'help' },
    { id: 'pustaka', label: 'Pustaka', href: 'sumber.html', icon: 'library', also: ['sumber', 'tentang'] }
  ];
  var tb = '<nav class="tabbar" aria-label="Menu bawah"><ul>';
  tabs.forEach(function (t) {
    var on = t.id === page || (t.also && t.also.indexOf(page) > -1);
    tb += '<li><a href="' + t.href + '"' + (on ? ' aria-current="page"' : '') + '>' + E.icon(t.icon) + '<span>' + t.label + '</span></a></li>';
  });
  tb += '</ul></nav>';
  var ft = '<footer class="site-footer"><div class="wrap">' +
    '<div><strong>' + E.esc(s.nama) + '</strong><br>Informatika ' + E.esc(s.kelas) + ', ' + E.esc(s.fase) + ', ' + E.esc(s.semester) + ' ' + E.esc(s.tahun) + '<br>' + E.esc(s.sekolah) + '</div>' +
    '<div class="foot-links"><a href="materi.html">Materi</a><a href="asesmen.html">Asesmen</a><a href="panduan.html">Panduan</a><a href="sumber.html">Sumber Belajar</a><a href="tentang.html">Tentang</a></div>' +
    '<div class="foot-sign">Disusun oleh <strong>' + E.esc(s.guru) + '</strong><br>' + E.esc(s.jabatan) + '</div>' +
    '</div></footer>';
  var fMount = document.getElementById('site-footer');
  if (fMount) fMount.outerHTML = ft;
  document.body.insertAdjacentHTML('beforeend', tb);

  /* dropdown desktop */
  var triggers = E.$$('.nav-trigger');
  function closeAll(except) {
    triggers.forEach(function (b) {
      if (b === except) return;
      b.setAttribute('aria-expanded', 'false');
      document.getElementById(b.getAttribute('aria-controls')).hidden = true;
    });
  }
  triggers.forEach(function (b) {
    b.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = b.getAttribute('aria-expanded') === 'true';
      closeAll(b);
      b.setAttribute('aria-expanded', String(!open));
      document.getElementById(b.getAttribute('aria-controls')).hidden = open;
    });
  });
  document.addEventListener('click', function () { closeAll(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      var openBtn = triggers.filter(function (b) { return b.getAttribute('aria-expanded') === 'true'; })[0];
      closeAll();
      if (openBtn) openBtn.focus();
    }
  });

  /* tema */
  E.setTheme = function (t) {
    document.documentElement.setAttribute('data-theme', t);
    try { localStorage.setItem('emodul.tema', t); } catch (e) {}
    document.dispatchEvent(new CustomEvent('emodul:tema', { detail: t }));
  };
  var tbtn = document.getElementById('theme-btn');
  if (tbtn) tbtn.addEventListener('click', function () {
    E.setTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
  });

  /* animasi masuk ringan (hanya satu kali per elemen) */
  E.reveal = function (root) {
    var els = E.$$('.reveal:not(.in)', root);
    if (!('IntersectionObserver' in window)) { els.forEach(function (el) { el.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach(function (el) { io.observe(el); });
  };
})();
