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
