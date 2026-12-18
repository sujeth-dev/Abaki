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
