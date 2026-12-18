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
