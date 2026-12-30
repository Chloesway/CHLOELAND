/* REJOICE 찬양팀 2027 — app.js v3.8.0 (v3.7: 🎼 악보 전용 자료실 · 콘티연습실형 콘티 · v3.8: 📊 식비 지출 장부 → 구글 드라이브 시트 연동 — CSV 내려받기 · 시트 복붙 복사 · 드라이브 시트 열기 · 자동 업로드 웹훅) */
(function () {
  'use strict';

  var APP_VERSION = '3.8.0';
  var APP_URL = 'https://chloesway.github.io/CHLOELAND/rejoice-worship-app/';
  /* v3.8: 구글 드라이브 「예산·회비」 폴더의 리조이스 식비 지출 장부(2027) */
  var BUDGET_SHEET_URL = 'https://docs.google.com/spreadsheets/d/18oBHFSBczGsJ6g0OhJDHvq9dWIYFGEx0y4uJOVnRInE/edit';
  var K = {
    notices: 'rejoice.v2.notices',
    settings: 'rejoice.v2.settings',
    conti: 'rejoice.v2.conti',
    parts: 'rejoice.v2.parts',
    sched: 'rejoice.v2.schedule',
    checks: 'rejoice.v2.checks',
    calc: 'rejoice.v2.calc',
    iosHint: 'rejoice.v2.iosHintDismissed',
    songs: 'rejoice.v2.songs',
    memos: 'rejoice.v2.memos',
    meta: 'rejoice.v2.meta',
    autoBackup: 'rejoice.v2.autoBackup',
    noticeDone: 'rejoice.v3.noticeDone'
  };
  var K1 = {
    notices: 'rejoice.v1.notices',
    settings: 'rejoice.v1.settings',
    conti: 'rejoice.v1.conti',
    parts: 'rejoice.v1.parts',
    sched: 'rejoice.v1.schedule',
    checks: 'rejoice.v1.checks',
    calc: 'rejoice.v1.calc',
    iosHint: 'rejoice.v1.iosHintDismissed'
  };
  var DATA_KEYS = ['notices', 'settings', 'conti', 'parts', 'sched', 'checks', 'calc', 'iosHint', 'songs', 'memos'];

  /* ───────────── v3.0 클라우드(Supabase) 헬퍼 ───────────── */
  function RC() { return window.RejoiceCloud || null; }
  function loggedIn() { var c = RC(); return !!(c && c.isLoggedIn()); }
  function cloudOn() { var c = RC(); return !!(c && c.isLoggedIn() && c.S && c.S.ready); }
  function isExec() { var c = RC(); return !!(c && c.isExec()); }
  function isLeader() { var c = RC(); return !!(c && c.isLeader && c.isLeader()); }
  /* v3.6: 실제 권한(realIsExec/realIsLeader) — 미리보기 스위치 노출에만 사용 · previewOn() = 팀원 화면 미리보기 중 */
  function realIsExec() { var c = RC(); return !!(c && (c.realIsExec ? c.realIsExec() : c.isExec())); }
  function realIsLeader() { var c = RC(); return !!(c && (c.realIsLeader ? c.realIsLeader() : (c.isLeader && c.isLeader()))); }
  function previewOn() { var c = RC(); return !!(c && c.isPreview && c.isPreview()); }
  function myUid() { var c = RC(); return (c && c.S && c.S.user) ? c.S.user.id : null; }
  function cloudErr() { var c = RC(); if (c && c.S && c.S.error) { toast(c.S.error); c.clearError(); } }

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
  function addDaysStr(s, n) { var d = parseYmd(s); d.setDate(d.getDate() + n); return ymd(d); }
  function nextFridayStr() {
    var t = today0(); var dow = t.getDay(); var diff = (5 - dow + 7) % 7;
    return ymd(new Date(t.getFullYear(), t.getMonth(), t.getDate() + diff));
  }
  function fmtMD(s) { var p = s.split('-'); return p[1] + '.' + p[2]; }
  function fmtFull(s) {
    var d = parseYmd(s);
    return d.getFullYear() + '. ' + String(d.getMonth() + 1).padStart(2, '0') + '. ' + String(d.getDate()).padStart(2, '0') + ' (' + WD[d.getDay()] + ')';
  }
  function fmtCardDate(s) {
    var d = parseYmd(s);
    var wd = d.getDay() === 0 ? '주일' : WD[d.getDay()] + '요일';
    return d.getFullYear() + '. ' + (d.getMonth() + 1) + '. ' + d.getDate() + ' (' + wd + ')';
  }
  function isIOS() {
    var ua = navigator.userAgent || '';
    return /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  }
  function isStandalone() {
    return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true;
  }
  function ytId(url) {
    if (!url) return '';
    var m = String(url).match(/(?:v=|youtu\.be\/|embed\/|shorts\/|live\/)([A-Za-z0-9_-]{11})/);
    if (m) return m[1];
    var t = String(url).trim();
    return /^[A-Za-z0-9_-]{11}$/.test(t) ? t : '';
  }
  function fmtSec(s) {
    s = Math.max(0, Math.floor(s || 0));
    var m = Math.floor(s / 60), r = s % 60;
    return m + ':' + String(r).padStart(2, '0');
  }
  function parseSec(str) {
    var p = String(str || '').trim().split(':').map(Number);
    if (p.length === 2 && !isNaN(p[0]) && !isNaN(p[1])) return p[0] * 60 + p[1];
    var n = Number(str);
    return isNaN(n) ? 0 : Math.max(0, Math.round(n));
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
    apple: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16.4 12.9c0-2.2 1.8-3.3 1.9-3.4-1-1.5-2.6-1.7-3.2-1.7-1.4-.1-2.6.8-3.3.8-.7 0-1.7-.8-2.8-.8-1.4 0-2.8.9-3.5 2.2-1.5 2.6-.4 6.5 1.1 8.6.7 1 1.6 2.2 2.7 2.2 1.1 0 1.5-.7 2.8-.7 1.3 0 1.7.7 2.8.7 1.2 0 2-1.1 2.7-2.1.8-1.2 1.2-2.4 1.2-2.5-.1 0-2.4-.9-2.4-3.3z"/><path d="M14.3 6.3c.6-.7 1-1.7.9-2.7-.9 0-1.9.6-2.5 1.3-.6.6-1 1.6-.9 2.6 1 .1 1.9-.5 2.5-1.2z"/></svg>',
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.2v13.6l10.4-6.8z" fill="currentColor" stroke="none"/></svg>',
    card: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.8" y="5" width="16.4" height="14" rx="2.4"/><path d="M7.6 9.4h8.8M7.6 12.6h6M7.6 15.6h4"/></svg>',
    print: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 8V4h10v4"/><rect x="4" y="8" width="16" height="8" rx="2"/><path d="M7 14h10v6H7z"/></svg>',
    calendar: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.5" rx="2.4"/><path d="M3.5 9.6h17M8 3.2v3.6M16 3.2v3.6"/></svg>',
    note: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4.5h14v15H5z"/><path d="M8 8.5h8M8 12h8M8 15.5h5"/></svg>',
    backup: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v10M8 10.5l4 4 4-4"/><path d="M4.5 17.5h15"/><path d="M17.5 6.5 20 9"/></svg>',
    restore: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V5M8 8.5l4-4 4 4"/><path d="M4.5 17.5h15"/></svg>',
    question: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.6"/><path d="M9.7 9.6a2.4 2.4 0 1 1 3.5 2.2c-.8.5-1.2 1-1.2 2"/><path d="M12 16.8v.4"/></svg>',
    book: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 5.2A1.7 1.7 0 0 1 6.2 3.5H11v17H6.2a1.7 1.7 0 0 1-1.7-1.7z"/><path d="M19.5 5.2a1.7 1.7 0 0 0-1.7-1.7H13v17h4.8a1.7 1.7 0 0 0 1.7-1.7z"/></svg>',
    pray: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21c-1.2-2.4-4.4-4-4.4-8.2V6.2a1.3 1.3 0 0 1 2.6 0v3.6M14.4 21c1.2-2.4 4.4-4 4.4-8.2V6.2a1.3 1.3 0 0 0-2.6 0v3.6"/><path d="M12 3v9.6"/></svg>',
    logout: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 4.5h3.2a1.8 1.8 0 0 1 1.8 1.8v11.4a1.8 1.8 0 0 1-1.8 1.8h-3.2"/><path d="M10 8.2 6.2 12l3.8 3.8M6.6 12H15"/></svg>'
  };

  /* ───────────────────────── v1 → v2 마이그레이션 ───────────────────────── */
  function migrate() {
    var meta = lsGet(K.meta, null) || {};
    if (meta.migratedFromV1) return meta;
    var copied = 0;
    Object.keys(K1).forEach(function (k) {
      var oldRaw = null, curRaw = null;
      try { oldRaw = localStorage.getItem(K1[k]); curRaw = localStorage.getItem(K[k]); } catch (e) {}
      if (oldRaw != null && curRaw == null) {
        try { localStorage.setItem(K[k], oldRaw); copied++; } catch (e) {}
      }
    });
    meta.migratedFromV1 = true;
    meta.migratedAt = Date.now();
    meta.v1Copied = copied;
    lsSet(K.meta, meta);
    return meta;
  }
  var META = migrate();

  var LS = {
    notices: lsGet(K.notices, null),
    settings: lsGet(K.settings, null),
    conti: lsGet(K.conti, {}),
    parts: lsGet(K.parts, {}),
    sched: lsGet(K.sched, null),
    checks: lsGet(K.checks, {}),
    calc: lsGet(K.calc, null),
    songs: lsGet(K.songs, {}),
    memos: lsGet(K.memos, {})
  };
  if (!LS.notices) LS.notices = defaultNotices();
  /* v3.2: 예전 기기에 남아 있는 옛 공지 문구를 걷어낸다 */
  var RETIRED_RE = /\ub9e8\ud22c\ub9e8|\ube44\uce94\ubc84\uc2a4|488,?750|\uc2e4\uce21\ud45c|S~3XL|\uc0ac\uc774\uc988 \uc218\ud569/;
  if (Array.isArray(LS.notices)) {
    var cleanNotices = LS.notices.filter(function (n) { return n && !RETIRED_RE.test(String(n.text || '')); });
    if (cleanNotices.length !== LS.notices.length) { LS.notices = cleanNotices; lsSet(K.notices, cleanNotices); }
  }
  if (!LS.settings) LS.settings = { sheetUrl: '', resources: {} };
  if (!LS.settings.resources) LS.settings.resources = {};
  if (!LS.settings.card) LS.settings.card = { theme: 'rejoice', team: 'REJOICE 찬양팀', title: '주일예배', ratio: '4:5', showKey: true, showBpm: true };
  if (!LS.sched) LS.sched = { checks: {}, custom: [] };
  if (!LS.sched.checks) LS.sched.checks = {};
  if (!LS.sched.custom) LS.sched.custom = [];
  if (!LS.calc) LS.calc = { budget: 3600000, weeks: 43, people: 14 };
  if (!LS.conti || typeof LS.conti !== 'object') LS.conti = {};
  if (!LS.songs || typeof LS.songs !== 'object') LS.songs = {};
  if (!LS.memos || typeof LS.memos !== 'object') LS.memos = {};
  var PRAYER_MONTH = null;

  var UI = { tab: 'home', sub: 'songs', mood: 'all', month: 'all', os: isIOS() ? 'ios' : 'android', cardPage: 0, cardTheme: LS.settings.card.theme || 'navy',
    contiView: 'list', contiQ: '', sheetQ: '', cardTitleDraft: null };
  var deferredPrompt = null;
  var swReg = null;

  function defaultNotices() {
    return [
      { id: 'n1', text: '1/3(일) 제1차 임원회의 — 같은 날 17:30 · 청년부실 리조이스 오디션', pinned: true, pinnedAt: 1, done: false },
      { id: 'n3', text: '금요 모임 1/15(금) 시작', pinned: false, done: false }
    ];
  }

  /* ───────────────────────── content data ───────────────────────── */
  /* v3.5: 1/3(오디션·제1차 임원회의) · 1/15(금요 모임 시작)는 Supabase calendar_events(팀원/임원 분리)로 이동 —
     아래 EVENTS는 2027 연간 일정 중 팀원 전체 공개(읽기 전용) 항목만 남겼다. */
  var EVENTS = [
    { id: 'ev0205', date: '2027-02-05', title: '설 전날', sub: '설 연휴 2/6~9', kind: 'event', badges: [['연휴', 'p-navy']] },
    { id: 'ev0212', date: '2027-02-12', title: '2청 겨울수련회', sub: '2/11~13 · 예산수양관', kind: 'event', badges: [['수련회', 'p-navy']] },
    { id: 'ev0219', date: '2027-02-19', title: '1청 겨울수련회', sub: '2/18~20 · 문화관', kind: 'event', badges: [['수련회', 'p-navy']] },
    { id: 'ev0226', date: '2027-02-26', title: '리더십 MT · 식비 포함', sub: '금요 모임 정상 진행 (식비 지출)', kind: 'in', badges: [['식비 포함', 'p-gold'], ['MT', 'p-navy']] },
    { id: 'ev0307', date: '2027-03-07', title: '2027 음악교육 1회 — 계이름 읽기', sub: '주일 · 60분 · 대상 활동 팀원 전체', kind: 'class', badges: [['음악교육', 'p-class']] },
    { id: 'ev0314', date: '2027-03-14', title: '음악교육 2회 — 박자 세기', sub: '주일 · 60분', kind: 'class', badges: [['음악교육', 'p-class']] },
    { id: 'ev0321', date: '2027-03-21', title: '음악교육 3회 — 악보 보기', sub: '주일 · 60분', kind: 'class', badges: [['음악교육', 'p-class']] },
    { id: 'ev0326', date: '2027-03-26', title: '성금요일 · 식비 포함', sub: '3월은 4주 그대로 진행', kind: 'in', badges: [['식비 포함', 'p-gold'], ['성금요일', 'p-holy']] },
    { id: 'ev0328', date: '2027-03-28', title: '부활절 · 음악교육 휴강', sub: '휴강 — 다음 회차는 4/4(주일)', kind: 'holy', badges: [['절기', 'p-holy']] },
    { id: 'ev0404', date: '2027-04-04', title: '음악교육 4회 — 코드 보기', sub: '주일 · 60분 · 싱어 화음 실습 포함', kind: 'class', badges: [['음악교육', 'p-class']] },
    { id: 'ev0409', date: '2027-04-09', title: '2청팀 MT · 식비 포함', sub: '금요 모임 정상 진행 (식비 지출)', kind: 'in', badges: [['식비 포함', 'p-gold'], ['MT', 'p-navy']] },
    { id: 'ev0411', date: '2027-04-11', title: '음악교육 5회 — 실전 적용', sub: '주일 · 60분', kind: 'class', badges: [['음악교육', 'p-class']] },
    { id: 'ev0625', date: '2027-06-25', title: '리더수련회', sub: '6/25~26', kind: 'event', badges: [['수련회', 'p-navy']] },
    { id: 'ev0813', date: '2027-08-13', title: '청년부 수련회', sub: '8/12~13', kind: 'event', badges: [['수련회', 'p-navy']] },
    { id: 'ev0910', date: '2027-09-10', title: '팀소풍', sub: '9/10~11', kind: 'event', badges: [['행사', 'p-navy']] },
    { id: 'ev1101', date: '2027-11-01', title: '리조이스 특순', sub: '10~11월 중 — 날짜가 정해지면 임원이 일정에 올려요', kind: 'team', badges: [['특순', 'p-gold']] },
    { id: 'ev1224', date: '2027-12-24', title: '성탄전야', sub: '12/24(금)', kind: 'event', badges: [['절기', 'p-navy']] },
    { id: 'ev1225', date: '2027-12-25', title: '성탄예배', sub: '12/25(토)', kind: 'holy', badges: [['절기', 'p-holy']] },
    { id: 'ev1231', date: '2027-12-31', title: '송구영신예배', sub: '12/31(금)', kind: 'event', badges: [['예배', 'p-navy']] }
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

  var CONTI_TEMPLATE = ['인트로 · 기도', '입례 찬양', '경배 찬양 ①', '경배 찬양 ②', '기도', '말씀', '봉헌', '축도', '엔딩'];

  var SONG_FORMS = ['Intro', 'Verse', 'Pre-Chorus', 'Chorus', 'Bridge', 'Ending'];
  var SONG_KEYS = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];
  var SONG_TEMPLATE = [
    { title: '나는 예배자입니다', key: 'G', bpm: 68, form: ['Intro', 'Verse', 'Chorus', 'Bridge', 'Ending'], memo: '' },
    { title: '주님은 산 같아서', key: 'A', bpm: 72, form: ['Intro', 'Verse', 'Chorus', 'Bridge', 'Ending'], memo: '' },
    { title: '예수 열방의 소망', key: 'B', bpm: 120, form: ['Intro', 'Verse', 'Chorus', 'Bridge', 'Ending'], memo: '' }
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

  function downloadBlob(blob, filename) {
    try {
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url; a.download = filename;
      document.body.appendChild(a); a.click();
      setTimeout(function () { URL.revokeObjectURL(url); document.body.removeChild(a); }, 1200);
    } catch (e) { toast('저장이 안 됐어요 — 길게 눌러 저장해 주세요'); }
  }

  /* ───────────────────────── HOME ───────────────────────── */
  /* v3.5 일정 원천: ① Supabase calendar_events (member는 RLS가 member만 돌려줌 · exec/leader는 member+exec)
     ② 2027 연간 일정(팀원 공개 · 읽기 전용) — 날짜순, 같은 날은 팀원 일정 → 임원 전용 순 */
  function staticEventObjs() {
    return EVENTS.map(function (e) { return { id: e.id, date: e.date, title: e.title, sub: e.sub || '', kind: e.kind, badges: e.badges.slice(), annual: true, scope: 'member' }; });
  }
  function dbEventObjs() {
    var c = RC();
    if (!c || !loggedIn() || !cloudOn() || !c.events) return [];
    /* v3.6: 팀원 화면 미리보기 중엔 임원 전용(scope='exec') 일정은 목록에서 제외 (팀원에게 보이는 그대로) */
    var showExec = isExec();
    return c.events().filter(function (e) { return showExec || e.scope !== 'exec'; }).map(function (e) {
      return { id: e.id, date: e.event_date, title: e.title, sub: e.detail || '', scope: e.scope, category: e.category, db: true };
    });
  }
  function calEventsFor(dateStr) {
    var out = [];
    dbEventObjs().forEach(function (e) { if (e.date === dateStr && e.scope !== 'exec') out.push(e); });
    staticEventObjs().forEach(function (e) { if (e.date === dateStr) out.push(e); });
    dbEventObjs().forEach(function (e) { if (e.date === dateStr && e.scope === 'exec') out.push(e); });
    return out;
  }
  function calSortKey(e) { return (e.scope === 'exec' ? 1 : 0); }
  function nextEvents() {
    var today = today0();
    var all = staticEventObjs().concat(dbEventObjs())
      .filter(function (e) { return parseYmd(e.date) >= today; })
      .sort(function (a, b) {
        if (a.date !== b.date) return a.date < b.date ? -1 : 1;
        if (calSortKey(a) !== calSortKey(b)) return calSortKey(a) - calSortKey(b);
        var da = (a.db ? 0 : 1), db2 = (b.db ? 0 : 1);
        return da - db2;
      });
    return all;
  }

  /* ── v3.5 달력 상태 ── */
  function RS() { return window.RejoiceSheets || null; }
  /* v3.6.1: 달력 범위 2026-12 ~ 2027-12 — 앱을 열면 오늘 날짜의 달·날짜가 바로 선택된다 */
  var CAL_MIN = '2026-12', CAL_MAX = '2027-12';
  function pad2(n) { return String(n).padStart(2, '0'); }
  function ymOf(d) { return d.getFullYear() + '-' + pad2(d.getMonth() + 1); }
  function shiftYm(ym, delta) {
    var y = +ym.slice(0, 4), m = +ym.slice(5, 7);
    var d = new Date(y, m - 1 + delta, 1);
    return ymOf(d);
  }
  function calDefaultMonth() {
    var ym = ymOf(today0());
    if (ym < CAL_MIN) return CAL_MIN;
    if (ym > CAL_MAX) return CAL_MAX;
    return ym;
  }
  function calOrderFor(ds) { var s = RS(); return (s && s.orderFor) ? s.orderFor(ds) : null; }
  function calBdaysOn(ds) { var s = RS(); return (s && s.birthdaysOn) ? s.birthdaysOn(ds) : []; }
  function calDefaultDate(ym) {
    var t = ymd(today0());
    if (t.slice(0, 7) === ym) return t;
    var days = new Date(+ym.slice(0, 4), +ym.slice(5, 7), 0).getDate();
    var d, ds;
    for (d = 1; d <= days; d++) {
      ds = ym + '-' + pad2(d);
      if (dbEventObjs().some(function (e) { return e.date === ds; }) || EVENTS.some(function (e) { return e.date === ds; })) return ds;
    }
    for (d = 1; d <= days; d++) {
      ds = ym + '-' + pad2(d);
      if (calBdaysOn(ds).length) return ds;
    }
    for (d = 1; d <= days; d++) {
      ds = ym + '-' + pad2(d);
      var o = calOrderFor(ds);
      if (o && !o.none) return ds;
    }
    return ym + '-01';
  }
  function calEnsureState() {
    if (!UI.calMonth) UI.calMonth = calDefaultMonth();
    if (UI.calMonth < CAL_MIN) UI.calMonth = CAL_MIN;
    if (UI.calMonth > CAL_MAX) UI.calMonth = CAL_MAX;
    if (!UI.selDate || UI.selDate.slice(0, 7) !== UI.calMonth) { UI.selDate = calDefaultDate(UI.calMonth); UI.selTouched = false; }
    else if (!UI.selTouched) UI.selDate = calDefaultDate(UI.calMonth);
  }
  function fmtHM(ts) {
    var d = new Date(ts);
    if (!ts || isNaN(d.getTime())) return '';
    return pad2(d.getHours()) + ':' + pad2(d.getMinutes());
  }
  function calRoleLabel() {
    if (isExec()) return isLeader() ? '임원 달력 · 팀장' : '임원 달력';
    if (loggedIn()) return '팀원 달력';
    return '팀원 달력 · 게스트';
  }
  /* v3.6: 실제 팀장·임원에겐 달력 헤더에 [🔒 임원 달력 | 팀원 달력] 전환 칩 — 탭 한 번으로 팀원 시점 미리보기 ON/OFF */
  function calRoleChipHtml() {
    if (realIsExec()) {
      var pv = previewOn();
      return '<div class="cal-mode" role="group" aria-label="달력 보기 전환">' +
        '<button type="button" class="cal-mode-btn' + (pv ? '' : ' on') + '" data-act="preview-set" data-mode="exec" aria-pressed="' + (!pv) + '">' + ICON.lock + '임원 달력</button>' +
        '<button type="button" class="cal-mode-btn' + (pv ? ' on' : '') + '" data-act="preview-set" data-mode="member" aria-pressed="' + (pv) + '">팀원 달력</button>' +
      '</div>';
    }
    var isE = isExec();
    return '<span class="cal-role' + (isE ? ' exec' : '') + '">' + (isE ? ICON.lock : '') + calRoleLabel() + '</span>';
  }
  var CAL_LOCK_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/></svg>';
  var CAL_CHEV_L = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5.5 8 12l6.5 6.5"/></svg>';
  var CAL_CHEV_R = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5.5 16 12l-6.5 6.5"/></svg>';

  function calOrderBlockHtml(ds) {
    var s = RS();
    if (!s || !s.hasOrder()) {
      if (s && s.S && s.S.error && !s.S.loading) return '<div class="ord-empty">순서표를 불러오지 못했어요 — 잠시 뒤 다시 새로고침해 주세요.</div>';
      return '<div class="ord-empty">순서표를 불러오는 중…</div>';
    }
    var o = s.orderFor(ds);
    if (!o) return '<div class="ord-empty">이 날은 순서표에 배정이 없어요.</div>';
    if (o.none) {
      var extra = String(o.note || '').replace(/예배 없음/g, '').replace(/^[\s·\-()]+|[\s·\-()]+$/g, '');
      return '<div class="ord-none"><b>예배 없음</b>' + (extra ? '<span>' + esc(extra) + '</span>' : '') + '</div>';
    }
    var rows = (o.roles || []).map(function (r) {
      return '<div class="ord-row"><span class="ord-role">' + esc(r.role) + '</span>' +
        '<span class="ord-names">' + r.names.map(function (n) { return '<span class="ord-name">' + esc(n) + '</span>'; }).join('') + '</span></div>';
    }).join('');
    if (!rows) rows = '<div class="ord-empty">' + (o.note ? '아직 순서가 등록되지 않았어요 — ' + esc(o.note) : '아직 이 날 순서가 등록되지 않았어요.') + '</div>';
    return (o.note ? '<div class="ord-memo">' + esc(o.note) + '</div>' : '') + rows;
  }

  function calDetailHtml() {
    calEnsureState();
    var ds = UI.selDate;
    var d = parseYmd(ds);
    var wd = d.getDay() === 0 ? '주일' : WD[d.getDay()] + '요일';
    var isE = isExec();
    var canEdit = isE && cloudOn();
    var evs = calEventsFor(ds);
    var bds = calBdaysOn(ds);

    var evHtml;
    if (evs.length) {
      evHtml = evs.map(function (e) {
        if (e.db) {
          var isX = e.scope === 'exec';
          var badges = [];
          if (isX) badges.push('<span class="pill p-gold">' + ICON.lock + '임원 전용</span>');
          else badges.push('<span class="pill p-navy">팀원</span>');
          if (e.category === 'meeting') badges.push('<span class="pill p-meet">정기모임</span>');
          if (e.category === 'worship') badges.push('<span class="pill p-soft">예배 · 모임</span>');
          return '<div class="cev ' + (isX ? 'exec' : 'member') + '" data-ev-id="' + esc(e.id) + '">' +
            '<div class="cev-main">' +
              '<div class="cev-title">' + (isX ? '<span class="cev-lock">' + ICON.lock + '</span>' : '') + esc(e.title) + '</div>' +
              (e.sub ? '<div class="cev-sub">' + esc(e.sub) + '</div>' : '') +
              '<div class="cev-tags">' + badges.join('') + '</div>' +
            '</div>' +
            (canEdit ? '<div class="cev-acts">' +
              '<button class="mini-btn" type="button" data-act="cal-edit" data-id="' + esc(e.id) + '" aria-label="일정 수정">' + ICON.edit + '</button>' +
              '<button class="mini-btn" type="button" data-act="cal-del" data-id="' + esc(e.id) + '" aria-label="일정 삭제">' + ICON.trash + '</button>' +
            '</div>' : '') +
          '</div>';
        }
        var b = (e.badges || []).map(function (x) { return '<span class="pill ' + x[1] + '">' + x[0] + '</span>'; }).join('');
        return '<div class="cev annual">' +
          '<div class="cev-main">' +
            '<div class="cev-title">' + esc(e.title) + '</div>' +
            (e.sub ? '<div class="cev-sub">' + esc(e.sub) + '</div>' : '') +
            '<div class="cev-tags"><span class="pill p-soft">2027 연간</span>' + b + '</div>' +
          '</div>' +
        '</div>';
      }).join('');
    } else {
      evHtml = '<div class="cev-empty">이 날은 등록된 일정이 없어요.' + (!loggedIn() ? ' 로그인하면 팀 일정(정기모임·예배 등)도 보여요.' : '') + '</div>';
    }

    var bdHtml = bds.length ? bds.map(function (b) {
      return '<div class="bday-card"><span class="bday-emoji">🎂</span><div class="bday-main"><b>' + esc(b.name) + '</b> 님 생일 축하해요!' +
        (b.info ? '<div class="bday-info">' + esc(b.info) + '</div>' : '') + '</div></div>';
    }).join('') : '<div class="bday-empty">이 날 생일자는 없어요.</div>';

    return '<div class="cal-detail">' +
      '<div class="cd-head">' +
        '<div class="cd-date"><b>' + (d.getMonth() + 1) + '월 ' + d.getDate() + '일</b><span>(' + wd + ')</span>' + (ds === ymd(today0()) ? '<em class="pill p-gold">오늘</em>' : '') + '</div>' +
        (canEdit ? '<button class="btn sm gold cd-add" type="button" data-act="cal-add">+ 일정 추가</button>' : '') +
      '</div>' +
      '<div class="cd-sec">' +
        '<div class="cd-sec-h"><span class="cd-sec-t">일정</span>' + (evs.length ? '<span class="cd-sec-s">' + evs.length + '건</span>' : '') + '</div>' +
        '<div class="cd-events">' + evHtml + '</div>' +
      '</div>' +
      '<div class="cd-sec">' +
        '<div class="cd-sec-h"><span class="cd-sec-t">찬양팀 순서</span><span class="cd-sec-s">리조이스 순서정리표(2027)</span></div>' +
        '<div class="ord-card">' + calOrderBlockHtml(ds) + '</div>' +
      '</div>' +
      '<div class="cd-sec cd-bday">' +
        '<div class="cd-sec-h"><span class="cd-sec-t">🎂 생일</span><span class="cd-sec-s">리조이스 생일 달력(2027)</span></div>' +
        bdHtml +
      '</div>' +
    '</div>';
  }

  function calendarBlockHtml() {
    calEnsureState();
    var ym = UI.calMonth;
    var y = +ym.slice(0, 4), m = +ym.slice(5, 7);
    var isE = isExec();
    var todayStr = ymd(today0());
    var s = RS();
    var bdayMap = (s && s.birthdayDaysOfMonth) ? s.birthdayDaysOfMonth(m) : {};

    var cells = '';
    ['일', '월', '화', '수', '목', '금', '토'].forEach(function (w, i) {
      cells += '<div class="cal-wd' + (i === 0 ? ' sun' : (i === 6 ? ' sat' : '')) + '">' + w + '</div>';
    });
    var firstDow = new Date(y, m - 1, 1).getDay();
    var daysIn = new Date(y, m, 0).getDate();
    for (var b = 0; b < firstDow; b++) cells += '<div class="cal-day blank" aria-hidden="true"></div>';
    for (var d = 1; d <= daysIn; d++) {
      var ds = ym + '-' + pad2(d);
      var evs = calEventsFor(ds);
      var hasMember = false, hasExec = false;
      evs.forEach(function (e) { if (e.scope === 'exec') hasExec = true; else hasMember = true; });
      var o = calOrderFor(ds);
      var bd = (bdayMap[d] && bdayMap[d].length) || calBdaysOn(ds).length;
      var dow = new Date(y, m - 1, d).getDay();
      var cls = 'cal-day' + (dow === 0 ? ' sun' : (dow === 6 ? ' sat' : '')) + (ds === todayStr ? ' today' : '') + (ds === UI.selDate ? ' sel' : '');
      var dots = '';
      if (hasMember) dots += '<i class="cd-dot d-member"></i>';
      if (hasExec) dots += '<span class="cd-dot d-exec" aria-label="임원 전용 일정">' + CAL_LOCK_SVG + '</span>';
      if (o) dots += '<i class="cd-dot d-order' + (o.none ? ' none' : '') + '"></i>';
      if (bd) dots += '<i class="cd-dot d-bday"></i>';
      cells += '<button class="' + cls + '" type="button" data-act="cal-day" data-date="' + ds + '" aria-label="' + (m) + '월 ' + d + '일' + (ds === UI.selDate ? ' 선택됨' : '') + '" aria-pressed="' + (ds === UI.selDate) + '">' +
        '<span class="cd-num">' + d + '</span>' +
        (bd ? '<span class="cd-cake" aria-hidden="true">🎂</span>' : '') +
        '<span class="cd-dots">' + dots + '</span>' +
      '</button>';
    }
    var tail = (firstDow + daysIn) % 7;
    if (tail) for (var t = 0; t < 7 - tail; t++) cells += '<div class="cal-day blank" aria-hidden="true"></div>';

    var syncAt = s ? s.lastSyncAt() : 0;
    var syncTxt;
    if (s && s.S.loading) syncTxt = '불러오는 중…';
    else if (syncAt) syncTxt = '마지막 동기화 ' + fmtHM(syncAt) + (s.S.error ? ' · 연결 실패(저장된 자료)' : '');
    else if (s && s.S.error) syncTxt = '연결 실패 — 저장된 자료 없음';
    else syncTxt = '아직 동기화 전';

    var legend = '<div class="cal-legend">' +
      '<span><i class="lg-dot d-member"></i>팀원 일정</span>' +
      (isE ? '<span><i class="lg-dot d-exec">' + CAL_LOCK_SVG + '</i>임원 전용</span>' : '') +
      '<span><i class="lg-dot d-order"></i>순서 배정</span>' +
      '<span><i class="lg-dot d-bday"></i>🎂 생일</span>' +
    '</div>';

    var prev = shiftYm(ym, -1), next = shiftYm(ym, 1);
    return '' +
      '<div class="cal-card">' +
        '<div class="cal-top">' +
          '<button class="icon-btn cal-nav" type="button" data-act="cal-prev" aria-label="이전 달"' + (ym <= CAL_MIN ? ' disabled' : '') + '>' + CAL_CHEV_L + '</button>' +
          '<div class="cal-ym"><b>' + y + '년 ' + m + '월</b>' + calRoleChipHtml() + '</div>' +
          '<button class="icon-btn cal-nav" type="button" data-act="cal-next" aria-label="다음 달"' + (ym >= CAL_MAX ? ' disabled' : '') + '>' + CAL_CHEV_R + '</button>' +
        '</div>' +
        legend +
        '<div class="cal-grid" role="grid" aria-label="' + y + '년 ' + m + '월 달력">' + cells + '</div>' +
        '<div class="cal-sync">' +
          '<button class="cal-sync-btn" type="button" data-act="cal-sync"' + (s && s.S.loading ? ' disabled' : '') + '>↻ 순서표·생일 새로고침</button>' +
          '<span class="cal-sync-at" id="calSyncAt">' + syncTxt + '</span>' +
        '</div>' +
      '</div>' +
      calDetailHtml();
  }

  function homeCalendarHtml() {
    return '<div class="pad" id="homeCal" style="padding-top:12px;padding-bottom:0">' +
      '<div class="sec" style="margin-top:0">' +
        '<div class="sh"><div><div class="sh-k">CALENDAR · 2027</div><div class="sh-t">월간 달력</div></div><div class="sh-r">' + (isExec() ? '임원 달력' : '팀원 달력') + '</div></div>' +
        calendarBlockHtml() +
      '</div>' +
    '</div>';
  }

  function renderCalendars() {
    if (document.activeElement && (document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'TEXTAREA') && !document.getElementById('sheet').hidden) return;
    var hc = document.getElementById('homeCal');
    if (hc) hc.outerHTML = homeCalendarHtml();
    var sub = document.getElementById('subpage');
    if (UI.subPage === 'schedule' && sub && !sub.hidden) {
      var sb = document.getElementById('subBody');
      if (sb) sb.innerHTML = '<div class="pad" style="padding-top:14px">' + calendarBlockHtml() + '</div>';
      updateScheduleHead();
    }
  }

  /* ── v3.3~ 홈 팀 공지: 서버(team_notices) + 기기별 개인 확인 체크(localStorage rejoice.v3.noticeDone) ── */
  function noticeDoneMap() {
    var o = lsGet(K.noticeDone, null);
    if (!o || typeof o !== 'object' || Array.isArray(o)) o = {};
    return o;
  }
  function noticeDoneToggle(id) {
    var o = noticeDoneMap();
    if (o[id]) delete o[id]; else o[id] = Date.now();
    lsSet(K.noticeDone, o);
  }
  function noticeDateLabel(iso) {
    var d = iso ? new Date(iso) : null;
    if (!d || isNaN(d.getTime())) return '';
    var now = new Date();
    var md = (d.getMonth() + 1) + '.' + d.getDate();
    return d.getFullYear() !== now.getFullYear() ? d.getFullYear() + '.' + md : md;
  }
  function homeNoticeBlock() {
    /* v3.4: 게스트 홈은 상단 로그인 안내 1줄만 — 공지 섹션은 로그인 후에만 표시 */
    if (!loggedIn()) return '';
    if (!cloudOn()) {
      return '<div class="sec">' +
        '<div class="sh"><div><div class="sh-k">ALWAYS · NOTICE</div><div class="sh-t">팀 공지</div></div></div>' +
        '<div class="card" style="padding:16px"><span class="small muted">팀 공지를 불러오는 중…</span></div>' +
      '</div>';
    }
    var c = RC();
    var list = c.notices();
    var doneMap = noticeDoneMap();
    var ids = {}; list.forEach(function (n) { ids[n.id] = 1; });
    var pruned = false;
    Object.keys(doneMap).forEach(function (k) { if (!ids[k]) { delete doneMap[k]; pruned = true; } });
    if (pruned) lsSet(K.noticeDone, doneMap);
    var doneN = list.filter(function (n) { return !!doneMap[n.id]; }).length;
    var canEdit = isExec();
    var noticeHtml = list.length ? list.map(function (n) {
      var done = !!doneMap[n.id];
      var meta = [];
      if (n.author_name) meta.push(esc(n.author_name));
      var md = noticeDateLabel(n.created_at);
      if (md) meta.push(md);
      return '<div class="notice' + (n.is_pinned ? ' pinned' : '') + (done ? ' done' : '') + '" data-notice-id="' + esc(n.id) + '">' +
        '<button class="ck' + (done ? ' on' : '') + '" type="button" data-act="notice-toggle" data-id="' + esc(n.id) + '" aria-label="내 확인 체크">' + ICON.check + '</button>' +
        '<div class="notice-text">' + esc(n.body) + (meta.length ? '<div class="notice-meta">' + meta.join(' · ') + '</div>' : '') + '</div>' +
        (canEdit ? '<div class="notice-acts">' +
          '<button class="mini-btn' + (n.is_pinned ? ' on' : '') + '" type="button" data-act="notice-pin" data-id="' + esc(n.id) + '" aria-label="고정">' + ICON.pin + '</button>' +
          '<button class="mini-btn" type="button" data-act="notice-edit" data-id="' + esc(n.id) + '" aria-label="수정">' + ICON.edit + '</button>' +
          '<button class="mini-btn" type="button" data-act="notice-del" data-id="' + esc(n.id) + '" aria-label="삭제">' + ICON.trash + '</button>' +
        '</div>' : '') +
      '</div>';
    }).join('') : '<div class="empty-note">아직 올라온 팀 공지가 없어요.' + (canEdit ? ' 아래에 새 공지를 적어 보세요.' : '') + '</div>';
    return '<div class="sec">' +
      '<div class="sh"><div><div class="sh-k">ALWAYS · NOTICE</div><div class="sh-t">팀 공지 · 확인 체크</div></div><div class="sh-r">' + list.length + '개 · 내 확인 ' + doneN + '</div></div>' +
      '<div class="card" style="padding:13px">' +
        '<div class="notice-list">' + noticeHtml + '</div>' +
        (canEdit ? '<div class="notice-add"><input id="noticeInput" type="text" placeholder="새 팀 공지 적기 (모든 팀원 폰에 바로 떠요)" maxlength="200" enterkeyhint="done"><button class="btn sm" type="button" data-act="notice-add">추가</button></div>' : '') +
      '</div>' +
    '</div>';
  }

  function renderHome() {
    var today = today0();
    var all = nextEvents();

    var hero = '';
    if (all.length) {
      var nx = all[0];
      var dd = daysBetween(today, parseYmd(nx.date));
      var ddLabel = dd === 0 ? 'D-DAY' : 'D-' + dd;
      var nextRows = all.slice(1, 3).map(function (e) {
        var d = daysBetween(today, parseYmd(e.date));
        return '<div class="hero-next-row"><b>' + fmtMD(e.date) + ' (' + WD[parseYmd(e.date).getDay()] + ')</b><span>' + (e.scope === 'exec' ? '🔒 ' : '') + esc(e.title) + '</span><em>D-' + d + '</em></div>';
      }).join('');
      hero = '' +
        '<div class="hero">' +
          '<div class="hero-top"><span class="hero-k">NEXT · 다음 일정</span><span class="hero-dday' + (dd === 0 ? ' today' : '') + '">' + ddLabel + '</span></div>' +
          '<div class="hero-title">' + esc(nx.title) + '</div>' +
          '<div class="hero-meta">' + fmtFull(nx.date) + (nx.sub ? ' · ' + esc(nx.sub) : '') + (nx.scope === 'exec' ? ' · 🔒 임원 전용' : '') + '</div>' +
          (nextRows ? '<div class="hero-next">' + nextRows + '</div>' : '') +
          '<button class="hero-all" type="button" data-act="scroll-calendar">' + ICON.calendar + '<span>전체 일정 보기</span><i>→</i></button>' +
        '</div>';
    } else {
      hero = '<div class="hero"><div class="hero-top"><span class="hero-k">REJOICE 2027</span></div><div class="hero-empty">2027 일정이 모두 지났어요 — 아래 달력에서 일정을 확인해 보세요.</div><button class="hero-all" type="button" data-act="scroll-calendar">' + ICON.calendar + '<span>전체 일정 보기</span><i>→</i></button></div>';
    }

    /* v3.4 홈 = 딱 2개: 다음 일정 카드 + 팀 공지 · 확인 체크 (게스트는 상단 로그인 안내 1줄만) */
    var guestLine = '';
    if (!loggedIn()) {
      guestLine = '<div class="pad" style="padding-top:12px;padding-bottom:0">' +
        '<div class="guest-line" id="guestLine">' +
          '<span class="guest-line-t">로그인하면 팀 공지를 볼 수 있어요</span>' +
          '<button class="btn gold sm" type="button" data-act="open-auth">로그인</button>' +
        '</div>' +
        '</div>';
    }

    var noticeSec = homeNoticeBlock();
    /* v3.5 홈: (게스트 1줄) → 다음 일정(D-DAY) → 월간 달력 + 선택 날짜 상세 → 팀 공지 · 확인 체크 */
    document.getElementById('tab-home').innerHTML = guestLine + hero + homeCalendarHtml() +
      (noticeSec ? '<div class="pad">' + noticeSec + '</div>' : '');
    ensureSheetsLoad();
  }

  function ensureSheetsLoad() {
    var s = RS();
    if (!s || !s.load) return;
    if (s.S && s.S.loading) return;
    s.load();
  }

  /* v3.5 일정 추가 · 수정 시트 (팀장·임원만 · 범위: 팀원 전체 / 임원 전용) */
  function openEventSheet(ev) {
    if (!isExec()) { toast('일정은 팀장·임원만 추가·수정할 수 있어요'); return; }
    if (!cloudOn()) { toast('일정 서버에 연결되면 추가할 수 있어요'); return; }
    var isEdit = !!ev;
    var defDate = ev ? String(ev.event_date) : (UI.selDate || ymd(today0()));
    var scope = ev ? (ev.scope === 'exec' ? 'exec' : 'member') : 'member';
    var html = '<label class="field-lbl" for="evDate">날짜</label><input class="sheet-inp" id="evDate" type="date" value="' + esc(defDate) + '">' +
      '<label class="field-lbl">일정 범위</label>' +
      '<div class="ev-scope" id="evScope">' +
        '<button type="button" class="ev-scope-btn' + (scope === 'member' ? ' on' : '') + '" data-scope="member"><b>팀원 전체</b><small>팀원 모두 볼 수 있어요</small></button>' +
        '<button type="button" class="ev-scope-btn gold' + (scope === 'exec' ? ' on' : '') + '" data-scope="exec"><b>' + ICON.lock + '임원 전용</b><small>팀장·임원만 볼 수 있어요</small></button>' +
      '</div>' +
      '<label class="field-lbl" for="evTitle">일정 이름</label><input class="sheet-inp" id="evTitle" type="text" maxlength="120" placeholder="예: 리조이스 정기모임" value="' + esc(ev ? ev.title : '') + '">' +
      '<label class="field-lbl" for="evDetail">상세 메모 (선택)</label><input class="sheet-inp" id="evDetail" type="text" maxlength="400" placeholder="예: 17:30 · 청년부실" value="' + esc(ev ? (ev.detail || '') : '') + '">' +
      (isEdit ? '<button class="btn ghost block ev-del-btn" type="button" id="evDel">' + ICON.trash + '이 일정 삭제</button>' : '') +
      '<div class="sheet-acts"><button class="btn ghost" type="button" id="evCancel">취소</button><button class="btn gold" type="button" id="evSave">' + (isEdit ? '수정 저장' : '일정 추가') + '</button></div>';
    openSheet(isEdit ? '일정 수정' : '일정 추가', html, function (body) {
      var curScope = scope;
      var btns = body.querySelectorAll('.ev-scope-btn');
      for (var i = 0; i < btns.length; i++) {
        btns[i].addEventListener('click', function () {
          curScope = this.dataset.scope;
          for (var j = 0; j < btns.length; j++) btns[j].classList.toggle('on', btns[j] === this);
        });
      }
      body.querySelector('#evCancel').addEventListener('click', closeSheet);
      body.querySelector('#evSave').addEventListener('click', function () {
        var date = body.querySelector('#evDate').value;
        var title = body.querySelector('#evTitle').value.trim();
        var detail = body.querySelector('#evDetail').value.trim();
        if (!date) { toast('날짜를 골라 주세요'); return; }
        if (!title) { toast('일정 이름을 적어 주세요'); body.querySelector('#evTitle').focus(); return; }
        var cat;
        if (curScope === 'exec') cat = 'exec';
        else if (isEdit && ev.category && ev.category !== 'exec') cat = ev.category;
        else cat = (title.indexOf('정기모임') >= 0) ? 'meeting' : 'general';
        var payload = { event_date: date, title: title, detail: detail, scope: curScope, category: cat };
        var pro = isEdit ? RC().updateCalendarEvent(ev.id, payload) : RC().addCalendarEvent(payload);
        pro.then(function (ok) {
          cloudErr();
          if (ok) {
            closeSheet();
            UI.selDate = date;
            UI.selTouched = true;
            UI.calMonth = date.slice(0, 7);
            renderCalendars();
            toast(isEdit ? '일정을 수정했어요' : '일정을 추가했어요 — 모든 기기에 반영돼요');
          }
        });
      });
      var del = body.querySelector('#evDel');
      if (del) del.addEventListener('click', function () {
        RC().deleteCalendarEvent(ev.id).then(function (ok) {
          cloudErr();
          if (ok) { closeSheet(); renderCalendars(); toast('일정을 삭제했어요'); }
        });
      });
    });
  }

  function addNotice() {
    if (!isExec()) { toast('공지는 팀장·임원만 올릴 수 있어요'); return; }
    if (!cloudOn()) { toast('팀 공지 서버에 연결되면 올릴 수 있어요'); return; }
    var inp = document.getElementById('noticeInput');
    if (!inp) return;
    var v = (inp.value || '').trim();
    if (!v) { toast('공지 내용을 적어 주세요'); inp.focus(); return; }
    inp.value = '';
    RC().addNotice(v).then(function (ok) {
      cloudErr();
      if (ok) toast('팀 공지를 올렸어요 — 모든 팀원 폰에 바로 떠요');
      renderHome();
      var ni = document.getElementById('noticeInput'); if (ni) ni.focus();
    });
  }

  /* ───────────────────────── CONTI (콘티) ───────────────────────── */
  function pickCloudDate() {
    var c = RC(); if (!c) return '';
    var ds = c.contiDates(); if (!ds.length) return '';
    var t = ymd(today0()); var pick = '';
    for (var i = 0; i < ds.length; i++) { if (ds[i] >= t) { pick = ds[i]; break; } }
    if (!pick) pick = ds[ds.length - 1];
    return pick;
  }
  function getDateKey() {
    if (!UI.contiDate) UI.contiDate = cloudOn() ? (pickCloudDate() || nextFridayStr()) : nextFridayStr();
    return UI.contiDate;
  }
  function getConti(date) {
    if (cloudOn()) {
      var cf = RC().contiFor(date);
      return cf && cf.order ? cf.order : [];
    }
    if (!LS.conti[date]) {
      LS.conti[date] = CONTI_TEMPLATE.map(function (t) { return { id: uid(), text: t, done: false }; });
    }
    return LS.conti[date];
  }
  function getSongs(date) {
    if (cloudOn()) return RC().songsFor(date);
    if (!LS.songs[date]) {
      LS.songs[date] = SONG_TEMPLATE.map(function (s) {
        return { id: uid(), title: s.title, key: s.key, bpm: s.bpm, form: s.form.slice(), sections: {}, yt: '', memo: s.memo || '', done: false };
      });
    }
    return LS.songs[date];
  }
  function getMemos(date) {
    if (cloudOn()) return RC().commentsFor(date);
    if (!LS.memos[date]) LS.memos[date] = [];
    return LS.memos[date];
  }
  function findSong(date, id) {
    var arr = getSongs(date);
    for (var i = 0; i < arr.length; i++) if (arr[i].id === id) return arr[i];
    return null;
  }

  function loginNoticeHtml(title, desc) {
    return '<div class="card login-note">' +
      '<div class="login-note-ic">' + ICON.lock + '</div>' +
      '<div class="login-note-t">' + esc(title) + '</div>' +
      '<p>' + desc + '</p>' +
      '<button class="btn gold block" type="button" data-act="open-auth">로그인 · 회원가입</button>' +
      '</div>';
  }

  /* ───────────────────────── CONTI · v3.7 콘티연습실형 (목록 → 상세) ───────────────────────── */
  function contiDisplayTitle(date, cf) {
    var tag = (cf && cf.service_tag) || '예배';
    var t = String((cf && cf.title) || '').trim();
    if (t && t !== tag) return t;
    var p = String(date).split('-');
    return parseInt(p[1], 10) + '월 ' + parseInt(p[2], 10) + '일 ' + tag + ' 콘티';
  }
  function contiListHtml() {
    var c = RC();
    var dates = c.contiDates().slice().reverse();   /* 최신 날짜 먼저 */
    var q = String(UI.contiQ || '').trim().toLowerCase();
    var list = [];
    dates.forEach(function (dt) { var cf = c.contiFor(dt); if (cf) list.push({ date: dt, cf: cf }); });
    if (q) {
      list = list.filter(function (x) {
        var songs = c.songsFor(x.date).map(function (s) { return s.title || ''; }).join(' ');
        var hay = [x.cf.title || '', x.cf.service_tag || '', x.cf.subtitle || '', x.cf.emphasis || '', x.date, songs].join(' ').toLowerCase();
        return hay.indexOf(q) >= 0;
      });
    }
    if (!list.length) {
      return '<div class="empty-note">' + (q ? '검색 결과가 없어요.' : (isExec() ? '아직 콘티가 없어요 — 위 「+ 새 콘티 만들기」로 만들어 보세요.' : '아직 올라온 콘티가 없어요. 팀장·임원이 콘티를 만들면 여기에 보여요.')) + '</div>';
    }
    return list.map(function (x) {
      var cf = x.cf, dt = x.date;
      var d = parseYmd(dt);
      var songs = c.songsFor(dt);
      return '<button type="button" class="conti-card" data-act="conti-open" data-date="' + esc(dt) + '">' +
        '<div class="cc-top"><span class="cc-date">' + esc(dt.replace(/-/g, '.')) + ' (' + WD[d.getDay()] + ')</span><span class="pill p-gold">' + esc(cf.service_tag || '예배') + '</span></div>' +
        '<div class="cc-title">' + esc(contiDisplayTitle(dt, cf)) + '</div>' +
        (cf.subtitle ? '<div class="cc-sub">' + esc(cf.subtitle) + '</div>' : '') +
        '<div class="cc-foot"><span class="pill p-navy">곡 ' + songs.length + '개</span>' + (cf.emphasis ? '<span class="cc-em">' + esc(cf.emphasis).slice(0, 34) + '</span>' : '') + '<span class="cc-arrow">상세 →</span></div>' +
      '</button>';
    }).join('');
  }

  function renderConti() {
    var host = document.getElementById('tab-conti');
    if (!cloudOn()) {
      if (!loggedIn()) {
        host.innerHTML = '<div class="pad" style="padding-top:14px">' +
          loginNoticeHtml('로그인하면 팀 콘티가 열려요', '콘티 실시간 동기화 · 곡 정보 · 악보 보기는 로그인 후 이용할 수 있어요.<br>연습실 5종(메트로놈·튜너·싱어·코드표·드럼)은 로그인 없이도 바로 써요.') + '</div>';
      } else {
        host.innerHTML = '<div class="pad" style="padding-top:14px"><div class="card" style="padding:16px"><span class="small muted">팀 데이터를 불러오는 중…</span></div></div>';
      }
      return;
    }
    if (UI.contiView === 'detail' && UI.contiDate && RC().contiFor(UI.contiDate)) {
      renderContiDetail(host);
      return;
    }
    UI.contiView = 'list';
    var total = RC().contiDates().length;
    host.innerHTML = '<div class="pad" style="padding-top:14px">' +
      '<div class="sh" style="margin-top:4px"><div><div class="sh-k">CONTI · 콘티연습실</div><div class="sh-t">콘티 목록</div></div><div class="sh-r">' + total + '개</div></div>' +
      '<p class="lead">예배별 찬양 콘티를 한눈에 보고, 카드를 누르면 <b>상세 · 연속 재생 · 송리스트 카드</b>로 이어져요.</p>' +
      '<div class="sch-search"><input id="contiSearch" type="search" placeholder="콘티 제목 · 예배 이름 검색" maxlength="40" value="' + esc(UI.contiQ || '') + '" enterkeyhint="search" autocomplete="off"></div>' +
      (isExec() ? '<button class="btn gold block" type="button" data-act="conti-new" style="margin-top:10px">+ 새 콘티 만들기</button>' : '') +
      '<div class="conti-list" id="contiList" style="margin-top:12px">' + contiListHtml() + '</div>' +
    '</div>';
  }

  function renderContiDetail(host) {
    var date = UI.contiDate;
    var c = RC();
    var cf = c.contiFor(date);
    if (!cf) { UI.contiView = 'list'; renderConti(); return; }
    var songs = c.songsFor(date);
    var d = parseYmd(date);
    var isE = isExec();
    var doneN = songs.filter(function (s) { return s.done; }).length;
    var pct = songs.length ? Math.round(doneN / songs.length * 100) : 0;
    var title = contiDisplayTitle(date, cf);

    var hero = '<div class="conti-hero">' +
        '<div class="ch-back-row"><button class="btn ghost sm" type="button" data-act="conti-back">‹ 목록</button><span class="pill p-navy">곡 ' + songs.length + '개</span></div>' +
        '<div class="ch-date">' + esc(date.replace(/-/g, '.')) + ' (' + WD[d.getDay()] + ') · <b>' + esc(cf.service_tag || '예배') + '</b></div>' +
        '<div class="ch-title">' + esc(title) + '</div>' +
        (cf.subtitle ? '<div class="ch-sub">' + esc(cf.subtitle) + '</div>' : '') +
      '</div>';

    var acts = '<button class="btn navy block big conti-play-btn" type="button" data-act="conti-play">' + ICON.play + '<span>콘티 연속 재생 시작</span></button>';
    if (isE) {
      acts += '<div class="conti-act-grid">' +
          '<button class="btn ghost" type="button" data-act="conti-card">' + ICON.card + '송리스트 카드</button>' +
          '<button class="btn ghost" type="button" data-act="conti-print">' + ICON.print + 'PDF 만들기</button>' +
          '<button class="btn ghost" type="button" data-act="conti-edit">' + ICON.edit + '수정</button>' +
          '<button class="btn ghost" type="button" data-act="conti-dup">' + ICON.copy + '복제</button>' +
        '</div>' +
        '<div class="conti-act-row">' +
          '<button class="btn ghost" type="button" data-act="copy-kakao">' + ICON.copy + '카톡 요약 복사</button>' +
          '<button class="btn ghost danger" type="button" data-act="conti-del">' + ICON.trash + '삭제</button>' +
        '</div>';
    } else {
      acts += '<div class="conti-act-row single"><button class="btn ghost" type="button" data-act="copy-kakao">' + ICON.copy + '카톡 요약 복사</button></div>';
    }

    var emCard = (cf.emphasis || isE) ? '<div class="conti-em">' +
        '<div class="ce-h"><span class="ce-k">전체 강조사항</span>' + (isE ? '<button class="mini-btn" type="button" data-act="conti-edit" aria-label="강조사항 수정">' + ICON.edit + '</button>' : '') + '</div>' +
        '<div class="ce-b">' + (cf.emphasis ? esc(cf.emphasis) : '<span class="tiny muted">아직 강조사항이 없어요 — 「수정」에서 예배 전체 포인트를 적어 주세요.</span>') + '</div>' +
      '</div>' : '';

    var prog = '<div class="card conti-prog">' +
        '<div class="cp-top"><span class="cp-t"><i class="cp-ic">' + ICON.check + '</i>연습 진행</span><b class="cp-n">' + doneN + ' / ' + songs.length + '곡</b></div>' +
        '<div class="prog"><i style="width:' + pct + '%"></i></div>' +
        '<div class="tiny muted" style="margin-top:7px">' + (isE ? '오른쪽 ✓로 연습 완료를 남기면 진행률에 바로 반영돼요.' : '연습 체크는 팀장·임원이 남겨요. 곡 카드를 누르면 정보를 볼 수 있어요.') + '</div>' +
      '</div>';

    var songHtml = songs.length ? songs.map(function (s, i) { return songCardHtml(s, i, songs.length); }).join('')
      : '<div class="empty-note">' + (isE ? '아직 곡이 없어요 — 아래 「+ 곡 추가」로 이번 예배 찬양을 넣어 보세요.' : '아직 올라온 곡이 없어요.') + '</div>';

    var memos = getMemos(date);
    var memoList = memos.length ? memos.map(function (m) {
      var canDel = !cloudOn() || isE;
      return '<div class="memo-row"><div class="memo-txt">' +
        (cloudOn() ? '<b class="memo-author">' + esc(m.author_name || '팀원') + '</b> ' : '') + esc(m.text) + '</div>' +
        (canDel ? '<button class="mini-btn" type="button" data-act="memo-del" data-id="' + m.id + '" aria-label="메모 삭제">' + ICON.trash + '</button>' : '') + '</div>';
    }).join('') : '<div class="empty-note" style="padding:8px 0 2px">' + (isE ? '콘티에 대한 메모·의견을 남겨 보세요 (예: 2절부터 올려주세요, 브릿지 두 번).' : '아직 남긴 메모·의견이 없어요.') + '</div>';

    var orderItems = getConti(date);
    var orderDone = orderItems.filter(function (it) { return it.done; }).length;

    host.innerHTML = '<div class="pad" style="padding-top:14px">' + hero + acts + emCard + prog +
      '<div class="sec"><div class="sh"><div><div class="sh-k">SONGS · 곡 목록</div><div class="sh-t">곡 목록</div></div><div class="sh-r">' + songs.length + '곡</div></div>' +
        '<div class="song-list" id="songList">' + songHtml + '</div>' +
        (isE ? '<button class="btn gold block" type="button" data-act="song-add" style="margin-top:10px">+ 곡 추가</button>' : '') +
      '</div>' +
      '<div class="sec">' +
        '<div class="sh"><div><div class="sh-k">MEMO · 의견</div><div class="sh-t">콘티 의견 · 댓글</div></div><div class="sh-r">' + memos.length + '개</div></div>' +
        '<div class="card" style="padding:13px">' +
          '<div class="memo-list">' + memoList + '</div>' +
          (isE
            ? '<div class="notice-add"><input id="memoInput" type="text" placeholder="이번 콘티 메모·의견 남기기" maxlength="160" enterkeyhint="done"><button class="btn sm" type="button" data-act="memo-add">추가</button></div>'
            : '<div class="tiny muted" style="margin-top:8px">메모·의견 작성은 팀장·임원만 할 수 있어요 (읽기 전용)</div>') +
        '</div>' +
      '</div>' +
      '<div class="sec">' +
        '<details class="acc" id="orderAcc"' + (UI.orderOpen ? ' open' : '') + '><summary><span><b>예배 순서 체크리스트</b><em>' + orderDone + ' / ' + orderItems.length + ' 완료</em></span><i></i></summary><div class="acc-body">' + orderContiBodyHtml(orderItems) + '</div></details>' +
      '</div>' +
    '</div>';
  }

  function songCardHtml(s, i, total) {
    var isE = isExec();
    var forms = (s.form || []).map(function (f) { return '<span class="sf-chip">' + esc(f) + '</span>'; }).join('');
    var hasYt = !!ytId(s.yt);
    var sheet = (s.sheet_id && RC().sheetById) ? RC().sheetById(s.sheet_id) : null;
    var meta = [];
    if (s.key) meta.push('<span class="pill p-navy">연습키 ' + esc(s.key) + '</span>');
    if (s.bpm) meta.push('<span class="pill p-gold">♩ ' + esc(s.bpm) + '</span>');
    if (Number(s.capo) > 0) meta.push('<span class="pill p-soft">카포 ' + esc(s.capo) + '</span>');
    var sheetBtn = sheet
      ? '<button class="sng-sheet" type="button" data-act="sheet-view" data-id="' + esc(sheet.id) + '">' + ICON.note + '악보 보기' + (sheet.song_key ? '<em>' + esc(sheet.song_key) + '</em>' : '') + '</button>'
      : (isE ? '<button class="sng-sheet off" type="button" data-act="song-open" data-id="' + s.id + '">＋ 악보 연결</button>' : '');
    var move = isE
      ? '<span class="sng-move">' +
          '<button class="mini-btn" type="button" data-act="song-move" data-id="' + s.id + '" data-dir="up" aria-label="위로"' + (i === 0 ? ' disabled' : '') + '>▲</button>' +
          '<button class="mini-btn" type="button" data-act="song-move" data-id="' + s.id + '" data-dir="down" aria-label="아래로"' + (i === total - 1 ? ' disabled' : '') + '>▼</button>' +
        '</span>'
      : '';
    var foot = (sheetBtn || move) ? '<div class="sc-foot">' + sheetBtn + move + '</div>' : '';
    return '<div class="song-block">' +
      '<div class="song-card' + (s.done ? ' done' : '') + '" data-act="song-open" data-id="' + s.id + '">' +
        '<div class="sc-top">' +
          '<span class="song-no">' + (i + 1) + '</span>' +
          '<div class="song-main">' +
            '<div class="song-title">' + esc(s.title || '제목 없는 곡') + '</div>' +
            '<div class="song-meta">' + (hasYt ? '<span class="pill p-yt">YouTube</span>' : '') + meta.join('') + '</div>' +
            (forms ? '<div class="song-forms">' + forms + '</div>' : '') +
          '</div>' +
          '<div class="song-side">' +
            (isE
              ? '<button class="ck gold' + (s.done ? ' on' : '') + '" type="button" data-act="song-done" data-id="' + s.id + '" aria-label="연습 완료 체크">' + ICON.check + '</button>'
              : '<span class="ck gold ro' + (s.done ? ' on' : '') + '" aria-label="연습 체크 읽기 전용" title="연습 체크는 팀장·임원만 할 수 있어요">' + ICON.check + '</span>') +
          '</div>' +
        '</div>' +
        foot +
      '</div>' +
      (s.ment ? '<div class="song-ment"><span class="sm-k">곡 위 멘트 / 기도</span><div class="sm-v">' + esc(s.ment) + '</div></div>' : '') +
    '</div>';
  }

  function orderContiBodyHtml(items) {
    var isE = isExec();
    var doneN = items.filter(function (i) { return i.done; }).length;
    var pct = items.length ? Math.round(doneN / items.length * 100) : 0;
    var list = items.length ? items.map(function (it, i) {
      if (isE) {
        return '<div class="oitem' + (it.done ? ' done' : '') + '">' +
          '<span class="ono">' + (i + 1) + '</span>' +
          '<button class="ck' + (it.done ? ' on' : '') + '" type="button" data-act="order-toggle" data-id="' + it.id + '" aria-label="완료 체크">' + ICON.check + '</button>' +
          '<div class="otxt" data-act="order-edit" data-id="' + it.id + '">' + esc(it.text) + '</div>' +
          '<button class="mini-btn" type="button" data-act="order-del" data-id="' + it.id + '" aria-label="삭제">' + ICON.trash + '</button>' +
        '</div>';
      }
      return '<div class="oitem' + (it.done ? ' done' : '') + '">' +
        '<span class="ono">' + (i + 1) + '</span>' +
        '<span class="ck' + (it.done ? ' on' : '') + '">' + ICON.check + '</span>' +
        '<div class="otxt">' + esc(it.text) + '</div>' +
      '</div>';
    }).join('') : '<div class="empty-note">예배 순서 항목이 아직 없어요.</div>';
    var addRow = isE ? (
      '<div class="notice-add"><input id="contiInput" type="text" placeholder="순서 추가 (예: 특송 · 기도)" maxlength="80" enterkeyhint="done"><button class="btn sm" type="button" data-act="order-add">추가</button></div>' +
      '<div class="row-between" style="margin-top:11px">' +
        '<span class="tiny muted">날짜마다 따로 저장돼요 · 항목을 누르면 이름 수정</span>' +
        '<button class="btn ghost sm" type="button" data-act="order-reset">기본 순서로</button>' +
      '</div>'
    ) : '<div class="tiny muted" style="margin-top:11px">예배 순서 편집은 팀장·임원만 할 수 있어요.</div>';
    return '<div class="prog"><i style="width:' + pct + '%"></i></div>' +
      '<div class="order-list" style="margin-top:10px">' + list + '</div>' + addRow;
  }

  /* 코드 진행 사전 (연습실에서도 사용) */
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

  /* ── 곡 상세 시트 ── */
  function openSongView(date, songId) {
    var songs = getSongs(date);
    var song = null;
    for (var i = 0; i < songs.length; i++) if (songs[i].id === songId) song = songs[i];
    if (!song) return;
    var yt = ytId(song.yt);
    var sheet = (song.sheet_id && RC().sheetById) ? RC().sheetById(song.sheet_id) : null;
    var html = '<div class="sv-head"><div class="sv-title">' + esc(song.title) + '</div><div class="song-meta">' +
      (song.key ? '<span class="pill p-navy">연습키 ' + esc(song.key) + '</span>' : '') +
      (song.bpm ? '<span class="pill p-gold">♩ ' + esc(song.bpm) + '</span>' : '') +
      (Number(song.capo) > 0 ? '<span class="pill p-soft">카포 ' + esc(song.capo) + '</span>' : '') +
      (yt ? '<span class="pill p-yt">YouTube</span>' : '') + '</div></div>' +
      ((song.form && song.form.length) ? '<div class="form-line">' + song.form.map(function (f) { return '<span class="sf-chip">' + esc(f) + '</span>'; }).join('<span class="arrow">→</span>') + '</div>' : '') +
      (song.ment ? '<div class="card" style="padding:12px;margin-top:10px"><div class="tiny muted" style="font-weight:700">곡 위 멘트 · 기도</div><div class="small" style="margin-top:4px;line-height:1.55">' + esc(song.ment) + '</div></div>' : '') +
      (sheet ? '<button class="sng-sheet big" type="button" data-act="sheet-view" data-id="' + esc(sheet.id) + '" style="margin-top:10px">' + ICON.note + '악보 보기' + (sheet.song_key ? '<em>' + esc(sheet.song_key) + '</em>' : '') + '</button>' : '') +
      (yt ? '<div class="card" style="padding:12px;margin-top:10px"><div class="tiny muted" style="font-weight:700">YouTube</div><a class="link-open" href="' + esc(song.yt) + '" target="_blank" rel="noopener">유튜브에서 열기 →</a></div>' : '') +
      '<div class="sheet-acts" style="margin-top:14px">' +
        '<button class="btn ghost" type="button" data-sheet="cancel" id="svClose">닫기</button>' +
        (cloudOn() && isExec()
          ? '<button class="btn ' + (song.done ? 'gold' : 'soft') + '" type="button" id="svDone">' + (song.done ? '✓ 연습 완료' : '연습 완료 체크') + '</button>'
          : (cloudOn() ? '<span class="pill ' + (song.done ? 'p-ok' : 'p-navy') + '">' + (song.done ? '✓ 연습 완료' : '연습 체크 전') + ' · 읽기 전용</span>' : '')) +
      '</div>';
    openSheet('곡 정보', html, function (body) {
      body.querySelector('#svClose').addEventListener('click', closeSheet);
      var dbtn = body.querySelector('#svDone');
      if (dbtn) dbtn.addEventListener('click', function () {
        var next = !song.done;
        RC().setCheck(song.id, next).then(function () { closeSheet(); cloudErr(); toast(next ? '연습 완료로 체크했어요' : '연습 체크를 풀었어요'); });
      });
    });
  }

  function openSongSheet(date, songId) {
    if (!isExec()) { openSongView(date, songId); return; }
    var songs = getSongs(date);
    var isNew = !songId;
    var song = isNew ? { id: uid(), title: '', key: 'C', bpm: 80, capo: 0, form: ['Intro', 'Verse', 'Chorus', 'Bridge', 'Ending'], sections: {}, yt: '', memo: '', ment: '', sheet_id: '', done: false } : findSong(date, songId);
    if (!song) return;
    var keyChips = SONG_KEYS.map(function (k) { return '<button type="button" class="kchip' + (song.key === k ? ' on' : '') + '" data-k="' + k + '">' + k + '</button>'; }).join('');
    var formChips = SONG_FORMS.map(function (f) {
      var on = (song.form || []).indexOf(f) !== -1;
      return '<button type="button" class="fchip' + (on ? ' on' : '') + '" data-f="' + f + '">' + f + '</button>';
    }).join('');
    var secInfo = (song.form || []).map(function (f) {
      var t = song.sections && song.sections[f] != null ? fmtSec(song.sections[f]) : '—';
      return '<span class="sec-chip">' + esc(f) + ' <b>' + t + '</b></span>';
    }).join('');
    var sheetRows = (RC().sheets ? RC().sheets() : []);
    var sheetOpts = '<option value="">연결 안 함</option>' + sheetRows.map(function (sh) {
      var tail = sh.file_type === 'pdf' ? ' · PDF' : (sh.file_type === 'link' ? ' · 링크' : '');
      return '<option value="' + esc(sh.id) + '"' + (song.sheet_id === sh.id ? ' selected' : '') + '>' + esc(sh.title) + (sh.song_key ? ' · Key ' + esc(sh.song_key) : '') + tail + '</option>';
    }).join('');

    var html = '' +
      '<label class="field-lbl" for="sgTitle">곡 제목</label>' +
      '<input class="sheet-inp" id="sgTitle" type="text" placeholder="예: 나는 예배자입니다" maxlength="80" value="' + esc(song.title) + '">' +
      '<label class="field-lbl">연습키</label>' +
      '<div class="kchips" id="sgKeys">' + keyChips + '</div>' +
      '<div class="two-col">' +
        '<div><label class="field-lbl" for="sgBpm">BPM</label><input class="sheet-inp" id="sgBpm" type="number" inputmode="numeric" min="40" max="220" step="1" value="' + esc(song.bpm || '') + '"></div>' +
        '<div><label class="field-lbl" for="sgCapo">카포 (0 = 없음)</label><input class="sheet-inp" id="sgCapo" type="number" inputmode="numeric" min="0" max="12" step="1" value="' + esc(Number(song.capo) || 0) + '"></div>' +
      '</div>' +
      '<label class="field-lbl">송폼 (누르면 켜고 끄기)</label>' +
      '<div class="fchips" id="sgForms">' + formChips + '</div>' +
      '<div class="sec-info" id="sgSecInfo">' + (secInfo || '') + '</div>' +
      '<label class="field-lbl" for="sgYt">유튜브 링크</label>' +
      '<input class="sheet-inp" id="sgYt" type="url" inputmode="url" placeholder="https://youtu.be/..." value="' + esc(song.yt || '') + '">' +
      '<label class="field-lbl" for="sgMent">곡 위 멘트 · 기도</label>' +
      '<textarea id="sgMent" rows="2" placeholder="곡 전 멘트, 기도 제목, 전달 사항" maxlength="300">' + esc(song.ment || '') + '</textarea>' +
      '<label class="field-lbl" for="sgSheet">악보 연결 · 악보 자료실</label>' +
      '<select class="sheet-inp" id="sgSheet">' + sheetOpts + '</select>' +
      (sheetRows.length ? '' : '<p class="tiny muted" style="margin:6px 2px 0">악보 자료실에 악보가 아직 없어요 — 운영 → 악보 자료실에서 먼저 올려 주세요.</p>') +
      '<div class="sheet-acts" style="margin-top:12px">' +
        '<button type="button" class="btn soft block" id="sgDone">' + (song.done ? '✓ 연습 완료' : '연습 완료 체크') + '</button>' +
      '</div>' +
      '<div class="sheet-acts">' +
        (isNew ? '' : '<button class="btn ghost" type="button" id="sgDel">삭제</button>') +
        '<button class="btn ghost" type="button" data-sheet="cancel" id="sgCancel">취소</button>' +
        '<button class="btn gold" type="button" id="sgSave">' + (isNew ? '추가' : '저장') + '</button>' +
      '</div>';

    openSheet(isNew ? '곡 추가' : '곡 상세', html, function (body) {
      var curKey = song.key, curDone = !!song.done;
      body.querySelectorAll('#sgKeys .kchip').forEach(function (b) {
        b.addEventListener('click', function () {
          curKey = b.dataset.k;
          body.querySelectorAll('#sgKeys .kchip').forEach(function (x) { x.classList.toggle('on', x === b); });
        });
      });
      body.querySelectorAll('#sgForms .fchip').forEach(function (b) {
        b.addEventListener('click', function () { b.classList.toggle('on'); });
      });
      var doneBtn = body.querySelector('#sgDone');
      if (doneBtn) doneBtn.addEventListener('click', function () {
        curDone = !curDone;
        doneBtn.textContent = curDone ? '✓ 연습 완료' : '연습 완료 체크';
        doneBtn.classList.toggle('gold', curDone);
      });
      body.querySelector('#sgCancel').addEventListener('click', closeSheet);
      var delBtn = body.querySelector('#sgDel');
      if (delBtn) delBtn.addEventListener('click', function () {
        if (cloudOn()) {
          RC().deleteSong(song.id).then(function (ok) { closeSheet(); cloudErr(); if (ok) toast('곡을 삭제했어요'); });
          return;
        }
        LS.songs[date] = songs.filter(function (s) { return s.id !== song.id; });
        lsSet(K.songs, LS.songs); closeSheet(); renderConti(); toast('곡을 삭제했어요');
      });
      body.querySelector('#sgSave').addEventListener('click', function () {
        var title = body.querySelector('#sgTitle').value.trim();
        if (!title) { toast('곡 제목을 적어 주세요'); body.querySelector('#sgTitle').focus(); return; }
        var bpmRaw = body.querySelector('#sgBpm').value.trim();
        var bpm = bpmRaw ? Math.max(30, Math.min(240, Math.round(Number(bpmRaw) || 0))) : '';
        var capoRaw = body.querySelector('#sgCapo').value.trim();
        var capo = capoRaw ? Math.max(0, Math.min(12, Math.round(Number(capoRaw) || 0))) : 0;
        var ytRaw = body.querySelector('#sgYt').value.trim();
        var forms = [];
        body.querySelectorAll('#sgForms .fchip.on').forEach(function (b) { forms.push(b.dataset.f); });
        song.title = title; song.key = curKey; song.bpm = bpm; song.capo = capo; song.form = forms;
        song.yt = ytRaw; song.ment = body.querySelector('#sgMent').value.trim();
        song.sheet_id = body.querySelector('#sgSheet').value || '';
        song.done = curDone;
        if (cloudOn()) {
          RC().upsertSong(date, song).then(function (id) {
            if (!id) { cloudErr(); return; }
            RC().setCheck(song.id, curDone).then(function () {
              closeSheet(); cloudErr(); toast(isNew ? '곡을 추가했어요 — 팀원 화면에도 바로 보여요' : '곡 정보를 저장했어요');
            });
          });
          return;
        }
        if (isNew) songs.push(song);
        lsSet(K.songs, LS.songs);
        closeSheet(); renderConti(); toast(isNew ? '곡을 추가했어요' : '곡 정보를 저장했어요');
      });
    });
  }

  function addMemo() {
    if (!isExec()) { toast('콘티 의견은 팀장·임원만 남길 수 있어요'); return; }
    var inp = document.getElementById('memoInput');
    var v = (inp.value || '').trim();
    if (!v) { toast('메모 내용을 적어 주세요'); inp.focus(); return; }
    var date = getDateKey();
    if (cloudOn()) {
      RC().addComment(date, v).then(function (ok) {
        cloudErr();
        if (ok) {
          toast('의견을 남겼어요');
          renderConti();
          var mi = document.getElementById('memoInput'); if (mi) mi.focus();
        }
      });
      return;
    }
    getMemos(date).push({ id: uid(), text: v, at: Date.now() });
    lsSet(K.memos, LS.memos);
    renderConti();
    var mi = document.getElementById('memoInput'); if (mi) mi.focus();
  }

  function cloudSaveOrder(items, okMsg) {
    var d = getDateKey();
    RC().saveOrder(d, items).then(function (ok) { cloudErr(); if (ok && okMsg) toast(okMsg); });
  }

  /* ───────────────────────── KAKAO SUMMARY ───────────────────────── */
  function kakaoSummary(date) {
    var songs = getSongs(date);
    var items = getConti(date);
    var memos = getMemos(date);
    var cf = cloudOn() ? RC().contiFor(date) : null;
    var d = parseYmd(date);
    var lines = [];
    lines.push('🎵 ' + ((cf && cf.service_tag) || '예배') + ' 콘티 · ' + fmtFull(date) + ' (' + WD[d.getDay()] + ')');
    if (cf) {
      lines.push('📌 ' + contiDisplayTitle(date, cf));
      if (cf.subtitle) lines.push('   ' + cf.subtitle);
    }
    if (cf && cf.emphasis) {
      lines.push('');
      lines.push('⭐ 전체 강조사항');
      lines.push(cf.emphasis);
    }
    lines.push('');
    if (songs.length) {
      songs.forEach(function (s, i) {
        var meta = [];
        if (s.key) meta.push('연습키 ' + s.key);
        if (s.bpm) meta.push('♩' + s.bpm);
        if (Number(s.capo) > 0) meta.push('카포 ' + s.capo);
        lines.push((i + 1) + '. ' + s.title + (meta.length ? ' (' + meta.join(' · ') + ')' : ''));
        if (s.form && s.form.length) lines.push('   └ ' + s.form.join(' → '));
        if (s.ment) lines.push('   💬 ' + s.ment);
      });
    } else {
      lines.push('(아직 곡이 없어요)');
    }
    if (items && items.length) {
      lines.push('');
      lines.push('📋 예배 순서');
      items.forEach(function (it, i) { lines.push((i + 1) + '. ' + it.text); });
    }
    if (memos.length) {
      lines.push('');
      lines.push('📝 콘티 의견');
      memos.forEach(function (m) { lines.push('· ' + m.text); });
    }
    lines.push('');
    lines.push('— REJOICE 찬양팀 2027');
    return lines.join('\n');
  }

  /* ───────────────────────── SETLIST CARD (Canvas) ───────────────────────── */
  var CARD_THEMES = [
    { id: 'navy', name: '네이비 클래식', bg: ['#0F1D36', '#1B3A6B'], ink: '#FAF7F2', sub: '#C3CAD8', accent: '#C9A96E', line: 'rgba(201,169,110,.45)', footer: '#C9A96E', dark: true },
    { id: 'cream', name: '크림 미니멀', bg: ['#FAF6EC', '#F0E7D6'], ink: '#1E2A40', sub: '#6B6455', accent: '#A7864B', line: 'rgba(120,95,55,.28)', footer: '#8A6D3B', dark: false },
    { id: 'charcoal', name: '딥 차콜', bg: ['#16171B', '#27282E'], ink: '#F7F5F0', sub: '#B4B2AC', accent: '#D9B980', line: 'rgba(217,185,128,.38)', footer: '#D9B980', dark: true },
    { id: 'gold', name: '골드', bg: ['#D3B67F', '#EEDCB2'], ink: '#13294B', sub: '#4C4130', accent: '#13294B', line: 'rgba(19,41,75,.3)', footer: '#13294B', dark: false }
  ];
  function themeById(id) {
    for (var i = 0; i < CARD_THEMES.length; i++) if (CARD_THEMES[i].id === id) return CARD_THEMES[i];
    return CARD_THEMES[0];
  }
  function contiBaseTitle(date) {
    var cf = (date && cloudOn()) ? RC().contiFor(date) : null;
    var cb = LS.settings.card || {};
    if (!cf) return cb.title || '주일예배';
    var ct = String(cf.title || '').trim();
    var st = String(cf.service_tag || '').trim();
    return (ct && ct !== st) ? ct : (st || cb.title || '주일예배');
  }
  function cardCfg(date) {
    var c = LS.settings.card || {};
    return {
      theme: themeById(UI.cardTheme || c.theme || 'navy'),
      team: c.team || 'REJOICE 찬양팀',
      title: (UI.cardTitleDraft != null && UI.cardTitleDraft !== '') ? UI.cardTitleDraft : contiBaseTitle(date),
      ratio: c.ratio || '4:5',
      showKey: c.showKey !== false,
      showBpm: c.showBpm !== false
    };
  }
  function cardPages(date) {
    var songs = getSongs(date);
    var per = 6;
    if (songs.length <= per) return [songs];
    var pages = [];
    for (var i = 0; i < songs.length; i += per) pages.push(songs.slice(i, i + per));
    return pages;
  }
  function drawTracked(ctx, text, x, y, tracking, align) {
    var total = 0, i;
    for (i = 0; i < text.length; i++) total += ctx.measureText(text[i]).width + (i < text.length - 1 ? tracking : 0);
    var cx = align === 'right' ? x - total : (align === 'center' ? x - total / 2 : x);
    ctx.textAlign = 'left';
    for (i = 0; i < text.length; i++) { ctx.fillText(text[i], cx, y); cx += ctx.measureText(text[i]).width + tracking; }
  }
  function wrapLines(ctx, text, maxW) {
    var words = String(text || '').split(/\s+/).filter(Boolean);
    var lines = [], cur = '';
    words.forEach(function (w) {
      var test = cur ? cur + ' ' + w : w;
      if (ctx.measureText(test).width <= maxW) { cur = test; return; }
      if (cur) lines.push(cur);
      if (ctx.measureText(w).width > maxW) {
        var seg = '';
        for (var i = 0; i < w.length; i++) {
          if (ctx.measureText(seg + w[i]).width > maxW) { lines.push(seg); seg = w[i]; } else seg += w[i];
        }
        cur = seg;
      } else cur = w;
    });
    if (cur) lines.push(cur);
    return lines;
  }
  function fitFont(ctx, text, weight, maxSize, minSize, maxW) {
    var size = maxSize;
    while (size > minSize) {
      ctx.font = weight + ' ' + size + 'px Pretendard, sans-serif';
      if (ctx.measureText(text).width <= maxW) break;
      size -= 2;
    }
    return size;
  }

  function drawSetlistCard(canvas, date, pageIdx) {
    var cfg = cardCfg(date);
    var th = cfg.theme;
    var W = 1080, H = cfg.ratio === '1:1' ? 1080 : 1350;
    canvas.width = W; canvas.height = H;
    var ctx = canvas.getContext('2d');
    var g = ctx.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, th.bg[0]); g.addColorStop(1, th.bg[1]);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

    // decoration ring
    ctx.save();
    ctx.strokeStyle = th.line; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(W - 40, 60, 250, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(W - 40, 60, 320, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();

    var M = 80;
    var pages = cardPages(date);
    var songs = pages[Math.min(pageIdx, pages.length - 1)] || [];

    ctx.textBaseline = 'alphabetic';
    // top labels
    ctx.fillStyle = th.accent;
    ctx.font = '600 26px Pretendard, sans-serif';
    drawTracked(ctx, 'WORSHIP SETLIST', M, 108, 6, 'left');
    ctx.fillStyle = th.sub;
    ctx.font = '600 28px Pretendard, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(cfg.team, W - M, 108);

    // title
    var titleSize = fitFont(ctx, cfg.title, '700', 84, 48, W - M * 2);
    ctx.fillStyle = th.ink; ctx.textAlign = 'left';
    ctx.font = '700 ' + titleSize + 'px Pretendard, sans-serif';
    ctx.fillText(cfg.title, M, 226);
    // date
    ctx.fillStyle = th.accent;
    ctx.font = '600 36px Pretendard, sans-serif';
    ctx.fillText(fmtCardDate(date), M, 286);

    // divider
    ctx.strokeStyle = th.line; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(M, 330); ctx.lineTo(W - M, 330); ctx.stroke();

    // songs
    var listTop = 380;
    var listBottom = H - 150;
    var n = Math.max(songs.length, 1);
    var rowH = Math.min(150, (listBottom - listTop) / n);
    songs.forEach(function (s, i) {
      var y = listTop + i * rowH;
      // number
      ctx.fillStyle = th.accent;
      ctx.font = '700 34px Pretendard, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(String(i + 1).padStart(2, '0'), M, y + 52);

      var keyCol = (cfg.showKey || cfg.showBpm) ? 250 : 0;
      var maxW = W - M * 2 - 70 - keyCol;
      // title (fit, up to 2 lines)
      var tSize = fitFont(ctx, s.title, '700', 52, 34, maxW);
      if (ctx.measureText(s.title).width > maxW) {
        var tlines = wrapLines(ctx, s.title, maxW).slice(0, 2);
        tSize = Math.round(tSize * 0.86);
        ctx.font = '700 ' + tSize + 'px Pretendard, sans-serif';
        tlines.forEach(function (ln, li) { ctx.fillText(ln, M + 66, y + 44 + li * (tSize + 8)); });
      } else {
        ctx.font = '700 ' + tSize + 'px Pretendard, sans-serif';
        ctx.fillText(s.title, M + 66, y + 52);
      }

      // key / bpm right
      if (cfg.showKey || cfg.showBpm) {
        var parts = [];
        if (cfg.showKey && s.key) parts.push('Key ' + s.key);
        if (cfg.showBpm && s.bpm) parts.push('♩ ' + s.bpm);
        ctx.textAlign = 'right';
        ctx.fillStyle = th.accent;
        ctx.font = '600 32px Pretendard, sans-serif';
        ctx.fillText(parts.join('  ·  '), W - M, y + 50);
      }
      if (s.memo) {
        ctx.textAlign = 'left';
        ctx.fillStyle = th.sub;
        ctx.font = '500 24px Pretendard, sans-serif';
        var ml = wrapLines(ctx, s.memo, maxW + keyCol - 10)[0] || '';
        ctx.fillText(ml, M + 66, y + 50 + 40);
      }
      if (i < songs.length - 1) {
        ctx.strokeStyle = th.line; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(M, y + rowH - 14); ctx.lineTo(W - M, y + rowH - 14); ctx.stroke();
      }
    });
    if (!songs.length) {
      ctx.fillStyle = th.sub; ctx.font = '500 34px Pretendard, sans-serif'; ctx.textAlign = 'left';
      ctx.fillText('아직 곡이 없어요 — 콘티에 곡을 추가해 보세요', M, listTop + 50);
    }

    // footer
    ctx.strokeStyle = th.line; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(M, H - 118); ctx.lineTo(W - M, H - 118); ctx.stroke();
    ctx.fillStyle = th.footer; ctx.textAlign = 'left';
    ctx.font = '600 26px Pretendard, sans-serif';
    ctx.fillText('Rejoice in the Lord always · 빌립보서 4:4', M, H - 70);
    ctx.fillStyle = th.sub; ctx.textAlign = 'right';
    ctx.font = '500 22px Pretendard, sans-serif';
    ctx.fillText('© 2027 REJOICE Worship Team · 이승연', W - M, H - 70);
    if (pages.length > 1) {
      ctx.fillStyle = th.accent; ctx.textAlign = 'center';
      ctx.font = '600 24px Pretendard, sans-serif';
      ctx.fillText((Math.min(pageIdx, pages.length - 1) + 1) + ' / ' + pages.length, W / 2, H - 24);
    }
    return { W: W, H: H, pages: pages.length };
  }

  function cardCopyText(date, mode) {
    var cfg = cardCfg(date);
    var songs = getSongs(date);
    var lines = [];
    if (mode === 'insta') {
      lines.push('✨ ' + cfg.title + ' | ' + fmtCardDate(date));
      lines.push('');
      songs.forEach(function (s, i) {
        var m = [];
        if (cfg.showKey && s.key) m.push(s.key);
        if (cfg.showBpm && s.bpm) m.push('♩' + s.bpm);
        if (Number(s.capo) > 0) m.push('카포 ' + s.capo);
        lines.push((i + 1) + '. ' + s.title + (m.length ? '  ' + m.join(' · ') : ''));
      });
      lines.push('');
      lines.push('🙌 ' + cfg.team + ' · Rejoice in the Lord always');
      lines.push('#찬양팀 #예배송리스트 #REJOICE #worship');
    } else {
      lines.push('[' + cfg.title + ' 송리스트 · ' + fmtCardDate(date) + ']');
      songs.forEach(function (s, i) {
        var m = [];
        if (cfg.showKey && s.key) m.push('Key ' + s.key);
        if (cfg.showBpm && s.bpm) m.push(s.bpm);
        if (Number(s.capo) > 0) m.push('카포 ' + s.capo);
        lines.push((i + 1) + '. ' + s.title + (m.length ? ' (' + m.join(', ') + ')' : ''));
      });
      lines.push('');
      lines.push(cfg.team);
    }
    return lines.join('\n');
  }

  var CARD_CANVAS_ID = 'cardCanvas';
  function renderCardPreview() {
    var cv = document.getElementById(CARD_CANVAS_ID);
    if (!cv) return;
    var date = getDateKey();
    var pages = cardPages(date);
    if (UI.cardPage >= pages.length) UI.cardPage = 0;
    var info = drawSetlistCard(cv, date, UI.cardPage);
    var ind = document.getElementById('cardPageInfo');
    if (ind) ind.textContent = pages.length > 1 ? ('페이지 ' + (UI.cardPage + 1) + ' / ' + pages.length) : '';
    var prev = document.getElementById('cardPrevBtn'), next = document.getElementById('cardNextBtn');
    if (prev) prev.disabled = UI.cardPage <= 0;
    if (next) next.disabled = UI.cardPage >= pages.length - 1;
    return info;
  }

  function openCardSheet() {
    var date = getDateKey();
    UI.cardTitleDraft = null;
    var cfg = cardCfg(date);
    var themeChips = CARD_THEMES.map(function (t) {
      return '<button type="button" class="th-chip' + (cfg.theme.id === t.id ? ' on' : '') + '" data-theme="' + t.id + '"><i style="background:linear-gradient(135deg,' + t.bg[0] + ',' + t.accent + ')"></i><span>' + t.name + '</span></button>';
    }).join('');
    var html = '' +
      '<div class="card-preview-wrap"><canvas id="' + CARD_CANVAS_ID + '" class="card-canvas" aria-label="송리스트 카드 미리보기"></canvas>' +
      '<div class="card-page-row"><button class="btn ghost sm" type="button" id="cardPrevBtn">‹ 이전</button><span id="cardPageInfo" class="tiny muted"></span><button class="btn ghost sm" type="button" id="cardNextBtn">다음 ›</button></div></div>' +
      '<label class="field-lbl">테마 4종</label><div class="th-chips four" id="cardThemes">' + themeChips + '</div>' +
      '<div class="two-col">' +
        '<div><label class="field-lbl" for="cardTitle">예배명</label><input class="sheet-inp" id="cardTitle" type="text" maxlength="30" value="' + esc(cfg.title) + '"></div>' +
        '<div><label class="field-lbl" for="cardTeam">팀명</label><input class="sheet-inp" id="cardTeam" type="text" maxlength="24" value="' + esc(cfg.team) + '"></div>' +
      '</div>' +
      '<label class="field-lbl">비율 · 표시</label>' +
      '<div class="tog-row">' +
        '<button type="button" class="tog' + (cfg.ratio === '4:5' ? ' on' : '') + '" id="ratio45" data-ratio="4:5">4:5 (1080×1350)</button>' +
        '<button type="button" class="tog' + (cfg.ratio === '1:1' ? ' on' : '') + '" id="ratio11" data-ratio="1:1">1:1 (1080×1080)</button>' +
        '<button type="button" class="tog' + (cfg.showKey ? ' on' : '') + '" id="togKey">Key 표시</button>' +
        '<button type="button" class="tog' + (cfg.showBpm ? ' on' : '') + '" id="togBpm">BPM 표시</button>' +
      '</div>' +
      '<div class="sheet-acts"><button class="btn ghost" type="button" id="cardCopyKakao">카톡 문구</button><button class="btn ghost" type="button" id="cardCopyInsta">인스타 문구</button></div>' +
      '<div class="sheet-acts"><button class="btn gold" type="button" id="cardSave">PNG 저장</button><button class="btn" type="button" id="cardShare">공유 / 저장</button></div>' +
      '<p class="tiny muted" style="margin-top:8px;text-align:center">이미지를 길게 눌러 저장해도 돼요 · 6곡이 넘으면 페이지가 자동으로 나뉘어요</p>';

    openSheet('송리스트 카드', html, function (body) {
      var apply = function () { renderCardPreview(); };
      var ready = (document.fonts && document.fonts.ready) ? document.fonts.ready : Promise.resolve();
      ready.then(function () { apply(); });
      function saveCfg() { lsSet(K.settings, LS.settings); }

      body.querySelectorAll('#cardThemes .th-chip').forEach(function (b) {
        b.addEventListener('click', function () {
          UI.cardTheme = b.dataset.theme;
          LS.settings.card.theme = UI.cardTheme; saveCfg();
          body.querySelectorAll('#cardThemes .th-chip').forEach(function (x) { x.classList.toggle('on', x === b); });
          apply();
        });
      });
      var titleInp = body.querySelector('#cardTitle');
      var teamInp = body.querySelector('#cardTeam');
      titleInp.addEventListener('input', function () { UI.cardTitleDraft = titleInp.value; LS.settings.card.title = titleInp.value; saveCfg(); apply(); });
      titleInp.addEventListener('change', function () {
        var v = titleInp.value.trim();
        if (!v || !cloudOn() || !isExec()) return;
        RC().updateContiInfo(date, { title: v }).then(function (ok) { cloudErr(); if (ok) { UI.cardTitleDraft = null; toast('콘티 예배명을 「' + v + '」로 저장했어요'); } });
      });
      teamInp.addEventListener('input', function () { LS.settings.card.team = teamInp.value; saveCfg(); apply(); });
      body.querySelector('#ratio45').addEventListener('click', function () {
        LS.settings.card.ratio = '4:5'; saveCfg();
        this.classList.add('on'); body.querySelector('#ratio11').classList.remove('on'); apply();
      });
      body.querySelector('#ratio11').addEventListener('click', function () {
        LS.settings.card.ratio = '1:1'; saveCfg();
        this.classList.add('on'); body.querySelector('#ratio45').classList.remove('on'); apply();
      });
      body.querySelector('#togKey').addEventListener('click', function () {
        LS.settings.card.showKey = !LS.settings.card.showKey; saveCfg(); this.classList.toggle('on'); apply();
      });
      body.querySelector('#togBpm').addEventListener('click', function () {
        LS.settings.card.showBpm = !LS.settings.card.showBpm; saveCfg(); this.classList.toggle('on'); apply();
      });
      body.querySelector('#cardPrevBtn').addEventListener('click', function () { if (UI.cardPage > 0) { UI.cardPage--; apply(); } });
      body.querySelector('#cardNextBtn').addEventListener('click', function () {
        var pages = cardPages(date); if (UI.cardPage < pages.length - 1) { UI.cardPage++; apply(); }
      });
      body.querySelector('#cardCopyInsta').addEventListener('click', function () { copyText(cardCopyText(date, 'insta'), '인스타 문구를 복사했어요'); });
      body.querySelector('#cardCopyKakao').addEventListener('click', function () { copyText(cardCopyText(date, 'kakao'), '카톡 문구를 복사했어요'); });

      function cardBlob(cb) {
        var cv = document.getElementById(CARD_CANVAS_ID);
        if (!cv) return;
        if (cv.toBlob) cv.toBlob(function (b) { cb(b); }, 'image/png');
        else cb(null);
      }
      body.querySelector('#cardSave').addEventListener('click', function () {
        var cv = document.getElementById(CARD_CANVAS_ID);
        if (!cv) return;
        var dataUrl = cv.toDataURL('image/png');
        var a = document.createElement('a');
        a.href = dataUrl; a.download = 'REJOICE_송리스트_' + date + (UI.cardPage ? '_' + (UI.cardPage + 1) : '') + '.png';
        document.body.appendChild(a); a.click(); document.body.removeChild(a);
        toast('송리스트 카드 PNG를 저장했어요');
      });
      body.querySelector('#cardShare').addEventListener('click', function () {
        var cv = document.getElementById(CARD_CANVAS_ID);
        if (!cv) return;
        var fname = 'REJOICE_송리스트_' + date + '.png';
        cardBlob(function (blob) {
          if (blob && navigator.canShare) {
            try {
              var file = new File([blob], fname, { type: 'image/png' });
              if (navigator.canShare({ files: [file] })) {
                navigator.share({ files: [file], title: '송리스트', text: cardCopyText(date, 'kakao') }).catch(function () {});
                return;
              }
            } catch (e) {}
          }
          var dataUrl = cv.toDataURL('image/png');
          var a = document.createElement('a'); a.href = dataUrl; a.download = fname;
          document.body.appendChild(a); a.click(); document.body.removeChild(a);
          toast('공유가 안 되면 PNG로 저장했어요 — 길게 눌러 저장해 주세요');
        });
      });
    });
  }

  /* ───────────────────────── PRINT (인쇄 · PDF) ───────────────────────── */
  function buildPrintHtml(date) {
    var songs = getSongs(date);
    var items = getConti(date);
    var memos = getMemos(date);
    var cfg = cardCfg(date);
    var cf = cloudOn() ? RC().contiFor(date) : null;
    var prTitle = cf ? contiDisplayTitle(date, cf) : cfg.title;
    var songRows = songs.length ? songs.map(function (s, i) {
      return '<div class="pr-song">' +
        '<div class="pr-song-no">' + (i + 1) + '</div>' +
        '<div class="pr-song-b">' +
          '<div class="pr-song-title">' + esc(s.title) + '</div>' +
          '<div class="pr-song-meta">' + [s.key ? '연습키 ' + esc(s.key) : '', s.bpm ? '♩=' + esc(s.bpm) : '', Number(s.capo) > 0 ? '카포 ' + esc(s.capo) : '', (s.form || []).join(' → ')].filter(Boolean).join('  ·  ') + '</div>' +
          (s.ment ? '<div class="pr-song-memo">곡 위 멘트 · 기도 : ' + esc(s.ment) + '</div>' : '') +
        '</div>' +
      '</div>';
    }).join('') : '<div class="pr-empty">(곡 없음)</div>';
    var orderRows = items.map(function (it, i) {
      return '<div class="pr-order"><span>' + (i + 1) + '</span>' + esc(it.text) + '</div>';
    }).join('');
    var memoRows = memos.length ? memos.map(function (m) { return '<div class="pr-memo">· ' + esc(m.text) + '</div>'; }).join('') : '<div class="pr-empty">(메모 없음)</div>';
    var emBlock = (cf && cf.emphasis) ? '<div class="pr-em"><div class="pr-em-k">전체 강조사항</div><div class="pr-em-b">' + esc(cf.emphasis) + '</div></div>' : '';
    var subLine = (cf && cf.subtitle) ? '<div class="pr-sub">' + esc(cf.subtitle) + '</div>' : '';

    return '<div class="pr-page">' +
      '<div class="pr-head"><div class="pr-kicker">REJOICE WORSHIP TEAM 2027 · 예배 콘티</div>' +
      '<div class="pr-title">' + esc(prTitle) + '</div>' +
      '<div class="pr-date">' + fmtFull(date) + (cf && cf.service_tag ? ' · ' + esc(cf.service_tag) : '') + '</div>' + subLine + '</div>' +
      emBlock +
      '<div class="pr-sec-h">찬양 콘티 <em>' + songs.length + '곡</em></div>' +
      '<div class="pr-songs">' + songRows + '</div>' +
      '<div class="pr-sec-h">예배 순서</div>' +
      '<div class="pr-orders">' + orderRows + '</div>' +
      '<div class="pr-sec-h">콘티 메모 · 의견</div>' +
      '<div class="pr-memos">' + memoRows + '</div>' +
      '<div class="pr-foot"><span>Rejoice in the Lord always · 빌립보서 4:4</span><span>© 2027 REJOICE Worship Team · 이승연</span></div>' +
    '</div>';
  }

  function openPrintSheet() {
    var date = getDateKey();
    var html = buildPrintHtml(date);
    document.getElementById('printArea').innerHTML = html;
    var sheetHtml = '<div class="pr-preview">' + html + '</div>' +
      '<div class="sheet-acts"><button class="btn ghost" type="button" data-sheet="pr-close" id="prClose">닫기</button><button class="btn gold" type="button" id="prGo">' + ICON.print + '인쇄 / PDF 저장</button></div>' +
      '<p class="tiny muted" style="margin-top:8px;text-align:center">A4 세로 · 브라우저 인쇄 창에서 「PDF로 저장」을 고르면 PDF 파일이 돼요</p>';
    openSheet('콘티 인쇄 · PDF 미리보기', sheetHtml, function (body) {
      body.querySelector('#prClose').addEventListener('click', closeSheet);
      body.querySelector('#prGo').addEventListener('click', function () {
        document.getElementById('printArea').innerHTML = html;
        window.print();
      });
    });
  }

  /* ───────────────────────── PLAYER (연속재생) ───────────────────────── */
  var PL = { date: null, songs: [], idx: 0, playing: false, time: 0, dur: 0, state: -1, rate: 1, iframe: null, pendingPlay: false, msgTimer: null, loop: false, loopSec: '' };

  function playerYtCmd(func, args) {
    var wrap = document.getElementById('playerFrame');
    if (!wrap) return;
    var f = wrap.querySelector('iframe');
    if (!f || !f.contentWindow) return;
    try { f.contentWindow.postMessage(JSON.stringify({ event: 'command', func: func, args: args || [] }), '*'); } catch (e) {}
  }
  function playerCurrent() { return PL.songs[PL.idx] || null; }

  function openPlayer() {
    var date = getDateKey();
    var all = getSongs(date);
    var withYt = all.filter(function (s) { return !!ytId(s.yt); });
    if (!withYt.length) {
      toast('유튜브 링크가 있는 곡이 없어요 — 곡 카드를 눌러 유튜브 링크를 넣어 주세요');
      return;
    }
    PL.date = date; PL.songs = withYt; PL.idx = 0; PL.playing = false; PL.time = 0; PL.dur = 0; PL.state = -1; PL.rate = 1; PL.pendingPlay = false; PL.loop = false; PL.loopSec = '';
    document.getElementById('player').hidden = false;
    document.documentElement.classList.add('player-open');
    renderPlayer();
  }
  function closePlayer() {
    var wrap = document.getElementById('playerFrame');
    if (wrap) wrap.innerHTML = '';
    PL.playing = false; PL.iframe = null;
    document.getElementById('player').hidden = true;
    document.documentElement.classList.remove('player-open');
  }

  function plSectionsWithTime(s) {
    var out = [];
    (s && s.form ? s.form : []).forEach(function (f) {
      if (s.sections && s.sections[f] != null) out.push([f, Number(s.sections[f])]);
    });
    out.sort(function (a, b) { return a[1] - b[1]; });
    return out;
  }
  function plLoopRange() {
    var s = playerCurrent(); if (!s) return null;
    var list = plSectionsWithTime(s);
    if (!list.length) return null;
    var pick = null;
    for (var i = 0; i < list.length; i++) if (list[i][0] === PL.loopSec) pick = list[i];
    if (!pick) pick = list[0];
    var start = pick[1], end = 0;
    for (var j = 0; j < list.length; j++) if (list[j][1] > start && (!end || list[j][1] < end)) end = list[j][1];
    if (!end) end = (PL.dur && PL.dur > start + 5) ? PL.dur : start + 40;
    return { sec: pick[0], start: start, end: end };
  }
  function plLoopLabel() {
    var r = plLoopRange();
    if (!r) return '송폼 구간 시간을 먼저 저장해 주세요';
    return r.sec + ' 구간 · ' + fmtSec(r.start) + ' ~ ' + fmtSec(r.end) + ' 반복';
  }

  function renderPlayer() {
    var body = document.getElementById('playerBody');
    var s = playerCurrent();
    if (!s) return;
    var date = PL.date;
    var vid = ytId(s.yt);
    var secs = s.form || [];
    var secChips = secs.map(function (f) {
      var t = s.sections && s.sections[f] != null ? s.sections[f] : null;
      return '<button type="button" class="psec' + (t != null ? ' set' : '') + '" data-act="pl-sec" data-sec="' + esc(f) + '">' + esc(f) + '<small>' + (t != null ? fmtSec(t) : '—') + '</small></button>';
    }).join('');
    var secOpts = secs.map(function (f) { return '<option value="' + esc(f) + '">' + esc(f) + '</option>'; }).join('');
    var timed = plSectionsWithTime(s);
    var loopOpts = timed.map(function (x) { return '<option value="' + esc(x[0]) + '"' + (PL.loopSec === x[0] ? ' selected' : '') + '>' + esc(x[0]) + ' (' + fmtSec(x[1]) + '~)</option>'; }).join('');
    var queue = PL.songs.map(function (q, i) {
      return '<button type="button" class="pq' + (i === PL.idx ? ' on' : '') + '" data-act="pl-jump" data-idx="' + i + '"><span>' + (i + 1) + '</span><b>' + esc(q.title) + '</b>' + (q.key ? '<em>Key ' + esc(q.key) + '</em>' : '') + '</button>';
    }).join('');
    var speeds = [0.75, 1, 1.25, 1.5].map(function (r) {
      return '<button type="button" class="spd' + (PL.rate === r ? ' on' : '') + '" data-act="pl-speed" data-rate="' + r + '">' + r + '×</button>';
    }).join('');

    document.getElementById('playerTitle').textContent = s.title || '연속재생';
    document.getElementById('playerCount').textContent = (PL.idx + 1) + ' / ' + PL.songs.length;

    body.innerHTML = '' +
      '<div class="player-stage">' +
        '<div class="player-frame" id="playerFrame">' +
          (vid ? '<iframe id="ytFrame" src="https://www.youtube.com/embed/' + vid + '?enablejsapi=1&playsinline=1&rel=0&modestbranding=1&origin=' + encodeURIComponent(location.origin) + '" title="' + esc(s.title) + ' YouTube" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>' : '<div class="pf-empty">유튜브 링크가 없어요</div>') +
        '</div>' +
        '<div class="player-info">' +
          '<div class="pi-title">' + esc(s.title) + '</div>' +
          '<div class="pi-meta">' + (s.key ? '연습키 ' + esc(s.key) + ' · ' : '') + (s.bpm ? '♩' + esc(s.bpm) : '') + (Number(s.capo) > 0 ? ' · 카포 ' + esc(s.capo) : '') + ' · ' + fmtSec(PL.time) + ' / ' + (PL.dur ? fmtSec(PL.dur) : '--:--') + '</div>' +
        '</div>' +
      '</div>' +
      '<div class="player-ctrl">' +
        '<button class="pbtn" type="button" data-act="pl-prev" aria-label="이전 곡">‹</button>' +
        '<button class="pbtn main" type="button" data-act="pl-toggle" id="plToggle">' + (PL.playing ? '⏸ 일시정지' : '▶ 재생') + '</button>' +
        '<button class="pbtn" type="button" data-act="pl-next" aria-label="다음 곡">›</button>' +
      '</div>' +
      '<div class="player-speed"><span>재생 속도</span>' + speeds + '</div>' +
      '<div class="player-sec">' +
        '<div class="ps-h"><b>송폼 구간 점프</b><span class="tiny muted">누르면 그 구간으로 이동</span></div>' +
        '<div class="psecs">' + (secChips || '<span class="tiny muted">송폼이 아직 없어요 — 곡 상세에서 켜 주세요</span>') + '</div>' +
        (secs.length ? '<div class="ps-set"><select id="plSecSel">' + secOpts + '</select><button class="btn sm gold" type="button" data-act="pl-mark">지금 위치 저장</button></div>' : '') +
        '<div class="ps-loop">' +
          '<div class="ps-h"><b>구간 반복</b><span class="tiny muted" id="plLoopInfo">' + esc(PL.loop ? plLoopLabel() : '저장한 송폼 시간 사이를 반복해요') + '</span></div>' +
          '<div class="ploop-row">' +
            (timed.length ? '<select id="plLoopSel">' + loopOpts + '</select>' : '') +
            '<button type="button" class="tog' + (PL.loop ? ' on' : '') + '" id="plLoop" data-act="pl-loop">반복 ' + (PL.loop ? 'ON' : 'OFF') + '</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="player-note">영상 재생은 인터넷이 필요해요. 재생이 안 되면 「유튜브에서 열기」를 눌러 주세요.</div>' +
      '<a class="btn ghost block" id="plOpenYt" href="https://www.youtube.com/watch?v=' + vid + '" target="_blank" rel="noopener">유튜브에서 열기</a>' +
      '<div class="player-queue-h">이번 콘티 <em>' + PL.songs.length + '곡 · YouTube 링크 있는 곡</em></div>' +
      '<div class="player-queue">' + queue + '</div>';

    bindPlayerFrame();
  }

  function bindPlayerFrame() {
    var f = document.getElementById('ytFrame');
    if (!f) return;
    PL.iframe = f;
    f.addEventListener('load', function () {
      try { f.contentWindow.postMessage(JSON.stringify({ event: 'listening', id: 'rejoiceplayer', channel: 'widget' }), '*'); } catch (e) {}
      setTimeout(function () {
        playerYtCmd('setPlaybackRate', [PL.rate]);
        if (PL.pendingPlay) { playerYtCmd('playVideo', []); PL.pendingPlay = false; }
      }, 500);
    });
  }

  function plSwitchTo(idx, autoplay) {
    if (idx < 0 || idx >= PL.songs.length) return;
    PL.idx = idx; PL.playing = false; PL.time = 0; PL.dur = 0; PL.state = -1; PL.pendingPlay = !!autoplay;
    renderPlayer();
  }
  function plMarkSection() {
    var s = playerCurrent(); if (!s) return;
    var sel = document.getElementById('plSecSel');
    if (!sel) return;
    var sec = sel.value;
    s.sections = s.sections || {};
    s.sections[sec] = Math.round(PL.time);
    lsSet(K.songs, LS.songs);
    renderPlayer();
    toast(sec + ' 구간을 ' + fmtSec(PL.time) + '에 저장했어요');
  }

  window.addEventListener('message', function (e) {
    if (e.origin !== 'https://www.youtube.com') return;
    var txt = e.data;
    if (typeof txt !== 'string') return;
    var m;
    try { m = JSON.parse(txt); } catch (err) { return; }
    if (!m || !m.info) return;
    var info = m.info;
    if (typeof info.currentTime === 'number') PL.time = info.currentTime;
    if (typeof info.duration === 'number' && info.duration > 0) PL.dur = info.duration;
    if (typeof info.playbackRate === 'number' && info.playbackRate) PL.rate = info.playbackRate;
    if (typeof info.playerState === 'number') {
      var st = info.playerState;
      var was = PL.state; PL.state = st;
      var isPlaying = st === 1;
      if (isPlaying !== PL.playing) {
        PL.playing = isPlaying;
        var btn = document.getElementById('plToggle');
        if (btn) btn.textContent = isPlaying ? '⏸ 일시정지' : '▶ 재생';
      }
      var meta = document.querySelector('.pi-meta');
      if (meta) {
        var s = playerCurrent();
        meta.textContent = (s && s.key ? '연습키 ' + s.key + ' · ' : '') + (s && s.bpm ? '♩' + s.bpm : '') + (s && Number(s.capo) > 0 ? ' · 카포 ' + s.capo : '') + ' · ' + fmtSec(PL.time) + ' / ' + (PL.dur ? fmtSec(PL.dur) : '--:--');
      }
      if (st === 0 && was !== 0 && PL.idx < PL.songs.length - 1) {
        plSwitchTo(PL.idx + 1, true);
      }
    }
  });
  setInterval(function () {
    if (document.getElementById('player').hidden) return;
    var meta = document.querySelector('.pi-meta');
    var s = playerCurrent();
    if (meta && s) meta.textContent = (s.key ? '연습키 ' + s.key + ' · ' : '') + (s.bpm ? '♩' + s.bpm : '') + (Number(s.capo) > 0 ? ' · 카포 ' + s.capo : '') + ' · ' + fmtSec(PL.time) + ' / ' + (PL.dur ? fmtSec(PL.dur) : '--:--');
    if (PL.loop && PL.playing) {
      var r = plLoopRange();
      if (r && PL.time >= r.end - 0.25) {
        playerYtCmd('seekTo', [r.start, true]);
        playerYtCmd('playVideo', []);
      }
    }
  }, 1000);

  /* ───────────────────────── SCHEDULE (일정 · v3.5 월간 달력 전체 화면) ───────────────────────── */
  function updateScheduleHead() {
    var t = document.getElementById('subTitle');
    var r = document.getElementById('subRight');
    if (t) t.textContent = '2027 일정';
    if (r) r.textContent = isExec() ? '임원 달력' : '팀원 달력';
  }
  function openSchedule() {
    UI.subPage = 'schedule';
    document.getElementById('subpage').hidden = false;
    renderSchedule();
  }
  function closeSub() { document.getElementById('subpage').hidden = true; UI.subPage = null; }

  function renderSchedule() {
    var host = document.getElementById('subBody');
    if (!host) return;
    updateScheduleHead();
    host.innerHTML = '<div class="pad" style="padding-top:14px">' + calendarBlockHtml() + '</div>';
    ensureSheetsLoad();
  }

  /* ───────────────────────── LIBRARY · 악보 자료실 (v3.7 — 악보만!) ───────────────────────── */
  function fmtSheetDate(iso) {
    var d = iso ? new Date(iso) : null;
    if (!d || isNaN(d.getTime())) return '';
    return (d.getMonth() + 1) + '.' + String(d.getDate()).padStart(2, '0');
  }
  function sheetKindLabel(t) { return t === 'pdf' ? 'PDF' : (t === 'link' ? '링크' : '이미지'); }
  function sheetThumbHtml(r) {
    if (r.file_type === 'image') {
      var u = RC().sheetUrl ? RC().sheetUrl(r.file_path) : '';
      if (u) return '<span class="sh-thumb"><img src="' + esc(u) + '" alt="" loading="lazy"></span>';
      return '<span class="sh-thumb"><span class="sh-thumb-ic">이미지</span></span>';
    }
    if (r.file_type === 'pdf') return '<span class="sh-thumb"><span class="sh-thumb-ic pdf">PDF</span></span>';
    return '<span class="sh-thumb"><span class="sh-thumb-ic link">🔗</span></span>';
  }
  function sheetCardHtml(r) {
    var isE = isExec();
    var meta = [];
    if (r.song_key) meta.push('<span class="pill p-navy">Key ' + esc(r.song_key) + '</span>');
    meta.push('<span class="pill ' + (r.file_type === 'pdf' ? 'p-out' : (r.file_type === 'link' ? 'p-soft' : 'p-gold')) + '">' + sheetKindLabel(r.file_type) + '</span>');
    return '<div class="sheet-item" data-act="sheet-view" data-id="' + esc(r.id) + '" role="button" tabindex="0">' +
      sheetThumbHtml(r) +
      '<div class="sh-main">' +
        '<div class="sh-title">' + esc(r.title) + '</div>' +
        '<div class="sh-meta">' + meta.join('') + '</div>' +
        (r.note ? '<div class="sh-note">' + esc(r.note) + '</div>' : '') +
        '<div class="sh-by">' + (r.author_name ? esc(r.author_name) : '팀') + (fmtSheetDate(r.created_at) ? ' · ' + fmtSheetDate(r.created_at) : '') + '</div>' +
      '</div>' +
      (isE ? '<button class="mini-btn sh-del" type="button" data-act="sheet-del" data-id="' + esc(r.id) + '" aria-label="악보 삭제">' + ICON.trash + '</button>' : '') +
    '</div>';
  }
  function sheetListHtml() {
    var c = RC();
    var all = c.sheets();
    var q = String(UI.sheetQ || '').trim().toLowerCase();
    var list = all.filter(function (r) {
      if (!q) return true;
      var hay = [r.title || '', r.song_key ? 'key ' + r.song_key : '', r.song_key || '', r.note || '', r.file_name || ''].join(' ').toLowerCase();
      return hay.indexOf(q) >= 0;
    });
    if (!list.length) {
      return '<div class="empty-note">' + (q ? '검색 결과가 없어요.' : '아직 올라온 악보가 없어요. 팀장·임원이 + 악보 올리기로 추가할 수 있어요.') + '</div>';
    }
    return list.map(sheetCardHtml).join('');
  }
  function libraryHtml() {
    if (!loggedIn()) {
      return '<div class="pad" style="padding-top:14px">' + loginNoticeHtml('로그인하면 악보 자료실이 열려요', '팀 악보(이미지 · PDF)는 로그인한 팀원만 볼 수 있어요.<br>팀장·임원은 악보를 올리고 지울 수 있어요.') + '</div>';
    }
    if (!cloudOn()) {
      return '<div class="pad" style="padding-top:14px"><div class="card" style="padding:16px"><span class="small muted">악보 자료실을 불러오는 중…</span></div></div>';
    }
    var c = RC();
    if (c.resolveSheetUrls) c.resolveSheetUrls();
    var all = c.sheets();
    var isE = isExec();
    return '<div class="pad" style="padding-top:14px">' +
      '<div class="sh" style="margin-top:4px"><div><div class="sh-k">SHEET MUSIC · 자료실</div><div class="sh-t">악보 자료실</div></div><div class="sh-r">악보 ' + all.length + '개</div></div>' +
      '<p class="lead">예배에 쓰는 <b>악보만</b> 모아 둔 자료실이에요. 곡명 · Key로 찾고, 누르면 크게 볼 수 있어요.</p>' +
      '<div class="sch-search"><input id="sheetSearch" type="search" placeholder="곡명 · Key 검색" maxlength="40" value="' + esc(UI.sheetQ || '') + '" enterkeyhint="search" autocomplete="off"></div>' +
      (isE ? '<button class="btn gold block" type="button" data-act="sheet-add" style="margin-top:10px">+ 악보 올리기</button>' : '<div class="tiny muted" style="margin-top:10px">악보 업로드 · 삭제는 팀장·임원만 할 수 있어요</div>') +
      '<div class="sheet-list" id="sheetList" style="margin-top:12px">' + sheetListHtml() + '</div>' +
    '</div>';
  }

  function openLibrary() {
    document.getElementById('subTitle').textContent = '악보 자료실';
    document.getElementById('subRight').textContent = (loggedIn() && cloudOn()) ? ('악보 ' + RC().sheets().length + '개') : '악보 전용';
    document.getElementById('subpage').hidden = false;
    document.getElementById('subBody').innerHTML = libraryHtml();
    UI.subPage = 'library';
    if (cloudOn() && RC().resolveSheetUrls) RC().resolveSheetUrls();
  }
  function renderLibrary() {
    var sub = document.getElementById('subpage');
    if (UI.subPage === 'library' && !sub.hidden) {
      var ae = document.activeElement;
      if (ae && ae.id === 'sheetSearch') {
        var sl = document.getElementById('sheetList');
        if (sl) sl.innerHTML = sheetListHtml();
        return;
      }
      document.getElementById('subRight').textContent = (loggedIn() && cloudOn()) ? ('악보 ' + RC().sheets().length + '개') : '악보 전용';
      document.getElementById('subBody').innerHTML = libraryHtml();
      return;
    }
  }

  /* ── 악보 크게 보기 (전체화면 뷰어 · 이미지 확대 / PDF 새 탭·다운로드) ── */
  var VIEW_ZOOMS = [1, 1.6, 2.2];
  var viewZoomIdx = 0;
  function closeSheetViewer() {
    var v = document.getElementById('sheetViewer');
    if (!v || v.hidden) return;
    v.hidden = true;
    document.getElementById('viewerBody').innerHTML = '';
  }
  function setViewerZoom(idx) {
    var img = document.getElementById('viewerImg');
    if (!img) return;
    viewZoomIdx = Math.max(0, Math.min(VIEW_ZOOMS.length - 1, idx));
    img.style.width = Math.round(VIEW_ZOOMS[viewZoomIdx] * 100) + '%';
    img.dataset.zoom = String(VIEW_ZOOMS[viewZoomIdx]);
    var zb = document.getElementById('viewerZoom');
    if (zb) zb.textContent = viewZoomIdx === 0 ? '확대' : (VIEW_ZOOMS[viewZoomIdx] + '× 원래대로');
  }
  function openSheetRow(row) {
    if (!row) { toast('악보를 찾을 수 없어요'); return; }
    if (row.file_type === 'link') {
      if (!/^https?:\/\//i.test(row.file_url || '')) { toast('링크가 비어 있어요'); return; }
      window.open(row.file_url, '_blank', 'noopener');
      return;
    }
    function paint() {
      var url = RC().sheetUrl(row.file_path);
      if (!url) { toast('악보를 여는 데 실패했어요 — 잠시 뒤 다시 시도해 주세요'); return; }
      var html;
      if (row.file_type === 'pdf') {
        var dl = url + (url.indexOf('?') >= 0 ? '&' : '?') + 'download=' + encodeURIComponent(row.file_name || (row.title + '.pdf'));
        html = '<div class="viewer-pdf"><span class="sh-thumb-ic pdf big">PDF</span>' +
          '<div class="viewer-pdf-name">' + esc(row.file_name || row.title) + '</div>' +
          '<div class="viewer-pdf-acts">' +
            '<a class="btn gold block" href="' + esc(url) + '" target="_blank" rel="noopener">PDF 새 탭에서 열기</a>' +
            '<a class="btn ghost block" href="' + esc(dl) + '" target="_blank" rel="noopener">' + ICON.download + 'PDF 다운로드</a>' +
          '</div></div>';
      } else {
        html = '<div class="viewer-scroll" id="viewerScroll"><img class="viewer-img" id="viewerImg" src="' + esc(url) + '" alt="' + esc(row.title) + ' 악보" data-zoom="1" style="width:100%"></div>';
      }
      document.getElementById('viewerTitle').textContent = row.title;
      document.getElementById('viewerMeta').textContent = [row.song_key ? 'Key ' + row.song_key : '', row.note || '', fmtSheetDate(row.created_at)].filter(Boolean).join(' · ');
      document.getElementById('viewerBody').innerHTML = html;
      var zb = document.getElementById('viewerZoom');
      zb.hidden = row.file_type === 'pdf';
      viewZoomIdx = 0;
      zb.textContent = '확대';
      document.getElementById('sheetViewer').hidden = false;
    }
    if (RC().prepareSheetUrl) {
      RC().prepareSheetUrl(row.file_path).then(function (u) {
        if (!u) { toast('악보를 여는 데 실패했어요 — 잠시 뒤 다시 시도해 주세요'); return; }
        paint();
      }, function () { toast('악보를 여는 데 실패했어요 — 잠시 뒤 다시 시도해 주세요'); });
    } else paint();
  }

  /* ── 악보 올리기 시트 (팀장·임원만 · 이미지/PDF 파일 또는 외부 링크) ── */
  function openSheetAddSheet() {
    if (!isExec()) { toast('악보는 팀장·임원만 올릴 수 있어요'); return; }
    if (!cloudOn()) { toast('악보 서버에 연결되면 올릴 수 있어요'); return; }
    var html = '' +
      '<label class="field-lbl" for="shTitle">곡명</label>' +
      '<input class="sheet-inp" id="shTitle" type="text" maxlength="120" placeholder="예: 나는 예배자입니다">' +
      '<div class="two-col">' +
        '<div><label class="field-lbl" for="shKey">Key (선택)</label><input class="sheet-inp" id="shKey" type="text" maxlength="12" placeholder="예: G · A · Bb"></div>' +
        '<div><label class="field-lbl" for="shNote">한 줄 메모 (선택)</label><input class="sheet-inp" id="shNote" type="text" maxlength="120" placeholder="예: 후렴 1키 업"></div>' +
      '</div>' +
      '<label class="field-lbl">올릴 방법</label>' +
      '<div class="seg sh-src" role="tablist">' +
        '<button type="button" class="on" id="shSrcFile" data-src="file">파일 올리기</button>' +
        '<button type="button" id="shSrcLink" data-src="link">외부 링크</button>' +
      '</div>' +
      '<div id="shFileBox">' +
        '<input id="shFile" type="file" accept="image/png,image/jpeg,image/webp,application/pdf" hidden>' +
        '<button class="sh-pick" type="button" id="shPick"><span class="sh-pick-ic" aria-hidden="true">＋</span><b>이미지 또는 PDF 고르기</b><small>JPG · PNG · WebP · PDF · 최대 20MB</small></button>' +
        '<div class="sh-picked" id="shPicked" hidden></div>' +
      '</div>' +
      '<div id="shLinkBox" hidden>' +
        '<label class="field-lbl" for="shUrl">악보 링크</label>' +
        '<input class="sheet-inp" id="shUrl" type="url" inputmode="url" placeholder="https://drive.google.com/...">' +
        '<p class="tiny muted" style="margin:6px 2px 0">팀 드라이브 · 유튜브 등 외부 악보 주소를 넣어요.</p>' +
      '</div>' +
      '<div class="sheet-acts"><button class="btn ghost" type="button" id="shCancel">취소</button><button class="btn gold" type="button" id="shGo">올리기</button></div>' +
      '<p class="tiny muted" style="margin-top:8px;text-align:center">올리면 로그인한 팀원 모두에게 바로 보여요 · 악보는 팀장·임원만 올리고 지울 수 있어요</p>';
    openSheet('악보 올리기', html, function (body) {
      var srcMode = 'file';
      var picked = null;
      var segBtns = body.querySelectorAll('.sh-src button');
      for (var i = 0; i < segBtns.length; i++) segBtns[i].addEventListener('click', function () {
        srcMode = this.dataset.src;
        for (var j = 0; j < segBtns.length; j++) segBtns[j].classList.toggle('on', segBtns[j] === this);
        body.querySelector('#shFileBox').hidden = srcMode !== 'file';
        body.querySelector('#shLinkBox').hidden = srcMode !== 'link';
      });
      var fileInp = body.querySelector('#shFile');
      body.querySelector('#shPick').addEventListener('click', function () { fileInp.value = ''; fileInp.click(); });
      fileInp.addEventListener('change', function () {
        var f = fileInp.files && fileInp.files[0];
        if (!f) { picked = null; return; }
        if (['image/png', 'image/jpeg', 'image/webp', 'application/pdf'].indexOf(f.type) < 0) {
          toast('이미지(JPG·PNG·WebP) 또는 PDF만 올릴 수 있어요'); picked = null; fileInp.value = ''; return;
        }
        if (f.size > 20 * 1024 * 1024) { toast('파일은 20MB까지 올릴 수 있어요'); picked = null; fileInp.value = ''; return; }
        picked = f;
        var pk = body.querySelector('#shPicked');
        pk.hidden = false;
        pk.innerHTML = '<b>' + esc(f.name) + '</b><span>' + (f.type === 'application/pdf' ? 'PDF' : '이미지') + ' · ' + (Math.round(f.size / 1024 / 1024 * 10) / 10) + 'MB</span>';
        var ti = body.querySelector('#shTitle');
        if (!ti.value.trim()) ti.value = String(f.name || '').replace(/\.[^.]+$/, '');
      });
      body.querySelector('#shCancel').addEventListener('click', closeSheet);
      var goBtn = body.querySelector('#shGo');
      goBtn.addEventListener('click', function () {
        var title = body.querySelector('#shTitle').value.trim();
        if (!title) { toast('곡명을 적어 주세요'); body.querySelector('#shTitle').focus(); return; }
        var meta = { title: title, song_key: body.querySelector('#shKey').value.trim(), note: body.querySelector('#shNote').value.trim() };
        if (srcMode === 'file') {
          if (!picked) { toast('올릴 이미지나 PDF를 골라 주세요'); return; }
          goBtn.disabled = true; goBtn.textContent = '올리는 중…';
          RC().uploadSheet(picked, meta).then(function (row) {
            if (!row) { goBtn.disabled = false; goBtn.textContent = '올리기'; cloudErr(); return; }
            closeSheet(); cloudErr(); toast('악보를 올렸어요 — 팀원 화면에도 바로 보여요');
            renderLibrary();
          });
        } else {
          meta.file_url = body.querySelector('#shUrl').value.trim();
          if (!/^https?:\/\//i.test(meta.file_url)) { toast('https://로 시작하는 링크를 넣어 주세요'); return; }
          goBtn.disabled = true; goBtn.textContent = '올리는 중…';
          RC().addSheetLink(meta).then(function (row) {
            if (!row) { goBtn.disabled = false; goBtn.textContent = '올리기'; cloudErr(); return; }
            closeSheet(); cloudErr(); toast('악보 링크를 올렸어요');
            renderLibrary();
          });
        }
      });
    });
  }

  /* ── 콘티 정보 시트 (새 콘티 만들기 · 수정) ── */
  var CONTI_TAGS = ['금요모임', '주일예배', '수요예배', '특별예배'];
  function openContiInfoSheet(mode) {
    if (!isExec()) { toast('콘티는 팀장·임원만 만들고 고칠 수 있어요'); return; }
    if (!cloudOn()) { toast('콘티 서버에 연결되면 만들 수 있어요'); return; }
    var isNew = mode !== 'edit';
    var date = isNew ? nextFridayStr() : getDateKey();
    var cf = isNew ? null : RC().contiFor(date);
    if (!isNew && !cf) { toast('콘티를 찾을 수 없어요'); return; }
    var tag0 = isNew ? '금요모임' : (cf.service_tag || '금요모임');
    var tagChips = CONTI_TAGS.map(function (t) {
      return '<button type="button" class="fchip ct-tag' + (tag0 === t ? ' on' : '') + '" data-tag="' + t + '">' + t + '</button>';
    }).join('');
    var html = '' +
      (isNew ? '<label class="field-lbl" for="ctDate">예배 날짜</label><input class="sheet-inp" id="ctDate" type="date" value="' + esc(date) + '">' : '<div class="tiny muted" style="margin-bottom:4px">날짜 · ' + esc(date.replace(/-/g, '.')) + ' (' + WD[parseYmd(date).getDay()] + ')</div>') +
      '<label class="field-lbl" for="ctTag">예배 구분</label>' +
      '<div class="fchips" id="ctTags">' + tagChips + '</div>' +
      '<input class="sheet-inp" id="ctTag" type="text" maxlength="20" value="' + esc(tag0) + '" placeholder="예: 금요모임 · 주일예배" style="margin-top:6px">' +
      '<label class="field-lbl" for="ctTitle">콘티 제목</label>' +
      '<input class="sheet-inp" id="ctTitle" type="text" maxlength="60" value="' + esc(cf ? (cf.title && cf.title !== cf.service_tag ? cf.title : '') : '') + '" placeholder="비우면 「날짜 + 예배 구분」으로 자동 표시">' +
      '<label class="field-lbl" for="ctSub">한 줄 설명 (선택)</label>' +
      '<input class="sheet-inp" id="ctSub" type="text" maxlength="120" value="' + esc(cf ? cf.subtitle : '') + '" placeholder="예: 올해 첫 예배 — 감사와 소망의 찬양">' +
      '<label class="field-lbl" for="ctEm">전체 강조사항 (선택)</label>' +
      '<textarea id="ctEm" rows="3" maxlength="400" placeholder="예배 전체에서 꼭 기억할 점 · 곡 사이 전환 멘트">' + esc(cf ? cf.emphasis : '') + '</textarea>' +
      '<div class="sheet-acts"><button class="btn ghost" type="button" id="ctCancel">취소</button><button class="btn gold" type="button" id="ctSave">' + (isNew ? '콘티 만들기' : '저장') + '</button></div>';
    openSheet(isNew ? '새 콘티 만들기' : '콘티 수정', html, function (body) {
      body.querySelectorAll('#ctTags .ct-tag').forEach(function (b) {
        b.addEventListener('click', function () {
          body.querySelector('#ctTag').value = b.dataset.tag;
          body.querySelectorAll('#ctTags .ct-tag').forEach(function (x) { x.classList.toggle('on', x === b); });
        });
      });
      body.querySelector('#ctCancel').addEventListener('click', closeSheet);
      body.querySelector('#ctSave').addEventListener('click', function () {
        var nd = isNew ? body.querySelector('#ctDate').value : date;
        if (!nd) { toast('날짜를 골라 주세요'); return; }
        var tag = body.querySelector('#ctTag').value.trim() || '금요모임';
        var payload = {
          title: body.querySelector('#ctTitle').value.trim(),
          service_tag: tag,
          subtitle: body.querySelector('#ctSub').value.trim(),
          emphasis: body.querySelector('#ctEm').value.trim()
        };
        var btn = this;
        btn.disabled = true; btn.textContent = '저장 중…';
        var pro;
        if (isNew) { payload.date = nd; payload.order = CONTI_TEMPLATE.map(function (t) { return { id: uid(), text: t, done: false }; }); pro = RC().createConti(payload); }
        else pro = RC().updateContiInfo(date, payload);
        pro.then(function (ok) {
          btn.disabled = false; btn.textContent = isNew ? '콘티 만들기' : '저장';
          if (!ok) { cloudErr(); return; }
          cloudErr(); closeSheet();
          UI.contiDate = nd; UI.contiView = 'detail';
          renderConti(); window.scrollTo(0, 0);
          toast(isNew ? '콘티를 만들었어요 — 팀원 화면에도 바로 보여요' : '콘티 정보를 저장했어요');
        });
      });
    });
  }

  function openContiDupSheet() {
    if (!isExec()) { toast('콘티는 팀장·임원만 복제할 수 있어요'); return; }
    var date = getDateKey();
    var cf = RC().contiFor(date);
    if (!cf) return;
    var def = addDaysStr(date, 7);
    var html = '<p class="small" style="color:var(--ink-2);font-weight:500;line-height:1.55;margin:0 0 4px">「' + esc(contiDisplayTitle(date, cf)) + '」의 곡 목록과 콘티 정보를 새 날짜로 복사해요.<br>연습 체크 · 의견은 복사하지 않아요.</p>' +
      '<label class="field-lbl" for="dupDate">새 예배 날짜</label><input class="sheet-inp" id="dupDate" type="date" value="' + esc(def) + '">' +
      '<div class="sheet-acts"><button class="btn ghost" type="button" id="dupCancel">취소</button><button class="btn gold" type="button" id="dupGo">복제</button></div>';
    openSheet('콘티 복제', html, function (body) {
      body.querySelector('#dupCancel').addEventListener('click', closeSheet);
      body.querySelector('#dupGo').addEventListener('click', function () {
        var nd = body.querySelector('#dupDate').value;
        if (!nd) { toast('새 날짜를 골라 주세요'); return; }
        var btn = this;
        btn.disabled = true; btn.textContent = '복제 중…';
        RC().duplicateConti(date, nd).then(function (ok) {
          btn.disabled = false; btn.textContent = '복제';
          if (!ok) { cloudErr(); return; }
          cloudErr(); closeSheet();
          UI.contiDate = nd; UI.contiView = 'detail'; renderConti(); window.scrollTo(0, 0);
          toast('콘티를 복제했어요 — ' + nd.replace(/-/g, '.'));
        });
      });
    });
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

  /* ── 임원 관리: 임원 노트 ── */
  function execDocsHtml() {
    var docs = (RC().D.execDocs || []);
    var list = docs.length ? docs.map(function (d) {
      return '<div class="edoc">' +
        '<div class="edoc-top"><b>' + esc(d.title || '제목 없음') + '</b>' +
          '<span class="tiny muted">' + esc(String(d.updated_at || '').slice(0, 10)) + '</span></div>' +
        (d.body ? '<div class="edoc-body">' + esc(d.body) + '</div>' : '') +
        '<div class="edoc-acts"><button class="mini-btn" type="button" data-act="edoc-del" data-id="' + esc(d.id) + '" aria-label="삭제">' + ICON.trash + '</button></div>' +
      '</div>';
    }).join('') : '<div class="empty-note">임원 전용 회의록·메모가 없어요. 「+ 임원 노트」로 추가해 보세요.</div>';
    return list + '<button class="btn sm gold" type="button" data-act="edoc-add" style="margin-top:10px">+ 임원 노트 추가</button>';
  }

  /* ── v3.8: 식비 지출 장부 → 구글 드라이브 시트 연동 ── */
  function budgetStamp(iso) {
    var d = iso ? new Date(iso) : null;
    if (!d || isNaN(d.getTime())) return '';
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()) + ' ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes());
  }
  /* 시트 「지출 내역」 5행부터 차례대로 쌓이도록 날짜 오름차순(같은 날은 등록 순) */
  function budgetRows() {
    return (RC().D.budget || []).slice().sort(function (a, b) {
      var da = String(a.item_date || ''), db = String(b.item_date || '');
      if (da !== db) return da < db ? -1 : 1;
      return String(a.created_at || '').localeCompare(String(b.created_at || ''));
    }).map(function (b) {
      return [
        String(b.item_date || ''),
        String(b.category || '기타'),
        String(b.title || ''),
        String(Math.round(Number(b.amount) || 0)),
        String(b.memo || ''),
        budgetStamp(b.created_at)
      ];
    });
  }
  function budgetCsvCell(v) {
    var s = String(v == null ? '' : v);
    return /[",\r\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  }
  function budgetCsvText() {
    var lines = [['날짜', '분류', '내용', '금액(원)', '메모', '등록일시'].join(',')];
    budgetRows().forEach(function (r) { lines.push(r.map(budgetCsvCell).join(',')); });
    return lines.join('\r\n') + '\r\n';
  }
  function budgetTsvText() {
    return budgetRows().map(function (r) {
      return r.map(function (v) { return String(v).replace(/[\t\r\n]+/g, ' '); }).join('\t');
    }).join('\n');
  }
  function budgetHookUrl() { return String(LS.settings.budgetHook || '').trim(); }
  /* 자동 업로드(선택): Apps Script 웹 앱 주소가 저장돼 있으면 지출 등록 직후 한 줄 POST (응답은 읽지 않음) */
  function budgetAutoPush(item) {
    var url = budgetHookUrl();
    if (!url || !/^https:\/\/script\.google\.com\//i.test(url)) return;
    try {
      fetch(url, {
        method: 'POST', mode: 'no-cors', keepalive: true,
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ item_date: item.item_date, category: item.category, title: item.title, amount: item.amount, memo: item.memo || '' })
      }).catch(function () {});
    } catch (e) {}
  }

  /* ── 임원 관리: 식비 예산(장부) ── */
  function budgetHtml() {
    var items = (RC().D.budget || []);
    var total = items.reduce(function (a, b) { return a + (Number(b.amount) || 0); }, 0);
    var list = items.length ? items.map(function (b) {
      return '<div class="brow">' +
        '<div class="brow-main"><span class="tiny muted">' + esc(b.item_date || '') + '</span> <span class="pill p-gold">' + esc(b.category || '기타') + '</span> <b>' + esc(b.title || '') + '</b>' +
          (b.memo ? ' <span class="tiny muted">' + esc(b.memo) + '</span>' : '') + '</div>' +
        '<div class="brow-acts"><b class="bamount">' + num(b.amount || 0) + '원</b>' +
          '<button class="mini-btn" type="button" data-act="bitem-del" data-id="' + esc(b.id) + '" aria-label="삭제">' + ICON.trash + '</button></div>' +
      '</div>';
    }).join('') : '<div class="empty-note">기록된 지출이 없어요.</div>';
    var today = ymd(today0());
    var hookOn = !!budgetHookUrl();
    var driveBox = '<div class="budget-drive">' +
        '<div class="budget-drive-k">GOOGLE DRIVE · 예산·회비 폴더 · 리조이스 식비 지출 장부(2027)</div>' +
        '<div class="budget-drive-acts">' +
          '<button class="btn ghost sm" type="button" data-act="budget-csv">📥 CSV 내려받기</button>' +
          '<button class="btn ghost sm" type="button" data-act="budget-copy">📋 시트 복붙 복사</button>' +
          '<a class="btn gold sm block budget-drive-open" href="' + esc(BUDGET_SHEET_URL) + '" target="_blank" rel="noopener">↗ 드라이브 시트 열기</a>' +
        '</div>' +
        '<details class="acc budget-hook">' +
          '<summary><span><b>⚡ 자동 업로드 연결 (선택)</b><em>' + (hookOn ? '연결됨 · 지출 등록 시 시트에 자동 추가' : 'Apps Script 웹 앱 주소') + '</em></span><i></i></summary>' +
          '<div class="acc-body">' +
            '<div class="tiny muted" style="line-height:1.55;margin-bottom:7px">시트 → 확장 프로그램 → Apps Script에 「식비장부_드라이브_자동연동_스크립트」 코드를 붙여넣고 웹 앱으로 배포한 뒤, 그 주소(…/exec)를 여기에 붙여넣으면 지출을 등록할 때마다 시트에 자동으로 한 줄씩 추가돼요.</div>' +
            '<input class="sheet-inp" id="budgetHook" type="url" inputmode="url" data-setting="budgetHook" placeholder="https://script.google.com/macros/s/…/exec" value="' + esc(budgetHookUrl()) + '">' +
          '</div>' +
        '</details>' +
      '</div>';
    return '<div class="row-between"><span class="small muted" style="font-weight:600">총 <b style="color:var(--navy)">' + num(total) + '원</b> · ' + items.length + '건</span></div>' +
      driveBox +
      '<div class="budget-form">' +
        '<div class="two-col">' +
          '<div><label class="field-lbl" for="biDate">날짜</label><input class="sheet-inp" id="biDate" type="date" value="' + today + '"></div>' +
          '<div><label class="field-lbl" for="biCat">분류</label><input class="sheet-inp" id="biCat" type="text" maxlength="12" value="금요 식비" placeholder="예: 금요 식비"></div>' +
        '</div>' +
        '<label class="field-lbl" for="biTitle">내용</label><input class="sheet-inp" id="biTitle" type="text" maxlength="60" placeholder="예: 1/15 새내기 MT 1주차">' +
        '<div class="two-col">' +
          '<div><label class="field-lbl" for="biAmount">금액(원)</label><input class="sheet-inp" id="biAmount" type="text" inputmode="numeric" placeholder="예: 83721"></div>' +
          '<div><label class="field-lbl" for="biMemo">메모</label><input class="sheet-inp" id="biMemo" type="text" maxlength="60" placeholder="선택"></div>' +
        '</div>' +
        '<button class="btn gold block" type="button" data-act="bitem-add" style="margin-top:10px">+ 지출 기록 추가</button>' +
      '</div>' +
      '<div class="bd-list">' + list + '</div>';
  }

  /* ── 임원 관리: 팀원별 연습 체크 현황 ── */
  function practiceStatusHtml() {
    var date = getDateKey();
    var songs = RC().songsFor(date);
    var profs = RC().D.profiles || [];
    var checks = RC().D.allChecks || [];
    var nameOf = {};
    profs.forEach(function (p) { nameOf[p.id] = p.display_name || '이름 없음'; });
    if (!songs.length) return '<div class="empty-note">' + fmtMD(date) + ' 콘티에 곡이 없어요.</div>';
    var html = songs.map(function (sg) {
      var done = checks.filter(function (c) { return c.song_id === sg.id && c.completed; });
      var chips = done.map(function (c) { return '<span class="pill p-ok">✓ ' + esc(nameOf[c.user_id] || '팀원') + '</span>'; }).join(' ');
      return '<div class="pstat"><div class="pstat-top"><b>' + esc(sg.title) + '</b><span class="tiny muted">' + done.length + '/' + profs.length + '명 완료</span></div>' +
        '<div class="pstat-chips">' + (chips || '<span class="tiny muted">아직 체크한 팀원이 없어요</span>') + '</div></div>';
    }).join('');
    return '<div class="tiny muted" style="margin-bottom:8px">' + fmtFull(date) + ' 콘티 기준 · 팀원 ' + profs.length + '명</div>' + html;
  }

  /* ── 팀원 관리: 팀장만 임원 승인/해제 · 임원은 목록 보기만 ── */
  function rolesHtml() {
    var profs = (RC().D.profiles || []).slice().sort(function (a, b) { return String(a.display_name || '').localeCompare(String(b.display_name || '')); });
    var leader = isLeader();
    var rows = profs.map(function (p) {
      var isL = p.role === 'leader';
      var isE = p.role === 'exec';
      var self = p.id === myUid();
      var pill = isL ? '<span class="pill p-gold">팀장</span>' : (isE ? '<span class="pill p-gold">임원</span>' : '<span class="pill p-navy">팀원</span>');
      var acts;
      if (isL) {
        acts = '<span class="chip on" style="pointer-events:none;opacity:.92">' + ICON.lock + ' 보호</span>';
      } else if (leader) {
        acts = '<button class="chip' + (isE ? ' on' : '') + '" type="button" data-act="role-toggle" data-uid="' + esc(p.id) + '" data-next="' + (isE ? 'member' : 'exec') + '">' + (isE ? '팀원으로' : '임원으로 승인') + '</button>';
      } else {
        acts = '<span class="tiny muted">' + (isE ? '임원' : '팀원') + '</span>';
      }
      return '<div class="role-row">' +
        '<div class="role-main"><b>' + esc(p.display_name || '이름 없음') + '</b>' + (p.part ? '<span class="tiny muted"> · ' + esc(p.part) + '</span>' : '') + (self ? ' <span class="pill p-gold">나</span>' : '') +
        ' ' + pill + '</div>' + acts +
      '</div>';
    }).join('');
    var note = leader
      ? '<div class="tiny muted" style="margin-top:8px;line-height:1.5">' + ICON.lock + ' 팀장만 임원을 승인·해제할 수 있어요. 팀장 역할은 보호되어 바꿀 수 없어요.</div>'
      : '<div class="tiny muted" style="margin-top:8px;line-height:1.5">' + ICON.lock + ' 임원 승인·해제는 팀장만 가능해요</div>';
    return rows + note;
  }

  /* ── 내 정보 (로그인 사용자) ── */
  function myProfileHtml() {
    var p = RC().profile() || {};
    var roleTxt = isLeader() ? '팀장(leader)' : (isExec() ? '임원(exec)' : '팀원(member)');
    var email = esc((RC().S.user && RC().S.user.email) || '');
    if (!isExec()) {
      return '<div class="two-col">' +
          '<div><div class="field-lbl">이름 (표시 이름)</div><div class="small" style="font-weight:600;color:var(--navy)">' + esc(p.display_name || RC().displayName() || '—') + '</div></div>' +
          '<div><div class="field-lbl">파트</div><div class="small" style="font-weight:600;color:var(--navy)">' + esc(p.part || '—') + '</div></div>' +
        '</div>' +
        '<div class="tiny muted" style="margin-top:8px">이메일: ' + email + ' · 역할: ' + roleTxt + '</div>' +
        '<div class="tiny muted" style="margin-top:4px">이름·파트 수정은 팀장·임원만 할 수 있어요</div>';
    }
    return '<div class="two-col">' +
        '<div><label class="field-lbl" for="myName">이름 (표시 이름)</label><input class="sheet-inp" id="myName" type="text" maxlength="20" value="' + esc(p.display_name || '') + '"></div>' +
        '<div><label class="field-lbl" for="myPart">파트</label><input class="sheet-inp" id="myPart" type="text" maxlength="20" value="' + esc(p.part || '') + '" placeholder="예: 보컬 · 건반"></div>' +
      '</div>' +
      '<button class="btn sm" type="button" data-act="myprofile-save" style="margin-top:8px">내 정보 저장</button>' +
      '<div class="tiny muted" style="margin-top:8px">이메일: ' + email + ' · 역할: ' + roleTxt + '</div>';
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

  /* ── 임원 관리: 팀원 화면 미리보기 스위치 카드 (v3.6 · 실제 팀장·임원에게만) ── */
  function previewCardHtml() {
    var pv = previewOn();
    return '<div class="sec" id="previewCard">' +
      '<div class="sh"><div><div class="sh-k">PREVIEW · 화면 점검</div><div class="sh-t">팀원 화면 미리보기</div></div><div class="sh-r">' + (pv ? '미리보기 중' : '임원 화면') + '</div></div>' +
      '<div class="preview-card' + (pv ? ' on' : '') + '">' +
        '<div class="pv-icon" aria-hidden="true">👁</div>' +
        '<div class="pv-main"><b>팀원 화면으로 미리보기</b><span>팀원에게 보이는 그대로 홈 · 콘티 · 기도 · 운영을 확인해요. 실제 권한은 그대로라 안전해요.</span></div>' +
        '<button class="pv-switch' + (pv ? ' on' : '') + '" type="button" role="switch" aria-checked="' + pv + '" data-act="preview-set" data-mode="' + (pv ? 'exec' : 'member') + '" aria-label="팀원 화면으로 미리보기"><i></i></button>' +
      '</div>' +
    '</div>';
  }

  function renderOps() {
    var isE = isExec();
    var ll = loggedIn();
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

    var scheduleSec = '<div class="sec">' +
      '<div class="sh"><div><div class="sh-k">CALENDAR · 2027</div><div class="sh-t">일정 한눈에 보기</div></div></div>' +
      '<button class="btn ghost block" type="button" data-act="open-schedule">' + ICON.calendar + '2027 전체 일정 열기</button>' +
    '</div>';

    var librarySec = '<div class="sec">' +
      '<div class="sh"><div><div class="sh-k">LIBRARY · 자료실</div><div class="sh-t">악보 자료실</div></div><div class="sh-r">악보만</div></div>' +
      '<button class="btn ghost block" type="button" data-act="open-library">' + ICON.book + '악보 자료실 열기</button>' +
    '</div>';

    var profileSec = (ll && cloudOn()) ? '<div class="sec">' +
      '<div class="sh"><div><div class="sh-k">MY · 내 정보</div><div class="sh-t">내 표시 이름 · 파트</div></div></div>' +
      '<div class="card">' + myProfileHtml() + '</div>' +
    '</div>' : '';

    var execSecs = '';
    if (isE) {
      execSecs = '' +
        '<div class="sec">' +
          '<div class="sh"><div><div class="sh-k">EXEC · 임원 노트</div><div class="sh-t">임원 전용 노트 · 회의록</div></div><div class="sh-r">임원만 보임 · DB 비공개</div></div>' +
          '<div class="card" id="execDocsBox">' + execDocsHtml() + '</div>' +
        '</div>' +

        '<div class="sec">' +
          '<div class="sh"><div><div class="sh-k">BUDGET · 식비 예산</div><div class="sh-t">식비 지출 장부 · 드라이브 연동</div></div><div class="sh-r">임원 전용 · DB 비공개</div></div>' +
          '<div class="card" id="budgetBox">' + budgetHtml() + '</div>' +
        '</div>' +

        '<div class="sec">' +
          '<div class="sh"><div><div class="sh-k">PRACTICE · 연습 현황</div><div class="sh-t">팀원별 연습 체크 현황</div></div><div class="sh-r">실시간</div></div>' +
          '<div class="card" id="practiceStatBox">' + practiceStatusHtml() + '</div>' +
        '</div>' +

        '<div class="sec">' +
          '<div class="sh"><div><div class="sh-k">ROLES · 팀원 관리</div><div class="sh-t">팀원 역할 · 임원 승인 (팀장 전용)</div></div><div class="sh-r">' + ((RC().D.profiles || []).length) + '명 · ' + (isLeader() ? '승인 가능' : '보기 전용') + '</div></div>' +
          '<div class="card" id="rolesBox">' + rolesHtml() + '</div>' +
        '</div>' +

        '<div class="sec">' +
          '<div class="sh"><div><div class="sh-k">BUDGET · 금요 저녁</div><div class="sh-t">식비 정산 계산기</div></div><div class="sh-r">기본값 불러오기</div></div>' +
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
        '</div>' +

        '<div class="sec">' +
          '<div class="sh"><div><div class="sh-k">BACKUP · 데이터</div><div class="sh-t">백업 · 복원 (임원)</div></div></div>' +
          '<div class="card" style="padding:13px">' +
            '<span class="small" style="color:var(--ink-2);font-weight:500;line-height:1.5">일정 · 설정 등 이 기기 데이터를 한 파일(JSON)로 저장해요. 팀 공지·콘티·기도제목은 Supabase에 실시간 저장돼요.</span>' +
            '<div class="backup-row">' +
              '<button class="btn sm" type="button" data-act="backup-export">' + ICON.backup + 'JSON 백업 저장</button>' +
              '<button class="btn ghost sm" type="button" data-act="backup-import">' + ICON.restore + 'JSON 불러오기</button>' +
            '</div>' +
          '</div>' +
        '</div>' +

        '<div class="sec">' +
          '<div class="sh"><div><div class="sh-k">LINKS · 팀 전용</div><div class="sh-t">링크 설정 (임원)</div></div></div>' +
          '<div class="card">' +
            '<span class="small" style="color:var(--ink-2);font-weight:500;line-height:1.5">팀 전용 링크는 공개 앱에 넣지 않았어요. 여기에 붙여 넣으면 <b>이 기기에만</b> 저장돼요.</span>' +
            '<div class="setrow"><label for="set_sheet">순서정리표 (구글 시트)</label><input id="set_sheet" type="url" inputmode="url" data-setting="sheet" placeholder="https://docs.google.com/spreadsheets/..." value="' + esc(sheetUrl) + '"></div>' +
          '</div>' +
        '</div>';
    }

    var installSec = '<div class="sec" id="installSec" style="scroll-margin-top:76px">' +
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
    '</div>';

    var aboutSec = '<div class="sec">' +
      '<div class="sh"><div><div class="sh-k">ABOUT · 앱 정보</div><div class="sh-t">버전 · 업데이트</div></div></div>' +
      '<div class="card" style="padding:13px">' +
        '<div class="row-between"><span class="small" style="color:var(--ink-2);font-weight:600">REJOICE 찬양팀 2027 <b style="color:var(--navy)">v' + APP_VERSION + '</b></span><button class="btn ghost sm" type="button" data-act="check-update">업데이트 확인</button></div>' +
        '<p class="tiny muted" style="margin:8px 0 0;line-height:1.5">v3.7 — 🎼 자료실은 <b>악보 전용 자료실</b>(이미지 JPG·PNG·WebP · PDF · 링크 · 검색 · 크게 보기 · 팀장·임원만 올리기/삭제) · 콘티는 <b>콘티연습실형</b>(목록 → 상세 · 콘티 연속 재생 · 송리스트 카드 테마 4종 네이비 클래식·크림 미니멀·딥 차콜·골드 · PDF · 수정·복제·삭제 · 곡 순서 · 카포 · 곡 위 멘트/기도 · 전체 강조사항 · 악보 1탭 연결) · 기존 홈 달력 · 연습실 5종 · 기도 · 운영 그대로</p>' +
      '</div>' +
    '</div>';

    var guestSec = !ll ? '<div class="sec">' + loginNoticeHtml('로그인하면 더 많은 기능을 써요', '팀 공지 · 팀 콘티 · 기도제목이 로그인 후 열려요.') + '</div>' : '';
    /* v3.6: 운영 탭 상단 — 실제 팀장·임원에게만 팀원 화면 미리보기 스위치 카드 (미리보기 중에도 보여서 여기서 바로 해제) */
    var previewSec = realIsExec() ? previewCardHtml() : '';

    document.getElementById('tab-ops').innerHTML = '<div class="pad">' +
      previewSec + guestSec + scheduleSec + librarySec + profileSec + execSecs + installSec + aboutSec +
      '</div>';
  }

  function updateCalcOut() {
    var out = document.getElementById('calcOut');
    if (out) out.innerHTML = calcOutHtml();
  }

  /* ───────────────────────── BACKUP ───────────────────────── */
  function collectBackup() {
    return {
      app: 'REJOICE 찬양팀 2027', version: APP_VERSION, exportedAt: new Date().toISOString(),
      data: {
        notices: LS.notices, settings: LS.settings, conti: LS.conti, parts: LS.parts, sched: LS.sched,
        checks: LS.checks, calc: LS.calc, songs: LS.songs, memos: LS.memos
      }
    };
  }
  function exportBackup() {
    var payload = JSON.stringify(collectBackup(), null, 2);
    var d = today0();
    downloadBlob(new Blob([payload], { type: 'application/json' }), 'REJOICE_backup_' + ymd(d) + '.json');
    toast('JSON 백업 파일을 저장했어요');
  }
  function importBackupFile(file) {
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      var parsed = null;
      try { parsed = JSON.parse(String(reader.result)); } catch (e) { parsed = null; }
      if (!parsed || typeof parsed !== 'object' || !parsed.data || typeof parsed.data !== 'object') {
        toast('백업 파일을 읽을 수 없어요 (JSON 형식 확인)');
        return;
      }
      var d = parsed.data;
      var songDates = d.songs && typeof d.songs === 'object' ? Object.keys(d.songs).length : 0;
      var songCount = songDates ? Object.keys(d.songs).reduce(function (a, k) { return a + (Array.isArray(d.songs[k]) ? d.songs[k].length : 0); }, 0) : 0;
      var contiDates = d.conti && typeof d.conti === 'object' ? Object.keys(d.conti).length : 0;
      var noticeCount = Array.isArray(d.notices) ? d.notices.length : 0;
      var html = '<p>이 백업 파일의 내용이에요. 불러오면 <b>지금 데이터는 자동 백업</b>된 뒤 아래 내용으로 바뀌어요.</p>' +
        '<div class="imp-list">' +
          '<div><span>공지</span><b>' + noticeCount + '개</b></div>' +
          '<div><span>곡(콘티)</span><b>' + songDates + '일 · ' + songCount + '곡</b></div>' +
          '<div><span>예배 순서</span><b>' + contiDates + '일</b></div>' +
          '<div><span>내보낸 시각</span><b>' + esc(String(parsed.exportedAt || '—').slice(0, 16).replace('T', ' ')) + '</b></div>' +
        '</div>' +
        '<div class="sheet-acts"><button class="btn ghost" type="button" data-sheet="cancel" id="impCancel">취소</button><button class="btn gold" type="button" id="impGo">불러오기</button></div>';
      openSheet('백업 불러오기 · 미리보기', html, function (body) {
        body.querySelector('#impCancel').addEventListener('click', closeSheet);
        body.querySelector('#impGo').addEventListener('click', function () {
          try { lsSet(K.autoBackup, { savedAt: Date.now(), data: collectBackup().data }); } catch (e) {}
          DATA_KEYS.forEach(function (k) {
            if (d[k] !== undefined) { try { localStorage.setItem(K[k], JSON.stringify(d[k])); } catch (e) {} }
          });
          LS.notices = lsGet(K.notices, null) || defaultNotices();
          LS.settings = lsGet(K.settings, null) || { sheetUrl: '', resources: {}, card: {} };
          if (!LS.settings.resources) LS.settings.resources = {};
          if (!LS.settings.card) LS.settings.card = { theme: 'rejoice', team: 'REJOICE 찬양팀', title: '주일예배', ratio: '4:5', showKey: true, showBpm: true };
          LS.conti = lsGet(K.conti, {}); LS.parts = lsGet(K.parts, {}); LS.sched = lsGet(K.sched, null) || { checks: {}, custom: [] };
          LS.checks = lsGet(K.checks, {}); LS.calc = lsGet(K.calc, null) || { budget: 3600000, weeks: 43, people: 14 };
          LS.songs = lsGet(K.songs, {}); LS.memos = lsGet(K.memos, {});
          closeSheet(); renderAll(); toast('백업을 불러왔어요');
        });
      });
    };
    reader.readAsText(file);
  }

  /* ───────────────────────── iOS install sheet ───────────────────────── */
  function openIosSheet() {
    var html = '<p>사파리에서 <b>홈 화면에 추가</b>만 누르면 아이콘으로 바로 열려요. 주소창 없는 앱처럼 써요.</p>' +
      '<div class="ios-steps"><div class="steps">' + stepsHtml('ios') + '</div></div>' +
      '<div class="sheet-acts"><button class="btn ghost" type="button" data-sheet="ios-close">알겠어요</button><button class="btn gold" type="button" data-sheet="ios-never">다시 안 볼게요</button></div>';
    openSheet('아이폰 홈 화면에 추가하기', html, function (body) {
      body.querySelector('[data-sheet="ios-close"]').addEventListener('click', closeSheet);
      body.querySelector('[data-sheet="ios-never"]').addEventListener('click', function () { lsSet(K.iosHint, true); closeSheet(); });
    });
  }

  /* ───────────────────────── tabs ───────────────────────── */
  function renderTab(name) {
    if (name === 'home') renderHome();
    else if (name === 'conti') renderConti();
    else if (name === 'practice') {
      if (window.RejoicePractice) window.RejoicePractice.render();
    }
    else if (name === 'prayer') renderPrayer();
    else if (name === 'library') renderLibrary();
    else if (name === 'ops') renderOps();
  }
  function renderAll() {
    renderHome(); renderConti(); renderPrayer(); renderLibrary(); renderOps();
    renderAuthBar();
    if (UI.tab === 'practice' && window.RejoicePractice) window.RejoicePractice.render();
  }
  function setTab(name) {
    if (UI.tab === 'practice' && name !== 'practice' && window.RejoicePractice) window.RejoicePractice.destroy();
    if (name === 'conti' && UI.tab !== 'conti') UI.contiView = 'list';
    UI.tab = name;
    var tabs = document.querySelectorAll('.tab');
    for (var i = 0; i < tabs.length; i++) tabs[i].hidden = tabs[i].dataset.tab !== name;
    var btns = document.querySelectorAll('.tabbtn');
    for (var j = 0; j < btns.length; j++) btns[j].classList.toggle('on', btns[j].dataset.tab === name);
    renderTab(name);
    window.scrollTo(0, 0);
  }

  function addConti() {
    if (!isExec()) { toast('예배 순서 편집은 임원만 할 수 있어요'); return; }
    var inp = document.getElementById('contiInput');
    var v = (inp.value || '').trim();
    if (!v) { toast('순서 항목을 적어 주세요'); inp.focus(); return; }
    var date = getDateKey();
    if (cloudOn()) {
      var cur = getConti(date).map(function (it) { return { id: it.id, text: it.text, done: !!it.done }; });
      cur.push({ id: uid(), text: v, done: false });
      cloudSaveOrder(cur, '순서를 추가했어요');
      return;
    }
    getConti(date).push({ id: uid(), text: v, done: false });
    lsSet(K.conti, LS.conti);
    renderConti();
    var ci = document.getElementById('contiInput'); if (ci) ci.focus();
  }
  function findNotice(id) {
    var c = RC();
    var list = (c && c.notices) ? c.notices() : [];
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }

  /* ───────────────────────── PRAYER (기도제목) ───────────────────────── */
  function prayerMonth() {
    if (!PRAYER_MONTH) {
      var c = RC();
      PRAYER_MONTH = (c && c.S && c.S.prayerMonth) ? c.S.prayerMonth : (new Date().getFullYear() + '-' + String(new Date().getMonth() + 1).padStart(2, '0'));
    }
    return PRAYER_MONTH;
  }
  function fmtMonthKo(m) { var p = String(m).split('-'); return p[0] + '년 ' + parseInt(p[1], 10) + '월'; }
  function shiftMonth(m, delta) {
    var p = String(m).split('-');
    var d = new Date(Number(p[0]), Number(p[1]) - 1 + delta, 1);
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0');
  }
  function prayerSummaryText(month) {
    var c = RC();
    var prayers = (c.D.prayers || []);
    var execs = (c.D.execPrayers || []);
    var lines = ['🙏 REJOICE 찬양팀 ' + fmtMonthKo(month) + ' 기도제목', ''];
    if (prayers.length) {
      prayers.forEach(function (p, i) {
        var am = c.amensFor(p.id);
        lines.push((i + 1) + '. ' + (p.author_name || '팀원') + (am.count ? ' (🙏 ' + am.count + ')' : ''));
        lines.push('   ' + String(p.body || '').replace(/\n/g, '\n   '));
      });
    } else lines.push('(아직 올라온 기도제목이 없어요)');
    if (execs.length) {
      lines.push('');
      lines.push('🔒 임원에게만 공유된 기도제목');
      execs.forEach(function (p, i) {
        lines.push((i + 1) + '. ' + (p.author_name || '팀원'));
        lines.push('   ' + String(p.body || '').replace(/\n/g, '\n   '));
      });
    }
    lines.push('');
    lines.push('— REJOICE 찬양팀 2027');
    return lines.join('\n');
  }

  function renderPrayer() {
    var host = document.getElementById('tab-prayer');
    if (!host) return;
    if (!loggedIn()) {
      host.innerHTML = '<div class="pad" style="padding-top:14px">' +
        loginNoticeHtml('로그인하고 이달의 기도제목을 함께 나눠요', '한 달에 한 번, 팀원마다 기도제목 1건을 올려요.<br>① 팀 전체 공개 / ② 임원에게만 보이기 — 두 칸으로 나눠 올릴 수 있어요.') + '</div>';
      return;
    }
    if (!cloudOn()) {
      host.innerHTML = '<div class="pad" style="padding-top:14px"><div class="card" style="padding:16px"><span class="small muted">기도제목을 불러오는 중…</span></div></div>';
      return;
    }
    var c = RC();
    var month = prayerMonth();
    if (c.S.prayerMonth !== month) {
      c.loadPrayers(month).then(function () { renderPrayer(); });
    }
    var isE = isExec();
    var mine = c.myPrayer(month);
    var mineExec = c.myExecPrayer(month);
    var prayers = (c.D.prayers || []).slice().sort(function (a, b) { return String(a.created_at).localeCompare(String(b.created_at)); });
    var execNotes = c.D.execPrayers || [];

    var monthBar = '<div class="card month-bar">' +
      '<button class="icon-btn" type="button" data-act="prayer-prev" aria-label="이전 달">' +
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5.5 8 12l6.5 6.5"/></svg></button>' +
      '<div class="month-t"><b>' + fmtMonthKo(month) + '</b><small>한 달에 팀원당 기도제목 1건</small></div>' +
      '<button class="icon-btn" type="button" data-act="prayer-next" aria-label="다음 달">' +
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5.5 16 12l-6.5 6.5"/></svg></button></div>';

    var myForm = '<div class="card pray-form">' +
      '<div class="pray-form-h"><span class="pill p-navy">① 팀 전체 기도제목</span><span class="tiny muted">팀원 모두 열람 · 한 달 1건</span></div>' +
      '<textarea id="prayerBody" rows="3" maxlength="1000" placeholder="이번 달 기도제목을 적어 주세요 (팀원 모두 볼 수 있어요)">' + esc(mine ? mine.body : '') + '</textarea>' +
      '<div class="row-between" style="margin-top:8px">' +
        '<span class="tiny muted">' + (mine ? '이미 올렸어요 — 고쳐 쓰고 저장하면 바로 수정돼요' : '아직 안 올렸어요') + '</span>' +
        '<div class="row-gap">' + (mine ? '<button class="btn ghost sm" type="button" data-act="prayer-del" data-id="' + esc(mine.id) + '">삭제</button>' : '') +
        '<button class="btn gold sm" type="button" data-act="prayer-save">' + (mine ? '수정 저장' : '기도제목 올리기') + '</button></div>' +
      '</div>' +
    '</div>';

    var execForm = '<div class="card pray-form pray-exec-form">' +
      '<div class="pray-form-h"><span class="pill p-gold">② 임원에게만 보이기</span><span class="tiny muted">' + ICON.lock + ' 본인 + 임원만 열람</span></div>' +
      '<textarea id="prayerExecBody" rows="3" maxlength="1000" placeholder="임원에게만 나눌 기도제목 (선택 · 비공개)">' + esc(mineExec ? mineExec.body : '') + '</textarea>' +
      '<div class="row-between" style="margin-top:8px">' +
        '<span class="tiny muted">' + (mineExec ? '비공개 기도제목 저장됨' : '비워 두면 안 올라가요') + '</span>' +
        '<div class="row-gap">' + (mineExec ? '<button class="btn ghost sm" type="button" data-act="prayer-exec-del">삭제</button>' : '') +
        '<button class="btn sm" type="button" data-act="prayer-exec-save">' + (mineExec ? '수정 저장' : '임원에게만 올리기') + '</button></div>' +
      '</div>' +
    '</div>';

    var list = prayers.length ? prayers.map(function (p) {
      var am = c.amensFor(p.id);
      var isMine = p.user_id === myUid();
      var canDel = isMine || isE;
      return '<div class="pray-card' + (isMine ? ' mine' : '') + '">' +
        '<div class="pray-top"><b class="pray-name">' + esc(p.author_name || '팀원') + '</b>' + (isMine ? ' <span class="pill p-navy">내 글</span>' : '') + '</div>' +
        '<div class="pray-body">' + esc(p.body) + '</div>' +
        '<div class="pray-foot">' +
          '<button class="amen-btn' + (am.mine ? ' on' : '') + '" type="button" data-act="prayer-amen" data-id="' + esc(p.id) + '">🙏 함께 기도했어요 <b>' + am.count + '</b></button>' +
          (canDel ? '<button class="mini-btn" type="button" data-act="prayer-del" data-id="' + esc(p.id) + '" aria-label="삭제">' + ICON.trash + '</button>' : '') +
        '</div>' +
      '</div>';
    }).join('') : '<div class="empty-note">이 달에는 아직 올라온 팀 기도제목이 없어요.</div>';

    var execSection = '';
    if (isE) {
      var el = execNotes.length ? execNotes.map(function (p) {
        return '<div class="pray-card exec-only-card">' +
          '<div class="pray-top"><b class="pray-name">' + esc(p.author_name || '팀원') + '</b> <span class="pill p-gold">' + ICON.lock + ' 임원 전용 · 비공개</span></div>' +
          '<div class="pray-body">' + esc(p.body) + '</div>' +
        '</div>';
      }).join('') : '<div class="empty-note">이 달에 임원에게만 올라온 기도제목이 없어요.</div>';
      execSection = '<div class="sec"><div class="sh"><div><div class="sh-k">EXEC ONLY · 임원 전용</div><div class="sh-t">임원 전용 기도제목 모음</div></div><div class="sh-r">' + execNotes.length + '건 · 팀원에게 비공개</div></div>' + el + '</div>';
    }
    var sumBtn = isE ? '<button class="btn ghost block" type="button" data-act="prayer-copy" style="margin-top:10px">' + ICON.copy + '이달의 기도제목 카톡 요약 복사</button>' : '';

    host.innerHTML = '<div class="pad" style="padding-top:14px">' + monthBar + myForm + execForm + sumBtn +
      '<div class="sec"><div class="sh" style="margin-top:16px"><div><div class="sh-k">PRAYER · 이달의 기도제목</div><div class="sh-t">' + fmtMonthKo(month) + ' 함께 나눈 기도제목</div></div><div class="sh-r">' + prayers.length + '건</div></div>' + list + '</div>' +
      execSection + '</div>';
  }

  /* ───────────────────────── AUTH (헤더 바 · 로그인 시트) ───────────────────────── */
  function renderAuthBar() {
    var host = document.getElementById('topbarAuth');
    if (!host) return;
    var c = RC();
    if (c && c.isLoggedIn()) {
      var p = c.profile() || {};
      var isL = c.isLeader();
      var isE = c.isExec();
      var badgeCls = isL ? 'leader' : (isE ? 'exec' : 'member');
      var badgeTxt = isL ? '팀장' : (isE ? '임원' : '팀원');
      host.innerHTML = '<span class="role-badge ' + badgeCls + '">' + badgeTxt + '</span>' +
        '<span class="who">' + esc(p.display_name || c.displayName()) + '</span>' +
        '<button class="icon-btn tb-logout" type="button" data-act="logout" aria-label="로그아웃" title="로그아웃">' + ICON.logout + '</button>' +
        (c.S.online === false ? '<span class="pill p-out">오프라인</span>' : '');
    } else {
      host.innerHTML = '<span class="role-badge guest">게스트</span><button class="tb-login" type="button" data-act="open-auth">' + ICON.lock + '로그인</button>';
    }
    renderPreviewBar();
  }

  /* v3.6: 팀원 화면 미리보기 중 — 헤더 바로 아래 얇은 골드 띠 (실수로 팀원 화면인 줄 알고 헷갈리지 않게) */
  function renderPreviewBar() {
    var bar = document.getElementById('previewBar');
    if (!bar) return;
    var on = previewOn();
    bar.hidden = !on;
  }

  function openAuthSheet(mode) {
    var c = RC();
    if (!c || !c.configured()) { toast('지금은 로그인 서버에 연결할 수 없어요 (오프라인)'); return; }
    var m = mode === 'signup' ? 'signup' : 'signin';
    var html = '<div class="auth-box">' +
      '<div class="auth-tabs"><button type="button" id="atSignin" class="' + (m === 'signin' ? 'on' : '') + '">로그인</button><button type="button" id="atSignup" class="' + (m === 'signup' ? 'on' : '') + '">회원가입</button></div>' +
      '<label class="field-lbl" for="authEmail">이메일</label><input class="sheet-inp" id="authEmail" type="email" inputmode="email" autocomplete="email" placeholder="name@example.com">' +
      '<div class="auth-signup" ' + (m === 'signup' ? '' : 'hidden') + '>' +
        '<label class="field-lbl" for="authName">이름 (표시 이름)</label><input class="sheet-inp" id="authName" type="text" maxlength="20" placeholder="예: 이승연">' +
        '<label class="field-lbl" for="authPart">파트 (선택)</label><input class="sheet-inp" id="authPart" type="text" maxlength="20" placeholder="예: 보컬 · 건반 · 드럼">' +
      '</div>' +
      '<label class="field-lbl" for="authPw">비밀번호</label><input class="sheet-inp" id="authPw" type="password" autocomplete="current-password" placeholder="6자 이상">' +
      '<div class="auth-msg" id="authMsg"></div>' +
      '<div class="sheet-acts"><button class="btn ghost" type="button" data-sheet="cancel" id="authCancel">취소</button><button class="btn gold" type="button" id="authGo">' + (m === 'signup' ? '가입하기' : '로그인') + '</button></div>' +
      '<p class="tiny muted" style="margin:10px 0 0;line-height:1.5">회원가입하면 <b>팀원(member)</b>으로 시작해요. 팀원은 기도제목만 등록할 수 있고, 임원 승인은 팀장이 「운영 → 팀원 관리」에서 해요.</p>' +
    '</div>';
    openSheet(m === 'signup' ? '회원가입' : '로그인', html, function (body) {
      var cur = m;
      function setMode(next) {
        cur = next;
        body.querySelector('#atSignin').classList.toggle('on', cur === 'signin');
        body.querySelector('#atSignup').classList.toggle('on', cur === 'signup');
        body.querySelector('.auth-signup').hidden = cur !== 'signup';
        body.querySelector('#authGo').textContent = cur === 'signup' ? '가입하기' : '로그인';
        body.querySelector('#authMsg').textContent = '';
      }
      body.querySelector('#atSignin').addEventListener('click', function () { setMode('signin'); });
      body.querySelector('#atSignup').addEventListener('click', function () { setMode('signup'); });
      body.querySelector('#authCancel').addEventListener('click', closeSheet);
      body.querySelector('#authGo').addEventListener('click', function () {
        var email = body.querySelector('#authEmail').value.trim();
        var pw = body.querySelector('#authPw').value;
        var msg = body.querySelector('#authMsg');
        if (!email || email.indexOf('@') < 0) { msg.textContent = '이메일을 정확히 적어 주세요'; return; }
        if (!pw || pw.length < 6) { msg.textContent = '비밀번호는 6자 이상으로 적어 주세요'; return; }
        var goBtn = body.querySelector('#authGo');
        goBtn.disabled = true;
        var pro = cur === 'signup'
          ? c.signUp(email, pw, body.querySelector('#authName').value, body.querySelector('#authPart').value)
          : c.signIn(email, pw);
        pro.then(function (ok) {
          goBtn.disabled = false;
          if (ok) { closeSheet(); toast(cur === 'signup' ? '가입 완료 — 로그인됐어요' : '로그인됐어요'); }
          else { msg.textContent = (c.S && c.S.error) || '로그인에 실패했어요'; c.clearError(); }
        });
      });
    });
  }

  /* ───────────────────────── v3 handlers (auth · prayer · exec) ───────────────────────── */
  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-act]');
    if (!el) return;
    var act = el.dataset.act;
    if (!act) return;
    var c = RC();
    switch (act) {
      case 'open-library': openLibrary(); break;
      case 'quick-prayer': setTab('prayer'); break;
      case 'logout': if (c) c.signOut().then(function () { toast('로그아웃했어요'); }); break;

      /* ── 임원 노트 ── */
      case 'edoc-add': {
        if (!cloudOn() || !isExec()) break;
        var dh = '<label class="field-lbl" for="edTitle">제목</label><input class="sheet-inp" id="edTitle" type="text" maxlength="80" placeholder="예: 1차 임원회의 회의록">' +
          '<label class="field-lbl" for="edBody">내용</label><textarea id="edBody" rows="6" maxlength="4000" placeholder="임원만 보는 메모 · 회의록"></textarea>' +
          '<div class="sheet-acts"><button class="btn ghost" type="button" id="edCancel">취소</button><button class="btn gold" type="button" id="edSave">저장</button></div>';
        openSheet('임원 노트 추가', dh, function (body) {
          body.querySelector('#edCancel').addEventListener('click', closeSheet);
          body.querySelector('#edSave').addEventListener('click', function () {
            var t = body.querySelector('#edTitle').value.trim();
            var b = body.querySelector('#edBody').value.trim();
            if (!t) { toast('제목을 적어 주세요'); return; }
            c.saveExecDoc({ title: t, body: b }).then(function (ok) { cloudErr(); if (ok) { closeSheet(); toast('임원 노트를 저장했어요'); } });
          });
        });
        break;
      }
      case 'edoc-del': {
        if (cloudOn() && isExec()) c.deleteExecDoc(el.dataset.id).then(function (ok) { cloudErr(); if (ok) toast('임원 노트를 삭제했어요'); });
        break;
      }

      /* ── 식비 지출 장부 ── */
      case 'bitem-add': {
        if (!cloudOn() || !isExec()) break;
        var bt = (document.getElementById('biTitle') || {}).value || '';
        var ba = (document.getElementById('biAmount') || {}).value || '';
        if (!bt.trim()) { toast('내용을 적어 주세요'); break; }
        var amt = Number(String(ba).replace(/[^0-9]/g, ''));
        if (!amt) { toast('금액을 숫자로 적어 주세요'); break; }
        var bItem = {
          item_date: (document.getElementById('biDate') || {}).value || ymd(today0()),
          category: (document.getElementById('biCat') || {}).value || '기타',
          title: bt.trim(), amount: amt, memo: (document.getElementById('biMemo') || {}).value || ''
        };
        c.addBudgetItem(bItem).then(function (ok) { cloudErr(); if (ok) { toast('지출을 기록했어요'); budgetAutoPush(bItem); } });
        break;
      }
      case 'bitem-del': {
        if (cloudOn() && isExec()) c.deleteBudgetItem(el.dataset.id).then(function (ok) { cloudErr(); if (ok) toast('지출 기록을 삭제했어요'); });
        break;
      }
      case 'budget-csv': {
        var csvRows = budgetRows();
        downloadBlob(new Blob(['\uFEFF' + budgetCsvText()], { type: 'text/csv;charset=utf-8' }), '리조이스_식비지출장부_' + ymd(today0()) + '.csv');
        toast(csvRows.length ? csvRows.length + '건을 CSV로 내려받았어요' : '빈 장부 CSV를 내려받았어요');
        break;
      }
      case 'budget-copy': {
        var tsvText = budgetTsvText();
        if (!tsvText) { toast('복사할 지출 내역이 없어요'); break; }
        copyText(tsvText, '시트 「지출 내역」 A5 칸에 붙여넣기 하세요 (' + budgetRows().length + '건)');
        break;
      }

      /* ── 역할 · 내 정보 ── */
      case 'role-toggle': {
        if (!cloudOn() || !isLeader()) { toast('임원 승인·해제는 팀장만 가능해요'); break; }
        var ruid = el.dataset.uid, rnext = el.dataset.next;
        if (ruid === myUid()) { toast('내 팀장 역할은 스스로 바꿀 수 없어요'); break; }
        c.setRole(ruid, rnext).then(function (ok) { cloudErr(); if (ok) toast(rnext === 'exec' ? '임원으로 승인했어요' : '팀원으로 바꿨어요'); });
        break;
      }
      case 'myprofile-save': {
        if (!cloudOn()) break;
        if (!isExec()) { toast('내 이름·파트 수정은 팀장·임원만 할 수 있어요'); break; }
        var nn = (document.getElementById('myName') || {}).value || '';
        var pp = (document.getElementById('myPart') || {}).value || '';
        c.updateMyProfile({ display_name: nn.trim(), part: pp.trim() }).then(function (ok) { cloudErr(); if (ok) toast('내 정보를 저장했어요'); });
        break;
      }

      /* ── 기도제목 ── */
      case 'prayer-prev': PRAYER_MONTH = shiftMonth(prayerMonth(), -1); renderPrayer(); break;
      case 'prayer-next': PRAYER_MONTH = shiftMonth(prayerMonth(), 1); renderPrayer(); break;
      case 'prayer-save': {
        if (!cloudOn()) break;
        var pb = (document.getElementById('prayerBody') || {}).value || '';
        if (!pb.trim()) { toast('기도제목 내용을 적어 주세요'); break; }
        c.savePrayer(prayerMonth(), pb).then(function (ok) { cloudErr(); if (ok) toast('기도제목을 올렸어요'); });
        break;
      }
      case 'prayer-exec-save': {
        if (!cloudOn()) break;
        var eb = (document.getElementById('prayerExecBody') || {}).value || '';
        if (!eb.trim()) { toast('기도제목 내용을 적어 주세요'); break; }
        c.saveExecPrayer(prayerMonth(), eb).then(function (ok) { cloudErr(); if (ok) toast('임원에게만 보이도록 올렸어요'); });
        break;
      }
      case 'prayer-exec-del': { if (cloudOn()) c.deleteExecPrayer(prayerMonth()).then(function (ok) { cloudErr(); if (ok) toast('삭제했어요'); }); break; }
      case 'prayer-del': {
        if (!cloudOn()) break;
        c.deletePrayer(el.dataset.id).then(function (ok) { cloudErr(); if (ok) toast('기도제목을 삭제했어요'); });
        break;
      }
      case 'prayer-amen': { if (cloudOn()) c.toggleAmen(el.dataset.id).then(function () { cloudErr(); }); break; }
      case 'prayer-copy': { if (cloudOn() && isExec()) copyText(prayerSummaryText(prayerMonth()), '이달의 기도제목 요약을 복사했어요'); break; }
    }
  });

  /* ───────────────────────── event wiring ───────────────────────── */
  document.getElementById('tabbar').addEventListener('click', function (e) {
    var b = e.target.closest('.tabbtn');
    if (!b) return;
    setTab(b.dataset.tab);
  });
  document.getElementById('subBack').addEventListener('click', closeSub);

  scrimEl.addEventListener('click', closeSheet);
  document.getElementById('sheetClose').addEventListener('click', closeSheet);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (!sheetEl.hidden) closeSheet();
      else if (!document.getElementById('sheetViewer').hidden) closeSheetViewer();
      else if (!document.getElementById('player').hidden) closePlayer();
      else if (!document.getElementById('subpage').hidden) closeSub();
    }
    if (e.key === 'Enter' && e.target && e.target.id === 'noticeInput') { e.preventDefault(); addNotice(); }
    if (e.key === 'Enter' && e.target && e.target.id === 'contiInput') { e.preventDefault(); addConti(); }
    if (e.key === 'Enter' && e.target && e.target.id === 'memoInput') { e.preventDefault(); addMemo(); }
  });
  document.addEventListener('toggle', function (e) {
    if (e.target && e.target.id === 'orderAcc') UI.orderOpen = !!e.target.open;
  }, true);
  document.addEventListener('click', function (e) {
    if (e.target && e.target.id === 'viewerImg') {
      var img = e.target;
      var z = Number(img.dataset.zoom) || 1;
      setViewerZoom(z <= 1 ? 1 : 0);
    }
    if (e.target && e.target.id === 'sheetViewer') closeSheetViewer();
  });

  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-act],[data-sub],[data-mood],[data-month],[data-size],[data-sheet]');
    if (!el) {
      // sheet action fallback (none)
      return;
    }
    var act = el.dataset.act;

    if (el.dataset.sub) { UI.sub = el.dataset.sub; renderConti(); return; }
    if (el.dataset.mood) {
      UI.mood = el.dataset.mood;
      if (UI.tab === 'practice' && window.RejoicePractice) window.RejoicePractice.renderCode();
      else renderConti();
      return;
    }

    switch (act) {
      /* ── home notices (v3.3 실시간 팀 공지) ── */
      case 'notice-add': addNotice(); break;
      case 'notice-toggle': noticeDoneToggle(el.dataset.id); renderHome(); break;
      case 'notice-pin': {
        if (!isExec()) { toast('공지는 팀장·임원만 고정할 수 있어요'); break; }
        if (!cloudOn()) break;
        RC().toggleNoticePin(el.dataset.id).then(function (ok) { cloudErr(); if (ok) toast('공지 고정을 바꿨어요'); });
        break;
      }
      case 'notice-edit': {
        if (!isExec()) { toast('공지는 팀장·임원만 수정할 수 있어요'); break; }
        if (!cloudOn()) break;
        var edN = findNotice(el.dataset.id); if (!edN) break;
        fieldSheet({ title: '팀 공지 수정', label: '내용', value: edN.body, multiline: true, required: true, saveLabel: '수정',
          save: function (v) { RC().updateNotice(edN.id, v).then(function (ok) { cloudErr(); if (ok) toast('공지를 수정했어요'); }); } });
        break;
      }
      case 'notice-del': {
        if (!isExec()) { toast('공지는 팀장·임원만 삭제할 수 있어요'); break; }
        if (!cloudOn()) break;
        RC().deleteNotice(el.dataset.id).then(function (ok) { cloudErr(); if (ok) toast('공지를 삭제했어요'); });
        break;
      }

      /* ── quick actions ── */
      case 'open-schedule': openSchedule(); break;
      case 'scroll-calendar': {
        var hc = document.getElementById('homeCal');
        if (UI.tab !== 'home') setTab('home');
        setTimeout(function () {
          var elc = document.getElementById('homeCal');
          if (elc) elc.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 60);
        ensureSheetsLoad();
        break;
      }

      /* ── v3.6 팀원 화면 미리보기 ── */
      case 'preview-set': {
        if (!realIsExec()) { toast('팀장·임원만 미리보기를 켤 수 있어요'); break; }
        var pvc = RC();
        if (!pvc || !pvc.setPreview) break;
        var wantMember = el.dataset.mode === 'member';
        pvc.setPreview(wantMember);
        renderPreviewBar();
        if (UI.subPage === 'schedule' && !document.getElementById('subpage').hidden) renderSchedule();
        toast(wantMember ? '팀원 화면 미리보기 중 — 실제 권한은 그대로예요' : '임원 화면으로 돌아왔어요');
        break;
      }
      case 'preview-exit': {
        var pvc2 = RC();
        if (pvc2 && pvc2.setPreview) pvc2.setPreview(false);
        renderPreviewBar();
        if (UI.subPage === 'schedule' && !document.getElementById('subpage').hidden) renderSchedule();
        toast('임원 화면으로 돌아왔어요');
        break;
      }

      /* ── v3.5 월간 달력 ── */
      case 'cal-prev': {
        calEnsureState();
        var pm = shiftYm(UI.calMonth, -1);
        if (pm < CAL_MIN) break;
        UI.calMonth = pm; UI.selDate = null; UI.selTouched = false; renderCalendars(); break;
      }
      case 'cal-next': {
        calEnsureState();
        var nm = shiftYm(UI.calMonth, 1);
        if (nm > CAL_MAX) break;
        UI.calMonth = nm; UI.selDate = null; UI.selTouched = false; renderCalendars(); break;
      }
      case 'cal-day': {
        var cd = el.dataset.date;
        if (!cd) break;
        UI.selDate = cd; UI.calMonth = cd.slice(0, 7); UI.selTouched = true;
        renderCalendars(); break;
      }
      case 'cal-sync': {
        var srs = RS();
        if (!srs || !srs.refresh) break;
        renderCalendars();
        srs.refresh().then(function (ok) {
          cloudErr();
          renderCalendars();
          if (ok) toast('순서표·생일을 새로 불러왔어요');
          else toast('시트에 연결하지 못했어요 — 저장된 자료를 보여줘요');
        });
        break;
      }
      case 'cal-add': openEventSheet(null); break;
      case 'cal-edit': {
        if (!isExec()) { toast('일정은 팀장·임원만 수정할 수 있어요'); break; }
        if (!cloudOn()) break;
        var cev = RC().eventById(el.dataset.id);
        if (!cev) { toast('일정을 찾을 수 없어요. 새로고침해 주세요'); break; }
        openEventSheet(cev); break;
      }
      case 'cal-del': {
        if (!isExec()) { toast('일정은 팀장·임원만 삭제할 수 있어요'); break; }
        if (!cloudOn()) break;
        RC().deleteCalendarEvent(el.dataset.id).then(function (ok) { cloudErr(); if (ok) { renderCalendars(); toast('일정을 삭제했어요'); } });
        break;
      }
      case 'quick-install': setTab('ops'); setTimeout(function () { var el2 = document.getElementById('installSec'); if (el2) el2.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 120); break;
      case 'quick-code':
        setTab('practice');
        if (window.RejoicePractice) window.RejoicePractice.open('code');
        break;
      case 'quick-food': setTab('ops'); setTimeout(function () { var el3 = document.getElementById('foodCard'); if (el3) el3.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 120); break;
      case 'quick-share': copyText(SHARE_TEXT, '단톡 공유 문구를 복사했어요'); break;

      /* ── conti date / tools ── */
      case 'conti-open': {
        var coD = el.dataset.date;
        if (!coD) break;
        UI.contiDate = coD; UI.contiView = 'detail'; UI.cardPage = 0;
        renderConti(); window.scrollTo(0, 0);
        break;
      }
      case 'conti-back': UI.contiView = 'list'; renderConti(); window.scrollTo(0, 0); break;
      case 'conti-new': openContiInfoSheet('new'); break;
      case 'conti-edit': openContiInfoSheet('edit'); break;
      case 'conti-dup': openContiDupSheet(); break;
      case 'conti-del': {
        if (!isExec()) { toast('콘티는 팀장·임원만 삭제할 수 있어요'); break; }
        if (!cloudOn()) break;
        var delD = getDateKey();
        RC().deleteConti(delD).then(function (ok) {
          cloudErr();
          if (ok) { UI.contiView = 'list'; renderConti(); toast('콘티를 삭제했어요'); }
        });
        break;
      }
      case 'conti-play': openPlayer(); break;
      case 'conti-card': UI.cardPage = 0; openCardSheet(); break;
      case 'conti-print': openPrintSheet(); break;
      case 'song-move': {
        if (!isExec()) { toast('곡 순서는 팀장·임원만 바꿀 수 있어요'); break; }
        var mvD = getDateKey();
        var mvSongs = getSongs(mvD).slice();
        var mvIds = mvSongs.map(function (x) { return x.id; });
        var mi = mvIds.indexOf(el.dataset.id);
        if (mi < 0) break;
        var mj = el.dataset.dir === 'up' ? mi - 1 : mi + 1;
        if (mj < 0 || mj >= mvIds.length) break;
        mvIds[mi] = mvSongs[mj].id; mvIds[mj] = mvSongs[mi].id;
        if (cloudOn()) {
          RC().reorderSongs(mvD, mvIds).then(function (ok) { cloudErr(); if (ok) toast('곡 순서를 바꿨어요'); });
          break;
        }
        var tmp = mvSongs[mi]; mvSongs[mi] = mvSongs[mj]; mvSongs[mj] = tmp;
        LS.songs[mvD] = mvSongs; lsSet(K.songs, LS.songs); renderConti();
        break;
      }
      case 'pl-loop': {
        if (!plLoopRange()) { toast('먼저 「지금 위치 저장」으로 송폼 구간 시간을 저장해 주세요'); break; }
        PL.loop = !PL.loop;
        var plSel = document.getElementById('plLoopSel');
        if (plSel) PL.loopSec = plSel.value;
        renderPlayer();
        toast(PL.loop ? '구간 반복 ON — ' + plLoopLabel() : '구간 반복 OFF');
        break;
      }
      case 'open-player': openPlayer(); break;
      case 'open-card': UI.cardPage = 0; openCardSheet(); break;
      case 'open-print': openPrintSheet(); break;
      case 'copy-kakao': copyText(kakaoSummary(getDateKey()), '카톡 요약을 복사했어요'); break;

      /* ── songs ── */
      case 'song-open': openSongSheet(getDateKey(), el.dataset.id); break;
      case 'song-add': openSongSheet(getDateKey(), null); break;
      case 'song-done': {
        if (!isExec()) { toast('내 연습 체크는 팀장·임원만 할 수 있어요'); break; }
        var sg = findSong(getDateKey(), el.dataset.id); if (!sg) break;
        if (cloudOn()) {
          RC().setCheck(sg.id, !sg.done).then(function (ok) { cloudErr(); if (ok) toast(!sg.done ? '내 연습 완료로 체크했어요' : '연습 체크를 풀었어요'); });
          break;
        }
        sg.done = !sg.done; lsSet(K.songs, LS.songs); renderConti(); break;
      }
      case 'memo-add': addMemo(); break;
      case 'memo-del': {
        var date = getDateKey();
        if (cloudOn()) {
          if (!isExec()) { toast('콘티 의견 삭제는 팀장·임원만 할 수 있어요'); break; }
          var memo = getMemos(date).filter(function (m) { return m.id === el.dataset.id; })[0];
          RC().deleteComment(el.dataset.id).then(function (ok) { cloudErr(); if (ok) toast('의견을 지웠어요'); });
          break;
        }
        LS.memos[date] = getMemos(date).filter(function (m) { return m.id !== el.dataset.id; });
        lsSet(K.memos, LS.memos); renderConti(); break;
      }

      /* ── backup ── */
      case 'backup-export': exportBackup(); break;
      case 'backup-import': {
        var fi = document.getElementById('backupFile');
        if (fi) { fi.value = ''; fi.click(); }
        break;
      }

      /* ── player ── */
      case 'player-close': closePlayer(); break;
      case 'pl-toggle': {
        if (PL.playing) { playerYtCmd('pauseVideo', []); }
        else { playerYtCmd('playVideo', []); }
        break;
      }
      case 'pl-prev': if (PL.idx > 0) plSwitchTo(PL.idx - 1, true); else toast('첫 곡이에요'); break;
      case 'pl-next': if (PL.idx < PL.songs.length - 1) plSwitchTo(PL.idx + 1, true); else toast('마지막 곡이에요'); break;
      case 'pl-speed': PL.rate = Number(el.dataset.rate) || 1; playerYtCmd('setPlaybackRate', [PL.rate]); renderPlayer(); break;
      case 'pl-sec': {
        var pc = playerCurrent(); if (!pc) break;
        var t = pc.sections ? pc.sections[el.dataset.sec] : null;
        if (t == null) { toast('아직 시간이 없어요 — 아래에서 「지금 위치 저장」을 눌러 주세요'); break; }
        playerYtCmd('seekTo', [Number(t), true]);
        toast(el.dataset.sec + ' ' + fmtSec(t) + '로 이동');
        break;
      }
      case 'pl-mark': plMarkSection(); break;
      case 'pl-jump': plSwitchTo(Number(el.dataset.idx), true); break;

      /* ── conti order ── */
      case 'order-toggle': {
        if (!isExec()) { toast('예배 순서 체크는 임원만 할 수 있어요'); break; }
        var items = getConti(getDateKey());
        if (cloudOn()) {
          var nextItems = items.map(function (it) { return it.id === el.dataset.id ? { id: it.id, text: it.text, done: !it.done } : { id: it.id, text: it.text, done: !!it.done }; });
          cloudSaveOrder(nextItems); break;
        }
        for (var a = 0; a < items.length; a++) if (items[a].id === el.dataset.id) items[a].done = !items[a].done;
        lsSet(K.conti, LS.conti); renderConti(); break;
      }
      case 'order-edit': {
        if (!isExec()) { toast('예배 순서 편집은 임원만 할 수 있어요'); break; }
        var items2 = getConti(getDateKey());
        var target = null;
        for (var b = 0; b < items2.length; b++) if (items2[b].id === el.dataset.id) target = items2[b];
        if (!target) break;
        fieldSheet({ title: '순서 항목 수정', label: '항목 이름 (곡 제목을 덧붙여도 좋아요)', value: target.text, required: true, saveLabel: '수정',
          save: function (v) {
            if (cloudOn()) {
              var edited = items2.map(function (it) { return { id: it.id, text: it.id === target.id ? v : it.text, done: !!it.done }; });
              closeSheet(); cloudSaveOrder(edited, '수정했어요');
              return;
            }
            target.text = v; lsSet(K.conti, LS.conti); renderConti(); toast('수정했어요');
          } });
        break;
      }
      case 'order-del': {
        if (!isExec()) { toast('예배 순서 편집은 임원만 할 수 있어요'); break; }
        var items3 = getConti(getDateKey());
        if (cloudOn()) {
          cloudSaveOrder(items3.filter(function (it) { return it.id !== el.dataset.id; }).map(function (it) { return { id: it.id, text: it.text, done: !!it.done }; }), '삭제했어요');
          break;
        }
        LS.conti[getDateKey()] = items3.filter(function (it) { return it.id !== el.dataset.id; });
        lsSet(K.conti, LS.conti); renderConti(); break;
      }
      case 'order-add': addConti(); break;
      case 'order-reset': {
        if (!isExec()) { toast('예배 순서 편집은 임원만 할 수 있어요'); break; }
        var resetItems = CONTI_TEMPLATE.map(function (t) { return { id: uid(), text: t, done: false }; });
        if (cloudOn()) { cloudSaveOrder(resetItems, '기본 순서로 되돌렸어요'); break; }
        LS.conti[getDateKey()] = resetItems;
        lsSet(K.conti, LS.conti); renderConti(); toast('기본 순서로 되돌렸어요'); break;
      }
      case 'conti-create': {
        if (!cloudOn() || !isExec()) break;
        var cd = getDateKey();
        RC().ensureConti(cd, CONTI_TEMPLATE.map(function (t) { return { id: uid(), text: t, done: false }; })).then(function () {
          cloudErr(); toast('콘티를 만들었어요 — 팀원 화면에도 바로 보여요');
        });
        break;
      }
      case 'open-auth': openAuthSheet('signin'); break;

      /* ── parts ── */
      case 'part-toggle': {
        var key = el.dataset.part;
        var st = LS.parts[key] || {};
        st.done = !st.done; LS.parts[key] = st;
        lsSet(K.parts, LS.parts); renderConti(); break;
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

      /* ── 악보 자료실 (v3.7) ── */
      case 'sheet-add': openSheetAddSheet(); break;
      case 'sheet-view': {
        var srow = RC().sheetById ? RC().sheetById(el.dataset.id) : null;
        if (srow) openSheetRow(srow);
        break;
      }
      case 'sheet-del': {
        if (!isExec()) { toast('악보는 팀장·임원만 지울 수 있어요'); break; }
        if (!cloudOn()) break;
        RC().deleteSheet(el.dataset.id).then(function (ok) { cloudErr(); if (ok) toast('악보를 삭제했어요'); });
        break;
      }
      case 'viewer-close': closeSheetViewer(); break;
      case 'viewer-zoom': setViewerZoom(viewZoomIdx + 1 >= VIEW_ZOOMS.length ? 0 : viewZoomIdx + 1); break;

      /* ── ops ── */
      case 'calc-reset': LS.calc = { budget: 3600000, weeks: 43, people: 14 }; lsSet(K.calc, LS.calc); renderOps(); toast('기본값으로 돌렸어요'); break;
      case 'install': {
        if (isStandalone()) { toast('이미 앱처럼 실행 중이에요'); break; }
        if (deferredPrompt) {
          deferredPrompt.prompt();
          deferredPrompt.userChoice.then(function (c) {
            if (c && c.outcome === 'accepted') toast('설치를 시작했어요');
            deferredPrompt = null; renderOps();
          }, function () { deferredPrompt = null; renderOps(); });
        } else if (isIOS()) openIosSheet();
        else {
          UI.os = 'android'; renderOps();
          var g = document.getElementById('guideCard'); if (g) g.scrollIntoView({ behavior: 'smooth', block: 'center' });
          toast('아래 설치 방법을 따라 해 주세요');
        }
        break;
      }
      case 'os-tab': UI.os = el.dataset.os; renderOps(); break;
      case 'copy-link': copyText(APP_URL, '앱 링크를 복사했어요'); break;
      case 'check-update': {
        if (swReg && swReg.update) {
          swReg.update().then(function () { toast('최신 버전을 확인했어요'); }, function () { toast('업데이트 확인에 실패했어요'); });
        } else toast('앱을 새로고침하면 최신 버전으로 열려요');
        break;
      }
    }
  });

  document.addEventListener('input', function (e) {
    var t = e.target;
    if (!t) return;
    if (t.id === 'contiSearch') {
      UI.contiQ = t.value;
      var cl = document.getElementById('contiList');
      if (cl) cl.innerHTML = contiListHtml();
      return;
    }
    if (t.id === 'sheetSearch') {
      UI.sheetQ = t.value;
      var sl = document.getElementById('sheetList');
      if (sl) sl.innerHTML = sheetListHtml();
      return;
    }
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
      st.memo = t.value; LS.parts[k] = st; lsSet(K.parts, LS.parts);
      return;
    }
    if (t.id === 'sheetUrlInput') {
      LS.settings.sheetUrl = t.value.trim(); lsSet(K.settings, LS.settings);
      var ss = document.getElementById('set_sheet');
      if (ss && ss.value !== t.value.trim()) ss.value = t.value.trim();
      return;
    }
    if (t.dataset && t.dataset.setting) applySetting(t.dataset.setting, t.value.trim());
  });

  document.addEventListener('change', function (e) {
    var t = e.target;
    if (!t) return;
    if (t.id === 'plLoopSel') {
      PL.loopSec = t.value;
      var li = document.getElementById('plLoopInfo');
      if (li) li.textContent = PL.loop ? plLoopLabel() : '저장한 송폼 시간 사이를 반복해요';
      return;
    }
    if (t.id === 'calcBudget') { t.value = LS.calc.budget ? num(LS.calc.budget) : ''; updateCalcOut(); return; }
    if (t.id === 'contiDate' && t.value) { UI.contiDate = t.value; UI.cardPage = 0; renderConti(); return; }
    if (t.id === 'sheetUrlInput') {
      LS.settings.sheetUrl = t.value.trim(); lsSet(K.settings, LS.settings);
      var ss = document.getElementById('set_sheet'); if (ss) ss.value = t.value.trim();
      return;
    }
    if (t.id === 'backupFile') { importBackupFile(t.files && t.files[0]); return; }
    if (t.dataset && t.dataset.setting) { applySetting(t.dataset.setting, t.value.trim()); toast('저장했어요'); }
  });

  function applySetting(key, val) {
    if (val && !/^https?:\/\//i.test(val)) { toast('https://로 시작하는 주소를 넣어 주세요'); return; }
    if (key === 'sheet') LS.settings.sheetUrl = val;
    if (key === 'budgetHook') {
      LS.settings.budgetHook = val;
      var he = document.querySelector('.budget-hook summary em');
      if (he) he.textContent = val ? '연결됨 · 지출 등록 시 시트에 자동 추가' : 'Apps Script 웹 앱 주소';
    }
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
      navigator.serviceWorker.register('./sw.js').then(function (reg) { swReg = reg; }).catch(function () {});
    }
  });

  /* ───────────────────────── export for practice.js ───────────────────────── */
  window.RejoiceApp = {
    version: APP_VERSION,
    toast: toast, copyText: copyText, openSheet: openSheet, closeSheet: closeSheet, fieldSheet: fieldSheet,
    esc: esc, lsGet: lsGet, lsSet: lsSet, K: K, ytId: ytId, fmtSec: fmtSec, fmtMD: fmtMD, nextFridayStr: nextFridayStr,
    getContiDate: getDateKey,
    renderCodeHtml: orderCodeHtml,
    getMood: function () { return UI.mood; },
    ui: UI
  };

  /* ───────────────────────── boot ───────────────────────── */
  function cloudChanged() {
    var c = RC();
    renderAuthBar();
    if (c && c.isLoggedIn() && c.ready) {
      if (UI.contiDate && !c.contiRow(UI.contiDate)) {
        var ds = c.contiDates();
        if (ds.length) UI.contiDate = pickCloudDate() || UI.contiDate;
      }
    }
    var ae = document.activeElement;
    var sheetNow = document.getElementById('sheet');
    var typing = ae && (ae.tagName === 'INPUT' || ae.tagName === 'TEXTAREA') && sheetNow.hidden && !sheetNow.contains(ae);
    if (typing) return;
    if (!document.getElementById('player').hidden) return;
    renderAll();
    if (UI.subPage === 'schedule' && !document.getElementById('subpage').hidden) renderSchedule();
  }

  renderAuthBar();
  renderPreviewBar();
  renderHome();
  renderConti();
  renderPrayer();
  renderLibrary();
  renderOps();
  setTab('home');
  if (window.RejoiceSheets) {
    window.RejoiceSheets.onChange(function () { renderCalendars(); });
    ensureSheetsLoad();
  }
  if (window.RejoiceCloud) {
    window.RejoiceCloud.onChange(cloudChanged);
    window.RejoiceCloud.init();
  } else {
    renderAuthBar();
  }

  if (isIOS() && !isStandalone() && !lsGet(K.iosHint, false)) {
    setTimeout(function () { if (sheetEl.hidden) openIosSheet(); }, 1400);
  }
})();
