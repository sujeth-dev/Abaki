(function(){'use strict';
// 01-core.js
// Shared: dialogs (menu, search, filters, quick view), radio groups, popovers.
var $ = function (s, r) { return (r || document).querySelector(s); };
var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function openDialog(d, opener) {
  if (!d || d.open) return;
  d._opener = opener || document.activeElement;
  if (typeof d.showModal === 'function') d.showModal(); else d.setAttribute('open', '');
  document.documentElement.style.overflow = 'hidden';
  $$('[aria-controls="' + d.id + '"]').forEach(function (b) { b.setAttribute('aria-expanded', 'true'); });
}
function closeDialog(d) {
  if (!d || !d.open) return;
  if (typeof d.close === 'function') d.close(); else d.removeAttribute('open');
}
$$('dialog').forEach(function (d) {
  d.addEventListener('close', function () {
    document.documentElement.style.overflow = '';
    $$('[aria-controls="' + d.id + '"]').forEach(function (b) { b.setAttribute('aria-expanded', 'false'); });
    if (d._opener && d._opener.focus) d._opener.focus();
  });
  d.addEventListener('click', function (e) {
    if (e.target === d) closeDialog(d);
    if (e.target.closest('[data-close]')) closeDialog(d);
  });
});
$$('[data-open-menu]').forEach(function (b) { b.addEventListener('click', function () { openDialog($('#mobile-menu'), b); }); });
$$('[data-open-search]').forEach(function (b) {
  b.addEventListener('click', function () { openDialog($('#search'), b); var i = $('#search-input'); if (i) setTimeout(function () { i.focus(); }, 30); });
});

// Radio groups made of buttons (colour swatches, ages): arrow keys move, click selects.
function radioGroup(group, onChange) {
  var items = $$('[role="radio"]', group);
  function select(el, focus) {
    items.forEach(function (i) { var on = i === el; i.setAttribute('aria-checked', on); i.tabIndex = on ? 0 : -1; });
    if (focus) el.focus();
    onChange(el);
  }
  items.forEach(function (el, idx) {
    el.addEventListener('click', function () { select(el); });
    el.addEventListener('keydown', function (e) {
      var d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (!d) return;
      e.preventDefault();
      select(items[(idx + d + items.length) % items.length], true);
    });
  });
}

// 02-carousel.js
// Home page hero slides: auto-advance every 7 seconds, with pause, previous and next.
$$('[data-carousel]').forEach(function (root) {
  var slides = $$('[data-slide]', root), tabs = $$('[data-goto]', root);
  var i = 0, timer = null, playing = !reduceMotion, DELAY = 7000;
  var pauseBtn = $('[data-pause]', root);
  function bar(n, animate) {
    tabs.forEach(function (t, k) {
      var b = $('[data-bar]', t), w = $('.slide-bar', t);
      b.style.transition = 'none';
      b.style.transform = 'scaleX(' + (k === n && !animate ? 1 : 0) + ')';
      w.classList.toggle('w-14', k === n); w.classList.toggle('w-6', k !== n);
    });
    if (animate) {
      var b = $('[data-bar]', tabs[n]);
      void b.offsetWidth;
      b.style.transition = 'transform ' + DELAY + 'ms linear';
      b.style.transform = 'scaleX(1)';
    }
  }
  function show(n) {
    i = (n + slides.length) % slides.length;
    slides.forEach(function (s, k) { s.hidden = k !== i; });
    tabs.forEach(function (t, k) { t.setAttribute('aria-selected', k === i); });
    var dark = slides[i].getAttribute('data-theme') === 'dark';
    $$('[data-slide-label]', root).forEach(function (l) { l.style.color = dark ? '#fff' : ''; });
    bar(i, playing);
    schedule();
  }
  function schedule() { clearTimeout(timer); if (playing) timer = setTimeout(function () { show(i + 1); }, DELAY); }
  function setPlaying(p) {
    playing = p;
    pauseBtn.setAttribute('aria-label', p ? 'Pause slides' : 'Play slides');
    $('[data-pause-icon]', pauseBtn).hidden = !p; $('[data-play-icon]', pauseBtn).hidden = p;
    bar(i, p); schedule();
  }
  tabs.forEach(function (t, k) { t.addEventListener('click', function () { show(k); }); });
  $('[data-prev]', root).addEventListener('click', function () { show(i - 1); });
  $('[data-next]', root).addEventListener('click', function () { show(i + 1); });
  pauseBtn.addEventListener('click', function () { setPlaying(!playing); });
  root.addEventListener('focusin', function (e) { if (playing && !e.target.closest('[data-controls]')) { clearTimeout(timer); } });
  document.addEventListener('visibilitychange', function () { if (document.hidden) clearTimeout(timer); else schedule(); });
  setPlaying(playing);
});

// 03-order.js
// Product options and the "Order on WhatsApp" message.
function initOrder(root) {
  if (!root || root._ready) return;
  root._ready = true;
  var name = root.getAttribute('data-name'), wa = root.getAttribute('data-wa') || '';
  var state = { colour: '', size: '', qty: 1, gift: false };
  var c = $('[data-colours] [aria-checked="true"]', root), s = $('[data-sizes] [aria-checked="true"]', root);
  state.colour = c ? c.getAttribute('data-colour') : '';
  state.size = s ? s.getAttribute('data-size') : '';
  function message() {
    return 'Hi abaki! I would like to order:\n' + name + '\nColour: ' + state.colour + '\nAge: ' + state.size + '\nQuantity: ' + state.qty + (state.gift ? '\nGift wrap with a note: yes' : '');
  }
  function update() {
    var msg = message(), url = 'https://wa.me/' + wa + '?text=' + encodeURIComponent(msg);
    $$('[data-wa-link]', root).forEach(function (a) { a.href = url; });
    var pre = $('[data-wa-preview]', root);
    if (pre) {
      pre.textContent = '';
      msg.split('\n').forEach(function (line, k) {
        if (k) pre.appendChild(document.createTextNode('\n'));
        if (line === name) { var b = document.createElement('strong'); b.textContent = line; pre.appendChild(b); }
        else pre.appendChild(document.createTextNode(line));
      });
    }
    var q = $('[data-qty-value]', root); if (q) q.textContent = state.qty;
    var cn = $('[data-colour-name]', root); if (cn) cn.textContent = state.colour;
    $$('[data-qty="-1"]', root).forEach(function (b) { b.disabled = state.qty <= 1; b.classList.toggle('opacity-40', state.qty <= 1); });
  }
  $$('[data-colours]', root).forEach(function (g) { radioGroup(g, function (el) { state.colour = el.getAttribute('data-colour'); update(); }); });
  $$('[data-sizes]', root).forEach(function (g) { radioGroup(g, function (el) { state.size = el.getAttribute('data-size'); update(); }); });
  $$('[data-qty]', root).forEach(function (b) {
    b.addEventListener('click', function () { state.qty = Math.min(20, Math.max(1, state.qty + Number(b.getAttribute('data-qty')))); update(); });
  });
  var gift = $('[data-gift]', root);
  if (gift) gift.addEventListener('change', function () { state.gift = gift.checked; update(); });
  update();
}
$$('[data-order]').forEach(initOrder);

// Product photo gallery: tap a thumbnail to show it large.
$$('[data-gallery]').forEach(function (g) {
  var main = $('[data-gallery-main] img', g);
  $$('[data-thumb]', g).forEach(function (t) {
    t.addEventListener('click', function () {
      var src = $('img', t);
      main.src = src.src; main.srcset = src.srcset; main.style.objectPosition = t.getAttribute('data-pos') || '';
      main.alt = t.getAttribute('aria-label').replace(/^Show photo \d+: /, '');
      $$('[data-thumb]', g).forEach(function (o) { o.setAttribute('aria-current', o === t); });
    });
  });
});

// Quick view: copies the product's template into the dialog.
document.addEventListener('click', function (e) {
  var b = e.target.closest('[data-quick-view]');
  if (!b) return;
  var tpl = document.getElementById('qv-' + b.getAttribute('data-quick-view')), d = $('#quick-view');
  if (!tpl || !d) return;
  e.preventDefault();
  var body = $('[data-qv-body]', d);
  body.innerHTML = '';
  body.appendChild(tpl.content.cloneNode(true));
  $$('[data-order]', body).forEach(initOrder);
  var title = $('[data-qv-title]', body);
  d.setAttribute('aria-label', 'Quick view: ' + (title ? title.textContent : ''));
  d.removeAttribute('aria-labelledby');
  openDialog(d, b);
  d.scrollTop = 0;
});

// 04-collections.js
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

// 05-size-finder.js
// Size guide: suggests a size from age, height (optional) and fit.
$$('[data-size-finder]').forEach(function (root) {
  var rows = $$('[data-size-row]');
  var sizes = rows.map(function (r) {
    var h = r.children[1].textContent.split('–').map(Number);
    return { name: r.getAttribute('data-size-row'), lo: h[0], hi: h[1], row: r };
  });
  var age = $('[data-sf-age]', root), height = $('[data-sf-height]', root), err = $('[data-sf-error]', root);
  function ageIndex(m) {
    var limits = [1, 3, 6, 9, 12, 18, 24, 36, 48, 60];
    for (var i = 0; i < limits.length; i++) if (m < limits[i]) return i;
    return limits.length;
  }
  function group(name) {
    if (/Newborn|0–3 months/.test(name)) return 'newborn';
    if (/(3–6|6–9|9–12) months/.test(name)) return 'infants';
    if (/(12–18|18–24) months|2–3 years/.test(name)) return 'toddlers';
    return 'kids';
  }
  function update() {
    var m = Number(age.value), idx = ageIndex(m), note = '';
    var h = height.value === '' ? null : Number(height.value);
    err.textContent = '';
    if (h !== null) {
      if (!(h >= 40 && h <= 130)) { err.textContent = 'Enter a height between 40 and 130 cm, or leave it empty.'; }
      else {
        idx = sizes.length - 1;
        for (var i = 0; i < sizes.length; i++) if (h <= sizes[i].hi) { idx = i; break; }
        if (h > sizes[sizes.length - 1].hi) note = 'They are taller than our biggest size, so this may be snug.';
      }
    }
    var grow = ($('[data-sf-fit]:checked', root) || {}).value === 'grow';
    if (grow) idx = Math.min(idx + 1, sizes.length - 1);
    var s = sizes[idx];
    $('[data-sf-size]', root).textContent = s.name;
    $('[data-sf-shop-label]', root).textContent = s.name;
    $('[data-sf-shop]', root).href = '/collections?age=' + group(s.name);
    $('[data-sf-note]', root).textContent = note || (grow
      ? (m < 24 ? 'Roomy now, and it should still fit in three months’ time.' : 'Roomy now, and it should still fit in six months’ time.')
      : 'A neat fit today. They will likely need the next size in a few months.');
    sizes.forEach(function (o) { o.row.classList.toggle('bg-blush', o === s); });
  }
  root.addEventListener('input', update);
  root.addEventListener('change', update);
  $('form', root).addEventListener('submit', function (e) { e.preventDefault(); update(); });
  update();
});

})();
