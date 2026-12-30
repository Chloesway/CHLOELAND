/* REJOICE 찬양팀 2027 — app.js (vanilla JS, localStorage) */
(function () {
  'use strict';

  var APP_URL = 'https://chloesway.github.io/CHLOELAND/rejoice-worship-app/';
  var K = {
    notices: 'rejoice.v1.notices',
    settings: 'rejoice.v1.settings',
    conti: 'rejoice.v1.conti',
    parts: 'rejoice.v1.parts',
    sched: 'rejoice.v1.schedule',
    tee: 'rejoice.v1.tee',
    checks: 'rejoice.v1.checks',
    calc: 'rejoice.v1.calc',
    iosHint: 'rejoice.v1.iosHintDismissed'
  };

  /* ───────────────────────── helpers ───────────────────────── */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function lsGet(key, def) {
    try {
      var raw = localStorage.getItem(key);
      if (raw == null) return def;
      return JSON.parse(raw);
    } catch (e) { return def; }
  }
  function lsSet(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
  }
  function num(n) { return Math.round(n).toLocaleString('ko-KR'); }
  function uid() { return 'i' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }

  var WD = ['일', '월', '화', '수', '목', '금', '토'];
  function today0() { var d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
  function ymd(d) {
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function parseYmd(s) { var p = String(s).split('-').map(Number); return new Date(p[0], p[1] - 1, p[2]); }
  function daysBetween(a, b) { return Math.round((b - a) / 86400000); }
  function nextFridayStr() {
    var t = today0(); var dow = t.getDay(); var diff = (5 - dow + 7) % 7;
    return ymd(new Date(t.getFullYear(), t.getMonth(), t.getDate() + diff));
  }
  function fmtMD(s) { var p = s.split('-'); return p[1] + '.' + p[2]; }
  function fmtFull(s) {
    var d = parseYmd(s);
    return d.getFullYear() + '. ' + String(d.getMonth() + 1).padStart(2, '0') + '. ' + String(d.getDate()).padStart(2, '0') + ' (' + WD[d.getDay()] + ')';
  }
  function isIOS() {
    var ua = navigator.userAgent || '';
    return /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  }
  function isStandalone() {
    return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true;
  }

  var ICON = {
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.6 4.4 4.4L19 7.2"/></svg>',
    pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 17.2V21"/><path d="M9.2 3h5.6l-.7 6.4 3.7 3.7V15H6.2v-1.9l3.7-3.7z"/></svg>',
    edit: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4.2L19.4 8.8a2 2 0 0 0 0-2.8l-1.4-1.4a2 2 0 0 0-2.8 0L4 15.8z"/><path d="m13.8 6.2 4 4"/></svg>',
    trash: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 7h15M9.5 7V4.5h5V7M6.5 7l.8 12.2A1.4 1.4 0 0 0 8.7 20.5h6.6a1.4 1.4 0 0 0 1.4-1.3L17.5 7"/><path d="M10 11v5.5M14 11v5.5"/></svg>',
    copy: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8.5" y="8.5" width="11" height="11.5" rx="2"/><path d="M15.5 8.5V6.2A1.7 1.7 0 0 0 13.8 4.5H6.2A1.7 1.7 0 0 0 4.5 6.2v7.6a1.7 1.7 0 0 0 1.7 1.7h2.3"/></svg>',
    lock: '<svg viewBox="0 0 24 24" aria-hidden="true" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/></svg>',
    download: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11M7.5 11.2 12 15.7l4.5-4.5M5 19.5h14"/></svg>',
    music: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18.2V6.3l10-2v11.4"/><circle cx="6.6" cy="18.4" r="2.4"/><circle cx="16.6" cy="15.9" r="2.4"/></svg>',
    calc: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="3.5" width="14" height="17" rx="2.4"/><path d="M8.5 7.5h7M8.5 12h1.5M12 12h1.5M15.5 12h.5M8.5 16h1.5M12 16h1.5M15.5 16h.5"/></svg>',
    share: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="17.5" cy="5.5" r="2.6"/><circle cx="6.5" cy="12" r="2.6"/><circle cx="17.5" cy="18.5" r="2.6"/><path d="m8.8 10.7 6.4-3.7M8.8 13.3l6.4 3.7"/></svg>',
    install: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v10M8 10.5l4 4 4-4"/><path d="M5 15.5V18a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-2.5"/></svg>',
    android: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.5 9.5h13v7.2a1.7 1.7 0 0 1-1.7 1.7H7.2a1.7 1.7 0 0 1-1.7-1.7z"/><path d="M7 9.5a5 5 0 0 1 10 0M8.5 5.4 7.2 3.6M15.5 5.4l1.3-1.8M9.8 12.4v1.2M14.2 12.4v1.2"/><path d="M3.5 11.5v3.6M20.5 11.5v3.6"/></svg>',
    apple: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16.4 12.9c0-2.2 1.8-3.3 1.9-3.4-1-1.5-2.6-1.7-3.2-1.7-1.4-.1-2.6.8-3.3.8-.7 0-1.7-.8-2.8-.8-1.4 0-2.8.9-3.5 2.2-1.5 2.6-.4 6.5 1.1 8.6.7 1 1.6 2.2 2.7 2.2 1.1 0 1.5-.7 2.8-.7 1.3 0 1.7.7 2.8.7 1.2 0 2-1.1 2.7-2.1.8-1.2 1.2-2.4 1.2-2.5-.1 0-2.4-.9-2.4-3.3z"/><path d="M14.3 6.3c.6-.7 1-1.7.9-2.7-.9 0-1.9.6-2.5 1.3-.6.6-1 1.6-.9 2.6 1 .1 1.9-.5 2.5-1.2z"/></svg>'
  };

  var LS = {
    notices: lsGet(K.notices, null),
    settings: lsGet(K.settings, null),
    conti: lsGet(K.conti, {}),
    parts: lsGet(K.parts, {}),
    sched: lsGet(K.sched, null),
    tee: lsGet(K.tee, null),
    checks: lsGet(K.checks, {}),
    calc: lsGet(K.calc, null)
  };
  if (!LS.notices) LS.notices = defaultNotices();
  if (!LS.settings) LS.settings = { sheetUrl: '', resources: {} };
  if (!LS.settings.resources) LS.settings.resources = {};
  if (!LS.sched) LS.sched = { checks: {}, custom: [] };
  if (!LS.sched.checks) LS.sched.checks = {};
  if (!LS.sched.custom) LS.sched.custom = [];
  if (!LS.tee) LS.tee = { size: null, tally: { S: 0, M: 0, L: 0, XL: 0, '2XL': 0, '3XL': 0 } };
  if (!LS.tee.tally) LS.tee.tally = { S: 0, M: 0, L: 0, XL: 0, '2XL': 0, '3XL': 0 };
  if (!LS.calc) LS.calc = { budget: 3600000, weeks: 43, people: 14 };

  var UI = { tab: 'home', sub: 'conti', mood: 'all', month: 'all', os: isIOS() ? 'ios' : 'android' };
  var deferredPrompt = null;

  function defaultNotices() {
    return [
      { id: 'n1', text: '1/3(일) 제1차 임원회의 — 같은 날 17:30 · 청년부실 리조이스 오디션', pinned: true, pinnedAt: 1, done: false },
      { id: 'n2', text: '맨투맨 사이즈 수합 — 실측표 보고 사이즈 남기기 (1인 12,000원)', pinned: false, done: false },
      { id: 'n3', text: '금요 모임 1/15(금) 시작 · 식비 43주 확정 (회당 83,721원 · 1인 5,980원)', pinned: false, done: false }
    ];
  }

  /* ───────────────────────── content data ───────────────────────── */
  var EVENTS = [
    { id: 'ev0103', date: '2027-01-03', title: '제1차 임원회의 · 리조이스 오디션', sub: '오디션 17:30 · 청년부실', kind: 'team', badges: [['팀', 'p-navy']] },
    { id: 'ev0115', date: '2027-01-15', title: '금요 모임 시작 · 새내기 MT', sub: '1/15~16 · 식비 1주차 (1/15~12/31, 금요일 51회 중 43주)', kind: 'in', badges: [['식비 포함', 'p-gold'], ['새내기 MT', 'p-navy']] },
    { id: 'ev0205', date: '2027-02-05', title: '설 전날 · 식비 제외', sub: '설 연휴 2/6~9', kind: 'out', badges: [['식비 제외', 'p-out']] },
    { id: 'ev0212', date: '2027-02-12', title: '2청 겨울수련회 · 식비 제외', sub: '2/11~13 · 예산수양관', kind: 'out', badges: [['식비 제외', 'p-out'], ['수련회', 'p-navy']] },
    { id: 'ev0219', date: '2027-02-19', title: '1청 겨울수련회 · 식비 제외', sub: '2/18~20 · 문화관', kind: 'out', badges: [['식비 제외', 'p-out'], ['수련회', 'p-navy']] },
    { id: 'ev0226', date: '2027-02-26', title: '리더십 MT · 식비 포함', sub: '금요 모임 정상 진행 (식비 지출)', kind: 'in', badges: [['식비 포함', 'p-gold'], ['MT', 'p-navy']] },
    { id: 'ev0307', date: '2027-03-07', title: '2027 음악교육 1회 — 계이름 읽기', sub: '주일 · 60분 · 대상 활동 팀원 전체', kind: 'class', badges: [['음악교육', 'p-class']] },
    { id: 'ev0314', date: '2027-03-14', title: '음악교육 2회 — 박자 세기', sub: '주일 · 60분', kind: 'class', badges: [['음악교육', 'p-class']] },
    { id: 'ev0321', date: '2027-03-21', title: '음악교육 3회 — 악보 보기', sub: '주일 · 60분', kind: 'class', badges: [['음악교육', 'p-class']] },
    { id: 'ev0326', date: '2027-03-26', title: '성금요일 · 식비 포함', sub: '3월은 4주 그대로 진행', kind: 'in', badges: [['식비 포함', 'p-gold'], ['성금요일', 'p-holy']] },
    { id: 'ev0328', date: '2027-03-28', title: '부활절 · 음악교육 휴강', sub: '휴강 — 다음 회차는 4/4(주일)', kind: 'holy', badges: [['절기', 'p-holy']] },
    { id: 'ev0404', date: '2027-04-04', title: '음악교육 4회 — 코드 보기', sub: '주일 · 60분 · 싱어 화음 실습 포함', kind: 'class', badges: [['음악교육', 'p-class']] },
    { id: 'ev0409', date: '2027-04-09', title: '2청팀 MT · 식비 포함', sub: '금요 모임 정상 진행 (식비 지출)', kind: 'in', badges: [['식비 포함', 'p-gold'], ['MT', 'p-navy']] },
    { id: 'ev0411', date: '2027-04-11', title: '음악교육 5회 — 실전 적용', sub: '주일 · 60분', kind: 'class', badges: [['음악교육', 'p-class']] },
    { id: 'ev0625', date: '2027-06-25', title: '리더수련회 · 식비 제외', sub: '6/25~26', kind: 'out', badges: [['식비 제외', 'p-out']] },
    { id: 'ev0813', date: '2027-08-13', title: '청년부 수련회 · 식비 제외', sub: '8/12~13', kind: 'out', badges: [['식비 제외', 'p-out']] },
    { id: 'ev0910', date: '2027-09-10', title: '팀소풍 · 식비 제외', sub: '9/10~11', kind: 'out', badges: [['식비 제외', 'p-out']] },
    { id: 'ev1101', date: '2027-11-01', title: '리조이스 특순', sub: '10~11월 중 — 날짜가 정해지면 내 일정에 추가해 두세요', kind: 'team', badges: [['특순', 'p-gold']] },
    { id: 'ev1224', date: '2027-12-24', title: '성탄전야 · 식비 제외', sub: '12/24(금)', kind: 'out', badges: [['식비 제외', 'p-out']] },
    { id: 'ev1225', date: '2027-12-25', title: '성탄예배', sub: '12/25(토)', kind: 'holy', badges: [['절기', 'p-holy']] },
    { id: 'ev1231', date: '2027-12-31', title: '송구영신예배 · 식비 제외', sub: '12/31(금)', kind: 'out', badges: [['식비 제외', 'p-out']] }
  ];
  var EXCLUDED = [
    ['2/5', '설 전날', '설 연휴 2/6~9'],
    ['2/12', '2청 겨울수련회', '예산수양관'],
    ['2/19', '1청 겨울수련회', '문화관'],
    ['6/25', '리더수련회', '6/25~26'],
    ['8/13', '청년부 수련회', '8/12~13'],
    ['9/10', '팀소풍', '9/10~11'],
    ['12/24', '성탄전야', ''],
    ['12/31', '송구영신예배', '']
  ];
  var MONTH_WEEKS = [3, 1, 4, 5, 4, 3, 5, 3, 3, 5, 4, 3];

  var PROGS = [
    { no: '01', deg: 'Ⅰ–Ⅴ–Ⅵ–Ⅳ', c: ['C', 'G', 'Am', 'F'], g: ['G', 'D', 'Em', 'C'], mood: '밝고 열림', when: '입례 · 후렴', tip: '4박을 8분 당김으로 채우고, Am은 3음(C)을 윗성에 남깁니다.' },
    { no: '02', deg: 'Ⅳ–Ⅴ–ⅲ–ⅵ', c: ['F', 'G', 'Em', 'Am'], g: ['C', 'D', 'Bm', 'Em'], mood: '따뜻한 상승 → 여운', when: '기도 · 고백', tip: '베이스 F–G–E–A의 반음 하강(E)을 살려 이어 갑니다.' },
    { no: '03', deg: 'ⅰ–♭Ⅶ–♭Ⅵ–Ⅴ', c: ['Am', 'G', 'F', 'E'], g: ['Em', 'D', 'C', 'B'], mood: '어두운 긴장 → 해결', when: '선포 · 브리지', tip: '마지막 Ⅴ는 메이저 3음 — E7(♭9)로 굳히면 A로 더 세게 착지합니다.' },
    { no: '04', deg: 'Ⅰmaj7–ⅲ7–Ⅳmaj7–Ⅴ7sus4', c: ['Cmaj7', 'Em7', 'Fmaj7', 'G7sus4'], g: ['Gmaj7', 'Bm7', 'Cmaj7', 'D7sus4'], mood: '잔잔 · 명상', when: '기도 · 묵상', tip: 'sus4의 4음(C)을 3음(B)로 내려 V7로 풀면 다음 Ⅰ에 부드럽게 앉습니다.' },
    { no: '05', deg: 'ⅱ9–Ⅴ13–Ⅰmaj9', c: ['Dm9', 'G13', 'Cmaj9'], g: ['Am9', 'D13', 'Gmaj9'], mood: '세련 · 가스펠', when: '선포 · 축도', tip: '오른손은 3·7·9만 — F는 E로, C는 B로 반음 내려 앉습니다.' },
    { no: '06', deg: 'Ⅰ–Ⅰ/Ⅲ–Ⅳ–Ⅳm', c: ['C', 'C/E', 'F', 'Fm'], g: ['G', 'G/B', 'C', 'Cm'], mood: '밝음 → 반전', when: '고백 · 브릿지 끝', tip: 'F→Fm에서 A♭으로 반음 내려앉습니다 — 4도(F)는 공통음으로 잡아 둡니다.' },
    { no: '07', deg: 'ⅵ–Ⅳ–Ⅰ–Ⅴ', c: ['Am', 'F', 'C', 'G'], g: ['Em', 'C', 'G', 'D'], mood: '서정 · 편안', when: '입례 · 엔딩', tip: 'F→C 사이에 C/E를 넣으면 베이스가 F–E–C로 부드럽게 내려옵니다.' },
    { no: '08', deg: 'Ⅳmaj7–ⅲ7–ⅱ7–Ⅰmaj7', c: ['Fmaj7', 'Em7', 'Dm7', 'Cmaj7'], g: ['Cmaj7', 'Bm7', 'Am7', 'Gmaj7'], mood: '포근한 하행', when: '축도 · 엔딩', tip: '베이스 F–E–D–C 순차 하행, 윗성 E는 그대로 유지(공통음)합니다.' },
    { no: '09', deg: 'Ⅵ7–ⅱ7–Ⅴ7–Ⅰmaj7', c: ['A7', 'Dm7', 'G7', 'Cmaj7'], g: ['E7', 'Am7', 'D7', 'Gmaj7'], mood: '클래식 · 찬송가', when: '도입 · 마무리', tip: 'A7의 C♯(임시 리딩톤)이 D로 반음 해결 — 5도권 순환의 기본 꼴입니다.' },
    { no: '10', deg: 'Ⅰ–♭Ⅶ–Ⅳ–Ⅰ', c: ['C', 'B♭', 'F', 'C'], g: ['G', 'F', 'C', 'G'], mood: '힘찬 모던 워십', when: '선포 · 마지막 후렴', tip: '베이스 C→B♭→F→C. ♭Ⅶ(B♭)은 믹솔리디안에서 빌려온 투박한 힘입니다.' }
  ];
  var LOOKUP = [['입례', '01 · 07'], ['기도', '02 · 04'], ['고백', '02 · 06'], ['선포', '03 · 05 · 10'], ['브릿지', '03 · 06'], ['축도', '05 · 08'], ['엔딩', '07 · 08']];
  var SUBS = [
    { title: 'Ⅴ 자리를 ♭Ⅶ7로', en: 'BACKDOOR DOMINANT', ckey: 'G7 → B♭7', gkey: 'D7 → F7', desc: 'B♭·A♭ 두 음만 반음씩 움직여 G7로 미끄러집니다 — 마지막 두 마디의 리하모니제이션.' },
    { title: 'Ⅳ 자리를 ⅱ7로', en: 'SUBSTITUTE', ckey: 'F → Dm7', gkey: 'C → Am7', desc: '두 코드는 F·A 두 음을 공유 — 멜로디를 그대로 두고 코드만 부드럽게 바꿔 끼웁니다.' },
    { title: 'Ⅴ7을 Ⅴ7sus4 → Ⅴ7로', en: 'DELAYED RESOLUTION', ckey: 'G7sus4 → G7', gkey: 'D7sus4 → D7', desc: '4도(C·G)를 3도(B·F♯)로 반음 내리며 긴장을 늦게 풉니다 — 다음 Ⅰ로 더 자연스럽게 앉습니다.' }
  ];

  var LICKS = [
    { n: '①', t: '펜타토닉 상행 1–2–3–5', place: 'C 코드 위 (Ⅰ)', notes: ['C5 도', 'D5 레', 'E5 미', 'G5 솔'], when: '보컬이 한 음을 길게 끄는 마디 — 1~2박을 채우고 3박은 비워 둡니다.', warn: 'E5·G5는 보컬의 지속음 자리 — 보컬이 G를 끌면 D5에서 멈춥니다.' },
    { n: '②', t: 'Ⅳ→Ⅰ 해결 4–3–2–1', place: 'F → C (Ⅳ→Ⅰ)', notes: ['F5 파', 'E5 미', 'D5 레', 'C5 도'], when: '후렴 끝, F가 C로 떨어지는 마디 — 하강 라인으로 ‘집’을 확인시켜 줍니다.', warn: '마지막 C5는 다음 마디 1박(보컬 자리)에 살짝 늦게 — E→D는 빠르게 지나갑니다.' },
    { n: '③', t: 'Ⅴsus4 → Ⅴ7 긴장 풀기', place: 'G7sus4 → G7 (Ⅴ)', notes: ['D5 레', 'F5 파', 'D5 레', 'B4 시'], when: 'Ⅴ7sus4가 Ⅴ7로 풀리는 2박 → 3박 — 다음 Ⅰ로 가기 전 긴장을 녹입니다.', warn: 'sus4의 4음(C)은 보컬 멜로디와 겹치기 쉬움 — 4음은 스치듯, 3음(B4)에 착지.' },
    { n: '④', t: 'ⅵ→Ⅳ 하행 가이드 톤', place: 'Am → F (ⅵ→Ⅳ)', notes: ['E5 미', 'D5 레', 'C5 도', 'A4 라'], when: 'Am에서 F로 내려가는 마디 — 3음(C5)에서 3음(A4)으로 부드럽게 이어집니다.', warn: 'A4는 F의 3음 — 보컬이 A를 길게 끄는 마디는 C5에서 멈추고 내려오지 않습니다.' },
    { n: '⑤', t: '브리지 전 16분음표 런', place: 'G7 (Ⅴ7) 위 · 1~2박', notes: ['G4', 'A4', 'B4', 'C5', 'D5', 'E5', 'F5', 'G5', '→ B4'], when: '브리지·마지막 후렴 직전 2박 — 드럼 필인과 함께 3박의 3음(B4)으로 착지합니다.', warn: '보컬이 없는 인스트루멘털 2박에서만 — 멜로디가 있는 마디는 볼륨을 낮춥니다.' },
    { n: '⑥', t: '엔딩 9th 아르페지오', place: 'Cmaj9 (Ⅰ) 마지막 마디', notes: ['C5', 'E5', 'G5', 'B5', 'D6'], when: '축도·엔딩 마지막 마디 — 점점 느리게(ritardando) 페달과 함께 굴립니다.', warn: '페달은 마지막에 한 번만 갈기 — B5·D6(9음)이 겹치면 탁해집니다. 보컬 마지막 음을 먼저 듣고.' },
    { n: '⑦', t: 'Ⅳ→Ⅴ 올라가는 필인', place: 'F → G (Ⅳ→Ⅴ)', notes: ['F4', 'A4', 'C5', 'D5', '→ G4', 'B4', 'D5', 'F5'], when: '브릿지에서 후렴으로 올라가기 전 2마디 — 코드톤 4개씩 두 번 올라갑니다.', warn: '4박의 F5(7음)는 다음 G의 3음 B4로 반음 내려 앉히면 매끄럽습니다.' },
    { n: '⑧', t: '기도 구간 물결 아르페지오', place: 'C (Ⅰ) · 기도·묵상', notes: ['C4', 'G4', 'C5', 'D5', 'E5', 'D5', 'C5', 'G4'], when: '기도·묵상(Vamp)에서 보컬이 없는 사이 — 파도처럼 오르고 내려옵니다.', warn: '왼손은 루트 하나만 길게 — E5 위로는 올라가지 않아 보컬 음역을 비워 둡니다.' }
  ];
  var SAFE_RULES = [
    ['첫 박은 비워 둔다', '보컬이 첫 음을 잡는 1박을 양보 — 애드립은 2박 뒤나 빈 마디의 2박부터 시작합니다.'],
    ['같은 모티프 두 번', '3~4음 모티프를 같은 리듬으로 두 번 반복하고 세 번째에 바꾸기 — 즉흥이 아니라 ‘정해 둔’ 소절.'],
    ['끝 음은 코드톤', '마디의 마지막 음을 3음·7음(또는 5음)에 착지 — 다음 마디 멜로디의 첫 음과 부딪히지 않게.']
  ];
  var SECOND_CHECKS = [
    ['sec1', '패치 3개 저장', '인트로 · 후렴 · 브릿지용 패치를 미리 저장합니다.'],
    ['sec2', '볼륨 −8~−10 dB', '메인보다 낮게 미리 맞춰 둡니다 — 합주 시작 후에 올리지 않기.'],
    ['sec3', '왼손 저음 끄기', '스플릿 설정으로 2~3옥타브를 mute — 베이스와 겹치지 않게.'],
    ['sec4', '페달은 메인이', '세컨은 서스테인을 짧게 — 리버브는 메인과 같은 버스로 공유합니다.']
  ];
  var SECOND_RECIPES = [
    { n: '①', t: '1도·5도 오픈 패드', place: '인트로 · 기도', notes: ['C5', 'G5'], tone: 'Warm Pad · 어택 40~50% · 릴리즈 2.5초 · 리버브 35% · 메인보다 −8 dB', ban: '왼손 저음(2~3옥타브) 금지 — 메인 피아노 베이스와 부딪힙니다.' },
    { n: '②', t: '높은음역 2음 드론 · 벨', place: '인트로 첫 마디 · 브릿지', notes: ['G5', 'C6'], tone: 'Glockenspiel / Bell · 어택 0~5% · 디케이 길게 · 리버브 40~45% · −10 dB', ban: '4분음표마다 계속 치지 말 것 — 2마디에 한 번, 8분음표로 살짝 울리기만.' },
    { n: '③', t: '스트링 탑노트 · 순차 연결', place: '벌스 → 프리코러스 → 후렴', notes: ['G4', 'A4', 'B4'], tone: 'Strings Ensemble · 어택 50~60% · 릴리즈 1.5초 · 리버브 35% · −8 dB', ban: '3화음을 통째로 치지 말 것 — 1~2음 탑노트만. 메인과 같은 음역은 비우기.' },
    { n: '④', t: '코드 전환 앞 4박 스웰 · 라이저', place: '브릿지 → 마지막 후렴 직전', notes: ['D4', 'E4', 'F4', 'G4'], tone: 'Swell Pad / Reverse Synth · 어택 90% · 릴리즈 0.3초 · 0 → −4 dB', ban: '다음 마디 1박까지 소리가 남지 않게 4박 끝에서 빨리 끊기.' },
    { n: '⑤', t: '가스펠 · 찬송가 오르간 컴핑', place: '가스펠 워십 후렴 · 찬송가 셔플', notes: ['G3', 'C4', 'E4'], tone: 'Drawbar Organ · 어택 0 · 리버브 15% · 살짝 드라이브 · 레스리 회전 느리게', ban: '메인이 8분 아르페지오면 오르간은 2·4박만 짧게. 왼손 베이스 금지.' }
  ];

  var BOOKS = [
    {
      key: 'bible', cover1: '음악 기본기', cover2: '바이블', pages: 52,
      title: '찬양팀 음악 기본기 바이블 · 본책',
      desc: '계이름 · 박자 · 악보 · 코드 · 실전 적용까지 한 권에. 보컬·악기 파트별 팁과 장조·단조, 증화음·감화음까지.',
      details: ['계이름 읽기 → 박자 세기 → 악보 보기 → 코드 보기 → 실전 적용', '보이싱 심화 · 멜로디 충돌 해법 · 장조·단조와 예시곡·분위기', '증화음(aug) & 감화음(dim) — 예시곡과 찬송가 반주', '공식 악보 대신 자체 코드 진행 마디보와 공식 링크']
    },
    {
      key: 'tips', cover1: '실전', cover2: '팁북', pages: 20,
      title: '실전 팁북 · 바이블 부록',
      desc: '예배 반주·코드·화성·즉흥·악보 도구 팁 41개. 뒤 4쪽은 예배 자리에서 바로 펼치는 실전 합주 플레이북.',
      details: ['PART 1~5 — 예배 반주·편곡, 코드·화성, 재즈 화성·즉흥, 악보·채보 도구, 가스펠', 'PART 6 — 실전 코드 진행 & 분위기 사전(10개)', '오른손 애드립·필인 라인 8 / 세컨 건반 라인 & 사운드 가이드', '메인 피아노 반주 코드 진행 — Intro부터 Outro까지']
    },
    {
      key: 'note', cover1: '6개월', cover2: '묵상 노트', pages: 232,
      title: 'REJOICE 6개월 묵상 노트',
      desc: 'A5 · 180일. 묵상 결단문과 성경 읽기표(1,189장), 날마다 쓰는 모눈 기록지까지.',
      details: ['묵상 결단문 · 성경 읽기표(구약 929장 + 신약 260장 숫자 칸 격자표)', '월별 기록지 · 흐릿한 5mm 모눈 묵상 기록지 180일', '설교 기록지 26쪽 · 동역자 중보 기도지 8쪽', '자유 메모 · 마침 묵상 · 트윈링 제본 여백']
    },
    {
      key: 'meeting', cover1: '1차', cover2: '임원회의', pages: 5,
      title: '2027. 01. 03. 제1차 임원회의 자료',
      desc: '회의 개요와 안건 5가지 — 회비·예산·맨투맨·식비 43주, 오디션·역할, 음악교육 5회, 맨투맨 실측표.',
      details: ['회의 개요 · 사전 확인 · 오늘 정할 안건 5', '회비 · 예산 · 맨투맨 488,750원 · 식비 360만 원 43주', '오디션 배점 100점 · 역할 분배 · 팀원 현황', '2027 음악교육 5회(3/7~4/11) · 월례회', '맨투맨 시안과 사이즈 실측표(S~3XL)']
    }
  ];

  var VERSES = [
    { ref: '빌립보서 4:4', txt: '주 안에서 항상 기뻐하라 내가 다시 말하노니 기뻐하라' },
    { ref: '시편 100:2', txt: '기쁨으로 여호와를 섬기며 노래하면서 그의 앞에 나아갈지어다' },
    { ref: '골로새서 3:16', txt: '그리스도의 말씀이 너희 속에 풍성히 거하여 모든 지혜로 피차 가르치며 권면하고 시와 찬송과 신령한 노래를 부르며 감사하는 마음으로 하나님을 찬양하고' },
    { ref: '에베소서 5:19', txt: '시와 찬송과 신령한 노래들로 서로 화답하며 너희의 마음으로 주께 노래하며 찬송하며' },
    { ref: '시편 150:6', txt: '호흡이 있는 자마다 여호와를 찬양할지어다 할렐루야' },
    { ref: '히브리서 13:15', txt: '그러므로 우리는 예수로 말미암아 항상 찬송의 제사를 하나님께 드리자 이는 그 이름을 증언하는 입술의 열매니라' }
  ];

  var PARTS = [
    { key: 'lead', code: '인도', name: '인도 (리드)', hint: '곡 시작과 전환을 알리는 신호 · 팀과 호흡 맞추기', ph: '담당 메모' },
    { key: 'vocal', code: '보컬', name: '보컬 · 싱어', hint: '멜로디·화음 라인 · 마이크 체크', ph: '담당 메모' },
    { key: 'keys', code: '건반', name: '건반 (메인 피아노)', hint: '반주 중심 · 3·7음 보이싱 · 구간마다 하나씩만 바꾸기', ph: '담당 메모' },
    { key: 'second', code: '세컨', name: '세컨 건반', hint: '중고음역 한 줄 · 메인보다 −8~−10 dB · 왼손 저음 끄기', ph: '담당 메모' },
    { key: 'elec', code: '일렉', name: '일렉 기타', hint: '패드·리프로 공간 채우기 · 보컬 음역 비워 두기', ph: '담당 메모' },
    { key: 'bass', code: '베이스', name: '베이스', hint: '루트 중심 · 드럼과 리듬 맞추기', ph: '담당 메모' },
    { key: 'drum', code: '드럼', name: '드럼', hint: '필인은 다음 구간 직전 1~2박만 · 빈 마디 살리기', ph: '담당 메모' },
    { key: 'eng', code: '엔지', name: '엔지니어 (P/A)', hint: '음향·인이어 밸런스 · 리허설 전 채널 체크', ph: '담당 메모' }
  ];

  var CONTI_TEMPLATE = ['인트로 · 기도', '입례 찬양', '경배 찬양 ①', '경배 찬양 ②', '기도', '말씀', '봉헌', '축도', '엔딩'];

  var TEE_SIZES = [
    { size: 'S', len: 69, chest: 58.5, shoulder: 62, sleeve: 55 },
    { size: 'M', len: 71, chest: 61, shoulder: 64, sleeve: 56 },
    { size: 'L', len: 73, chest: 63.5, shoulder: 66, sleeve: 57 },
    { size: 'XL', len: 75, chest: 66, shoulder: 68, sleeve: 58 },
    { size: '2XL', len: 78, chest: 68.5, shoulder: 70, sleeve: 59 },
    { size: '3XL', len: 81, chest: 71, shoulder: 72, sleeve: 60 }
  ];

  var SHARE_TEXT = 'REJOICE 찬양팀 2027 앱 올렸어요 🙌\n' + APP_URL + '\n폰 홈 화면에 추가하면 앱처럼 열려요.\n아이폰은 Safari 공유(□↑) → 홈 화면에 추가 / 안드로이드는 Chrome 메뉴 ⋮ → 앱 설치';

  /* ───────────────────────── toast & sheet ───────────────────────── */
  var toastTimer = null;
  function toast(msg) {
    var t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 2100);
  }

  var sheetEl = document.getElementById('sheet');
  var scrimEl = document.getElementById('scrim');
  var sheetTitleEl = document.getElementById('sheetTitle');
  var sheetBodyEl = document.getElementById('sheetBody');

  function openSheet(title, html, onMount) {
    sheetTitleEl.textContent = title;
    sheetBodyEl.innerHTML = html;
    scrimEl.hidden = false;
    sheetEl.hidden = false;
    if (onMount) onMount(sheetBodyEl);
    var first = sheetBodyEl.querySelector('input,textarea');
    if (first && !isIOS()) { try { first.focus(); } catch (e) {} }
  }
  function closeSheet() {
    sheetEl.hidden = true;
    scrimEl.hidden = true;
    sheetBodyEl.innerHTML = '';
  }
  function fieldSheet(opts) {
    // opts: title, label, value, placeholder, multiline, save(val), type
    var tag = opts.multiline ? 'textarea' : 'input';
    var html = '';
    if (opts.desc) html += '<p>' + opts.desc + '</p>';
    if (opts.label) html += '<label class="field-lbl" for="sheetField">' + esc(opts.label) + '</label>';
    html += opts.multiline
      ? '<textarea id="sheetField" rows="4" placeholder="' + esc(opts.placeholder || '') + '" maxlength="300">' + esc(opts.value || '') + '</textarea>'
      : '<input class="sheet-inp" id="sheetField" type="' + (opts.type || 'text') + '" inputmode="' + (opts.type === 'url' ? 'url' : 'text') + '" placeholder="' + esc(opts.placeholder || '') + '" maxlength="400" value="' + esc(opts.value || '') + '">';
    html += '<div class="sheet-acts"><button class="btn ghost" type="button" data-sheet="cancel">취소</button><button class="btn gold" type="button" data-sheet="save">' + esc(opts.saveLabel || '저장') + '</button></div>';
    openSheet(opts.title, html, function (body) {
      var f = body.querySelector('#sheetField');
      body.querySelector('[data-sheet="cancel"]').addEventListener('click', closeSheet);
      body.querySelector('[data-sheet="save"]').addEventListener('click', function () {
        var v = f.value.trim();
        if (opts.required && !v) { toast('내용을 적어 주세요'); f.focus(); return; }
        opts.save(v);
        closeSheet();
      });
      if (opts.multiline) {
        f.addEventListener('keydown', function (e) { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) body.querySelector('[data-sheet="save"]').click(); });
      } else {
        f.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); body.querySelector('[data-sheet="save"]').click(); } });
      }
    });
  }

  function copyText(text, okMsg) {
    function fallback() {
      try {
        var ta = document.createElement('textarea');
        ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select(); document.execCommand('copy'); document.body.removeChild(ta);
        toast(okMsg || '복사했어요');
      } catch (e) { toast('복사가 안 됐어요 — 길게 눌러 복사해 주세요'); }
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () { toast(okMsg || '복사했어요'); }, fallback);
    } else { fallback(); }
  }

  /* ───────────────────────── HOME ───────────────────────── */
  function renderHome() {
    var today = today0();
    var upcoming = EVENTS.map(function (e) { return e; })
      .filter(function (e) { return parseYmd(e.date) >= today; })
      .sort(function (a, b) { return a.date < b.date ? -1 : 1; });
    var customUpcoming = LS.sched.custom
      .map(function (c) { return { id: c.id, date: c.date, title: c.title, sub: '내 일정', kind: 'me', badges: [['내 일정', 'p-me']], custom: true }; })
      .filter(function (e) { return parseYmd(e.date) >= today; });
    var all = upcoming.concat(customUpcoming).sort(function (a, b) { return a.date < b.date ? -1 : 1; });

    var hero = '';
    if (all.length) {
      var nx = all[0];
      var dd = daysBetween(today, parseYmd(nx.date));
      var ddLabel = dd === 0 ? 'D-DAY' : 'D-' + dd;
      var nextRows = all.slice(1, 3).map(function (e) {
        var d = daysBetween(today, parseYmd(e.date));
        return '<div class="hero-next-row"><b>' + fmtMD(e.date) + ' (' + WD[parseYmd(e.date).getDay()] + ')</b><span>' + esc(e.title) + '</span><em>D-' + d + '</em></div>';
      }).join('');
      hero = '' +
        '<div class="hero">' +
          '<div class="hero-top"><span class="hero-k">NEXT · 다음 일정</span><span class="hero-dday' + (dd === 0 ? ' today' : '') + '">' + ddLabel + '</span></div>' +
          '<div class="hero-title">' + esc(nx.title) + '</div>' +
          '<div class="hero-meta">' + fmtFull(nx.date) + (nx.sub ? ' · ' + esc(nx.sub) : '') + '</div>' +
          (nextRows ? '<div class="hero-next">' + nextRows + '</div>' : '') +
        '</div>';
    } else {
      hero = '<div class="hero"><div class="hero-top"><span class="hero-k">REJOICE 2027</span></div><div class="hero-empty">2027 일정이 모두 지났어요 — 「일정」 탭에서 내 일정을 추가해 보세요.</div></div>';
    }

    var sortedNotices = LS.notices.slice().sort(function (a, b) { return (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0) || ((b.pinnedAt || 0) - (a.pinnedAt || 0)); });
    var doneN = LS.notices.filter(function (n) { return n.done; }).length;
    var noticeHtml = sortedNotices.length ? sortedNotices.map(function (n) {
      return '<div class="notice' + (n.pinned ? ' pinned' : '') + (n.done ? ' done' : '') + '">' +
        '<button class="ck' + (n.done ? ' on' : '') + '" type="button" data-act="notice-toggle" data-id="' + n.id + '" aria-label="완료 체크">' + ICON.check + '</button>' +
        '<div class="notice-text">' + esc(n.text) + '</div>' +
        '<div class="notice-acts">' +
          '<button class="mini-btn' + (n.pinned ? ' on' : '') + '" type="button" data-act="notice-pin" data-id="' + n.id + '" aria-label="고정">' + ICON.pin + '</button>' +
          '<button class="mini-btn" type="button" data-act="notice-edit" data-id="' + n.id + '" aria-label="수정">' + ICON.edit + '</button>' +
          '<button class="mini-btn" type="button" data-act="notice-del" data-id="' + n.id + '" aria-label="삭제">' + ICON.trash + '</button>' +
        '</div>' +
      '</div>';
    }).join('') : '<div class="empty-note">공지나 체크할 일을 적어 두면 여기에 쌓여요.</div>';

    document.getElementById('tab-home').innerHTML = hero +
      '<div class="pad">' +
        '<div class="sec">' +
          '<div class="sh"><div><div class="sh-k">QUICK · 빠른 실행</div><div class="sh-t">바로 꺼내 쓰기</div></div></div>' +
          '<div class="quick">' +
            '<button class="qbtn" type="button" data-act="quick-install"><span class="qbtn-ic">' + ICON.install + '</span><span class="qbtn-txt"><b>앱 설치하기</b><small>홈 화면에 추가</small></span></button>' +
            '<button class="qbtn gold" type="button" data-act="quick-code"><span class="qbtn-ic">' + ICON.music + '</span><span class="qbtn-txt"><b>코드 진행 사전</b><small>C · G키 10가지</small></span></button>' +
            '<button class="qbtn" type="button" data-act="quick-food"><span class="qbtn-ic">' + ICON.calc + '</span><span class="qbtn-txt"><b>식비 계산기</b><small>360만 · 43주 · 14명</small></span></button>' +
            '<button class="qbtn gold" type="button" data-act="quick-share"><span class="qbtn-ic">' + ICON.share + '</span><span class="qbtn-txt"><b>단톡 공유 문구</b><small>복사해서 붙여넣기</small></span></button>' +
          '</div>' +
        '</div>' +
        '<div class="sec">' +
          '<div class="sh"><div><div class="sh-k">NOTICE · CHECK</div><div class="sh-t">공지 · 체크</div></div><div class="sh-r">' + LS.notices.length + '개 · 완료 ' + doneN + '</div></div>' +
          '<div class="card" style="padding:13px">' +
            '<div class="notice-list">' + noticeHtml + '</div>' +
            '<div class="notice-add"><input id="noticeInput" type="text" placeholder="새 공지나 체크할 일 적기" maxlength="120" enterkeyhint="done"><button class="btn sm" type="button" data-act="notice-add">추가</button></div>' +
          '</div>' +
        '</div>' +
      '</div>';
  }

  function addNotice() {
    var inp = document.getElementById('noticeInput');
    var v = (inp.value || '').trim();
    if (!v) { toast('내용을 적어 주세요'); inp.focus(); return; }
    LS.notices.push({ id: uid(), text: v, pinned: false, done: false });
    lsSet(K.notices, LS.notices);
    renderHome();
    var ni = document.getElementById('noticeInput'); if (ni) ni.focus();
  }

  /* ───────────────────────── ORDER (순서·콘티) ───────────────────────── */
  function getDateKey() {
    if (!UI.contiDate) UI.contiDate = nextFridayStr();
    return UI.contiDate;
  }
  function getConti(date) {
    if (!LS.conti[date]) {
      LS.conti[date] = CONTI_TEMPLATE.map(function (t) { return { id: uid(), text: t, done: false }; });
    }
    return LS.conti[date];
  }

  function renderOrder() {
    var tabs = [['conti', '예배 순서'], ['parts', '편성 보드'], ['code', '코드 사전']];
    var seg = '<div class="seg" role="tablist">' + tabs.map(function (t) {
      return '<button type="button" role="tab" aria-selected="' + (UI.sub === t[0]) + '" data-sub="' + t[0] + '" class="' + (UI.sub === t[0] ? 'on' : '') + '">' + t[1] + '</button>';
    }).join('') + '</div>';
    var body = '';
    if (UI.sub === 'conti') body = orderContiHtml();
    else if (UI.sub === 'parts') body = orderPartsHtml();
    else body = orderCodeHtml();
    document.getElementById('tab-order').innerHTML = seg + '<div class="pad">' + body + '</div>';
  }

  function orderContiHtml() {
    var date = getDateKey();
    var items = getConti(date);
    var doneN = items.filter(function (i) { return i.done; }).length;
    var pct = items.length ? Math.round(doneN / items.length * 100) : 0;
    var list = items.length ? items.map(function (it, i) {
      return '<div class="oitem' + (it.done ? ' done' : '') + '">' +
        '<span class="ono">' + (i + 1) + '</span>' +
        '<button class="ck' + (it.done ? ' on' : '') + '" type="button" data-act="conti-toggle" data-id="' + it.id + '" aria-label="완료 체크">' + ICON.check + '</button>' +
        '<div class="otxt" data-act="conti-edit" data-id="' + it.id + '">' + esc(it.text) + '</div>' +
        '<button class="mini-btn" type="button" data-act="conti-del" data-id="' + it.id + '" aria-label="삭제">' + ICON.trash + '</button>' +
      '</div>';
    }).join('') : '<div class="empty-note">순서 항목이 없어요 — 아래에서 추가하거나 기본 순서로 되돌려 보세요.</div>';
    var d = parseYmd(date);
    return '' +
      '<div class="sh" style="margin-top:16px"><div><div class="sh-k">ORDER · 예배 순서</div><div class="sh-t">예배 순서 체크리스트</div></div><div class="sh-r">' + doneN + ' / ' + items.length + ' 완료</div></div>' +
      '<div class="card">' +
        '<div class="date-row"><label for="contiDate">예배 날짜</label><input class="date-input" id="contiDate" type="date" value="' + date + '"><span class="pill p-gold">' + WD[d.getDay()] + '요일</span></div>' +
        '<div class="prog" style="margin-top:12px"><i style="width:' + pct + '%"></i></div>' +
        '<div class="order-list">' + list + '</div>' +
        '<div class="notice-add"><input id="contiInput" type="text" placeholder="순서 추가 (예: 특송 · 기도)" maxlength="80" enterkeyhint="done"><button class="btn sm" type="button" data-act="conti-add">추가</button></div>' +
        '<div class="row-between" style="margin-top:11px">' +
          '<span class="tiny muted">날짜마다 따로 저장돼요 · 항목을 누르면 이름 수정</span>' +
          '<button class="btn ghost sm" type="button" data-act="conti-reset">기본 순서로</button>' +
        '</div>' +
      '</div>' +
      '<div class="card card-nav" style="margin-top:10px">' +
        '<div class="row-gap" style="align-items:flex-start"><span class="pill p-navy">Tip</span><span class="small" style="color:var(--ink-2);font-weight:500;line-height:1.5">인도자가 첫 곡 전에 순서를 한 번 읽어 주면 팀 전체가 같은 흐름으로 들어가요. 말씀·기도·봉헌 자리까지 체크해 두세요.</span></div>' +
      '</div>';
  }

  function orderPartsHtml() {
    var doneN = PARTS.filter(function (p) { return LS.parts[p.key] && LS.parts[p.key].done; }).length;
    var cards = PARTS.map(function (p) {
      var st = LS.parts[p.key] || {};
      var done = !!st.done;
      return '<div class="part' + (done ? ' done' : '') + '">' +
        '<div class="part-ic">' + p.code + '</div>' +
        '<div class="part-main">' +
          '<div class="part-top"><div class="part-name">' + p.name + '</div>' +
            '<button class="chk-toggle' + (done ? ' on' : '') + '" type="button" data-act="part-toggle" data-part="' + p.key + '">' + ICON.check + (done ? '준비 완료' : '준비 체크') + '</button>' +
          '</div>' +
          '<div class="part-hint">' + p.hint + '</div>' +
          '<input class="part-memo" type="text" data-partmemo="' + p.key + '" value="' + esc(st.memo || '') + '" placeholder="' + p.ph + '" maxlength="40">' +
        '</div>' +
      '</div>';
    }).join('');
    return '' +
      '<div class="sh" style="margin-top:16px"><div><div class="sh-k">TEAM · 파트 편성</div><div class="sh-t">파트별 편성 보드</div></div><div class="sh-r">준비 ' + doneN + ' / ' + PARTS.length + '</div></div>' +
      '<div class="card" style="padding:12px 13px"><span class="small" style="color:var(--ink-2);font-weight:500;line-height:1.5">담당 메모는 <b>이 기기에만</b> 저장돼요. 합주 전에 파트별로 <b>준비 체크</b>를 눌러 두면 빠진 자리를 바로 알 수 있어요.</span></div>' +
      '<div style="display:flex;flex-direction:column;gap:8px;margin-top:10px">' + cards + '</div>';
  }

  function orderCodeHtml() {
    var moodChips = ['all'].concat(LOOKUP.map(function (l) { return l[0]; }));
    var chips = '<div class="chips" style="margin-top:14px">' + moodChips.map(function (m) {
      var label = m === 'all' ? '전체' : m;
      var small = '';
      if (m !== 'all') {
        for (var i = 0; i < LOOKUP.length; i++) if (LOOKUP[i][0] === m) small = '<small>' + LOOKUP[i][1].replace(/ /g, '') + '</small>';
      }
      return '<button type="button" class="chip' + (UI.mood === m ? ' on' : '') + '" data-mood="' + m + '">' + label + small + '</button>';
    }).join('') + '</div>';

    var list = PROGS.filter(function (p) { return UI.mood === 'all' || p.when.indexOf(UI.mood) !== -1; });
    if (!list.length) list = PROGS;
    var cards = list.map(function (p) {
      function chords(arr, g) {
        return arr.map(function (c) { return '<span class="chord' + (g ? ' g' : '') + '">' + esc(c) + '</span>'; }).join('<span class="arrow">›</span>');
      }
      return '<div class="pcard">' +
        '<div class="pcard-top"><span class="pcard-no">' + p.no + '</span><span class="pcard-deg">' + p.deg + '</span><span class="pcard-mood">' + p.mood + '</span></div>' +
        '<div class="keyline"><span class="keylabel">C</span><div class="chords">' + chords(p.c, false) + '</div></div>' +
        '<div class="keyline"><span class="keylabel g">G</span><div class="chords">' + chords(p.g, true) + '</div></div>' +
        '<div class="pcard-foot"><span class="when">' + p.when + '</span><span class="tip"><b>팁</b>' + p.tip + '</span></div>' +
      '</div>';
    }).join('');

    var subs = SUBS.map(function (s) {
      return '<div class="sub-card">' +
        '<div class="sub-title">' + s.title + ' <em>' + s.en + '</em></div>' +
        '<div class="sub-keys"><span class="sub-key"><i>C</i>' + s.ckey + '</span><span class="sub-key"><i>G</i>' + s.gkey + '</span></div>' +
        '<div class="sub-desc">' + s.desc + '</div>' +
      '</div>';
    }).join('');

    var sheetUrl = LS.settings.sheetUrl || '';
    return '' +
      '<div class="sh" style="margin-top:16px"><div><div class="sh-k">PLAYBOOK · PART 6</div><div class="sh-t">실전 코드 진행 사전</div></div><div class="sh-r">10가지 · C · G키</div></div>' +
      chips +
      '<p class="lead" style="margin-top:8px">예배 순간의 분위기를 고르고, <b>C · G 두 줄</b> 중 손에 맞는 키로 바로 꺼내세요. 로마숫자는 음계의 <b>도수</b> — 이름이 아니라 도수로 외워 두면 어떤 키에서도 그대로 쓸 수 있어요.</p>' +
      '<div>' + cards + '</div>' +
      '<div class="sec">' +
        '<div class="sh"><div><div class="sh-k">SUBSTITUTIONS</div><div class="sh-t">같은 자리, 다른 색</div></div><div class="sh-r">코드 하나만 바꿔 보기</div></div>' +
        subs +
      '</div>' +
      '<div class="sec">' +
        '<div class="sh"><div><div class="sh-k">SHEET · 순서정리표</div><div class="sh-t">팀 순서정리표 연결</div></div></div>' +
        '<div class="card">' +
          '<span class="small" style="color:var(--ink-2);font-weight:500;line-height:1.5">팀 전용 구글 시트 주소를 붙여 넣으면 <b>이 기기에만</b> 저장되고, 버튼으로 바로 열려요. 주소는 공개 앱에 들어가지 않아요.</span>' +
          '<div class="linkrow"><input id="sheetUrlInput" type="url" inputmode="url" placeholder="https://docs.google.com/spreadsheets/..." value="' + esc(sheetUrl) + '"><button class="btn sm" type="button" data-act="sheet-open">열기</button></div>' +
        '</div>' +
      '</div>';
  }

  /* ───────────────────────── SCHEDULE ───────────────────────── */
  function renderSchedule() {
    var months = [['all', '전체']];
    for (var m = 1; m <= 12; m++) months.push([String(m), m + '월']);
    var chips = '<div class="chips" style="margin-top:14px">' + months.map(function (mo) {
      return '<button type="button" class="chip' + (UI.month === mo[0] ? ' on' : '') + '" data-month="' + mo[0] + '">' + mo[1] + '</button>';
    }).join('') + '</div>';

    // merge built-in & custom
    var all = EVENTS.map(function (e) { return { id: e.id, date: e.date, title: e.title, sub: e.sub, kind: e.kind, badges: e.badges.slice(), custom: false }; })
      .concat(LS.sched.custom.map(function (c) { return { id: c.id, date: c.date, title: c.title, sub: '내 일정', kind: 'me', badges: [['내 일정', 'p-me']], custom: true }; }))
      .filter(function (e) { return UI.month === 'all' || parseInt(e.date.slice(5, 7), 10) === parseInt(UI.month, 10); })
      .sort(function (a, b) { return a.date < b.date ? -1 : (a.date > b.date ? 1 : 0); });

    var html = '';
    var lastMonth = '';
    all.forEach(function (e) {
      var mo = e.date.slice(5, 7);
      if (UI.month === 'all' && mo !== lastMonth) {
        html += '<div class="month-h"><span>' + parseInt(mo, 10) + '월</span></div>';
        lastMonth = mo;
      }
      var d = parseYmd(e.date);
      var done = !!LS.sched.checks[e.id];
      var b = e.badges.map(function (x) { return '<span class="pill ' + x[1] + '">' + x[0] + '</span>'; }).join('');
      html += '<div class="tl-item ' + e.kind + '">' +
        '<div class="tl-dot"></div>' +
        '<div class="tl-date"><b>' + fmtMD(e.date) + '</b><span>' + WD[d.getDay()] + '요일</span></div>' +
        '<div class="tl-card' + (done ? ' done' : '') + '">' +
          '<div class="tl-body"><div class="tl-title">' + esc(e.title) + '</div>' + (e.sub ? '<div class="tl-sub">' + esc(e.sub) + '</div>' : '') + '<div class="tl-badges">' + b + '</div></div>' +
          (e.custom
            ? '<button class="mini-btn" type="button" data-act="sched-del" data-id="' + e.id + '" aria-label="내 일정 삭제">' + ICON.trash + '</button>'
            : '<button class="ck gold' + (done ? ' on' : '') + '" type="button" data-act="sched-toggle" data-id="' + e.id + '" aria-label="완료 체크">' + ICON.check + '</button>') +
        '</div>' +
      '</div>';
    });
    if (!html) html = '<div class="empty-note" style="padding:26px 0">이 달에는 올린 일정이 없어요.</div>';

    var excluded = EXCLUDED.map(function (x) {
      return '<div class="ex-row"><b>' + x[0] + '</b><span>' + x[1] + (x[2] ? ' <em>' + x[2] + '</em>' : '') + '</span><i class="pill p-out">제외</i></div>';
    }).join('');
    var mweeks = MONTH_WEEKS.map(function (n, i) { return '<div><b>' + n + '</b><span>' + (i + 1) + '월</span></div>'; }).join('');

    document.getElementById('tab-schedule').innerHTML = '' +
      '<div class="pad"><div class="sh" style="margin-bottom:12px"><div><div class="sh-k">2027 CALENDAR</div><div class="sh-t">2027 일정</div></div><div class="sh-r">확정 일정 기준</div></div></div>' +
      '<div class="sumstrip">' +
        '<div><b>43주</b><span>금요 모임</span></div>' +
        '<div><b>8회</b><span>식비 제외</span></div>' +
        '<div><b>3/26</b><span>성금요일 포함</span></div>' +
      '</div>' +
      '<div class="pad">' +
        chips +
        '<div class="row-between" style="margin-top:12px">' +
          '<span class="small muted" style="font-weight:600">체크하면 완료로 바뀌어요</span>' +
          '<button class="btn sm gold" type="button" data-act="sched-add">+ 내 일정</button>' +
        '</div>' +
        '<div class="tl" style="margin-top:10px">' + html + '</div>' +
        '<details class="acc" style="margin-top:16px">' +
          '<summary><span><b>제외 8회 · 월별 진행 주수</b><em>51회 − 8회 = 43주</em></span><i></i></summary>' +
          '<div class="acc-body">' +
            excluded +
            '<div class="keep-note"><b>포함 유지</b> — MT 전부(1/15 새내기 · 2/26 리더십 · 4/9 2청팀) · 3/26 성금요일 포함(3월 4회)</div>' +
            '<div class="mdays">' + mweeks + '</div>' +
          '</div>' +
        '</details>' +
        '<div class="card" style="margin-top:10px;padding:12px 13px"><span class="small" style="color:var(--ink-2);font-weight:500;line-height:1.5"><b>월례회</b> — 매월 마지막 주 주일 (운영 여부 확정 필요) · 분기별 활동보고는 월례회 때 보고</span></div>' +
      '</div>';
  }

  /* ───────────────────────── LIBRARY ───────────────────────── */
  function renderLibrary() {
    var books = BOOKS.map(function (b) {
      var url = LS.settings.resources[b.key] || '';
      var act = url
        ? '<a class="link-open" href="' + esc(url) + '" target="_blank" rel="noopener">열람하기 →</a><button class="btn ghost sm" type="button" data-act="res-edit" data-res="' + b.key + '">링크 변경</button>'
        : '<button class="btn soft sm" type="button" data-act="res-edit" data-res="' + b.key + '">링크 설정</button><span class="lock-note">' + ICON.lock + '이 기기에만 저장</span>';
      return '<div class="book">' +
        '<div class="book-cover"><b>' + b.cover1 + '<br>' + b.cover2 + '</b><em>' + b.pages + '<small>쪽</small></em></div>' +
        '<div class="book-main">' +
          '<div class="book-title">' + b.title + '</div>' +
          '<div class="book-desc">' + b.desc + '</div>' +
          '<details class="book-more"><summary>구성 보기</summary><ul>' + b.details.map(function (d) { return '<li>' + d + '</li>'; }).join('') + '</ul></details>' +
          '<div class="book-acts">' + act + '</div>' +
        '</div>' +
      '</div>';
    }).join('');

    var safe = SAFE_RULES.map(function (r, i) {
      return '<div class="kv"><span class="kv-n">0' + (i + 1) + '</span><div class="kv-b"><div class="kv-t">' + r[0] + '</div><div class="kv-s">' + r[1] + '</div></div></div>';
    }).join('');
    var licks = LICKS.map(function (l) {
      var notes = l.notes.map(function (n) {
        var p = n.split(' ');
        return '<span class="note-chip">' + esc(p[0]) + (p[1] ? ' ' + esc(p[1]) : '') + '</span>';
      }).join('');
      return '<div class="kv"><span class="kv-n">' + l.n + '</span><div class="kv-b">' +
        '<div class="kv-t">' + l.t + ' <span class="pill p-gold" style="margin-left:2px">' + l.place + '</span></div>' +
        '<div class="kv-notes">' + notes + '</div>' +
        '<div class="kv-s when"><b>언제</b>' + l.when + '</div>' +
        '<div class="kv-s warn"><b>주의</b>' + l.warn + '</div>' +
      '</div></div>';
    }).join('');
    var secChk = SECOND_CHECKS.map(function (c) {
      var on = !!LS.checks[c[0]];
      return '<button class="chkrow' + (on ? ' on' : '') + '" type="button" data-act="chk2-toggle" data-key="' + c[0] + '">' +
        '<span class="ck gold' + (on ? ' on' : '') + '">' + ICON.check + '</span>' +
        '<span style="flex:1"><b>' + c[1] + '</b><span>' + c[2] + '</span></span>' +
      '</button>';
    }).join('');
    var recipes = SECOND_RECIPES.map(function (r) {
      return '<div class="kv"><span class="kv-n">' + r.n + '</span><div class="kv-b">' +
        '<div class="kv-t">' + r.t + ' <span class="pill p-gold" style="margin-left:2px">' + r.place + '</span></div>' +
        '<div class="kv-notes">' + r.notes.map(function (n) { return '<span class="note-chip">' + n + '</span>'; }).join('') + '</div>' +
        '<div class="kv-s"><b style="color:var(--gold-2)">톤</b>' + r.tone + '</div>' +
        '<div class="kv-s warn"><b>금지</b>' + r.ban + '</div>' +
      '</div></div>';
    }).join('');

    var verses = VERSES.map(function (v, i) {
      return '<div class="verse"><div class="verse-ref">' + v.ref + '</div><div class="verse-txt">' + v.txt + '</div>' +
        '<div class="verse-foot"><button class="btn" type="button" data-act="verse-copy" data-i="' + i + '">' + ICON.copy + '문구 복사</button></div></div>';
    }).join('');

    document.getElementById('tab-library').innerHTML = '' +
      '<div class="pad">' +
        '<div class="sh" style="margin-top:16px"><div><div class="sh-k">REJOICE 2027 · 교재</div><div class="sh-t">자료실</div></div><div class="sh-r">4종</div></div>' +
        '<div>' + books + '</div>' +
      '</div>' +
      '<div class="pad">' +
        '<div class="sec">' +
          '<div class="sh"><div><div class="sh-k">PLAYBOOK · 빠른 카드</div><div class="sh-t">오른손 애드립 · 세컨 체크리스트</div></div></div>' +
          '<div class="card">' +
            '<div class="row-between" style="margin-bottom:9px"><div class="sh-t" style="font-size:14.5px">세컨 건반 체크리스트</div><span class="pill p-gold">4줄</span></div>' +
            '<div style="display:flex;flex-direction:column;gap:7px">' + secChk + '</div>' +
          '</div>' +
          '<div class="card">' +
            '<div class="row-between" style="margin-bottom:9px"><div class="sh-t" style="font-size:14.5px">애드립 · 필인 안전 수칙</div><span class="pill p-navy">3</span></div>' +
            '<div class="kvlist">' + safe + '</div>' +
          '</div>' +
          '<details class="acc" style="margin-top:10px"><summary><span><b>오른손 애드립 · 필인 라인 8</b><em>C키 기준 · 8분음표</em></span><i></i></summary><div class="acc-body"><div class="kvlist">' + licks + '</div></div></details>' +
          '<details class="acc" style="margin-top:8px"><summary><span><b>세컨 보이싱 레시피 5종</b><em>톤 설정 · 금지</em></span><i></i></summary><div class="acc-body"><div class="kvlist">' + recipes + '</div></div></details>' +
        '</div>' +
        '<div class="sec">' +
          '<div class="sh"><div><div class="sh-k">WORD · 말씀</div><div class="sh-t">말씀 · 나눔 문구</div></div><div class="sh-r">눌러서 복사</div></div>' +
          verses +
        '</div>' +
      '</div>';
  }

  /* ───────────────────────── OPS · INSTALL ───────────────────────── */
  function calcNums() {
    var b = Number(LS.calc.budget) || 0, w = Number(LS.calc.weeks) || 0, p = Number(LS.calc.people) || 0;
    return { b: b, w: w, p: p };
  }
  function calcOutHtml() {
    var n = calcNums();
    if (n.b <= 0 || n.w <= 0 || n.p <= 0) {
      return '<div class="calc-out-k">WEEKLY BUDGET · 회당 예산</div><div class="calc-big"><div><small>회당 예산</small><b>—</b></div><div><small>1인당</small><b>—</b></div></div><div class="calc-foot">예산 · 주수 · 인원을 1 이상으로 넣어 주세요.</div>';
    }
    var weekly = n.b / n.w;
    var per = weekly / n.p;
    var total6 = 6000 * n.p * n.w;
    var diff = total6 - n.b;
    var diffTxt;
    if (diff > 0) diffTxt = '예산보다 <b class="over">' + num(diff) + '원</b> 많아요';
    else if (diff < 0) diffTxt = '예산보다 <b>' + num(-diff) + '원</b> 남아요';
    else diffTxt = '예산에 <b>딱 맞아요</b>';
    return '<div class="calc-out-k">WEEKLY BUDGET · 회당 예산</div>' +
      '<div class="calc-big">' +
        '<div><small>회당 예산</small><b>' + num(weekly) + '<em>원</em></b></div>' +
        '<div><small>1인당 (' + num(n.p) + '명)</small><b>' + num(per) + '<em>원</em></b></div>' +
      '</div>' +
      '<div class="calc-foot">1인 6,000원 × ' + num(n.p) + '명 × ' + num(n.w) + '주 = <b>' + num(total6) + '원</b> — ' + diffTxt + '</div>';
  }

  function teeDetailHtml() {
    var sel = LS.tee.size;
    if (!sel) return '평소 잘 맞는 맨투맨을 바닥에 펼쳐 가슴단면·총길이를 비교해 보고, <b>표에서 내 사이즈를 눌러</b> 실측값을 확인해 보세요.';
    var s = null;
    for (var i = 0; i < TEE_SIZES.length; i++) if (TEE_SIZES[i].size === sel) s = TEE_SIZES[i];
    if (!s) return '';
    return '선택한 사이즈 <b>' + s.size + '</b> — 총길이 ' + s.len + 'cm · 가슴단면 ' + s.chest + 'cm · 어깨단면 ' + s.shoulder + 'cm · 소매길이 ' + s.sleeve + 'cm';
  }

  function shirtBoxHtml() {
    var rows = TEE_SIZES.map(function (s) {
      return '<tr data-act="tee-size" data-size="' + s.size + '"' + (LS.tee.size === s.size ? ' class="sel"' : '') + '>' +
        '<td>' + s.size + '</td><td>' + s.len + '</td><td>' + s.chest + '</td><td>' + s.shoulder + '</td><td>' + s.sleeve + '</td></tr>';
    }).join('');
    var tallyCells = TEE_SIZES.map(function (s) {
      var k = s.size;
      return '<div><span>' + k + '</span><div class="tctl"><button type="button" data-act="tally" data-key="' + k + '" data-dir="-1" aria-label="' + k + ' 빼기">−</button><b>' + (LS.tee.tally[k] || 0) + '</b><button type="button" data-act="tally" data-key="' + k + '" data-dir="1" aria-label="' + k + ' 더하기">+</button></div></div>';
    }).join('');
    var totalTally = TEE_SIZES.reduce(function (a, s) { return a + (LS.tee.tally[s.size] || 0); }, 0);
    return '' +
      '<div class="spec-chips">' +
        '<span class="spec">비캔버스 특양면 오버핏</span><span class="spec">멜란지 그레이</span>' +
        '<span class="spec gold">네이비 #0A2C59 1도 인쇄</span><span class="spec">S ~ 3XL</span>' +
      '</div>' +
      '<div class="spec-chips" style="margin-top:5px"><span class="spec">앞면 가로 28cm (가슴 중앙)</span><span class="spec">뒷면 가로 9cm (목 아래 3~5cm)</span></div>' +
      '<div class="price-row">' +
        '<div><span>24장 주문가</span><b>488,750원</b></div>' +
        '<div><span>1인 부담</span><b>12,000원</b></div>' +
        '<div><span>예산 잔액</span><b>13,250원</b></div>' +
      '</div>' +
      '<table class="sztable"><thead><tr><th>사이즈</th><th>총길이</th><th>가슴단면</th><th>어깨단면</th><th>소매길이</th></tr></thead><tbody>' + rows + '</tbody></table>' +
      '<div class="sz-detail">' + teeDetailHtml() + '</div>' +
      '<div class="row-between" style="margin-top:13px"><span class="small muted" style="font-weight:600">사이즈 수합 <b style="color:var(--navy)">' + totalTally + '벌</b></span><button class="btn ghost sm" type="button" data-act="tally-reset">수합 초기화</button></div>' +
      '<div class="tally">' + tallyCells + '</div>';
  }

  function installBtnLabel() {
    if (isStandalone()) return '이미 앱으로 실행 중';
    if (deferredPrompt) return '홈 화면에 앱 설치';
    if (isIOS()) return 'iPhone 설치 방법 보기';
    return '설치 방법 보기';
  }

  function stepsHtml(os) {
    if (os === 'ios') {
      return '' +
        '<div class="step"><span class="step-n">1</span><div class="step-b"><b>Safari</b>로 이 페이지 열기 — 카톡 안에서 열었다면 오른쪽 위 <b>⋯</b> → <b>「Safari로 열기」</b></div></div>' +
        '<div class="step"><span class="step-n">2</span><div class="step-b">하단 가운데 <b>공유 버튼</b> <span class="inline-ic">' + '<svg viewBox="0 0 24 24"><path d="M12 15V4M8.2 7.5 12 3.7l3.8 3.8"/><path d="M5.5 12v6.5a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2V12"/></svg>' + '</span> 누르기</div></div>' +
        '<div class="step"><span class="step-n">3</span><div class="step-b">목록을 아래로 내려 <b>「홈 화면에 추가」</b> 선택</div></div>' +
        '<div class="step"><span class="step-n">4</span><div class="step-b">오른쪽 위 <b>「추가」</b> → 홈 화면에 <b>REJOICE</b> 아이콘 생성 ✓</div></div>';
    }
    return '' +
      '<div class="step"><span class="step-n">1</span><div class="step-b"><b>Chrome</b>으로 이 페이지 열기 — 카톡에서 열었다면 오른쪽 위 <b>⋯</b> → <b>「다른 브라우저에서 열기」</b></div></div>' +
      '<div class="step"><span class="step-n">2</span><div class="step-b">위의 <b>「홈 화면에 앱 설치」</b> 버튼 누르기 — 안 보이면 주소창 오른쪽 <b>⋮</b> 메뉴</div></div>' +
      '<div class="step"><span class="step-n">3</span><div class="step-b"><b>「앱 설치」</b> 또는 <b>「홈 화면에 추가」</b> 선택</div></div>' +
      '<div class="step"><span class="step-n">4</span><div class="step-b"><b>설치</b>를 누르면 홈 화면에 <b>REJOICE</b> 아이콘 생성 — 앱처럼 열려요 ✓</div></div>';
  }

  function renderOps() {
    var n = calcNums();
    var standalone = isStandalone();
    var stateTxt, stateCls;
    if (standalone) { stateTxt = '지금 홈 화면 앱처럼 실행 중이에요'; stateCls = ' ok'; }
    else if (deferredPrompt) { stateTxt = '이 브라우저는 바로 설치할 수 있어요'; stateCls = ' ok'; }
    else if (isIOS()) { stateTxt = '아이폰은 Safari 공유 → 홈 화면에 추가로 설치해요'; stateCls = ''; }
    else { stateTxt = 'Chrome 주소창 ⋮ 메뉴에서도 설치할 수 있어요'; stateCls = ''; }

    var osTabs = '<div class="os-tab">' +
      '<button type="button" data-act="os-tab" data-os="android" class="' + (UI.os === 'android' ? 'on' : '') + '">' + ICON.android + 'Android</button>' +
      '<button type="button" data-act="os-tab" data-os="ios" class="' + (UI.os === 'ios' ? 'on' : '') + '">' + ICON.apple + 'iPhone</button>' +
    '</div>';

    var sheetUrl = LS.settings.sheetUrl || '';
    var resInputs = BOOKS.map(function (b) {
      return '<div class="setrow"><label for="set_' + b.key + '">' + b.title + '</label><input id="set_' + b.key + '" type="url" inputmode="url" data-setting="res:' + b.key + '" placeholder="https://..." value="' + esc(LS.settings.resources[b.key] || '') + '"></div>';
    }).join('');

    var sortedChecks = []; // noop to keep structure

    document.getElementById('tab-ops').innerHTML = '' +
      '<div class="pad">' +
        '<div class="sh" style="margin-top:16px"><div><div class="sh-k">BUDGET · 금요 저녁</div><div class="sh-t">식비 정산 계산기</div></div><div class="sh-r">기본값 불러오기</div></div>' +
        '<div class="card" id="foodCard" style="scroll-margin-top:76px">' +
          '<div class="calc-grid">' +
            '<div class="fld"><label for="calcBudget">연 예산</label><div class="inp"><input id="calcBudget" type="text" inputmode="numeric" autocomplete="off" value="' + (n.b ? num(n.b) : '') + '"><span class="unit">원</span></div></div>' +
            '<div class="fld"><label for="calcWeeks">진행 주수</label><div class="inp"><input id="calcWeeks" type="number" inputmode="numeric" min="1" max="53" value="' + n.w + '"><span class="unit">주</span></div></div>' +
            '<div class="fld"><label for="calcPeople">인원</label><div class="inp"><input id="calcPeople" type="number" inputmode="numeric" min="1" value="' + n.p + '"><span class="unit">명</span></div></div>' +
          '</div>' +
          '<div class="calc-out" id="calcOut">' + calcOutHtml() + '</div>' +
          '<div class="row-between" style="margin-top:11px"><span class="tiny muted" style="line-height:1.4">360만 원 = 1년 치 순수 식비 전용<br>1/15~12/31 금요일 51회 중 8회 제외 → 43주</span><button class="btn ghost sm" type="button" data-act="calc-reset">기본값</button></div>' +
          '<details class="acc" style="margin-top:11px"><summary><span><b>월별 진행 주수 · 제외 8회</b><em>합계 43주</em></span><i></i></summary><div class="acc-body">' +
            '<div class="mdays">' + MONTH_WEEKS.map(function (w, i) { return '<div><b>' + w + '</b><span>' + (i + 1) + '월</span></div>'; }).join('') + '</div>' +
            '<div class="keep-note" style="margin-top:8px">제외: 2/5 설 전날 · 2/12 2청 겨울수련회 · 2/19 1청 겨울수련회 · 6/25 리더수련회 · 8/13 청년부 수련회 · 9/10 팀소풍 · 12/24 성탄전야 · 12/31 송구영신예배</div>' +
            '<div class="keep-note" style="margin-top:5px">포함: MT 3회(1/15 새내기 · 2/26 리더십 · 4/9 2청팀) · 3/26 성금요일</div>' +
          '</div></details>' +
        '</div>' +

        '<div class="sec">' +
          '<div class="sh"><div><div class="sh-k">TEAM TEE · 단체복</div><div class="sh-t">맨투맨 단체복 안내</div></div><div class="sh-r">확정안</div></div>' +
          '<div class="card" id="shirtBox">' + shirtBoxHtml() + '</div>' +
        '</div>' +

        '<div class="sec" id="installSec" style="scroll-margin-top:76px">' +
          '<div class="sh"><div><div class="sh-k">INSTALL · 앱 설치</div><div class="sh-t">홈 화면에 앱처럼 설치</div></div></div>' +
          '<div class="install-card">' +
            '<div class="install-top">' +
              '<div class="install-ic"><img src="icons/icon-192.png" alt="REJOICE 앱 아이콘"></div>' +
              '<div><h3>REJOICE 찬양팀 2027</h3><p>한 번 설치하면 인터넷 없이도 열리고, 홈 화면 아이콘으로 바로 들어가요.</p></div>' +
            '</div>' +
            '<button class="install-btn" type="button" data-act="install" id="installBtn">' + ICON.install + '<span>' + installBtnLabel() + '</span></button>' +
            '<div class="install-state' + stateCls + '"><i></i>' + stateTxt + '</div>' +
          '</div>' +
          '<div class="card qr-card">' +
            '<img class="qr-img" src="assets/qr.png" alt="REJOICE 앱 설치 QR 코드">' +
            '<div class="qr-side">' +
              '<b>팀원에게 링크 · QR 공유</b>' +
              '<p>카메라로 QR을 찍거나 링크를 복사해 단톡에 붙여 주세요.</p>' +
              '<div class="urlbox">' + APP_URL + '</div>' +
              '<div style="display:flex;gap:6px;margin-top:8px;flex-wrap:wrap"><button class="btn sm" type="button" data-act="copy-link">링크 복사</button><button class="btn ghost sm" type="button" data-act="quick-share">단톡 문구 복사</button></div>' +
            '</div>' +
          '</div>' +
          '<div class="card" id="guideCard" style="scroll-margin-top:76px">' +
            '<div class="row-between" style="margin-bottom:2px"><div class="sh-t" style="font-size:15px">설치 방법</div><span class="tiny muted">OS에 맞게 따라 하기</span></div>' +
            osTabs +
            '<div class="steps">' + stepsHtml(UI.os) + '</div>' +
          '</div>' +
        '</div>' +

        '<div class="sec">' +
          '<div class="sh"><div><div class="sh-k">LINKS · 팀 전용</div><div class="sh-t">링크 설정</div></div></div>' +
          '<div class="card">' +
            '<span class="small" style="color:var(--ink-2);font-weight:500;line-height:1.5">팀 전용 링크는 공개 앱에 넣지 않았어요. 여기에 붙여 넣으면 <b>이 기기에만</b> 저장돼요.</span>' +
            '<div class="setrow"><label for="set_sheet">순서정리표 (구글 시트)</label><input id="set_sheet" type="url" inputmode="url" data-setting="sheet" placeholder="https://docs.google.com/spreadsheets/..." value="' + esc(sheetUrl) + '"></div>' +
            resInputs +
          '</div>' +
        '</div>' +
      '</div>';
  }

  function updateCalcOut() {
    var out = document.getElementById('calcOut');
    if (out) out.innerHTML = calcOutHtml();
  }
  function updateShirtBox() {
    var box = document.getElementById('shirtBox');
    if (box) box.innerHTML = shirtBoxHtml();
  }

  /* ───────────────────────── iOS install sheet ───────────────────────── */
  function openIosSheet() {
    var html = '<p>사파리에서 <b>홈 화면에 추가</b>만 누르면 아이콘으로 바로 열려요. 주소창 없는 앱처럼 써요.</p>' +
      '<div class="ios-steps"><div class="steps">' + stepsHtml('ios') + '</div></div>' +
      '<div class="sheet-acts"><button class="btn ghost" type="button" data-sheet="ios-close">알겠어요</button><button class="btn gold" type="button" data-sheet="ios-never">다시 안 볼게요</button></div>';
    openSheet('아이폰 홈 화면에 추가하기', html, function (body) {
      body.querySelector('[data-sheet="ios-close"]').addEventListener('click', closeSheet);
      body.querySelector('[data-sheet="ios-never"]').addEventListener('click', function () {
        lsSet(K.iosHint, true);
        closeSheet();
      });
    });
  }

  /* ───────────────────────── tabs ───────────────────────── */
  function renderTab(name) {
    if (name === 'home') renderHome();
    else if (name === 'order') renderOrder();
    else if (name === 'schedule') renderSchedule();
    else if (name === 'library') renderLibrary();
    else if (name === 'ops') renderOps();
  }
  function setTab(name, opts) {
    UI.tab = name;
    var tabs = document.querySelectorAll('.tab');
    for (var i = 0; i < tabs.length; i++) tabs[i].hidden = tabs[i].dataset.tab !== name;
    var btns = document.querySelectorAll('.tabbtn');
    for (var j = 0; j < btns.length; j++) btns[j].classList.toggle('on', btns[j].dataset.tab === name);
    renderTab(name);
    window.scrollTo(0, 0);
    if (opts && opts.scrollTo) {
      var id = opts.scrollTo;
      setTimeout(function () {
        var el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 80);
    }
  }

  /* ───────────────────────── event wiring ───────────────────────── */
  document.getElementById('tabbar').addEventListener('click', function (e) {
    var b = e.target.closest('.tabbtn');
    if (!b) return;
    setTab(b.dataset.tab);
  });

  scrimEl.addEventListener('click', closeSheet);
  document.getElementById('sheetClose').addEventListener('click', closeSheet);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !sheetEl.hidden) closeSheet();
    if (e.key === 'Enter' && e.target && e.target.id === 'noticeInput') { e.preventDefault(); addNotice(); }
    if (e.key === 'Enter' && e.target && e.target.id === 'contiInput') { e.preventDefault(); addConti(); }
  });

  function addConti() {
    var inp = document.getElementById('contiInput');
    var v = (inp.value || '').trim();
    if (!v) { toast('순서 항목을 적어 주세요'); inp.focus(); return; }
    var date = getDateKey();
    getConti(date).push({ id: uid(), text: v, done: false });
    lsSet(K.conti, LS.conti);
    renderOrder();
    var ci = document.getElementById('contiInput'); if (ci) ci.focus();
  }

  function findNotice(id) {
    for (var i = 0; i < LS.notices.length; i++) if (LS.notices[i].id === id) return i;
    return -1;
  }

  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-act],[data-sub],[data-mood],[data-month],[data-size]');
    if (!el) return;
    var act = el.dataset.act;

    /* segmented sub-tab */
    if (el.dataset.sub) { UI.sub = el.dataset.sub; renderOrder(); return; }
    if (el.dataset.mood) { UI.mood = el.dataset.mood; renderOrder(); return; }
    if (el.dataset.month) { UI.month = el.dataset.month; renderSchedule(); return; }

    switch (act) {
      /* ── home notices ── */
      case 'notice-add': addNotice(); break;
      case 'notice-toggle': {
        var i = findNotice(el.dataset.id); if (i < 0) break;
        LS.notices[i].done = !LS.notices[i].done; lsSet(K.notices, LS.notices); renderHome(); break;
      }
      case 'notice-pin': {
        var p = findNotice(el.dataset.id); if (p < 0) break;
        LS.notices[p].pinned = !LS.notices[p].pinned; LS.notices[p].pinnedAt = LS.notices[p].pinned ? Date.now() : 0; lsSet(K.notices, LS.notices); renderHome(); break;
      }
      case 'notice-edit': {
        var ed = findNotice(el.dataset.id); if (ed < 0) break;
        fieldSheet({
          title: '공지 · 체크 수정', label: '내용', value: LS.notices[ed].text, multiline: true, required: true, saveLabel: '수정',
          save: function (v) { LS.notices[ed].text = v; lsSet(K.notices, LS.notices); renderHome(); toast('수정했어요'); }
        });
        break;
      }
      case 'notice-del': {
        var di = findNotice(el.dataset.id); if (di < 0) break;
        var removed = LS.notices.splice(di, 1)[0];
        lsSet(K.notices, LS.notices); renderHome();
        toast('삭제했어요');
        break;
      }

      /* ── quick actions ── */
      case 'quick-install': setTab('ops', { scrollTo: 'installSec' }); break;
      case 'quick-code': UI.sub = 'code'; setTab('order'); break;
      case 'quick-food': setTab('ops', { scrollTo: 'foodCard' }); break;
      case 'quick-share': copyText(SHARE_TEXT, '단톡 공유 문구를 복사했어요'); break;

      /* ── conti ── */
      case 'conti-toggle': {
        var items = getConti(getDateKey());
        for (var a = 0; a < items.length; a++) if (items[a].id === el.dataset.id) items[a].done = !items[a].done;
        lsSet(K.conti, LS.conti); renderOrder(); break;
      }
      case 'conti-edit': {
        var items2 = getConti(getDateKey());
        var target = null;
        for (var b = 0; b < items2.length; b++) if (items2[b].id === el.dataset.id) target = items2[b];
        if (!target) break;
        fieldSheet({
          title: '순서 항목 수정', label: '항목 이름 (곡 제목을 덧붙여도 좋아요)', value: target.text, required: true, saveLabel: '수정',
          save: function (v) { target.text = v; lsSet(K.conti, LS.conti); renderOrder(); toast('수정했어요'); }
        });
        break;
      }
      case 'conti-del': {
        var items3 = getConti(getDateKey());
        LS.conti[getDateKey()] = items3.filter(function (it) { return it.id !== el.dataset.id; });
        lsSet(K.conti, LS.conti); renderOrder(); break;
      }
      case 'conti-add': addConti(); break;
      case 'conti-reset': {
        LS.conti[getDateKey()] = CONTI_TEMPLATE.map(function (t) { return { id: uid(), text: t, done: false }; });
        lsSet(K.conti, LS.conti); renderOrder(); toast('기본 순서로 되돌렸어요'); break;
      }

      /* ── parts ── */
      case 'part-toggle': {
        var key = el.dataset.part;
        var st = LS.parts[key] || {};
        st.done = !st.done; LS.parts[key] = st;
        lsSet(K.parts, LS.parts); renderOrder(); break;
      }

      /* ── code sheet link ── */
      case 'sheet-open': {
        var inp = document.getElementById('sheetUrlInput');
        var u = inp ? inp.value.trim() : LS.settings.sheetUrl;
        if (!u) { toast('먼저 순서정리표 주소를 붙여 넣어 주세요'); if (inp) inp.focus(); break; }
        if (!/^https?:\/\//i.test(u)) { toast('https://로 시작하는 주소를 넣어 주세요'); break; }
        LS.settings.sheetUrl = u; lsSet(K.settings, LS.settings);
        window.open(u, '_blank', 'noopener');
        break;
      }

      /* ── schedule ── */
      case 'sched-toggle': {
        var id = el.dataset.id;
        LS.sched.checks[id] = !LS.sched.checks[id];
        lsSet(K.sched, LS.sched); renderSchedule(); break;
      }
      case 'sched-del': {
        LS.sched.custom = LS.sched.custom.filter(function (c) { return c.id !== el.dataset.id; });
        lsSet(K.sched, LS.sched); renderSchedule(); toast('내 일정을 지웠어요'); break;
      }
      case 'sched-add': {
        var defDate = ymd(today0());
        var html = '<label class="field-lbl" for="nsDate">날짜</label><input class="sheet-inp" id="nsDate" type="date" value="' + defDate + '">' +
          '<label class="field-lbl" for="nsTitle">일정 이름</label><input class="sheet-inp" id="nsTitle" type="text" placeholder="예: 리허설 · 특송 연습" maxlength="80">' +
          '<div class="sheet-acts"><button class="btn ghost" type="button" id="nsCancel">취소</button><button class="btn gold" type="button" id="nsSave">추가</button></div>';
        openSheet('내 일정 추가', html, function (body) {
          var titleInp = body.querySelector('#nsTitle');
          body.querySelector('#nsCancel').addEventListener('click', closeSheet);
          body.querySelector('#nsSave').addEventListener('click', function () {
            var d = body.querySelector('#nsDate').value;
            var t = titleInp.value.trim();
            if (!d) { toast('날짜를 골라 주세요'); return; }
            if (!t) { toast('일정 이름을 적어 주세요'); titleInp.focus(); return; }
            LS.sched.custom.push({ id: uid(), date: d, title: t });
            lsSet(K.sched, LS.sched);
            closeSheet();
            var mo = String(parseInt(d.slice(5, 7), 10));
            if (UI.month !== 'all' && UI.month !== mo) UI.month = 'all';
            renderSchedule();
            toast('내 일정을 추가했어요');
          });
          titleInp.addEventListener('keydown', function (ev) { if (ev.key === 'Enter') { ev.preventDefault(); body.querySelector('#nsSave').click(); } });
        });
        break;
      }

      /* ── library ── */
      case 'res-edit': {
        var rk = el.dataset.res;
        var book = null;
        for (var k = 0; k < BOOKS.length; k++) if (BOOKS[k].key === rk) book = BOOKS[k];
        fieldSheet({
          title: (book ? book.title : '자료') + ' · 링크',
          desc: '팀 드라이브·파일 링크를 붙여 넣으면 <b>이 기기에만</b> 저장돼요. (공개 앱에는 들어가지 않아요)',
          label: '링크 주소', type: 'url', value: LS.settings.resources[rk] || '', placeholder: 'https://...', required: true, saveLabel: '저장',
          save: function (v) {
            if (!/^https?:\/\//i.test(v)) { toast('https://로 시작하는 주소를 넣어 주세요'); return; }
            LS.settings.resources[rk] = v; lsSet(K.settings, LS.settings); renderLibrary(); toast('링크를 저장했어요');
          }
        });
        break;
      }
      case 'verse-copy': {
        var v = VERSES[Number(el.dataset.i)];
        if (v) copyText(v.ref + ' ' + v.txt, v.ref + ' 문구를 복사했어요');
        break;
      }
      case 'chk2-toggle': {
        var ck = el.dataset.key;
        LS.checks[ck] = !LS.checks[ck];
        lsSet(K.checks, LS.checks); renderLibrary(); break;
      }

      /* ── ops ── */
      case 'calc-reset':
        LS.calc = { budget: 3600000, weeks: 43, people: 14 }; lsSet(K.calc, LS.calc); renderOps(); toast('기본값으로 돌렸어요'); break;
      case 'tee-size':
        LS.tee.size = el.dataset.size; lsSet(K.tee, LS.tee); updateShirtBox(); break;
      case 'tally': {
        var tk = el.dataset.key, dir = Number(el.dataset.dir);
        LS.tee.tally[tk] = Math.max(0, (LS.tee.tally[tk] || 0) + dir);
        lsSet(K.tee, LS.tee); updateShirtBox(); break;
      }
      case 'tally-reset': {
        LS.tee.tally = { S: 0, M: 0, L: 0, XL: 0, '2XL': 0, '3XL': 0 };
        lsSet(K.tee, LS.tee); updateShirtBox(); toast('수합을 비웠어요'); break;
      }
      case 'install': {
        if (isStandalone()) { toast('이미 앱처럼 실행 중이에요'); break; }
        if (deferredPrompt) {
          deferredPrompt.prompt();
          deferredPrompt.userChoice.then(function (c) {
            if (c && c.outcome === 'accepted') toast('설치를 시작했어요');
            deferredPrompt = null; renderOps();
          }, function () { deferredPrompt = null; renderOps(); });
        } else if (isIOS()) {
          openIosSheet();
        } else {
          UI.os = 'android'; renderOps();
          var g = document.getElementById('guideCard'); if (g) g.scrollIntoView({ behavior: 'smooth', block: 'center' });
          toast('아래 설치 방법을 따라 해 주세요');
        }
        break;
      }
      case 'os-tab':
        UI.os = el.dataset.os; renderOps(); break;
      case 'copy-link':
        copyText(APP_URL, '앱 링크를 복사했어요'); break;
    }
  });

  document.addEventListener('input', function (e) {
    var t = e.target;
    if (!t) return;
    if (t.id === 'calcBudget' || t.id === 'calcWeeks' || t.id === 'calcPeople') {
      LS.calc.budget = t.id === 'calcBudget' ? Number(t.value.replace(/[^0-9]/g, '')) : LS.calc.budget;
      LS.calc.weeks = t.id === 'calcWeeks' ? Number(t.value) : LS.calc.weeks;
      LS.calc.people = t.id === 'calcPeople' ? Number(t.value) : LS.calc.people;
      lsSet(K.calc, LS.calc);
      updateCalcOut();
      return;
    }
    if (t.dataset && t.dataset.partmemo) {
      var k = t.dataset.partmemo;
      var st = LS.parts[k] || {};
      st.memo = t.value;
      LS.parts[k] = st;
      lsSet(K.parts, LS.parts);
      return;
    }
    if (t.id === 'sheetUrlInput') {
      LS.settings.sheetUrl = t.value.trim();
      lsSet(K.settings, LS.settings);
      var ss = document.getElementById('set_sheet');
      if (ss && ss.value !== t.value.trim()) ss.value = t.value.trim();
      return;
    }
    if (t.dataset && t.dataset.setting) {
      applySetting(t.dataset.setting, t.value.trim());
    }
  });

  document.addEventListener('change', function (e) {
    var t = e.target;
    if (!t) return;
    if (t.id === 'calcBudget') {
      t.value = LS.calc.budget ? num(LS.calc.budget) : '';
      updateCalcOut();
      return;
    }
    if (t.id === 'contiDate' && t.value) {
      UI.contiDate = t.value; renderOrder(); return;
    }
    if (t.id === 'sheetUrlInput') {
      LS.settings.sheetUrl = t.value.trim(); lsSet(K.settings, LS.settings);
      var ss = document.getElementById('set_sheet');
      if (ss) ss.value = t.value.trim();
      return;
    }
    if (t.dataset && t.dataset.setting) {
      applySetting(t.dataset.setting, t.value.trim());
      toast('저장했어요');
    }
  });

  function applySetting(key, val) {
    if (val && !/^https?:\/\//i.test(val)) { toast('https://로 시작하는 주소를 넣어 주세요'); return; }
    if (key === 'sheet') LS.settings.sheetUrl = val;
    else if (key.indexOf('res:') === 0) LS.settings.resources[key.slice(4)] = val;
    lsSet(K.settings, LS.settings);
  }

  /* ───────────────────────── PWA ───────────────────────── */
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferredPrompt = e;
    if (UI.tab === 'ops') renderOps();
  });
  window.addEventListener('appinstalled', function () {
    deferredPrompt = null;
    toast('홈 화면에 설치됐어요');
    if (UI.tab === 'ops') renderOps();
  });
  window.addEventListener('load', function () {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('./sw.js').catch(function () {});
    }
  });

  /* ───────────────────────── boot ───────────────────────── */
  renderHome();
  renderOrder();
  renderSchedule();
  renderLibrary();
  renderOps();
  setTab('home');

  if (isIOS() && !isStandalone() && !lsGet(K.iosHint, false)) {
    setTimeout(function () {
      if (sheetEl.hidden) openIosSheet();
    }, 1400);
  }
})();
