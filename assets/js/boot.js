// Runs before first paint (sync in <head>). Kept out of the page so tr.fitwinner.app can use a strict
// Content-Security-Policy without inline scripts.
// - fitwinner.app: ?lang=en goes to /en/ (English link previews).
// - tr.fitwinner.app (Turkish copy hosted in Türkiye): there is no /en/; English is applied in place.
(function () {
  var d = document.documentElement;
  if (location.hostname !== 'tr.fitwinner.app' && !d.dataset.lang && /[?&]lang=en(&|$)/.test(location.search)) {
    location.replace('/en/' + location.hash);
  }
  d.classList.add('js');
})();
