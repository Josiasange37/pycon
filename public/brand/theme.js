// Runs in the head of each preview: takes the site's theme from the page around it, or the saved one.
(function () {
  var root = document.documentElement;
  try {
    if (window.parent !== window) {
      var page = window.parent.document.documentElement;
      var sync = function () { root.dataset.theme = page.dataset.theme === 'dark' ? 'dark' : 'light'; };
      sync();
      new MutationObserver(sync).observe(page, { attributes: true, attributeFilter: ['data-theme'] });
      root.style.overflow = 'hidden';
      return;
    }
    root.dataset.theme = localStorage.getItem('pycon:theme') === 'dark' ? 'dark' : 'light';
  } catch (e) {
    root.dataset.theme = 'light';
  }
})();
