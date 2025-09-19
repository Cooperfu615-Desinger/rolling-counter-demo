
(function () {
  // Config without numeric separators for broader compatibility
  var POS_LABELS = ["0.01","0.10","1","10","100","1,000","10,000","100,000","1,000,000","10,000,000","100,000,000"];
  var DEFAULT_INTERVALS = [30,100,300,800,1400,2200,3200,4400,6000,8000,12000];
  var MAX_CENTS = 99999999999; // 999,999,999.99 in cents

  var isRunning = true;
  var cents = 0;
  var intervals = DEFAULT_INTERVALS.slice();
  var stepPerTick = POS_LABELS.map(function (_, i) { return Math.pow(10, i); });
  var timers = [];

  // DOM
  var display = document.getElementById('display');
  var btnToggle = document.getElementById('toggle');
  var btnReset = document.getElementById('reset');
  var btnFast = document.getElementById('fast');
  var btnMedium = document.getElementById('medium');
  var btnSlow = document.getElementById('slow');
  var speedGrid = document.getElementById('speed-grid');
  var deltaGrid = document.getElementById('delta-grid');

  function clamp(n, min, max) { return Math.max(min, Math.min(max, n)); }

  function formatCents(val) {
    var dollars = Math.floor(val / 100);
    var fraction = Math.abs(val % 100).toString().padStart(2, '0');
    var s = dollars.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    return s.replace(/\.\d{2}$/, '.' + fraction);
  }

  function renderDisplay() {
    display.textContent = formatCents(cents);
  }

  function clearTimers() {
    for (var i = 0; i < timers.length; i++) {
      if (timers[i] !== undefined) clearInterval(timers[i]);
    }
    timers = [];
  }

  function startTimers() {
    clearTimers();
    if (!isRunning) return;
    intervals.forEach(function (ms, idx) {
      if (ms <= 0) return;
      var id = setInterval(function () {
        var next = cents + stepPerTick[idx];
        cents = (next > MAX_CENTS) ? (next - (MAX_CENTS + 1)) : next;
        renderDisplay();
      }, ms);
      timers[idx] = id;
    });
  }

  function buildControls() {
    // Speed inputs
    speedGrid.innerHTML = '';
    POS_LABELS.forEach(function (label, idx) {
      var wrap = document.createElement('div');
      var lab = document.createElement('div');
      lab.className = 'label';
      lab.textContent = '+ ' + label;
      var inp = document.createElement('input');
      inp.className = 'input';
      inp.type = 'number';
      inp.min = '0';
      inp.max = '60000';
      inp.step = '10';
      inp.value = String(intervals[idx]);
      inp.addEventListener('input', function (e) {
        var v = clamp(Math.floor(Number(e.target.value) || 0), 0, 60000);
        intervals[idx] = v;
        startTimers();
      });
      wrap.appendChild(lab);
      wrap.appendChild(inp);
      speedGrid.appendChild(wrap);
    });

    // Delta inputs
    deltaGrid.innerHTML = '';
    POS_LABELS.forEach(function (label, idx) {
      var wrap = document.createElement('div');
      var lab = document.createElement('div');
      lab.className = 'label';
      lab.textContent = 'Δ per tick for ' + label;
      var inp = document.createElement('input');
      inp.className = 'input';
      inp.type = 'number';
      inp.min = '1';
      inp.max = '100000000000';
      inp.step = '1';
      inp.value = String(stepPerTick[idx]);
      inp.addEventListener('input', function (e) {
        var v = Math.max(1, Math.floor(Number(e.target.value) || 1));
        stepPerTick[idx] = v;
        startTimers();
      });
      wrap.appendChild(lab);
      wrap.appendChild(inp);
      deltaGrid.appendChild(wrap);
    });
  }

  // Buttons
  btnToggle.addEventListener('click', function () {
    isRunning = !isRunning;
    btnToggle.textContent = isRunning ? 'Pause' : 'Start';
    startTimers();
  });
  btnReset.addEventListener('click', function () {
    cents = 0;
    renderDisplay();
  });
  function setPreset(scale) {
    intervals = DEFAULT_INTERVALS.map(function (v) { return Math.round(v * scale); });
    buildControls();
    startTimers();
  }
  btnFast.addEventListener('click', function () { setPreset(0.6); });
  btnMedium.addEventListener('click', function () { setPreset(1.0); });
  btnSlow.addEventListener('click', function () { setPreset(1.6); });

  // Init
  renderDisplay();
  buildControls();
  startTimers();
})();
