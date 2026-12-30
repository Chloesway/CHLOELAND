/* REJOICE 찬양팀 2027 — practice.js v2.1 (연습실: 메트로놈·튜너·싱어 건반·코드표·드럼·코드 사전) */
(function () {
  'use strict';
  var A = window.RejoiceApp;
  if (!A) return;
  var esc = A.esc, toast = A.toast, lsGet = A.lsGet, lsSet = A.lsSet, openSheet = A.openSheet, closeSheet = A.closeSheet;

  var K_PRAC = A.K.practice || 'rejoice.v2.practice';
  var S = lsGet(K_PRAC, null) || {};
  function def(k, v) { if (S[k] === undefined || S[k] === null) S[k] = v; }
  def('bpm', 90); def('beats', 4); def('drumBpm', 80); def('drumPat', 'basic');
  def('singerKey', 'C'); def('singerScale', 'major'); def('singerMode', 'single');
  def('inst', 'guitar'); def('fkey', 'C'); def('scale', 'major'); def('tuneInst', 'guitar');
  def('onboarded', false);
  function save() { lsSet(K_PRAC, S); }

  var PV = 'menu';

  /* ───────────────────────── audio core ───────────────────────── */
  var AC = null, master = null;
  function getAC() {
    try {
      if (!AC) {
        var C = window.AudioContext || window.webkitAudioContext;
        if (!C) return null;
        AC = new C();
        master = AC.createGain();
        master.gain.value = 0.9;
        master.connect(AC.destination);
      }
      if (AC.state === 'suspended') { try { AC.resume(); } catch (e) {} }
      return AC;
    } catch (e) { return null; }
  }
  function unlock() {
    var ac = getAC();
    if (!ac) return null;
    try {
      var b = ac.createBuffer(1, 1, 22050);
      var s = ac.createBufferSource(); s.buffer = b; s.connect(ac.destination); s.start(0);
    } catch (e) {}
    return ac;
  }

  /* ───────────────────────── shared ───────────────────────── */
  var NOTE_NAMES = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];
  var KEYS = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];
  function noteName(midi) { return NOTE_NAMES[((midi % 12) + 12) % 12] + (Math.floor(midi / 12) - 1); }
  function midiFreq(m) { return 440 * Math.pow(2, (m - 69) / 12); }

  function pracHead(title, kicker) {
    return '<div class="prac-head">' +
      '<button class="icon-btn" type="button" data-pact="back" aria-label="연습실로 돌아가기"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5.5 8.5 12l6.6 6.5"/></svg></button>' +
      '<div class="prac-head-t"><span>' + (kicker || 'PRACTICE') + '</span><b>' + title + '</b></div>' +
      '<button class="icon-btn help-btn" type="button" data-pact="help" aria-label="도움말">?</button>' +
    '</div>';
  }

  var HELP = {
    menu: ['연습실', ['① 위쪽 메트로놈·튜너는 모든 파트가 함께 써요.', '② 아래 카드에서 파트별 도구를 열어요.', '③ 각 화면 오른쪽 위 ?를 누르면 사용법이 다시 나와요.']],
    metronome: ['메트로놈', ['① 시작을 누르면 박자가 울려요. 소리는 폰 음량을 올려 주세요.', '② −/+ · 슬라이더로 BPM을, TAP을 네 번 두드려 박자를 맞춰요.', '③ 2/3/4/6박을 고르고 첫 박(강박)이 큰 점이에요.']],
    tuner: ['튜너', ['① 조용한 곳에서 「마이크 켜기」를 누르고 줄을 하나씩 튕겨요.', '② 바늘이 가운데(초록)에 오면 정확해요 — 낮으면 조이고 높으면 풀어요.', '③ 마이크를 못 쓰면 아래 기타·베이스 기준음을 듣고 맞춰요.']],
    singer: ['싱어 연습실', ['① 건반을 누르면 소리가 나요. C4 ~ F5.', '② 3도·5도 화음을 고르면 고른 키의 음계에 맞는 화음이 같이 울려요.', '③ 먼저 키(장조/단조)를 고르고 내 파트 음을 찾아 보세요.']],
    fretboard: ['기타 · 베이스 코드표', ['① 키와 스케일을 고르면 지판에 그 스케일의 음이 찍혀요.', '② 금색 점이 으뜸음(Key), 눌러서 소리를 확인할 수 있어요.', '③ 아래 코드표에서 그 키의 기본 3화음(I~vii)을 같이 봐요.']],
    drums: ['드럼 리듬 연습실', ['① 패턴과 BPM을 고르고 「시작」을 누르면 리듬이 반복돼요.', '② 스네어 왼손/오른손 패드를 두드려 필인을 연습해요.', '③ 깜빡이는 칸이 지금 치는 박자예요.']],
    code: ['코드 진행 사전', ['① 분위기 칩을 눌러 그 순간에 맞는 진행만 골라요.', '② C키·G키 두 줄 중 손에 맞는 키로 따라 쳐요.', '③ 로마숫자(도수)로 외우면 어떤 키에서도 그대로 써요.']]
  };
  function openHelp(view) {
    var h = HELP[view] || HELP.menu;
    var html = '<div class="help-box"><div class="help-t">' + h[0] + ' 사용법</div>' +
      h[1].map(function (l) { return '<div class="help-l">' + l + '</div>'; }).join('') + '</div>' +
      '<div class="sheet-acts"><button class="btn gold" type="button" id="helpOk">알겠어요</button></div>';
    openSheet('도움말', html, function (body) { body.querySelector('#helpOk').addEventListener('click', closeSheet); });
  }

  /* ───────────────────────── state (runners) ───────────────────────── */
  var metro = { on: false, next: 0, beat: 0, curBeat: -1, timer: null, queue: [], raf: 0 };
  var drum = { on: false, next: 0, step: 0, timer: null, raf: 0 };
  var tune = { on: false, stream: null, source: null, analyser: null, buf: null, raf: 0, lastFreq: 0, lastT: 0 };
  var toneNodes = [];

  function stopToneNodes() {
    toneNodes.forEach(function (n) { try { n.stop(0); } catch (e) {} });
    toneNodes = [];
  }
  function stopMetro() {
    metro.on = false;
    if (metro.timer) { clearInterval(metro.timer); metro.timer = null; }
    if (metro.raf) { cancelAnimationFrame(metro.raf); metro.raf = 0; }
    metro.queue = [];
    metro.curBeat = -1;
    var btn = document.getElementById('mToggle');
    if (btn) btn.textContent = '▶ 시작';
    var wrap = document.getElementById('metroWrap');
    if (wrap) wrap.classList.remove('running');
    highlightBeat(-1);
  }
  function stopDrums() {
    drum.on = false;
    if (drum.timer) { clearInterval(drum.timer); drum.timer = null; }
    if (drum.raf) { cancelAnimationFrame(drum.raf); drum.raf = 0; }
    var btn = document.getElementById('dToggle');
    if (btn) btn.textContent = '▶ 시작';
    var grid = document.getElementById('drumGrid');
    if (grid) grid.querySelectorAll('.dcell.cur').forEach(function (c) { c.classList.remove('cur'); });
  }
  function stopTuner() {
    tune.on = false;
    if (tune.raf) { cancelAnimationFrame(tune.raf); tune.raf = 0; }
    try { if (tune.stream) tune.stream.getTracks().forEach(function (t) { t.stop(); }); } catch (e) {}
    try { if (tune.source) tune.source.disconnect(); } catch (e) {}
    tune.stream = null; tune.source = null; tune.analyser = null;
    var tb = document.getElementById('tuneBtn');
    if (tb) tb.textContent = '🎤 마이크 켜기';
  }
  function stopAllAudio() {
    stopMetro(); stopDrums(); stopTuner(); stopToneNodes();
  }

  /* ───────────────────────── METRONOME ───────────────────────── */
  function clickSound(t, accent) {
    var ac = getAC(); if (!ac) return;
    var o = ac.createOscillator(), g = ac.createGain();
    o.type = 'square';
    o.frequency.setValueAtTime(accent ? 1500 : 950, t);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(accent ? 0.5 : 0.28, t + 0.002);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.055);
    o.connect(g); g.connect(master || ac.destination);
    o.start(t); o.stop(t + 0.08);
  }
  function metroTick() {
    var ac = getAC(); if (!ac || !metro.on) return;
    var look = ac.currentTime + 0.12;
    var guard = 0;
    while (metro.next < look && guard < 8) {
      clickSound(metro.next, metro.beat === 0);
      metro.queue.push({ t: metro.next, b: metro.beat });
      metro.next += 60 / S.bpm;
      metro.beat = (metro.beat + 1) % S.beats;
      guard++;
    }
  }
  function metroLoop() {
    if (!metro.on) return;
    var ac = getAC(); var now = ac ? ac.currentTime : 0;
    for (var i = 0; i < metro.queue.length; i++) {
      var q = metro.queue[i];
      if (!q.fired && q.t <= now + 0.01) { q.fired = true; metro.curBeat = q.b; }
    }
    while (metro.queue.length && metro.queue[0].t < now - 0.4) metro.queue.shift();
    highlightBeat(metro.curBeat);
    metro.raf = requestAnimationFrame(metroLoop);
  }
  function highlightBeat(idx) {
    var dots = document.querySelectorAll('#mDots .mdot');
    for (var i = 0; i < dots.length; i++) dots[i].classList.toggle('on', i === idx);
  }
  function metroStart() {
    var ac = unlock(); if (!ac) { toast('이 기기에서는 소리를 낼 수 없어요'); return; }
    metro.on = true; metro.beat = 0; metro.curBeat = -1; metro.queue = [];
    metro.next = ac.currentTime + 0.12;
    if (metro.timer) clearInterval(metro.timer);
    metro.timer = setInterval(metroTick, 25);
    metroTick();
    metro.raf = requestAnimationFrame(metroLoop);
    var btn = document.getElementById('mToggle');
    if (btn) btn.textContent = '⏸ 정지';
    var wrap = document.getElementById('metroWrap');
    if (wrap) wrap.classList.add('running');
  }

  var tapTimes = [];
  function metroTap() {
    var now = (window.performance && performance.now) ? performance.now() : Date.now();
    if (tapTimes.length && now - tapTimes[tapTimes.length - 1] > 2000) tapTimes = [];
    tapTimes.push(now);
    if (tapTimes.length > 5) tapTimes.shift();
    if (tapTimes.length >= 2) {
      var sum = 0;
      for (var i = 1; i < tapTimes.length; i++) sum += tapTimes[i] - tapTimes[i - 1];
      var avg = sum / (tapTimes.length - 1);
      var bpm = Math.max(40, Math.min(220, Math.round(60000 / avg)));
      setBpm(bpm);
    }
    var tb = document.getElementById('mTap');
    if (tb) { tb.classList.add('tap'); setTimeout(function () { tb.classList.remove('tap'); }, 120); }
  }
  function setBpm(v) {
    S.bpm = Math.max(40, Math.min(220, Math.round(v)));
    save();
    var el = document.getElementById('mBpm'); if (el) el.textContent = S.bpm;
    var rg = document.getElementById('mRange'); if (rg && Number(rg.value) !== S.bpm) rg.value = S.bpm;
    var mini = document.getElementById('pracBpm'); if (mini) mini.textContent = S.bpm;
  }
  function setBeats(n) {
    S.beats = n; save();
    // re-render dots
    var cont = document.getElementById('mDots');
    if (cont) {
      var html = '';
      for (var i = 0; i < n; i++) html += '<span class="mdot' + (i === 0 ? ' strong' : '') + '"></span>';
      cont.innerHTML = html;
    }
    var chips = document.querySelectorAll('#mBeats [data-n]');
    for (var j = 0; j < chips.length; j++) chips[j].classList.toggle('on', Number(chips[j].dataset.n) === n);
    if (metro.on) { metro.beat = 0; metro.curBeat = -1; metro.queue = []; }
  }

  function metroHtml() {
    var dots = '';
    for (var i = 0; i < S.beats; i++) dots += '<span class="mdot' + (i === 0 ? ' strong' : '') + '"></span>';
    var beatChips = [2, 3, 4, 6].map(function (n) {
      return '<button type="button" class="tog' + (S.beats === n ? ' on' : '') + '" data-pact="m-beats" data-n="' + n + '">' + n + '박</button>';
    }).join('');
    return '<div class="prac-view" id="pracView">' + pracHead('메트로놈', 'METRONOME') +
      '<div class="pad">' +
        '<div class="metro-card" id="metroWrap">' +
          '<div class="metro-bpm"><span id="mBpm">' + S.bpm + '</span><small>BPM</small></div>' +
          '<input class="range" id="mRange" type="range" min="40" max="220" step="1" value="' + S.bpm + '" aria-label="BPM 조절">' +
          '<div class="range-ends"><span>40</span><span>220</span></div>' +
          '<div class="metro-row">' +
            '<button type="button" class="btn ghost" data-pact="m-minus" aria-label="BPM 줄이기">−</button>' +
            '<button type="button" class="btn ghost" data-pact="m-plus" aria-label="BPM 늘리기">+</button>' +
            '<button type="button" class="btn soft" id="mTap" data-pact="m-tap">TAP 템포</button>' +
          '</div>' +
          '<div class="tog-row" style="margin-top:12px">' + beatChips + '</div>' +
          '<div class="mbeats" id="mDots">' + dots + '</div>' +
          '<button type="button" class="btn gold block big" id="mToggle" data-pact="m-toggle">▶ 시작</button>' +
        '</div>' +
        '<div class="prac-tip">' + '<b>1줄 힌트</b> 시작을 누르고 첫 박(큰 점)에 첫 음을 맞춰 보세요. TAP을 네 번 두드리면 박자가 맞아요.</div>' +
        '<div class="sec"><div class="sh"><div><div class="sh-k">QUICK BPM</div><div class="sh-t">자주 쓰는 빠르기</div></div></div>' +
          '<div class="tog-row">' + [60, 72, 80, 90, 100, 120, 140].map(function (b) {
            return '<button type="button" class="tog' + (S.bpm === b ? ' on' : '') + '" data-pact="m-preset" data-bpm="' + b + '">' + b + '</button>';
          }).join('') + '</div>' +
        '</div>' +
      '</div></div>';
  }

  /* ───────────────────────── TUNER ───────────────────────── */
  var REF_TONES = {
    guitar: [
      { name: '6번 E', f: 82.41 }, { name: '5번 A', f: 110.00 }, { name: '4번 D', f: 146.83 },
      { name: '3번 G', f: 196.00 }, { name: '2번 B', f: 246.94 }, { name: '1번 E', f: 329.63 }
    ],
    bass: [
      { name: '4번 E', f: 41.20 }, { name: '3번 A', f: 55.00 }, { name: '2번 D', f: 73.42 }, { name: '1번 G', f: 98.00 }
    ]
  };
  function playRef(freq, dur) {
    var ac = unlock(); if (!ac) return;
    stopToneNodes();
    var t = ac.currentTime + 0.02;
    var o1 = ac.createOscillator(); o1.type = 'triangle'; o1.frequency.value = freq;
    var g1 = ac.createGain();
    g1.gain.setValueAtTime(0.0001, t);
    g1.gain.exponentialRampToValueAtTime(0.42, t + 0.02);
    g1.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o1.connect(g1); g1.connect(master || ac.destination);
    o1.start(t); o1.stop(t + dur + 0.05);
    toneNodes.push(o1);
    // 2nd harmonic so low strings are audible on a phone speaker
    var o2 = ac.createOscillator(); o2.type = 'sine'; o2.frequency.value = freq * 2;
    var g2 = ac.createGain();
    g2.gain.setValueAtTime(0.0001, t);
    g2.gain.exponentialRampToValueAtTime(freq < 120 ? 0.22 : 0.08, t + 0.02);
    g2.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o2.connect(g2); g2.connect(master || ac.destination);
    o2.start(t); o2.stop(t + dur + 0.05);
    toneNodes.push(o2);
  }
  function autoCorrelate(buf, sampleRate) {
    var SIZE = buf.length, rms = 0, i;
    for (i = 0; i < SIZE; i++) rms += buf[i] * buf[i];
    rms = Math.sqrt(rms / SIZE);
    if (rms < 0.012) return -1;
    var r1 = 0, r2 = SIZE - 1, thres = 0.2;
    for (i = 0; i < SIZE / 2; i++) if (Math.abs(buf[i]) < thres) { r1 = i; break; }
    for (i = 1; i < SIZE / 2; i++) if (Math.abs(buf[SIZE - i]) < thres) { r2 = SIZE - i; break; }
    var sub = buf.slice(r1, r2); SIZE = sub.length;
    if (SIZE < 128) return -1;
    var c = new Float32Array(SIZE);
    for (i = 0; i < SIZE; i++) {
      var sum = 0;
      for (var j = 0; j < SIZE - i; j++) sum += sub[j] * sub[j + i];
      c[i] = sum;
    }
    var d = 0;
    while (d < SIZE - 1 && c[d] > c[d + 1]) d++;
    var maxval = -1, maxpos = -1;
    for (i = d; i < SIZE; i++) { if (c[i] > maxval) { maxval = c[i]; maxpos = i; } }
    var T0 = maxpos;
    if (T0 > 0 && T0 < SIZE - 1) {
      var x1 = c[T0 - 1], x2 = c[T0], x3 = c[T0 + 1];
      var a = (x1 + x3 - 2 * x2) / 2, b = (x3 - x1) / 2;
      if (a) T0 = T0 - b / (2 * a);
    }
    if (T0 <= 0) return -1;
    var f = sampleRate / T0;
    if (f < 35 || f > 1500) return -1;
    return f;
  }
  function tuneLoop() {
    if (!tune.on || !tune.analyser) return;
    tune.analyser.getFloatTimeDomainData(tune.buf);
    var f = -1;
    try { f = autoCorrelate(tune.buf, AC.sampleRate); } catch (e) { f = -1; }
    if (f > 0) { tune.lastFreq = f; tune.lastT = performance.now(); }
    var fresh = tune.lastFreq > 0 && (performance.now() - tune.lastT) < 1200;
    updateTunerDisplay(fresh ? tune.lastFreq : 0);
    tune.raf = requestAnimationFrame(tuneLoop);
  }
  function updateTunerDisplay(freq) {
    var noteEl = document.getElementById('tuneNote');
    var centsEl = document.getElementById('tuneCents');
    var needle = document.getElementById('tuneNeedle');
    var status = document.getElementById('tuneStatus');
    if (!noteEl) return;
    if (!freq) {
      noteEl.textContent = '—';
      noteEl.className = 'tuner-note';
      if (centsEl) centsEl.textContent = '0¢';
      if (needle) needle.style.left = '50%';
      return;
    }
    var midi = 69 + 12 * Math.log2(freq / 440);
    var nearest = Math.round(midi);
    var cents = Math.round((midi - nearest) * 100);
    noteEl.textContent = noteName(nearest);
    noteEl.className = 'tuner-note' + (Math.abs(cents) <= 5 ? ' ok' : '');
    if (centsEl) centsEl.textContent = (cents > 0 ? '+' : '') + cents + '¢';
    if (needle) needle.style.left = (50 + Math.max(-50, Math.min(50, cents))) + '%';
    if (status) {
      if (Math.abs(cents) <= 5) status.textContent = '정확해요 ✓ 가운데에 왔어요';
      else if (cents < 0) status.textContent = '조금 낮아요 — 줄을 조금 조여 보세요';
      else status.textContent = '조금 높아요 — 줄을 조금 풀어 보세요';
    }
  }
  function startTuner() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      toast('이 브라우저에서는 마이크를 쓸 수 없어요 — 기준음을 사용해 주세요');
      return;
    }
    var ac = unlock(); if (!ac) return;
    navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } })
      .then(function (stream) {
        tune.stream = stream;
        tune.source = ac.createMediaStreamSource(stream);
        tune.analyser = ac.createAnalyser();
        tune.analyser.fftSize = 4096;
        tune.source.connect(tune.analyser);
        tune.buf = new Float32Array(tune.analyser.fftSize);
        tune.on = true; tune.lastFreq = 0; tune.lastT = 0;
        var status = document.getElementById('tuneStatus');
        if (status) status.textContent = '듣고 있어요 — 줄을 하나씩 천천히 튕겨 보세요';
        var tb = document.getElementById('tuneBtn');
        if (tb) tb.textContent = '⏹ 마이크 끄기';
        tuneLoop();
      }, function () {
        var status = document.getElementById('tuneStatus');
        if (status) status.textContent = '마이크 권한이 없어요 — 아래 기타·베이스 기준음으로 맞춰 보세요';
        toast('마이크 권한이 필요해요 — 기준음 모드로 쓸 수 있어요');
      });
  }
  function tunerHtml() {
    var inst = S.tuneInst === 'bass' ? 'bass' : 'guitar';
    var refs = REF_TONES[inst].map(function (r) {
      return '<button type="button" class="ref-btn" data-pact="ref-play" data-f="' + r.f + '"><b>' + r.name + '</b><small>' + r.f.toFixed(0) + 'Hz</small></button>';
    }).join('');
    return '<div class="prac-view" id="pracView">' + pracHead('튜너', 'TUNER') +
      '<div class="pad">' +
        '<div class="tuner-card">' +
          '<div class="tuner-note" id="tuneNote">—</div>' +
          '<div class="tuner-cents" id="tuneCents">0¢</div>' +
          '<div class="tuner-bar" aria-hidden="true">' +
            '<div class="tb-zone"></div>' +
            '<div class="tb-center"></div>' +
            '<div class="tb-needle" id="tuneNeedle"></div>' +
          '</div>' +
          '<div class="tb-labels"><span>낮음 −50</span><span>정확</span><span>+50 높음</span></div>' +
          '<div class="tuner-status" id="tuneStatus">마이크를 켜고 조용한 곳에서 줄을 하나씩 튕겨 보세요</div>' +
          '<button type="button" class="btn gold block big" id="tuneBtn" data-pact="tune-toggle">🎤 마이크 켜기</button>' +
        '</div>' +
        '<div class="card" style="margin-top:12px">' +
          '<div class="row-between"><b class="card-t">기준음 듣기</b>' +
            '<div class="tog-row" style="margin:0">' +
              '<button type="button" class="tog' + (inst === 'guitar' ? ' on' : '') + '" data-pact="tune-inst" data-inst="guitar">기타</button>' +
              '<button type="button" class="tog' + (inst === 'bass' ? ' on' : '') + '" data-pact="tune-inst" data-inst="bass">베이스</button>' +
            '</div></div>' +
          '<div class="ref-grid">' + refs + '</div>' +
          '<p class="tiny muted" style="margin:8px 0 0">버튼을 누르면 그 줄의 기준음이 울려요. 2초 정도 길게 들려요.</p>' +
        '</div>' +
        '<div class="prac-tip"><b>1줄 힌트</b> 바늘이 가운데(초록)에 오면 정확! 낮으면 줄을 조이고, 높으면 풀어요.</div>' +
      '</div></div>';
  }

  /* ───────────────────────── SINGER KEYBOARD ───────────────────────── */
  var SCALES = { major: [0, 2, 4, 5, 7, 9, 11], minor: [0, 2, 3, 5, 7, 8, 10] };
  function scalePcs(rootName, mode) {
    var r = KEYS.indexOf(rootName); if (r < 0) r = 0;
    return SCALES[mode].map(function (x) { return (r + x) % 12; });
  }
  function chordNotesFor(midi, rootName, mode) {
    if (S.singerMode === 'single') return [midi];
    var pcs = scalePcs(rootName, mode);
    var pc = ((midi % 12) + 12) % 12;
    var idx = pcs.indexOf(pc);
    if (idx < 0) {
      // chromatic note → use plain interval from that note
      return S.singerMode === 'third' ? [midi, midi + 4] : [midi, midi + 7];
    }
    var steps = S.singerMode === 'third' ? 2 : 4;
    var tgt = pcs[(idx + steps) % pcs.length];
    var diff = ((tgt - pc) % 12 + 12) % 12;
    if (diff === 0) diff = 12;
    return [midi, midi + diff];
  }
  function playPiano(midi, when, dur) {
    var ac = getAC(); if (!ac) return;
    var t = when || ac.currentTime + 0.01;
    var f = midiFreq(midi);
    var o1 = ac.createOscillator(); o1.type = 'triangle'; o1.frequency.value = f;
    var o2 = ac.createOscillator(); o2.type = 'sine'; o2.frequency.value = f * 2;
    var g = ac.createGain(), g2 = ac.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.34, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    g2.gain.setValueAtTime(0.0001, t);
    g2.gain.exponentialRampToValueAtTime(0.09, t + 0.012);
    g2.gain.exponentialRampToValueAtTime(0.0001, t + dur * 0.7);
    o1.connect(g); g.connect(master || ac.destination);
    o2.connect(g2); g2.connect(master || ac.destination);
    o1.start(t); o2.start(t); o1.stop(t + dur + 0.05); o2.stop(t + dur + 0.05);
  }
  function singerKeyHtml() {
    var ks = KEYS.map(function (k) { return '<button type="button" class="kchip' + (S.singerKey === k ? ' on' : '') + '" data-pact="singer-key" data-k="' + k + '">' + k + '</button>'; }).join('');
    return '<div class="kchips" id="singerKeys">' + ks + '</div>' +
      '<div class="tog-row" style="margin-top:8px">' +
        '<button type="button" class="tog' + (S.singerScale === 'major' ? ' on' : '') + '" data-pact="singer-scale" data-mode="major">장조</button>' +
        '<button type="button" class="tog' + (S.singerScale === 'minor' ? ' on' : '') + '" data-pact="singer-scale" data-mode="minor">단조</button>' +
      '</div>';
  }
  function keyboardHtml() {
    // C4(60) ~ F5(77)
    var whites = [0, 2, 4, 5, 7, 9, 11];
    var html = '<div class="kb" id="kb">';
    var whiteCount = 0, whitesArr = [];
    for (var m = 60; m <= 77; m++) {
      var pc = m % 12;
      if (whites.indexOf(pc) !== -1) { whitesArr.push(m); whiteCount++; }
    }
    var whiteW = 100 / whitesArr.length;
    var whiteHtml = whitesArr.map(function (m) {
      var nm = noteName(m);
      return '<button type="button" class="wkey" data-pact="kb-key" data-midi="' + m + '" aria-label="' + nm + '"><span>' + nm.replace(/\d/, '') + '</span></button>';
    }).join('');
    var blacksArr = [];
    for (var m2 = 60; m2 <= 77; m2++) {
      var pc2 = m2 % 12;
      if (whites.indexOf(pc2) === -1) blacksArr.push(m2);
    }
    var blackHtml = blacksArr.map(function (m) {
      // count white keys before this midi
      var wb = 0;
      for (var k = 60; k < m; k++) if (whites.indexOf(k % 12) !== -1) wb++;
      var leftPct = wb * whiteW - whiteW * 0.32;
      return '<button type="button" class="bkey" style="left:' + leftPct + '%;width:' + (whiteW * 0.64) + '%" data-pact="kb-key" data-midi="' + m + '" aria-label="' + noteName(m) + '"></button>';
    }).join('');
    html += whiteHtml + blackHtml + '</div>';
    return html;
  }
  function singerHtml() {
    var modes = [['single', '단음'], ['third', '3도 화음'], ['fifth', '5도 화음']].map(function (x) {
      return '<button type="button" class="tog' + (S.singerMode === x[0] ? ' on' : '') + '" data-pact="singer-mode" data-mode="' + x[0] + '">' + x[1] + '</button>';
    }).join('');
    return '<div class="prac-view" id="pracView">' + pracHead('싱어 연습실', 'SINGER') +
      '<div class="pad">' +
        '<div class="card" style="padding:13px">' +
          '<div class="row-between"><b class="card-t">키</b><span class="tiny muted">C4 ~ F5</span></div>' +
          singerKeyHtml() +
        '</div>' +
        '<div class="tog-row" style="margin-top:10px" id="singerModes">' + modes + '</div>' +
        '<div class="kb-wrap">' + keyboardHtml() + '</div>' +
        '<div class="singer-read" id="singerRead">건반을 눌러 보세요</div>' +
        '<div class="prac-tip"><b>1줄 힌트</b> 3도·5도 화음을 고르면 고른 키의 음계에 맞는 화음이 같이 울려요.</div>' +
      '</div></div>';
  }

  /* ───────────────────────── FRETBOARD ───────────────────────── */
  var GUITAR_TUNING = [64, 59, 55, 50, 45, 40]; // high E → low E (display top to bottom)
  var BASS_TUNING = [43, 38, 33, 28];
  var SCALE_TYPES = [
    ['major', '메이저 스케일', [0, 2, 4, 5, 7, 9, 11]],
    ['minor', '마이너 스케일', [0, 2, 3, 5, 7, 8, 10]],
    ['maj-pent', '메이저 펜타토닉', [0, 2, 4, 7, 9]],
    ['min-pent', '마이너 펜타토닉', [0, 3, 5, 7, 10]]
  ];
  function scaleDef(id) {
    for (var i = 0; i < SCALE_TYPES.length; i++) if (SCALE_TYPES[i][0] === id) return SCALE_TYPES[i];
    return SCALE_TYPES[0];
  }
  function fretboardHtml() {
    var inst = S.inst === 'bass' ? 'bass' : 'guitar';
    var tuning = inst === 'bass' ? BASS_TUNING : GUITAR_TUNING;
    var sd = scaleDef(S.scale);
    var root = KEYS.indexOf(S.fkey); if (root < 0) root = 0;
    var pcs = sd[2].map(function (x) { return (root + x) % 12; });
    var keyChips = KEYS.map(function (k) { return '<button type="button" class="kchip' + (S.fkey === k ? ' on' : '') + '" data-pact="fret-key" data-k="' + k + '">' + k + '</button>'; }).join('');
    var scaleChips = SCALE_TYPES.map(function (x) {
      return '<button type="button" class="tog' + (S.scale === x[0] ? ' on' : '') + '" data-pact="fret-scale" data-sc="' + x[0] + '">' + x[1] + '</button>';
    }).join('');
    // fretboard
    var head = '<div class="fb-row fb-head"><span class="fb-str"></span>';
    for (var f = 0; f <= 12; f++) head += '<span class="fb-fret">' + f + '</span>';
    head += '</div>';
    var rows = tuning.map(function (openMidi, si) {
      var label = noteName(openMidi).replace(/\d/, '');
      var cells = '';
      for (var f2 = 0; f2 <= 12; f2++) {
        var m = openMidi + f2;
        var pc = m % 12;
        if (pcs.indexOf(pc) !== -1) {
          var isRoot = pc === root;
          cells += '<button type="button" class="fb-cell' + (isRoot ? ' root' : '') + '" data-pact="fb-note" data-midi="' + m + '" aria-label="' + noteName(m) + '"><i>' + NOTE_NAMES[pc].replace('b', '♭') + '</i></button>';
        } else {
          cells += '<span class="fb-cell empty"></span>';
        }
      }
      return '<div class="fb-row"><span class="fb-str">' + label + '</span>' + cells + '</div>';
    }).join('');
    // chord summary
    var chordInfo = '';
    if (S.scale === 'major' || S.scale === 'minor') {
      var majorQ = ['', 'm', 'm', '', '', 'm', 'dim'];
      var majorR = ['I', 'ii', 'iii', 'IV', 'V', 'vi', 'vii°'];
      var minorQ = ['m', 'dim', '', 'm', 'm', '', ''];
      var minorR = ['i', 'ii°', 'III', 'iv', 'v', 'VI', 'VII'];
      var offs = S.scale === 'major' ? SCALES.major : SCALES.minor;
      var q = S.scale === 'major' ? majorQ : minorQ;
      var rr = S.scale === 'major' ? majorR : minorR;
      var chips = offs.map(function (o, i) {
        var nm = NOTE_NAMES[(root + o) % 12] + q[i];
        return '<span class="chord-chip"><em>' + rr[i] + '</em>' + nm + '</span>';
      }).join('');
      chordInfo = '<div class="card" style="padding:13px;margin-top:12px"><div class="row-between"><b class="card-t">' + S.fkey + ' ' + (S.scale === 'major' ? '장조' : '단조') + ' 기본 3화음</b><span class="tiny muted">도수 → 코드</span></div><div class="chord-chips">' + chips + '</div></div>';
    }
    var scaleNotes = pcs.map(function (p) { return NOTE_NAMES[p]; }).join('  ');
    return '<div class="prac-view" id="pracView">' + pracHead('기타 · 베이스 코드표', 'FRETBOARD') +
      '<div class="pad">' +
        '<div class="card" style="padding:13px">' +
          '<div class="row-between"><b class="card-t">키</b>' +
            '<div class="tog-row" style="margin:0">' +
              '<button type="button" class="tog' + (inst === 'guitar' ? ' on' : '') + '" data-pact="fret-inst" data-inst="guitar">기타</button>' +
              '<button type="button" class="tog' + (inst === 'bass' ? ' on' : '') + '" data-pact="fret-inst" data-inst="bass">베이스</button>' +
            '</div></div>' +
          '<div class="kchips">' + keyChips + '</div>' +
          '<div class="tog-row" style="margin-top:10px">' + scaleChips + '</div>' +
        '</div>' +
        '<div class="fb-wrap">' +
          '<div class="fb-title"><span>' + S.fkey + ' ' + sd[1] + '</span><em>' + scaleNotes + '</em></div>' +
          '<div class="fb-board">' + head + rows + '</div>' +
          '<p class="tiny muted" style="margin:8px 0 0">금색 = 으뜸음(' + S.fkey + ') · 칸을 누르면 소리가 나요 · 0 = 개방현</p>' +
        '</div>' +
        chordInfo +
        '<div class="prac-tip"><b>1줄 힌트</b> 금색 점(으뜸음)에서 시작해 1·3·5음을 찾아 Pentatonic으로 올라가 보세요.</div>' +
      '</div></div>';
  }
  function playPluck(midi) {
    var ac = unlock(); if (!ac) return;
    var t = ac.currentTime + 0.01;
    var f = midiFreq(midi);
    var o = ac.createOscillator(); o.type = 'triangle'; o.frequency.value = f;
    var o2 = ac.createOscillator(); o2.type = 'sawtooth'; o2.frequency.value = f;
    var g = ac.createGain(), g2 = ac.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.4, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 1.2);
    g2.gain.setValueAtTime(0.0001, t);
    g2.gain.exponentialRampToValueAtTime(0.06, t + 0.008);
    g2.gain.exponentialRampToValueAtTime(0.0001, t + 0.5);
    o.connect(g); g.connect(master || ac.destination);
    o2.connect(g2); g2.connect(master || ac.destination);
    o.start(t); o2.start(t); o.stop(t + 1.25); o2.stop(t + 0.55);
  }

  /* ───────────────────────── DRUM PAD ───────────────────────── */
  var DRUM_PATTERNS = {
    basic: { name: '기초 패턴', kick: [0, 8], snare: [4, 12], hat: [0, 4, 8, 12] },
    hihat: { name: '하이햇', kick: [0, 8], snare: [4, 12], hat: [0, 2, 4, 6, 8, 10, 12, 14] },
    eight: { name: '8비트', kick: [0, 6, 8], snare: [4, 12], hat: [0, 2, 4, 6, 8, 10, 12, 14] },
    sixteen: { name: '16비트', kick: [0, 8, 10], snare: [4, 12], hat: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15] }
  };
  var noiseBuf = null;
  function getNoise(ac) {
    if (!noiseBuf) {
      noiseBuf = ac.createBuffer(1, Math.floor(ac.sampleRate * 0.3), ac.sampleRate);
      var d = noiseBuf.getChannelData(0);
      for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    return noiseBuf;
  }
  function sndKick(t) {
    var ac = getAC(); if (!ac) return;
    var o = ac.createOscillator(), g = ac.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(150, t);
    o.frequency.exponentialRampToValueAtTime(46, t + 0.12);
    g.gain.setValueAtTime(0.9, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.28);
    o.connect(g); g.connect(master || ac.destination);
    o.start(t); o.stop(t + 0.3);
  }
  function sndSnare(t) {
    var ac = getAC(); if (!ac) return;
    var s = ac.createBufferSource(); s.buffer = getNoise(ac);
    var f = ac.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = 1100;
    var g = ac.createGain();
    g.gain.setValueAtTime(0.65, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.17);
    s.connect(f); f.connect(g); g.connect(master || ac.destination);
    s.start(t); s.stop(t + 0.2);
    var o = ac.createOscillator(), og = ac.createGain();
    o.type = 'triangle'; o.frequency.setValueAtTime(190, t); o.frequency.exponentialRampToValueAtTime(140, t + 0.08);
    og.gain.setValueAtTime(0.28, t); og.gain.exponentialRampToValueAtTime(0.001, t + 0.1);
    o.connect(og); og.connect(master || ac.destination);
    o.start(t); o.stop(t + 0.12);
  }
  function sndHat(t) {
    var ac = getAC(); if (!ac) return;
    var s = ac.createBufferSource(); s.buffer = getNoise(ac);
    var f = ac.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = 7000;
    var g = ac.createGain();
    g.gain.setValueAtTime(0.3, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.045);
    s.connect(f); f.connect(g); g.connect(master || ac.destination);
    s.start(t); s.stop(t + 0.06);
  }
  function drumTick() {
    var ac = getAC(); if (!ac || !drum.on) return;
    var look = ac.currentTime + 0.12;
    var stepDur = 60 / S.drumBpm / 4;
    var pat = DRUM_PATTERNS[S.drumPat] || DRUM_PATTERNS.basic;
    var guard = 0;
    while (drum.next < look && guard < 8) {
      if (pat.kick.indexOf(drum.step) !== -1) sndKick(drum.next);
      if (pat.snare.indexOf(drum.step) !== -1) sndSnare(drum.next);
      if (pat.hat.indexOf(drum.step) !== -1) sndHat(drum.next);
      drum.next += stepDur;
      drum.step = (drum.step + 1) % 16;
      guard++;
    }
  }
  function drumLoop() {
    if (!drum.on) return;
    var ac = getAC();
    var elapsed = ac ? (ac.currentTime - drum.startT) : 0;
    var stepDur = 60 / S.drumBpm / 4;
    var cur = Math.floor(elapsed / stepDur) % 16;
    paintDrumCursor(cur);
    drum.raf = requestAnimationFrame(drumLoop);
  }
  function paintDrumCursor(cur) {
    var grid = document.getElementById('drumGrid');
    if (!grid) return;
    var cells = grid.querySelectorAll('.dcell');
    for (var i = 0; i < cells.length; i++) cells[i].classList.toggle('cur', Number(cells[i].dataset.step) === cur);
  }
  function drumStart() {
    var ac = unlock(); if (!ac) { toast('이 기기에서는 소리를 낼 수 없어요'); return; }
    drum.on = true; drum.step = 0; drum.startT = ac.currentTime + 0.1; drum.next = drum.startT;
    if (drum.timer) clearInterval(drum.timer);
    drum.timer = setInterval(drumTick, 25);
    drumTick();
    drum.raf = requestAnimationFrame(drumLoop);
    var btn = document.getElementById('dToggle');
    if (btn) btn.textContent = '⏸ 정지';
  }
  function drumGridHtml() {
    var pat = DRUM_PATTERNS[S.drumPat] || DRUM_PATTERNS.basic;
    var rows = [['hat', '하이햇'], ['snare', '스네어'], ['kick', '킥']];
    var html = '';
    rows.forEach(function (r) {
      html += '<div class="drow"><span class="dlabel">' + r[1] + '</span>';
      for (var i = 0; i < 16; i++) {
        var on = pat[r[0]].indexOf(i) !== -1;
        html += '<span class="dcell' + (on ? ' on' : '') + (i % 4 === 0 ? ' beat' : '') + '" data-step="' + i + '"></span>';
      }
      html += '</div>';
    });
    return html;
  }
  function drumsHtml() {
    var patChips = Object.keys(DRUM_PATTERNS).map(function (k) {
      return '<button type="button" class="tog' + (S.drumPat === k ? ' on' : '') + '" data-pact="drum-pat" data-pat="' + k + '">' + DRUM_PATTERNS[k].name + '</button>';
    }).join('');
    return '<div class="prac-view" id="pracView">' + pracHead('드럼 리듬 연습실', 'DRUMS') +
      '<div class="pad">' +
        '<div class="card" style="padding:13px">' +
          '<div class="tog-row">' + patChips + '</div>' +
          '<div class="drum-bpm-row"><button type="button" class="rbtn" data-pact="drum-bpm" data-dir="-1" aria-label="BPM 줄이기">−</button>' +
            '<div class="drum-bpm"><span id="dBpm">' + S.drumBpm + '</span><small>BPM</small></div>' +
            '<button type="button" class="rbtn" data-pact="drum-bpm" data-dir="1" aria-label="BPM 늘리기">+</button></div>' +
          '<input class="range" id="dRange" type="range" min="40" max="200" step="1" value="' + S.drumBpm + '" aria-label="드럼 BPM">' +
        '</div>' +
        '<div class="drum-grid" id="drumGrid">' + drumGridHtml() + '</div>' +
        '<button type="button" class="btn gold block big" id="dToggle" data-pact="d-toggle">▶ 시작</button>' +
        '<div class="pads">' +
          '<button type="button" class="pad-btn snare" data-pact="pad-snare"><b>스네어</b><span>왼손</span></button>' +
          '<button type="button" class="pad-btn snare" data-pact="pad-snare"><b>스네어</b><span>오른손</span></button>' +
          '<button type="button" class="pad-btn kick" data-pact="pad-kick"><b>킥</b><span>발</span></button>' +
        '</div>' +
        '<div class="prac-tip"><b>1줄 힌트</b> 패드를 두드려 보며 스네어가 들어가는 자리(노란 칸)를 몸으로 익혀 보세요.</div>' +
      '</div></div>';
  }

  /* ───────────────────────── MENU ───────────────────────── */
  function menuHtml() {
    var ob = S.onboarded ? '' :
      '<div class="prac-onboard" id="pracOnboard"><div><b>처음이세요?</b><span>카드를 눌러 도구를 열고, 각 화면 오른쪽 위 <b>?</b>를 누르면 3줄 사용법이 나와요.</span></div><button type="button" class="btn sm" data-pact="onboard-ok">알겠어요</button></div>';
    var tools = [
      { v: 'singer', t: '싱어 연습실', d: '건반 C4~F5 · 3도/5도 화음', ic: '🎹', cls: '' },
      { v: 'fretboard', t: '기타·베이스 코드표', d: '지판 · 12키 스케일·3화음', ic: '🎸', cls: '' },
      { v: 'drums', t: '드럼 리듬 연습실', d: '패턴 4종 · 스네어 패드', ic: '🥁', cls: '' },
      { v: 'code', t: '코드 진행 사전', d: '실전 진행 10 · C·G 키', ic: '🎵', cls: 'gold' }
    ];
    var grid = tools.map(function (t) {
      return '<button type="button" class="ptool' + (t.cls ? ' ' + t.cls : '') + '" data-pact="open" data-view="' + t.v + '">' +
        '<span class="ptool-ic" aria-hidden="true">' + t.ic + '</span>' +
        '<span class="ptool-t"><b>' + t.t + '</b><small>' + t.d + '</small></span></button>';
    }).join('');
    return '<div class="prac-view" id="pracView">' +
      '<div class="pad" style="padding-top:16px">' +
        '<div class="sh"><div><div class="sh-k">PRACTICE ROOM</div><div class="sh-t">연습실</div></div><div class="sh-r">합주 전 5분</div></div>' +
        ob +
        '<div class="prac-top">' +
          '<button type="button" class="pcard-big" data-pact="open" data-view="metronome">' +
            '<div class="pb-top"><span class="pb-ic">⏱️</span><span class="pb-k">METRONOME</span><span class="pb-go">열기 →</span></div>' +
            '<div class="pb-main"><b id="pracBpm">' + S.bpm + '</b><span>BPM · ' + S.beats + '박</span></div>' +
            '<small>시작을 누르면 박자가 울려요</small>' +
          '</button>' +
          '<button type="button" class="pcard-big tuner" data-pact="open" data-view="tuner">' +
            '<div class="pb-top"><span class="pb-ic">🎯</span><span class="pb-k">TUNER</span><span class="pb-go">열기 →</span></div>' +
            '<div class="pb-main"><b>A4</b><span>마이크 튜너</span></div>' +
            '<small>기타·베이스 기준음도 들어 있어요</small>' +
          '</button>' +
        '</div>' +
        '<div class="pgrid">' + grid + '</div>' +
        '<p class="prac-foot-note">소리는 폰 음량을 올려 주세요 · 화면을 나가면 자동으로 멈춰요</p>' +
      '</div></div>';
  }

  /* ───────────────────────── dispatch ───────────────────────── */
  function render() {
    var root = document.getElementById('tab-practice');
    if (!root) return;
    stopMetro(); stopDrums(); stopTuner(); stopToneNodes();
    var html;
    if (PV === 'metronome') html = metroHtml();
    else if (PV === 'tuner') html = tunerHtml();
    else if (PV === 'singer') html = singerHtml();
    else if (PV === 'fretboard') html = fretboardHtml();
    else if (PV === 'drums') html = drumsHtml();
    else if (PV === 'code') html = '<div class="prac-view" id="pracView">' + pracHead('코드 진행 사전', 'PLAYBOOK') + '<div id="pracCode" class="pad">' + A.renderCodeHtml() + '</div></div>';
    else html = menuHtml();
    root.innerHTML = html;
    if (PV === 'metronome' && metro.on) { /* stays stopped after render */ }
  }
  function open(view) {
    stopAllAudio();
    PV = view || 'menu';
    render();
    try { window.scrollTo(0, 0); } catch (e) {}
  }
  function destroy() {
    stopAllAudio();
  }

  /* ───────────────────────── events ───────────────────────── */
  /* v3.5 iOS 더블탭 확대 방지 — TAP 템포 · 드럼 패드는 pointerdown에서 바로 처리하고,
     바로 뒤따라오는 click은 중복으로 보고 무시한다 (키보드/보조기술의 click은 그대로 동작). */
  var FAST_ACTS = { 'm-tap': 1, 'pad-snare': 1, 'pad-kick': 1 };
  var lastPointerAct = { key: '', ts: 0 };
  function fireFastAct(el, act) {
    if (act === 'm-tap') { metroTap(); return; }
    var ac = unlock();
    if (act === 'pad-snare') { if (ac) sndSnare(ac.currentTime + 0.005); }
    else if (act === 'pad-kick') { if (ac) sndKick(ac.currentTime + 0.005); }
    el.classList.add('hit');
    setTimeout(function () { el.classList.remove('hit'); }, 110);
  }
  document.addEventListener('pointerdown', function (e) {
    var el = e.target && e.target.closest ? e.target.closest('[data-pact]') : null;
    if (!el) return;
    var act = el.dataset.pact;
    if (!FAST_ACTS[act]) return;
    var root = document.getElementById('tab-practice');
    if (root && root.hidden) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    lastPointerAct.key = act; lastPointerAct.ts = Date.now();
    fireFastAct(el, act);
  });
  document.addEventListener('dblclick', function (e) {
    var el = e.target && e.target.closest ? e.target.closest('[data-pact="m-tap"],[data-pact="pad-snare"],[data-pact="pad-kick"]') : null;
    if (el) e.preventDefault();
  }, { passive: false });

  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-pact]');
    if (!el) return;
    var root = document.getElementById('tab-practice');
    if (root && root.hidden) return;
    var act = el.dataset.pact, ac;
    if (FAST_ACTS[act] && lastPointerAct.key === act && (Date.now() - lastPointerAct.ts) < 450) {
      lastPointerAct.key = ''; lastPointerAct.ts = 0;
      e.preventDefault();
      return; /* pointerdown에서 이미 처리됨 — 중복 실행 방지 */
    }
    switch (act) {
      case 'onboard-ok': S.onboarded = true; save(); render(); break;
      case 'open': open(el.dataset.view); break;
      case 'back': stopAllAudio(); PV = 'menu'; render(); try { window.scrollTo(0, 0); } catch (err) {} break;
      case 'help': openHelp(PV); break;

      /* metronome */
      case 'm-toggle': if (metro.on) stopMetro(); else metroStart(); break;
      case 'm-minus': setBpm(S.bpm - 1); break;
      case 'm-plus': setBpm(S.bpm + 1); break;
      case 'm-tap': metroTap(); break;
      case 'm-beats': setBeats(Number(el.dataset.n)); break;
      case 'm-preset': setBpm(Number(el.dataset.bpm)); el.parentNode.querySelectorAll('.tog').forEach(function (x) { x.classList.toggle('on', x === el); }); break;

      /* tuner */
      case 'tune-toggle': if (tune.on) { stopTuner(); var st = document.getElementById('tuneStatus'); if (st) st.textContent = '마이크를 껐어요 — 아래 기준음으로도 맞출 수 있어요'; } else startTuner(); break;
      case 'tune-inst': S.tuneInst = el.dataset.inst; save(); render(); break;
      case 'ref-play': playRef(Number(el.dataset.f), 1.8); el.classList.add('playing'); setTimeout(function () { el.classList.remove('playing'); }, 400); break;

      /* singer */
      case 'singer-key': S.singerKey = el.dataset.k; save(); render(); break;
      case 'singer-scale': S.singerScale = el.dataset.mode; save(); render(); break;
      case 'singer-mode': S.singerMode = el.dataset.mode; save(); render(); break;
      case 'kb-key': {
        var midi = Number(el.dataset.midi);
        var notes = chordNotesFor(midi, S.singerKey, S.singerScale);
        notes.forEach(function (m, i) { playPiano(m, null, i === 0 ? 0.9 : 0.8); });
        var read = document.getElementById('singerRead');
        if (read) read.textContent = notes.map(noteName).join(' + ') + (notes.length > 1 ? ' (3도 화음)' : '') ;
        if (notes.length > 1) read.textContent = notes.map(noteName).join(' + ') + ' · ' + (S.singerMode === 'third' ? '3도 화음' : '5도 화음') + ' · ' + S.singerKey + (S.singerScale === 'major' ? ' 장조' : ' 단조');
        el.classList.add('hit'); setTimeout(function () { el.classList.remove('hit'); }, 150);
        break;
      }

      /* fretboard */
      case 'fret-key': S.fkey = el.dataset.k; save(); render(); break;
      case 'fret-scale': S.scale = el.dataset.sc; save(); render(); break;
      case 'fret-inst': S.inst = el.dataset.inst; save(); render(); break;
      case 'fb-note': playPluck(Number(el.dataset.midi)); el.classList.add('hit'); setTimeout(function () { el.classList.remove('hit'); }, 150); break;

      /* drums */
      case 'drum-pat': S.drumPat = el.dataset.pat; save(); stopDrums(); render(); break;
      case 'drum-bpm': {
        S.drumBpm = Math.max(40, Math.min(200, S.drumBpm + Number(el.dataset.dir))); save();
        var b = document.getElementById('dBpm'); if (b) b.textContent = S.drumBpm;
        var rg = document.getElementById('dRange'); if (rg) rg.value = S.drumBpm;
        break;
      }
      case 'd-toggle': if (drum.on) stopDrums(); else drumStart(); break;
      case 'pad-snare': ac = unlock(); if (ac) sndSnare(ac.currentTime + 0.005); el.classList.add('hit'); setTimeout(function () { el.classList.remove('hit'); }, 110); break;
      case 'pad-kick': ac = unlock(); if (ac) sndKick(ac.currentTime + 0.005); el.classList.add('hit'); setTimeout(function () { el.classList.remove('hit'); }, 110); break;
    }
  });

  document.addEventListener('input', function (e) {
    var t = e.target;
    if (!t) return;
    var root = document.getElementById('tab-practice');
    if (root && root.hidden) return;
    if (t.id === 'mRange') setBpm(Number(t.value));
    if (t.id === 'dRange') {
      S.drumBpm = Math.max(40, Math.min(200, Number(t.value))); save();
      var b = document.getElementById('dBpm'); if (b) b.textContent = S.drumBpm;
    }
  });

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) { stopAllAudio(); }
  });

  window.RejoicePractice = {
    render: function () { render(); },
    destroy: destroy,
    open: open,
    renderCode: function () { PV = 'code'; render(); },
    getView: function () { return PV; }
  };
})();
