// Runs before first paint (sync in <head>). Kept out of the page so tr.fitwinner.app can use a strict
// Content-Security-Policy without inline scripts. Nothing is stored.
// - fitwinner.app (GitHub Pages) is the English site. Turkish lives on tr.fitwinner.app (hosted in
//   Türkiye): a Turkish browser, ?lang=tr, or the Turkish source page (index.tr.html) goes there.
//   ?lang=en keeps the English page (e.g. the EN button on the Turkish site).
// - tr.fitwinner.app: always Turkish; nothing to do here.
(function () {
  var d = document.documentElement;
  var h = location.hostname;
  if (h === 'fitwinner.app' || h === 'www.fitwinner.app') {
    var q = location.search;
    var wantsEn = /[?&]lang=en(&|$)/.test(q);
    var wantsTr = /[?&]lang=tr(&|$)/.test(q);
    var langs = navigator.languages || [navigator.language || ''];
    var trBrowser = /^tr\b/i.test(langs[0] || '');
    if (d.lang === 'tr' || wantsTr || (!wantsEn && trBrowser)) {
      location.replace('https://tr.fitwinner.app/' + location.hash);
    }
  }
  d.classList.add('js');
})();
