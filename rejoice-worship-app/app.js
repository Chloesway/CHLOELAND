/* REJOICE 찬양팀 2027 — app.js v4.3.13 (v4.3.13: 🎼 순서표 알토·테너 화음 배지 — 구글 시트 「월별 순서」 이름 끝의 알토/테너 · (A)/(T) · 공백·붙여쓴 한 글자 a/t(대소문자 무관)를 달력 날짜 상세 「찬양팀 순서」에서 순수 이름 + 둥근 알약 배지(알토 로즈·테너 슬레이트 블루)로 표시 · 렌더 단계에서 파싱해 기존 localStorage 캐시(raw 이름)도 즉시 배지 표시 / v4.3.12: ✏️ 내 이름 직접 수정 — 팀원 「더보기」·임원·팀장 「운영」의 「MY · 내 정보」 카드에 「이름 수정」 버튼 → 인라인 폼(실명 입력 안내 · 공백 trim · 빈 값/20자 초과/제어문자 검증 · 저장 중… 로딩 · 완료 토스트) → Supabase RPC update_my_display_name(본인 이름만) · 저장 즉시 헤더·내 정보 카드·팀원 목록 반영 · 기존 「내 정보 저장」 그대로 / v4.3.11: 📅 콘티 연도 2027년 상한 — 해가 바뀌어(2027-01-01~)도 콘티 연도 탭·접이식 날짜 드로어·목록 빈 연도 그룹·새 콘티 금요일 선택기에 2028년 같은 빈 미래 연도가 나오지 않음(올해/내년 기본 연도는 2027년까지만 · DB에 실제 있는 연도만 예외) / v4.3.10: 💳 회비 입금 계좌 카드 + 1탭 복사 — 팀원 「더보기 → 내 회비」·임원 「회계 → 회비 입금」·팀원 화면 미리보기에 「회비 입금 계좌」 카드(은행 칩 · 큰 계좌번호 · 예금주·안내 · 「계좌 복사」→ 은행+계좌번호 / 「번호만 복사」→ 계좌번호만 · 2초 「복사됨 ✓」 + 토스트) · 계좌 정보는 공개 JS에 없이 Supabase 전용 테이블 dues_account_info(승인 팀원 SELECT · 임원·팀장 CUD)에서만 로드 · 임원·팀장 「계좌 수정」 접이식 폼(저장 시 DB 반영) / v4.3.9: 🧹 운영/더보기 정리 — 「운영」(임원·팀장)과 「더보기」(팀원) 모두에서 「악보 자료실」 섹션·버튼 제거(악보는 콘티 탭 [콘티 목록 | 악보]에서만) · 팀원·팀원 화면 미리보기 「더보기」에서 「일정 한눈에 보기 · 2027 전체 일정 열기」 제거(임원·팀장 「운영」에는 유지 · 홈 월간 달력은 전원 유지) / v4.3.8: 📑 콘티 탭 상단 전환 탭 [콘티 목록 | 악보] — 기본 콘티 목록 · 「악보」 누르면 악보 자료실(검색·같은 곡 묶음 카드·버전 탭 뷰어·📥 저장·임원 + 악보 올리기/삭제) 인라인 표시 · 콘티 상세/연속재생 화면에선 숨김 · 운영/더보기 「악보 자료실 열기」 → 콘티 → 악보 / v4.3.7: 🎨 iOS 26/27 홈 화면 앱 상단 Rejoice 로고·2027·팀장 배지 윗부분 점진 블러 완전 수정 — apple-mobile-web-app-status-bar-style black-translucent → black · .topbar padding-top calc(safe-area-inset-top + 12px) · --topbar-h 첫 페인트값 +61px / v4.3.6: 🗓 운영 → 전체 일정 열기 = 월별 연대기(전체·1월~12월 탭 + 건수 배지 · 월 헤더 · 날짜/요일·시각·제목·장소·공개범위 배지 · 날짜 안 눌러도 쭉) + 맨 아래 「월간 달력으로 보기」 접힘 유지 / 💰 회비 입금 현황 월 칩 ↔ 완납·면제·미납 요약 간격 0px → 14px · 칩 간격 5→8px / 💬 회비 문의 「회계(백승준)」로 변경 / 🔍 320~390px 전 화면 겹침 전수조사 수정 / v4.3.5: 🎚 재생속도 슬라이더 1x 눈금을 손잡이(thumb) 중심에 정확히 정렬(0.5x 0% · 1x 33.333% · 1.5x 66.667% · 2x 100%) + 원터치 속도 칩(0.75x·1x·1.25x·1.5x·2x · 현재 속도 .on) / 🎨 송폼 구간 탭·행 색 구분(Intro·Verse·Pre-Chorus·Chorus·Bridge·Ending · fm-* 팔레트) + 시간(0:42)·미설정 표시 / ⏱ 임원 [지금 찍기]·[직접]·[×] 1탭 구간 시간 저장(plMarkSection · saveSections) · 재생 위치가 속한 구간 「재생 중」 하이라이트 · 구간반복 미설정 한 줄 안내 / v4.3.4: 📅 콘티 연도 분리 — 드로어 맨 윗줄 연도 선택 탭(전체 · 2027년 · 2026년 · DB 연도+올해/내년 기본 · 최신순) → 월 선택 탭이 그 연도 월만 · 콘티 목록 연도별 그룹 헤더(2027년 / 2026년 · 29개) · 날짜 배지 26.12.11(금) × · 검색어+연도+날짜 AND / 🎨 iOS 상단 fixed · 단색 매트 #0A2C59 · backdrop-filter:none · box-shadow:none · 컨텐츠 --topbar-h 보정 · v4.3.3: 콘티 목록 검색창 1개+날짜 드로어 · 구글 시트 3종 웹훅 임원 DB 자동 연결 · iOS 상단 상태바 #0A2C59) */
(function () {
  'use strict';

  var APP_VERSION = '4.3.14';
  var MY_NAME_MAX = 20;   /* v4.3.12: 내 이름(display_name) 최대 글자 수 — 가입·내 정보 이름 칸과 동일 · DB RPC 도 같은 20자 검증 */
  var APP_URL = 'https://chloesway.github.io/CHLOELAND/rejoice-worship-app/';
  /* v3.8: 구글 드라이브 「예산·회비」 폴더의 리조이스 식비 지출 장부(2027) */
  var BUDGET_SHEET_URL = 'https://docs.google.com/spreadsheets/d/18oBHFSBczGsJ6g0OhJDHvq9dWIYFGEx0y4uJOVnRInE/edit';
  var BUDGET_OPS_SHEET_URL = 'https://docs.google.com/spreadsheets/d/1npfQzs2aMqpLWpeXbKui6dwutZSAiltH7CZ_3vo5_-g/edit';   /* v4.3.1: 리조이스 중앙예산 지출 장부(2027) */
  /* v4.0: 같은 폴더의 리조이스 회비 장부(2027) — 탭 「납부 체크」 F6:Q26 (21명 × 12개월) */
  var DUES_SHEET_URL = 'https://docs.google.com/spreadsheets/d/125HJcDD2g081foZOKiEFSRBKBzsJC8LZVK2dyv0OpQg/edit';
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
    noticeDone: 'rejoice.v3.noticeDone',
    transpose: 'rejoice.v4.transpose',
    tpSavedFrom: 'rejoice.v4.tpSavedFrom'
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
    logout: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 4.5h3.2a1.8 1.8 0 0 1 1.8 1.8v11.4a1.8 1.8 0 0 1-1.8 1.8h-3.2"/><path d="M10 8.2 6.2 12l3.8 3.8M6.6 12H15"/></svg>',
    list: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h10M4 12h10M4 17h6"/><path d="M18 6v10.5"/><circle cx="16" cy="17" r="2"/><path d="M18 6l3-1"/></svg>',
    search: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/></svg>',
    chat: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5h16v10.5H10L4.5 20.5z"/><path d="M8 9.5h8M8 12.5h5"/></svg>',
    quote: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 11h5v6H5zM14 11h5v6h-5z"/><path d="M5 11c0-2.6 1.6-4.3 4.4-4.8M14 11c0-2.6 1.6-4.3 4.4-4.8"/></svg>',
    upload: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 16V5M8 8.5 12 4.5l4 4"/><path d="M5 14v4.5A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5V14"/></svg>',
    refresh: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3"/><path d="M19.5 4.5V9H15"/></svg>',
    x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    photo: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8.5h3l1.4-2.2h7.2L17 8.5h3v10H4z"/><circle cx="12" cy="13.2" r="3.2"/></svg>',
    logo: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="5" width="16" height="14" rx="2.4"/><circle cx="9" cy="10" r="1.6"/><path d="m5.5 17 4.5-4 3 2.6 2.6-2.2L19 16.4"/></svg>',
    back5: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6.5V12l3.2 2"/><path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3"/><path d="M4.5 4.5v3.8h3.8"/></svg>',
    fwd5: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6.5V12l3.2 2"/><path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3"/><path d="M19.5 4.5v3.8h-3.8"/></svg>'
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
  if (!LS.settings.card) LS.settings.card = { theme: 'record', team: 'REJOICE 찬양팀', title: '주일예배', ratio: '4:5', showKey: true, showBpm: true };
  if (['record', 'forest', 'modern', 'flower', 'navy', 'cream'].indexOf(LS.settings.card.theme) < 0) LS.settings.card.theme = 'record';
  if (LS.settings.card.showNum == null) LS.settings.card.showNum = true;
  if (!LS.sched) LS.sched = { checks: {}, custom: [] };
  if (!LS.sched.checks) LS.sched.checks = {};
  if (!LS.sched.custom) LS.sched.custom = [];
  if (!LS.calc) LS.calc = { budget: 3600000, weeks: 43, people: 14 };
  if (!LS.conti || typeof LS.conti !== 'object') LS.conti = {};
  if (!LS.songs || typeof LS.songs !== 'object') LS.songs = {};
  if (!LS.memos || typeof LS.memos !== 'object') LS.memos = {};
  var PRAYER_MONTH = null;

  var UI = { tab: 'home', sub: 'songs', mood: 'all', month: 'all', os: isIOS() ? 'ios' : 'android', cardPage: 0, cardTheme: LS.settings.card.theme || 'record',
    contiView: 'list', contiSub: 'list', contiQ: '', contiMonth: '', contiDay: '', contiYear: '', contiDrawer: false, contiDrawerYm: null, rolesOpen: {}, sheetQ: '', cardTitleDraft: null, cardOrderDraft: null, cardDateDraft: null, cardOrderSelLine: 0, pdfOpts: {}, pdfSongOpts: {}, duesMonth: null, codeKey: '', finCat: '식비', finFilter: '', finReceipt: null, duesOpen: false, duesFilter: '', finHookOpen: false,
    schedTab: 'all', schedCalOpen: false };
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

  /* ═════════════════════════ v4.1 전조(키 변환) & 곡 구성(송폼) 자동 나누기 ═════════════════════════ */
  var KEY_NAMES = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];
  var KEY_PC = { c: 0, 'c#': 1, db: 1, d: 2, 'd#': 3, eb: 3, e: 4, fb: 4, 'e#': 5, f: 5, 'f#': 6, gb: 6, g: 7, 'g#': 8, ab: 8, a: 9, 'a#': 10, bb: 10, b: 11, cb: 11, 'b#': 0 };
  var OPEN_KEY_PCS = [0, 2, 4, 7, 9];      /* 기타 오픈키 C · D · E · G · A */
  var OPEN_KEY_NAMES = ['C', 'D', 'E', 'G', 'A'];
  var DEFAULT_SONG_FORM = ['Intro', 'Verse', 'Chorus', 'Bridge', 'Ending'];

  function pcOfNote(txt) {
    var t = String(txt == null ? '' : txt).trim().toLowerCase().replace(/♯/g, '#').replace(/♭/g, 'b');
    return KEY_PC.hasOwnProperty(t) ? KEY_PC[t] : -1;
  }
  /* 'G' · 'G-A' · 'E→F' · 'A→B' 같은 단독/복합키 문자열을 토큰으로 (알 수 없는 문자가 있으면 null) */
  function parseKeyExpr(raw) {
    var s = String(raw == null ? '' : raw).trim();
    if (!s) return null;
    var out = [], i = 0, sawNote = false;
    var noteRe = /^([A-Ga-g])([#b♯♭]?)/;
    var sepRe = /^[\s\-–—~>→\/|,·+]+/;
    while (i < s.length) {
      var rest = s.slice(i);
      var m = rest.match(noteRe);
      if (m) {
        var pc = pcOfNote(m[1] + m[2]);
        if (pc < 0) return null;
        out.push({ note: true, pc: pc });
        sawNote = true; i += m[0].length; continue;
      }
      var sm = rest.match(sepRe);
      if (sm) { out.push({ note: false, text: sm[0] }); i += sm[0].length; continue; }
      return null;
    }
    return sawNote ? out : null;
  }
  /* 반음 이동 — 복합키(G-A → +2 → A-B)는 앞/뒤 키를 모두 함께 옮김 */
  function transposeKey(raw, semis) {
    var toks = parseKeyExpr(raw);
    if (!toks) return null;
    var n = ((Math.round(Number(semis) || 0) % 12) + 12) % 12;
    if (!n) return String(raw == null ? '' : raw).trim();
    return toks.map(function (t) { return t.note ? KEY_NAMES[(t.pc + n) % 12] : t.text; }).join('');
  }
  /* 전조된 키에 맞는 추천 카포 (기타 오픈키 C/D/E/G/A 기준)
     ① 원곡 키가 오픈키이고 반음 올린 전조(+1~+6)면 그 오픈키 폼을 그대로 쓰고 카포만 N에 (E → G (+3) = 카포 3 · E폼)
     ② 아니면 전조된 키에 가장 작은 카포로 닿는 오픈키 폼을 찾는다 (Bb → 카포 1 · A폼) */
  function capoRecommend(keyStr, origKey) {
    var toks = parseKeyExpr(keyStr);
    if (!toks) return null;
    var notes = toks.filter(function (t) { return t.note; });
    if (!notes.length) return null;
    var pc = notes[0].pc;
    if (origKey) {
      var ot = parseKeyExpr(origKey);
      var onotes = ot ? ot.filter(function (t) { return t.note; }) : [];
      if (onotes.length) {
        var oi = OPEN_KEY_PCS.indexOf(onotes[0].pc);
        if (oi >= 0) {
          var od = (pc - onotes[0].pc + 12) % 12;
          if (od >= 1 && od <= 6) return { capo: od, shape: OPEN_KEY_NAMES[oi] };
        }
      }
    }
    var exact = null, best = null;
    for (var i = 0; i < OPEN_KEY_PCS.length; i++) {
      var d = (pc - OPEN_KEY_PCS[i] + 12) % 12;
      if (d === 0) exact = { capo: 0, shape: OPEN_KEY_NAMES[i] };
      else if (!best || d < best.capo) best = { capo: d, shape: OPEN_KEY_NAMES[i] };
    }
    return exact || best;
  }

  /* 기기별 전조 오프셋 (localStorage · 곡 id별 반음) — 팀원은 이 기기에서만 미리 보기, 임원은 「현재 키로 저장」 전까지 미리 보기 */
  function tpMap() { var o = lsGet(K.transpose, null); return (o && typeof o === 'object' && !Array.isArray(o)) ? o : {}; }
  function tpOffset(songId) { var v = Number(tpMap()[songId]); return (isFinite(v) && v !== 0) ? v : 0; }
  function tpNormOffset(n) { n = Math.round(Number(n) || 0); n = ((n % 12) + 12) % 12; if (n > 6) n -= 12; return n; }
  function tpSetOffset(songId, n) {
    var map = tpMap(); n = tpNormOffset(n);
    if (!n) delete map[songId]; else map[songId] = n;
    lsSet(K.transpose, map);
    return n;
  }
  function tpClearOffset(songId) { var map = tpMap(); delete map[songId]; lsSet(K.transpose, map); }
  function tpSavedFrom() { var o = lsGet(K.tpSavedFrom, null); return (o && typeof o === 'object' && !Array.isArray(o)) ? o : {}; }
  function tpRecordSaved(songId, fromKey, toKey) { var m = tpSavedFrom(); m[songId] = { from: fromKey, to: toKey }; lsSet(K.tpSavedFrom, m); }
  function tpDropSavedFrom(songId) { var m = tpSavedFrom(); delete m[songId]; lsSet(K.tpSavedFrom, m); }
  /* 지금 이 기기에서 보이는(전조 반영) 연습키 */
  function effKeyOf(song) {
    if (!song) return '';
    var base = String(song.key || '').trim();
    if (!base) return '';
    var off = tpOffset(song.id);
    if (!off) return base;
    return transposeKey(base, off) || base;
  }

  var FORM_ALIASES = {};
  (function () {
    var map = {
      'Intro': ['intro', '인트로', '전주', 'i'],
      'Verse': ['verse', 'v', '벌스', '버스', '절', '1절', '2절', '3절', 'v1', 'v2', 'v3', 'verse1', 'verse2', 'verse3'],
      'Pre-Chorus': ['pre-chorus', 'prechorus', 'pre', '프리코러스', '프리코', 'pre-c', 'prec'],
      'Chorus': ['chorus', 'c', '후렴', '코러스', 'refrain'],
      'Bridge': ['bridge', 'b', '브릿지', '브리지', '간주', 'interlude'],
      'Ending': ['ending', 'outro', 'end', '엔딩', '아웃트로', '후주', 'coda']
    };
    Object.keys(map).forEach(function (canon) { map[canon].forEach(function (a) { FORM_ALIASES[a] = canon; }); });
  })();
  function normFormToken(txt) { return String(txt == null ? '' : txt).toLowerCase().replace(/[()\[\]{}]/g, '').replace(/[\s·.,:]/g, '').trim(); }
  function canonForm(label) { var t = normFormToken(label); return t ? (FORM_ALIASES[t] || '') : ''; }
  /* '인트로·벌스·후렴·브릿지·후렴·엔딩' · 'V-C-B-C' · '1절~후렴' 같은 구조 나열을 순서대로 해석 */
  function formSeqFromText(text) {
    var s = String(text || '').replace(/\r?\n/g, ' ')
      .replace(/pre[\s\-]?chorus/gi, 'prechorus').replace(/프리\s*코러스/g, '프리코러스').trim();
    if (!s) return [];
    var parts = s.split(/[\s·,，\/|>→~\-–—+]+/).filter(Boolean);
    if (parts.length < 2) return [];
    var seq = [], mapped = 0;
    for (var i = 0; i < parts.length; i++) { var c = canonForm(parts[i]); if (c) { seq.push(c); mapped++; } }
    if (mapped >= 2 && mapped >= Math.ceil(parts.length * 0.6)) return seq;
    return [];
  }
  /* 제목/멘트에 「후렴만」 · 「(후렴)」 → Chorus 한 칩만 */
  function chorusOnlyByText(song) {
    var title = String((song && song.title) || ''), ment = String((song && song.ment) || '');
    if (/후렴\s*만|후렴\s*only/i.test(title) || /후렴\s*만|후렴\s*only/i.test(ment)) return true;
    if (/후렴/.test(title)) return true;
    if (/(chorus|refrain)\s*only/i.test(title + ' ' + ment)) return true;
    return false;
  }
  /* 곡 구성(송폼) 자동 나누기 — 제목 · song_form · ment(곡 위 멘트)를 모두 읽어 순서 유지 섹션으로 */
  function songFormOf(song) {
    if (!song) return [];
    if (chorusOnlyByText(song)) return ['Chorus'];
    var raw = Array.isArray(song.form) ? song.form : [];
    var seq = [];
    raw.forEach(function (f) { var c = canonForm(f); if (c) seq.push(c); });
    var textSeq = formSeqFromText(song.ment);
    if (!textSeq.length) textSeq = formSeqFromText(song.title);
    var isDefault = !seq.length || seq.join('|') === DEFAULT_SONG_FORM.join('|');
    if (isDefault && textSeq.length) seq = textSeq;
    if (!seq.length) seq = DEFAULT_SONG_FORM.slice();
    return seq;
  }
  function formClass(f) {
    return f === 'Intro' ? 'intro' : f === 'Verse' ? 'verse' : f === 'Pre-Chorus' ? 'pre' : f === 'Chorus' ? 'chorus' : f === 'Bridge' ? 'bridge' : f === 'Interlude' ? 'interlude' : 'ending';
  }
  function formChipsHtml(seq) {
    if (!seq || !seq.length) return '';
    return seq.map(function (f, i) {
      return (i ? '<i class="fm-arr" aria-hidden="true">→</i>' : '') + '<span class="fm-chip fm-' + formClass(f) + '">' + esc(f) + '</span>';
    }).join('');
  }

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
  /* v4.1: calendar_events DB에 일정이 있으면(로그인·동기화 완료) 옛 정적 EVENTS(19건)는 내보내지 않는다 —
     DB 기준으로만 한 번씩 표시(중복 0건) · DB를 못 불러온 경우에만 폴백으로 사용 */
  function dbEventsActive() {
    var c = RC();
    return !!(c && loggedIn() && cloudOn() && c.events && c.events().length > 0);
  }
  function staticEventObjs() {
    if (dbEventsActive()) return [];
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
      if (dbEventObjs().some(function (e) { return e.date === ds; }) || staticEventObjs().some(function (e) { return e.date === ds; })) return ds;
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

  /* ── v4.3.13: 순서표 이름의 화음(알토/테너) 표기 파싱 ──
     '김주영 알토' · '주호빈 테너' · '송예은(A)' · '송예은 (a)' · '김주영 A' · '김주영t' 같은 표기를
     순수 이름 + 화음 배지로 나눈다. 알토·테너 / (A)·(T) / 한글 이름 뒤 한 글자 a·t(대소문자 무관) 모두 인식.
     한글 이름 속 글자는 떼지 않는다 — 기존 localStorage 캐시(raw 이름)에도 렌더 단계에서 그대로 적용된다. */
  function parseOrderMember(raw) {
    var s = String(raw == null ? '' : raw).replace(/\u00a0/g, ' ').replace(/\r/g, '').trim();
    if (!s) return { name: '', harmony: null, label: null };
    var m, name = s, harmony = null, label = null;
    m = s.match(/^(.*?)\s*(알토|테너)$/);
    if (m && m[1].trim()) {
      name = m[1].trim(); harmony = m[2] === '알토' ? 'A' : 'T'; label = m[2];
    } else if ((m = s.match(/^(.*?)\s*\(\s*([AaTt])\s*\)$/)) && m[1].trim()) {
      name = m[1].trim(); harmony = m[2].toUpperCase(); label = harmony === 'A' ? '알토' : '테너';
    } else if ((m = s.match(/^(.*[가-힣])\s*([AaTt])$/))) {
      name = m[1].trim(); harmony = m[2].toUpperCase(); label = harmony === 'A' ? '알토' : '테너';
    }
    if (!harmony) return { name: s, harmony: null, label: null };
    return { name: name, harmony: harmony, label: label };
  }

  /* v4.3.14: 별도 배지 없이 이름 칩 자체에 화음 색을 입힌다 — 알토 .ord-name-a · 테너 .ord-name-t */
  function calOrderMemberHtml(raw) {
    var m = parseOrderMember(raw);
    if (!m.harmony || !m.name) return '<span class="ord-name">' + esc(m.name || raw || '') + '</span>';
    return '<span class="ord-name ord-name-' + (m.harmony === 'A' ? 'a' : 't') + '" title="' + esc(m.label) + '" aria-label="' + esc(m.name + ' (' + m.label + ')') + '">' + esc(m.name) + '</span>';
  }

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
    var hasA = false, hasT = false;
    (o.roles || []).forEach(function (r) {
      (r.names || []).forEach(function (raw) {
        var hm = parseOrderMember(raw).harmony;
        if (hm === 'A') hasA = true; else if (hm === 'T') hasT = true;
      });
    });
    var rows = (o.roles || []).map(function (r) {
      return '<div class="ord-row"><span class="ord-role">' + esc(r.role) + '</span>' +
        '<span class="ord-names">' + r.names.map(calOrderMemberHtml).join('') + '</span></div>';
    }).join('');
    if (!rows) rows = '<div class="ord-empty">' + (o.note ? '아직 순서가 등록되지 않았어요 — ' + esc(o.note) : '아직 이 날 순서가 등록되지 않았어요.') + '</div>';
    /* v4.3.14: 그날 알토·테너가 1명 이상일 때만 작은 색 범례 1줄 */
    var legend = '';
    if (rows && (hasA || hasT)) {
      legend = '<div class="ord-legend" aria-label="이름 색상 안내">' +
        (hasA ? '<span><i class="lg-dot d-alto"></i>알토</span>' : '') +
        (hasT ? '<span><i class="lg-dot d-tenor"></i>테너</span>' : '') +
      '</div>';
    }
    return (o.note ? '<div class="ord-memo">' + esc(o.note) + '</div>' : '') + rows + legend;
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
      renderSchedule();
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

  /* ───────────────────────── CONTI · v3.9 콘티연습실 1:1급 (목록 → 상세) ───────────────────────── */
  function contiDisplayTitle(date, cf) {
    var tag = (cf && cf.service_tag) || '예배';
    var t = String((cf && cf.title) || '').trim();
    if (t && t !== tag) return t;
    var p = String(date).split('-');
    return parseInt(p[1], 10) + '월 ' + parseInt(p[2], 10) + '일 ' + tag + ' 콘티';
  }
  function contiStatusLabel(cf) {
    return (cf && cf.row && cf.row.is_published === false) ? '초안' : '확정';
  }
  /* ── v4.3.4 콘티 목록: 검색창 1개 + 접을 수 있는 날짜 드로어 (연도 탭 → 월 선택 탭 → 날짜 격자) ──
     · 드로어 맨 윗줄 = 연도 선택 탭(전체 · 2027년 · 2026년 — DB 콘티 연도 + 올해/내년 기본, 최신순)
     · 연도를 고르면 아랫줄 월 선택 탭이 그 연도 월만으로 필터 (2027년 0건이면 「2027년 콘티가 아직 없어요」 + 새 콘티 만들기)
     · 날짜 탭 → 즉시 필터 적용 + 드로어 자동 닫힘 · 검색어 + 연도 + 날짜 AND
     · 목록은 연도별 그룹 헤더(2027년 / 2026년 · 29개)로 구분 · 날짜 배지는 26.12.11(금) × · 연도만 고르면 2026년 × */
  /* v4.3.11: 콘티 연도 상한 = 2027년 — 해가 바뀌어도(2027-01-01~) 2028년 같은 빈 미래 연도 탭·월·금요일 칩을 만들지 않는다.
     DB에 실제 그 연도 콘티가 저장돼 있으면 DB 연도는 그대로 포함(아래 첫 줄) · 올해/내년 기본 연도는 2027년까지만 추가 */
  var CONTI_YEAR_MAX = 2027;
  function contiYearsInfo() {
    var c = RC();
    var set = {};
    c.contiDates().forEach(function (dt) { var y = String(dt).slice(0, 4); if (/^\d{4}$/.test(y)) set[y] = 1; });
    var now = new Date().getFullYear();
    if (now <= CONTI_YEAR_MAX) set[String(now)] = 1;           /* 올해 기본 포함 (2027년까지) */
    if (now + 1 <= CONTI_YEAR_MAX) set[String(now + 1)] = 1;   /* 내년 기본 포함 (2026년에만 2027년) */
    return Object.keys(set).sort().reverse();
  }
  function contiYearCount(year) {
    var y = String(year || '');
    if (!y) return RC().contiDates().length;
    return RC().contiDates().filter(function (dt) { return String(dt).slice(0, 4) === y; }).length;
  }
  function contiMonthsInfo(year) {
    var c = RC();
    var y = String(year || '');
    var map = {};
    c.contiDates().forEach(function (dt) {
      if (y && String(dt).slice(0, 4) !== y) return;
      var ym = String(dt).slice(0, 7); if (/^\d{4}-\d{2}$/.test(ym)) map[ym] = (map[ym] || 0) + 1;
    });
    return Object.keys(map).sort().reverse().map(function (ym) { return { ym: ym, n: map[ym] }; });
  }
  function contiFilteredList() {
    var c = RC();
    var dates = c.contiDates().slice().reverse();   /* 최신 날짜 먼저 */
    var q = String(UI.contiQ || '').trim().toLowerCase();
    var day = String(UI.contiDay || '');
    var year = String(UI.contiYear || '');
    var list = [];
    dates.forEach(function (dt) { var cf = c.contiFor(dt); if (cf) list.push({ date: dt, cf: cf }); });
    if (year) list = list.filter(function (x) { return x.date.slice(0, 4) === year; });
    if (day) list = list.filter(function (x) { return x.date === day; });
    if (q) {
      list = list.filter(function (x) {
        var songs = c.songsFor(x.date).map(function (s) { return s.title || ''; }).join(' ');
        var hay = [x.cf.title || '', x.cf.service_tag || '', x.cf.subtitle || '', x.cf.emphasis || '', x.date, songs].join(' ').toLowerCase();
        return hay.indexOf(q) >= 0;
      });
    }
    return list;
  }
  /* v4.3.2: 그 달의 금요일 날짜 전부 (오름차순) */
  function contiFridaysOfMonth(ym) {
    var y = parseInt(ym.slice(0, 4), 10), m = parseInt(ym.slice(5, 7), 10);
    var out = [], d = new Date(y, m - 1, 1);
    while (d.getMonth() === m - 1) {
      if (d.getDay() === 5) out.push(ymd(d));
      d.setDate(d.getDate() + 1);
    }
    return out;
  }
  function contiDayLabel(dt, withWeek, withYear) {
    var p = String(dt).split('-');
    var d = parseYmd(dt);
    var lbl = withYear ? (p[0].slice(2, 4) + '.' + parseInt(p[1], 10) + '.' + parseInt(p[2], 10)) : (parseInt(p[1], 10) + '/' + parseInt(p[2], 10));
    if (withWeek) lbl += '(' + WD[d.getDay()] + ')';
    return lbl;
  }
  /* v4.3.4: 드로어에서 보고 있는 달 — 고른 달(그 연도 범위 안) → 날짜 필터의 달 → 그 연도에서 가장 최근 콘티 달
     ''(전체)는 월 탭을 '전체'로 고른 뒤에만 · 콘티가 없는 연도(2027)는 '' → 빈 안내 */
  function contiDrawerYm() {
    var v = UI.contiDrawerYm;
    var year = String(UI.contiYear || '');
    if (v !== null && v !== undefined) {
      v = String(v);
      if (!v) return '';
      if (!year || v.slice(0, 4) === year) return v;
    }
    if (UI.contiDay && (!year || String(UI.contiDay).slice(0, 4) === year)) return String(UI.contiDay).slice(0, 7);
    var ms = contiMonthsInfo(year);
    return ms.length ? ms[0].ym : '';
  }
  /* v4.3.4: 드로어 날짜 격자 — 연도 범위 안에서 달을 고르면 그 달 날짜를 오름차순(달력 순서)으로:
     콘티 있는 날(특별예배 포함 · 네이비+점) + 콘티 없는 금요일(점선 회색). '전체'면 그 연도(또는 전체) 콘티 날 최신순 */
  function contiDrawerDates(ym, year) {
    var c = RC();
    var y = String(year || '');
    var dates = c.contiDates().filter(function (dt) { return !y || String(dt).slice(0, 4) === y; });
    var hasMap = {};
    dates.forEach(function (dt) { hasMap[dt] = true; });
    var out = [];
    if (ym) {
      dates.forEach(function (dt) { if (dt.slice(0, 7) === ym) out.push({ date: dt, has: true }); });
      contiFridaysOfMonth(ym).forEach(function (dt) { if (!hasMap[dt]) out.push({ date: dt, has: false }); });
      out.sort(function (a, b) { return a.date < b.date ? -1 : (a.date > b.date ? 1 : 0); });
    } else {
      dates.slice().reverse().forEach(function (dt) { out.push({ date: dt, has: true }); });
    }
    return out;
  }
  /* v4.3.4: 드로어 맨 윗줄 — 연도 선택 탭 (전체 · 2027년 · 2026년 · 최신순) */
  function contiDrawerYearsHtml(year) {
    var years = contiYearsInfo();
    var h = '<div class="cf-years" id="contiYears" role="tablist" aria-label="콘티 연도 선택">';
    h += '<button type="button" class="cf-chip cf-ychip' + (!year ? ' on' : '') + '" data-act="conti-year" data-year="" role="tab" aria-selected="' + (!year ? 'true' : 'false') + '">전체</button>';
    years.forEach(function (y) {
      var on = (String(year) === y);
      h += '<button type="button" class="cf-chip cf-ychip' + (on ? ' on' : '') + '" data-act="conti-year" data-year="' + esc(y) + '" role="tab" aria-selected="' + (on ? 'true' : 'false') + '">' + esc(y) + '년</button>';
    });
    return h + '</div>';
  }
  function contiDrawerMonthsHtml(year, ym) {
    var months = contiMonthsInfo(year);
    var years = {};
    if (!year) months.forEach(function (m) { years[m.ym.slice(0, 4)] = 1; });
    var multiYear = Object.keys(years).length > 1;
    var h = '<div class="cf-months" id="contiMonths" role="tablist" aria-label="콘티 월 선택">';
    h += '<button type="button" class="cf-chip' + (!ym ? ' on' : '') + '" data-act="conti-month" data-ym="" role="tab" aria-selected="' + (!ym ? 'true' : 'false') + '">전체</button>';
    months.forEach(function (m) {
      var lbl = (multiYear ? m.ym.slice(2, 4) + '년 ' : '') + parseInt(m.ym.slice(5, 7), 10) + '월';
      var on = (ym === m.ym);
      h += '<button type="button" class="cf-chip' + (on ? ' on' : '') + '" data-act="conti-month" data-ym="' + esc(m.ym) + '" role="tab" aria-selected="' + (on ? 'true' : 'false') + '">' + lbl + ' <span class="cf-n">(' + m.n + ')</span></button>';
    });
    return h + '</div>';
  }
  function contiDrawerHtml() {
    var year = String(UI.contiYear || '');
    var ym = contiDrawerYm();
    var tiles = contiDrawerDates(ym, year);
    var curD = String(UI.contiDay || '');
    var ynone = !!year && !contiYearCount(year);
    var h = '<div class="cf-drawer-h"><span class="cf-drawer-k">날짜로 찾기</span><button type="button" class="cf-drawer-close" data-act="conti-drawer-close">닫기</button></div>';
    h += contiDrawerYearsHtml(year);
    h += contiDrawerMonthsHtml(year, ym);
    h += '<div class="cf-grid" id="contiDays" role="group" aria-label="콘티 날짜 선택">';
    if (!tiles.length) {
      if (ynone) {
        h += '<div class="cf-grid-empty cf-year-none" id="contiYearNone"><span class="cf-year-none-t">' + esc(year) + '년 콘티가 아직 없어요</span>' +
          (isExec() ? '<button type="button" class="cf-new-btn" data-act="conti-new">＋ 새 콘티 만들기</button>' : '') + '</div>';
      } else {
        h += '<div class="cf-grid-empty">' + (ym ? '이 달에는 콘티가 없어요.' : '아직 콘티가 없어요.') + '</div>';
      }
    }
    tiles.forEach(function (x) {
      var on = (x.date === curD);
      var d = parseYmd(x.date);
      var week = !!ym || d.getDay() !== 5;   /* 월 보기 = 요일 표시 · 전체 보기 = 금요일이 아닌 특별예배만 (일) */
      var cls = 'cf-tile' + (x.has ? ' has' : '') + (on ? ' on' : '');
      h += '<button type="button" class="' + cls + '" data-act="conti-day" data-date="' + esc(x.date) + '" data-has="' + (x.has ? '1' : '0') + '" aria-pressed="' + (on ? 'true' : 'false') + '" aria-label="' + esc(x.date + (x.has ? ' 콘티' : ' 콘티 없음')) + '">' +
        (x.has ? '<i class="cf-day-dot" aria-hidden="true"></i>' : '') +
        '<span class="cf-tile-t">' + esc(contiDayLabel(x.date, week)) + '</span>' +
      '</button>';
    });
    h += '</div>';
    return h;
  }
  /* v4.3.4: 검색창 바로 아래 배지 — 날짜가 있으면 「📅 26.12.11(금) ×」(연도까지 표시) · 연도만 있으면 「2026년 ×」
     × 누르면 날짜만 해제(연도 필터는 남음 — 한 단계씩) · 연도 배지 × 또는 전체 보기 → 연도까지 해제 */
  function contiDateBadgeHtml() {
    var d = String(UI.contiDay || '');
    var y = String(UI.contiYear || '');
    var h = '';
    if (d) {
      h += '<button type="button" class="cf-badge" id="contiDateBadge" data-act="conti-badge-clear" aria-label="날짜 필터 해제">' +
        '<span class="cf-badge-t">📅 ' + esc(contiDayLabel(d, true, true)) + '</span><span class="cf-badge-x" aria-hidden="true">×</span>' +
      '</button>';
    } else if (y) {
      h += '<button type="button" class="cf-badge cf-badge-year" id="contiYearBadge" data-act="conti-year-badge-clear" aria-label="연도 필터 해제">' +
        '<span class="cf-badge-t">' + esc(y) + '년</span><span class="cf-badge-x" aria-hidden="true">×</span>' +
      '</button>';
    }
    return '<div class="cf-badges" id="contiBadges"' + (h ? '' : ' hidden') + '>' + h + '</div>';
  }
  function syncContiDrawer() {
    var dr = document.getElementById('contiDrawer');
    var btn = document.querySelector('.cs-cal-btn');
    if (btn) { btn.classList.toggle('on', !!UI.contiDrawer); btn.setAttribute('aria-expanded', UI.contiDrawer ? 'true' : 'false'); }
    if (dr) { dr.hidden = !UI.contiDrawer; if (UI.contiDrawer) dr.innerHTML = contiDrawerHtml(); }
  }
  /* v4.3.4: 검색어 입력·배지 해제·연도 탭 → 목록/메타/배지만 즉시 다시 그림 (검색창·드로어 상태 유지) */
  function refreshContiList() {
    var cl = document.getElementById('contiList'); if (cl) cl.innerHTML = contiListHtml();
    var cm = document.getElementById('contiMeta'); if (cm) cm.innerHTML = contiMetaHtml();
    var cb = document.getElementById('contiBadges'); if (cb) cb.outerHTML = contiDateBadgeHtml();
  }
  function contiMetaHtml() {
    var n = contiFilteredList().length;
    var q = String(UI.contiQ || '').trim();
    var day = String(UI.contiDay || '');
    var year = String(UI.contiYear || '');
    var base = day ? day : (year ? year + '년' : '전체');
    return '<span>' + esc(base + (q ? ' 검색 결과' : ' 콘티')) + '</span><b>' + n + '개</b>';
  }
  /* v4.3.4: 목록 연도별 그룹 헤더 — 「2026년 · 29개」 (빈 연도는 「2027년」 + 「2027년 콘티가 아직 없어요」 카드) */
  function contiYearHeadHtml(year, n) {
    return '<div class="cs-year-head" data-year="' + esc(year) + '"><b class="cs-year-t">' + esc(year) + '년</b>' +
      (n != null ? ' <span class="cs-year-n">· ' + n + '개</span>' : '') + '</div>';
  }
  function contiYearEmptyCardHtml(year, canReset) {
    var isE = isExec();
    return '<div class="cs-card cf-empty cs-year-empty" id="contiEmpty">' +
      '<div class="empty-note">' + esc(year) + '년 콘티가 아직 없어요' + (isE ? ' — 「새 콘티 만들기」로 첫 콘티를 올려 보세요.' : '') + '</div>' +
      (isE ? '<div class="cf-empty-act"><button type="button" class="cf-reset-btn" data-act="conti-new">＋ 새 콘티 만들기</button></div>' : '') +
      (canReset ? '<div class="cf-empty-act cf-empty-act2"><button type="button" class="cf-reset-link" data-act="conti-filter-reset">전체 보기</button></div>' : '') +
    '</div>';
  }
  function contiCardHtml(x, c) {
    var cf = x.cf, dt = x.date;
    var songs = c.songsFor(dt);
    return '<button type="button" class="conti-card" data-act="conti-open" data-date="' + esc(dt) + '">' +
      '<span class="cs-cc-ic">' + ICON.list + '</span>' +
      '<span class="cs-cc-main">' +
        '<span class="cs-cc-date">' + esc(dt) + ' · ' + esc(cf.service_tag || '예배') + '</span>' +
        '<b class="cs-cc-title">' + esc(contiDisplayTitle(dt, cf)) + '</b>' +
        (cf.subtitle ? '<span class="cs-cc-sub">' + esc(cf.subtitle) + '</span>' : (cf.emphasis ? '<span class="cs-cc-sub">' + esc(cf.emphasis) + '</span>' : '')) +
        '<span class="cs-cc-chips"><i class="cs-chip blue">곡 ' + songs.length + '개</i><i class="cs-chip gray">' + contiStatusLabel(cf) + '</i></span>' +
      '</span>' +
      '<span class="cs-cc-arrow">›</span>' +
    '</button>';
  }
  function contiListHtml() {
    var c = RC();
    var list = contiFilteredList();
    var q = String(UI.contiQ || '').trim();
    var curD = String(UI.contiDay || '');
    var year = String(UI.contiYear || '');
    var total = c.contiDates().length;
    var years = contiYearsInfo();
    if (!list.length) {
      if (year && !contiYearCount(year)) {
        return contiYearHeadHtml(year, null) + contiYearEmptyCardHtml(year, true);
      }
      var msg;
      if (curD) msg = c.contiFor(curD) ? '검색어에 맞는 콘티가 없어요.' : '그 날짜 콘티가 없어요';
      else if (q) msg = '검색 결과가 없어요.';
      else msg = isExec() ? '아직 콘티가 없어요 — 위 「+ 새 콘티 만들기」로 만들어 보세요.' : '아직 올라온 콘티가 없어요. 팀장·임원이 콘티를 만들면 여기에 보여요.';
      var canReset = total > 0 && (q || curD || year);
      return '<div class="cs-card cf-empty" id="contiEmpty"><div class="empty-note">' + msg + '</div>' +
        (canReset ? '<div class="cf-empty-act"><button type="button" class="cf-reset-btn" data-act="conti-filter-reset">전체 보기</button></div>' : '') +
        '</div>';
    }
    var groups = {};
    list.forEach(function (x) { var y = x.date.slice(0, 4); (groups[y] = groups[y] || []).push(x); });
    var ylist = Object.keys(groups).filter(function (y) { return groups[y] && groups[y].length; }).sort().reverse();   /* v4.3.11: 콘티가 있는 연도는 years 목록 밖이어도(DB 실데이터) 표시 */
    var showEmptyYears = !q && !curD && !year;   /* 전체 보기 — 올해·내년 중 아직 콘티 없는 연도(2027년)도 그룹 헤더로 */
    var html = '';
    (showEmptyYears ? years : ylist).forEach(function (y) {
      var items = groups[y] || [];
      if (!items.length) {
        html += contiYearHeadHtml(y, null) + contiYearEmptyCardHtml(y, false);
        return;
      }
      html += contiYearHeadHtml(y, items.length);
      html += items.map(function (x) { return contiCardHtml(x, c); }).join('');
    });
    return html;
  }

  function renderConti() {
    var host = document.getElementById('tab-conti');
    host.classList.add('conti-studio');
    if (!cloudOn()) {
      if (!loggedIn()) {
        host.innerHTML = '<div class="cs-page" style="padding-top:14px">' +
          loginNoticeHtml('로그인하면 팀 콘티가 열려요', '콘티 실시간 동기화 · 곡 정보 · 악보 보기는 로그인 후 이용할 수 있어요.<br>연습실 5종(메트로놈·튜너·싱어·코드표·드럼)은 로그인 없이도 바로 써요.') + '</div>';
      } else {
        host.innerHTML = '<div class="cs-page" style="padding-top:14px"><div class="cs-card"><span class="small muted">팀 데이터를 불러오는 중…</span></div></div>';
      }
      return;
    }
    if (UI.contiView === 'detail' && UI.contiDate && RC().contiFor(UI.contiDate)) {
      renderContiDetail(host);
      return;
    }
    UI.contiView = 'list';
    var isE = isExec();
    var sub = (UI.contiSub === 'sheet') ? 'sheet' : 'list';
    UI.contiSub = sub;
    var headHtml = sub === 'sheet'
      ? '<header class="cs-list-head cs-list-head-sheet"><div class="cs-lh-row"><h1 id="contiHeadTitle">악보 자료실</h1><span class="cs-lh-count" id="contiSheetCount">악보 ' + ((RC().sheets ? RC().sheets().length : 0)) + '개</span></div><p>예배에 쓰는 악보만 모아 뒀어요. 같은 곡은 한 카드로 묶여 있어요.</p></header>'
      : '<header class="cs-list-head"><h1 id="contiHeadTitle">콘티 목록</h1><p>예배 순서를 정리하고 팀과 함께 준비하세요.</p></header>';
    var paneHtml;
    if (sub === 'sheet') {
      paneHtml = '<div class="cs-sheet-pane" id="contiSheetPane" role="tabpanel" aria-label="악보 자료실">' + libraryContentHtml(true) + '</div>';
    } else {
      paneHtml = '<div class="cs-list-top" id="contiListTop">' +
        '<div class="cs-search-wrap" id="contiSearchWrap">' +
          '<div class="cs-search cs-search-list">' + ICON.search +
            '<input id="contiSearch" type="search" placeholder="콘티 제목 · 예배 이름 · 설명 검색" maxlength="40" value="' + esc(UI.contiQ || '') + '" enterkeyhint="search" autocomplete="off">' +
            '<button type="button" class="cs-cal-btn' + (UI.contiDrawer ? ' on' : '') + '" data-act="conti-drawer-toggle" aria-label="날짜로 찾기" aria-expanded="' + (UI.contiDrawer ? 'true' : 'false') + '">📅</button>' +
          '</div>' +
          contiDateBadgeHtml() +
          '<div class="cf-drawer" id="contiDrawer"' + (UI.contiDrawer ? '' : ' hidden') + '>' + (UI.contiDrawer ? contiDrawerHtml() : '') + '</div>' +
        '</div>' +
        (isE
          ? '<div class="cs-list-actions">' +
              '<button class="cs-btn-blue" type="button" data-act="conti-new">＋ 새 콘티 만들기</button>' +
              '<button class="cs-btn-out" type="button" data-act="conti-kakao">' + ICON.chat + '카톡으로 등록</button>' +
            '</div>'
          : '') +
      '</div>' +
      '<div class="cs-list-meta" id="contiMeta">' + contiMetaHtml() + '</div>' +
      '<div class="conti-list" id="contiList">' + contiListHtml() + '</div>';
    }
    host.innerHTML = '<div class="cs-page cs-list" data-conti-sub="' + sub + '">' +
      headHtml +
      contiSubTabsHtml(sub) +
      paneHtml +
    '</div>';
  }

  /* ── v4.3.8: 콘티 탭 상단 전환 탭 [콘티 목록 | 악보] — 딥 네이비 · 골드 · 웜 크림 ── */
  function contiSubTabsHtml(sub) {
    return '<div class="cs-subtabs" id="contiSubtabs" role="tablist" aria-label="콘티 화면 전환">' +
      '<button type="button" role="tab" id="contiSubList" class="cs-subtab' + (sub === 'list' ? ' on' : '') + '" data-act="conti-sub" data-csub="list" aria-selected="' + (sub === 'list' ? 'true' : 'false') + '">' + ICON.list + '<span>콘티 목록</span></button>' +
      '<button type="button" role="tab" id="contiSubSheet" class="cs-subtab' + (sub === 'sheet' ? ' on' : '') + '" data-act="conti-sub" data-csub="sheet" aria-selected="' + (sub === 'sheet' ? 'true' : 'false') + '">' + ICON.book + '<span>악보</span></button>' +
    '</div>';
  }

  function renderContiDetail(host) {
    var date = UI.contiDate;
    var c = RC();
    var cf = c.contiFor(date);
    if (!cf) { UI.contiView = 'list'; renderConti(); return; }
    var songs = c.songsFor(date);
    var isE = isExec();
    var title = contiDisplayTitle(date, cf);

    var hero = '<div class="cs-back-row"><button class="cs-back" type="button" data-act="conti-back">‹ 콘티 목록</button></div>' +
      '<div class="cs-hero">' +
        '<div class="cs-hero-date">' + esc(date) + ' · ' + esc(cf.service_tag || '예배') + '</div>' +
        '<h1 class="cs-hero-title">' + esc(title) + '</h1>' +
        (cf.subtitle ? '<p class="cs-hero-sub">' + esc(cf.subtitle) + '</p>' : '') +
        '<div class="cs-hero-chips"><span class="cs-chip blue">곡 ' + songs.length + '개</span><span class="cs-chip gray">' + contiStatusLabel(cf) + '</span></div>' +
      '</div>';

    var acts = '<button class="cs-btn-blue" type="button" data-act="conti-play">' + ICON.play + '<span>콘티 연속 재생 시작</span></button>';
    if (isE) {
      acts += '<div class="cs-grid2">' +
          '<button class="cs-btn-out" type="button" data-act="conti-card">' + ICON.card + '송리스트 카드</button>' +
          '<button class="cs-btn-out" type="button" data-act="conti-print">' + ICON.print + 'PDF 만들기</button>' +
          '<button class="cs-btn-out" type="button" data-act="conti-edit">' + ICON.edit + '수정</button>' +
          '<button class="cs-btn-out" type="button" data-act="conti-dup">' + ICON.copy + '복제</button>' +
        '</div>' +
        '<div class="cs-mini-row">' +
          '<button class="cs-btn-out sm" type="button" data-act="conti-refresh">' + ICON.refresh + '새로고침</button>' +
          '<button class="cs-btn-out sm danger" type="button" data-act="conti-del">' + ICON.trash + '삭제</button>' +
        '</div>';
    }

    var emCard = (cf.emphasis || isE) ? '<div class="cs-card cs-em">' +
        '<div class="cs-em-h"><span>전체 강조사항</span>' + (isE ? '<button class="mini-btn" type="button" data-act="conti-edit" aria-label="강조사항 수정">' + ICON.edit + '</button>' : '') + '</div>' +
        '<div class="cs-em-b">' + (cf.emphasis ? esc(cf.emphasis) : '<span class="cs-ment-empty">아직 강조사항이 없어요 — 「수정」에서 예배 전체 포인트를 적어 주세요.</span>') + '</div>' +
      '</div>' : '';

    var songHtml = songs.length ? songs.map(function (s, i) { return songCardHtml(s, i, songs.length); }).join('')
      : '<div class="cs-card"><div class="empty-note">' + (isE ? '아직 곡이 없어요 — 아래 「+ 곡 추가」로 이번 예배 찬양을 넣어 보세요.' : '아직 올라온 곡이 없어요.') + '</div></div>';

    var memos = getMemos(date);
    var memoRows = memos.length ? memos.map(function (m) {
      return '<div class="cs-memo"><div class="cs-memo-main">' +
        '<div class="cs-memo-au"><span>' + esc(m.author_name || '팀원') + '</span>' + (m.at ? '<em>' + esc(fmtCommentAt(m.at)) + '</em>' : '') + '</div>' +
        '<div class="cs-memo-tx">' + esc(m.text) + '</div></div>' +
        (isE ? '<button class="cs-memo-del" type="button" data-act="memo-del" data-id="' + esc(m.id) + '" aria-label="댓글 삭제">' + ICON.trash + '</button>' : '') +
      '</div>';
    }).join('') : '<div class="cs-cm-empty">아직 댓글이 없습니다. 첫 의견을 남겨보세요.</div>';

    var cmCard = '<div class="cs-card cs-comments" id="contiComments">' +
      '<div class="cs-cm-head"><span class="cs-cm-ic">' + ICON.chat + '</span><b>콘티 의견 / 댓글</b><span class="cs-cm-tag">' + esc(cf.service_tag || '예배') + ' 콘티</span><span class="cs-cm-n">' + memos.length + '개</span><button class="cs-cm-refresh" type="button" data-act="conti-refresh" aria-label="새로고침">↻</button></div>' +
      '<p class="cs-cm-sub">곡 순서와 예배 준비에 관한 의견을 팀과 함께 남겨보세요.</p>' +
      (isE
        ? '<textarea id="memoInput" class="cs-cm-inp" maxlength="1000" placeholder="콘티 확인, 질문, 추가 안내를 남겨보세요."></textarea>' +
          '<div class="cs-cm-foot"><span class="cs-cm-count" id="memoCount">0/1000자</span><button class="cs-cm-btn" id="memoAdd" type="button" data-act="memo-add" disabled>댓글 등록</button></div>'
        : '<div class="cs-cm-ro">댓글 작성·삭제는 팀장·임원만 할 수 있어요 (읽기 전용)</div>') +
      '<div class="cs-cm-list">' + memoRows + '</div>' +
    '</div>';

    var shareCard = '<div class="cs-card cs-share" id="contiShare">' +
      '<div class="cs-share-h">' + ICON.share + '<b>공개 콘티 공유</b></div>' +
      '<p>카톡으로 바로 보내거나, 다른 기기·백업용으로 콘티를 내보낼 수 있습니다.</p>' +
      '<button class="cs-btn-blue" type="button" data-act="copy-kakao">' + ICON.copy + '<span>카톡 요약 복사</span></button>' +
      '<button class="cs-btn-soft" type="button" data-act="conti-json-share">' + ICON.upload + '<span>백업 JSON 공유</span></button>' +
    '</div>';

    var orderItems = getConti(date);
    var orderDone = orderItems.filter(function (it) { return it.done; }).length;
    var orderAcc = '<details class="acc cs-order-acc" id="orderAcc"' + (UI.orderOpen ? ' open' : '') + '><summary><span><b>예배 순서 체크리스트</b><em>' + orderDone + ' / ' + orderItems.length + ' 완료</em></span><i></i></summary><div class="acc-body">' + orderContiBodyHtml(orderItems) + '</div></details>';

    host.innerHTML = '<div class="cs-page cs-detail">' + hero + acts + emCard +
      '<div class="cs-sec-head"><div><h2>곡 목록</h2><p>곡을 선택하면 상세 정보와 악보를 열 수 있어요.</p></div><div class="cs-sec-r"><span class="cs-chip blue">' + songs.length + '곡</span></div></div>' +
      '<div class="song-list" id="songList">' + songHtml + '</div>' +
      (isE ? '<button class="cs-btn-out cs-add-song" type="button" data-act="song-add">＋ 곡 추가</button>' : '') +
      cmCard + shareCard + orderAcc +
    '</div>';
  }

  /* v4.1 전조 컨트롤 바 — 곡 카드 안에 −1/+1 · 키 선택 · 카포 추천 · 임원 저장 */
  function tpBarHtml(s) {
    if (!s) return '';
    var base = String(s.key || '').trim();
    var off = tpOffset(s.id);
    var eff = effKeyOf(s) || base;
    var isE = isExec();
    var canTp = !!base && !!parseKeyExpr(base);
    var diff = off ? ((off > 0 ? '+' : '') + off + '반음') : '';
    var capo = canTp ? capoRecommend(eff, base) : null;
    var capoTxt = (off && capo && capo.capo > 0) ? ('카포 ' + capo.capo + ' · ' + capo.shape + '폼') : '';
    var saved = tpSavedFrom()[s.id];
    var canRestore = isE && !off && saved && saved.to === base && saved.from && saved.from !== base;
    var h = '<div class="tp-bar' + (off ? ' on' : '') + '" data-tp-song="' + esc(s.id) + '">';
    h += '<div class="tp-head">' +
      '<span class="tp-tag">전조</span>' +
      (base
        ? '<span class="tp-flow"><span class="tp-orig">원키 <b>' + esc(base) + '</b></span>' +
            (off ? '<i class="tp-arr" aria-hidden="true">→</i><b class="tp-now">' + esc(eff) + '</b><em class="tp-diff">' + esc(diff) + '</em>' : '') +
          '</span>'
        : '<span class="tp-flow tp-none">키 미입력</span>') +
      (capoTxt ? '<span class="tp-capo">' + esc(capoTxt) + '</span>' : '') +
      '</div>';
    if (!canTp) {
      h += '<div class="tp-note">키가 비어 있어요' + (isE ? ' — 「수정」에서 키를 고르면 전조할 수 있어요.' : '.') + '</div>';
      return h + '</div>';
    }
    h += '<div class="tp-ctrl">' +
      '<button type="button" class="tp-btn tp-step" data-act="tp-step" data-id="' + esc(s.id) + '" data-d="-1" aria-label="반음 내리기">−1</button>' +
      '<button type="button" class="tp-btn tp-step" data-act="tp-step" data-id="' + esc(s.id) + '" data-d="1" aria-label="반음 올리기">+1</button>' +
      '<button type="button" class="tp-btn tp-pick" data-act="tp-pick" data-id="' + esc(s.id) + '" aria-expanded="false">키 선택 ▾</button>' +
      '<button type="button" class="tp-btn tp-code" data-act="tp-code" data-id="' + esc(s.id) + '">연습실 코드표</button>' +
      (isE ? '<button type="button" class="tp-btn tp-save" data-act="tp-save" data-id="' + esc(s.id) + '"' + (off ? '' : ' disabled') + '>현재 키로 저장</button>' : '') +
      (canRestore ? '<button type="button" class="tp-btn tp-restore" data-act="tp-restore" data-id="' + esc(s.id) + '">저장 전 키(' + esc(saved.from) + ')로</button>' : '') +
      '<button type="button" class="tp-btn tp-reset" data-act="tp-reset" data-id="' + esc(s.id) + '"' + (off ? '' : ' disabled') + '>원래 키로</button>' +
      '</div>';
    h += '<div class="tp-grid" hidden>' + SONG_KEYS.map(function (k) {
      return '<button type="button" class="tp-kchip' + (eff === k ? ' on' : '') + '" data-act="tp-set" data-id="' + esc(s.id) + '" data-k="' + k + '">' + k + '</button>';
    }).join('') + '</div>';
    var note = '';
    if (off && isE) note = '미리 보기 중 — 「현재 키로 저장」을 누르면 팀원 화면에도 반영돼요';
    else if (off) note = '내 기기에만 보이는 전조 미리보기예요 (원래 키는 그대로)';
    else if (canRestore) note = '저장 전 키(' + saved.from + ')로 되돌릴 수 있어요';
    if (note) h += '<div class="tp-note">' + esc(note) + '</div>';
    return h + '</div>';
  }

  function songCardHtml(s, i, total) {
    var isE = isExec();
    var hasYt = !!ytId(s.yt);
    var sheet = (s.sheet_id && RC().sheetById) ? RC().sheetById(s.sheet_id) : null;
    var keyTxt = effKeyOf(s) || '—';
    var off = tpOffset(s.id);
    var bpmTxt = s.bpm ? String(s.bpm) : '—';
    var capoTxt = Number(s.capo) > 0 ? String(s.capo) : '0';
    var formSeq = songFormOf(s);
    var sheetBtn = sheet
      ? '<button class="cs-sheet-btn" type="button" data-act="sheet-view" data-id="' + esc(sheet.id) + '">' + ICON.note + '악보 보기' + (sheet.song_key ? '<em>' + esc(sheet.song_key) + '</em>' : '') + '</button>'
      : (isE ? '<button class="cs-sheet-btn off" type="button" data-act="song-open" data-id="' + s.id + '">＋ 악보 연결</button>' : '');
    var showBox = isE || !!s.ment || !!sheet;
    var mentBox = showBox ? '<div class="cs-ment-box">' +
        '<div class="cs-ment-k">' + ICON.quote + '곡 위 멘트/기도</div>' +
        (s.ment ? '<div class="cs-ment-v">' + esc(s.ment) + '</div>' : (isE ? '<div class="cs-ment-v cs-ment-empty">아직 멘트가 없어요 — 곡을 눌러 적어 주세요.</div>' : '')) +
        (sheetBtn ? '<div class="cs-ment-acts">' + sheetBtn + '</div>' : '') +
      '</div>' : '';
    var admin = isE ? '<div class="cs-song-admin">' +
        '<button class="mini-btn txt" type="button" data-act="song-open" data-id="' + s.id + '">' + ICON.edit + '수정</button>' +
        '<button class="mini-btn" type="button" data-act="song-move" data-id="' + s.id + '" data-dir="up" aria-label="위로"' + (i === 0 ? ' disabled' : '') + '>▲</button>' +
        '<button class="mini-btn" type="button" data-act="song-move" data-id="' + s.id + '" data-dir="down" aria-label="아래로"' + (i === total - 1 ? ' disabled' : '') + '>▼</button>' +
      '</div>' : '';
    return '<div class="song-block">' +
      '<div class="song-card" data-act="song-open" data-id="' + s.id + '">' +
        '<div class="cs-song-top">' +
          '<div class="cs-song-l">' +
            '<span class="cs-song-no">' + (i + 1) + '</span>' +
          '</div>' +
          '<div class="cs-song-main">' +
            '<div class="cs-song-title">' + esc(s.title || '제목 없는 곡') + '</div>' +
            (hasYt ? '<div><span class="cs-yt">YouTube</span></div>' : '') +
            '<div class="cs-song-meta">연습키 ' + esc(keyTxt) + (off ? ' <em class="cs-song-orig">원키 ' + esc(s.key || '—') + '</em>' : '') + ' · 카포 ' + esc(capoTxt) + ' · BPM ' + esc(bpmTxt) + '</div>' +
            '<div class="cs-song-form">' + (keyTxt !== '—' ? esc(keyTxt) + '폼' : '기본폼') + '</div>' +
            '<div class="cs-song-forms" data-form-seq="' + esc(formSeq.join('>')) + '">' + formChipsHtml(formSeq) + '</div>' +
          '</div>' +
          '<button class="cs-song-thumb" type="button" data-act="song-open" data-id="' + s.id + '" aria-label="곡 상세">' + ICON.music + '</button>' +
        '</div>' +
        tpBarHtml(s) +
        mentBox + admin +
      '</div>' +
    '</div>';
  }

  function fmtCommentAt(ts) {
    var d = new Date(Number(ts) || 0);
    if (!d.getTime()) return '';
    return (d.getMonth() + 1) + '.' + String(d.getDate()).padStart(2, '0') + ' ' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
  }
  function fmtRate(r) {
    var v = Math.round(Number(r || 1) * 100) / 100;
    return (Math.round(v * 100) % 100 === 0 ? String(Math.round(v)) : String(v)) + 'x';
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

  /* v4.1 코드 기호 한 개를 반음 이동 (예: Cmaj7 +2 → Dmaj7 · C/E +2 → D/Gb) */
  function transposeChord(chord, semis) {
    var n = ((Math.round(Number(semis) || 0) % 12) + 12) % 12;
    if (!n) return chord;
    var m = String(chord).match(/^([A-G][#b♯♭]?)(.*)$/);
    if (!m) return chord;
    var pc = pcOfNote(m[1]); if (pc < 0) return chord;
    var rest = m[2] || '', bass = '', sl = rest.indexOf('/');
    if (sl >= 0) { bass = rest.slice(sl + 1); rest = rest.slice(0, sl); }
    var out = KEY_NAMES[(pc + n) % 12] + rest;
    if (bass) { var bpc = pcOfNote(bass); out += '/' + (bpc < 0 ? bass : KEY_NAMES[(bpc + n) % 12]); }
    return out;
  }
  function transposeChordText(txt, semis) {
    var n = ((Math.round(Number(semis) || 0) % 12) + 12) % 12;
    if (!n) return String(txt || '');
    return String(txt || '').replace(/(^|[\s→·\/,])([A-G][#b♯♭]?)/g, function (m, pre, note) {
      var pc = pcOfNote(note);
      return pc < 0 ? m : (pre + KEY_NAMES[(pc + n) % 12]);
    });
  }
  /* 코드 진행 사전 (연습실에서도 사용) — v4.1: UI.codeKey 가 있으면 그 키로 전조해서 보여준다 (콘티 전조 연동) */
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

    var codeKey = String(UI.codeKey || '').trim();
    var codePc = codeKey ? pcOfNote(codeKey) : -1;
    var semis = codePc >= 0 ? codePc : 0;   /* C 기준 진행을 codeKey로 전조 */
    var keyChips = '<div class="code-keys" role="group" aria-label="코드표 키 고르기">' +
      '<button type="button" class="ck-chip' + (codePc < 0 ? ' on' : '') + '" data-act="code-key" data-k="">C·G 기본</button>' +
      SONG_KEYS.map(function (k) {
        return '<button type="button" class="ck-chip' + (codeKey === k ? ' on' : '') + '" data-act="code-key" data-k="' + k + '">' + k + '</button>';
      }).join('') + '</div>';

    var list = PROGS.filter(function (p) { return UI.mood === 'all' || p.when.indexOf(UI.mood) !== -1; });
    if (!list.length) list = PROGS;
    var cards = list.map(function (p) {
      function chords(arr, g) {
        return arr.map(function (c) { return '<span class="chord' + (g ? ' g' : '') + '">' + esc(c) + '</span>'; }).join('<span class="arrow">›</span>');
      }
      var keyRows;
      if (codePc >= 0) {
        var arrT = p.c.map(function (c) { return transposeChord(c, semis); });
        keyRows = '<div class="keyline"><span class="keylabel now">' + esc(codeKey) + '</span><div class="chords">' + chords(arrT, false) + '</div></div>';
      } else {
        keyRows = '<div class="keyline"><span class="keylabel">C</span><div class="chords">' + chords(p.c, false) + '</div></div>' +
          '<div class="keyline"><span class="keylabel g">G</span><div class="chords">' + chords(p.g, true) + '</div></div>';
      }
      return '<div class="pcard">' +
        '<div class="pcard-top"><span class="pcard-no">' + p.no + '</span><span class="pcard-deg">' + p.deg + '</span><span class="pcard-mood">' + p.mood + '</span></div>' +
        keyRows +
        '<div class="pcard-foot"><span class="when">' + p.when + '</span><span class="tip"><b>팁</b>' + p.tip + '</span></div>' +
      '</div>';
    }).join('');

    var subs = SUBS.map(function (s) {
      var subKeys = codePc >= 0
        ? '<div class="sub-keys"><span class="sub-key"><i>' + esc(codeKey) + '</i>' + esc(transposeChordText(s.ckey, semis)) + '</span></div>'
        : '<div class="sub-keys"><span class="sub-key"><i>C</i>' + s.ckey + '</span><span class="sub-key"><i>G</i>' + s.gkey + '</span></div>';
      return '<div class="sub-card">' +
        '<div class="sub-title">' + s.title + ' <em>' + s.en + '</em></div>' +
        subKeys +
        '<div class="sub-desc">' + s.desc + '</div>' +
      '</div>';
    }).join('');

    var sheetUrl = LS.settings.sheetUrl || '';
    return '' +
      '<div class="sh" style="margin-top:16px"><div><div class="sh-k">PLAYBOOK · PART 6</div><div class="sh-t">실전 코드 진행 사전</div></div><div class="sh-r">10가지 · ' + esc(codePc >= 0 ? codeKey + '키' : 'C · G키') + '</div></div>' +
      '<div class="code-key-wrap"><span class="code-key-lbl">키</span>' + keyChips + '</div>' +
      (codePc >= 0 ? '<p class="lead code-now" style="margin-top:8px"><b>' + esc(codeKey) + '키</b>로 전조한 진행이에요 — 콘티에서 고른 키를 그대로 가져왔어요.</p>' : '') +
      chips +
      '<p class="lead" style="margin-top:8px">예배 순간의 분위기를 고르고, <b>' + (codePc >= 0 ? esc(codeKey) + '키 한 줄' : 'C · G 두 줄') + '</b> 중 손에 맞는 키로 바로 꺼내세요. 로마숫자는 음계의 <b>도수</b> — 이름이 아니라 도수로 외워 두면 어떤 키에서도 그대로 쓸 수 있어요.</p>' +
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
    var effKey = effKeyOf(song) || song.key || '';
    var off = tpOffset(song.id);
    var formSeq = songFormOf(song);
    var capoRec = off ? capoRecommend(effKey, song.key) : null;
    var html = '<div class="sv-head"><div class="sv-title">' + esc(song.title) + '</div><div class="song-meta">' +
      (effKey ? '<span class="pill p-navy">연습키 ' + esc(effKey) + '</span>' : '') +
      (off ? '<span class="pill p-soft">원키 ' + esc(song.key || '—') + ' → ' + esc(effKey) + ' (' + (off > 0 ? '+' : '') + off + '반음)</span>' : '') +
      (song.bpm ? '<span class="pill p-gold">♩ ' + esc(song.bpm) + '</span>' : '') +
      (Number(song.capo) > 0 ? '<span class="pill p-soft">카포 ' + esc(song.capo) + '</span>' : '') +
      (capoRec && capoRec.capo > 0 ? '<span class="pill p-soft">추천 카포 ' + capoRec.capo + ' · ' + capoRec.shape + '폼</span>' : '') +
      (yt ? '<span class="pill p-yt">YouTube</span>' : '') + '</div></div>' +
      (formSeq.length ? '<div class="form-line sf-line">' + formChipsHtml(formSeq) + '</div>' : '') +
      (song.ment ? '<div class="card" style="padding:12px;margin-top:10px"><div class="tiny muted" style="font-weight:700">곡 위 멘트 · 기도</div><div class="small" style="margin-top:4px;line-height:1.55">' + esc(song.ment) + '</div></div>' : '') +
      (sheet ? '<button class="sng-sheet big" type="button" data-act="sheet-view" data-id="' + esc(sheet.id) + '" style="margin-top:10px">' + ICON.note + '악보 보기' + (sheet.song_key ? '<em>' + esc(sheet.song_key) + '</em>' : '') + '</button>' : '') +
      (yt ? '<div class="card" style="padding:12px;margin-top:10px"><div class="tiny muted" style="font-weight:700">YouTube</div><a class="link-open" href="' + esc(song.yt) + '" target="_blank" rel="noopener">유튜브에서 열기 →</a></div>' : '') +
      '<div class="sheet-acts" style="margin-top:14px">' +
        '<button class="btn ghost" type="button" data-sheet="cancel" id="svClose">닫기</button>' +
      '</div>';
    openSheet('곡 정보', html, function (body) {
      body.querySelector('#svClose').addEventListener('click', closeSheet);
    });
  }

  function openSongSheet(date, songId) {
    if (!isExec()) { openSongView(date, songId); return; }
    var songs = getSongs(date);
    var isNew = !songId;
    var song = isNew ? { id: uid(), title: '', key: 'C', bpm: 80, capo: 0, form: ['Intro', 'Verse', 'Chorus', 'Bridge', 'Ending'], sections: {}, yt: '', memo: '', ment: '', sheet_id: '', done: false } : findSong(date, songId);
    if (!song) return;
    var keyChips = SONG_KEYS.map(function (k) { return '<button type="button" class="kchip' + (song.key === k ? ' on' : '') + '" data-k="' + k + '">' + k + '</button>'; }).join('');
    var initForm = isNew ? DEFAULT_SONG_FORM.slice() : songFormOf(song);
    var formChips = SONG_FORMS.map(function (f) {
      var on = initForm.indexOf(f) !== -1;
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
      '<label class="field-lbl">송폼 (섹션 칩을 톡 눌러 켜고 끄기 · 누른 순서대로)</label>' +
      '<div class="fchips" id="sgForms">' + formChips + '</div>' +
      '<div class="fm-preview" id="sgFormPrev">' + formChipsHtml(initForm) + '</div>' +
      '<div class="fm-hint" id="sgFormHint" hidden></div>' +
      '<div class="sec-info" id="sgSecInfo">' + (secInfo || '') + '</div>' +
      '<label class="field-lbl" for="sgYt">유튜브 링크</label>' +
      '<input class="sheet-inp" id="sgYt" type="url" inputmode="url" placeholder="https://youtu.be/..." value="' + esc(song.yt || '') + '">' +
      '<label class="field-lbl" for="sgMent">곡 위 멘트 · 기도</label>' +
      '<textarea id="sgMent" rows="2" placeholder="곡 전 멘트, 기도 제목, 전달 사항" maxlength="300">' + esc(song.ment || '') + '</textarea>' +
      '<label class="field-lbl" for="sgSheet">악보 연결 · 악보 자료실</label>' +
      '<select class="sheet-inp" id="sgSheet">' + sheetOpts + '</select>' +
      (sheetRows.length ? '' : '<p class="tiny muted" style="margin:6px 2px 0">악보가 아직 없어요 — 콘티 탭 → 악보에서 먼저 올려 주세요.</p>') +
      '<div class="sheet-acts" style="margin-top:12px">' +
        (isNew ? '' : '<button class="btn ghost" type="button" id="sgDel">삭제</button>') +
        '<button class="btn ghost" type="button" data-sheet="cancel" id="sgCancel">취소</button>' +
        '<button class="btn gold" type="button" id="sgSave">' + (isNew ? '추가' : '저장') + '</button>' +
      '</div>';

    openSheet(isNew ? '곡 추가' : '곡 상세', html, function (body) {
      var curKey = song.key;
      var origKey = song.key;
      var curForm = initForm.slice();
      var titleInp = body.querySelector('#sgTitle');
      var mentInp = body.querySelector('#sgMent');
      var prevEl = body.querySelector('#sgFormPrev');
      var hintEl = body.querySelector('#sgFormHint');
      function paintForm(hint) {
        body.querySelectorAll('#sgForms .fchip').forEach(function (b) { b.classList.toggle('on', curForm.indexOf(b.dataset.f) !== -1); });
        prevEl.innerHTML = formChipsHtml(curForm.length ? curForm : DEFAULT_SONG_FORM);
        if (hint) { hintEl.hidden = false; hintEl.textContent = hint; }
        else { hintEl.hidden = true; hintEl.textContent = ''; }
      }
      function applyAutoForm(showHint) {
        var probe = { title: titleInp.value, ment: mentInp.value, form: curForm };
        if (chorusOnlyByText(probe)) {
          if (curForm.join('|') !== 'Chorus') { curForm = ['Chorus']; paintForm(showHint ? '제목/멘트의 「후렴」 확인 — Chorus만 자동 선택했어요' : ''); }
          return;
        }
        var seq = formSeqFromText(mentInp.value) || formSeqFromText(titleInp.value);
        if (seq.length && (curForm.join('|') === DEFAULT_SONG_FORM.join('|') || !curForm.length)) {
          curForm = seq.slice(); paintForm(showHint ? '멘트의 곡 구성을 순서대로 읽었어요' : '');
        }
      }
      if (chorusOnlyByText(song)) {
        hintEl.hidden = false; hintEl.textContent = '제목/멘트의 「후렴」 → Chorus만 자동 선택돼 있어요';
      }
      body.querySelectorAll('#sgKeys .kchip').forEach(function (b) {
        b.addEventListener('click', function () {
          curKey = b.dataset.k;
          body.querySelectorAll('#sgKeys .kchip').forEach(function (x) { x.classList.toggle('on', x === b); });
        });
      });
      body.querySelectorAll('#sgForms .fchip').forEach(function (b) {
        b.addEventListener('click', function () {
          var f = b.dataset.f, ix = curForm.indexOf(f);
          if (ix >= 0) curForm.splice(ix, 1); else curForm.push(f);
          paintForm('');
        });
      });
      titleInp.addEventListener('change', function () { applyAutoForm(true); });
      mentInp.addEventListener('change', function () { applyAutoForm(true); });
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
        var forms = curForm.slice();
        if (!forms.length) forms = DEFAULT_SONG_FORM.slice();
        song.title = title; song.key = curKey; song.bpm = bpm; song.capo = capo; song.form = forms;
        song.yt = ytRaw; song.ment = body.querySelector('#sgMent').value.trim();
        song.sheet_id = body.querySelector('#sgSheet').value || '';
        if (curKey !== origKey) tpClearOffset(song.id);
        if (cloudOn()) {
          RC().upsertSong(date, song).then(function (id) {
            if (!id) { cloudErr(); return; }
            closeSheet(); cloudErr(); toast(isNew ? '곡을 추가했어요 — 팀원 화면에도 바로 보여요' : '곡 정보를 저장했어요');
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
        var ek = effKeyOf(s) || s.key || '';
        if (ek) meta.push('연습키 ' + ek);
        if (s.bpm) meta.push('♩' + s.bpm);
        if (Number(s.capo) > 0) meta.push('카포 ' + s.capo);
        lines.push((i + 1) + '. ' + s.title + (meta.length ? ' (' + meta.join(' · ') + ')' : ''));
        var fseq = songFormOf(s);
        if (fseq.length) lines.push('   └ ' + fseq.join(' → '));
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

  /* ───────────────────────── SETLIST CARD (Canvas · v3.9 테마 6종 + 편집기) ───────────────────────── */
  var CARD_THEMES = [
    { id: 'record', name: '레코드', bg: ['#F7EFD9', '#F3E6C8'], ink: '#1F2937', sub: '#5B5346', accent: '#D8422E', line: 'rgba(70,55,30,.22)', footer: '#5B5346', dark: false, style: 'record' },
    { id: 'forest', name: '거울 숲', bg: ['#0A2A30', '#123E3A'], ink: '#F2F7F3', sub: '#A9C6BE', accent: '#E9D8A6', line: 'rgba(233,216,166,.32)', footer: '#E9D8A6', dark: true, style: 'forest' },
    { id: 'modern', name: '모던', bg: ['#FFFFFF', '#F1F5FF'], ink: '#0F1D3A', sub: '#4B5D82', accent: '#2563EB', line: 'rgba(37,99,235,.22)', footer: '#2563EB', dark: false, style: 'modern' },
    { id: 'flower', name: '꽃길', bg: ['#FFFBF6', '#FBEFE8'], ink: '#3B2F2A', sub: '#7A6A5E', accent: '#C0536A', line: 'rgba(192,83,106,.24)', footer: '#C0536A', dark: false, style: 'flower' },
    { id: 'navy', name: '네이비 클래식', bg: ['#0F1D36', '#1B3A6B'], ink: '#FAF7F2', sub: '#C3CAD8', accent: '#C9A96E', line: 'rgba(201,169,110,.45)', footer: '#C9A96E', dark: true, style: 'navy' },
    { id: 'cream', name: '크림 미니멀', bg: ['#FAF6EC', '#F0E7D6'], ink: '#1E2A40', sub: '#6B6455', accent: '#A7864B', line: 'rgba(120,95,55,.28)', footer: '#8A6D3B', dark: false, style: 'cream' }
  ];
  function themeById(id) {
    for (var i = 0; i < CARD_THEMES.length; i++) if (CARD_THEMES[i].id === id) return CARD_THEMES[i];
    return CARD_THEMES[0];
  }
  function cardTitleDefault(date, cf) {
    if (cf) return contiDisplayTitle(date, cf);
    var cb = LS.settings.card || {};
    return cb.title || '주일예배';
  }
  function cardDateLabel(date) {
    var d = parseYmd(date);
    return d.getFullYear() + '. ' + (d.getMonth() + 1) + '. ' + d.getDate() + '.';
  }
  function cardModel(date, opts) {
    opts = opts || {};
    var card = LS.settings.card || {};
    var songs = getSongs(date);
    var cf = cloudOn() ? RC().contiFor(date) : null;
    var title = (UI.cardTitleDraft != null) ? UI.cardTitleDraft : cardTitleDefault(date, cf);
    var team = (card.team != null && card.team !== '') ? card.team : 'REJOICE 찬양팀';
    var dateLabel = (UI.cardDateDraft != null) ? UI.cardDateDraft : cardDateLabel(date);
    var orderRaw = (UI.cardOrderDraft != null) ? UI.cardOrderDraft : songs.map(function (s) { return s.title || ''; }).join('\n');
    var lines = String(orderRaw || '').split(/\n/).map(function (x) { return x.trim(); }).filter(Boolean);
    var items = lines.map(function (ln, i) {
      var plain = ln.replace(/^\s*\d+\s*[.)]\s*/, '');
      var match = null;
      for (var j = 0; j < songs.length; j++) {
        var t = String(songs[j].title || '').trim();
        if (!t) continue;
        if (plain === t || plain.indexOf(t) === 0 || t.indexOf(plain) === 0) { match = songs[j]; break; }
      }
      return { no: i + 1, title: ln, plain: plain, key: match ? (effKeyOf(match) || match.key) : '', bpm: match ? match.bpm : '', capo: match ? (Number(match.capo) || 0) : 0 };
    });
    var theme = themeById((opts.theme && opts.theme.id) ? opts.theme.id : (UI.cardTheme || card.theme || 'record'));
    return {
      theme: theme, title: title || '주일예배', team: team, dateLabel: dateLabel, items: items,
      showNum: card.showNum !== false, showKey: card.showKey !== false, showBpm: card.showBpm !== false,
      ratio: card.ratio === '1:1' ? '1:1' : '4:5', logo: card.teamLogo || '', photo: card.teamPhoto || ''
    };
  }
  function cardPages(date) {
    var m = cardModel(date);
    var per = 6;
    if (m.items.length <= per) return [m.items];
    var pages = [];
    for (var i = 0; i < m.items.length; i += per) pages.push(m.items.slice(i, i + per));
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
  function rrPath(ctx, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }
  var CARD_IMGS = {};
  function cardImg(src) {
    if (!src) return null;
    var e = CARD_IMGS[src];
    if (e) return e.ok ? e.img : null;
    var im = new Image();
    CARD_IMGS[src] = { img: im, ok: false };
    im.onload = function () {
      CARD_IMGS[src].ok = true;
      var ed = document.getElementById('cardEditor');
      if (ed && !ed.hidden) { renderCardPreview(); }
    };
    im.src = src;
    return null;
  }

  function drawSetlistCard(canvas, date, pageIdx, opts) {
    opts = opts || {};
    var m = cardModel(date, opts);
    var th = m.theme;
    var W = 1080, H = m.ratio === '1:1' ? 1080 : 1350;
    var scale = opts.scale || 1;
    canvas.width = Math.round(W * scale); canvas.height = Math.round(H * scale);
    var ctx = canvas.getContext('2d');
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.textBaseline = 'alphabetic';
    var g = ctx.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, th.bg[0]); g.addColorStop(1, th.bg[1]);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

    var M = 76;
    var pages = [];
    var per = 6;
    for (var pi = 0; pi < Math.max(1, m.items.length); pi += per) pages.push(m.items.slice(pi, pi + per));
    if (!pages.length) pages = [[]];
    var songs = pages[Math.min(pageIdx, pages.length - 1)] || [];
    var listTop = 400, listBottom = H - 150;

    /* ── 테마별 배경 장식 + 헤더 ── */
    if (th.style === 'record') {
      ctx.fillStyle = '#D8422E';
      ctx.fillRect(0, 0, W, 292);
      ctx.fillStyle = '#F6E7C4';
      ctx.font = '700 26px Pretendard, sans-serif';
      drawTracked(ctx, 'WORSHIP', M, 86, 6, 'left');
      ctx.fillStyle = '#2A1710';
      ctx.font = 'italic 800 128px Pretendard, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('Setlist', M - 6, 224);
      ctx.fillStyle = '#FFF6E6';
      ctx.font = '700 30px Pretendard, sans-serif';
      ctx.fillText(m.title.length > 16 ? m.title.slice(0, 16) + '…' : m.title, M, 274);
      var cx = W - 150, cy = 140, R = 132;
      ctx.fillStyle = '#17181C'; ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,.16)'; ctx.lineWidth = 2;
      [R - 22, R - 44, R - 66, R - 88].forEach(function (rad) { ctx.beginPath(); ctx.arc(cx, cy, rad, 0, Math.PI * 2); ctx.stroke(); });
      ctx.fillStyle = '#F4E3BE'; ctx.beginPath(); ctx.arc(cx, cy, R - 100, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#D8422E'; ctx.beginPath(); ctx.arc(cx, cy, 22, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#2A1710'; ctx.beginPath(); ctx.arc(cx, cy, 6, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#3B2A1A';
      ctx.font = '700 28px Pretendard, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(m.dateLabel, M, 352);
      ctx.strokeStyle = th.line; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(M, 372); ctx.lineTo(W - M, 372); ctx.stroke();
      listTop = 408; listBottom = H - 156;
    } else if (th.style === 'forest') {
      ctx.fillStyle = 'rgba(233,216,166,.85)';
      ctx.beginPath(); ctx.arc(W - 190, 170, 46, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.5)';
      for (var si = 0; si < 26; si++) { var sx = (si * 197) % W, sy = 60 + ((si * 113) % 170); ctx.fillRect(sx, sy, 3, 3); }
      var pine = function (px, py, h) {
        ctx.fillStyle = 'rgba(6,26,28,.85)';
        ctx.beginPath(); ctx.moveTo(px, py - h); ctx.lineTo(px + h * 0.34, py); ctx.lineTo(px - h * 0.34, py); ctx.closePath(); ctx.fill();
        ctx.fillStyle = 'rgba(6,26,28,.55)';
        ctx.beginPath(); ctx.moveTo(px, py - h * 0.72); ctx.lineTo(px + h * 0.46, py + 10); ctx.lineTo(px - h * 0.46, py + 10); ctx.closePath(); ctx.fill();
      };
      var base = H - 78;
      [[90, 210], [190, 150], [300, 240], [420, 130], [790, 160], [900, 250], [1000, 190]].forEach(function (t) { pine(t[0], base, t[1]); });
      ctx.fillStyle = 'rgba(6,26,28,.38)'; ctx.fillRect(0, H - 70, W, 70);
      ctx.fillStyle = th.ink; ctx.textAlign = 'center';
      ctx.font = '700 118px Pretendard, sans-serif';
      ctx.fillText('Setlist', W / 2, 200);
      ctx.fillStyle = th.accent;
      ctx.font = '600 30px Pretendard, sans-serif';
      drawTracked(ctx, 'WORSHIP · ' + m.title, W / 2, 252, 3, 'center');
      ctx.fillStyle = th.sub; ctx.font = '600 28px Pretendard, sans-serif';
      ctx.fillText(m.dateLabel, W / 2, 306);
      listTop = 390; listBottom = H - 250;
    } else if (th.style === 'modern') {
      ctx.fillStyle = '#D9F26B'; ctx.fillRect(0, 0, W, 244);
      ctx.fillStyle = '#2563EB'; ctx.beginPath(); ctx.arc(W - 150, 122, 62, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(W - 150, 122, 34, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = '#0F1D3A'; ctx.textAlign = 'left';
      ctx.font = '800 70px Pretendard, sans-serif';
      ctx.fillText(m.title.length > 12 ? m.title.slice(0, 12) + '…' : m.title, M, 160);
      ctx.fillStyle = '#1D3A8A'; ctx.font = '800 28px Pretendard, sans-serif';
      drawTracked(ctx, 'WORSHIP SETLIST', M, 98, 5, 'left');
      ctx.fillStyle = '#0F1D3A'; ctx.font = '700 28px Pretendard, sans-serif';
      ctx.fillText(m.dateLabel, M, 296);
      ctx.strokeStyle = th.line; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(M, 326); ctx.lineTo(W - M, 326); ctx.stroke();
      listTop = 366; listBottom = H - 170;
    } else if (th.style === 'flower') {
      var flower = function (px, py, sc) {
        ctx.save(); ctx.translate(px, py); ctx.scale(sc, sc);
        for (var k = 0; k < 6; k++) {
          ctx.rotate(Math.PI / 3);
          ctx.fillStyle = 'rgba(224,122,140,.85)';
          ctx.beginPath(); ctx.ellipse(0, -30, 13, 26, 0, 0, Math.PI * 2); ctx.fill();
        }
        ctx.fillStyle = '#F4E3A1'; ctx.beginPath(); ctx.arc(0, 0, 12, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
        ctx.fillStyle = 'rgba(109,158,110,.85)';
        ctx.beginPath(); ctx.ellipse(px + 24, py + 22, 24, 10, 0.7, 0, Math.PI * 2); ctx.fill();
      };
      flower(96, 96, 1.15); flower(W - 104, 108, 1.0); flower(92, H - 430, 0.85); flower(W - 104, H - 420, 0.9);
      ctx.fillStyle = th.ink; ctx.textAlign = 'center';
      ctx.font = '700 108px Pretendard, sans-serif';
      ctx.fillText('Setlist', W / 2, 206);
      ctx.fillStyle = th.accent; ctx.font = '700 32px Pretendard, sans-serif';
      ctx.fillText(m.title, W / 2, 260);
      ctx.fillStyle = th.sub; ctx.font = '600 28px Pretendard, sans-serif';
      ctx.fillText(m.dateLabel, W / 2, 312);
      listTop = 390; listBottom = H - 230;
    } else {
      ctx.save();
      ctx.strokeStyle = th.line; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(W - 40, 60, 250, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(W - 40, 60, 320, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
      ctx.fillStyle = th.accent; ctx.font = '600 26px Pretendard, sans-serif';
      drawTracked(ctx, 'WORSHIP SETLIST', M, 108, 6, 'left');
      ctx.fillStyle = th.sub; ctx.font = '600 28px Pretendard, sans-serif'; ctx.textAlign = 'right';
      ctx.fillText(m.team, W - M, 108);
      var tSize = fitFont(ctx, m.title, '700', 84, 48, W - M * 2);
      ctx.fillStyle = th.ink; ctx.textAlign = 'left';
      ctx.font = '700 ' + tSize + 'px Pretendard, sans-serif';
      ctx.fillText(m.title, M, 226);
      ctx.fillStyle = th.accent; ctx.font = '600 36px Pretendard, sans-serif';
      ctx.fillText(m.dateLabel, M, 286);
      ctx.strokeStyle = th.line; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(M, 330); ctx.lineTo(W - M, 330); ctx.stroke();
      listTop = 380; listBottom = H - 150;
    }

    /* ── 팀 로고 / 팀 사진 ── */
    var logo = cardImg(m.logo);
    if (logo) {
      var lw = 96, lx = W - M - lw, ly = 34;
      ctx.save(); rrPath(ctx, lx, ly, lw, lw, 20); ctx.clip(); ctx.drawImage(logo, lx, ly, lw, lw); ctx.restore();
      ctx.strokeStyle = th.line; ctx.lineWidth = 2; rrPath(ctx, lx, ly, lw, lw, 20); ctx.stroke();
    }
    var photo = cardImg(m.photo);
    if (photo) {
      var pw = 200, ph = 126, pxx = W - M - pw, pyy = H - 300;
      ctx.save(); rrPath(ctx, pxx, pyy, pw, ph, 18); ctx.clip(); ctx.drawImage(photo, pxx, pyy, pw, ph); ctx.restore();
      ctx.strokeStyle = th.line; ctx.lineWidth = 2; rrPath(ctx, pxx, pyy, pw, ph, 18); ctx.stroke();
    }

    /* ── 곡 목록 ── */
    var n = Math.max(songs.length, 1);
    var rowH = Math.min(148, (listBottom - listTop) / n);
    songs.forEach(function (s, i) {
      var y = listTop + i * rowH;
      if (m.showNum) {
        ctx.fillStyle = th.accent; ctx.font = '800 32px Pretendard, sans-serif'; ctx.textAlign = 'left';
        ctx.fillText(String(i + 1).padStart(2, '0'), M, y + 48);
      }
      var x0 = M + (m.showNum ? 64 : 0);
      var keyCol = (m.showKey || m.showBpm) ? 240 : 0;
      var maxW = W - M - x0 - keyCol;
      var title = s.plain || '';
      var tsz = fitFont(ctx, title, '700', 46, 30, maxW);
      ctx.fillStyle = th.ink; ctx.textAlign = 'left'; ctx.font = '700 ' + tsz + 'px Pretendard, sans-serif';
      if (ctx.measureText(title).width > maxW) {
        var tl = wrapLines(ctx, title, maxW).slice(0, 2);
        ctx.font = '700 ' + Math.round(tsz * 0.86) + 'px Pretendard, sans-serif';
        tl.forEach(function (ln, li) { ctx.fillText(ln, x0, y + 40 + li * (Math.round(tsz * 0.86) + 6)); });
      } else ctx.fillText(title, x0, y + 48);
      var parts = [];
      if (m.showKey && s.key) parts.push('Key ' + s.key);
      if (m.showBpm && s.bpm) parts.push('♩ ' + s.bpm);
      if (parts.length) { ctx.textAlign = 'right'; ctx.fillStyle = th.accent; ctx.font = '700 28px Pretendard, sans-serif'; ctx.fillText(parts.join('  ·  '), W - M, y + 46); }
      if (i < songs.length - 1) {
        ctx.strokeStyle = th.line; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(M, y + rowH - 14); ctx.lineTo(W - M, y + rowH - 14); ctx.stroke();
      }
    });
    if (!songs.length) { ctx.fillStyle = th.sub; ctx.font = '500 32px Pretendard, sans-serif'; ctx.textAlign = 'left'; ctx.fillText('아직 곡이 없어요 — 콘티에 곡을 추가해 보세요', M, listTop + 50); }

    /* ── 푸터 ── */
    ctx.strokeStyle = th.line; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(M, H - 118); ctx.lineTo(W - M, H - 118); ctx.stroke();
    ctx.fillStyle = th.footer; ctx.textAlign = 'left'; ctx.font = '600 24px Pretendard, sans-serif';
    ctx.fillText(th.style === 'record' ? 'WORSHIP SETLIST' : 'Rejoice in the Lord always', M, H - 70);
    ctx.fillStyle = th.sub; ctx.textAlign = 'right'; ctx.font = '600 24px Pretendard, sans-serif';
    ctx.fillText(m.team, W - M, H - 70);
    if (pages.length > 1) {
      ctx.fillStyle = th.accent; ctx.textAlign = 'center'; ctx.font = '700 22px Pretendard, sans-serif';
      ctx.fillText((Math.min(pageIdx, pages.length - 1) + 1) + ' / ' + pages.length, W / 2, H - 22);
    }
    return { W: W, H: H, pages: pages.length };
  }

  function cardCopyText(date, mode) {
    var m = cardModel(date);
    var lines = [];
    if (mode === 'insta') {
      lines.push(m.dateLabel.replace(/\.$/, '') + ' ' + m.title);
      lines.push('');
      m.items.forEach(function (it, i) { lines.push((i + 1) + '. ' + it.plain); });
      lines.push('');
      lines.push('🙌 ' + m.team + ' · Rejoice in the Lord always');
      lines.push('#찬양팀 #예배송리스트 #REJOICE #worship');
    } else {
      lines.push('[' + m.title + ' 송리스트 · ' + fmtCardDate(date) + ']');
      m.items.forEach(function (it, i) {
        var mm = [];
        if (m.showKey && it.key) mm.push('Key ' + it.key);
        if (m.showBpm && it.bpm) mm.push(it.bpm);
        if (Number(it.capo) > 0) mm.push('카포 ' + it.capo);
        lines.push((i + 1) + '. ' + it.plain + (mm.length ? ' (' + mm.join(', ') + ')' : ''));
      });
      lines.push('');
      lines.push(m.team);
    }
    return lines.join('\n');
  }
  function cardInstaText(date) { return cardCopyText(date, 'insta'); }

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
  function renderThemeThumbs() {
    var host = document.getElementById('cardThemes');
    if (!host) return;
    var date = getDateKey();
    var cvs = host.querySelectorAll('canvas.th-mini');
    for (var i = 0; i < cvs.length; i++) {
      var id = cvs[i].dataset.theme;
      try { drawSetlistCard(cvs[i], date, 0, { theme: themeById(id), scale: 0.5 }); } catch (e) {}
    }
  }
  function updateCardInstaText() {
    var ta = document.getElementById('cardInstaText');
    if (ta) ta.value = cardInstaText(getDateKey());
  }

  var CARD_TAGS = ['1부예배', '2부예배', '3부예배', '청년부', '금요모임', '수요예배', '특별예배'];

  function openCardSheet() {
    if (!isExec()) { toast('송리스트 카드는 팀장·임원만 만들 수 있어요'); return; }
    var date = getDateKey();
    UI.cardTitleDraft = null;
    UI.cardOrderDraft = null;
    UI.cardDateDraft = null;
    UI.cardPage = 0;
    var card = LS.settings.card || {};
    for (var i = 0; i < CARD_THEMES.length; i++) if (CARD_THEMES[i].id === card.theme) { UI.cardTheme = card.theme; break; }
    if (!UI.cardTheme || !themeById(UI.cardTheme)) UI.cardTheme = 'record';
    var el = document.getElementById('cardEditor');
    el.hidden = false;
    renderCardEditor(date);
    var ready = (document.fonts && document.fonts.ready) ? document.fonts.ready : Promise.resolve();
    ready.then(function () { renderCardPreview(); renderThemeThumbs(); });
  }
  function closeCardEditor() {
    var z = document.getElementById('cardZoom'); if (z) z.remove();
    var el = document.getElementById('cardEditor');
    if (el) { el.hidden = true; el.innerHTML = ''; }
    UI.cardOrderDraft = null; UI.cardTitleDraft = null; UI.cardDateDraft = null;
  }
  function fileToCardImage(file, maxW, cb) {
    var fr = new FileReader();
    fr.onload = function () {
      var img = new Image();
      img.onload = function () {
        var sc = Math.min(1, maxW / img.width);
        var w = Math.max(1, Math.round(img.width * sc)), h = Math.max(1, Math.round(img.height * sc));
        var c = document.createElement('canvas'); c.width = w; c.height = h;
        c.getContext('2d').drawImage(img, 0, 0, w, h);
        try { cb(c.toDataURL('image/jpeg', 0.78)); } catch (e) { cb(''); }
      };
      img.onerror = function () { cb(''); };
      img.src = fr.result;
    };
    fr.onerror = function () { cb(''); };
    fr.readAsDataURL(file);
  }

  function renderCardEditor(date) {
    var host = document.getElementById('cardEditor');
    var card = LS.settings.card || {};
    var songs = getSongs(date);
    var cf = cloudOn() ? RC().contiFor(date) : null;
    var title = UI.cardTitleDraft != null ? UI.cardTitleDraft : cardTitleDefault(date, cf);
    var dateLabel = UI.cardDateDraft != null ? UI.cardDateDraft : cardDateLabel(date);
    var orderText = UI.cardOrderDraft != null ? UI.cardOrderDraft : songs.map(function (s) { return s.title || ''; }).join('\n');
    var themes = CARD_THEMES.map(function (t) {
      return '<button type="button" class="cs-theme' + (UI.cardTheme === t.id ? ' on' : '') + '" data-theme="' + t.id + '"><canvas class="th-mini" data-theme="' + t.id + '" width="540" height="675"></canvas><span>' + esc(t.name) + '</span></button>';
    }).join('');
    var tagOpts = '<option value="">선택한 줄에 예배 구분 추가</option>' + CARD_TAGS.map(function (t) { return '<option value="' + esc(t) + '">' + esc(t) + '</option>'; }).join('');
    host.innerHTML = '<header class="cs-ed-head">' +
        '<b>송리스트 카드</b>' +
        '<button type="button" class="cs-link" data-act="card-zoom">크게 보기</button>' +
        '<button type="button" class="cs-x" data-act="card-close" aria-label="닫기">' + ICON.x + '</button>' +
      '</header>' +
      '<div class="cs-ed-body">' +
        '<div class="cs-ed-prev"><canvas id="cardCanvas" class="card-canvas" aria-label="송리스트 카드 미리보기"></canvas>' +
          '<div class="cs-ed-page"><button type="button" id="cardPrevBtn">‹ 이전</button><span id="cardPageInfo" class="tiny muted"></span><button type="button" id="cardNextBtn">다음 ›</button></div>' +
        '</div>' +
        '<div class="cs-ed-sec">' +
          '<div class="cs-ed-h">팀 이미지</div>' +
          '<div class="cs-team-img">' +
            '<button type="button" class="cs-btn-out' + (card.teamPhoto ? ' on' : '') + '" data-act="card-photo">' + ICON.photo + '팀 사진</button>' +
            '<button type="button" class="cs-btn-out' + (card.teamLogo ? ' on' : '') + '" data-act="card-logo">' + ICON.logo + '팀 로고</button>' +
          '</div>' +
          '<input type="file" id="cardPhotoFile" accept="image/png,image/jpeg,image/webp" hidden>' +
          '<input type="file" id="cardLogoFile" accept="image/png,image/jpeg,image/webp" hidden>' +
          '<div class="cs-ed-h" style="margin-top:18px">디자인</div>' +
          '<div class="cs-themes" id="cardThemes">' + themes + '</div>' +
          '<div class="cs-field"><label for="cardTeam">팀 이름</label><input id="cardTeam" type="text" maxlength="24" placeholder="찬양팀 이름" value="' + esc(card.team || '') + '"></div>' +
          '<div class="cs-field"><label for="cardTitle">예배명</label><input id="cardTitle" type="text" maxlength="30" value="' + esc(title) + '"></div>' +
          '<div class="cs-field center"><label for="cardDateLabel">예배일</label><input id="cardDateLabel" type="text" maxlength="20" value="' + esc(dateLabel) + '"></div>' +
          '<div class="cs-field"><label for="cardOrder">카드용 순서 · ' + songs.length + '곡</label><textarea id="cardOrder" maxlength="400" placeholder="한 줄에 곡 하나씩">' + esc(orderText) + '</textarea></div>' +
          '<div class="cs-field"><div class="cs-selwrap"><select id="cardLineTag">' + tagOpts + '</select></div></div>' +
          '<details class="cs-inst" id="cardInsta"><summary>인스타그램 문구</summary>' +
            '<textarea id="cardInstaText" readonly>' + esc(cardInstaText(date)) + '</textarea>' +
            '<button type="button" class="cs-btn-out" data-act="card-copy-insta">' + ICON.copy + '문구 복사</button>' +
          '</details>' +
          '<details class="cs-inst" id="cardDetail"><summary>상세 설정</summary>' +
            '<div class="cs-checks">' +
              '<label class="cs-check"><input type="checkbox" id="cardShowNum"' + (card.showNum !== false ? ' checked' : '') + '>곡 번호</label>' +
              '<label class="cs-check"><input type="checkbox" id="cardShowKey"' + (card.showKey !== false ? ' checked' : '') + '>Key</label>' +
              '<label class="cs-check"><input type="checkbox" id="cardShowBpm"' + (card.showBpm !== false ? ' checked' : '') + '>BPM</label>' +
              '<label class="cs-check"><input type="checkbox" id="cardRatio11"' + (card.ratio === '1:1' ? ' checked' : '') + '>1:1 정사각</label>' +
            '</div>' +
            '<button type="button" class="cs-btn-out sm" data-act="card-reset">상세 설정 초기화</button>' +
          '</details>' +
        '</div>' +
      '</div>' +
      '<footer class="cs-ed-foot">' +
        '<button type="button" class="cs-btn-out" id="cardShare">' + ICON.share + '공유</button>' +
        '<button type="button" class="cs-btn-blue" id="cardSave">' + ICON.download + '<span>PNG 저장</span></button>' +
      '</footer>';

    function saveCfg() { lsSet(K.settings, LS.settings); }
    function redraw() { renderCardPreview(); updateCardInstaText(); }

    /* 테마 */
    host.querySelectorAll('#cardThemes .cs-theme').forEach(function (b) {
      b.addEventListener('click', function () {
        UI.cardTheme = b.dataset.theme;
        LS.settings.card.theme = UI.cardTheme; saveCfg();
        host.querySelectorAll('#cardThemes .cs-theme').forEach(function (x) { x.classList.toggle('on', x === b); });
        redraw();
      });
    });
    /* 팀 이미지 */
    var photoFile = host.querySelector('#cardPhotoFile');
    var logoFile = host.querySelector('#cardLogoFile');
    host.querySelector('[data-act="card-photo"]').addEventListener('click', function () { photoFile.value = ''; photoFile.click(); });
    host.querySelector('[data-act="card-logo"]').addEventListener('click', function () { logoFile.value = ''; logoFile.click(); });
    photoFile.addEventListener('change', function () {
      var f = photoFile.files && photoFile.files[0]; if (!f) return;
      fileToCardImage(f, 600, function (url) {
        if (!url) { toast('이미지를 읽지 못했어요'); return; }
        LS.settings.card.teamPhoto = url; saveCfg(); toast('팀 사진을 넣었어요'); renderCardEditor(date);
      });
    });
    logoFile.addEventListener('change', function () {
      var f = logoFile.files && logoFile.files[0]; if (!f) return;
      fileToCardImage(f, 400, function (url) {
        if (!url) { toast('이미지를 읽지 못했어요'); return; }
        LS.settings.card.teamLogo = url; saveCfg(); toast('팀 로고를 넣었어요'); renderCardEditor(date);
      });
    });
    /* 입력칸 */
    var teamInp = host.querySelector('#cardTeam');
    var titleInp = host.querySelector('#cardTitle');
    var dateInp = host.querySelector('#cardDateLabel');
    var orderInp = host.querySelector('#cardOrder');
    var lineTag = host.querySelector('#cardLineTag');
    teamInp.addEventListener('input', function () { LS.settings.card.team = teamInp.value; saveCfg(); redraw(); });
    titleInp.addEventListener('input', function () { UI.cardTitleDraft = titleInp.value; redraw(); });
    titleInp.addEventListener('change', function () {
      var v = titleInp.value.trim();
      if (!v || !cloudOn() || !isExec()) return;
      var cfNow = RC().contiFor(date);
      if (cfNow && cfNow.title === v) return;
      RC().updateContiInfo(date, { title: v }).then(function (ok) { cloudErr(); if (ok) toast('콘티 예배명을 「' + v + '」로 저장했어요'); });
    });
    dateInp.addEventListener('input', function () { UI.cardDateDraft = dateInp.value; redraw(); });
    orderInp.addEventListener('input', function () { UI.cardOrderDraft = orderInp.value; redraw(); });
    function trackLine() {
      var pos = orderInp.selectionStart || 0;
      UI.cardOrderSelLine = orderInp.value.slice(0, pos).split('\n').length - 1;
    }
    orderInp.addEventListener('click', trackLine);
    orderInp.addEventListener('keyup', trackLine);
    orderInp.addEventListener('blur', trackLine);
    lineTag.addEventListener('change', function () {
      var tag = lineTag.value;
      if (!tag) return;
      var lines = String(orderInp.value || '').split('\n').map(function (x) { return x.trim(); }).filter(Boolean);
      var idx = Math.max(0, Math.min(Number(UI.cardOrderSelLine) || 0, Math.max(0, lines.length - 1)));
      if (!lines.length) lines = [tag];
      else lines[idx] = lines[idx].indexOf(tag) >= 0 ? lines[idx] : (lines[idx] + ' · ' + tag);
      UI.cardOrderDraft = lines.join('\n');
      orderInp.value = UI.cardOrderDraft;
      lineTag.value = '';
      redraw();
    });
    /* 상세 설정 */
    host.querySelector('#cardShowNum').addEventListener('change', function () { LS.settings.card.showNum = this.checked; saveCfg(); renderThemeThumbs(); redraw(); });
    host.querySelector('#cardShowKey').addEventListener('change', function () { LS.settings.card.showKey = this.checked; saveCfg(); renderThemeThumbs(); redraw(); });
    host.querySelector('#cardShowBpm').addEventListener('change', function () { LS.settings.card.showBpm = this.checked; saveCfg(); renderThemeThumbs(); redraw(); });
    host.querySelector('#cardRatio11').addEventListener('change', function () { LS.settings.card.ratio = this.checked ? '1:1' : '4:5'; saveCfg(); renderThemeThumbs(); redraw(); });
    /* 페이지 */
    host.querySelector('#cardPrevBtn').addEventListener('click', function () { if (UI.cardPage > 0) { UI.cardPage--; redraw(); } });
    host.querySelector('#cardNextBtn').addEventListener('click', function () {
      var pages = cardPages(date); if (UI.cardPage < pages.length - 1) { UI.cardPage++; redraw(); }
    });
    /* PNG 저장 / 공유 */
    host.querySelector('#cardSave').addEventListener('click', function () {
      var cv = document.getElementById(CARD_CANVAS_ID);
      if (!cv) return;
      var dataUrl = cv.toDataURL('image/png');
      var a = document.createElement('a');
      a.href = dataUrl; a.download = 'REJOICE_송리스트_' + date + (UI.cardPage ? '_' + (UI.cardPage + 1) : '') + '.png';
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
      toast('송리스트 카드 PNG를 저장했어요');
    });
    host.querySelector('#cardShare').addEventListener('click', function () {
      var cv = document.getElementById(CARD_CANVAS_ID);
      if (!cv) return;
      var fname = 'REJOICE_송리스트_' + date + '.png';
      if (cv.toBlob) cv.toBlob(function (blob) {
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
        var a = document.createElement('a');
        a.href = dataUrl; a.download = fname;
        document.body.appendChild(a); a.click(); document.body.removeChild(a);
        toast('공유가 안 되면 PNG로 저장했어요 — 길게 눌러 저장해 주세요');
      }, 'image/png');
    });
  }

  /* ───────────────────────── PRINT (콘티 PDF 미리보기 · v3.9) ───────────────────────── */
  function pdfOn(opt, sid) {
    if (sid) {
      var so = (UI.pdfSongOpts || {})[sid];
      if (!so) return true;
      return so[opt] !== false;
    }
    var o = UI.pdfOpts || {};
    return o[opt] !== false;
  }
  function pdfCkRow(opt, label, sid) {
    var on = pdfOn(opt, sid);
    return '<label class="cs-ckrow' + (on ? '' : ' off') + '"><input type="checkbox" data-pdf-opt="' + opt + '"' + (sid ? ' data-song="' + esc(sid) + '"' : '') + (on ? ' checked' : '') + '><span>' + esc(label) + '</span><em>' + (on ? '포함' : '제외됨') + '</em></label>';
  }
  function pdfSheetCount(songs) {
    var n = 0;
    songs.forEach(function (s) {
      if (!s.sheet_id || !RC().sheetById) return;
      var sh = RC().sheetById(s.sheet_id);
      if (sh && sh.file_type !== 'link') n++;
    });
    return n;
  }
  function pdfOptionsHtml(date) {
    var songs = getSongs(date);
    var songBlocks = songs.map(function (s, i) {
      var ek = effKeyOf(s) || s.key || '';
      return '<div class="cs-pdf-song">' +
        '<div class="cs-pdf-song-h"><span class="cs-song-no">' + (i + 1) + '</span><div><b>' + esc(s.title) + '</b><small>' + esc(ek || '—') + ' key / BPM ' + esc(s.bpm || '—') + '</small></div></div>' +
        pdfCkRow('form', '송폼', s.id) +
        pdfCkRow('key', 'Key', s.id) +
        pdfCkRow('bpm', 'BPM', s.id) +
        pdfCkRow('ment', '곡 설명 (곡 위 멘트/기도)', s.id) +
      '</div>';
    }).join('') || '<div class="cs-dp-none">곡이 아직 없어요.</div>';
    var sc = pdfSheetCount(songs);
    return '<div class="cs-card cs-pdf-opts">' +
      '<div class="cs-pdf-sec-t">표지</div>' +
      pdfCkRow('title', '콘티 이름') +
      pdfCkRow('date', '예배 날짜 / 이름') +
      pdfCkRow('desc', '전체 설명') +
      pdfCkRow('emphasis', '전체 강조사항') +
      '<div class="cs-pdf-sec-t" style="margin-top:14px">곡 내용</div>' + songBlocks +
      '<div class="cs-pdf-sheet">' + pdfCkRow('sheet', '악보 이미지 포함') + '<small>' + (sc ? '연결된 악보 이미지 ' + sc + '개를 곡 페이지에 넣습니다.' : '등록된 악보 이미지가 없습니다.') + '</small></div>' +
    '</div>';
  }
  function buildPdfPages(date) {
    var cf = cloudOn() ? RC().contiFor(date) : null;
    var songs = getSongs(date);
    var title = cf ? contiDisplayTitle(date, cf) : cardTitleDefault(date, cf);
    var pages = [];
    var cover = '';
    if (pdfOn('title')) cover += '<div class="pdfp-k">REJOICE WORSHIP TEAM 2027 · 예배 콘티</div><div class="pdfp-title">' + esc(title) + '</div>';
    if (pdfOn('date')) cover += '<div class="pdfp-date">' + esc(fmtFull(date)) + (cf && cf.service_tag ? ' · ' + esc(cf.service_tag) : '') + '</div>';
    if (pdfOn('desc') && cf && cf.subtitle) cover += '<div class="pdfp-desc">' + esc(cf.subtitle) + '</div>';
    if (pdfOn('emphasis') && cf && cf.emphasis) cover += '<div class="pdfp-em"><b>전체 강조사항</b><p>' + esc(cf.emphasis) + '</p></div>';
    if (songs.length) {
      cover += '<div class="pdfp-songs">' + songs.map(function (s, i) {
        var meta = [];
        var ek = effKeyOf(s) || s.key || '';
        var fseq = songFormOf(s);
        if (pdfOn('key', s.id) && ek) meta.push('연습키 ' + ek);
        if (pdfOn('bpm', s.id) && s.bpm) meta.push('BPM ' + s.bpm);
        if (pdfOn('form', s.id) && fseq.length) meta.push(fseq.join(' → '));
        return '<div class="pdfp-song"><span class="pdfp-no">' + (i + 1) + '</span><div><b>' + esc(s.title) + '</b>' + (meta.length ? '<small>' + esc(meta.join(' · ')) + '</small>' : '') + '</div></div>';
      }).join('') + '</div>';
    }
    pages.push(cover || '<div class="pdfp-title">' + esc(title) + '</div>');
    songs.forEach(function (s, i) {
      var h = '<div class="pdfp-k">SONG ' + (i + 1) + ' / ' + songs.length + '</div>' +
        '<div class="pdfp-songhead"><span class="pdfp-no">' + (i + 1) + '</span><b>' + esc(s.title) + '</b></div>';
      var chips = [];
      var ek2 = effKeyOf(s) || s.key || '';
      var fseq2 = songFormOf(s);
      var capoN = Number(s.capo) || 0;
      var capoRec = (!capoN && tpOffset(s.id) && ek2) ? capoRecommend(ek2, s.key) : null;
      if (pdfOn('key', s.id) && ek2) chips.push('<span>연습키 ' + esc(ek2) + '</span>');
      if (pdfOn('bpm', s.id) && s.bpm) chips.push('<span>BPM ' + esc(s.bpm) + '</span>');
      if (capoN > 0) chips.push('<span>카포 ' + esc(capoN) + '</span>');
      else if (capoRec && capoRec.capo > 0) chips.push('<span>카포 ' + capoRec.capo + ' (' + esc(capoRec.shape) + '폼)</span>');
      if (chips.length) h += '<div class="pdfp-meta">' + chips.join('') + '</div>';
      if (pdfOn('form', s.id) && fseq2.length) h += '<div class="pdfp-form">송폼 · ' + esc(fseq2.join(' → ')) + '</div>';
      if (pdfOn('ment', s.id) && s.ment) h += '<div class="pdfp-ment">곡 위 멘트 · 기도 — ' + esc(s.ment) + '</div>';
      if (pdfOn('sheet')) {
        var sheet = (s.sheet_id && RC().sheetById) ? RC().sheetById(s.sheet_id) : null;
        if (sheet) {
          var url = (sheet.file_type === 'image' && RC().sheetUrl) ? RC().sheetUrl(sheet.file_path) : '';
          if (url) h += '<div class="pdfp-sheet"><img src="' + esc(url) + '" alt="' + esc(sheet.title) + ' 악보"></div>';
          else if (sheet.file_type === 'link') h += '<div class="pdfp-sheet">악보 링크 · ' + esc(sheet.title) + '</div>';
          else h += '<div class="pdfp-sheet">악보 · ' + esc(sheet.title) + ' (PDF 파일)</div>';
        } else {
          h += '<div class="pdfp-sheet">악보 이미지 없음</div>';
        }
      }
      pages.push(h);
    });
    return pages;
  }
  function buildContiPdfPrintHtml(date) {
    var pages = buildPdfPages(date);
    return pages.map(function (h) { return '<div class="pr-page"><div class="pdfp">' + h + '</div></div>'; }).join('');
  }
  function renderPdfPreview(date) {
    var paper = document.getElementById('pdfPaper');
    if (!paper) return;
    var pages = buildPdfPages(date);
    paper.innerHTML = pages.map(function (h) { return '<div class="pdfp">' + h + '</div>'; }).join('');
    var cnt = document.getElementById('pdfPageCount');
    if (cnt) cnt.textContent = pages.length + '페이지';
  }
  function renderPdfPreviewSheet(date) {
    var host = document.getElementById('pdfPreview');
    var cf = cloudOn() ? RC().contiFor(date) : null;
    var title = cf ? contiDisplayTitle(date, cf) : cardTitleDefault(date, cf);
    host.innerHTML = '<header class="cs-pdf-head">' +
        '<button class="cs-round" type="button" data-act="pdf-close" aria-label="뒤로 가기">‹</button>' +
        '<div class="cs-pdf-t"><span>콘티 PDF 미리보기</span><b>' + esc(title) + '</b><small>PDF에서 뺄 항목과 악보 이미지 배치를 선택하세요.</small></div>' +
        '<button class="cs-btn-blue" type="button" data-act="pdf-print">' + ICON.share + '<span>저장/공유</span></button>' +
      '</header>' +
      '<div class="cs-pdf-body">' +
        pdfOptionsHtml(date) +
        '<div class="cs-pdf-pvhead"><b id="pdfPvTitle">' + esc(title) + '</b><span id="pdfPageCount"></span></div>' +
        '<div class="cs-pdf-paper" id="pdfPaper"></div>' +
      '</div>';
    renderPdfPreview(date);
  }
  function openPrintSheet() {
    if (!isExec()) { toast('PDF는 팀장·임원만 만들 수 있어요'); return; }
    var date = getDateKey();
    UI.pdfOpts = {}; UI.pdfSongOpts = {};
    if (cloudOn() && RC().resolveSheetUrls) { try { RC().resolveSheetUrls(); } catch (e) {} }
    var el = document.getElementById('pdfPreview');
    el.hidden = false;
    renderPdfPreviewSheet(date);
    el.scrollTop = 0;
  }
  function closePdfPreview() {
    var el = document.getElementById('pdfPreview');
    if (el) { el.hidden = true; el.innerHTML = ''; }
  }

  /* ───────────────────────── PLAYER (연속재생 · v3.9 라이트) ───────────────────────── */
  var PL = { date: null, songs: [], idx: 0, playing: false, time: 0, dur: 0, state: -1, rate: 1, iframe: null, pendingPlay: false, loop: false, loopSec: '', rateCmdAt: 0 };

  function playerYtCmd(func, args) {
    var wrap = document.getElementById('playerFrame');
    if (!wrap) return;
    var f = wrap.querySelector('iframe');
    if (!f || !f.contentWindow) return;
    try { f.contentWindow.postMessage(JSON.stringify({ event: 'command', func: func, args: args || [] }), '*'); } catch (e) {}
  }
  function playerCurrent() { return PL.songs[PL.idx] || null; }
  function playerMetaText(s) {
    if (!s) return '';
    return '연습키 ' + (effKeyOf(s) || s.key || '—') + ' · BPM ' + (s.bpm ? s.bpm : '—') + (Number(s.capo) > 0 ? ' · 카포 ' + s.capo : '');
  }
  function openPlayer() {
    var date = getDateKey();
    var all = getSongs(date);
    var withYt = all.filter(function (s) { return !!ytId(s.yt); });
    if (!withYt.length) {
      toast('유튜브 링크가 있는 곡이 없어요 — 곡 카드를 눌러 유튜브 링크를 넣어 주세요');
      return;
    }
    PL.date = date; PL.songs = withYt; PL.idx = 0; PL.playing = false; PL.time = 0; PL.dur = 0; PL.state = -1; PL.rate = 1; PL.rateCmdAt = 0; PL.pendingPlay = false; PL.loop = false;
    PL.loopSec = (songFormOf(withYt[0])[0]) || 'Intro';
    document.getElementById('player').hidden = false;
    document.documentElement.classList.add('player-open');
    renderPlayer();
    window.scrollTo(0, 0);
  }
  function closePlayer() {
    PL.playing = false; PL.iframe = null;
    var root = document.getElementById('playerRoot');
    if (root) root.innerHTML = '';
    document.getElementById('player').hidden = true;
    document.documentElement.classList.remove('player-open');
  }
  function plSectionsWithTime(s) {
    var out = [];
    (s ? songFormOf(s) : []).forEach(function (f) {
      if (s.sections && s.sections[f] != null) out.push([f, Number(s.sections[f])]);
    });
    out.sort(function (a, b) { return a[1] - b[1]; });
    return out;
  }
  /* v4.3.5: 구간 시간(초) — 없으면 null */
  function secTimeOf(s, f) {
    if (!s || !s.sections || s.sections[f] == null) return null;
    var n = Number(s.sections[f]);
    return isFinite(n) ? n : null;
  }
  /* v4.3.5: 현재 재생 위치(PL.time)가 속한 구간 — 저장된 시작시간 중 PL.time 이하의 가장 늦은 구간 */
  function plNowSec(s) {
    var list = plSectionsWithTime(s);
    if (!list.length) return '';
    var t = Number(PL.time) || 0, cur = '';
    for (var i = 0; i < list.length; i++) if (list[i][1] <= t + 0.4) cur = list[i][0];
    return cur;
  }
  /* v4.3.5: 재생속도 UI 동기화 — #plRateVal · 슬라이더 #plRate · 눈금 · 원터치 속도 칩(.on) */
  function syncPlayerRateUi() {
    var pl = document.getElementById('player'); if (!pl || pl.hidden) return;
    var rv = document.getElementById('plRateVal'); if (rv) rv.textContent = fmtRate(PL.rate);
    var rr = document.getElementById('plRate');
    if (rr) {
      if (document.activeElement !== rr) rr.value = PL.rate;
      rr.setAttribute('aria-valuetext', fmtRate(PL.rate));
    }
    var chips = pl.querySelectorAll('.cs-rate-chip');
    for (var i = 0; i < chips.length; i++) chips[i].classList.toggle('on', Math.abs(Number(chips[i].dataset.rate) - PL.rate) < 0.001);
    var ticks = pl.querySelectorAll('.cs-rate-ticks span');
    for (var j = 0; j < ticks.length; j++) ticks[j].classList.toggle('on', Math.abs(Number(ticks[j].dataset.rate) - PL.rate) < 0.001);
  }
  /* v4.3.5: 속도 변경 한 곳으로 모음 — 슬라이더 입력 · 속도 칩 — PL.rate 갱신 + YouTube setPlaybackRate + UI */
  function plApplyRate(r) {
    var v = Math.round((Number(r) || 1) * 100) / 100;
    PL.rate = Math.max(0.5, Math.min(2, v));
    PL.rateCmdAt = Date.now();
    playerYtCmd('setPlaybackRate', [PL.rate]);
    syncPlayerRateUi();
    return PL.rate;
  }
  /* v4.3.5: 재생 중 구간 하이라이트 — 재생 위치가 속한 구간 행·탭에 .live */
  function syncPlayerNowSec() {
    var pl = document.getElementById('player'); if (!pl || pl.hidden) return;
    var s = playerCurrent(); if (!s) return;
    var now = plNowSec(s);
    var tabs = pl.querySelectorAll('.cs-sec-tab');
    for (var i = 0; i < tabs.length; i++) {
      var tl = !!now && tabs[i].dataset.sec === now;
      tabs[i].classList.toggle('live', tl);
      if (tl) tabs[i].setAttribute('aria-current', 'true'); else tabs[i].removeAttribute('aria-current');
    }
    var rows = pl.querySelectorAll('.cs-secrow');
    for (var j = 0; j < rows.length; j++) {
      var on = !!now && rows[j].dataset.sec === now;
      rows[j].classList.toggle('live', on);
      var lv = rows[j].querySelector('.cs-sec-live'); if (lv) lv.textContent = on ? '재생 중' : '';
    }
  }
  /* v4.3.5: 구간반복 영역 한 줄 안내 — 저장된 시간이 없을 때(임원/팀원 문구 분리) · 선택 구간만 없을 때 */
  function plSyncSecHint() {
    var pl = document.getElementById('player'); if (!pl || pl.hidden) return;
    var s = playerCurrent(); if (!s) return;
    var hint = document.getElementById('plSecHint'); if (!hint) return;
    var exec = isExec(), msg = '';
    var list = plSectionsWithTime(s);
    if (!list.length) {
      msg = exec ? "아직 구간 시간이 없어요 — 임원이 영상 보며 '지금 찍기'로 설정하면 모든 팀원에게 공유돼요" : '아직 설정된 구간 시간이 없어요';
    } else {
      var cur = PL.loopSec || (songFormOf(s)[0] || '');
      if (secTimeOf(s, cur) == null) msg = exec ? (cur + " 구간은 아직 시간이 없어요 — '지금 찍기'로 지금 위치를 저장해 보세요") : (cur + ' 구간은 아직 설정되지 않았어요');
    }
    hint.textContent = msg;
    hint.hidden = !msg;
  }
  /* v4.3.5: 구간 시간 저장/삭제 후 — 행·탭의 시간(0:42)/미설정 · ▶/› · 하이라이트 · 안내를 다시 그림 */
  function plRefreshSectionMeta() {
    var pl = document.getElementById('player'); if (!pl || pl.hidden) return;
    var s = playerCurrent(); if (!s) return;
    var tabs = pl.querySelectorAll('.cs-sec-tab');
    for (var i = 0; i < tabs.length; i++) {
      var f = tabs[i].dataset.sec, tt = secTimeOf(s, f);
      tabs[i].classList.toggle('unset', tt == null);
      tabs[i].dataset.has = tt == null ? '0' : '1';
      var te = tabs[i].querySelector('.cs-sec-t');
      if (te) { te.textContent = tt != null ? fmtSec(tt) : '미설정'; te.classList.toggle('unset', tt == null); }
    }
    var rows = pl.querySelectorAll('.cs-secrow');
    for (var j = 0; j < rows.length; j++) {
      var g = rows[j].dataset.sec, rt = secTimeOf(s, g);
      rows[j].classList.toggle('unset', rt == null);
      rows[j].dataset.has = rt == null ? '0' : '1';
      var tEl = rows[j].querySelector('.t');
      if (tEl) { tEl.textContent = rt != null ? fmtSec(rt) : '미설정'; tEl.classList.toggle('unset', rt == null); }
      var go = rows[j].querySelector('.go');
      if (go) { go.classList.toggle('none', rt == null); go.textContent = rt != null ? '▶' : '›'; }
    }
    syncPlayerNowSec();
    syncPlayerLoopUi();
  }
  /* v4.3.5: 구간 시간 저장/삭제 한 곳으로 — s.sections 갱신 + RC().saveSections(markers.sections) + UI */
  function plSaveSectionTime(sec, t, okMsg) {
    var s = playerCurrent(); if (!s) return false;
    if (!isExec()) { toast('구간 시간 저장은 팀장·임원만 할 수 있어요'); return false; }
    sec = sec || PL.loopSec;
    if (!sec) return false;
    s.sections = s.sections || {};
    if (t == null) delete s.sections[sec];
    else s.sections[sec] = Math.max(0, Math.round(Math.max(0, Number(t) || 0)));
    var payload = {};
    Object.keys(s.sections).forEach(function (k) { payload[k] = s.sections[k]; });
    if (cloudOn()) {
      RC().saveSections(s.id, PL.date, payload).then(function (ok) { cloudErr(); if (!ok) toast('구간 시간을 저장하지 못했어요'); });
    } else {
      lsSet(K.songs, LS.songs);
    }
    plRefreshSectionMeta();
    if (okMsg) toast(okMsg);
    return true;
  }
  function plLoopRange() {
    var s = playerCurrent(); if (!s) return null;
    var sec = PL.loopSec || (songFormOf(s)[0] || '');
    if (!sec) return null;
    var list = plSectionsWithTime(s);
    var start = 0, has = false;
    for (var i = 0; i < list.length; i++) if (list[i][0] === sec) { start = list[i][1]; has = true; }
    var end = 0;
    for (var j = 0; j < list.length; j++) if (list[j][1] > start && (!end || list[j][1] < end)) end = list[j][1];
    if (!end) end = (PL.dur && PL.dur > start + 5) ? PL.dur : start + 40;
    return { sec: sec, start: start, end: end, saved: has };
  }
  function plLoopLabel() {
    var r = plLoopRange();
    if (!r) return '구간 없음';
    return r.sec + ' 구간 · ' + fmtSec(r.start) + ' ~ ' + fmtSec(r.end) + ' 반복';
  }
  function syncPlayerUi() {
    var pl = document.getElementById('player');
    if (!pl || pl.hidden) return;
    var s = playerCurrent(); if (!s) return;
    var pt = document.getElementById('plTimeNow'); if (pt) pt.textContent = fmtSec(PL.time);
    var pd = document.getElementById('plTimeDur'); if (pd) pd.textContent = PL.dur ? fmtSec(PL.dur) : '--:--';
    var ct = document.getElementById('plCurTime'); if (ct) ct.textContent = fmtSec(PL.time) + ' / ' + (PL.dur ? fmtSec(PL.dur) : '--:--');
    var seek = document.getElementById('plSeek');
    if (seek && document.activeElement !== seek) {
      if (PL.dur) seek.max = Math.round(PL.dur);
      seek.value = Math.round(PL.time);
    }
    syncPlayerRateUi();
    syncPlayerNowSec();
    var btns = pl.querySelectorAll('.pl-toggle-btn');
    for (var i = 0; i < btns.length; i++) btns[i].textContent = PL.playing ? '⏸ 일시정지' : '▶ 재생';
    var ck = pl.querySelector('.cs-cur-k');
    if (ck) ck.textContent = (PL.idx + 1) + '번 곡 · ' + (PL.playing ? '현재 재생 중' : '선택됨');
  }
  function syncPlayerLoopUi() {
    var pl = document.getElementById('player');
    if (!pl || pl.hidden) return;
    var s = playerCurrent(); if (!s) return;
    var off = pl.querySelector('[data-act="pl-loop-off"]');
    var on = pl.querySelector('[data-act="pl-loop-on"]');
    if (off) off.classList.toggle('on', !PL.loop);
    if (on) on.classList.toggle('on', PL.loop);
    var tabs = pl.querySelectorAll('.cs-sec-tab');
    for (var i = 0; i < tabs.length; i++) tabs[i].classList.toggle('on', tabs[i].dataset.sec === PL.loopSec);
    var rows = pl.querySelectorAll('.cs-secrow');
    for (var j = 0; j < rows.length; j++) rows[j].classList.toggle('on', rows[j].dataset.sec === PL.loopSec);
    var info = document.getElementById('plLoopInfo');
    if (info) info.textContent = PL.loop ? plLoopLabel() : ((PL.loopSec || '구간 없음') + ' 구간');
    plSyncSecHint();
  }
  function renderPlayer() {
    var root = document.getElementById('playerRoot');
    var s = playerCurrent();
    if (!s) { root.innerHTML = ''; return; }
    var vid = ytId(s.yt);
    var secs = songFormOf(s);
    var curSec = PL.loopSec || (secs[0] || '');
    var nowSec = plNowSec(s);
    var secTabs = secs.map(function (f) {
      var t = secTimeOf(s, f);
      var cls = 'cs-sec-tab fm-' + formClass(f) + (curSec === f ? ' on' : '') + (nowSec === f ? ' live' : '') + (t == null ? ' unset' : '');
      return '<button type="button" class="' + cls + '" data-act="pl-sec-tab" data-sec="' + esc(f) + '" data-has="' + (t != null ? '1' : '0') + '">' +
        '<i class="cs-sec-dot" aria-hidden="true"></i><span class="cs-sec-nm">' + esc(f) + '</span>' +
        '<em class="cs-sec-t' + (t != null ? '' : ' unset') + '">' + (t != null ? fmtSec(t) : '미설정') + '</em></button>';
    }).join('');
    var secRows = secs.map(function (f) {
      var t = secTimeOf(s, f);
      var on = curSec === f, live = nowSec === f;
      var go = t != null ? '<i class="go">▶</i>' : '<i class="go none">›</i>';
      return '<div class="cs-secrow fm-' + formClass(f) + (on ? ' on' : '') + (live ? ' live' : '') + (t == null ? ' unset' : '') + '" data-sec="' + esc(f) + '" data-has="' + (t != null ? '1' : '0') + '">' +
        '<button type="button" class="cs-secrow-main" data-act="pl-sec" data-sec="' + esc(f) + '">' +
          '<i class="cs-sec-dot" aria-hidden="true"></i>' +
          '<b>' + esc(f) + '</b>' +
          '<span class="cs-sec-live">' + (live ? '재생 중' : '') + '</span>' +
          '<span class="t' + (t != null ? '' : ' unset') + '">' + (t != null ? fmtSec(t) : '미설정') + '</span>' + go +
        '</button>' +
        (isExec()
          ? '<div class="cs-sec-acts">' +
              '<button type="button" class="cs-sec-save" data-act="pl-mark" data-sec="' + esc(f) + '" aria-label="' + esc(f) + ' 지금 시간 찍기" title="지금 시간 찍기">지금 찍기</button>' +
              '<button type="button" class="cs-sec-edit" data-act="pl-mark-edit" data-sec="' + esc(f) + '" aria-label="' + esc(f) + ' 직접 입력" title="직접 입력">직접</button>' +
              '<button type="button" class="cs-sec-del" data-act="pl-mark-del" data-sec="' + esc(f) + '" aria-label="' + esc(f) + ' 시간 삭제" title="시간 삭제">×</button>' +
            '</div>'
          : '') +
      '</div>';
    }).join('');
    var queue = PL.songs.map(function (q, i) {
      return '<button type="button" class="cs-qrow' + (i === PL.idx ? ' on' : '') + '" data-act="pl-jump" data-idx="' + i + '">' +
        '<span class="cs-qno">' + (i + 1) + '</span>' +
        '<span class="cs-qmain"><b>' + esc(q.title) + '</b><small>연습키 ' + esc(effKeyOf(q) || q.key || '—') + ' · BPM ' + esc(q.bpm || '—') + '</small></span>' +
        '<em class="cs-qstate">' + (i === PL.idx ? '재생 중' : '대기') + '</em></button>';
    }).join('');
    var rateTxt = fmtRate(PL.rate);

    root.innerHTML = '<div class="cs-pl-wrap">' +
      '<header class="cs-pl-top">' +
        '<button class="cs-round" type="button" data-act="player-close" aria-label="플레이어 닫기">‹</button>' +
        '<span class="cs-pl-top-t">콘티 재생' + (PL.songs.length > 1 ? ' · 콘티 연속재생' : '') + '</span>' +
        '<span class="cs-pl-top-n" id="playerCount">' + (PL.idx + 1) + '/' + PL.songs.length + '곡</span>' +
      '</header>' +
      '<div class="cs-pl-body">' +
        '<div class="cs-pl-kicker">콘티 재생</div>' +
        '<h1 class="cs-pl-title">콘티 연속재생</h1>' +
        '<p class="cs-pl-desc">유튜브 링크가 있는 곡을 콘티 순서대로 이어서 재생합니다. 곡 구성, 속도, 구간반복을 한 화면에서 조절할 수 있어요.</p>' +
        '<div class="cs-card cs-now">' +
          '<div class="cs-now-head"><span class="cs-now-ic">▶</span><b>현재 재생</b><span class="cs-now-n" id="playerNowN">' + (PL.idx + 1) + '/' + PL.songs.length + '곡</span></div>' +
          '<div class="cs-frame" id="playerFrame">' +
            (vid ? '<iframe id="ytFrame" src="https://www.youtube.com/embed/' + vid + '?enablejsapi=1&playsinline=1&rel=0&modestbranding=1&origin=' + encodeURIComponent(location.origin) + '" title="' + esc(s.title) + ' YouTube" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>' : '<div class="pf-empty">유튜브 링크가 없어요</div>') +
          '</div>' +
          '<div class="cs-now-ctrl">' +
            '<button class="cs-play-btn pl-toggle-btn" type="button" data-act="pl-toggle" id="plToggle">' + (PL.playing ? '⏸ 일시정지' : '▶ 재생') + '</button>' +
            '<button class="cs-mini-soft" type="button" data-act="pl-back5">' + ICON.back5 + '5초 뒤로</button>' +
            '<button class="cs-mini-soft" type="button" data-act="pl-fwd5">' + ICON.fwd5 + '5초 앞으로</button>' +
          '</div>' +
          '<div class="cs-time-row"><b id="plTimeNow">' + fmtSec(PL.time) + '</b><span id="plTimeDur">' + (PL.dur ? fmtSec(PL.dur) : '--:--') + '</span></div>' +
          '<input type="range" class="cs-range" id="plSeek" min="0" max="' + Math.max(1, Math.round(PL.dur || 0)) + '" step="1" value="' + Math.round(PL.time || 0) + '" aria-label="재생 위치">' +
          '<div class="cs-speed-row"><span>재생속도</span><b id="plRateVal">' + rateTxt + '</b></div>' +
          '<input type="range" class="cs-range" id="plRate" min="0.5" max="2" step="0.05" value="' + PL.rate + '" aria-label="재생 속도">' +
          '<div class="cs-rate-ticks" id="plRateTicks" aria-hidden="true"><span data-rate="0.5">0.5x</span><span data-rate="1">1x</span><span data-rate="1.5">1.5x</span><span data-rate="2">2x</span></div>' +
          '<div class="cs-rate-chips" id="plRateChips" role="group" aria-label="재생 속도 빠른 선택">' +
            '<button type="button" class="cs-rate-chip" data-act="pl-rate-set" data-rate="0.75">0.75x</button>' +
            '<button type="button" class="cs-rate-chip" data-act="pl-rate-set" data-rate="1">1x</button>' +
            '<button type="button" class="cs-rate-chip" data-act="pl-rate-set" data-rate="1.25">1.25x</button>' +
            '<button type="button" class="cs-rate-chip" data-act="pl-rate-set" data-rate="1.5">1.5x</button>' +
            '<button type="button" class="cs-rate-chip" data-act="pl-rate-set" data-rate="2">2x</button>' +
          '</div>' +
          '<div class="cs-loop-row">' +
            '<div><b>구간반복</b><small id="plLoopInfo">' + esc(curSec || '구간 없음') + ' 구간</small></div>' +
            '<div class="cs-loop-tog"><button type="button" class="' + (!PL.loop ? 'on' : '') + '" data-act="pl-loop-off">반복 OFF</button><button type="button" class="' + (PL.loop ? 'on' : '') + '" data-act="pl-loop-on">반복 ON</button></div>' +
          '</div>' +
          '<p class="cs-loop-hint" id="plSecHint" hidden></p>' +
          '<div class="cs-sec-tabs" id="plSecTabs">' + (secTabs || '<span class="tiny muted">송폼이 아직 없어요</span>') + '</div>' +
        '</div>' +
        '<div class="cs-card cs-cur">' +
          '<div class="cs-cur-top"><span class="cs-cur-k">' + (PL.idx + 1) + '번 곡 · ' + (PL.playing ? '현재 재생 중' : '선택됨') + '</span><span class="cs-cur-time" id="plCurTime">' + fmtSec(PL.time) + ' / ' + (PL.dur ? fmtSec(PL.dur) : '--:--') + '</span></div>' +
          '<div class="cs-cur-title" id="plCurTitle">' + esc(s.title || '제목 없는 곡') + '</div>' +
          '<div class="cs-cur-meta" id="plCurMeta">' + esc(playerMetaText(s)) + '</div>' +
        '</div>' +
        '<div class="cs-card cs-sections">' +
          '<div class="cs-sec-h2"><b>곡 구성 및 구간반복</b><span>' + secs.length + '개</span></div>' +
          '<p class="cs-sec-sub">' + (isExec() ? "구간을 누르면 이동 · [지금 찍기]는 현재 재생 위치를 그 구간 시작으로 저장해요" : '구간을 누르면 해당 위치로 이동합니다.') + '</p>' +
          '<div class="cs-seclist">' + (secRows || '<div class="cs-dp-none">송폼이 아직 없어요 — 곡 상세에서 켜 주세요</div>') + '</div>' +
        '</div>' +
        '<div class="cs-card cs-queue">' +
          '<div class="cs-sec-h2"><b>곡 목록 큐</b><span>' + PL.songs.length + '곡</span></div>' +
          '<div class="cs-ql">' + queue + '</div>' +
        '</div>' +
      '</div>' +
      '<div class="cs-pl-sticky">' +
        '<button class="cs-qbtn' + (PL.idx > 0 ? ' on' : '') + '" type="button" data-act="pl-prev"' + (PL.idx === 0 ? ' disabled' : '') + '>‹ 이전 곡</button>' +
        '<button class="cs-qbtn main pl-toggle-btn" type="button" data-act="pl-toggle">' + (PL.playing ? '⏸ 일시정지' : '▶ 재생') + '</button>' +
        '<button class="cs-qbtn next" type="button" data-act="pl-next"' + (PL.idx >= PL.songs.length - 1 ? ' disabled' : '') + '>다음 곡 ›</button>' +
      '</div>' +
    '</div>';
    syncPlayerRateUi();
    syncPlayerNowSec();
    plSyncSecHint();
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
    var ns = PL.songs[idx];
    PL.loopSec = songFormOf(ns)[0] || 'Intro';
    renderPlayer();
    var pl = document.getElementById('player'); if (pl) pl.scrollTop = 0;
  }
  function plMarkSection(sec) {
    var s = playerCurrent(); if (!s) return;
    if (!isExec()) { toast('구간 시간 저장은 팀장·임원만 할 수 있어요'); return; }
    sec = sec || PL.loopSec;
    if (!sec) return;
    var t = Math.round(Number(PL.time) || 0);
    plSaveSectionTime(sec, t, sec + ' 구간을 ' + fmtSec(t) + '에 저장했어요');
  }
  /* v4.3.5: [직접] — mm:ss 직접 입력 시트 → plSaveSectionTime */
  function plEditSectionTime(sec) {
    var s = playerCurrent(); if (!s) return;
    if (!isExec()) { toast('구간 시간 저장은 팀장·임원만 할 수 있어요'); return; }
    if (!sec) return;
    var cur = secTimeOf(s, sec);
    fieldSheet({
      title: sec + ' 구간 시간 직접 입력',
      desc: '영상에서 <b>' + esc(sec) + '</b> 구간이 시작하는 시간을 <b>분:초</b>로 적어 주세요. (예: 1:05)',
      label: '시작 시간 (mm:ss)',
      value: cur != null ? fmtSec(cur) : '',
      placeholder: '0:00',
      required: true,
      saveLabel: '저장',
      save: function (v) {
        var txt = String(v || '').trim();
        if (!/^(\d{1,3}:\d{1,2}|\d{1,4})$/.test(txt)) { toast('mm:ss 형식으로 적어 주세요 (예: 1:05)'); return; }
        var t = parseSec(txt);
        plSaveSectionTime(sec, t, sec + ' 구간을 ' + fmtSec(t) + '에 저장했어요');
      }
    });
  }
  /* v4.3.5: [×] — 해당 구간 시간 삭제 */
  function plDeleteSectionTime(sec) {
    var s = playerCurrent(); if (!s) return;
    if (!isExec()) { toast('구간 시간 저장은 팀장·임원만 할 수 있어요'); return; }
    if (!sec) return;
    if (secTimeOf(s, sec) == null) { toast(sec + ' 구간은 저장된 시간이 없어요'); return; }
    plSaveSectionTime(sec, null, sec + ' 구간 시간을 지웠어요');
  }
  function plSeekBy(delta) {
    var cur = Number(PL.time) || 0;
    var next = Math.max(0, cur + delta);
    if (PL.dur) next = Math.min(PL.dur, next);
    PL.time = next;
    playerYtCmd('seekTo', [next, true]);
    syncPlayerUi();
    toast((delta < 0 ? '5초 뒤로 · ' : '5초 앞으로 · ') + fmtSec(next));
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
    /* v4.3.5: 사용자가 방금 바꾼 속도(2초 안)는 늦게 도착한 예전 값으로 되돌리지 않는다 */
    if (typeof info.playbackRate === 'number' && info.playbackRate > 0) {
      if (!PL.rateCmdAt || (Date.now() - PL.rateCmdAt) > 2000 || Math.abs(info.playbackRate - PL.rate) < 0.001) PL.rate = info.playbackRate;
    }
    if (typeof info.playerState === 'number') {
      var st = info.playerState;
      var was = PL.state; PL.state = st;
      var isPlaying = st === 1;
      if (isPlaying !== PL.playing) { PL.playing = isPlaying; }
      if (st === 0 && was !== 0 && PL.idx < PL.songs.length - 1) {
        plSwitchTo(PL.idx + 1, true);
        return;
      }
    }
    syncPlayerUi();
  });
  setInterval(function () {
    var pl = document.getElementById('player');
    if (!pl || pl.hidden) return;
    syncPlayerUi();
    if (PL.loop && PL.playing) {
      var r = plLoopRange();
      if (r && PL.time >= r.end - 0.25) {
        playerYtCmd('seekTo', [r.start, true]);
        playerYtCmd('playVideo', []);
      }
    }
  }, 1000);

  /* ───────────────────────── 콘티 JSON 내보내기 ───────────────────────── */
  function contiExportJson(date) {
    var cf = cloudOn() ? RC().contiFor(date) : null;
    var songs = getSongs(date);
    var memos = getMemos(date);
    return {
      app: 'REJOICE 찬양팀 2027', version: APP_VERSION, exportedAt: new Date().toISOString(),
      conti: cf ? { date: date, title: contiDisplayTitle(date, cf), serviceTag: cf.service_tag || '', subtitle: cf.subtitle || '', emphasis: cf.emphasis || '', order: getConti(date) } : { date: date },
      songs: songs.map(function (s) { return { title: s.title, key: s.key, bpm: s.bpm, capo: Number(s.capo) || 0, form: s.form || [], youtube: s.yt || '', ment: s.ment || '', memo: s.memo || '' }; }),
      comments: memos.map(function (m) { return { author: m.author_name || '팀원', text: m.text }; })
    };
  }

  /* ───────────────────────── SCHEDULE (일정 · v4.3.6 월별 연대기 + 월간 달력) ─────────────────────────
     운영 → 전체 일정 열기: 상단 월별 탭(전체 · 1월~12월 · 건수 배지) → 날짜를 누르지 않아도
     2026년 12월~2027년 12월 일정이 월 헤더별로 연대기처럼 쭉 보인다 (팀원은 읽기 전용 · 임원 전용 일정 숨김).
     맨 아래 「월간 달력으로 보기」를 펼치면 기존 달력·날짜 상세(순서표·생일) 그대로 사용 가능. */
  function schedAllEvents() {
    var out = dbEventObjs().concat(staticEventObjs());
    out.sort(function (a, b) {
      if (a.date !== b.date) return a.date < b.date ? -1 : 1;
      if (calSortKey(a) !== calSortKey(b)) return calSortKey(a) - calSortKey(b);
      return (a.db ? 0 : 1) - (b.db ? 0 : 1);
    });
    return out;
  }
  /* 상세 메모에서 시각(H:MM)을 떼어 시각 칩과 장소/메모 줄로 나눈 — '17:30 · 청년부실' → {time:'17:30', place:'청년부실'} */
  function schedTimePlace(txt) {
    var s = String(txt == null ? '' : txt).trim().replace(/^[·\-–—\s]+/, '');
    var m = s.match(/^(\d{1,2}:\d{2})\s*(?:[·\-–—,|\/]\s*)?(.*)$/);
    if (m) return { time: m[1], place: String(m[2] || '').trim() };
    return { time: '', place: s };
  }
  function schedTabCounts(evs) {
    var c = {};
    evs.forEach(function (e) { var mm = Number(String(e.date || '').slice(5, 7)); if (mm >= 1 && mm <= 12) c[mm] = (c[mm] || 0) + 1; });
    return c;
  }
  function schedTabsHtml(evs) {
    var cnt = schedTabCounts(evs);
    var tab = String(UI.schedTab == null ? 'all' : UI.schedTab);
    var out = '<div class="sch-tabs" id="schTabs" role="tablist" aria-label="월별 일정 탭">' +
      '<button class="sch-tab' + (tab === 'all' ? ' on' : '') + '" type="button" role="tab" aria-selected="' + (tab === 'all') + '" data-act="sched-tab" data-m="all">전체<i>' + evs.length + '</i></button>';
    for (var mo = 1; mo <= 12; mo++) {
      out += '<button class="sch-tab' + (tab === String(mo) ? ' on' : '') + '" type="button" role="tab" aria-selected="' + (tab === String(mo)) + '" data-act="sched-tab" data-m="' + mo + '">' + mo + '월<i>' + (cnt[mo] || 0) + '</i></button>';
    }
    return out + '</div>';
  }
  function schedItemHtml(e) {
    var d = parseYmd(e.date);
    var wd = WD[d.getDay()];
    var isX = e.scope === 'exec';
    var tp = schedTimePlace(e.sub || '');
    var badges = [];
    if (e.db) {
      badges.push(isX ? '<span class="pill p-gold sch-bd">' + ICON.lock + '임원 전용</span>' : '<span class="pill p-navy sch-bd">팀원</span>');
      if (e.category === 'meeting') badges.push('<span class="pill p-meet sch-bd">정기모임</span>');
      if (e.category === 'worship') badges.push('<span class="pill p-soft sch-bd">예배 · 모임</span>');
    } else {
      badges.push('<span class="pill p-soft sch-bd">2027 연간</span>');
      (e.badges || []).forEach(function (x) { badges.push('<span class="pill ' + x[1] + ' sch-bd">' + esc(x[0]) + '</span>'); });
    }
    var meta = '';
    if (tp.time || tp.place) {
      meta = '<div class="sch-meta">' +
        (tp.time ? '<span class="sch-time">' + esc(tp.time) + '</span>' : '') +
        (tp.place ? '<span class="sch-place">' + esc(tp.place) + '</span>' : '') +
      '</div>';
    }
    var canEdit = isExec() && cloudOn() && e.db;
    var acts = canEdit ? '<div class="sch-acts">' +
        '<button class="mini-btn" type="button" data-act="cal-edit" data-id="' + esc(e.id) + '" aria-label="일정 수정">' + ICON.edit + '</button>' +
        '<button class="mini-btn" type="button" data-act="cal-del" data-id="' + esc(e.id) + '" aria-label="일정 삭제">' + ICON.trash + '</button>' +
      '</div>' : '';
    return '<div class="sch-item ' + (isX ? 'exec' : 'member') + (e.db ? '' : ' annual') + '"' + (e.db ? ' data-ev-id="' + esc(e.id) + '"' : '') + '>' +
      '<div class="sch-date' + (d.getDay() === 0 ? ' sun' : '') + '"><b>' + (d.getMonth() + 1) + '/' + d.getDate() + '</b><em>(' + wd + ')</em></div>' +
      '<div class="sch-main">' +
        '<div class="sch-title">' + esc(e.title) + '</div>' +
        meta +
        '<div class="sch-bdrow">' + badges.join('') + '</div>' +
      '</div>' +
      acts +
    '</div>';
  }
  function schedChronicleHtml(evs) {
    var tab = String(UI.schedTab == null ? 'all' : UI.schedTab);
    var months = [];
    for (var y = 2026; y <= 2027; y++) {
      for (var mo = 1; mo <= 12; mo++) {
        var ym = y + '-' + pad2(mo);
        if (ym < CAL_MIN || ym > CAL_MAX) continue;
        months.push({ ym: ym, y: y, m: mo });
      }
    }
    var sel = months.filter(function (x) { return tab === 'all' || String(x.m) === tab; });
    var html = '';
    sel.forEach(function (x) {
      var list = evs.filter(function (e) { return String(e.date || '').slice(0, 7) === x.ym; });
      if (!list.length && tab === 'all') return;
      html += '<div class="sch-month" data-ym="' + x.ym + '">' +
        '<div class="sch-mhead"><b>' + x.y + '년 ' + x.m + '월</b><span>' + list.length + '건</span></div>' +
        (list.length ? list.map(schedItemHtml).join('') : '<div class="sch-empty">' + x.m + '월에는 등록된 일정이 없어요.</div>') +
      '</div>';
    });
    if (!html) html = '<div class="sch-empty">등록된 일정이 없어요.</div>';
    return '<div class="sch-chr" id="schedChron">' + html + '</div>';
  }
  function schedCalDetHtml() {
    var open = !!UI.schedCalOpen;
    return '<details class="acc sch-caldet" id="schCalDet"' + (open ? ' open' : '') + '>' +
      '<summary><span><b>' + ICON.calendar + '월간 달력으로 보기</b><em>날짜를 눌러 그 날의 순서표 · 생일까지 확인</em></span><i></i></summary>' +
      '<div class="sch-calbody">' + calendarBlockHtml() + '</div>' +
    '</details>';
  }
  function schedCountNow() {
    return schedAllEvents().length;
  }
  function updateScheduleHead() {
    var t = document.getElementById('subTitle');
    var r = document.getElementById('subRight');
    if (t) t.textContent = '전체 일정';
    if (r) r.textContent = (isExec() ? '임원' : '팀원') + ' · ' + schedCountNow() + '건';
  }
  function openSchedule() {
    UI.subPage = 'schedule';
    var sp = document.getElementById('subpage');
    sp.hidden = false;
    sp.scrollTop = 0;
    renderSchedule();
  }
  function closeSub() { var sp = document.getElementById('subpage'); sp.hidden = true; sp.scrollTop = 0; UI.subPage = null; }

  function renderSchedule() {
    var host = document.getElementById('subBody');
    if (!host) return;
    updateScheduleHead();
    var evs = schedAllEvents();
    host.innerHTML = '<div class="pad sch-pad">' + schedTabsHtml(evs) + schedChronicleHtml(evs) + schedCalDetHtml() + '</div>';
    schedCenterTab();
    ensureSheetsLoad();
  }
  /* 선택된 월 탭이 가로 스크롤 밖에 있으면 가운데로 와 보이게 (세로 스크롤은 건드리지 않음) */
  function schedCenterTab() {
    var tabsEl = document.getElementById('schTabs');
    var on = tabsEl && tabsEl.querySelector('.sch-tab.on');
    if (!tabsEl || !on) return;
    var tr = tabsEl.getBoundingClientRect(), or = on.getBoundingClientRect();
    if (!tr.width) return;
    var delta = (or.left + or.width / 2) - (tr.left + tr.width / 2);
    var max = tabsEl.scrollWidth - tabsEl.clientWidth;
    tabsEl.scrollLeft = Math.max(0, Math.min(max, tabsEl.scrollLeft + delta));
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
  /* ── v4.3.5: 악보 같은 곡 묶기 — 제목 꼬리표((1/3)·(2-3)·(E키)·(코드차트)·G키·PDF)를 떼고 같은 곡끼리 한 카드 ──
     프런트엔드 그룹핑만 · DB sheet_music 79행 그대로 (같은 곡이면 눌렀을 때 모든 키/쪽을 함께 본다) */
  var SHEET_KEY_TAIL_RE = /^[A-Ga-g][#b♯♭]?(\s*(?:→|->|-|~|\/|,|·)\s*[A-Ga-g][#b♯♭]?)*\s*키$/;
  var SHEET_VERBOSE_RE = /^(코드\s*차트|코드|차트|chord\s*chart|chart|score|악보|pdf)$/i;
  function sheetPageMarker(title) {
    var m = String(title || '').match(/[\(\[]\s*(\d{1,2})\s*[-\/]\s*(\d{1,2})\s*[\)\]]\s*$/);
    return m ? (Number(m[1]) + '/' + Number(m[2])) : '';
  }
  /* 표시용 곡명 — 쪽수·키·코드차트·PDF 꼬리표만 제거 (부제 괄호는 그대로)
     '거룩하신 전능의 주 (1/3)' → '거룩하신 전능의 주' · '더 원합니다 (예수 사랑합니다)' 는 그대로 */
  function sheetBaseTitle(title) {
    var orig = String(title || '').trim();
    var s = orig;
    for (var i = 0; i < 4; i++) {
      var m = s.match(/[\(\[]\s*([^\(\)\[\]]*?)\s*[\)\]]\s*$/);
      if (!m) break;
      var inner = m[1];
      var isPage = /^\d{1,2}\s*[-\/]\s*\d{1,2}$/.test(inner);
      var isKey = SHEET_KEY_TAIL_RE.test(inner) || /^키\s*[:：]?\s*[A-Ga-g][#b♯♭]?$/i.test(inner);
      if (!(isPage || isKey || SHEET_VERBOSE_RE.test(inner))) break;
      s = s.slice(0, m.index).trim();
    }
    s = s.replace(/\s*(코드\s*차트|chord\s*chart|pdf)\s*$/i, '').trim();
    var km = s.match(/\s+([A-Ga-g][#b♯♭]?(\s*(?:→|->|-|~|\/|,|·)\s*[A-Ga-g][#b♯♭]?)*\s*키)$/);
    if (km) s = s.slice(0, km.index).trim();
    return s || orig;
  }
  function sheetGroupKey(r) {
    var t = sheetBaseTitle(r && r.title);
    return String(t).toLowerCase().replace(/[\s\-_·.,'"“”‘’()\[\]{}]/g, '');
  }
  function sheetRowTime(r) { var t = (r && r.created_at) ? Date.parse(r.created_at) : 0; return (t && !isNaN(t)) ? t : 0; }
  function sheetRowPage(r) { var p = sheetPageMarker(r && r.title); return p ? (Number(p.split('/')[0]) || 0) : 0; }
  function sheetOrderRows(rows) {
    return rows.slice().sort(function (a, b) {
      var pa = sheetRowPage(a), pb = sheetRowPage(b);
      if (pa !== pb) return pa - pb;
      var ka = String(a.song_key || ''), kb = String(b.song_key || '');
      if (ka !== kb) return ka.localeCompare(kb);
      return sheetRowTime(a) - sheetRowTime(b);
    });
  }
  /* 검색어까지 적용한 곡 그룹 목록 (최근 올린 곡 먼저) */
  function sheetGroups() {
    var c = RC();
    var all = (c && c.sheets) ? c.sheets() : [];
    var q = String(UI.sheetQ || '').trim().toLowerCase();
    var map = {}, order = [];
    all.forEach(function (r) {
      var k = sheetGroupKey(r);
      if (!map[k]) { map[k] = { key: k, title: sheetBaseTitle(r.title) || r.title, rows: [] }; order.push(k); }
      map[k].rows.push(r);
      var bt = sheetBaseTitle(r.title) || r.title;
      if (bt.length < map[k].title.length) map[k].title = bt;
    });
    var groups = order.map(function (k) {
      var g = map[k];
      g.rows = sheetOrderRows(g.rows);
      g.rep = g.rows[0];
      g.time = Math.max.apply(null, g.rows.map(sheetRowTime).concat([0]));
      return g;
    });
    groups.sort(function (a, b) { return (b.time - a.time) || a.title.localeCompare(b.title); });
    if (q) {
      groups = groups.filter(function (g) {
        var hay = [g.title].concat(g.rows.map(function (r) { return [r.title || '', r.song_key || '', r.note || '', r.file_name || ''].join(' '); })).join(' ').toLowerCase();
        return hay.indexOf(q) >= 0;
      });
    }
    return groups;
  }
  function sheetGroupInfo(g) {
    var keys = [], pages = [], kinds = [];
    g.rows.forEach(function (r) {
      var k = String(r.song_key || '').trim();
      if (k && keys.indexOf(k) < 0) keys.push(k);
      var p = sheetPageMarker(r.title);
      if (p && pages.indexOf(p) < 0) pages.push(p);
      var kl = sheetKindLabel(r.file_type);
      if (kinds.indexOf(kl) < 0) kinds.push(kl);
    });
    return { keys: keys, pages: pages, kinds: kinds, n: g.rows.length };
  }
  /* 배지 — 「3개」 + 「E · G · A」 또는 「3쪽」 처럼 안에 뭐가 들었는지 한눈에 */
  function sheetGroupMetaHtml(g) {
    var info = sheetGroupInfo(g), out = [];
    if (info.n > 1) out.push('<span class="pill p-navy sh-gcount">' + info.n + '개</span>');
    if (info.pages.length > 1) out.push('<span class="pill p-gold sh-gsum">' + info.pages.length + '쪽</span>');
    else if (info.keys.length > 1) {
      var kl = info.keys.join(' · ');
      out.push('<span class="pill p-gold sh-gsum">' + esc(kl.length > 16 ? (info.n + '개') : kl) + '</span>');
    } else if (info.keys.length === 1) out.push('<span class="pill p-navy">Key ' + esc(info.keys[0]) + '</span>');
    out.push('<span class="pill ' + (g.rep.file_type === 'pdf' ? 'p-out' : (g.rep.file_type === 'link' ? 'p-soft' : 'p-gold')) + '">' + esc(info.kinds.join(' · ')) + '</span>');
    return out.join('');
  }
  function sheetCardHtml(g) {
    var isE = isExec();
    var rep = g.rep;
    var note = '';
    for (var i = 0; i < g.rows.length; i++) if (g.rows[i].note) { note = g.rows[i].note; break; }
    var by = (rep.author_name ? esc(rep.author_name) : '팀');
    if (g.rows.length > 1) by = g.rows.length + '개 버전 · ' + by;
    if (fmtSheetDate(rep.created_at)) by += ' · ' + fmtSheetDate(rep.created_at);
    return '<div class="sheet-item" data-act="sheet-view" data-id="' + esc(rep.id) + '" data-gkey="' + esc(g.key) + '" role="button" tabindex="0">' +
      '<span class="sh-thumb-wrap">' + sheetThumbHtml(rep) + (g.rows.length > 1 ? '<span class="sh-stack">' + g.rows.length + '</span>' : '') + '</span>' +
      '<div class="sh-main">' +
        '<div class="sh-title">' + esc(g.title) + '</div>' +
        '<div class="sh-meta">' + sheetGroupMetaHtml(g) + '</div>' +
        (note ? '<div class="sh-note">' + esc(note) + '</div>' : '') +
        '<div class="sh-by">' + by + '</div>' +
      '</div>' +
      '<div class="sh-acts">' +
        '<button class="sh-dl" type="button" data-act="sheet-dl" data-id="' + esc(rep.id) + '" aria-label="' + esc(g.title) + ' 악보 저장" title="' + esc(sheetSaveName(rep)) + '">' + ICON.download + '저장</button>' +
        (isE ? '<button class="mini-btn sh-del" type="button" data-act="sheet-del" data-id="' + esc(rep.id) + '" aria-label="악보 삭제">' + ICON.trash + '</button>' : '') +
      '</div>' +
    '</div>';
  }
  function sheetListHtml() {
    var groups = sheetGroups();
    var q = String(UI.sheetQ || '').trim().toLowerCase();
    if (!groups.length) {
      return '<div class="empty-note">' + (q ? '검색 결과가 없어요.' : '아직 올라온 악보가 없어요. 팀장·임원이 + 악보 올리기로 추가할 수 있어요.') + '</div>';
    }
    return groups.map(sheetCardHtml).join('');
  }
  /* 악보 자료실 본문 — subpage(기존) 와 v4.3.8 콘티 탭 「악보」 서브탭 인라인에서 같이 쓴다 */
  function libraryContentHtml(inline) {
    var c = RC();
    if (c.resolveSheetUrls) c.resolveSheetUrls();
    var all = c.sheets();
    var isE = isExec();
    return (inline ? '' : '<div class="sh" style="margin-top:4px"><div><div class="sh-k">SHEET MUSIC · 자료실</div><div class="sh-t">악보 자료실</div></div><div class="sh-r">악보 ' + all.length + '개</div></div>') +
      (inline ? '' : '<p class="lead">예배에 쓰는 <b>악보만</b> 모아 둔 자료실이에요. 같은 곡은 한 카드로 묶여 있고, 누르면 모든 키·쪽을 한 번에 보며 <b>📥 저장</b>으로 내려받을 수 있어요.</p>') +
      '<div class="sch-search cs-sheet-search"><input id="sheetSearch" type="search" placeholder="곡명 · Key 검색" maxlength="40" value="' + esc(UI.sheetQ || '') + '" enterkeyhint="search" autocomplete="off"></div>' +
      (isE ? '<button class="btn gold block" type="button" data-act="sheet-add" style="margin-top:10px">+ 악보 올리기</button>' : '<div class="tiny muted" style="margin-top:10px">악보 업로드 · 삭제는 팀장·임원만 할 수 있어요</div>') +
      '<div class="sheet-list" id="sheetList" style="margin-top:12px">' + sheetListHtml() + '</div>';
  }
  function libraryHtml() {
    if (!loggedIn()) {
      return '<div class="pad" style="padding-top:14px">' + loginNoticeHtml('로그인하면 악보 자료실이 열려요', '팀 악보(이미지 · PDF)는 로그인한 팀원만 볼 수 있어요.<br>팀장·임원은 악보를 올리고 지울 수 있어요.') + '</div>';
    }
    if (!cloudOn()) {
      return '<div class="pad" style="padding-top:14px"><div class="card" style="padding:16px"><span class="small muted">악보 자료실을 불러오는 중…</span></div></div>';
    }
    return '<div class="pad" style="padding-top:14px">' + libraryContentHtml(false) + '</div>';
  }

  /* v4.3.8: 콘티 탭의 「악보」 서브탭으로 이동 (기존 subpage 자료실 대신) · v4.3.9: 운영/더보기 버튼은 제거하고 ?tab=library 딥링크에서만 호출 */
  function openLibrary() {
    if (UI.tab !== 'conti') setTab('conti');
    UI.contiView = 'list';
    UI.contiSub = 'sheet';
    UI.contiDrawer = false; UI.contiDrawerYm = null;
    renderConti();
    window.scrollTo(0, 0);
  }
  /* 악보 목록이 바뀔 때(올리기·삭제) — 콘티 탭 인라인 악보 서브탭도 다시 그림 */
  function refreshSheetViews() {
    renderLibrary();
    if (UI.tab === 'conti' && UI.contiView === 'list' && UI.contiSub === 'sheet') renderConti();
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
    var imgs = document.querySelectorAll('#viewerImg, #viewerBody .shv-img');
    if (!imgs.length) return;
    viewZoomIdx = Math.max(0, Math.min(VIEW_ZOOMS.length - 1, idx));
    for (var i = 0; i < imgs.length; i++) {
      imgs[i].style.width = Math.round(VIEW_ZOOMS[viewZoomIdx] * 100) + '%';
      imgs[i].dataset.zoom = String(VIEW_ZOOMS[viewZoomIdx]);
    }
    var zb = document.getElementById('viewerZoom');
    if (zb) zb.textContent = viewZoomIdx === 0 ? '확대' : (VIEW_ZOOMS[viewZoomIdx] + '× 원래대로');
  }
  /* ── v4.3.5: 악보 저장(다운로드) — 서명 URL → fetch → Blob → a[download] (iOS 는 공유 시트 → 실패하면 새 창) ── */
  function sheetSaveName(row) {
    if (!row) return '악보';
    var base = String(row.file_name || '').trim();
    if (base && /\.[A-Za-z0-9]{2,5}$/.test(base)) return base;
    var ext = '';
    var m = String(row.file_path || '').match(/\.([A-Za-z0-9]{2,5})$/);
    if (m) ext = m[1].toLowerCase();
    if (!ext) ext = row.file_type === 'pdf' ? 'pdf' : 'png';
    var t = sheetBaseTitle(row.title || '') || String(row.title || '').trim();
    return (t || '악보') + '.' + ext;
  }
  function sheetSaveAnchor(blob, name) {
    var objUrl = '';
    try { objUrl = URL.createObjectURL(blob); } catch (e) { objUrl = ''; }
    if (!objUrl) { toast('저장하지 못했어요 — 잠시 뒤 다시 시도해 주세요'); return false; }
    var a = document.createElement('a');
    a.href = objUrl; a.download = name; a.rel = 'noopener'; a.style.display = 'none';
    document.body.appendChild(a);
    try { a.click(); } catch (e) {}
    setTimeout(function () {
      try { URL.revokeObjectURL(objUrl); } catch (e) {}
      if (a.parentNode) a.parentNode.removeChild(a);
    }, 6000);
    return true;
  }
  function sheetDownload(id, btn) {
    var row = (RC() && RC().sheetById) ? RC().sheetById(id) : null;
    if (!row) { toast('악보를 찾을 수 없어요'); return; }
    if (row.file_type === 'link') {
      if (!/^https?:\/\//i.test(row.file_url || '')) { toast('링크가 비어 있어요'); return; }
      window.open(row.file_url, '_blank', 'noopener');
      toast('링크를 새 창에서 열었어요');
      return;
    }
    var name = sheetSaveName(row);
    function busy() { if (!btn) return; btn.disabled = true; btn.classList.add('busy'); btn.textContent = '저장 중…'; }
    function idle() { if (!btn) return; btn.disabled = false; btn.classList.remove('busy'); btn.innerHTML = ICON.download + '저장'; }
    busy();
    function fallback(url) {
      try { window.open(url, '_blank', 'noopener'); toast('새 창에서 열었어요 — 길게 눌러 저장해 주세요'); }
      catch (e) { toast('저장하지 못했어요 — 잠시 뒤 다시 시도해 주세요'); }
    }
    RC().prepareSheetUrl(row.file_path).then(function (url) {
      if (!url) { idle(); toast('악보 주소를 받지 못했어요 — 잠시 뒤 다시 시도해 주세요'); return; }
      fetch(url, { mode: 'cors', cache: 'no-store' }).then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.blob();
      }).then(function (blob) {
        if (!blob || !blob.size) throw new Error('empty');
        var file = null;
        try {
          if (window.File) file = new File([blob], name, { type: blob.type || (row.file_type === 'pdf' ? 'application/pdf' : 'image/png') });
        } catch (e) { file = null; }
        if (file && isIOS() && navigator.canShare && navigator.share && navigator.canShare({ files: [file] })) {
          idle();
          navigator.share({ files: [file], title: sheetBaseTitle(row.title) || row.title }).then(function () {
            toast('악보를 저장했어요 — ' + name);
          }, function () { if (sheetSaveAnchor(blob, name)) toast('악보를 저장했어요 — ' + name); });
          return;
        }
        var ok = sheetSaveAnchor(blob, name);
        idle();
        if (ok) toast('악보를 저장했어요 — ' + name);
      }).catch(function () { idle(); fallback(url); });
    }, function () { idle(); toast('악보 주소를 받지 못했어요 — 잠시 뒤 다시 시도해 주세요'); });
  }

  /* ── v4.3.5: 같은 곡 묶음 뷰어 — 상단 키·쪽 칩으로 전환 + 아래로 모든 버전 나란히 보기 ── */
  var SHEET_V = { rows: [], cur: 0 };
  function sheetVerLabel(r) {
    if (!r) return '';
    var page = sheetPageMarker(r.title);
    var k = String(r.song_key || '').trim();
    var parts = [];
    if (page) parts.push(page);
    if (k) parts.push(k + '키');
    var lab = parts.join(' · ');
    if (r.file_type === 'pdf') lab = lab ? (lab + ' PDF') : 'PDF';
    if (!lab) lab = sheetKindLabel(r.file_type);
    return lab;
  }
  function sheetViewerMetaText() {
    var rows = SHEET_V.rows || [];
    if (!rows.length) return '';
    var r = rows[SHEET_V.cur] || rows[0];
    var keys = [], pages = [];
    rows.forEach(function (x) {
      var k = String(x.song_key || '').trim();
      if (k && keys.indexOf(k) < 0) keys.push(k);
      var p = sheetPageMarker(x.title);
      if (p && pages.indexOf(p) < 0) pages.push(p);
    });
    var bits = [];
    if (rows.length > 1) bits.push(rows.length + '개 버전');
    if (pages.length > 1) { bits.push(pages.length + '쪽'); bits.push(sheetVerLabel(r)); }
    else if (keys.length > 1) bits.push(keys.join(' · '));
    else if (keys.length === 1) bits.push('Key ' + keys[0]);
    if (r.note) bits.push(r.note);
    bits.push(fmtSheetDate(r.created_at));
    return bits.filter(Boolean).join(' · ');
  }
  function sheetVersionBodyHtml(r, i) {
    var body;
    if (r.file_type === 'link') {
      body = '<div class="shv-linkbox"><p>외부 링크 악보예요 — 새 창에서 열립니다.</p>' +
        '<a class="btn gold block" href="' + esc(r.file_url || '#') + '" target="_blank" rel="noopener">링크 열기</a></div>';
    } else if (r.file_type === 'pdf') {
      var url = (RC() && RC().sheetUrl) ? RC().sheetUrl(r.file_path) : '';
      body = '<div class="viewer-pdf shv-pdf"><span class="sh-thumb-ic pdf big">PDF</span>' +
        '<div class="viewer-pdf-name">' + esc(r.file_name || r.title) + '</div>' +
        '<div class="viewer-pdf-acts">' +
          (url ? '<a class="btn gold block" href="' + esc(url) + '" target="_blank" rel="noopener">PDF 새 탭에서 열기</a>' : '<span class="tiny muted">PDF 주소를 불러오는 중…</span>') +
        '</div></div>';
    } else {
      var u2 = (RC() && RC().sheetUrl) ? RC().sheetUrl(r.file_path) : '';
      body = u2 ? '<img class="viewer-img shv-img" src="' + esc(u2) + '" alt="' + esc(r.title) + ' 악보">'
                : '<div class="shv-wait" data-path="' + esc(r.file_path) + '">악보를 불러오는 중…</div>';
    }
    return '<section class="shv-sec' + (i === 0 ? ' on' : '') + '" id="shv_' + i + '" data-id="' + esc(r.id) + '">' +
      '<div class="shv-sec-h">' +
        '<b>' + esc(sheetVerLabel(r)) + '</b>' +
        '<span class="shv-sec-sub">' + esc(r.file_name || '') + '</span>' +
        '<button class="shv-dl" type="button" data-act="sheet-dl" data-id="' + esc(r.id) + '" aria-label="' + esc(sheetVerLabel(r)) + ' 저장" title="' + esc(sheetSaveName(r)) + '">' + ICON.download + '저장</button>' +
      '</div>' + body + '</section>';
  }
  function sheetViewerLoadImages() {
    var waits = document.querySelectorAll('#viewerBody .shv-wait[data-path], #viewerBody .shv-wait');
    for (var i = 0; i < waits.length; i++) (function (el) {
      var path = el.getAttribute('data-path') || '';
      if (!path || !RC().prepareSheetUrl) return;
      RC().prepareSheetUrl(path).then(function (u) {
        if (!u) { el.textContent = '악보를 열지 못했어요 — 잠시 뒤 다시 시도해 주세요'; return; }
        var img = document.createElement('img');
        img.className = 'viewer-img shv-img';
        img.src = u; img.alt = '악보';
        img.style.width = Math.round(VIEW_ZOOMS[viewZoomIdx] * 100) + '%';
        if (el.parentNode) el.parentNode.replaceChild(img, el);
      }, function () { el.textContent = '악보를 열지 못했어요 — 잠시 뒤 다시 시도해 주세요'; });
    })(waits[i]);
  }
  function sheetVerActivate(id, scroll) {
    var body = document.getElementById('viewerBody'); if (!body) return;
    var secs = body.querySelectorAll('.shv-sec'), target = null;
    for (var i = 0; i < secs.length; i++) {
      var on = secs[i].dataset.id === id;
      secs[i].classList.toggle('on', on);
      if (on) { target = secs[i]; SHEET_V.cur = i; }
    }
    var chips = body.querySelectorAll('.shv-chip');
    for (var j = 0; j < chips.length; j++) {
      var c = chips[j].dataset.id === id;
      chips[j].classList.toggle('on', c);
      chips[j].setAttribute('aria-selected', c ? 'true' : 'false');
    }
    var row = (RC() && RC().sheetById) ? RC().sheetById(id) : null;
    if (row) {
      var zb = document.getElementById('viewerZoom');
      if (zb) zb.hidden = row.file_type !== 'image';
      var meta = document.getElementById('viewerMeta');
      if (meta) meta.textContent = sheetViewerMetaText();
    }
    if (target && scroll) {
      try { target.scrollIntoView({ block: 'start' }); } catch (e) { body.scrollTop = target.offsetTop; }
    }
  }
  function openSheetGroup(row, focusId) {
    if (!row) { toast('악보를 찾을 수 없어요'); return; }
    var all = (cloudOn() && RC().sheets) ? RC().sheets() : [row];
    var gk = sheetGroupKey(row);
    var rows = all.filter(function (r) { return sheetGroupKey(r) === gk; });
    if (!rows.length) rows = [row];
    rows = sheetOrderRows(rows);
    var want = focusId || row.id, cur = 0;
    for (var i = 0; i < rows.length; i++) if (rows[i].id === want) cur = i;
    SHEET_V.rows = rows; SHEET_V.cur = cur;
    var group = rows.length > 1;
    var chips = group ? '<div class="shv-tabs" id="sheetVerTabs" role="tablist" aria-label="같은 곡 악보 버전">' + rows.map(function (r, i) {
      return '<button class="shv-chip' + (i === cur ? ' on' : '') + '" type="button" role="tab" aria-selected="' + (i === cur ? 'true' : 'false') + '" data-act="sheet-ver" data-id="' + esc(r.id) + '">' + esc(sheetVerLabel(r)) + '</button>';
    }).join('') + '</div>' : '';
    var stack = rows.map(sheetVersionBodyHtml).join('');
    document.getElementById('viewerTitle').textContent = sheetBaseTitle(row.title) || row.title;
    document.getElementById('viewerMeta').textContent = sheetViewerMetaText();
    document.getElementById('viewerBody').innerHTML = chips + '<div class="shv-stack" id="sheetVerStack">' + stack + '</div>';
    var zb = document.getElementById('viewerZoom');
    viewZoomIdx = 0;
    zb.textContent = '확대';
    zb.hidden = rows[cur].file_type !== 'image';
    document.getElementById('sheetViewer').hidden = false;
    var bodyEl = document.getElementById('viewerBody');
    bodyEl.scrollTop = 0;
    sheetVerActivate(rows[cur].id, false);
    sheetViewerLoadImages();
  }
  /* 기존 이름 유지 — 이제 같은 곡 묶음 뷰어로 연다 */
  function openSheetRow(row, focusId) { openSheetGroup(row, focusId); }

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
            refreshSheetViews();
          });
        } else {
          meta.file_url = body.querySelector('#shUrl').value.trim();
          if (!/^https?:\/\//i.test(meta.file_url)) { toast('https://로 시작하는 링크를 넣어 주세요'); return; }
          goBtn.disabled = true; goBtn.textContent = '올리는 중…';
          RC().addSheetLink(meta).then(function (row) {
            if (!row) { goBtn.disabled = false; goBtn.textContent = '올리기'; cloudErr(); return; }
            closeSheet(); cloudErr(); toast('악보 링크를 올렸어요');
            refreshSheetViews();
          });
        }
      });
    });
  }

  /* ── v3.9 금요일 날짜 선택 칩 (달력형 date · 드롭다운 없이 손가락 톡) ── */
  var FRIDAY_MIN = '2026-12-04', FRIDAY_MAX = '2027-12-31';
  var FRIDAY_LIST = null;
  function fridayDates() {
    if (FRIDAY_LIST) return FRIDAY_LIST;
    var out = [], d = parseYmd(FRIDAY_MIN), end = parseYmd(FRIDAY_MAX);
    while (d <= end) { if (d.getDay() === 5) out.push(ymd(d)); d.setDate(d.getDate() + 1); }
    FRIDAY_LIST = out;
    return out;
  }
  function fridayLong(dt) {
    var d = parseYmd(dt);
    return d.getFullYear() + '년 ' + (d.getMonth() + 1) + '월 ' + d.getDate() + '일 (' + WD[d.getDay()] + ')';
  }
  function ymLabel(ym) { var p = String(ym).split('-'); return p[0] + '.' + parseInt(p[1], 10); }
  function nextFridayOnOrAfter(dt) {
    var d = parseYmd(dt); var diff = (5 - d.getDay() + 7) % 7;
    d.setDate(d.getDate() + diff);
    var s = ymd(d);
    if (s < FRIDAY_MIN) return FRIDAY_MIN;
    if (s > FRIDAY_MAX) return snapFriday(FRIDAY_MAX);
    return s;
  }
  function snapFriday(dt) {
    var list = fridayDates();
    if (list.indexOf(dt) >= 0) return dt;
    var d = parseYmd(dt), best = '', bd = 1e18;
    for (var i = 0; i < list.length; i++) {
      var diff = Math.abs(parseYmd(list[i]) - d);
      if (diff < bd) { bd = diff; best = list[i]; }
    }
    return best || FRIDAY_MIN;
  }
  function buildDatePicker(host, opts) {
    opts = opts || {};
    var dates = fridayDates();
    var id = opts.id || 'csDate';
    var val = opts.value || nextFridayStr();
    if (dates.indexOf(val) < 0 && opts.exceptDate !== val) val = snapFriday(val);
    var state = { value: val, ym: val.slice(0, 7), exceptDate: '' };
    if (opts.exceptDate && dates.indexOf(opts.exceptDate) < 0) {
      state.exceptDate = opts.exceptDate;
      if (state.value === opts.exceptDate || dates.indexOf(state.value) < 0) state.ym = opts.exceptDate.slice(0, 7);
    }
    var months = [];
    dates.forEach(function (dt) { var ym = dt.slice(0, 7); if (months.indexOf(ym) < 0) months.push(ym); });
    if (months.indexOf(state.ym) < 0) state.ym = months[0];
    var reg = {};
    if (cloudOn() && RC().contiDates) RC().contiDates().forEach(function (x) { if (x !== opts.skipReg) reg[x] = true; });
    function render() {
      var h = '<input type="hidden" id="' + id + '" value="' + esc(state.value) + '">';
      h += '<div class="cs-dp-months" id="' + id + 'Months">' + months.map(function (ym) {
        return '<button type="button" class="cs-dp-m' + (ym === state.ym ? ' on' : '') + '" data-ym="' + ym + '">' + ymLabel(ym) + '</button>';
      }).join('') + '</div>';
      if (state.exceptDate) {
        var ed = parseYmd(state.exceptDate);
        h += '<div class="cs-dp-exc"><button type="button" class="cs-dp-day exc' + (state.value === state.exceptDate ? ' on' : '') + '" data-date="' + state.exceptDate + '"><b>' + (ed.getMonth() + 1) + '월 ' + ed.getDate() + '일 (' + WD[ed.getDay()] + ')</b><span>기존 날짜 유지</span><i>금요일 아님 · 예외</i></button></div>';
      }
      var days = dates.filter(function (dt) { return dt.slice(0, 7) === state.ym; });
      h += '<div class="cs-dp-grid" id="' + id + 'Days">' + days.map(function (dt) {
        var d = parseYmd(dt);
        return '<button type="button" class="cs-dp-day' + (state.value === dt ? ' on' : '') + '" data-date="' + dt + '"><b>' + (d.getMonth() + 1) + '월 ' + d.getDate() + '일</b><span>(' + WD[d.getDay()] + ')</span>' + (reg[dt] ? '<i>등록됨</i>' : '') + '</button>';
      }).join('') + '</div>';
      h += '<div class="cs-dp-sel">선택한 날짜 · <b id="' + id + 'Label">' + esc(fridayLong(state.value)) + '</b></div>';
      host.innerHTML = h;
    }
    host.onclick = function (e) {
      var mb = e.target.closest('.cs-dp-m');
      if (mb) { state.ym = mb.dataset.ym; render(); return; }
      var db = e.target.closest('.cs-dp-day');
      if (db) {
        state.value = db.dataset.date;
        state.ym = state.value.slice(0, 7);
        if (state.exceptDate && state.value === state.exceptDate) state.ym = state.exceptDate.slice(0, 7);
        render();
        if (opts.onChange) opts.onChange(state.value);
      }
    };
    render();
    return {
      getValue: function () { return state.value; },
      setValue: function (v) { state.value = v; state.ym = v.slice(0, 7); render(); }
    };
  }

  /* ── 콘티 정보 시트 (새 콘티 만들기 · 수정 · 금요일 칩 선택) ── */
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
      '<label class="field-lbl">예배 날짜 <span style="font-weight:600;color:var(--muted)">· 금요일만 선택할 수 있어요</span></label>' +
      '<div class="cs-datepick" id="ctDatePick"></div>' +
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
      var dp = buildDatePicker(body.querySelector('#ctDatePick'), {
        id: 'ctDate',
        value: isNew ? nextFridayStr() : date,
        exceptDate: (isNew || fridayDates().indexOf(date) >= 0) ? '' : date,
        skipReg: isNew ? '' : date
      });
      body.querySelectorAll('#ctTags .ct-tag').forEach(function (b) {
        b.addEventListener('click', function () {
          body.querySelector('#ctTag').value = b.dataset.tag;
          body.querySelectorAll('#ctTags .ct-tag').forEach(function (x) { x.classList.toggle('on', x === b); });
        });
      });
      body.querySelector('#ctCancel').addEventListener('click', closeSheet);
      body.querySelector('#ctSave').addEventListener('click', function () {
        var nd = dp.getValue();
        if (!nd) { toast('날짜를 골라 주세요'); return; }
        if (isNew && fridayDates().indexOf(nd) < 0) { toast('콘티는 금요일 날짜만 고를 수 있어요'); return; }
        var tag = body.querySelector('#ctTag').value.trim() || '금요모임';
        var payload = {
          title: body.querySelector('#ctTitle').value.trim(),
          service_tag: tag,
          subtitle: body.querySelector('#ctSub').value.trim(),
          emphasis: body.querySelector('#ctEm').value.trim()
        };
        var btn = this;
        btn.disabled = true; btn.textContent = '저장 중…';
        var moving = !isNew && nd !== date;
        var pro;
        if (isNew) { payload.date = nd; payload.order = CONTI_TEMPLATE.map(function (t) { return { id: uid(), text: t, done: false }; }); pro = RC().createConti(payload); }
        else if (moving) {
          pro = RC().moveConti(date, nd).then(function (mv) {
            if (!mv) return false;
            return RC().updateContiInfo(nd, payload);
          });
        } else pro = RC().updateContiInfo(date, payload);
        pro.then(function (ok) {
          btn.disabled = false; btn.textContent = isNew ? '콘티 만들기' : '저장';
          if (!ok) { cloudErr(); return; }
          cloudErr(); closeSheet();
          UI.contiDate = nd; UI.contiView = 'detail';
          renderConti(); window.scrollTo(0, 0);
          toast(isNew ? '콘티를 만들었어요 — 팀원 화면에도 바로 보여요' : (moving ? '콘티 날짜를 옮겼어요 — ' + nd.replace(/-/g, '.') : '콘티 정보를 저장했어요'));
        });
      });
    });
  }

  function openContiDupSheet() {
    if (!isExec()) { toast('콘티는 팀장·임원만 복제할 수 있어요'); return; }
    var date = getDateKey();
    var cf = RC().contiFor(date);
    if (!cf) return;
    var def = nextFridayOnOrAfter(addDaysStr(date, 7));
    if (def === date) def = nextFridayOnOrAfter(addDaysStr(date, 14));
    var html = '<p class="small" style="color:var(--ink-2);font-weight:500;line-height:1.55;margin:0 0 4px">「' + esc(contiDisplayTitle(date, cf)) + '」의 곡 목록과 콘티 정보를 새 날짜로 복사해요.<br>의견은 복사하지 않아요.</p>' +
      '<label class="field-lbl">새 예배 날짜 <span style="font-weight:600;color:var(--muted)">· 금요일만</span></label><div class="cs-datepick" id="dupDatePick"></div>' +
      '<div class="sheet-acts"><button class="btn ghost" type="button" id="dupCancel">취소</button><button class="btn gold" type="button" id="dupGo">복제</button></div>';
    openSheet('콘티 복제', html, function (body) {
      var dp = buildDatePicker(body.querySelector('#dupDatePick'), { id: 'dupDate', value: def });
      body.querySelector('#dupCancel').addEventListener('click', closeSheet);
      body.querySelector('#dupGo').addEventListener('click', function () {
        var nd = dp.getValue();
        if (!nd) { toast('새 날짜를 골라 주세요'); return; }
        if (nd === date) { toast('원본과 다른 날짜를 골라 주세요'); return; }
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

  /* ── v3.9 카톡 콘티 붙여넣기 → 자동 분석 → 바로 콘티 목록에 업로드 (팀장·임원 전용) ── */
  var KEY_TOKEN_RE = '(?:[A-G][#b]?m?(?:\\s*(?:->|→|~|-|–)\\s*[A-G][#b]?m?)?)';
  function normalizeContiKey(raw) {
    var k = String(raw || '').trim().replace(/\s+/g, '');
    k = k.replace(/->|→|~|–|—/g, '-');
    return k;
  }
  function splitSongTitleKey(s) {
    var t = String(s || '').trim();
    var key = '';
    var m = t.match(new RegExp('^(.*?)[\\(\\[\\{]\\s*(' + KEY_TOKEN_RE + ')(?:\\s*키)?\\s*[\\)\\]\\}]\\s*$'));
    if (m && m[1].trim()) { return { title: m[1].trim(), key: normalizeContiKey(m[2]) }; }
    m = t.match(new RegExp('^(.*?)\\s+(' + KEY_TOKEN_RE + ')(?:\\s*키|\\s*key)?\\s*$', 'i'));
    if (m && m[1].trim()) { return { title: m[1].trim(), key: normalizeContiKey(m[2]) }; }
    m = t.match(new RegExp('^(.*?)\\s*[-–—,:]\\s*(?:키\\s*)?(' + KEY_TOKEN_RE + ')\\s*키?\\s*$'));
    if (m && m[1].trim()) { return { title: m[1].trim(), key: normalizeContiKey(m[2]) }; }
    return { title: t, key: '' };
  }
  function findDateInLine(line) {
    var m = line.match(/(\d{4})\s*[-./]\s*(\d{1,2})\s*[-./]\s*(\d{1,2})/);
    if (m) return { y: Number(m[1]), mo: Number(m[2]), d: Number(m[3]), explicitYear: true, raw: m[0] };
    m = line.match(/(\d{1,2})\s*월\s*(\d{1,2})\s*일/);
    if (m) return { y: 0, mo: Number(m[1]), d: Number(m[2]), explicitYear: false, raw: m[0] };
    m = line.match(/(?:^|\s)(\d{1,2})\s*[\/.]\s*(\d{1,2})(?=\s|$|[\(（·])/);
    if (m) return { y: 0, mo: Number(m[1]), d: Number(m[2]), explicitYear: false, raw: m[0].trim() };
    return null;
  }
  function resolveContiDate(dinfo) {
    if (!dinfo) return { date: '', snapped: false };
    var cands = [];
    if (dinfo.explicitYear) {
      var d0 = new Date(dinfo.y, dinfo.mo - 1, dinfo.d);
      if (d0.getMonth() === dinfo.mo - 1) cands.push(ymd(d0));
    } else {
      [2026, 2027].forEach(function (y) {
        var dd = new Date(y, dinfo.mo - 1, dinfo.d);
        if (dd.getMonth() === dinfo.mo - 1) cands.push(ymd(dd));
      });
    }
    var fridays = fridayDates();
    for (var i = 0; i < cands.length; i++) if (fridays.indexOf(cands[i]) >= 0) return { date: cands[i], snapped: false };
    for (var j = 0; j < cands.length; j++) {
      if (cands[j] >= FRIDAY_MIN && cands[j] <= FRIDAY_MAX) return { date: snapFriday(cands[j]), snapped: true, original: cands[j] };
    }
    var base = cands[cands.length - 1] || ymd(today0());
    return { date: snapFriday(base), snapped: true, original: base };
  }
  function inferServiceTag(text, date) {
    var t = String(text || '');
    if (/수요\s*예배|수요모임|수요\s*찬양/.test(t)) return '수요예배';
    if (/특별\s*예배|특새|부흥|집회|성탄|부활|송구영신/.test(t)) return '특별예배';
    if (/주일|주일\s*[1-4]\s*부|[1-4]\s*부\s*예배|청년부/.test(t)) return '주일예배';
    if (/금요/.test(t)) return '금요모임';
    var d = parseYmd(date);
    return d.getDay() === 0 ? '주일예배' : (d.getDay() === 5 ? '금요모임' : '예배');
  }
  function parseKakaoConti(text) {
    var rawLines = String(text || '').replace(/\r\n?/g, '\n').split('\n');
    var res = { title: '', date: '', snapped: false, originalDate: '', service_tag: '', songs: [], emphasisLines: [], warnings: [] };
    var lines = rawLines.map(function (l) { return String(l).replace(/\u00a0/g, ' ').trim(); });
    var dateLineIdx = -1, dinfo = null, titleLineIdx = -1;
    for (var li = 0; li < Math.min(lines.length, 8); li++) {
      if (!lines[li]) continue;
      if (/^\s*\d{1,2}\s*[.)]\s*\S/.test(lines[li])) continue;
      var d = findDateInLine(lines[li]);
      if (d) { dinfo = d; dateLineIdx = li; break; }
    }
    if (dinfo) {
      var dr = resolveContiDate(dinfo);
      res.date = dr.date; res.snapped = !!dr.snapped;
      if (dr.original) res.originalDate = dr.original;
      var full = lines[dateLineIdx].replace(/^[*\-•·※]\s*/, '').trim();
      var extra = full.replace(dinfo.raw, '').replace(/[\-–—:·|()\[\]]/g, ' ').replace(/\s+/g, ' ').trim();
      if (extra) res.title = (/콘티|예배|모임/.test(full) || /\d{1,2}\s*월/.test(dinfo.raw)) ? full : extra;
      else { var dd0 = parseYmd(res.date); res.title = (dd0.getMonth() + 1) + '월 ' + dd0.getDate() + '일 콘티'; }
    } else {
      for (var ti = 0; ti < Math.min(lines.length, 3); ti++) { if (lines[ti]) { titleLineIdx = ti; res.title = lines[ti].replace(/^[*\-•·※]\s*/, ''); break; } }
      var md = res.title ? res.title.match(/(\d{1,2})\s*월\s*(\d{1,2})\s*일/) : null;
      if (md) { var rr0 = resolveContiDate({ y: 0, mo: Number(md[1]), d: Number(md[2]), explicitYear: false }); res.date = rr0.date; res.snapped = !!rr0.snapped; }
    }
    if (res.title && res.title.length > 60) res.title = res.title.slice(0, 60);
    if (!res.date) { res.date = nextFridayStr(); res.warnings.push('날짜를 찾지 못해 다음 금요일로 설정했어요'); }
    res.service_tag = inferServiceTag(text, res.date);

    var skipIdx = {};
    if (dateLineIdx >= 0) skipIdx[dateLineIdx] = 1;
    if (titleLineIdx >= 0) skipIdx[titleLineIdx] = 1;
    var cur = null, notesMode = false;
    var CIRCLE = '①②③④⑤⑥⑦⑧⑨⑩⑪⑫⑬⑭⑮⑯⑰⑱⑲⑳';
    for (var i = 0; i < lines.length; i++) {
      var line = lines[i];
      if (!line || skipIdx[i]) continue;
      var um = line.match(/(?:https?:\/\/)?(?:www\.|m\.)?(?:youtu\.be\/[A-Za-z0-9_\-]+|youtube\.com\/(?:watch\?[^\s]+|shorts\/[A-Za-z0-9_\-]+|live\/[A-Za-z0-9_\-]+|embed\/[A-Za-z0-9_\-]+))[^\s]*/i);
      if (um && /youtu/i.test(um[0])) {
        var yurl = um[0]; if (!/^https?:\/\//i.test(yurl)) yurl = 'https://' + yurl;
        if (cur && !cur.yt) cur.yt = yurl;
        else if (!cur) res.emphasisLines.push(yurl);
        continue;
      }
      var sm = line.match(/^\s*(?:[-•*]\s*)?(?:(\d{1,2})\s*[.)]\s*|(\d{1,2})\s+(?=\S)|([①-⑳]))\s*(.+)$/);
      if (sm) {
        var rest = (sm[4] || '').trim();
        var looksLikeRef = /^\d{1,2}\s*번/.test(line);
        if (rest && !looksLikeRef) {
          var tk = splitSongTitleKey(rest);
          if (tk.title) {
            cur = { num: sm[1] ? Number(sm[1]) : (sm[2] ? Number(sm[2]) : (CIRCLE.indexOf(sm[3]) + 1)), title: tk.title, key: tk.key, yt: '', ment: '' };
            res.songs.push(cur);
            notesMode = false;
            continue;
          }
        }
      }
      var isMarker = /^(?:[*\-•·※☆★▶►]|강조|참고|공지|안내|멘트|메모|tip)/i.test(line);
      var isRef = /^\d{1,2}\s*번/.test(line);
      if (!res.songs.length || notesMode || isMarker || isRef) {
        notesMode = true;
        res.emphasisLines.push(line.replace(/^[*\-•·※☆★▶►]\s*/, ''));
        continue;
      }
      if (cur) {
        cur.ment = cur.ment ? (cur.ment + '\n' + line) : line;
      } else res.emphasisLines.push(line);
    }
    res.songs = res.songs.map(function (s, i) {
      return { no: i + 1, title: String(s.title || '').replace(/\s+/g, ' ').trim(), key: s.key || '', yt: s.yt || '', ment: String(s.ment || '').trim() };
    });
    res.emphasis = res.emphasisLines.join('\n').trim();
    if (!res.title) { var dtf = parseYmd(res.date); res.title = (dtf.getMonth() + 1) + '월 ' + dtf.getDate() + '일 콘티'; }
    return res;
  }

  function openKakaoImportSheet() {
    if (!isExec()) { toast('카톡 등록은 팀장·임원만 할 수 있어요'); return; }
    if (!cloudOn()) { toast('콘티 서버에 연결되면 올릴 수 있어요'); return; }
    var html = '<div class="cs-kk">' +
      '<p class="cs-kk-lead">카톡으로 받은 콘티 글을 그대로 붙여넣으면 <b>제목 · 날짜(금요일) · 곡 · 키 · 유튜브 링크 · 강조사항</b>을 자동으로 읽어 콘티 목록에 올려요.</p>' +
      '<textarea id="kkText" class="cs-kk-inp" rows="8" placeholder="12월 4일 콘티&#10;&#10;1 내 안에 가장 귀한 것 C&#10;https://youtu.be/...&#10;..."></textarea>' +
      '<div class="sheet-acts"><button class="btn ghost" type="button" id="kkClear">비우기</button><button class="btn gold" type="button" id="kkParse">미리보기</button></div>' +
      '<div id="kkPreview"></div>' +
      '<div id="kkDateWrap" hidden><label class="field-lbl">날짜 (금요일만) <span style="font-weight:600;color:var(--muted)">· 자동으로 고른 날짜는 바꿀 수 있어요</span></label><div class="cs-datepick" id="kkDatePick"></div></div>' +
      '<div id="kkDupWarn" hidden class="cs-kk-warn"></div>' +
      '<button class="btn gold block" type="button" id="kkUpload" disabled style="margin-top:12px">바로 콘티 목록에 올리기</button>' +
    '</div>';
    openSheet('카톡 콘티 붙여넣기', html, function (body) {
      var ta = body.querySelector('#kkText');
      var prev = body.querySelector('#kkPreview');
      var dateWrap = body.querySelector('#kkDateWrap');
      var updBtn = body.querySelector('#kkUpload');
      var warn = body.querySelector('#kkDupWarn');
      var parsed = null, dp = null, timer = null;
      function refreshDupWarn() {
        if (!dp || !parsed) { warn.hidden = true; return; }
        var nd = dp.getValue();
        var exists = RC().contiDates().indexOf(nd) >= 0;
        warn.hidden = !exists;
        warn.innerHTML = exists ? '이 날짜(' + esc(fridayLong(nd)) + ')에는 이미 콘티가 있어요. 「기존 콘티 덮어쓰고 올리기」를 누르면 그 콘티를 이 내용으로 덮어써요.' : '';
        updBtn.textContent = exists ? '기존 콘티 덮어쓰고 올리기' : '바로 콘티 목록에 올리기';
      }
      function doParse(showEmpty) {
        var text = ta.value || '';
        if (!text.trim()) {
          parsed = null; dp = null; prev.innerHTML = ''; dateWrap.hidden = true; warn.hidden = true; updBtn.disabled = true;
          if (showEmpty) toast('붙여넣은 콘티 글이 없어요');
          return null;
        }
        parsed = parseKakaoConti(text);
        prev.innerHTML = '<div class="cs-kk-card">' +
            '<div class="cs-kk-top"><span class="cs-kk-k">자동 분석 결과</span><span class="cs-chip blue">곡 ' + parsed.songs.length + '개</span></div>' +
            '<div class="cs-kk-title" id="kkTitle">' + esc(parsed.title) + '</div>' +
            '<div class="cs-kk-date">' + esc(fridayLong(parsed.date)) + ' · ' + esc(parsed.service_tag) + (parsed.snapped && parsed.originalDate ? ' <em>(원문 날짜 ' + esc(parsed.originalDate) + ' → 금요일로 보정)</em>' : '') + '</div>' +
            '<div class="cs-kk-songs">' + (parsed.songs.length ? parsed.songs.map(function (s) {
              return '<div class="cs-kk-song"><span class="cs-kk-no">' + s.no + '</span><div class="cs-kk-songmain"><b>' + esc(s.title) + '</b>' +
                '<div class="cs-kk-chips">' + (s.key ? '<i class="cs-chip blue">Key ' + esc(s.key) + '</i>' : '') + (s.yt ? '<i class="cs-chip yt">YouTube</i>' : '<i class="cs-chip gray">링크 없음</i>') + '</div>' +
                '<div class="cs-kk-forms">' + formChipsHtml(songFormOf({ title: s.title, ment: s.ment, form: [] })) + '</div>' +
                (s.ment ? '<small>' + esc(s.ment) + '</small>' : '') + '</div></div>';
            }).join('') : '<div class="cs-dp-none">곡을 찾지 못했어요 — 「1 곡제목 키」 형식으로 적혀 있는지 확인해 주세요.</div>') + '</div>' +
            (parsed.emphasis ? '<div class="cs-kk-em"><b>전체 강조사항</b><p>' + esc(parsed.emphasis) + '</p></div>' : '') +
          '</div>';
        dateWrap.hidden = false;
        dp = buildDatePicker(body.querySelector('#kkDatePick'), { id: 'kkDate', value: parsed.date, onChange: refreshDupWarn });
        refreshDupWarn();
        updBtn.disabled = !parsed.songs.length;
        return parsed;
      }
      ta.addEventListener('input', function () {
        clearTimeout(timer);
        timer = setTimeout(function () { doParse(false); }, 500);
      });
      body.querySelector('#kkClear').addEventListener('click', function () { ta.value = ''; doParse(false); ta.focus(); });
      body.querySelector('#kkParse').addEventListener('click', function () { doParse(true); });
      updBtn.addEventListener('click', function () {
        if (!parsed) { if (!doParse(true)) return; }
        if (!dp) { doParse(false); if (!dp) return; }
        var nd = dp.getValue();
        if (!nd || fridayDates().indexOf(nd) < 0) { toast('날짜는 금요일만 고를 수 있어요'); return; }
        var existed = RC().contiDates().indexOf(nd) >= 0;
        var order = [{ id: uid(), text: '인트로 · 기도', done: false }].concat(parsed.songs.map(function (s, i) {
          return { id: uid(), text: (i + 1) + '. ' + s.title + (s.key ? ' (' + s.key + ')' : ''), done: false };
        })).concat([{ id: uid(), text: '기도 · 엔딩', done: false }]);
        var stamp = Date.now().toString(36);
        var payload = {
          title: parsed.title, service_tag: parsed.service_tag, subtitle: '',
          emphasis: parsed.emphasis || '', order: order,
          songs: parsed.songs.map(function (s, i) {
            return { id: 'k' + stamp + i + Math.random().toString(36).slice(2, 5), title: s.title, song_key: s.key || '', bpm: '', capo: 0,
              song_form: songFormOf({ title: s.title, ment: s.ment, form: [] }), youtube_url: s.yt || '', note: s.ment || '', ment: s.ment || '' };
          })
        };
        updBtn.disabled = true; updBtn.textContent = '올리는 중…';
        RC().importConti(nd, payload).then(function (r) {
          if (!r || !r.ok) { updBtn.disabled = false; refreshDupWarn(); cloudErr(); return; }
          cloudErr(); closeSheet();
          UI.contiDate = nd; UI.contiView = 'detail'; UI.orderOpen = false;
          renderConti(); window.scrollTo(0, 0);
          toast((existed ? '기존 콘티를 덮어썼어요 — ' : '콘티를 올렸어요 — ') + parsed.songs.length + '곡 · ' + nd.replace(/-/g, '.'));
        });
      });
    });
  }

  /* ───────────────────────── OPS · INSTALL ───────────────────────── */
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
    var ff = String(UI.finFilter || '');
    return (RC().D.budget || []).slice().filter(function (b) { return !ff || finBucketOf(b.category) === ff; }).sort(function (a, b) {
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
  /* v4.3.3: 구글 시트 3종 Apps Script 웹훅 URL — 임원 전용 DB(finance_settings)에서 자동으로 읽어 온다 (localStorage 불필요)
     · exec/leader 로그인 → loadAll이 finance_settings(RLS is_exec)에서 3개 URL을 읽어 모든 임원 폰에서 즉시 연결됨
     · member는 finance_settings SELECT RLS가 막으므로 URL이 절대 내려오지 않는다 (화면에도 안 보임)
     · DB 값이 있으면 그것만 사용(비우면 해제) · DB가 없을 때(비로그인 등)만 옛 로컬 설정값으로 대체 */
  function financeHookDb(col) {
    var c = RC();
    if (c && c.isLoggedIn && c.isLoggedIn() && isExec() && c.D && c.D.finance) {
      return String(c.D.finance[col] || '').trim();
    }
    return null;
  }
  function budgetHookUrl() { var d = financeHookDb('food_webhook_url'); return (d !== null ? d : String(LS.settings.budgetHook || '')).trim(); }          /* v4.3.3: 식비 장부 자동 업로드 */
  function budgetOpsHookUrl() { var d = financeHookDb('central_webhook_url'); return (d !== null ? d : String(LS.settings.budgetOpsHook || '')).trim(); }   /* v4.3.3: 중앙예산 장부 자동 업로드 */
  function duesHookUrl() { var d = financeHookDb('dues_webhook_url'); return (d !== null ? d : String(LS.settings.duesHook || '')).trim(); }               /* v4.3.3: 회비 장부 자동 업로드 */
  function finHookBadge() {
    var f = !!budgetHookUrl(), c = !!budgetOpsHookUrl(), d = !!duesHookUrl();
    if (f && c && d) return { all: true, txt: '✅ 식비 · 중앙예산 · 회비 시트 자동 연결됨' };
    var on = [], off = [];
    if (f) on.push('식비'); else off.push('식비');
    if (c) on.push('중앙예산'); else off.push('중앙예산');
    if (d) on.push('회비'); else off.push('회비');
    if (!on.length) return { all: false, txt: 'Apps Script 웹 앱 주소' };
    return { all: false, txt: '✅ ' + on.join(' · ') + ' 시트 자동 연결됨' + (off.length ? ' · ' + off.join(' · ') + ' 미연결' : '') };
  }
  function budgetHookSummaryTxt() { return finHookBadge().txt; }
  /* 자동 업로드(선택): Apps Script 웹 앱 주소가 저장돼 있으면 지출 등록 직후 한 줄 POST (응답은 읽지 않음) */
  function budgetAutoPush(item) {
    if (finBucketOf(item.category) === 'dues') return;   /* v4.3.2: 팀 회비는 회비 장부 시트 구조가 달라 자동 추가를 하지 않아요 */
    var url = finBucketOf(item.category) === 'food' ? budgetHookUrl() : budgetOpsHookUrl();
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

  /* ── v4.0: 회비 입금 체크 → 구글 드라이브 「리조이스 회비 장부(2027)」 시트 연동 ──
     실제 21명 명단은 app.js에 하드코딩하지 않고 Supabase dues_members(임원만 SELECT)에서만 읽는다. */
  function duesMembers() {
    var d = (RC() && RC().D && RC().D.dues) || {};
    return (d.members || []).slice().sort(function (a, b) { return (a.sheet_row || 0) - (b.sheet_row || 0); });
  }
  function duesCheckMap() {
    var d = (RC() && RC().D && RC().D.dues) || {};
    var map = {};
    (d.checks || []).forEach(function (c) {
      map[c.member_id + ':' + Number(c.month)] = (c.status === 'O' || c.status === '-') ? c.status : '';
    });
    return map;
  }
  function duesStatusOf(memberId, month, map) {
    var v = map[memberId + ':' + Number(month)];
    return (v === 'O' || v === '-') ? v : '';
  }
  function duesMonthSel() {
    if (UI.duesMonth == null) {
      var d = new Date();
      UI.duesMonth = d.getFullYear() < 2027 ? 1 : (d.getMonth() + 1);
    }
    return UI.duesMonth;
  }
  function duesStatusLabel(s) { return s === 'O' ? '완납' : (s === '-' ? '면제' : '미납'); }
  /* 시트 「납부 체크」 F6:Q26 그대로 — 21행(sheet_row 6~26) × 12열(1~12월) */
  function duesGrid() {
    var map = duesCheckMap();
    return duesMembers().map(function (m) {
      var row = [];
      for (var mo = 1; mo <= 12; mo++) row.push(duesStatusOf(m.id, mo, map));
      return row;
    });
  }
  function duesCsvText() {
    return duesGrid().map(function (r) { return r.join(','); }).join('\r\n') + '\r\n';
  }
  function duesTsvText() {
    return duesGrid().map(function (r) { return r.join('\t'); }).join('\n');
  }
  /* 자동 업로드(선택): Apps Script 주소가 저장돼 있으면 체크할 때마다 해당 이름 행·월 칸을 시트에 기록 */
  function duesAutoPush(sheetRow, month, status) {
    var url = duesHookUrl();
    if (!url || !/^https:\/\/script\.google\.com\//i.test(url)) return false;
    try {
      fetch(url, {
        method: 'POST', mode: 'no-cors', keepalive: true,
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ action: 'setCell', row: Number(sheetRow), month: Number(month), status: status || '' })
      }).catch(function () {});
      return true;
    } catch (e) { return false; }
  }

  /* ── v4.3.10: 회비 입금 계좌 카드 — 계좌번호는 DB(dues_account_info)에서만 읽는다 (공개 JS 하드코딩 0) ──
     팀원 「더보기 → 내 회비」 · 임원 「회계 → 회비 입금」 · 임원 팀원 화면 미리보기 모두 같은 카드 */
  function duesAccountData() {
    var a = (RC() && RC().D && RC().D.duesAccount) || {};
    return {
      loaded: !!a.loaded,
      bank: String(a.bank || '').trim(),
      account_number: String(a.account_number || '').trim(),
      holder: String(a.holder || '').trim(),
      note: String(a.note || '').trim(),
      updated_at: a.updated_at || null
    };
  }
  function duesAccountCardHtml(opts) {
    opts = opts || {};
    var a = duesAccountData();
    if (!a.loaded && !a.account_number) {
      return '<div class="dues-acc dues-acc-wait" id="duesAccCard"><div class="dues-acc-k">DUES ACCOUNT · <b>회비 입금 계좌</b></div><div class="dues-acc-wait-t">입금 계좌를 불러오는 중이에요…</div></div>';
    }
    if (!a.account_number) {
      return opts.exec ? '<div class="dues-acc dues-acc-wait" id="duesAccCard"><div class="dues-acc-k">DUES ACCOUNT · <b>회비 입금 계좌</b></div><div class="dues-acc-wait-t">등록된 회비 입금 계좌가 없어요. 아래 「계좌 수정」에서 넣어 주세요.</div></div>' : '';
    }
    var meta = [];
    if (a.holder) meta.push('예금주 ' + esc(a.holder));
    if (a.note) meta.push(esc(a.note));
    return '<div class="dues-acc" id="duesAccCard">' +
      '<div class="dues-acc-top">' +
        '<div class="dues-acc-k">DUES ACCOUNT · <b>회비 입금 계좌</b></div>' +
        (a.bank ? '<span class="dues-acc-bank">' + esc(a.bank) + '</span>' : '') +
      '</div>' +
      '<div class="dues-acc-num" id="duesAccNum" aria-label="계좌번호 ' + esc(a.account_number) + '">' + esc(a.account_number) + '</div>' +
      (meta.length ? '<div class="dues-acc-meta" id="duesAccMeta">' + meta.join(' · ') + '</div>' : '') +
      '<div class="dues-acc-acts">' +
        '<button class="dues-acc-copy" type="button" data-act="dues-acc-copy" data-label="계좌 복사">계좌 복사</button>' +
        '<button class="dues-acc-copy ghost" type="button" data-act="dues-acc-num-copy" data-label="번호만 복사" aria-label="계좌번호만 복사">번호만 복사</button>' +
      '</div>' +
    '</div>';
  }
  function duesAccCopy(el, numberOnly) {
    var a = duesAccountData();
    if (!a.account_number) { toast('복사할 계좌번호가 없어요'); return; }
    var text = numberOnly ? a.account_number : ((a.bank ? a.bank + ' ' : '') + a.account_number);
    var okMsg = text + ' 복사했어요';
    var orig = (el && el.dataset && el.dataset.label) ? el.dataset.label : (el ? el.textContent : '');
    function done() {
      toast(okMsg);
      if (!el) return;
      el.textContent = '복사됨 ✓';
      el.classList.add('done');
      if (el._copyTimer) clearTimeout(el._copyTimer);
      el._copyTimer = setTimeout(function () {
        el.textContent = orig;
        el.classList.remove('done');
      }, 2000);
    }
    function fallback() {
      try {
        var ta = document.createElement('textarea');
        ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.top = '0'; ta.style.left = '-9999px'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select(); ta.setSelectionRange(0, text.length);
        var ok = document.execCommand('copy');
        document.body.removeChild(ta);
        if (ok) done(); else toast('복사가 안 됐어요 — 계좌번호를 길게 눌러 복사해 주세요');
      } catch (e) { toast('복사가 안 됐어요 — 계좌번호를 길게 눌러 복사해 주세요'); }
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done, fallback);
    } else { fallback(); }
  }
  function duesAccEditHtml() {
    if (!isExec()) return '';
    var a = duesAccountData();
    return '<details class="acc dues-acc-edit" id="duesAccEdit">' +
      '<summary><span><b>계좌 수정</b><em>팀장·임원 전용 · 저장하면 팀원 화면에 바로 반영돼요</em></span><i></i></summary>' +
      '<div class="acc-body">' +
        '<div class="two-col fin-2col">' +
          '<div><label class="field-lbl" for="duesAccBank">은행</label><input class="sheet-inp" id="duesAccBank" type="text" maxlength="30" placeholder="예: 토스뱅크" value="' + esc(a.bank) + '"></div>' +
          '<div><label class="field-lbl" for="duesAccHolder">예금주</label><input class="sheet-inp" id="duesAccHolder" type="text" maxlength="30" placeholder="예금주 이름" value="' + esc(a.holder) + '"></div>' +
        '</div>' +
        '<label class="field-lbl" for="duesAccNumber">계좌번호</label>' +
        '<input class="sheet-inp" id="duesAccNumber" type="text" inputmode="numeric" maxlength="40" autocomplete="off" spellcheck="false" placeholder="계좌번호" value="' + esc(a.account_number) + '">' +
        '<label class="field-lbl" for="duesAccNote">안내 문구 (선택)</label>' +
        '<input class="sheet-inp" id="duesAccNote" type="text" maxlength="60" placeholder="예: 월 5,000원" value="' + esc(a.note) + '">' +
        '<div class="tiny muted" style="margin-top:7px;line-height:1.5">계좌 정보는 로그인한 승인 팀원만 조회할 수 있는 전용 DB에 저장되고, 공개 앱 코드에는 들어가지 않아요.</div>' +
        '<div class="sheet-acts"><button class="btn ghost" type="button" data-act="dues-acc-cancel">닫기</button><button class="btn gold" type="button" data-act="dues-acc-save" id="duesAccSave">계좌 저장</button></div>' +
      '</div>' +
    '</details>';
  }
  function saveDuesAccountForm() {
    if (!cloudOn() || !isExec() || !RC().setDuesAccount) { toast('계좌 수정은 팀장·임원 로그인 후 할 수 있어요'); return; }
    var bank = String((document.getElementById('duesAccBank') || {}).value || '').trim();
    var num = String((document.getElementById('duesAccNumber') || {}).value || '').trim();
    var holder = String((document.getElementById('duesAccHolder') || {}).value || '').trim();
    var note = String((document.getElementById('duesAccNote') || {}).value || '').trim();
    if (!bank) { toast('은행 이름을 넣어 주세요'); return; }
    if (!num || !/\d/.test(num)) { toast('계좌번호를 숫자로 넣어 주세요'); return; }
    var btn = document.getElementById('duesAccSave');
    if (btn) btn.disabled = true;
    RC().setDuesAccount({ bank: bank, account_number: num, holder: holder, note: note }).then(function (ok) {
      if (ok) {
        toast('회비 입금 계좌를 저장했어요');
        renderFinance(); renderOps();
      } else {
        cloudErr();
        if (btn) btn.disabled = false;
      }
    });
  }

  /* 팀장·임원 화면 — 회계 → 회비 입금 현황 (v4.3: 기본 접힘 = 월 칩 + 요약 숫자만 · 탭하면 21명 명단·시트 연동 펼침) */
  function duesExecHtml() {
    var ms = duesMembers();
    var month = duesMonthSel();
    if (!ms.length) return '<div class="empty-note">회비 명단을 불러오지 못했어요. 잠시 뒤 다시 열어 주세요.</div>';
    var map = duesCheckMap();
    var paid = 0, ex = 0, un = 0;
    ms.forEach(function (m) {
      var st = duesStatusOf(m.id, month, map);
      if (st === 'O') paid++; else if (st === '-') ex++; else un++;
    });
    var chipsHtml = '';
    for (var mo = 1; mo <= 12; mo++) {
      chipsHtml += '<button class="dues-mchip' + (mo === month ? ' on' : '') + '" type="button" data-act="dues-month" data-m="' + mo + '" role="tab" aria-selected="' + (mo === month) + '">' + mo + '월</button>';
    }
    var open = !!UI.duesOpen;
    var filter = UI.duesFilter || '';
    var fl = filter === 'O' ? '완납' : (filter === '-' ? '면제' : (filter === 'un' ? '미납' : ''));
    var sumHtml = '<div class="dues-sum" id="duesSum">' +
        '<button class="dues-pill paid' + (filter === 'O' ? ' on' : '') + '" type="button" data-act="dues-filter" data-f="O" aria-pressed="' + (filter === 'O') + '">완납 <b>' + paid + '</b>명</button>' +
        '<button class="dues-pill ex' + (filter === '-' ? ' on' : '') + '" type="button" data-act="dues-filter" data-f="-" aria-pressed="' + (filter === '-') + '">면제 <b>' + ex + '</b>명</button>' +
        '<button class="dues-pill un' + (filter === 'un' ? ' on' : '') + '" type="button" data-act="dues-filter" data-f="un" aria-pressed="' + (filter === 'un') + '">미납 <b>' + un + '</b>명</button>' +
        (open && filter ? '<button class="dues-freset" type="button" data-act="dues-filter" data-f="">전체</button>' : '') +
      '</div>';
    var monthBlock = '<div class="dues-months" role="tablist" aria-label="회비 월 선택">' + chipsHtml + '</div>';
    if (!open) {
      return '<div class="dues-head" id="duesHead">' +
          '<div class="dues-sumline"><b>2027년 ' + month + '월</b> · 전체 ' + ms.length + '명</div>' +
          monthBlock + sumHtml +
        '</div>' +
        '<button class="dues-openbtn" type="button" data-act="dues-toggle" aria-expanded="false" aria-controls="duesList">명단 보기 · 체크 (' + ms.length + '명) ▾</button>';
    }
    var shown = ms.filter(function (m) {
      var st = duesStatusOf(m.id, month, map);
      if (filter === 'O') return st === 'O';
      if (filter === '-') return st === '-';
      if (filter === 'un') return st === '';
      return true;
    });
    var rows = shown.map(function (m) {
      var st = duesStatusOf(m.id, month, map);
      var sub = [m.gen ? m.gen + '기' : '', m.part || ''].filter(Boolean).join(' · ');
      function stBtn(x, cls, label) {
        return '<button class="dues-st ' + cls + (st === x ? ' on' : '') + '" type="button" data-act="dues-set" data-mid="' + esc(m.id) + '" data-m="' + month + '" data-s="' + x + '" aria-pressed="' + (st === x) + '">' + label + '</button>';
      }
      return '<div class="dues-row" data-mid="' + esc(m.id) + '" data-row="' + esc(m.sheet_row) + '">' +
        '<div class="dues-main">' +
          '<span class="dues-no">' + esc(m.no) + '</span>' +
          '<div class="dues-who"><b class="dues-nm">' + esc(m.display_name) + '</b>' +
            (sub ? '<span class="dues-sub">' + esc(sub) + '</span>' : '') +
            (m.note ? '<span class="dues-note">' + esc(m.note) + '</span>' : '') +
          '</div>' +
        '</div>' +
        '<div class="dues-sts">' + stBtn('', 'un', '미납') + stBtn('O', 'paid', 'O 완납') + stBtn('-', 'ex', '- 면제') + '</div>' +
      '</div>';
    }).join('');
    var driveBox = '<div class="budget-drive dues-drive">' +
        '<div class="budget-drive-k">GOOGLE DRIVE · 예산·회비 폴더 · 리조이스 회비 장부(2027) · 탭 「납부 체크」 F6:Q26</div>' +
        '<div class="budget-drive-acts">' +
          '<button class="btn ghost sm" type="button" data-act="dues-csv">📥 CSV 내려받기</button>' +
          '<button class="btn ghost sm" type="button" data-act="dues-copy">📋 시트 복붙 복사</button>' +
          '<a class="btn gold sm block budget-drive-open" href="' + esc(DUES_SHEET_URL) + '" target="_blank" rel="noopener">↗ 회비 장부 시트 열기</a>' +
        '</div>' +
        '<button class="btn ghost sm block" type="button" data-act="dues-pull" style="margin-top:7px">↻ 시트에서 불러오기</button>' +
        '<div class="tiny muted dues-hook-note" style="margin-top:6px;line-height:1.5">' + (duesHookUrl() ? '⚡ 회비 시트 자동 연결됨 — 체크하면 시트에 바로 반영돼요.' : '⚡ 회비 시트 자동 연결은 위 지출 장부의 「⚡ 자동 업로드 연결」에서 해요.') + '</div>' +
      '</div>';
    return '<div class="dues-head" id="duesHead">' +
        '<div class="dues-sumline"><b>2027년 ' + month + '월</b> · 전체 ' + ms.length + '명' + (filter ? ' · ' + fl + ' ' + shown.length + '명' : '') + '</div>' +
        monthBlock + sumHtml +
      '</div>' +
      '<button class="dues-openbtn open" type="button" data-act="dues-toggle" aria-expanded="true" aria-controls="duesList">접기 ▴</button>' +
      '<div class="dues-list" id="duesList">' + (rows || '<div class="empty-note">해당하는 팀원이 없어요.</div>') + '</div>' +
      driveBox;
  }

  /* 팀원 화면 — 운영 → 내 회비 납부 현황 (public.get_my_dues() 본인 것만) */
  function duesMyHtml() {
    var md = (RC() && RC().D && RC().D.myDues) || {};
    if (!md.loaded) return '<div class="empty-note">' + (md.error ? '내 회비 납부 현황을 불러오지 못했어요. 잠시 뒤 다시 열어 주세요.' : '내 회비 납부 현황을 불러오는 중이에요…') + '</div>';
    if (!md.matched) return '<div class="dues-nomatch">이름이 회비 명단과 일치하지 않아요 — 회계(백승준)에게 문의해 주세요</div>';
    var mt = md.months || [];
    var cells = '';
    for (var mo = 1; mo <= 12; mo++) {
      var st = (mt[mo - 1] === 'O' || mt[mo - 1] === '-') ? mt[mo - 1] : '';
      cells += '<div class="dues-mcell' + (st === 'O' ? ' paid' : (st === '-' ? ' ex' : ' un')) + '"><b>' + mo + '월</b><span>' + duesStatusLabel(st) + '</span></div>';
    }
    return '<div class="dues-my-sum"><span class="dues-my-k">2027년 납부 현황</span><b class="dues-my-paid">완납 ' + (Number(md.paid_count) || 0) + '개월</b></div>' +
      '<div class="dues-my-grid">' + cells + '</div>' +
      '<div class="tiny muted" style="margin-top:8px;line-height:1.5">납부 확인이 안 된 달은 회계(백승준)에게 문의해 주세요.</div>';
  }

  /* ↻ 시트에서 불러오기 — Apps Script doGet(?mode=read) → 21×12 셀 → Supabase 일괄 반영 */
  function duesPullFromSheet() {
    var url = duesHookUrl();
    if (!url || !/^https:\/\/script\.google\.com\//i.test(url)) { toast('먼저 ⚡ 자동 업로드 연결에서 Apps Script 주소를 넣어 주세요'); return; }
    if (!cloudOn() || !isExec()) return;
    var c = RC();
    toast('시트에서 불러오는 중…');
    fetch(url + (url.indexOf('?') >= 0 ? '&' : '?') + 'mode=read', { method: 'GET', cache: 'no-store', credentials: 'omit' })
      .then(function (res) { if (!res.ok) throw new Error('HTTP ' + res.status); return res.json(); })
      .then(function (j) {
        var cells = j && (j.cells || (j.sheet && j.sheet.cells));
        if (!j || !j.ok || !Array.isArray(cells)) throw new Error((j && j.error) || '응답 형식이 올바르지 않아요');
        var ms = duesMembers();
        if (!ms.length) throw new Error('회비 명단이 아직 준비되지 않았어요');
        var items = [];
        for (var i = 0; i < ms.length; i++) {
          var ri = (Number(ms[i].sheet_row) || (6 + i)) - 6;
          var row = cells[ri] || cells[i] || [];
          for (var k = 0; k < 12; k++) {
            var v = String(row[k] == null ? '' : row[k]).trim();
            v = (v === 'O' || v === '-') ? v : '';
            items.push({ member_id: ms[i].id, month: k + 1, status: v });
          }
        }
        return c.setDuesBulk(items).then(function (ok) { cloudErr(); if (ok) toast('시트 「납부 체크」에서 ' + items.length + '칸을 불러왔어요'); });
      })
      .catch(function (e) { toast('시트에서 불러오지 못했어요: ' + ((e && e.message) || '연결 오류')); });
  }

  /* ── 팀원 관리: 팀장만 임원 승인/해제 · 임원은 목록 보기만 (v4.3.1)
     v4.3.2: 기본 접힘 아코디언(팀장·임원 / 팀원) + 2줄 카드형 행(이름·파트·배지 / 버튼 아랫줄) ── */
  function rolesHtml() {
    var all = (RC().D.profiles || []).slice();
    var leader = isLeader();
    var rank = function (p) { return p.role === 'leader' ? 0 : (p.role === 'exec' ? 1 : 2); };
    var byName = function (a, b) { return String(a.display_name || '').localeCompare(String(b.display_name || '')); };
    var byRank = function (a, b) { return (rank(a) - rank(b)) || byName(a, b); };
    var execs = all.filter(function (p) { return p.role === 'leader' || p.role === 'exec'; }).sort(byRank);
    var members = all.filter(function (p) { return p.role !== 'leader' && p.role !== 'exec'; }).sort(byRank);
    var open = UI.rolesOpen || (UI.rolesOpen = {});
    function rowHtml(p) {
      var isL = p.role === 'leader';
      var isE = p.role === 'exec';
      var self = p.id === myUid();
      var pill = isL ? '<span class="pill p-gold">팀장</span>' : (isE ? '<span class="pill p-gold">임원</span>' : '<span class="pill p-navy">팀원</span>');
      var ap = p.approval_status || 'approved';
      var apPill = ap === 'pending' ? '<span class="pill p-pending">승인 대기</span>' : (ap === 'rejected' ? '<span class="pill p-rejected">거절</span>' : '');
      var acts = '', kick = '';
      if (isL) {
        if (leader && !self) acts = '<span class="role-protect">' + ICON.lock + ' 보호</span>';
      } else if (leader && ap !== 'approved') {
        acts = '<span class="tiny muted">가입 승인 요청함에서 승인</span>';
      } else if (leader) {
        acts = '<button class="role-btn role-toggle' + (isE ? ' on' : '') + '" type="button" data-act="role-toggle" data-uid="' + esc(p.id) + '" data-next="' + (isE ? 'member' : 'exec') + '">' + (isE ? '팀원으로' : '임원으로 승인') + '</button>';
      }
      if (leader && !isL && !self) {
        kick = '<button class="role-kick" type="button" data-act="member-kick" data-uid="' + esc(p.id) + '" data-name="' + esc(p.display_name || '팀원') + '" aria-label="' + esc((p.display_name || '팀원') + ' 님 탈퇴 처리') + '">탈퇴</button>';
      }
      var line2 = (acts || kick) ? '<div class="role-line2"><div class="role-acts">' + acts + kick + '</div></div>' : '';
      return '<div class="role-row" data-uid="' + esc(p.id) + '">' +
        '<div class="role-line1">' +
          '<div class="role-who"><b class="role-name">' + esc(p.display_name || '이름 없음') + '</b>' + (p.part ? '<span class="role-part">· ' + esc(p.part) + '</span>' : '') + '</div>' +
          '<div class="role-badges">' + (self ? '<span class="pill p-gold">나</span>' : '') + pill + apPill + '</div>' +
        '</div>' + line2 +
      '</div>';
    }
    function groupHtml(key, title, arr, emptyTxt) {
      var isOpen = !!open[key];
      return '<div class="roles-grp' + (isOpen ? ' open' : '') + '" data-group="' + key + '">' +
        '<button class="roles-grp-h" type="button" data-act="roles-grp-toggle" data-group="' + key + '" aria-expanded="' + (isOpen ? 'true' : 'false') + '" aria-controls="rolesGrp-' + key + '">' +
          '<span class="roles-grp-t"><b>' + title + '</b> <span class="roles-grp-n">(' + arr.length + '명)</span></span>' +
          '<span class="roles-grp-chev" aria-hidden="true">▾</span>' +
        '</button>' +
        '<div class="roles-grp-b" id="rolesGrp-' + key + '"' + (isOpen ? '' : ' hidden') + '>' +
          (arr.length ? arr.map(rowHtml).join('') : '<div class="empty-note" style="padding:12px 2px 6px">' + emptyTxt + '</div>') +
        '</div>' +
      '</div>';
    }
    var note = leader
      ? '<div class="tiny muted role-note">' + ICON.lock + '<span>팀장만 임원을 승인·해제할 수 있어요. 팀장 역할은 보호되어 바꿀 수 없어요.</span></div>'
      : '<div class="tiny muted role-note">' + ICON.lock + '<span>임원 승인·해제는 팀장만 가능해요</span></div>';
    return groupHtml('exec', '팀장 · 임원', execs, '아직 팀장·임원이 없어요') +
      groupHtml('member', '팀원', members, '아직 팀원이 없어요') + note;
  }

  /* ── v4.3.12: 내 이름 직접 수정 — 본인 이름만 (공통 인라인 폼) ── */
  function myNameEditPanelHtml(p) {
    var cur = (p && p.display_name) || '';
    return '<div class="mn-edit" id="myNameEdit" hidden>' +
        '<label class="field-lbl" for="myNameEditInput">새 이름 (표시 이름)</label>' +
        '<input class="sheet-inp" id="myNameEditInput" type="text" maxlength="' + MY_NAME_MAX + '" value="' + esc(cur) + '" placeholder="실명 입력" autocomplete="off" spellcheck="false" enterkeyhint="done">' +
        '<div class="mn-hint">실명 입력 (교역자님은 ○○○ 전도사 / ○○○ 목사)</div>' +
        '<div class="mn-sub">회비 명단의 이름과 똑같이 맞추면 「내 회비」 납부 현황이 연결돼요.</div>' +
        '<div class="mn-err" id="myNameEditErr" role="alert" hidden></div>' +
        '<div class="mn-acts">' +
          '<button class="btn ghost sm" type="button" data-act="myname-cancel">취소</button>' +
          '<button class="btn gold sm" type="button" id="myNameSaveBtn" data-act="myname-save">저장</button>' +
        '</div>' +
      '</div>';
  }

  function myNameOpenBtnHtml() {
    return '<button class="btn ghost sm my-name-btn" type="button" id="myNameOpenBtn" data-act="myname-open" aria-expanded="false" aria-controls="myNameEdit">' + ICON.edit + '이름 수정</button>';
  }

  function myNamePanelOpen(on) {
    var pan = document.getElementById('myNameEdit');
    if (!pan) return false;
    pan.hidden = !on;
    var ob = document.getElementById('myNameOpenBtn');
    if (ob) ob.setAttribute('aria-expanded', on ? 'true' : 'false');
    return true;
  }

  /* v4.3.12: 내 이름 저장 — 공백 trim · 빈 값/20자 초과/제어문자 검증 → RPC → 즉시 반영 */
  function saveMyDisplayName(btn) {
    if (!cloudOn()) { toast('지금은 로그인 서버에 연결할 수 없어요'); return; }
    var inp = document.getElementById('myNameEditInput');
    if (!inp || !btn || btn.disabled) return;
    var errEl = document.getElementById('myNameEditErr');
    function showErr(msg) {
      if (errEl) { errEl.textContent = msg; errEl.hidden = false; }
      toast(msg);
      try { inp.focus(); } catch (e) {}
    }
    var name = String(inp.value || '').trim();
    if (!name) { showErr('이름을 입력해 주세요'); return; }
    if (name.length > MY_NAME_MAX) { showErr('이름은 ' + MY_NAME_MAX + '자 이내로 입력해 주세요'); return; }
    if (/[\u0000-\u001f\u007f]/.test(name)) { showErr('이름에 사용할 수 없는 문자가 있어요'); return; }
    if (errEl) { errEl.hidden = true; errEl.textContent = ''; }
    var label = btn.textContent;
    btn.disabled = true; btn.textContent = '저장 중…';
    inp.disabled = true;
    try { inp.blur(); } catch (e) {}
    RC().updateMyDisplayName(name).then(function (res) {
      inp.disabled = false;
      if (res && res.ok) {
        UI.nameEdit = false;
        toast('이름을 저장했어요');
        /* cloud 변경 알림으로 다시 그려지지만, 입력 중 가드에 걸렸을 때도 바로 반영되게 한 번 더 */
        renderAuthBar(); renderOps();
      } else {
        btn.disabled = false; btn.textContent = label;
        showErr((res && res.error) || '이름을 저장하지 못했어요');
      }
    }).catch(function (e) {
      inp.disabled = false; btn.disabled = false; btn.textContent = label;
      showErr('이름을 저장하지 못했어요: ' + ((e && e.message) || e));
    });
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
        '<div class="my-name-row">' + myNameOpenBtnHtml() +
          '<span class="tiny muted my-name-note">내 이름은 직접 바꿀 수 있어요 · 파트 수정은 팀장·임원만</span>' +
        '</div>' +
        myNameEditPanelHtml(p);
    }
    return '<div class="two-col">' +
        '<div><label class="field-lbl" for="myName">이름 (표시 이름)</label><input class="sheet-inp" id="myName" type="text" maxlength="20" value="' + esc(p.display_name || '') + '"></div>' +
        '<div><label class="field-lbl" for="myPart">파트</label><input class="sheet-inp" id="myPart" type="text" maxlength="20" value="' + esc(p.part || '') + '" placeholder="예: 보컬 · 건반"></div>' +
      '</div>' +
      '<div class="my-prof-acts">' +
        '<button class="btn sm" type="button" data-act="myprofile-save">내 정보 저장</button>' +
        myNameOpenBtnHtml() +
      '</div>' +
      myNameEditPanelHtml(p) +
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

  /* ───────────────────────── v4.2 회계 탭 (팀장·임원 전용) ───────────────────────── */
  var FIN_CATS = ['식비', '중앙예산', '팀 회비', '간식', '장비', '기타'];
  function finCatClass(c) { var s = String(c || ''); return (s === '팀 회비' || s === '팀회비') ? ' c6' : ((s === '중앙예산' || s === '운영비') ? ' c2' : (s === '장비' ? ' c3' : (s === '간식' ? ' c4' : (s === '식비' ? '' : ' c5')))); }
  /* v4.3.1: 식비 / 중앙예산 두 주머니 — 목간이동 불가 (서로 합산·이동하지 않음 · 합산 잔액 표시 금지)
     v4.3.2: 세 번째 주머니 「팀 회비」 추가 (team_dues_budget · 드라이브 시트 3개와 1:1)
     화면 표기는 중앙예산 · DB 컬럼은 operating_budget 그대로 */
  function finBudget() { var c = RC(); return (c && c.financeBudget) ? Number(c.financeBudget()) || 0 : 0; }              /* 식비 예산 (annual_budget) */
  function finOpsBudget() { var c = RC(); return (c && c.financeOpsBudget) ? Number(c.financeOpsBudget()) || 0 : 0; }    /* 중앙예산 (operating_budget) */
  function finDuesBudget() { var c = RC(); return (c && c.financeTeamBudget) ? Number(c.financeTeamBudget()) || 0 : 0; }  /* v4.3.2: 팀 회비 수입/이월 (team_dues_budget) */
  var FIN_DUES_UNIT = 5000;   /* 회비 완납 1건 기준 단가 — 팀 회비 수입에 자동 합산 */
  function finDuesAuto() {
    var checks = (RC() && RC().D && RC().D.dues && RC().D.dues.checks) || [];
    var n = 0;
    checks.forEach(function (x) { if (x && x.status === 'O') n++; });
    return { n: n, amount: n * FIN_DUES_UNIT, total: checks.length };
  }
  function finBucketOf(cat) {
    var s = String(cat || '').trim();
    if (s === '식비' || s === '금요 식비') return 'food';
    if (s === '팀 회비' || s === '팀회비' || s === '회비' || s === '금요 회비') return 'dues';
    return 'ops';
  }
  function finCatNoteText(cat) {
    var bk = finBucketOf(cat);
    if (bk === 'food') return '식비 잔액에서만 차감 (목간이동 불가)';
    if (bk === 'dues') return '팀 회비 잔액에서만 차감 (목간이동 불가)';
    return '중앙예산 잔액에서만 차감 (목간이동 불가)';
  }
  function finTotals() {
    var items = ((RC() && RC().D && RC().D.budget) || []);
    var foodSpent = 0, opsSpent = 0, duesSpent = 0;
    items.forEach(function (b) {
      var amt = Math.round(Number(b.amount) || 0);
      var bk = finBucketOf(b.category);
      if (bk === 'food') foodSpent += amt; else if (bk === 'dues') duesSpent += amt; else opsSpent += amt;
    });
    var foodBudget = finBudget(), opsBudget = finOpsBudget(), duesBudget = finDuesBudget();
    /* v4.3.5: 팀 회비 수입 = 이월/기본액 + 완납 건수 × 5,000원 → 완납(O) 체크하면 잔액이 바로 올라간다 */
    var da = finDuesAuto();
    var duesCarry = duesBudget, duesIncome = da.amount, duesTotal = duesCarry + duesIncome;
    return { foodBudget: foodBudget, opsBudget: opsBudget, duesBudget: duesBudget,
      foodSpent: foodSpent, opsSpent: opsSpent, duesSpent: duesSpent,
      duesCarry: duesCarry, duesIncome: duesIncome, duesTotal: duesTotal, duesPaid: da.n,
      foodRemain: foodBudget - foodSpent, opsRemain: opsBudget - opsSpent, duesRemain: duesTotal - duesSpent, count: items.length };
  }
  /* v4.3.5: 회비(O) 체크 순간 #finSummary 팀 회비 수입·잔액을 0초에 다시 쓴다 (스크롤·다른 카드 그대로) */
  function finSyncDuesCard() {
    var t = finTotals();
    var b = document.getElementById('finDuesBudget');
    if (b) b.innerHTML = num(t.duesTotal) + '<em>원</em>';
    var s = document.getElementById('finDuesSpent');
    if (s) s.innerHTML = num(t.duesSpent) + '<em>원</em>';
    var r = document.getElementById('finDuesRemain');
    if (r) {
      r.innerHTML = num(t.duesRemain) + '<em>원</em>';
      var cell = r.parentNode;
      if (cell) cell.classList.toggle('over', t.duesRemain < 0);
    }
    var note = document.getElementById('finDuesAuto');
    if (note) note.innerHTML = '이월 <b>' + num(t.duesCarry) + '원</b> + 완납 <b>' + t.duesPaid + '건 × ' + num(FIN_DUES_UNIT) + '원</b> = <b>' + num(t.duesTotal) + '원</b>';
  }
  function finSummaryHtml() {
    var t = finTotals();
    var da = finDuesAuto();
    return '<div class="fin-cards" id="finSummary">' +
      '<div class="fin-card fin-card-food" id="finCardFood">' +
        '<div class="fin-card-k">FOOD · 식비</div>' +
        '<div class="fin-row2">' +
          '<div class="fin-cell"><div class="fin-lbl">예산<button class="fin-edit" type="button" data-act="fin-budget-edit" data-b="food" aria-label="식비 예산 수정" title="식비 예산 수정">' + ICON.edit + '</button></div><b id="finFoodBudget">' + num(t.foodBudget) + '<em>원</em></b></div>' +
          '<div class="fin-cell"><div class="fin-lbl">식비 지출</div><b id="finFoodSpent">' + num(t.foodSpent) + '<em>원</em></b></div>' +
        '</div>' +
        '<div class="fin-remain' + (t.foodRemain < 0 ? ' over' : '') + '"><div class="fin-lbl">식비 잔액</div><b id="finFoodRemain">' + num(t.foodRemain) + '<em>원</em></b></div>' +
        '<div class="fin-lock">' + ICON.lock + '<span>식비 전용 · 목간이동 불가</span></div>' +
      '</div>' +
      '<div class="fin-card fin-card-ops" id="finCardOps">' +
        '<div class="fin-card-k">CENTRAL · 중앙예산</div>' +
        '<div class="fin-row2">' +
          '<div class="fin-cell"><div class="fin-lbl">예산<button class="fin-edit" type="button" data-act="fin-budget-edit" data-b="ops" aria-label="중앙예산 예산 수정" title="중앙예산 예산 수정">' + ICON.edit + '</button></div><b id="finOpsBudget">' + num(t.opsBudget) + '<em>원</em></b></div>' +
          '<div class="fin-cell"><div class="fin-lbl">중앙예산 지출</div><b id="finOpsSpent">' + num(t.opsSpent) + '<em>원</em></b></div>' +
        '</div>' +
        '<div class="fin-remain' + (t.opsRemain < 0 ? ' over' : '') + '"><div class="fin-lbl">중앙예산 잔액</div><b id="finOpsRemain">' + num(t.opsRemain) + '<em>원</em></b></div>' +
        '<div class="fin-sub">중앙예산 · 간식 · 장비 · 기타 합산</div>' +
        '<div class="fin-lock">' + ICON.lock + '<span>중앙예산 전용 · 목간이동 불가</span></div>' +
      '</div>' +
      '<div class="fin-card fin-card-dues" id="finCardDues">' +
        '<div class="fin-card-k">TEAM DUES · 팀 회비</div>' +
        '<div class="fin-row2">' +
          '<div class="fin-cell"><div class="fin-lbl">팀 회비 수입<button class="fin-edit" type="button" data-act="fin-budget-edit" data-b="dues" aria-label="팀 회비 이월/기본액 수정" title="팀 회비 이월/기본액 수정">' + ICON.edit + '</button></div><b id="finDuesBudget">' + num(t.duesTotal) + '<em>원</em></b></div>' +
          '<div class="fin-cell"><div class="fin-lbl">팀 회비 지출</div><b id="finDuesSpent">' + num(t.duesSpent) + '<em>원</em></b></div>' +
        '</div>' +
        '<div class="fin-remain' + (t.duesRemain < 0 ? ' over' : '') + '"><div class="fin-lbl">팀 회비 잔액</div><b id="finDuesRemain">' + num(t.duesRemain) + '<em>원</em></b></div>' +
        '<div class="fin-auto" id="finDuesAuto">이월 <b>' + num(t.duesCarry) + '원</b> + 완납 <b>' + t.duesPaid + '건 × ' + num(FIN_DUES_UNIT) + '원</b> = <b>' + num(t.duesTotal) + '원</b></div>' +
        '<div class="fin-lock">' + ICON.lock + '<span>팀 회비 별도 관리</span></div>' +
      '</div>' +
    '</div>';
  }
  /* v4.3.5: 회비 체크 즉시 반영 — D.dues.checks · 명단 버튼 · 팀 회비 수입/잔액을 동시에 */
  function duesStatusOfId(memberId, month) {
    var checks = ((RC() && RC().D && RC().D.dues && RC().D.dues.checks) || []);
    for (var i = 0; i < checks.length; i++) {
      var x = checks[i];
      if (x && x.member_id === memberId && Number(x.month) === Number(month)) return x.status || '';
    }
    return '';
  }
  function duesApplyLocal(memberId, month, status) {
    var D = (RC() && RC().D) || null;
    if (!D) return false;
    D.dues = D.dues || { members: [], checks: [] };
    D.dues.checks = D.dues.checks || [];
    var st = status || '', found = false;
    for (var i = 0; i < D.dues.checks.length; i++) {
      var x = D.dues.checks[i];
      if (x && x.member_id === memberId && Number(x.month) === Number(month)) { x.status = st; found = true; break; }
    }
    if (!found) D.dues.checks.push({ member_id: memberId, month: Number(month), status: st });
    return true;
  }
  function duesRefreshUi() {
    var box = document.getElementById('duesBox');
    if (box && isExec()) box.innerHTML = duesExecHtml();
    finSyncDuesCard();
  }
  function finReceiptPreviewHtml() {
    var r = UI.finReceipt;
    if (!r) return '';
    var thumb = (r.type && r.type.indexOf('image/') === 0 && r.url) ? '<img src="' + esc(r.url) + '" alt="영수증 미리보기">' : '<span>PDF</span>';
    return '<div class="fin-picked" id="biReceiptPicked">' + thumb + '<span>' + esc(r.name || '영수증') + '</span><button type="button" data-act="bi-receipt-clear" aria-label="영수증 빼기">빼기</button></div>';
  }
  function finFormHtml() {
    var today = ymd(today0());
    var cat = UI.finCat || '식비';
    return '<div class="fin-form" id="finForm">' +
        '<div class="two-col fin-2col">' +
          '<div><label class="field-lbl" for="biDate">날짜</label><input class="sheet-inp" id="biDate" type="date" value="' + today + '"></div>' +
          '<div><label class="field-lbl" for="biAmount">금액(원)</label><input class="sheet-inp" id="biAmount" type="text" inputmode="numeric" placeholder="예: 50300"></div>' +
        '</div>' +
        '<label class="field-lbl">분류</label>' +
        '<div class="fin-cats" id="biCats" role="group" aria-label="지출 분류">' + FIN_CATS.map(function (c) {
          return '<button type="button" class="fin-cat' + (cat === c ? ' on' : '') + '" data-act="bi-cat" data-c="' + c + '" aria-pressed="' + (cat === c) + '">' + c + '</button>';
        }).join('') + '</div>' +
        '<div class="fin-cat-note" id="biCatNote">' + esc(finCatNoteText(cat)) + '</div>' +
        '<label class="field-lbl" for="biTitle">내용</label><input class="sheet-inp" id="biTitle" type="text" maxlength="60" placeholder="예: 1/15 새내기 MT 간식">' +
        '<label class="field-lbl" for="biMemo">메모</label><input class="sheet-inp" id="biMemo" type="text" maxlength="60" placeholder="선택">' +
        '<label class="field-lbl">영수증 사진</label>' +
        '<div class="fin-receipt-row">' +
          '<label class="fin-pick" for="biReceipt">📷 영수증 사진 첨부</label>' +
          '<input id="biReceipt" type="file" accept="image/jpeg,image/png,image/webp,application/pdf" hidden>' +
          '<span id="biReceiptWrap">' + finReceiptPreviewHtml() + '</span>' +
        '</div>' +
        '<button class="btn gold block" type="button" data-act="bitem-add" style="margin-top:11px">+ 지출 기록 추가</button>' +
      '</div>';
  }
  function finFilterHtml() {
    var ff = String(UI.finFilter || '');
    var opts = [['', '전체'], ['food', '식비'], ['ops', '중앙예산'], ['dues', '팀 회비']];
    return '<div class="fin-filter-row" id="finFilterRow">' +
      '<span class="fin-filter-k">지출 내역</span>' +
      '<div class="fin-filter" id="finFilter" role="group" aria-label="지출 내역 필터">' + opts.map(function (o) {
        var on = ff === o[0];
        return '<button type="button" class="fin-fchip' + (on ? ' on' : '') + '" data-act="fin-filter" data-f="' + o[0] + '" aria-pressed="' + (on ? 'true' : 'false') + '">' + o[1] + '</button>';
      }).join('') + '</div>' +
    '</div>';
  }
  function finListHtml() {
    var allItems = ((RC().D.budget) || []).slice().sort(function (a, b) {
      var da = String(a.item_date || ''), db = String(b.item_date || '');
      if (da !== db) return da < db ? 1 : -1;
      return String(b.created_at || '').localeCompare(String(a.created_at || ''));
    });
    var ff = String(UI.finFilter || '');
    var items = ff ? allItems.filter(function (b) { return finBucketOf(b.category) === ff; }) : allItems;
    if (!allItems.length) return '<div class="fin-empty">아직 기록된 지출이 없어요 — 위에서 첫 지출을 기록해 보세요.</div>';
    if (!items.length) return '<div class="fin-empty">' + (ff === 'food' ? '식비 지출 기록이 없어요.' : (ff === 'dues' ? '팀 회비 지출 기록이 없어요.' : '중앙예산 지출 기록이 없어요.')) + '</div>';
    return items.map(function (b) {
      var cat = String(b.category || '기타');
      return '<div class="brow fin-row" data-id="' + esc(b.id) + '" data-bucket="' + finBucketOf(cat) + '">' +
        '<div class="brow-main">' +
          '<span class="tiny muted">' + esc(b.item_date || '') + '</span> ' +
          '<span class="fin-cat-badge' + finCatClass(cat) + '">' + esc(cat) + '</span> ' +
          '<b>' + esc(b.title || '') + '</b>' +
          (b.memo ? ' <span class="tiny muted">' + esc(b.memo) + '</span>' : '') +
          (b.receipt_path ? '<div class="fin-row-acts"><button class="fin-rc-btn" type="button" data-act="receipt-view" data-id="' + esc(b.id) + '">🧾 영수증</button></div>' : '') +
        '</div>' +
        '<div class="brow-acts"><b class="bamount">' + num(b.amount || 0) + '원</b>' +
          '<button class="mini-btn" type="button" data-act="bitem-del" data-id="' + esc(b.id) + '" aria-label="삭제">' + ICON.trash + '</button></div>' +
      '</div>';
    }).join('');
  }
  function budgetDriveHtml() {
    return '<div class="budget-drive">' +
        '<div class="budget-drive-k">GOOGLE DRIVE · 예산·회비 폴더 · 식비 · 중앙예산 · 팀 회비 지출 장부(2027)</div>' +
        '<div class="budget-drive-acts">' +
          '<button class="btn ghost sm" type="button" data-act="budget-csv">📥 CSV 내려받기</button>' +
          '<button class="btn ghost sm" type="button" data-act="budget-copy">📋 시트 복붙 복사</button>' +
        '</div>' +
        '<div class="budget-sheets" id="budgetSheets">' +
          '<a class="btn gold sm block" href="' + esc(BUDGET_SHEET_URL) + '" target="_blank" rel="noopener">↗ 식비 시트 열기</a>' +
          '<a class="btn gold sm block" href="' + esc(BUDGET_OPS_SHEET_URL) + '" target="_blank" rel="noopener">↗ 중앙예산 시트 열기</a>' +
          '<a class="btn gold sm block bs-wide" href="' + esc(DUES_SHEET_URL) + '" target="_blank" rel="noopener">↗ 회비 시트 열기 (팀 회비)</a>' +
        '</div>' +
        '<div class="budget-sync-note">↓ CSV · 복붙은 지출 내역 필터(<b>전체 · 식비 · 중앙예산 · 팀 회비</b>)에 맞춰 만들어져요. (식비 → 식비 시트 · 중앙예산 → 중앙예산 시트 · 팀 회비 → 팀 회비 시트)</div>' +
        finHookDetailsHtml() +
      '</div>';
  }
  /* v4.3.3: ⚡ 자동 업로드 연결 — 3개 시트 웹훅 URL을 임원 전용 DB(finance_settings)에서 자동 연결
     요약에는 「✅ 식비 · 중앙예산 · 회비 시트 자동 연결됨」 배지 · 열어야 주소 변경/해제 가능 */
  function finHookDetailsHtml() {
    var hb = finHookBadge();
    return '<details class="acc budget-hook" id="finHookAcc"' + (UI.finHookOpen ? ' open' : '') + '>' +
        '<summary><span><b>⚡ 자동 업로드 연결</b><em class="fin-hook-badge' + (hb.all ? ' on' : '') + '" id="finHookBadge">' + esc(hb.txt) + '</em></span><i></i></summary>' +
        '<div class="acc-body">' +
          '<div class="tiny muted" style="line-height:1.55;margin-bottom:7px">구글 시트 3종의 Apps Script 웹 앱 주소(…/exec)는 <b>임원 전용 DB</b>에 저장돼, 팀장·임원 누구나 로그인하면 바로 연결돼요. 주소를 바꾸거나 비우고 저장하면 변경·해제돼요.</div>' +
          '<label class="field-lbl" for="hookFood">식비 장부 웹앱 URL</label>' +
          '<input class="sheet-inp" id="hookFood" type="url" inputmode="url" data-hook="food" placeholder="https://script.google.com/macros/s/…/exec" value="' + esc(budgetHookUrl()) + '">' +
          '<label class="field-lbl" for="hookCentral">중앙예산 장부 웹앱 URL</label>' +
          '<input class="sheet-inp" id="hookCentral" type="url" inputmode="url" data-hook="central" placeholder="https://script.google.com/macros/s/…/exec" value="' + esc(budgetOpsHookUrl()) + '">' +
          '<label class="field-lbl" for="hookDues">회비 장부 웹앱 URL</label>' +
          '<input class="sheet-inp" id="hookDues" type="url" inputmode="url" data-hook="dues" placeholder="https://script.google.com/macros/s/…/exec" value="' + esc(duesHookUrl()) + '">' +
          '<div class="tiny muted" style="margin-top:6px;line-height:1.5">빈 칸으로 지우고 저장하면 그 시트 자동 연결이 해제돼요.</div>' +
        '</div>' +
      '</details>';
  }
  function finBudgetCardHtml() {
    return budgetDriveHtml() + finFormHtml() + finFilterHtml() + '<div class="bd-list" id="finList">' + finListHtml() + '</div>';
  }
  function renderFinance() {
    var host = document.getElementById('tab-finance');
    if (!host) return;
    if (!isExec()) { host.innerHTML = ''; return; }
    if (!loggedIn() || !cloudOn()) {
      host.innerHTML = '<div class="pad" style="padding-top:14px"><div class="card" style="padding:16px"><span class="small muted">' + (loggedIn() ? '회계 데이터를 불러오는 중…' : '로그인 후 이용할 수 있어요') + '</span></div></div>';
      return;
    }
    host.innerHTML = '<div class="pad">' +
      '<div class="sec" style="margin-top:4px"><div class="sh"><div><div class="sh-k">FINANCE · 회계</div><div class="sh-t">2027 예산 · 지출 · 회비</div></div><div class="sh-r">팀장·임원 전용</div></div>' +
        finSummaryHtml() +
      '</div>' +
      '<div class="sec"><div class="sh"><div><div class="sh-k">BUDGET · 지출 장부</div><div class="sh-t">지출 기록 · 영수증</div></div><div class="sh-r">식비 · 중앙예산 · 팀 회비 · 간식 · 장비 · 기타</div></div>' +
        '<div class="card" id="budgetBox">' + finBudgetCardHtml() + '</div>' +
      '</div>' +
      '<div class="sec"><div class="sh"><div><div class="sh-k">DUES · 회비 입금</div><div class="sh-t">회비 입금 현황 · 시트 연동</div></div><div class="sh-r">임원 전용 · DB 비공개</div></div>' +
        '<div id="duesAccWrap">' + duesAccountCardHtml({ exec: true }) + duesAccEditHtml() + '</div>' +
        '<div class="card" id="duesBox">' + duesExecHtml() + '</div>' +
      '</div>' +
    '</div>';
  }

  /* ───────────────────────── v4.2 가입 승인 (팀장 전용) ───────────────────────── */
  function pendingProfiles() {
    var profs = ((RC() && RC().D && RC().D.profiles) || []);
    return profs.filter(function (p) { return (p.approval_status || 'approved') === 'pending'; })
      .sort(function (a, b) { return String(a.created_at || '').localeCompare(String(b.created_at || '')); });
  }
  function pendingCount() { return pendingProfiles().length; }
  function fmtJoined(iso) {
    var d = iso ? new Date(iso) : null;
    if (!d || isNaN(d.getTime())) return '';
    return d.getFullYear() + '.' + pad2(d.getMonth() + 1) + '.' + pad2(d.getDate()) + ' ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes());
  }
  function approvalHtml() {
    var list = pendingProfiles();
    if (!list.length) return '<div class="appr-empty">대기 중인 가입 요청이 없어요.</div>';
    return list.map(function (p) {
      return '<div class="appr-row" data-uid="' + esc(p.id) + '">' +
        '<div class="appr-top"><div class="appr-who"><b>' + esc(p.display_name || '이름 없음') + '</b>' + (p.part ? '<span>' + esc(p.part) + '</span>' : '') + '</div></div>' +
        '<div class="appr-meta">' + (p.email ? '✉ ' + esc(p.email) : '') + (p.created_at ? (p.email ? ' · ' : '') + '요청 ' + esc(fmtJoined(p.created_at)) : '') + '</div>' +
        '<div class="appr-acts">' +
          '<button class="appr-btn member" type="button" data-act="approval-set" data-uid="' + esc(p.id) + '" data-status="approved" data-role="member">팀원 승인</button>' +
          '<button class="appr-btn exec" type="button" data-act="approval-set" data-uid="' + esc(p.id) + '" data-status="approved" data-role="exec">임원 승인</button>' +
          '<button class="appr-btn reject" type="button" data-act="approval-set" data-uid="' + esc(p.id) + '" data-status="rejected" data-role="">거절</button>' +
        '</div>' +
      '</div>';
    }).join('');
  }
  function approvalSecHtml() {
    if (!isLeader()) return '';
    var n = pendingCount();
    return '<div class="sec" id="approvalSec" style="margin-top:0">' +
      '<div class="sh"><div><div class="sh-k">APPROVAL · 가입 승인</div><div class="sh-t">가입 승인 요청</div></div><div class="sh-r">' + (n ? '대기 ' + n + '건' : '대기 없음') + '</div></div>' +
      '<div class="card appr-card" id="approvalBox">' +
        '<div class="appr-head"><b>가입 승인 요청함</b><span class="appr-count' + (n ? '' : ' zero') + '" id="apprCount">' + n + '</span></div>' +
        '<div class="appr-note">새로 가입한 팀원은 승인 전까지 앱을 사용할 수 없어요. 아래에서 바로 승인하거나 거절하세요.</div>' +
        '<div id="apprList">' + approvalHtml() + '</div>' +
      '</div>' +
    '</div>';
  }
  /* 승인 대기 / 거절 화면 (팀장 승인 전에는 다른 탭·자료가 보이지 않음) */
  function gateStatus() {
    var c = RC();
    if (!c || !c.isLoggedIn || !c.isLoggedIn()) return '';
    if (!c.S || !c.S.profile || !c.approvalStatus) return '';
    var st = c.approvalStatus();
    return (st === 'pending' || st === 'rejected') ? st : '';
  }
  var GATE_IC_PENDING = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.6"/><path d="M12 7.6V12l3 2"/></svg>';
  var GATE_IC_REJECT = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.6"/><path d="m9 9 6 6M15 9l-6 6"/></svg>';
  function renderApprovalGate() {
    var gate = document.getElementById('approvalGate');
    var card = document.getElementById('approvalGateCard');
    if (!gate || !card) return;
    var st = gateStatus();
    if (!st) { gate.hidden = true; card.innerHTML = ''; return; }
    var c = RC();
    var p = c.profile() || {};
    var email = (c.S.user && c.S.user.email) || p.email || '';
    var isPending = st === 'pending';
    var who = [(p.display_name || ''), email].filter(Boolean).join(' · ');
    card.innerHTML =
      '<div class="appr-gate-ic">' + (isPending ? GATE_IC_PENDING : GATE_IC_REJECT) + '</div>' +
      '<div class="appr-gate-k">REJOICE WORSHIP TEAM · 2027</div>' +
      '<h1 class="appr-gate-h">' + (isPending ? '가입 승인 대기 중이에요' : '가입이 승인되지 않았어요') + '</h1>' +
      '<p class="appr-gate-p">' + (isPending
        ? '팀장님 승인 후 바로 사용할 수 있어요.<br>승인이 되면 아래 「승인 확인」을 눌러 주세요.'
        : '가입이 거절됐어요.<br>팀장님에게 문의해 주세요.') + '</p>' +
      '<span class="appr-gate-mail">' + esc(who) + '</span>' +
      '<div class="appr-gate-acts">' +
        (isPending ? '<button class="btn gold block" type="button" id="gateRefresh" data-act="gate-refresh">↻ 승인 확인</button>' : '') +
        '<button class="btn ghost block" type="button" id="gateLogout" data-act="logout">로그아웃</button>' +
      '</div>' +
      '<div class="appr-gate-foot">' + (isPending ? '승인 전에는 콘티 · 기도 · 운영 등 팀 자료를 볼 수 없어요.' : '다시 이용하려면 팀장님께 승인을 요청해 주세요.') + '</div>';
    gate.hidden = false;
  }

  /* ───────────────────────── v4.3 알림 설정 (Web Push) ───────────────────────── */
  var VAPID_PUBLIC_KEY = 'BDgjUN765MYzl6dFQqiLHvRDZVkSAuTOS7UY1M8s8vgbfZpIQbzMgWKFgtsTDFwfQAAKsHKoslJKLpUZnMKZMsQ';
  var PUSH = { busy: false, supported: null, permission: 'default', sub: null, endpoint: '', lastTest: '', lastTestOk: null };

  function pushSupported() {
    return ('serviceWorker' in navigator) && ('PushManager' in window) && ('Notification' in window);
  }
  function pushPermission() {
    try { return ('Notification' in window) ? Notification.permission : 'denied'; } catch (e) { return 'denied'; }
  }
  function pushMyRow() {
    var c = RC(); var rows = (c && c.D && c.D.pushSubs) || [];
    var ep = PUSH.endpoint || (PUSH.sub && PUSH.sub.endpoint) || '';
    if (!ep) return null;
    for (var i = 0; i < rows.length; i++) if (rows[i].endpoint === ep) return rows[i];
    return null;
  }
  function urlB64ToU8(s) {
    var pad = new Array(((4 - s.length % 4) % 4) + 1).join('=');
    var b64 = (s + pad).replace(/-/g, '+').replace(/_/g, '/');
    var raw = atob(b64);
    var out = new Uint8Array(raw.length);
    for (var i = 0; i < raw.length; i++) out[i] = raw.charCodeAt(i);
    return out;
  }
  function refreshPushState(silent) {
    if (!pushSupported()) { PUSH.supported = false; return Promise.resolve(); }
    PUSH.supported = true;
    PUSH.permission = pushPermission();
    var regP = swReg ? Promise.resolve(swReg) : navigator.serviceWorker.ready;
    return regP.then(function (reg) {
      if (!reg || !reg.pushManager) return null;
      return reg.pushManager.getSubscription();
    }).then(function (sub) {
      PUSH.sub = sub || null;
      PUSH.endpoint = sub ? sub.endpoint : '';
      if (!silent && UI.tab === 'ops') renderOps();
    }).catch(function () {});
  }
  function pushCardHtml() {
    if (!loggedIn() || !cloudOn()) return '';
    var supported = pushSupported();
    var perm = pushPermission();
    var on = !!PUSH.sub && perm === 'granted';
    var row = pushMyRow();
    var iosHint = (isIOS() && !isStandalone()) ? '<div class="push-note ios">📲 <b>공유 → 홈 화면에 추가</b>한 앱에서 열어야 아이폰 알림이 와요!</div>' : '';
    var status, cls;
    if (!supported) { status = '이 브라우저는 알림을 지원하지 않아요'; cls = 'off'; }
    else if (perm === 'denied') { status = '알림 권한이 차단돼 있어요 · 아이폰 설정 › 알림 › REJOICE에서 허용해 주세요'; cls = 'off'; }
    else if (on && row) { status = '알림이 켜져 있어요 · 이 기기로 새 소식이 오면 알려드려요'; cls = 'on'; }
    else if (PUSH.sub && !row) { status = '알림 권한은 허용됐어요 — 알림을 다시 켜면 이 기기에 등록돼요'; cls = 'off'; }
    else { status = '알림이 꺼져 있어요 · 켜면 새 공지·콘티를 알려드려요'; cls = 'off'; }
    function prefRow(key, label, sub2, val) {
      return '<button class="push-pref' + (val ? ' on' : '') + '" type="button" role="switch" aria-checked="' + (val ? 'true' : 'false') + '" data-act="push-pref" data-key="' + key + '"' + (PUSH.busy ? ' disabled' : '') + '>' +
        '<span class="pp-t"><b>' + label + '</b>' + (sub2 ? '<em>' + sub2 + '</em>' : '') + '</span>' +
        '<span class="pp-sw" aria-hidden="true"><i></i></span></button>';
    }
    var prefs = '';
    if (on && row) {
      prefs = '<div class="push-prefs">' +
        prefRow('notices', '새 팀 공지', '공지가 올라오면', !!row.notify_notices) +
        prefRow('conti', '새 콘티 등록', '콘티가 새로 생기면', !!row.notify_conti) +
        (isLeader() ? prefRow('approval', '가입 승인 요청', '팀장만 · 승인 대기 알림', !!row.notify_approval) : '') +
        (isExec() ? prefRow('prayer', '기도제목', '이달의 기도제목 등록', !!row.notify_prayer) : '') +
        '</div>';
    }
    var toggle = supported
      ? '<button class="btn ' + (on ? 'ghost' : 'gold') + ' block push-toggle" type="button" data-act="push-toggle" data-on="' + (on ? '0' : '1') + '"' + (PUSH.busy ? ' disabled' : '') + '>' + (on ? '🔕 알림 끄기' : '🔔 알림 켜기') + '</button>'
      : '';
    var testBtn = (isLeader() && on) ? '<button class="btn ghost sm block push-test" type="button" data-act="push-test"' + (PUSH.busy ? ' disabled' : '') + '>🔔 테스트 알림 보내기</button>' : '';
    var testOut = PUSH.lastTest ? '<div class="push-res' + (PUSH.lastTestOk ? ' ok' : ' bad') + '">' + esc(PUSH.lastTest) + '</div>' : '';
    return '<div class="sec" id="pushSec">' +
      '<div class="sh"><div><div class="sh-k">PUSH · 알림</div><div class="sh-t">알림 설정 (Web Push)</div></div><div class="sh-r">' + (on ? '켜짐' : '꺼짐') + '</div></div>' +
      '<div class="card push-card" id="pushCard">' +
        iosHint +
        '<div class="push-state ' + cls + '"><i></i><span>' + esc(status) + '</span></div>' +
        toggle + prefs + testBtn + testOut +
        '<div class="push-foot">무료 Web Push · 아이폰은 iOS 16.4 이상 · 홈 화면 앱에서 동작해요</div>' +
      '</div></div>';
  }
  function enablePushOn() {
    if (PUSH.busy) return;
    if (!pushSupported()) { toast('이 브라우저는 알림을 지원하지 않아요'); return; }
    if (isIOS() && !isStandalone()) { toast('공유 → 홈 화면에 추가한 앱에서 열어야 아이폰 알림이 와요!'); return; }
    if (pushPermission() === 'denied') { toast('알림 권한이 차단돼 있어요 — 설정에서 알림을 허용해 주세요'); return; }
    PUSH.busy = true; if (UI.tab === 'ops') renderOps();
    /* 권한 요청은 사용자 탭 직후(await 전)에 호출해야 해요 */
    var permP = (pushPermission() === 'granted') ? Promise.resolve('granted') : Notification.requestPermission();
    permP.then(function (perm) {
      if (perm !== 'granted') throw new Error('permission:' + perm);
      return navigator.serviceWorker.ready;
    }).then(function (reg) {
      swReg = reg;
      return reg.pushManager.getSubscription().then(function (sub) {
        if (sub) return sub;
        return reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: urlB64ToU8(VAPID_PUBLIC_KEY) });
      });
    }).then(function (sub) {
      PUSH.sub = sub; PUSH.endpoint = sub.endpoint;
      var j = sub.toJSON();
      var c = RC();
      if (!c || !c.savePushSubscription) throw new Error('cloud unavailable');
      return c.savePushSubscription({
        endpoint: j.endpoint, p256dh: (j.keys && j.keys.p256dh) || '', auth: (j.keys && j.keys.auth) || '',
        notify_notices: true, notify_conti: true, notify_approval: true, notify_prayer: false
      });
    }).then(function (res) {
      PUSH.busy = false;
      if (res && res.ok) toast('알림을 켰어요 🔔');
      else toast('알림 등록에 실패했어요: ' + ((res && res.error) || '오류'));
      if (UI.tab === 'ops') renderOps();
    }).catch(function (e) {
      PUSH.busy = false;
      var m = (e && e.message) || '';
      toast(m.indexOf('permission:') === 0 ? '알림 권한을 허용해 주세요' : ('알림을 켜지 못했어요: ' + (m || '오류')));
      if (UI.tab === 'ops') renderOps();
    });
  }
  function enablePushOff() {
    if (PUSH.busy) return;
    PUSH.busy = true; if (UI.tab === 'ops') renderOps();
    var c = RC();
    var row = pushMyRow();
    var sub = PUSH.sub;
    var jobs = [];
    if (sub) jobs.push(sub.unsubscribe().catch(function () {}));
    if (row && c && c.deletePushSubscription) jobs.push(c.deletePushSubscription(row.id).catch(function () {}));
    Promise.all(jobs).then(function () {
      PUSH.busy = false; PUSH.sub = null; PUSH.endpoint = '';
      toast('알림을 껐어요');
      return refreshPushState(true);
    }).then(function () { if (UI.tab === 'ops') renderOps(); });
  }
  function togglePushPref(key) {
    var row = pushMyRow();
    if (!row || PUSH.busy) return;
    var map = { notices: 'notify_notices', conti: 'notify_conti', approval: 'notify_approval', prayer: 'notify_prayer' };
    var col = map[key];
    if (!col) return;
    var patch = {};
    patch[col] = !row[col];
    PUSH.busy = true;
    var c = RC();
    c.updatePushPrefs(row.id, patch).then(function (res) {
      PUSH.busy = false;
      if (res && res.ok) toast(patch[col] ? '알림 항목을 켰어요' : '알림 항목을 껐어요');
      else toast('저장하지 못했어요');
      if (UI.tab === 'ops') renderOps();
    });
  }
  function sendTestPush() {
    if (!isLeader() || PUSH.busy) return;
    if (!PUSH.sub) { toast('먼저 🔔 알림을 켜 주세요'); return; }
    PUSH.busy = true; PUSH.lastTest = ''; if (UI.tab === 'ops') renderOps();
    var c = RC();
    c.sendTestPush().then(function (r) {
      PUSH.busy = false;
      if (r && r.ok) {
        PUSH.lastTestOk = (Number(r.sent) || 0) > 0;
        if (PUSH.lastTestOk) PUSH.lastTest = '테스트 알림을 보냈어요 · ' + r.sent + '건 발송';
        else if ((Number(r.failed) || 0) > 0) PUSH.lastTest = '테스트 알림 발송 실패 · ' + r.failed + '건 (구독을 껐다가 다시 켜 주세요)';
        else PUSH.lastTest = '보낼 구독이 없어요 — 이 기기에서 알림을 먼저 켜 주세요';
        toast(PUSH.lastTest);
      } else {
        PUSH.lastTestOk = false;
        PUSH.lastTest = '테스트 알림 실패: ' + ((r && (r.error || r.detail)) || '오류');
        toast(PUSH.lastTest);
      }
      if (UI.tab === 'ops') renderOps();
    }).catch(function (e) {
      PUSH.busy = false; PUSH.lastTestOk = false;
      PUSH.lastTest = '테스트 알림 실패: ' + ((e && e.message) || '네트워크 오류');
      if (UI.tab === 'ops') renderOps();
    });
  }

  function renderOps() {
    var isE = isExec();
    var ll = loggedIn();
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

    /* v4.3.9: 「일정 한눈에 보기 · 2027 전체 일정 열기」는 임원·팀장(미리보기 OFF) 「운영」에만 — 팀원 · 팀원 화면 미리보기 「더보기」에선 숨김 (홈 월간 달력은 전원 유지) */
    var scheduleSec = isE ? '<div class="sec">' +
      '<div class="sh"><div><div class="sh-k">CALENDAR · 2027</div><div class="sh-t">일정 한눈에 보기</div></div></div>' +
      '<button class="btn ghost block" type="button" data-act="open-schedule">' + ICON.calendar + '2027 전체 일정 열기</button>' +
    '</div>' : '';

    /* v4.3.9: 「악보 자료실」 섹션 제거 — 악보는 콘티 탭 [콘티 목록 | 악보]에서만 */

    var profileSec = (ll && cloudOn()) ? '<div class="sec">' +
      '<div class="sh"><div><div class="sh-k">MY · 내 정보</div><div class="sh-t">내 표시 이름 · 파트</div></div></div>' +
      '<div class="card">' + myProfileHtml() + '</div>' +
    '</div>' : '';

    /* v4.0: 팀원 화면 — 내 회비 납부 현황 (본인 12개월만 · 다른 팀원 이름·전체 현황·시트 URL·업로드 버튼 0건) */
    var duesMemberSec = (ll && cloudOn() && !isE) ? '<div class="sec">' +
      '<div class="sh"><div><div class="sh-k">MY · 회비</div><div class="sh-t">내 회비 납부 현황</div></div><div class="sh-r">본인 것만</div></div>' +
      duesAccountCardHtml({ member: true }) +
      '<div class="card" id="myDuesBox">' + duesMyHtml() + '</div>' +
    '</div>' : '';

    var execSecs = '';
    if (isE) {
      execSecs = '' +
        '<div class="sec">' +
          '<div class="sh"><div><div class="sh-k">EXEC · 임원 노트</div><div class="sh-t">임원 전용 노트 · 회의록</div></div><div class="sh-r">임원만 보임 · DB 비공개</div></div>' +
          '<div class="card" id="execDocsBox">' + execDocsHtml() + '</div>' +
        '</div>' +

        '<div class="sec">' +
          '<div class="sh"><div><div class="sh-k">ROLES · 팀원 관리</div><div class="sh-t">팀원 역할 · 임원 승인 (팀장 전용)</div></div><div class="sh-r">' + ((RC().D.profiles || []).length) + '명 · ' + (isLeader() ? '승인 가능' : '보기 전용') + '</div></div>' +
          '<div class="card" id="rolesBox">' + rolesHtml() + '</div>' +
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
      '<div class="sh"><div><div class="sh-k">ABOUT · 앱 정보</div><div class="sh-t">업데이트</div></div></div>' +
      '<div class="card" style="padding:13px">' +
        '<div class="row-between"><span class="small" style="color:var(--ink-2);font-weight:700">REJOICE · v' + APP_VERSION + '</span><button class="btn ghost sm" type="button" data-act="check-update">업데이트 확인</button></div>' +
      '</div>' +
    '</div>';

    var guestSec = !ll ? '<div class="sec">' + loginNoticeHtml('로그인하면 더 많은 기능을 써요', '팀 공지 · 팀 콘티 · 기도제목이 로그인 후 열려요.') + '</div>' : '';
    /* v3.6: 운영 탭 상단 — 실제 팀장·임원에게만 팀원 화면 미리보기 스위치 카드 (미리보기 중에도 보여서 여기서 바로 해제) */
    var previewSec = realIsExec() ? previewCardHtml() : '';
    /* v4.2: 가입 승인 요청함 — 팀장 전용 · 운영 탭 맨 위 */
    var approvalSec = approvalSecHtml();

    var pushSec = pushCardHtml();
    document.getElementById('tab-ops').innerHTML = '<div class="pad">' +
      approvalSec + previewSec + guestSec + pushSec + scheduleSec + profileSec + duesMemberSec + execSecs + installSec + aboutSec +
      '</div>';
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
    else if (name === 'finance') renderFinance();
    else if (name === 'library') renderLibrary();
    else if (name === 'ops') renderOps();
  }
  /* v4.2: 하단 탭바 — 팀장·임원에게만 「회계」 탭 + 팀장 「운영」 탭 가입 승인 대기 숫자 배지 */
  /* v4.3.6: 팀장·임원(미리보기 OFF)은 「운영」 · 팀원·게스트·팀원 화면 미리보기(isExec()=false)는 「더보기」 */
  function syncTabbar() {
    var fin = isExec();
    var fb = document.querySelector('.tabbtn[data-tab="finance"]');
    var bar = document.getElementById('tabbar');
    if (fb) fb.hidden = !fin;
    if (bar) bar.classList.toggle('has-fin', fin);
    var ob = document.querySelector('.tabbtn[data-tab="ops"]');
    if (ob) {
      var lbl = fin ? '운영' : '더보기';
      var lsp = ob.querySelector('span');
      if (lsp) { if (lsp.textContent !== lbl) lsp.textContent = lbl; }
      if (ob.getAttribute('aria-label') !== lbl) ob.setAttribute('aria-label', lbl);
    }
    var badge = document.getElementById('opsBadge');
    if (badge) {
      var n = (isLeader() && cloudOn()) ? pendingCount() : 0;
      badge.hidden = !n;
      badge.textContent = n > 9 ? '9+' : String(n);
    }
    if (!fin && UI.tab === 'finance') UI.tab = 'home';
  }
  function renderAll() {
    renderAuthBar();
    if (gateStatus()) { renderApprovalGate(); syncTabbar(); return; }
    renderApprovalGate();
    renderHome(); renderConti(); renderPrayer(); renderLibrary(); renderFinance(); renderOps();
    syncTabbar();
    if (UI.tab === 'practice' && window.RejoicePractice) window.RejoicePractice.render();
  }
  function setTab(name) {
    if (name === 'finance' && !isExec()) name = 'home';
    if (gateStatus()) { renderApprovalGate(); return; }
    if (UI.tab === 'practice' && name !== 'practice' && window.RejoicePractice) window.RejoicePractice.destroy();
    if (name === 'conti' && UI.tab !== 'conti') { UI.contiView = 'list'; UI.contiSub = 'list'; UI.contiDrawer = false; UI.contiDrawerYm = null; }
    UI.tab = name;
    syncTabbar();
    var appEl = document.getElementById('app');
    if (appEl) appEl.classList.toggle('on-conti', name === 'conti');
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
    syncTopbarH();
  }
  /* v4.3.4: 상단 헤더가 position:fixed(단색 매트 #0A2C59) → 컨텐츠가 가리지 않게 실제 높이를 --topbar-h 로 보정
     (safe-area-inset-top + 로고 줄 + 미리보기 띠까지 실측 · 첫 페인트용 기본값은 CSS :root 의 --topbar-h) */
  function syncTopbarH() {
    var tb = document.getElementById('topbar');
    if (!tb) return;
    var h = tb.getBoundingClientRect().height;
    if (!h) return;
    document.documentElement.style.setProperty('--topbar-h', Math.round(h * 100) / 100 + 'px');
  }

  function openAuthSheet(mode) {
    var c = RC();
    if (!c || !c.configured()) { toast('지금은 로그인 서버에 연결할 수 없어요 (오프라인)'); return; }
    var m = mode === 'signup' ? 'signup' : 'signin';
    var html = '<div class="auth-box">' +
      '<div class="auth-tabs"><button type="button" id="atSignin" class="' + (m === 'signin' ? 'on' : '') + '">로그인</button><button type="button" id="atSignup" class="' + (m === 'signup' ? 'on' : '') + '">회원가입</button></div>' +
      '<label class="field-lbl" for="authEmail">이메일</label><input class="sheet-inp" id="authEmail" type="email" inputmode="email" autocomplete="email" placeholder="name@example.com">' +
      '<div class="auth-signup" ' + (m === 'signup' ? '' : 'hidden') + '>' +
        '<label class="field-lbl" for="authName">이름 (실명)</label><input class="sheet-inp" id="authName" type="text" maxlength="20" placeholder="예: 홍길동 (교역자는 「홍길동 전도사」·「홍길동 목사」)" autocomplete="name">' +
        '<div class="auth-realnote" id="authRealNote">※ 꼭 <b>실명</b>으로 가입해 주세요! <span>(회비·승인 확인에 사용돼요)</span></div>' +
        '<div class="auth-namehelp" id="authNameHelp">팀원은 실명으로 가입해 주세요. 교역자분은 「○○○ 전도사」·「○○○ 목사」처럼 직분을 함께 적어 주시면 앱 전체에 그대로 표시돼요.</div>' +
        '<label class="field-lbl" for="authPart">파트 (선택)</label><input class="sheet-inp" id="authPart" type="text" maxlength="20" placeholder="예: 보컬 · 건반 · 드럼">' +
      '</div>' +
      '<label class="field-lbl" for="authPw">비밀번호</label><input class="sheet-inp" id="authPw" type="password" autocomplete="current-password" placeholder="6자 이상">' +
      '<div class="auth-msg" id="authMsg"></div>' +
      '<div class="sheet-acts"><button class="btn ghost" type="button" data-sheet="cancel" id="authCancel">취소</button><button class="btn gold" type="button" id="authGo">' + (m === 'signup' ? '가입하기' : '로그인') + '</button></div>' +
      '<p class="tiny muted" style="margin:10px 0 0;line-height:1.5">회원가입하면 <b>가입 승인 대기</b>로 시작해요. <b>팀장님이 승인</b>하면 바로 사용할 수 있어요. 팀원은 기도제목만 등록할 수 있고, 임원 승인은 팀장이 「운영 → 팀원 관리」에서 해요.</p>' +
    '</div>';
    openSheet(m === 'signup' ? '회원가입' : '로그인', html, function (body) {
      var cur = m;
      function setMode(next) {
        cur = next;
        body.querySelector('#atSignin').classList.toggle('on', cur === 'signin');
        body.querySelector('#atSignup').classList.toggle('on', cur === 'signup');
        body.querySelector('.auth-signup').hidden = cur !== 'signup';
        body.querySelector('#authGo').textContent = cur === 'signup' ? '가입하기' : '로그인';
        var atSheetTitle = document.getElementById('sheetTitle');
        if (atSheetTitle) atSheetTitle.textContent = cur === 'signup' ? '회원가입' : '로그인';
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
          if (ok) { closeSheet(); toast(cur === 'signup' ? '가입 완료 — 팀장 승인을 기다려 주세요' : '로그인됐어요'); }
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

      /* ── v4.2 회계 탭 · 지출 장부 + 영수증 ── */
      case 'fin-budget-edit': {
        if (!cloudOn() || !isExec()) break;
        var bWhich = el.dataset.b === 'ops' ? 'ops' : (el.dataset.b === 'dues' ? 'dues' : 'food');
        var curB = bWhich === 'ops' ? finOpsBudget() : (bWhich === 'dues' ? finDuesBudget() : finBudget());
        fieldSheet({ title: bWhich === 'ops' ? '중앙예산 수정' : (bWhich === 'dues' ? '팀 회비 수입/예산 수정' : '식비 예산 수정'),
          label: (bWhich === 'ops' ? '2027 중앙예산 (원) · 목간이동 불가' : (bWhich === 'dues' ? '2027 팀 회비 수입/이월 (원) · 팀 회비 전용' : '2027 식비 예산 (원) · 목간이동 불가')),
          type: 'text', value: String(curB), placeholder: bWhich === 'ops' ? '예: 1300000' : (bWhich === 'dues' ? '예: 0' : '예: 3600000'), required: true, saveLabel: '저장',
          save: function (v) {
            var digits = String(v).replace(/[^0-9]/g, '');
            if (!digits) { toast('금액을 숫자로 넣어 주세요'); return; }
            var nv = Number(digits);
            var pr = bWhich === 'ops' ? c.setOperatingBudget(nv) : (bWhich === 'dues' ? c.setTeamDuesBudget(nv) : c.setAnnualBudget(nv));
            pr.then(function (ok) { cloudErr(); if (ok) toast((bWhich === 'ops' ? '중앙예산을 ' : (bWhich === 'dues' ? '팀 회비 수입/예산을 ' : '식비 예산을 ')) + num(nv) + '원으로 바꿨어요'); });
          } });
        break;
      }
      case 'fin-filter': {
        var fsel = el.dataset.f || '';
        UI.finFilter = fsel;
        var fw = document.getElementById('finFilter');
        if (fw) fw.querySelectorAll('.fin-fchip').forEach(function (b) {
          var on = (b.dataset.f || '') === fsel;
          b.classList.toggle('on', on);
          b.setAttribute('aria-pressed', String(on));
        });
        var fl = document.getElementById('finList');
        if (fl) fl.innerHTML = finListHtml();
        break;
      }
      case 'member-kick': {
        if (!cloudOn() || !isLeader()) { toast('팀원 탈퇴 처리는 팀장만 할 수 있어요'); break; }
        var mkUid = el.dataset.uid, mkName = el.dataset.name || '팀원';
        var mkHtml = '<div class="kick-box">' +
            '<div class="kick-ic">' + ICON.trash + '</div>' +
            '<p class="kick-msg"><b>' + esc(mkName) + '</b>님을 팀에서 탈퇴 처리할까요?<br><span>다시 쓰려면 새로 가입·승인이 필요해요.</span></p>' +
            '<div class="sheet-acts"><button class="btn ghost" type="button" id="kickCancel">취소</button><button class="btn kick-go" type="button" id="kickGo">탈퇴 처리</button></div>' +
          '</div>';
        openSheet('팀원 탈퇴 처리', mkHtml, function (body) {
          body.querySelector('#kickCancel').addEventListener('click', closeSheet);
          body.querySelector('#kickGo').addEventListener('click', function () {
            var kb = body.querySelector('#kickGo'); kb.disabled = true;
            c.removeTeamMember(mkUid).then(function (ok) {
              cloudErr(); kb.disabled = false;
              if (ok) { closeSheet(); toast(mkName + ' 님을 팀에서 탈퇴 처리했어요'); }
              else toast((c.S && c.S.error) || '탈퇴 처리에 실패했어요');
            });
          });
        });
        break;
      }
      case 'bi-cat': {
        var bc = el.dataset.c || '식비';
        if (FIN_CATS.indexOf(bc) < 0) break;
        UI.finCat = bc;
        var catWrap = el.closest('#biCats');
        if (catWrap) {
          catWrap.querySelectorAll('.fin-cat').forEach(function (b) {
            var on = b.dataset.c === bc;
            b.classList.toggle('on', on);
            b.setAttribute('aria-pressed', String(on));
          });
        }
        var cNote = document.getElementById('biCatNote');
        if (cNote) cNote.textContent = finCatNoteText(bc);
        break;
      }
      case 'bi-receipt-clear': {
        if (UI.finReceipt && UI.finReceipt.url) { try { URL.revokeObjectURL(UI.finReceipt.url); } catch (e) {} }
        UI.finReceipt = null;
        var rw = document.getElementById('biReceiptWrap');
        if (rw) rw.innerHTML = '';
        var rfi = document.getElementById('biReceipt'); if (rfi) rfi.value = '';
        break;
      }
      case 'bitem-add': {
        if (!cloudOn() || !isExec()) break;
        var bt = (document.getElementById('biTitle') || {}).value || '';
        var ba = (document.getElementById('biAmount') || {}).value || '';
        if (!bt.trim()) { toast('내용을 적어 주세요'); break; }
        var amt = Number(String(ba).replace(/[^0-9]/g, ''));
        if (!amt) { toast('금액을 숫자로 적어 주세요'); break; }
        var bItem = {
          item_date: (document.getElementById('biDate') || {}).value || ymd(today0()),
          category: UI.finCat || '식비',
          title: bt.trim(), amount: amt, memo: (document.getElementById('biMemo') || {}).value || ''
        };
        var rfile = (UI.finReceipt && UI.finReceipt.file) ? UI.finReceipt.file : null;
        var addBtn = el; addBtn.disabled = true;
        (rfile ? c.uploadReceipt(rfile) : Promise.resolve(null)).then(function (path) {
          if (rfile && !path) { cloudErr(); addBtn.disabled = false; return; }
          if (path) bItem.receipt_path = path;
          c.addBudgetItem(bItem).then(function (ok) {
            cloudErr(); addBtn.disabled = false;
            if (!ok) { if (path && c.deleteReceipt) c.deleteReceipt(path); return; }
            if (UI.finReceipt && UI.finReceipt.url) { try { URL.revokeObjectURL(UI.finReceipt.url); } catch (e) {} }
            UI.finReceipt = null;
            toast('지출을 기록했어요' + (path ? ' · 🧾 영수증 첨부' : ''));
            budgetAutoPush(bItem);
          });
        });
        break;
      }
      case 'receipt-view': {
        var rcId = el.dataset.id;
        var rlist = (RC().D.budget || []), rItem = null;
        for (var ri = 0; ri < rlist.length; ri++) if (rlist[ri].id === rcId) rItem = rlist[ri];
        if (!rItem || !rItem.receipt_path) { toast('영수증이 없어요'); break; }
        var rPath = rItem.receipt_path;
        var paintR = function () {
          var url = RC().receiptUrl(rPath);
          if (!url) { toast('영수증을 여는 데 실패했어요 — 잠시 뒤 다시 시도해 주세요'); return; }
          var isPdf = /\.pdf$/i.test(rPath);
          var rhtml;
          if (isPdf) {
            rhtml = '<div class="viewer-pdf"><span class="sh-thumb-ic pdf big">PDF</span>' +
              '<div class="viewer-pdf-name">' + esc(rItem.title || '영수증') + '</div>' +
              '<div class="viewer-pdf-acts"><a class="btn gold block" href="' + esc(url) + '" target="_blank" rel="noopener">PDF 새 탭에서 열기</a></div></div>';
          } else {
            rhtml = '<div class="viewer-scroll" id="viewerScroll"><img class="viewer-img" id="viewerImg" src="' + esc(url) + '" alt="영수증" data-zoom="1" style="width:100%"></div>';
          }
          document.getElementById('viewerTitle').textContent = '🧾 영수증';
          document.getElementById('viewerMeta').textContent = [rItem.item_date || '', rItem.category || '', num(rItem.amount || 0) + '원', rItem.title || ''].filter(Boolean).join(' · ');
          document.getElementById('viewerBody').innerHTML = rhtml;
          var zb = document.getElementById('viewerZoom');
          zb.hidden = isPdf;
          viewZoomIdx = 0; zb.textContent = '확대';
          document.getElementById('sheetViewer').hidden = false;
        };
        if (RC().receiptUrl(rPath)) paintR();
        else {
          toast('영수증을 불러오는 중…');
          RC().prepareReceiptUrl(rPath).then(function (u) {
            if (!u) { toast('영수증을 여는 데 실패했어요 — 잠시 뒤 다시 시도해 주세요'); return; }
            paintR();
          });
        }
        break;
      }
      case 'bitem-del': {
        if (cloudOn() && isExec()) c.deleteBudgetItem(el.dataset.id).then(function (ok) { cloudErr(); if (ok) toast('지출 기록을 삭제했어요'); });
        break;
      }

      /* ── v4.2 가입 승인 (팀장 전용) ── */
      case 'approval-set': {
        if (!cloudOn() || !isLeader()) { toast('가입 승인은 팀장만 할 수 있어요'); break; }
        var apUid = el.dataset.uid, apSt = el.dataset.status, apRole = el.dataset.role || null;
        var apRow = el.closest('.appr-row');
        var apNm = apRow ? ((apRow.querySelector('.appr-who b') || {}).textContent || '팀원') : '팀원';
        el.disabled = true;
        c.setUserApproval(apUid, apSt, apRole).then(function (ok) {
          cloudErr(); el.disabled = false;
          if (!ok) return;
          toast(apSt === 'rejected' ? (apNm + ' 님 가입을 거절했어요') : (apRole === 'exec' ? (apNm + ' 님을 임원으로 승인했어요') : (apNm + ' 님을 팀원으로 승인했어요')));
        });
        break;
      }
      case 'gate-refresh': {
        if (!cloudOn()) break;
        el.disabled = true;
        c.checkApproval().then(function (ok) {
          el.disabled = false;
          if (ok) { toast('승인됐어요 — 환영해요!'); }
          else toast('아직 승인 대기 중이에요');
        });
        break;
      }
      case 'budget-csv': {
        var csvRows = budgetRows();
        var ffCsv = String(UI.finFilter || '');
        var csvTag = ffCsv === 'food' ? '식비' : (ffCsv === 'ops' ? '중앙예산' : (ffCsv === 'dues' ? '팀회비' : '전체'));
        downloadBlob(new Blob(['\uFEFF' + budgetCsvText()], { type: 'text/csv;charset=utf-8' }), '리조이스_' + csvTag + '지출장부_' + ymd(today0()) + '.csv');
        toast(csvRows.length ? (csvTag === '전체' ? '' : csvTag + ' ') + csvRows.length + '건을 CSV로 내려받았어요' : '빈 장부 CSV를 내려받았어요');
        break;
      }
      case 'budget-copy': {
        var tsvText = budgetTsvText();
        if (!tsvText) { toast('복사할 지출 내역이 없어요'); break; }
        var ffCopy = String(UI.finFilter || '');
        var sheetTgt = ffCopy === 'food' ? '식비 시트' : (ffCopy === 'ops' ? '중앙예산 시트' : (ffCopy === 'dues' ? '팀 회비 시트' : '각 시트(필터를 식비/중앙예산/팀 회비로 고르면 해당 시트에만)'));
        copyText(tsvText, sheetTgt + ' 「지출 내역」 A5 칸에 붙여넣기 하세요 (' + budgetRows().length + '건)');
        break;
      }

      /* ── v4.0 회비 입금 체크 ── */
      case 'dues-month': UI.duesMonth = Number(el.dataset.m) || 1; renderFinance(); break;
      /* v4.3: 회비 입금 현황 기본 접힘 → 탭 펼침 · 요약 칩 필터 */
      case 'dues-toggle': UI.duesOpen = !UI.duesOpen; renderFinance(); break;
      case 'dues-filter': UI.duesFilter = el.dataset.f || ''; UI.duesOpen = true; renderFinance(); break;
      /* v4.3: 알림 설정(Web Push) · 새 버전 업데이트 */
      case 'push-toggle': if (el.dataset.on === '1') enablePushOn(); else enablePushOff(); break;
      case 'push-pref': togglePushPref(el.dataset.key); break;
      case 'push-test': sendTestPush(); break;
      case 'apply-update': applyAppUpdate(); break;
      case 'dues-set': {
        if (!cloudOn() || !isExec()) break;
        var dmid = el.dataset.mid, dm = Number(el.dataset.m) || duesMonthSel(), ds = el.dataset.s || '';
        var dmem = null, dms = duesMembers();
        for (var di = 0; di < dms.length; di++) if (dms[di].id === dmid) dmem = dms[di];
        if (!dmem) break;
        var dprev = duesStatusOfId(dmid, dm);
        /* v4.3.5: 누르는 순간 팀 회비 수입·잔액이 먼저 오르고, 저장 실패하면 되돌린다 */
        duesApplyLocal(dmid, dm, ds);
        duesRefreshUi();
        c.setDuesCheck(dmid, dm, ds).then(function (ok) {
          cloudErr();
          if (ok) {
            toast(dmem.display_name + ' · ' + dm + '월 ' + duesStatusLabel(ds));
            duesAutoPush(dmem.sheet_row, dm, ds);
          } else {
            duesApplyLocal(dmid, dm, dprev);
            duesRefreshUi();
          }
        });
        break;
      }
      case 'dues-csv': {
        var dgrid = duesGrid();
        downloadBlob(new Blob(['\uFEFF' + duesCsvText()], { type: 'text/csv;charset=utf-8' }), '리조이스_회비납부체크_' + ymd(today0()) + '.csv');
        toast(dgrid.length ? dgrid.length + '명 × 12개월을 CSV로 내려받았어요' : '회비 명단이 없어요');
        break;
      }
      case 'dues-copy': {
        var dtsv = duesTsvText();
        if (!dtsv) { toast('복사할 명단이 없어요'); break; }
        copyText(dtsv, '시트 「납부 체크」 F6 칸에 붙여넣기 하세요 (' + duesMembers().length + '명 × 12개월)');
        break;
      }
      case 'dues-pull': duesPullFromSheet(); break;
      /* ── v4.3.10 회비 입금 계좌 — 1탭 복사 · 임원 계좌 수정 ── */
      case 'dues-acc-copy': duesAccCopy(el, false); break;
      case 'dues-acc-num-copy': duesAccCopy(el, true); break;
      case 'dues-acc-save': saveDuesAccountForm(); break;
      case 'dues-acc-cancel': { var daDet = document.getElementById('duesAccEdit'); if (daDet) daDet.removeAttribute('open'); break; }

      /* ── 역할 · 내 정보 ── */
      case 'role-toggle': {
        if (!cloudOn() || !isLeader()) { toast('임원 승인·해제는 팀장만 가능해요'); break; }
        var ruid = el.dataset.uid, rnext = el.dataset.next;
        if (ruid === myUid()) { toast('내 팀장 역할은 스스로 바꿀 수 없어요'); break; }
        c.setRole(ruid, rnext).then(function (ok) {
          cloudErr();
          if (ok) {
            UI.rolesOpen = UI.rolesOpen || {};
            UI.rolesOpen[rnext === 'exec' ? 'exec' : 'member'] = true;   /* 옴긴 사람이 보이도록 해당 섹션을 펼쳐 둔다 */
            toast(rnext === 'exec' ? '임원으로 승인했어요' : '팀원으로 바꿨어요');
          }
        });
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
      /* ── v4.3.12 내 이름 직접 수정 (팀원·임원·팀장 공통 · 본인 이름만) ── */
      case 'myname-open': {
        var openPan = document.getElementById('myNameEdit');
        if (!openPan) break;
        var willOpen = openPan.hidden;
        myNamePanelOpen(willOpen);
        if (willOpen) {
          var nInp = document.getElementById('myNameEditInput');
          var curNm = (RC().profile() || {}).display_name || '';
          var nErr = document.getElementById('myNameEditErr');
          if (nErr) { nErr.hidden = true; nErr.textContent = ''; }
          if (nInp) {
            nInp.disabled = false; nInp.value = curNm;
            try { nInp.focus(); nInp.setSelectionRange(curNm.length, curNm.length); } catch (e) {}
          }
        }
        break;
      }
      case 'myname-cancel': {
        myNamePanelOpen(false);
        var cInp = document.getElementById('myNameEditInput');
        if (cInp) { cInp.disabled = false; cInp.value = (RC().profile() || {}).display_name || ''; }
        var cErr = document.getElementById('myNameEditErr');
        if (cErr) { cErr.hidden = true; cErr.textContent = ''; }
        break;
      }
      case 'myname-save': saveMyDisplayName(el); break;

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
      var escZ = document.getElementById('cardZoom'); if (escZ) { escZ.remove(); return; }
      if (!sheetEl.hidden) closeSheet();
      else if (!document.getElementById('sheetViewer').hidden) closeSheetViewer();
      else if (!document.getElementById('cardEditor').hidden) closeCardEditor();
      else if (!document.getElementById('pdfPreview').hidden) closePdfPreview();
      else if (!document.getElementById('player').hidden) closePlayer();
      else if (!document.getElementById('subpage').hidden) closeSub();
    }
    if (e.key === 'Enter' && e.target && e.target.id === 'noticeInput') { e.preventDefault(); addNotice(); }
    if (e.key === 'Enter' && e.target && e.target.id === 'contiInput') { e.preventDefault(); addConti(); }
    if (e.key === 'Enter' && e.target && e.target.id === 'myNameEditInput') { e.preventDefault(); saveMyDisplayName(document.getElementById('myNameSaveBtn')); }
    if (e.key === 'Escape' && e.target && e.target.id === 'myNameEditInput') { myNamePanelOpen(false); }
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey) && e.target && e.target.id === 'memoInput') { e.preventDefault(); addMemo(); }
  });
  document.addEventListener('toggle', function (e) {
    if (e.target && e.target.id === 'orderAcc') UI.orderOpen = !!e.target.open;
    if (e.target && e.target.id === 'finHookAcc') UI.finHookOpen = !!e.target.open;
    if (e.target && e.target.id === 'schCalDet') UI.schedCalOpen = !!e.target.open;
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

      /* ── v4.3.6 월별 연대기 탭 (전체 · 1월~12월) ── */
      case 'sched-tab': {
        UI.schedTab = el.dataset.m || 'all';
        renderSchedule();
        var spg = document.getElementById('subpage');
        if (spg) spg.scrollTop = 0;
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
      case 'quick-share': copyText(SHARE_TEXT, '단톡 공유 문구를 복사했어요'); break;

      /* ── conti date / tools ── */
      case 'conti-sub': {
        /* v4.3.8: 상단 전환 탭 [콘티 목록 | 악보] */
        var csSub = el.dataset.csub === 'sheet' ? 'sheet' : 'list';
        UI.contiView = 'list';
        UI.contiSub = csSub;
        UI.contiDrawer = false; UI.contiDrawerYm = null;
        renderConti();
        window.scrollTo(0, 0);
        break;
      }
      case 'conti-open': {
        var coD = el.dataset.date;
        if (!coD) break;
        UI.contiDate = coD; UI.contiView = 'detail'; UI.cardPage = 0;
        renderConti(); window.scrollTo(0, 0);
        break;
      }
      case 'conti-back': UI.contiView = 'list'; renderConti(); window.scrollTo(0, 0); break;
      case 'conti-drawer-toggle': {
        /* v4.3.3: 📅 버튼 — 드로어 열기/닫기. 열 때마다 오늘 기준 가장 가까운(최근) 콘티 달부터 보여줌 */
        UI.contiDrawer = !UI.contiDrawer;
        if (UI.contiDrawer) UI.contiDrawerYm = null;
        syncContiDrawer();
        break;
      }
      case 'conti-drawer-close': {
        UI.contiDrawer = false;
        syncContiDrawer();
        var csInp = document.getElementById('contiSearch');
        if (csInp && document.activeElement === csInp) csInp.blur();
        break;
      }
      case 'conti-year': {
        /* v4.3.4: 드로어 맨 윗줄 연도 선택 탭 — 그 연도로 목록 필터 + 월 탭·날짜 격자를 그 연도 범위로 (검색어와 AND)
           드로어는 열린 채로 둔다 · 날짜 선택은 초기화 · 월 선택도 그 연도의 가장 최근 달로 */
        UI.contiYear = el.dataset.year || '';
        UI.contiDay = '';
        UI.contiDrawerYm = null;
        UI.contiDrawer = true;
        syncContiDrawer();
        refreshContiList();
        break;
      }
      case 'conti-year-badge-clear': {
        /* v4.3.4: 연도 배지 × → 연도 필터까지 해제 (전체 보기) */
        UI.contiYear = ''; UI.contiDay = '';
        UI.contiDrawer = false; UI.contiDrawerYm = null;
        syncContiDrawer();
        refreshContiList();
        break;
      }
      case 'conti-month': {
        /* v4.3.3: 드로어 안의 월 선택 탭 — 그 달 날짜 격자만 바뀢다 (목록 필터는 날짜를 골라야 적용) */
        UI.contiDrawerYm = el.dataset.ym || '';
        var cdw = document.getElementById('contiDrawer');
        if (cdw) cdw.innerHTML = contiDrawerHtml();
        break;
      }
      case 'conti-day': {
        var cdy = el.dataset.date || '';
        if (!cdy) break;
        UI.contiDay = cdy;              /* v4.3.3: 날짜 선택 → 필터 적용 + 드로어 자동 닫힘 */
        UI.contiYear = cdy.slice(0, 4); /* v4.3.4: 날짜의 연도를 연도 필터로 함께 고정 (연도 + 날짜 AND) */
        UI.contiDrawer = false;
        renderConti();
        break;
      }
      case 'conti-badge-clear': {
        /* v4.3.4: 날짜 배지 × → 날짜만 해제 (연도 필터는 남아 연도 배지로 한 번 더 해제) */
        UI.contiDay = '';
        UI.contiDrawer = false;
        syncContiDrawer();
        refreshContiList();
        break;
      }
      case 'roles-grp-toggle': {
        var rgk = el.dataset.group === 'member' ? 'member' : 'exec';
        UI.rolesOpen = UI.rolesOpen || {};
        UI.rolesOpen[rgk] = !UI.rolesOpen[rgk];
        var rgb = document.getElementById('rolesBox');
        if (rgb) rgb.innerHTML = rolesHtml();
        break;
      }
      case 'conti-filter-reset': {
        UI.contiMonth = ''; UI.contiDay = ''; UI.contiYear = ''; UI.contiQ = ''; UI.contiDrawer = false; UI.contiDrawerYm = null;
        renderConti(); window.scrollTo(0, 0);
        break;
      }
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
      case 'conti-kakao': openKakaoImportSheet(); break;
      case 'conti-refresh': {
        if (!cloudOn()) break;
        if (RC().refresh) RC().refresh().then(function () { cloudErr(); renderConti(); toast('콘티를 새로고침했어요'); });
        break;
      }
      case 'conti-json-share': {
        var jd = getDateKey();
        var jtxt = JSON.stringify(contiExportJson(jd), null, 2);
        var jname = 'REJOICE_콘티_' + jd + '.json';
        if (navigator.canShare && window.File) {
          try {
            var jfile = new File([jtxt], jname, { type: 'application/json' });
            if (navigator.canShare({ files: [jfile] })) { navigator.share({ files: [jfile], title: '콘티 백업 JSON' }).catch(function () {}); break; }
          } catch (e) {}
        }
        downloadBlob(new Blob([jtxt], { type: 'application/json' }), jname);
        toast('콘티 백업 JSON을 저장했어요');
        break;
      }
      case 'card-close': closeCardEditor(); break;
      case 'card-zoom': {
        var cvz = document.getElementById('cardCanvas'); if (!cvz) break;
        var oldZ = document.getElementById('cardZoom'); if (oldZ) { oldZ.remove(); break; }
        var zdiv = document.createElement('div'); zdiv.id = 'cardZoom'; zdiv.className = 'cs-zoom';
        zdiv.innerHTML = '<img src="' + cvz.toDataURL('image/png') + '" alt="송리스트 카드 크게 보기">';
        zdiv.addEventListener('click', function () { zdiv.remove(); });
        document.body.appendChild(zdiv);
        break;
      }
      case 'card-copy-insta': copyText(cardInstaText(getDateKey()), '인스타그램 문구를 복사했어요'); break;
      case 'card-reset': {
        LS.settings.card.showNum = true; LS.settings.card.showKey = true; LS.settings.card.showBpm = true; LS.settings.card.ratio = '4:5';
        lsSet(K.settings, LS.settings);
        renderCardEditor(getDateKey());
        var readyR = (document.fonts && document.fonts.ready) ? document.fonts.ready : Promise.resolve();
        readyR.then(function () { renderCardPreview(); renderThemeThumbs(); });
        toast('상세 설정을 초기화했어요');
        break;
      }
      case 'pdf-close': closePdfPreview(); break;
      case 'pdf-print': {
        var pd = getDateKey();
        document.getElementById('printArea').innerHTML = buildContiPdfPrintHtml(pd);
        window.print();
        break;
      }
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
      case 'pl-loop-on': {
        if (!PL.loopSec) { toast('송폼 구간이 없어요'); break; }
        PL.loop = true; syncPlayerLoopUi(); toast('구간 반복 ON — ' + plLoopLabel());
        break;
      }
      case 'pl-loop-off': { PL.loop = false; syncPlayerLoopUi(); toast('구간 반복 OFF'); break; }
      case 'pl-sec-tab': {
        var ts = el.dataset.sec || '';
        if (!ts) break;
        PL.loopSec = ts;
        syncPlayerLoopUi();
        toast(ts + ' 구간 선택 — 반복은 OFF/ON으로 켜요');
        break;
      }
      case 'open-player': openPlayer(); break;
      case 'open-card': UI.cardPage = 0; openCardSheet(); break;
      case 'open-print': openPrintSheet(); break;
      case 'copy-kakao': copyText(kakaoSummary(getDateKey()), '카톡 요약을 복사했어요'); break;

      /* ── v4.1 전조 컨트롤 바 ── */
      case 'tp-step': {
        var tpSid = el.dataset.id;
        var tpSg = findSong(getDateKey(), tpSid); if (!tpSg) break;
        if (!tpSg.key || !parseKeyExpr(tpSg.key)) { toast('키가 비어 있어요 — 수정에서 키를 먼저 골라 주세요'); break; }
        var tpNext = tpSetOffset(tpSid, tpOffset(tpSid) + Number(el.dataset.d || 0));
        renderConti();
        if (!tpNext) toast('원래 키(' + tpSg.key + ')로 돌아왔어요');
        break;
      }
      case 'tp-pick': {
        var tpBar = el.closest('.tp-bar');
        var tpGrid = tpBar ? tpBar.querySelector('.tp-grid') : null;
        if (tpGrid) { tpGrid.hidden = !tpGrid.hidden; el.setAttribute('aria-expanded', String(!tpGrid.hidden)); }
        break;
      }
      case 'tp-set': {
        var tpSid2 = el.dataset.id;
        var tpSg2 = findSong(getDateKey(), tpSid2); if (!tpSg2) break;
        var tpToks = parseKeyExpr(tpSg2.key); if (!tpToks) break;
        var tpFirst = tpToks.filter(function (t) { return t.note; })[0];
        var tpPc = pcOfNote(el.dataset.k);
        if (!tpFirst || tpPc < 0) break;
        var tpD = ((tpPc - tpFirst.pc) % 12 + 12) % 12; if (tpD > 6) tpD -= 12;
        tpSetOffset(tpSid2, tpD);
        renderConti();
        break;
      }
      case 'tp-reset': {
        var tpSid3 = el.dataset.id;
        var tpSg3 = findSong(getDateKey(), tpSid3); if (!tpSg3) break;
        tpClearOffset(tpSid3);
        renderConti();
        toast('원래 키(' + (tpSg3.key || '—') + ')로 돌아왔어요');
        break;
      }
      case 'tp-save': {
        if (!isExec()) { toast('키 저장은 팀장·임원만 할 수 있어요'); break; }
        if (!cloudOn()) { toast('서버에 연결되면 키를 저장할 수 있어요'); break; }
        var tpSid4 = el.dataset.id;
        var tpSg4 = findSong(getDateKey(), tpSid4); if (!tpSg4) break;
        var tpOff4 = tpOffset(tpSid4);
        var tpNew4 = transposeKey(tpSg4.key, tpOff4);
        if (!tpOff4 || !tpNew4) { toast('먼저 −1 / +1 또는 키 선택으로 전조할 키를 골라 주세요'); break; }
        el.disabled = true;
        RC().updateSongKey(tpSid4, tpNew4).then(function (ok) {
          cloudErr();
          if (!ok) { renderConti(); return; }
          tpRecordSaved(tpSid4, tpSg4.key, tpNew4);
          tpClearOffset(tpSid4);
          renderConti();
          toast(tpNew4 + ' 키로 저장했어요 — 팀원 화면에도 바로 반영돼요');
        });
        break;
      }
      case 'tp-restore': {
        if (!isExec()) { toast('키 변경은 팀장·임원만 할 수 있어요'); break; }
        if (!cloudOn()) break;
        var tpSid5 = el.dataset.id;
        var tpRec = tpSavedFrom()[tpSid5];
        if (!tpRec || !tpRec.from) break;
        el.disabled = true;
        RC().updateSongKey(tpSid5, tpRec.from).then(function (ok) {
          cloudErr();
          if (!ok) { renderConti(); return; }
          tpDropSavedFrom(tpSid5);
          renderConti();
          toast('저장 전 키(' + tpRec.from + ')로 되돌렸어요');
        });
        break;
      }
      case 'tp-code': {
        var tpSg6 = findSong(getDateKey(), el.dataset.id);
        if (tpSg6) {
          var tpEff6 = effKeyOf(tpSg6) || tpSg6.key || '';
          var tpTok6 = parseKeyExpr(tpEff6);
          var tpNote6 = tpTok6 ? tpTok6.filter(function (t) { return t.note; })[0] : null;
          UI.codeKey = tpNote6 ? KEY_NAMES[tpNote6.pc] : '';
        }
        UI.mood = 'all';
        setTab('practice');
        if (window.RejoicePractice) window.RejoicePractice.open('code');
        break;
      }
      case 'code-key': {
        UI.codeKey = el.dataset.k || '';
        if (UI.tab === 'practice' && window.RejoicePractice) window.RejoicePractice.renderCode();
        else renderConti();
        break;
      }

      /* ── songs ── */
      case 'song-open': openSongSheet(getDateKey(), el.dataset.id); break;
      case 'song-add': openSongSheet(getDateKey(), null); break;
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
      case 'pl-back5': plSeekBy(-5); break;
      case 'pl-fwd5': plSeekBy(5); break;
      case 'pl-sec': {
        var pc = playerCurrent(); if (!pc) break;
        PL.loopSec = el.dataset.sec || PL.loopSec;
        var t = pc.sections ? pc.sections[el.dataset.sec] : null;
        syncPlayerLoopUi();
        if (t == null) { toast(isExec() ? '아직 시간이 없어요 — 재생 위치를 맞춘 뒤 「지금 찍기」를 눌러 주세요' : '아직 설정된 구간 시간이 없어요'); break; }
        PL.time = Number(t);
        playerYtCmd('seekTo', [Number(t), true]);
        syncPlayerUi();
        toast(el.dataset.sec + ' ' + fmtSec(t) + '로 이동');
        break;
      }
      case 'pl-mark': plMarkSection(el.dataset.sec); break;
      case 'pl-mark-edit': plEditSectionTime(el.dataset.sec); break;
      case 'pl-mark-del': plDeleteSectionTime(el.dataset.sec); break;
      case 'pl-rate-set': {
        var nr = plApplyRate(el.dataset.rate);
        toast('재생속도 ' + fmtRate(nr));
        break;
      }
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
        if (srow) openSheetGroup(srow, '');
        break;
      }
      case 'sheet-ver': { sheetVerActivate(el.dataset.id, true); break; }
      case 'sheet-dl': { sheetDownload(el.dataset.id, el); break; }
      case 'sheet-dl-current': {
        var curV = SHEET_V.rows[SHEET_V.cur];
        if (curV) sheetDownload(curV.id, el);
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
        checkForUpdate();
        if (swReg && swReg.update) {
          swReg.update().then(function () { toast('최신 버전을 확인했어요'); }, function () { toast('업데이트 확인에 실패했어요'); });
        } else toast('앱을 새로고침하면 최신 버전으로 열려요');
        break;
      }
    }
  });

  /* v4.3.3: 콘티 검색창에 focus → 날짜 드로어 열림 · 드로어 바깥 클릭 → 닫힘 */
  document.addEventListener('focusin', function (e) {
    if (e.target && e.target.id === 'contiSearch' && !UI.contiDrawer && UI.tab === 'conti') {
      UI.contiDrawer = true; UI.contiDrawerYm = null; syncContiDrawer();
    }
  });
  document.addEventListener('click', function (e) {
    if (!UI.contiDrawer) return;
    var t = e.target;
    if (!t || !t.isConnected) return;              /* 같은 클릭으로 다시 그려진 경우(월 탭 등)는 무시 */
    var w = document.getElementById('contiSearchWrap');
    if (w && w.contains(t)) return;
    UI.contiDrawer = false; syncContiDrawer();
  });

  document.addEventListener('input', function (e) {
    var t = e.target;
    if (!t) return;
    if (t.id === 'memoInput') {
      var mc = document.getElementById('memoCount');
      if (mc) mc.textContent = t.value.length + '/1000자';
      var mb = document.getElementById('memoAdd');
      if (mb) mb.disabled = !t.value.trim();
      return;
    }
    if (t.id === 'plSeek') {
      var psv = Number(t.value) || 0;
      var ptNow = document.getElementById('plTimeNow'); if (ptNow) ptNow.textContent = fmtSec(psv);
      return;
    }
    if (t.id === 'plRate') { plApplyRate(t.value); return; }
    if (t.id === 'contiSearch') {
      UI.contiQ = t.value;
      refreshContiList();
      return;
    }
    if (t.id === 'sheetSearch') {
      UI.sheetQ = t.value;
      var sl = document.getElementById('sheetList');
      if (sl) sl.innerHTML = sheetListHtml();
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
    if (t.id === 'plSeek') {
      var sv = Number(t.value) || 0; PL.time = sv; playerYtCmd('seekTo', [sv, true]); syncPlayerUi(); return;
    }
    if (t.dataset && t.dataset.pdfOpt) {
      var popt = t.dataset.pdfOpt, psid = t.dataset.song;
      if (psid) { UI.pdfSongOpts[psid] = UI.pdfSongOpts[psid] || {}; UI.pdfSongOpts[psid][popt] = !!t.checked; }
      else { UI.pdfOpts[popt] = !!t.checked; }
      var prow = t.closest('.cs-ckrow');
      if (prow) { prow.classList.toggle('off', !t.checked); var pem = prow.querySelector('em'); if (pem) pem.textContent = t.checked ? '포함' : '제외됨'; }
      renderPdfPreview(getDateKey());
      return;
    }
    if (t.id === 'plLoopSel') {
      PL.loopSec = t.value;
      var li = document.getElementById('plLoopInfo');
      if (li) li.textContent = PL.loop ? plLoopLabel() : '저장한 송폼 시간 사이를 반복해요';
      return;
    }
    if (t.id === 'contiDate' && t.value) { UI.contiDate = t.value; UI.cardPage = 0; renderConti(); return; }
    if (t.id === 'sheetUrlInput') {
      LS.settings.sheetUrl = t.value.trim(); lsSet(K.settings, LS.settings);
      var ss = document.getElementById('set_sheet'); if (ss) ss.value = t.value.trim();
      return;
    }
    if (t.id === 'biReceipt') {
      var rf = t.files && t.files[0];
      if (!rf) return;
      if (['image/jpeg', 'image/png', 'image/webp', 'application/pdf'].indexOf(rf.type) < 0) {
        toast('영수증은 사진(JPG·PNG·WebP) 또는 PDF만 올릴 수 있어요'); t.value = ''; return;
      }
      if (rf.size > 20 * 1024 * 1024) { toast('영수증 파일은 20MB까지 올릴 수 있어요'); t.value = ''; return; }
      if (UI.finReceipt && UI.finReceipt.url) { try { URL.revokeObjectURL(UI.finReceipt.url); } catch (e) {} }
      UI.finReceipt = { file: rf, name: rf.name || '영수증', type: rf.type, url: (rf.type.indexOf('image/') === 0 ? URL.createObjectURL(rf) : '') };
      var rwrap = document.getElementById('biReceiptWrap');
      if (rwrap) rwrap.innerHTML = finReceiptPreviewHtml();
      return;
    }
    if (t.id === 'backupFile') { importBackupFile(t.files && t.files[0]); return; }
    if (t.dataset && t.dataset.hook) { saveFinanceHookInput(t); return; }   /* v4.3.3: 자동 업로드 URL — change(포커스 아웃·Enter) 때만 DB에 저장 */
    if (t.dataset && t.dataset.setting) { applySetting(t.dataset.setting, t.value.trim()); toast('저장했어요'); }
  });

  /* v4.3.3: ⚡ 자동 업로드 연결 URL 변경/해제 — finance_settings (임원 전용 RLS)에 저장 */
  function saveFinanceHookInput(inp) {
    var kind = inp.dataset.hook;
    var nm = kind === 'food' ? '식비' : (kind === 'central' ? '중앙예산' : '회비');
    var val = String(inp.value || '').trim();
    if (val && !/^https:\/\/script\.google\.com\//i.test(val)) {
      toast('Apps Script 웹 앱 주소(https://script.google.com/…/exec)를 넣어 주세요');
      return;
    }
    if (!cloudOn() || !isExec() || !RC().setFinanceHook) { toast('자동 연결은 팀장·임원 로그인 후 바꿀 수 있어요'); return; }
    RC().setFinanceHook(kind, val).then(function (ok) {
      if (ok) {
        LS.settings[kind === 'food' ? 'budgetHook' : (kind === 'central' ? 'budgetOpsHook' : 'duesHook')] = val;
        lsSet(K.settings, LS.settings);
        toast(val ? nm + ' 시트 자동 연결을 저장했어요' : nm + ' 시트 자동 연결을 해제했어요');
      } else {
        cloudErr();
        if (window.RejoiceCloud && RejoiceCloud.S && RejoiceCloud.S.error) { toast(RejoiceCloud.S.error); RejoiceCloud.clearError(); }
      }
      renderFinance();
    });
  }

  function applySetting(key, val) {
    if (val && !/^https?:\/\//i.test(val)) { toast('https://로 시작하는 주소를 넣어 주세요'); return; }
    if (key === 'sheet') LS.settings.sheetUrl = val;
    if (key === 'budgetHook' || key === 'budgetOpsHook' || key === 'duesHook') LS.settings[key] = val;   /* v4.3.3: 자동 연결 URL 원본은 DB(finance_settings) — 옛 로컬 값만 맞춰 둠 */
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
  /* ───────────── v4.3: 새 버전 감지 배너 · 자동 재동기화 · 당겨서 새로고침 ───────────── */
  var UPDATE_STATE = { checking: false, ready: false, version: '' };
  var lastAutoSync = Date.now();
  var hadSWController = ('serviceWorker' in navigator) && !!navigator.serviceWorker.controller;

  function cmpVer(a, b) {
    var pa = String(a || '0').split('.').map(function (x) { return parseInt(x, 10) || 0; });
    var pb = String(b || '0').split('.').map(function (x) { return parseInt(x, 10) || 0; });
    for (var i = 0; i < Math.max(pa.length, pb.length); i++) {
      var d = (pa[i] || 0) - (pb[i] || 0);
      if (d) return d > 0 ? 1 : -1;
    }
    return 0;
  }
  function showUpdateBar(ver) {
    UPDATE_STATE.ready = true;
    if (ver) UPDATE_STATE.version = ver;
    var bar = document.getElementById('updateBar');
    if (!bar) return;
    var t = bar.querySelector('.ub-txt');
    if (t) t.textContent = '새 버전이 나왔어요' + (UPDATE_STATE.version ? ' · v' + UPDATE_STATE.version : '');
    bar.hidden = false;
  }
  function checkForUpdate() {
    if (UPDATE_STATE.checking) return;
    UPDATE_STATE.checking = true;
    fetch('./version.json?t=' + Date.now(), { cache: 'no-store' }).then(function (r) {
      return r.ok ? r.json() : null;
    }).then(function (j) {
      UPDATE_STATE.checking = false;
      if (j && j.version && cmpVer(j.version, APP_VERSION) > 0) showUpdateBar(j.version);
    }).catch(function () { UPDATE_STATE.checking = false; });
  }
  function applyAppUpdate() {
    toast('새 버전으로 업데이트하는 중…');
    window.__applyingUpdate = true;
    try {
      if (navigator.serviceWorker && navigator.serviceWorker.controller) {
        navigator.serviceWorker.controller.postMessage({ type: 'SKIP_WAITING' });
      }
    } catch (e) {}
    if (swReg && swReg.waiting) { try { swReg.waiting.postMessage({ type: 'SKIP_WAITING' }); } catch (e) {} }
    setTimeout(function () { location.reload(); }, 500);
  }

  /* 앱으로 돌아오면(백그라운드 복귀·페이지 복원·포커스·온라인) 최소 10초 쿨다운 후 자동 재동기화 */
  function softRefresh(reason) {
    var now = Date.now();
    if (now - lastAutoSync < 10000) return false;
    lastAutoSync = now;
    var c = RC();
    if (c && c.isLoggedIn && c.isLoggedIn()) {
      if (c.reconnectRealtime) { try { c.reconnectRealtime(); } catch (e) {} }
      if (!c.isApproved || c.isApproved()) { try { c.refresh(true); } catch (e) {} }
    }
    checkForUpdate();
    if (swReg && swReg.update) { try { swReg.update().catch(function () {}); } catch (e) {} }
    return true;
  }
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible') softRefresh('visibility');
  });
  window.addEventListener('pageshow', function (e) { if (e && e.persisted) softRefresh('pageshow'); });
  window.addEventListener('focus', function () { softRefresh('focus'); });
  window.addEventListener('online', function () { softRefresh('online'); });

  /* 모바일 Pull-to-Refresh — 각 탭 맨 위에서만, 입력칸·모달·연습실(탭 템포/드럼 패드)에서는 동작하지 않음 */
  var PTR = { on: false, startY: 0, dist: 0, busy: false };
  var PTR_THRESHOLD = 60;
  function ptrSet(mode) {
    var el = document.getElementById('ptr');
    if (!el) return;
    el.className = 'ptr' + (mode ? ' ' + mode : '');
    el.hidden = !mode;
    var t = el.querySelector('.ptr-txt');
    if (t) t.textContent = mode === 'ready' ? '놓으면 새로고침' : (mode === 'loading' ? '새로고침 중…' : (mode === 'done' ? '새로고침 완료' : '당겨서 새로고침'));
    if (mode === 'pull' || mode === 'ready') el.style.transform = 'translateY(' + Math.min(PTR.dist, 96) + 'px)';
    else el.style.transform = '';
  }
  function ptrBlocked(target) {
    if (UI.tab === 'practice') return true;
    var pl = document.getElementById('player'); if (pl && !pl.hidden) return true;
    var sp = document.getElementById('subpage'); if (sp && !sp.hidden) return true;
    var sh = document.getElementById('sheet'); if (sh && !sh.hidden) return true;
    var el = target;
    while (el && el !== document.body) {
      var tag = el.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || el.isContentEditable) return true;
      if (el.classList && (el.classList.contains('tap-pad') || el.classList.contains('drum-pad') || el.classList.contains('mono-key') || el.classList.contains('kchips'))) return true;
      el = el.parentElement;
    }
    return false;
  }
  window.addEventListener('touchstart', function (e) {
    if (PTR.busy || !e.touches || e.touches.length !== 1) return;
    if ((window.scrollY || window.pageYOffset || 0) > 0) return;
    if (ptrBlocked(e.target)) return;
    PTR.on = true; PTR.startY = e.touches[0].clientY; PTR.dist = 0;
  }, { passive: true });
  window.addEventListener('touchmove', function (e) {
    if (!PTR.on || PTR.busy) return;
    if (!e.touches || e.touches.length !== 1) { PTR.on = false; ptrSet(''); return; }
    var dy = e.touches[0].clientY - PTR.startY;
    if (dy <= 0 || (window.scrollY || 0) > 0) { PTR.dist = 0; if (dy <= 0) return; PTR.on = false; ptrSet(''); return; }
    PTR.dist = Math.min(Math.round(dy * 0.55), 110);
    if (PTR.dist > 8) {
      if (e.cancelable) e.preventDefault();
      ptrSet(PTR.dist >= PTR_THRESHOLD ? 'ready' : 'pull');
    }
  }, { passive: false });
  function ptrEnd() {
    if (!PTR.on) return;
    PTR.on = false;
    var d = PTR.dist; PTR.dist = 0;
    if (d >= PTR_THRESHOLD) ptrFire(); else ptrSet('');
  }
  window.addEventListener('touchend', ptrEnd, { passive: true });
  window.addEventListener('touchcancel', function () { PTR.on = false; PTR.dist = 0; if (!PTR.busy) ptrSet(''); }, { passive: true });
  function ptrFire() {
    PTR.busy = true;
    ptrSet('loading');
    lastAutoSync = Date.now();
    var jobs = [];
    var c = RC();
    if (c && c.isLoggedIn && c.isLoggedIn() && (!c.isApproved || c.isApproved())) {
      if (c.reconnectRealtime) { try { c.reconnectRealtime(); } catch (e) {} }
      try { jobs.push(Promise.resolve(c.refresh(true)).catch(function () {})); } catch (e) {}
    }
    if (swReg && swReg.update) { try { jobs.push(swReg.update().catch(function () {})); } catch (e) {} }
    checkForUpdate();
    var done = false;
    function finish() {
      if (done) return;
      done = true;
      PTR.busy = false;
      ptrSet('done');
      setTimeout(function () { ptrSet(''); }, 700);
    }
    Promise.all(jobs).then(finish).catch(finish);
    setTimeout(finish, 5000);
  }

  /* 알림 탭 딥링크(?tab=conti&date=2027-01-15) · 서비스워커 알림 클릭 메시지 */
  function applyDeepLink() {
    try {
      var q = new URLSearchParams(location.search);
      var d = q.get('date');
      if (d && /^\d{4}-\d{2}-\d{2}$/.test(d)) UI.contiDate = d;
      var t = q.get('tab');
      if (t === 'library') { openLibrary(); return; }
      if (t && ['home', 'conti', 'practice', 'prayer', 'finance', 'ops', 'library'].indexOf(t) >= 0) {
        if (t === 'finance' && !isExec()) t = 'home';
        setTab(t);
      }
    } catch (e) {}
  }
  if ('serviceWorker' in navigator && navigator.serviceWorker.addEventListener) {
    navigator.serviceWorker.addEventListener('message', function (e) {
      var d = e.data || {};
      if (d.type === 'rejoice-navigate') {
        var t = d.tab || 'home';
        if (t === 'finance' && !isExec()) t = 'home';
        if (d.date && /^\d{4}-\d{2}-\d{2}$/.test(d.date)) UI.contiDate = d.date;
        setTab(t);
      }
    });
  }

  window.addEventListener('resize', syncTopbarH);
  window.addEventListener('orientationchange', function () { setTimeout(syncTopbarH, 120); });
  if (document.fonts && document.fonts.ready && document.fonts.ready.then) {
    document.fonts.ready.then(syncTopbarH, function () {});
  }
  window.addEventListener('load', function () {
    syncTopbarH();
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('./sw.js').then(function (reg) {
        swReg = reg;
        try {
          if (reg.addEventListener) {
            reg.addEventListener('updatefound', function () {
              var nw = reg.installing;
              if (!nw) return;
              nw.addEventListener('statechange', function () {
                if (nw.state === 'installed' && navigator.serviceWorker.controller) checkForUpdate();
              });
            });
          }
        } catch (e) {}
        refreshPushState(true);
        checkForUpdate();
      }).catch(function () {});
      navigator.serviceWorker.addEventListener('controllerchange', function () {
        if (window.__applyingUpdate) { location.reload(); return; }
        if (!hadSWController) { hadSWController = true; return; }
        checkForUpdate();
        showUpdateBar(UPDATE_STATE.version || '');
      });
    }
  });

  /* ───────────────────────── export for practice.js ───────────────────────── */
  window.RejoiceApp = {
    version: APP_VERSION,
    parseKakaoConti: parseKakaoConti, fridayDates: fridayDates, contiExportJson: contiExportJson,
    toast: toast, copyText: copyText, openSheet: openSheet, closeSheet: closeSheet, fieldSheet: fieldSheet,
    esc: esc, lsGet: lsGet, lsSet: lsSet, K: K, ytId: ytId, fmtSec: fmtSec, fmtMD: fmtMD, nextFridayStr: nextFridayStr,
    parseOrderMember: parseOrderMember, calOrderBlockHtml: calOrderBlockHtml,
    getContiDate: getDateKey,
    renderCodeHtml: orderCodeHtml,
    getMood: function () { return UI.mood; },
    transposeKey: transposeKey, capoRecommend: capoRecommend, songFormOf: songFormOf, effKeyOf: effKeyOf,
    formChipsHtml: formChipsHtml, tpOffset: tpOffset,
    ui: UI
  };

  /* ───────────────────────── boot ───────────────────────── */
  function cloudChanged() {
    var c = RC();
    renderAuthBar();
    if (gateStatus()) { renderApprovalGate(); syncTabbar(); return; }
    renderApprovalGate();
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
    if (UI.tab === 'finance' && !isExec()) setTab('home');
    if (UI.subPage === 'schedule' && !document.getElementById('subpage').hidden) renderSchedule();
  }

  renderAuthBar();
  renderPreviewBar();
  syncTopbarH();
  syncTabbar();
  renderHome();
  renderConti();
  renderPrayer();
  renderLibrary();
  renderOps();
  setTab('home');
  applyDeepLink();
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
