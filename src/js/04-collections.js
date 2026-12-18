// Collections page: tabs, filters, search, sort, chips and the empty state.
$$('[data-collections]').forEach(function (root) {
  var GROUPS = ['category', 'age', 'collection'];
  var grid = $('[data-grid]', root), cards = $$('[data-product]', grid), promos = $$('[data-promo]', grid);
  var labels = {};
  $$('input[type=checkbox]', root).forEach(function (i) { labels[i.name + ':' + i.value] = i.parentNode.textContent.trim(); });
  var params = new URLSearchParams(location.search);
  var state = { q: (params.get('q') || '').trim(), sort: params.get('sort') || 'newest' };
  GROUPS.forEach(function (g) { state[g] = (params.get(g) || '').split(',').filter(function (v) { return labels[g + ':' + v]; }); });

  // Tabs
  var tabs = $$('[role="tab"][data-tab]', root);
  function selectTab(name, focus) {
    tabs.forEach(function (t) {
      var on = t.getAttribute('data-tab') === name;
      t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1;
      $('.tab-arc', t).classList.toggle('invisible', !on);
      $('#' + t.getAttribute('aria-controls')).hidden = !on;
      if (on && focus) t.focus();
    });
  }
  tabs.forEach(function (t, k) {
    t.addEventListener('click', function () { selectTab(t.getAttribute('data-tab')); });
    t.addEventListener('keydown', function (e) {
      var d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return;
      e.preventDefault(); selectTab(tabs[(k + d + tabs.length) % tabs.length].getAttribute('data-tab'), true);
    });
  });
  var startTab = params.get('tab') || (state.age.length && !state.category.length ? 'age' : state.collection.length && !state.category.length ? 'collection' : 'category');
  selectTab(['category', 'age', 'collection'].indexOf(startTab) > -1 ? startTab : 'category');

  function words(q) {
    return q.toLowerCase().replace(/[^a-z0-9\u0900-\u097f–-]+/g, ' ').split(' ').filter(Boolean);
  }
  function matches(card) {
    for (var k = 0; k < GROUPS.length; k++) {
      var g = GROUPS[k], vals = state[g];
      if (!vals.length) continue;
      var have = card.getAttribute('data-' + g).split(' ');
      if (!vals.some(function (v) { return have.indexOf(v) > -1; })) return false;
    }
    var hay = card.getAttribute('data-search');
    return words(state.q).every(function (w) {
      return hay.indexOf(w) > -1 || (w.length > 3 && /s$/.test(w) && hay.indexOf(w.slice(0, -1)) > -1);
    });
  }
  function sorter(a, b) {
    var pa = Number(a.getAttribute('data-price')) || 0, pb = Number(b.getAttribute('data-price')) || 0;
    if (state.sort === 'price-asc') return pa - pb;
    if (state.sort === 'price-desc') return pb - pa;
    if (state.sort === 'name') return $('h3', a).textContent.localeCompare($('h3', b).textContent);
    return Number(a.getAttribute('data-newest')) - Number(b.getAttribute('data-newest'));
  }
  function active() { return GROUPS.reduce(function (n, g) { return n + state[g].length; }, 0); }

  function render(push) {
    var shown = cards.filter(matches).sort(sorter);
    var plain = !active() && !state.q && state.sort === 'newest';
    cards.concat(promos).forEach(function (el) { el.remove(); });
    shown.forEach(function (c, k) {
      grid.appendChild(c);
      if (plain && k === 3 && promos[0]) grid.appendChild(promos[0]);
      if (plain && k === 7 && promos[1]) grid.appendChild(promos[1]);
    });
    var n = shown.length;
    $('[data-count]', root).textContent = n + (n === 1 ? ' sample style' : ' sample styles');
    var show = $('[data-show-count]', root); if (show) show.textContent = 'Show ' + n + (n === 1 ? ' style' : ' styles');
    var badge = $('[data-filter-count]', root); badge.hidden = !active(); badge.textContent = active();
    $('[data-empty]', root).hidden = n > 0;
    grid.hidden = n === 0;
    $('[data-empty-title]', root).textContent = state.q ? 'No ' + state.q + ' in here' : 'Nothing matches these filters';
    // sync inputs and buttons
    $$('input[type=checkbox]', root).forEach(function (i) { i.checked = state[i.name].indexOf(i.value) > -1; });
    $$('[data-quick-filter]', root).forEach(function (b) {
      var p = b.getAttribute('data-quick-filter').split(':');
      var on = state[p[0]].indexOf(p[1]) > -1;
      b.setAttribute('aria-pressed', on);
      b.classList.toggle('bg-white', on); b.classList.toggle('shadow-[0_0_0_3px_#1B452D]', on);
    });
    $('[data-sort]', root).value = state.sort;
    var s = $('[data-search]', root); if (document.activeElement !== s) s.value = state.q;
    // chips
    var chips = $('[data-chips]', root);
    chips.innerHTML = '';
    GROUPS.forEach(function (g) {
      state[g].forEach(function (v) {
        var b = document.createElement('button');
        b.type = 'button'; b.className = 'pill !min-h-10 !border-0 bg-mint !px-4 text-[15px]';
        b.innerHTML = '<span></span><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>';
        b.firstChild.textContent = labels[g + ':' + v];
        b.setAttribute('aria-label', 'Remove filter: ' + labels[g + ':' + v]);
        b.addEventListener('click', function () { toggle(g, v); });
        chips.appendChild(b);
      });
    });
    if (state.q) {
      var qb = document.createElement('button');
      qb.type = 'button'; qb.className = 'pill !min-h-10 !border-0 bg-mint !px-4 text-[15px]';
      qb.textContent = '“' + state.q + '” ×'; qb.setAttribute('aria-label', 'Clear search: ' + state.q);
      qb.addEventListener('click', function () { state.q = ''; render(true); });
      chips.appendChild(qb);
    }
    if (active() || state.q) {
      var c = document.createElement('button');
      c.type = 'button'; c.className = 'link px-2 text-[16px]'; c.textContent = 'Clear all';
      c.addEventListener('click', clearAll);
      chips.appendChild(c);
    }
    chips.hidden = !chips.children.length;
    // URL
    var p = new URLSearchParams();
    GROUPS.forEach(function (g) { if (state[g].length) p.set(g, state[g].join(',')); });
    if (state.q) p.set('q', state.q);
    if (state.sort !== 'newest') p.set('sort', state.sort);
    var url = location.pathname + (p.toString() ? '?' + p : '');
    if (push !== false) history.replaceState(null, '', url);
  }
  function toggle(g, v, on) {
    var i = state[g].indexOf(v);
    if (on === undefined) on = i < 0;
    if (on && i < 0) state[g].push(v);
    if (!on && i > -1) state[g].splice(i, 1);
    render();
  }
  function clearAll(e) {
    if (e) e.preventDefault();
    GROUPS.forEach(function (g) { state[g] = []; });
    state.q = ''; state.sort = 'newest';
    render();
  }
  $$('input[type=checkbox]', root).forEach(function (i) { i.addEventListener('change', function () { toggle(i.name, i.value, i.checked); }); });
  $$('[data-quick-filter]', root).forEach(function (b) {
    b.addEventListener('click', function () { var p = b.getAttribute('data-quick-filter').split(':'); toggle(p[0], p[1]); });
  });
  $$('[data-clear-all]', root).forEach(function (b) { b.addEventListener('click', clearAll); });
  $('[data-sort]', root).addEventListener('change', function (e) { state.sort = e.target.value; render(); });
  var input = $('[data-search]', root), t;
  input.addEventListener('input', function () { clearTimeout(t); t = setTimeout(function () { state.q = input.value.trim(); render(); }, 200); });
  $('[data-search-form]', root).addEventListener('submit', function (e) { e.preventDefault(); state.q = input.value.trim(); render(); });
  var ob = $('[data-open-filters]', root);
  ob.addEventListener('click', function () { openDialog($('#filters'), ob); });

  // Desktop filter menus
  $$('[data-popover]', root).forEach(function (p) {
    var b = $('[data-popover-button]', p), panel = $('[data-popover-panel]', p);
    function set(open) { panel.hidden = !open; b.setAttribute('aria-expanded', open); }
    b.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = panel.hidden;
      $$('[data-popover]', root).forEach(function (o) { $('[data-popover-panel]', o).hidden = true; $('[data-popover-button]', o).setAttribute('aria-expanded', 'false'); });
      set(open);
    });
    panel.addEventListener('click', function (e) { e.stopPropagation(); });
    document.addEventListener('click', function () { set(false); });
    p.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !panel.hidden) { set(false); b.focus(); } });
  });
  render(false);
});
