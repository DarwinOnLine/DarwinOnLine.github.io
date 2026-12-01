// Side projects grid: renders projects/index.json in batches of 9, loading
// the next batch when the sentinel below the grid scrolls into view.
// Loaded by a <script src> in pages/projects-{lang}.md, so it runs again on
// every visit of the page (Quarkdown re-executes scripts of injected HTML).
(function () {
  var BATCH = 9;
  var LABELS = {
    fr: { cta: 'Essayer', alt: 'Capture d’écran de ', error: 'Impossible de charger les projets.' },
    en: { cta: 'Try it', alt: 'Screenshot of ', error: 'Could not load the projects.' },
  };

  var grid = document.querySelector('.projects-grid:not([data-ready])');
  if (!grid) return;
  grid.dataset.ready = '1';
  var lang = grid.dataset.lang in LABELS ? grid.dataset.lang : 'en';
  var t = LABELS[lang];

  // Also escapes quotes: values end up in attributes (href, alt).
  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  // The first row is above the fold (LCP candidates): load it eagerly.
  function card(p, index) {
    var meta = [p.date.slice(0, 4)].concat(p.stack || [])
      .map(function (s) { return '<span>' + esc(s) + '</span>'; }).join(' · ');
    var loading = index < 3 ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"';
    return '<a class="project-card" href="' + esc(p.url) + '" target="_blank" rel="noopener noreferrer">'
      + '<div class="project-shot"><img src="/' + esc(p.image) + '" alt="' + esc(t.alt + p.name) + '"'
      + ' width="800" height="500" ' + loading + ' decoding="async" /></div>'
      + '<div class="project-body">'
      + '<p class="project-meta">' + meta + '</p>'
      + '<h2>' + esc(p.name) + '</h2>'
      + '<p class="project-description">' + esc(p.description[lang] || p.description.en) + '</p>'
      + '<span class="project-cta">' + esc(t.cta) + ' &rarr;</span>'
      + '</div></a>';
  }

  fetch(grid.dataset.src + '?t=' + Date.now())
    .then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    })
    .then(function (projects) {
      if (!grid.isConnected) return; // user navigated away meanwhile

      projects.sort(function (a, b) { return b.date.localeCompare(a.date); });
      var shown = 0;
      var observer = null;
      var sentinel = document.createElement('div');
      sentinel.className = 'projects-sentinel';
      grid.after(sentinel);

      function renderNext() {
        var batch = projects.slice(shown, shown + BATCH).map(function (p, i) { return card(p, shown + i); });
        grid.insertAdjacentHTML('beforeend', batch.join(''));
        shown += BATCH;
        if (shown >= projects.length) {
          if (observer) observer.disconnect();
          sentinel.remove();
        }
      }

      renderNext();
      if (shown >= projects.length) return;

      observer = new IntersectionObserver(function (entries) {
        if (!grid.isConnected) { observer.disconnect(); return; }
        if (!entries.some(function (e) { return e.isIntersecting; })) return;
        renderNext();
        // Re-observing fires a fresh callback: if the sentinel is still on
        // screen (tall viewport, short batch), the next batch loads too.
        if (shown < projects.length) {
          observer.unobserve(sentinel);
          observer.observe(sentinel);
        }
      }, { rootMargin: '0px 0px 400px 0px' });
      observer.observe(sentinel);
    })
    .catch(function (err) {
      console.error('Projects: failed to load', err);
      if (grid.isConnected) grid.outerHTML = '<p>' + esc(t.error) + '</p>';
    });
})();
