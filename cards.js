// Draws the app cards in the language of the visitor's device.
(function () {
  var CODES = ['en', 'ru', 'de', 'fr', 'es', 'it', 'tr', 'ko', 'ja', 'ar', 'he'];
  var RTL = { ar: true, he: true };

  function choose() {
    var asked = new URLSearchParams(location.search).get('lang');
    var saved = null;
    try { saved = localStorage.getItem('lang'); } catch (e) {}
    var wanted = [asked, saved].concat(navigator.languages || [navigator.language]);
    for (var i = 0; i < wanted.length; i++) {
      var code = (wanted[i] || '').toLowerCase().split('-')[0];
      if (code === 'iw') code = 'he';
      if (CODES.indexOf(code) >= 0) return code;
    }
    return 'en';
  }

  function load(code, done) {
    if (window.LANG && window.LANG[code]) return done();
    var s = document.createElement('script');
    s.src = 'lang/' + code + '.js';
    s.onload = done;
    s.onerror = done;
    document.head.appendChild(s);
  }

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  function render(code) {
    var en = window.LANG.en, L = window.LANG[code] || en;
    function ui(k) { return (L.ui && L.ui[k]) || en.ui[k]; }
    function kind(k) { return (L.ui && L.ui.kinds && L.ui.kinds[k]) || en.ui.kinds[k]; }
    function text(id) { return (L.apps && L.apps[id]) || en.apps[id]; }

    document.documentElement.lang = code;
    document.querySelectorAll('[data-i18n]').forEach(function (n) {
      n.textContent = ui(n.getAttribute('data-i18n'));
    });
    // Our own texts, with <b> in them.
    document.querySelectorAll('[data-i18n-html]').forEach(function (n) {
      n.innerHTML = ui(n.getAttribute('data-i18n-html'));
    });
    document.querySelectorAll('.cards-lang').forEach(function (box) {
      box.dir = RTL[code] ? 'rtl' : 'ltr';
    });

    function card(a, extra) {
      var c = el('article', 'card');
      var link = a.page || (a.play ? 'https://play.google.com/store/apps/details?id=' + a.play : null);
      var top = el(link ? 'a' : 'div', 'card-top');
      if (link) top.href = link;
      if (a.banner !== false) {
        var img = el('img', 'card-banner');
        img.src = 'banners/' + a.id + '.webp';
        img.alt = '';
        img.loading = 'lazy';
        img.width = 1024; img.height = 500;
        top.appendChild(img);
      } else {
        top.appendChild(el('div', 'card-banner card-blank'));
      }
      var icon = el('img', 'card-icon');
      icon.src = 'icons/' + a.id + '.png';
      icon.alt = '';
      icon.width = 84; icon.height = 84;
      top.appendChild(icon);
      c.appendChild(top);

      var body = el('div', 'card-body');
      var meta = kind(a.kind) + ' · ' + (a.status === 'play' ? ui('onPlay') : ui('testing'));
      if (extra) meta += ' · ' + extra;
      body.appendChild(el('p', 'card-meta', meta));
      var h = el('h3', null);
      if (link) { var t = el('a', null, a.name); t.href = link; h.appendChild(t); } else { h.textContent = a.name; }
      body.appendChild(h);
      body.appendChild(el('p', 'card-lede', text(a.id)));
      var row = el('p', 'card-links');
      if (a.play) {
        var p = el('a', 'btn', ui('play'));
        p.href = 'https://play.google.com/store/apps/details?id=' + a.play;
        row.appendChild(p);
      }
      if (a.page) {
        var m = el('a', 'btn ghost', ui('more'));
        m.href = a.page;
        row.appendChild(m);
      }
      body.appendChild(row);
      c.appendChild(body);
      return c;
    }

    var grid = document.getElementById('cards');
    grid.textContent = '';
    window.APPS.forEach(function (a) { grid.appendChild(card(a)); });
    var fam = document.getElementById('family-cards');
    fam.textContent = '';
    window.FAMILY.forEach(function (a) { fam.appendChild(card(a)); });

    var pick = document.getElementById('lang-pick');
    if (pick) pick.value = code;
  }

  function start(code) { load(code, function () { render(code); }); }

  document.addEventListener('DOMContentLoaded', function () {
    var pick = document.getElementById('lang-pick');
    if (pick) pick.addEventListener('change', function () {
      try { localStorage.setItem('lang', pick.value); } catch (e) {}
      start(pick.value);
    });
    start(choose());
  });
})();
