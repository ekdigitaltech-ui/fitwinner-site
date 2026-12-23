// Runs before first paint (sync in <head>). Kept out of the page so tr.fitwinner.app can use a strict
// Content-Security-Policy without inline scripts.
// - fitwinner.app: ?lang=en goes to /en/ (English link previews).
// - tr.fitwinner.app (Turkish page hosted in Türkiye, for Türkiye: no AI there): always Turkish;
//   ?lang=en goes to the English site, which describes the app outside Türkiye.
(function () {
  var d = document.documentElement;
  if (!d.dataset.lang && /[?&]lang=en(&|$)/.test(location.search)) {
    location.replace((location.hostname === 'tr.fitwinner.app' ? 'https://fitwinner.app' : '') + '/en/' + location.hash);
  }
  d.classList.add('js');
})();
