// An app's own page: its Google Play description in the visitor's language.
(function () {
  var CODES = ['en', 'ru', 'de', 'fr', 'es', 'it', 'tr', 'ko', 'ja', 'ar', 'he'];
  var RTL = { ar: true, he: true };
  // «PDF», «APR» in a heading of capitals keep their capitals, also glued
  // to Japanese or Arabic letters («返済予定表とPDF»).
  var ABBR = /(?<![A-Za-z])(pdf|apr|apy|hex|qr|taeg|tae|rrso|rpsn|cd)(?![A-Za-z])/gi;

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

  function script(src, done) {
    var s = document.createElement('script');
    s.src = src;
    s.onload = done;
    s.onerror = done;
    document.head.appendChild(s);
  }

  function el(tag, text) {
    var e = document.createElement(tag);
    if (text != null) e.textContent = text;
    return e;
  }

  // Store text: blank lines part paragraphs, bullets make lists, a short line
  // in capitals is a heading.
  function render(text, box) {
    text.split(/\n\s*\n/).forEach(function (block) {
      var lines = block.split('\n').filter(function (l) { return l.trim(); });
      var list = null, para = [];
      function flush() {
        if (para.length) { box.appendChild(el('p', para.join(' '))); para = []; }
      }
      lines.forEach(function (l, i) {
        var t = l.trim();
        var bullet = /^[•・\-–—*✓✔▸►]\s*/.test(t);
        // «1. Откройте файл» — шаг: пункт списка, номер остаётся в тексте.
        var step = /^\d+[.)]\s+/.test(t);
        // Заголовок: строка ЗАГЛАВНЫМИ или первая короткая строка блока
        // без точки в конце, если за ней что-то идёт («Что можно делать»).
        var head = t.length < 70 && (
          (t === t.toUpperCase() && /\p{Lu}/u.test(t)) ||
          (i === 0 && lines.length > 1 && !bullet && !step && !/[.!?:;,…]$/.test(t)));
        if (step) {
          flush();
          if (!list) { list = el('ul'); list.className = 'feats'; box.appendChild(list); }
          list.appendChild(el('li', t));
        } else if (bullet) {
          flush();
          if (!list) { list = el('ul'); list.className = 'feats'; box.appendChild(list); }
          list.appendChild(el('li', t.replace(/^[•・\-–—*✓✔▸►]\s*/, '')));
        } else if (head) {
          flush(); list = null;
          var caps = t === t.toUpperCase();
          // «DESIGN FURNITURE IN 3D» -> «Design furniture in 3D»: a word
          // with a digit keeps its case.
          // toLocaleLowerCase: in Turkish I -> ı and İ -> i.
          var low = (t.charAt(0) + t.slice(1).toLocaleLowerCase(box.lang)).split(' ').map(function (w, i) {
            var orig = t.split(' ')[i];
            return /\d/.test(orig) ? orig : w;
          }).join(' ').replace(ABBR, function (m) { return m.toUpperCase(); });
          box.appendChild(el('h3', caps ? low : t));
        } else {
          list = null;
          para.push(t);
        }
      });
      flush();
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    var id = document.body.getAttribute('data-app');
    var code = choose();
    script('../lang/en.js', function () {
      script('../lang/' + code + '.js', function () {
        var L = (window.LANG && window.LANG[code]) || {};
        var en = window.LANG.en;
        function ui(k) { return (L.ui && L.ui[k]) || en.ui[k]; }
        document.querySelectorAll('[data-i18n]').forEach(function (n) {
          n.textContent = ui(n.getAttribute('data-i18n'));
        });
        var lede = document.querySelector('.lede[data-lede]');
        if (lede && L.apps && L.apps[id] && !lede.hasAttribute('data-keep')) {
          lede.textContent = L.apps[id];
          lede.lang = code;
          lede.dir = RTL[code] ? 'rtl' : 'ltr';
        }
        script('../desc/' + id + '.js', function () {
          var D = window.DESC || {};
          var text = D[code] || D.en;
          if (!text) return;
          var lang = D[code] ? code : 'en';
          var box = document.getElementById('desc');
          box.lang = lang;
          box.dir = RTL[lang] ? 'rtl' : 'ltr';
          box.textContent = '';
          render(text, box);
          var old = document.querySelector('ul.feats.static');
          if (old) old.remove();
        });
      });
    });
  });
})();
