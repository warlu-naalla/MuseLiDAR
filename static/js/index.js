window.HELP_IMPROVE_VIDEOJS = false;

/* Numbers below are copied from Table 4 of the report (best-val mIoU %, nuScenes val). */
var EXPLORER = {
  methods: [
    { key: 'rand',  name: 'Random init',          cls: 'c-rand' },
    { key: 'bev',   name: 'BEVContrast (3D SSL)', cls: 'c-bev' },
    { key: 'scalr', name: 'ScaLR (DINOv2)',       cls: 'c-scalr' },
    { key: 'muse',  name: 'MuseLiDAR (ours)',     cls: 'c-muse', ours: true }
  ],
  stops: [
    { label: 'Linear probe', title: 'Frozen backbone, linear head, 100% labels (20 epochs)', v: [11.94, 30.30, 62.54, 64.40] },
    { label: '1% labels',    title: 'Fine-tuning on 1% of labels: 7 scenes, 283 scans (45 epochs)',  v: [30.00, 30.98, 45.36, 46.15] },
    { label: '10% labels',   title: 'Fine-tuning on 10% of labels: 70 scenes, 2,817 scans (45 epochs)', v: [57.43, 57.08, 61.14, 61.95] },
    { label: '100% labels',  title: 'Fine-tuning on 100% of labels: 700 scenes, 28,130 scans (20 epochs)', v: [74.16, 74.46, 73.95, 75.71] }
  ]
};

function renderExplorer(i) {
  var s = EXPLORER.stops[i];
  document.getElementById('ex-title').textContent = s.title;
  EXPLORER.methods.forEach(function (m, k) {
    var fill = document.getElementById('fill-' + m.key);
    fill.style.width = (s.v[k] / 80 * 100) + '%';
    document.getElementById('val-' + m.key).textContent = s.v[k].toFixed(2);
  });
  var g = function (k) { return (s.v[k] - s.v[0]); };
  var sign = function (x) { return (x >= 0 ? '+' : '\u2212') + Math.abs(x).toFixed(2); };
  document.getElementById('ex-gain').innerHTML =
    'Gain over random init: BEVContrast <b>' + sign(g(1)) + '</b> · ScaLR <b>' + sign(g(2)) +
    '</b> · MuseLiDAR <b>' + sign(g(3)) + '</b> mIoU points';
  document.querySelectorAll('.explorer .stops span').forEach(function (el, k) {
    el.classList.toggle('on', k === i);
  });
}

function initExplorer() {
  var host = document.getElementById('ex-bars');
  if (!host) return;
  EXPLORER.methods.forEach(function (m) {
    var row = document.createElement('div');
    row.className = 'bar-row' + (m.ours ? ' ours' : '');
    row.innerHTML = '<div class="lab">' + m.name + '</div>' +
      '<div class="track"><div class="fill ' + m.cls + '" id="fill-' + m.key + '"></div></div>' +
      '<div class="val" id="val-' + m.key + '">0</div>';
    host.appendChild(row);
  });
  var slider = document.getElementById('ex-slider');
  var stops = document.querySelector('.explorer .stops');
  EXPLORER.stops.forEach(function (s, k) {
    var sp = document.createElement('span');
    sp.textContent = s.label;
    sp.addEventListener('click', function () { slider.value = k; renderExplorer(k); });
    stops.appendChild(sp);
  });
  slider.addEventListener('input', function () { renderExplorer(+this.value); });
  // Draw the first stop once the section scrolls into view, so the bars animate in.
  var shown = false;
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (e.isIntersecting && !shown) { shown = true; renderExplorer(+slider.value); }
    });
  }, { threshold: 0.35 });
  io.observe(document.querySelector('.explorer'));
}

/* ---------- before/after compare sliders ---------- */
function initCompare() {
  document.querySelectorAll('.compare').forEach(function (box) {
    var input = box.querySelector('input[type=range]');
    var set = function (v) { box.style.setProperty('--pos', v + '%'); };
    set(input.value);
    input.addEventListener('input', function () { set(this.value); });
    // One gentle sweep the first time the slider is seen, to show it is draggable.
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      var done = false;
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (!e.isIntersecting || done) return;
          done = true;
          var t0 = null, from = 50;
          (function step(ts) {
            if (t0 === null) t0 = ts;
            var p = Math.min((ts - t0) / 1800, 1);
            var v = from + Math.sin(p * Math.PI * 2) * 35 * (1 - p * 0.2);
            if (document.activeElement !== input) { input.value = v; set(v); }
            if (p < 1) requestAnimationFrame(step); else { input.value = 50; set(50); }
          })(performance.now());
        });
      }, { threshold: 0.6 });
      io.observe(box);
    }
  });

  // Frame tabs that swap the image pair inside a compare slider.
  document.querySelectorAll('[data-compare-tabs]').forEach(function (tabs) {
    var box = document.getElementById(tabs.getAttribute('data-compare-tabs'));
    var top = box.querySelector('.cmp-top img'), base = box.querySelector('.cmp-base');
    tabs.querySelectorAll('button').forEach(function (b) {
      b.addEventListener('click', function () {
        tabs.querySelectorAll('button').forEach(function (x) { x.classList.remove('on'); });
        b.classList.add('on');
        top.src = b.getAttribute('data-before');
        base.src = b.getAttribute('data-after');
      });
    });
  });
}

/* ---------- simple tab groups (per-class tables / figures) ---------- */
function initTabs() {
  document.querySelectorAll('[data-tabgroup]').forEach(function (grp) {
    var name = grp.getAttribute('data-tabgroup');
    var panels = document.querySelectorAll('[data-tabpanel="' + name + '"]');
    grp.querySelectorAll('button').forEach(function (b) {
      b.addEventListener('click', function () {
        grp.querySelectorAll('button').forEach(function (x) { x.classList.remove('on'); });
        b.classList.add('on');
        panels.forEach(function (p) { p.hidden = p.getAttribute('data-id') !== b.getAttribute('data-id'); });
      });
    });
  });
}

function initBib() {
  var btn = document.getElementById('copy-bib');
  if (!btn) return;
  btn.addEventListener('click', function () {
    var txt = document.getElementById('bibtex-code').innerText;
    var done = function () { btn.textContent = 'Copied'; setTimeout(function () { btn.textContent = 'Copy'; }, 1600); };
    if (navigator.clipboard) { navigator.clipboard.writeText(txt).then(done); }
    else { var r = document.createRange(); r.selectNode(document.getElementById('bibtex-code')); window.getSelection().addRange(r); document.execCommand('copy'); done(); }
  });
}

$(document).ready(function () {
  $('.navbar-burger').click(function () {
    $('.navbar-burger').toggleClass('is-active');
    $('.navbar-menu').toggleClass('is-active');
  });

  bulmaCarousel.attach('#trust-carousel', {
    slidesToScroll: 1, slidesToShow: 2, loop: true, infinite: true, autoplay: false,
    breakpoints: [{ changePoint: 640, slidesToShow: 1, slidesToScroll: 1 }]
  });

  bulmaSlider.attach();
  initExplorer();
  initCompare();
  initTabs();
  initBib();
});
