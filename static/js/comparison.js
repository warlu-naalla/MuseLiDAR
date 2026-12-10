/* Comparison section: per-class table built from the project's metrics (IoU %, nuScenes val). */
var PERCLASS = {"random":{"linprob":{"barrier":2.1,"bicycle":0.0,"bus":0.1,"car":25.6,"construction_vehicle":0.0,"motorcycle":0.0,"pedestrian":0.3,"traffic_cone":0.0,"trailer":0.0,"truck":1.6,"driveable_surface":64.9,"other_flat":0.0,"sidewalk":7.0,"terrain":8.4,"manmade":41.5,"vegetation":39.5},"1pct":{"barrier":0.0,"bicycle":0.2,"bus":2.9,"car":59.2,"construction_vehicle":1.0,"motorcycle":4.1,"pedestrian":38.8,"traffic_cone":5.3,"trailer":9.3,"truck":30.8,"driveable_surface":85.6,"other_flat":5.7,"sidewalk":35.7,"terrain":50.8,"manmade":73.2,"vegetation":77.5},"10pct":{"barrier":63.7,"bicycle":5.1,"bus":64.4,"car":80.6,"construction_vehicle":17.9,"motorcycle":32.8,"pedestrian":63.4,"traffic_cone":49.2,"trailer":34.3,"truck":60.3,"driveable_surface":95.2,"other_flat":43.3,"sidewalk":65.9,"terrain":69.6,"manmade":86.9,"vegetation":86.5},"100pct":{"barrier":77.2,"bicycle":37.1,"bus":90.9,"car":91.4,"construction_vehicle":45.1,"motorcycle":74.6,"pedestrian":79.0,"traffic_cone":61.4,"trailer":59.0,"truck":79.7,"driveable_surface":96.2,"other_flat":68.3,"sidewalk":73.6,"terrain":74.3,"manmade":90.2,"vegetation":88.7}},"bevcontrast":{"linprob":{"barrier":29.0,"bicycle":2.1,"bus":2.1,"car":54.1,"construction_vehicle":0.2,"motorcycle":6.4,"pedestrian":14.0,"traffic_cone":18.8,"trailer":0.9,"truck":20.5,"driveable_surface":86.4,"other_flat":9.6,"sidewalk":38.9,"terrain":58.3,"manmade":70.0,"vegetation":73.7},"1pct":{"barrier":0.0,"bicycle":0.1,"bus":1.0,"car":61.8,"construction_vehicle":0.6,"motorcycle":10.8,"pedestrian":32.7,"traffic_cone":13.8,"trailer":9.4,"truck":26.6,"driveable_surface":86.5,"other_flat":2.0,"sidewalk":38.8,"terrain":56.7,"manmade":75.4,"vegetation":79.7},"10pct":{"barrier":65.5,"bicycle":7.3,"bus":68.7,"car":82.1,"construction_vehicle":7.7,"motorcycle":28.9,"pedestrian":67.6,"traffic_cone":49.4,"trailer":34.3,"truck":62.0,"driveable_surface":94.3,"other_flat":41.6,"sidewalk":62.5,"terrain":68.3,"manmade":86.0,"vegetation":87.1},"100pct":{"barrier":76.7,"bicycle":36.5,"bus":89.7,"car":92.1,"construction_vehicle":48.1,"motorcycle":78.0,"pedestrian":79.5,"traffic_cone":61.8,"trailer":61.4,"truck":80.6,"driveable_surface":96.1,"other_flat":66.7,"sidewalk":71.7,"terrain":73.4,"manmade":90.0,"vegetation":88.8}},"scalr":{"linprob":{"barrier":68.7,"bicycle":17.2,"bus":76.0,"car":82.0,"construction_vehicle":38.5,"motorcycle":62.7,"pedestrian":64.3,"traffic_cone":43.9,"trailer":33.2,"truck":64.1,"driveable_surface":91.4,"other_flat":55.0,"sidewalk":60.7,"terrain":70.1,"manmade":86.8,"vegetation":86.2},"1pct":{"barrier":0.0,"bicycle":3.6,"bus":45.9,"car":74.6,"construction_vehicle":3.8,"motorcycle":9.8,"pedestrian":60.3,"traffic_cone":36.2,"trailer":18.8,"truck":51.4,"driveable_surface":91.7,"other_flat":38.0,"sidewalk":56.0,"terrain":68.2,"manmade":82.2,"vegetation":85.3},"10pct":{"barrier":69.6,"bicycle":11.4,"bus":64.6,"car":79.9,"construction_vehicle":24.8,"motorcycle":62.3,"pedestrian":64.6,"traffic_cone":45.6,"trailer":35.9,"truck":58.7,"driveable_surface":94.6,"other_flat":56.2,"sidewalk":66.4,"terrain":70.1,"manmade":86.9,"vegetation":86.7},"100pct":{"barrier":77.3,"bicycle":33.8,"bus":83.3,"car":89.8,"construction_vehicle":47.1,"motorcycle":79.2,"pedestrian":80.1,"traffic_cone":63.6,"trailer":56.4,"truck":77.1,"driveable_surface":96.6,"other_flat":70.6,"sidewalk":74.7,"terrain":75.0,"manmade":90.0,"vegetation":88.5}},"muselidar":{"linprob":{"barrier":68.7,"bicycle":23.6,"bus":75.2,"car":86.8,"construction_vehicle":37.3,"motorcycle":65.4,"pedestrian":72.4,"traffic_cone":52.4,"trailer":30.8,"truck":64.2,"driveable_surface":91.9,"other_flat":54.8,"sidewalk":62.0,"terrain":70.5,"manmade":87.7,"vegetation":86.6},"1pct":{"barrier":0.0,"bicycle":0.3,"bus":51.3,"car":76.5,"construction_vehicle":10.6,"motorcycle":24.2,"pedestrian":58.6,"traffic_cone":39.6,"trailer":12.9,"truck":37.2,"driveable_surface":91.0,"other_flat":45.3,"sidewalk":56.2,"terrain":67.5,"manmade":82.3,"vegetation":84.9},"10pct":{"barrier":70.9,"bicycle":12.3,"bus":66.5,"car":77.7,"construction_vehicle":25.9,"motorcycle":66.8,"pedestrian":64.8,"traffic_cone":49.1,"trailer":37.1,"truck":57.5,"driveable_surface":94.3,"other_flat":55.7,"sidewalk":66.9,"terrain":69.9,"manmade":88.2,"vegetation":87.4},"100pct":{"barrier":77.8,"bicycle":34.8,"bus":89.9,"car":93.9,"construction_vehicle":45.3,"motorcycle":80.3,"pedestrian":80.1,"traffic_cone":65.0,"trailer":64.2,"truck":83.6,"driveable_surface":96.6,"other_flat":70.9,"sidewalk":74.6,"terrain":74.7,"manmade":90.6,"vegetation":88.9}}};
var CLS = [
  ['barrier','Barrier'],['bicycle','Bicycle'],['bus','Bus'],['car','Car'],['construction_vehicle','Construction veh.'],
  ['motorcycle','Motorcycle'],['pedestrian','Pedestrian'],['traffic_cone','Traffic cone'],['trailer','Trailer'],['truck','Truck'],
  ['driveable_surface','Driveable surface'],['other_flat','Other flat'],['sidewalk','Sidewalk'],['terrain','Terrain'],['manmade','Manmade'],['vegetation','Vegetation']
];
var MIOU = { // best-val mIoU, Table 1
  linprob: [11.94, 30.30, 62.54, 64.40], '1pct': [30.00, 30.98, 45.36, 46.15], '10pct': [57.43, 57.08, 61.14, 61.95], '100pct': [74.16, 74.46, 73.95, 75.71]
};
var REGIME_NAME = { linprob: 'Frozen linear probe (100% labels)', '1pct': '1% fine-tuning (7 scenes, 283 scans)', '10pct': '10% fine-tuning (70 scenes, 2,817 scans)', '100pct': '100% fine-tuning (700 scenes, 28,130 scans)' };
var METHODS = ['random', 'bevcontrast', 'scalr', 'muselidar'];

function renderHeat(regime) {
  var tb = document.querySelector('#heat-table tbody');
  var rows = '', wins = 0, better = 0;
  CLS.forEach(function (c) {
    var v = METHODS.map(function (m) { return PERCLASS[m][regime][c[0]]; });
    var max = Math.max.apply(null, v);
    var d = v[3] - v[2];
    if (v[3] >= max) wins++;
    if (d > 0) better++;
    var cells = v.map(function (x, k) {
      var a = (x / 100 * 0.6).toFixed(2);
      return '<td class="' + (x === max ? 'best' : '') + '" style="background:rgba(23,166,115,' + a + ')">' + x.toFixed(1) + '</td>';
    }).join('');
    var sign = d > 0 ? '+' : (d < 0 ? '\u2212' : '');
    rows += '<tr><td>' + c[1] + '</td>' + cells + '<td class="' + (d > 0 ? 'up' : (d < 0 ? 'down' : '')) + '">' + sign + Math.abs(d).toFixed(1) + '</td></tr>';
  });
  var m = MIOU[regime];
  var dm = m[3] - m[2];
  rows += '<tr class="meanrow"><td><b>mIoU</b></td>' + m.map(function (x) { return '<td><b>' + x.toFixed(2) + '</b></td>'; }).join('') +
          '<td class="' + (dm >= 0 ? 'up' : 'down') + '"><b>' + (dm >= 0 ? '+' : '\u2212') + Math.abs(dm).toFixed(2) + '</b></td></tr>';
  tb.innerHTML = rows;
  document.getElementById('heat-caption').innerHTML = '<b>Table 5.</b> Per-class IoU (%), ' + REGIME_NAME[regime] + '. Bold marks the best method per class.';
  document.getElementById('heat-summary').textContent = 'MuseLiDAR has the best IoU on ' + wins + ' of 16 classes (ties count) and beats ScaLR on ' + better + ' of 16 in this setting. Single seed; differences of a point or two are within run-to-run noise.';
}

function initHeat() {
  var tabs = document.getElementById('heat-tabs');
  if (!tabs) return;
  tabs.querySelectorAll('button').forEach(function (b) {
    b.addEventListener('click', function () {
      tabs.querySelectorAll('button').forEach(function (x) { x.classList.remove('on'); });
      b.classList.add('on'); renderHeat(b.getAttribute('data-regime'));
    });
  });
  renderHeat('linprob');
}

/* Lazy-play looping videos only while they are on screen. */
function initLazyVideos() {
  var vids = document.querySelectorAll('video[data-src]');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      var v = e.target;
      if (e.isIntersecting) {
        if (!v.src) { v.src = v.getAttribute('data-src'); }
        v.controls = reduce;
        if (!reduce) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
      } else if (!v.paused) { v.pause(); }
    });
  }, { threshold: 0.35 });
  vids.forEach(function (v) { io.observe(v); });
}

document.addEventListener('DOMContentLoaded', function () { initHeat(); initLazyVideos(); });
