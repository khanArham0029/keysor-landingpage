// Hero preview: switch layout, select steps (camera + playhead follow), toggle auto-zoom and blur.
// Plain DOM, no dependencies; the page works without it (the default state is rendered in HTML).
'use strict';

(function () {
  var DURATION = 32;
  // Per step: time in seconds, camera zoom and the point it zooms toward (as % of the screen).
  var STEPS = {
    1: { time: 3, zoom: 1.6, ox: '8%', oy: '46%' },
    2: { time: 9, zoom: 1.8, ox: '50%', oy: '40%' },
    3: { time: 15, zoom: 1.6, ox: '96%', oy: '64%' },
    4: { time: 22, zoom: 1.4, ox: '75%', oy: '96%' },
  };

  function pad(n) {
    return String(n).padStart(2, '0');
  }

  function timecode(s) {
    return pad(Math.floor(s / 60)) + ':' + pad(Math.floor(s % 60)) + '.0';
  }

  function init(demo) {
    var readout = demo.querySelector('[data-zoom-readout]');
    var clock = demo.querySelector('[data-timecode]');
    var zoomToggle = demo.querySelector('[data-zoom-toggle]');
    var zoomLabel = demo.querySelector('[data-zoom-label]');
    var blurToggle = demo.querySelector('[data-blur-toggle]');
    var stepButtons = demo.querySelectorAll('[data-step-btn]');
    var viewButtons = demo.querySelectorAll('[data-view-btn]');

    function render() {
      var step = STEPS[demo.dataset.step];
      var zoomOn = demo.dataset.zoom === 'on';
      demo.style.setProperty('--z', String(step.zoom));
      demo.style.setProperty('--ox', step.ox);
      demo.style.setProperty('--oy', step.oy);
      demo.style.setProperty('--t-frac', String(step.time / DURATION));
      readout.textContent = (zoomOn ? step.zoom.toFixed(1) : '1.0') + '×';
      clock.textContent = timecode(step.time) + ' / ' + timecode(DURATION);
    }

    stepButtons.forEach(function (button) {
      button.addEventListener('click', function () {
        demo.dataset.step = button.dataset.stepBtn;
        stepButtons.forEach(function (b) {
          b.setAttribute('aria-pressed', String(b === button));
        });
        render();
      });
    });

    viewButtons.forEach(function (button) {
      button.addEventListener('click', function () {
        demo.dataset.view = button.dataset.viewBtn;
        viewButtons.forEach(function (b) {
          b.setAttribute('aria-pressed', String(b === button));
        });
      });
    });

    zoomToggle.addEventListener('click', function () {
      var on = demo.dataset.zoom !== 'on';
      demo.dataset.zoom = on ? 'on' : 'off';
      zoomToggle.setAttribute('aria-pressed', String(on));
      zoomLabel.textContent = 'Auto-zoom: ' + (on ? 'on' : 'off');
      render();
    });

    blurToggle.addEventListener('click', function () {
      var on = blurToggle.getAttribute('aria-checked') !== 'true';
      blurToggle.setAttribute('aria-checked', String(on));
      demo.dataset.blur = on ? 'on' : 'off';
    });

    render();
  }

  document.querySelectorAll('.demo').forEach(init);
})();
