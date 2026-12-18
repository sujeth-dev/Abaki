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
