/* REJOICE 찬양팀 2027 — cloud.js v4.2
   Supabase Auth(이메일+비밀번호) · profiles(role: leader/exec/member) · RLS 기반 데이터 · Realtime 실시간 동기화
   v3.3: team_notices(실시간 팀 공지 — 읽기 authenticated 전원 · 쓰기 leader/exec)
   v3.5: calendar_events(임원/팀원 분리 달력 — member는 scope='member'만 조회 · exec/leader는 member+exec · 쓰기는 exec/leader만)
   v3.6: 팀원 화면 미리보기 — realIsExec/realIsLeader(실제 DB 권한) vs isExec/isLeader(화면 권한 · 미리보기 중 false)
         previewAsMember는 sessionStorage('rejoice.v3.previewMember')에만 저장 · DB RLS·서버 권한은 전혀 바꾸지 않음
   v3.7: sheet_music(악보 전용 자료실 — SELECT authenticated · CUD is_exec()) · Storage 버킷 sheet-music(비공개 · 서명 URL 3600s)
         conti_songs + capo · ment · sheet_id / worship_contis + subtitle · emphasis · service_tag · 콘티 생성·수정·복제·삭제·곡 순서
   v4.0: dues_members / dues_checks(회비 입금 체크 — exec만 SELECT·CUD · 팀원은 SECURITY DEFINER get_my_dues()로 본인 12개월만)
         전용 Realtime 채널 rejoice-v3-dues (실제 임원만 구독)
   v4.1: updateSongKey(전조한 키를 conti_songs.song_key에 저장 — exec만 · 실시간 반영)
   v4.2: 가입 승인(profiles.approval_status · pending/approved/rejected · is_approved RLS · set_user_approval RPC · 승인 전 데이터 로드/구독 차단)
         회계 탭 — finance_settings(연 예산) · budget_items.receipt_path + 비공개 Storage 버킷 receipts(서명 URL 3600s · exec만) · 영수증 업로드/삭제
         practice_checks 호출 제거
   v4.3.10: 회비 입금 계좌 — 전용 테이블 dues_account_info (SELECT is_approved() · CUD is_exec())
         finance_settings(임원 전용 웹훅 URL)와 분리 · 공개 JS에 계좌번호를 쓰지 않는다 · loadDuesAccount/setDuesAccount
   v4.3.12: 내 이름 직접 수정 — public.update_my_display_name(new_name) SECURITY DEFINER RPC (본인 display_name 만 · 20자/공백/제어문자 검증)
         updateMyDisplayName — 성공 시 S.profile·D.profiles 즉시 갱신 + notify() · 내 회비(get_my_dues) 이름 매칭 재조회 */
(function () {
  'use strict';

  var cfg = window.REJOICE_SUPABASE || {};
  var client = null;
  var configured = !!(cfg.url && cfg.anonKey && window.supabase && window.supabase.createClient);

  var S = {
    configured: configured,
    client: client,
    session: null,
    user: null,
    profile: null,
    role: 'guest',        /* 'guest' | 'member' | 'exec' | 'leader' */
    approval: 'approved', /* v4.2: profiles.approval_status — 'pending' | 'approved' | 'rejected' (pending/rejected는 데이터 접근 차단) */
    ready: false,         /* 첫 데이터 로드 완료 여부 */
    loading: false,
    error: null,
    reconnects: 0,
    lastSyncAt: 0,
    prayerMonth: null,
    online: navigator.onLine !== false
  };

  var D = {
    contis: {},            /* date -> row */
    songs: {},             /* date -> [row] (sort_order asc) */
    comments: {},          /* date -> [row] (created_at asc) */
    profiles: [],          /* exec: 전체 / member: 본인만 */
    execDocs: [],          /* exec_notes (exec only) */
    budget: [],            /* budget_items (exec only) — v4.2: receipt_path 포함 */
    finance: { annual_budget: 3600000, operating_budget: 1300000, team_dues_budget: 0, food_webhook_url: '', central_webhook_url: '', dues_webhook_url: '', updated_at: null }, /* v4.2: finance_settings 싱글턴 (연 예산) · v4.3.1: 식비/운영비 주머니 분리 · v4.3.2: team_dues_budget (팀 회비 수입/이월) · v4.3.3: 시트 3종 웹훅 URL (임원 전용 RLS · member에는 절대 내려오지 않음) */
    prayers: [],           /* 현재 prayerMonth 공개 기도제목 */
    prayerAmens: [],       /* [{prayer_id,user_id}] 현재 prayerMonth */
    execPrayers: [],       /* prayer_exec_notes: exec는 전체 / member는 본인 것만 */
    notices: [],           /* team_notices: 팀 전체 실시간 공지 (고정·최신순 정렬은 notices()에서) */
    events: [],            /* calendar_events (v3.5): member는 scope='member'만 · exec는 member+exec 전부 */
    sheets: [],            /* sheet_music (v3.7): 악보 자료실 — 로그인한 팀원 전원 열람 */
    dues: { members: [], checks: [] },   /* v4.0: dues_members + dues_checks (실제 임원만) */
    myDues: { loaded: false, matched: false, months: ['', '', '', '', '', '', '', '', '', '', '', ''], paid_count: 0 }, /* v4.0: get_my_dues() 본인 것만 */
    duesAccount: { loaded: false, bank: '', account_number: '', holder: '', note: '', updated_at: null }   /* v4.3.10: dues_account_info (승인 팀원 SELECT · 임원 CUD) */
  };

  /* v3.7: 비공개 버킷 sheet-music 서명 URL 캐시 (path -> { url, exp }) — 1시간 유효 · 만료 10분 전 재발급 */
  var SHEET_BUCKET = 'sheet-music';
  var SHEET_MAX = 20 * 1024 * 1024;
  var SHEET_EXTS = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp', 'application/pdf': 'pdf' };
  var sheetUrlMap = {};
  var sheetUrlSeq = 0;
  var sheetUrlBusy = false;

  /* v4.2: 비공개 버킷 receipts 영수증 서명 URL 캐시 (path -> { url, exp }) — 1시간 유효 */
  var RECEIPT_BUCKET = 'receipts';
  var RECEIPT_MAX = 20 * 1024 * 1024;
  var RECEIPT_EXTS = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp', 'application/pdf': 'pdf' };
  var receiptUrlMap = {};

  var listeners = [];
  function onChange(fn) { if (typeof fn === 'function') listeners.push(fn); }
  function notify() {
    for (var i = 0; i < listeners.length; i++) {
      try { listeners[i](); } catch (e) {}
    }
  }

  /* ───────────── helpers ───────────── */
  function uid2() { return 's' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
  function parseMemo(memo) {
    if (memo) {
      try {
        var o = JSON.parse(memo);
        if (o && typeof o === 'object' && Array.isArray(o.order)) return { order: o.order, note: o.note || '' };
      } catch (e) {}
    }
    return { order: null, note: memo || '' };
  }
  function buildMemo(order, note) {
    return JSON.stringify({ order: order || [], note: note || '' });
  }

  function role() { return S.role; }
  function isLoggedIn() { return !!S.user; }

  /* ── v3.6 실제 권한 vs 화면 미리보기 ──
     realIsExec/realIsLeader = 진짜 DB 권한(profiles.role) — 미리보기 스위치 노출·데이터 로드에만 사용.
     isExec/isLeader = 화면 권한 — 팀원 화면 미리보기(previewAsMember) 중엔 false → UI·동작 모두 팀원 시점.
     DB RLS·서버 권한은 건드리지 않으므로 미리보기 중에도 실제 권한·데이터 보안은 그대로다. */
  var PREVIEW_KEY = 'rejoice.v3.previewMember';
  var previewAsMember = false;
  try { previewAsMember = sessionStorage.getItem(PREVIEW_KEY) === '1'; } catch (e) {}
  function normalizeApproval(a) { return (a === 'pending' || a === 'rejected') ? a : 'approved'; }
  function approvalStatus() { return S.approval || 'approved'; }
  function isApproved() { return S.approval === 'approved'; }
  function realIsLeader() { return isApproved() && S.role === 'leader'; }
  function realIsExec() { return isApproved() && (S.role === 'leader' || S.role === 'exec'); }   /* 팀장은 모든 임원 권한 자동 포함 */
  function isPreview() { return previewAsMember && realIsExec(); }
  function clearPreview() {
    previewAsMember = false;
    try { sessionStorage.removeItem(PREVIEW_KEY); } catch (e) {}
  }
  function setPreview(on) {
    if (!realIsExec()) return false;
    previewAsMember = !!on;
    try { if (previewAsMember) sessionStorage.setItem(PREVIEW_KEY, '1'); else sessionStorage.removeItem(PREVIEW_KEY); } catch (e) {}
    notify();
    return true;
  }
  function isLeader() { return !isPreview() && realIsLeader(); }
  function isExec() { return !isPreview() && realIsExec(); }
  function normalizeRole(r) { return r === 'leader' ? 'leader' : (r === 'exec' ? 'exec' : 'member'); }
  function profile() { return S.profile; }
  function displayName() {
    if (S.profile && S.profile.display_name) return S.profile.display_name;
    if (S.user && S.user.email) return String(S.user.email).split('@')[0];
    return '';
  }
  function authorLabel() {
    var p = S.profile || {};
    var n = p.display_name || displayName();
    return p.part ? n + ' · ' + p.part : n;
  }

  /* ───────────── data accessors (동기) ───────────── */
  function contiDates() {
    return Object.keys(D.contis).sort();
  }
  function contiRow(date) { return D.contis[date] || null; }
  function contiFor(date) {
    var row = D.contis[date];
    if (!row) return null;
    var m = parseMemo(row.memo);
    return { row: row, order: m.order, note: m.note, title: row.title || '주일예배', team_name: row.team_name || 'REJOICE 찬양팀',
      subtitle: row.subtitle || '', emphasis: row.emphasis || '', service_tag: row.service_tag || '금요모임' };
  }
  function songsFor(date) {
    var rows = D.songs[date] || [];
    return rows.map(function (r) {
      var mk = (r.markers && typeof r.markers === 'object') ? r.markers : {};
      return {
        id: r.id, title: r.title || '', key: r.song_key || '', bpm: r.bpm || '',
        capo: (r.capo != null ? (Number(r.capo) || 0) : 0),
        ment: r.ment || '',
        sheet_id: r.sheet_id || '',
        form: Array.isArray(r.song_form) ? r.song_form.slice() : [],
        sections: (mk.sections && typeof mk.sections === 'object') ? mk.sections : {},
        yt: r.youtube_url || '', memo: r.note || '',
        sort_order: r.sort_order || 0
      };
    });
  }

  /* ── v3.7 악보 자료실 (sheet_music) ── */
  function sheets() {
    return (D.sheets || []).slice().sort(function (a, b) { return String(b.created_at || '').localeCompare(String(a.created_at || '')); });
  }
  function sheetById(id) {
    var list = D.sheets || [];
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }
  function sheetUrl(path) {
    if (!path) return '';
    var u = sheetUrlMap[path];
    return (u && u.url && u.exp > Date.now()) ? u.url : '';
  }
  async function resolveSheetUrls(force, silent) {
    if (!client || !S.user) return false;
    if (sheetUrlBusy && !force) return false;
    var now = Date.now();
    var need = (D.sheets || []).filter(function (r) {
      if (!r.file_path || r.file_type === 'link') return false;
      var u = sheetUrlMap[r.file_path];
      if (u && u.exp > now + 600000) return false;
      return true;
    });
    if (!need.length) return false;
    sheetUrlBusy = true;
    var seq = ++sheetUrlSeq;
    var changed = false;
    try {
      var res = await Promise.all(need.map(function (r) {
        return client.storage.from(SHEET_BUCKET).createSignedUrl(r.file_path, 3600).then(function (x) {
          return { path: r.file_path, x: x };
        }, function (e) { return { path: r.file_path, x: { error: e } }; });
      }));
      if (seq !== sheetUrlSeq) return false;
      res.forEach(function (it) {
        if (it.x && it.x.data && it.x.data.signedUrl) {
          sheetUrlMap[it.path] = { url: it.x.data.signedUrl, exp: Date.now() + 3600 * 1000 };
          changed = true;
        } else {
          /* 파일이 없거나 발급 실패 — 5분간은 다시 부르지 않는다 */
          sheetUrlMap[it.path] = { url: '', exp: Date.now() + 300000 };
        }
      });
    } catch (e) {
      /* 네트워크 오류 — 다음 렌더에서 다시 시도 */
    } finally {
      sheetUrlBusy = false;
    }
    if (changed && !silent) notify();
    return changed;
  }
  async function prepareSheetUrl(path, force) {
    if (!path) return '';
    if (force) delete sheetUrlMap[path];
    if (sheetUrl(path)) return sheetUrl(path);
    await resolveSheetUrls(true, true);
    return sheetUrl(path);
  }
  function sheetErr(e) {
    var m = (e && e.message) ? e.message : String(e);
    if ((e && (e.code === '42501' || e.code === 'PGRST301')) || /row-level security|permission denied/i.test(m)) {
      return '악보는 팀장·임원만 올리고 지울 수 있어요';
    }
    if (/mime type/i.test(m) && /not supported/i.test(m)) return '이미지(JPG·PNG·WebP) 또는 PDF만 올릴 수 있어요';
    if (/exceeded the maximum allowed size|too large|Payload too large/i.test(m)) return '파일은 20MB까지 올릴 수 있어요';
    if (/Bucket not found/i.test(m)) return '악보 저장소를 찾을 수 없어요 — 관리자에게 알려 주세요';
    if (/Failed to fetch|NetworkError/i.test(m)) return '인터넷 연결을 확인해 주세요';
    return '오류: ' + m;
  }
  function sheetGuard() {
    if (!S.user) { setErr('로그인 후 이용할 수 있어요'); return false; }
    if (!isExec()) { setErr('악보는 팀장·임원만 올리고 지울 수 있어요'); return false; }
    return true;
  }
  function sheetUuid() {
    try { if (window.crypto && crypto.randomUUID) return crypto.randomUUID(); } catch (e) {}
    var s = '';
    for (var i = 0; i < 32; i++) s += Math.floor(Math.random() * 16).toString(16);
    return s;
  }
  async function uploadSheet(file, meta) {
    if (!sheetGuard()) return null;
    if (!file) { setErr('올릴 파일을 골라 주세요'); return null; }
    var ext = SHEET_EXTS[file.type];
    if (!ext) { setErr('이미지(JPG·PNG·WebP) 또는 PDF만 올릴 수 있어요'); return null; }
    if (file.size > SHEET_MAX) { setErr('파일은 20MB까지 올릴 수 있어요'); return null; }
    var title = String((meta && meta.title) || '').trim();
    if (!title) { setErr('곡명을 적어 주세요'); return null; }
    if (title.length > 120) { setErr('곡명은 120자까지 쓸 수 있어요'); return null; }
    var key = String((meta && meta.song_key) || '').trim().slice(0, 12);
    var note = String((meta && meta.note) || '').trim().slice(0, 120);
    var path = sheetUuid() + '.' + ext;   /* 예측 불가능한 UUID 파일명 */
    var up = await client.storage.from(SHEET_BUCKET).upload(path, file, { contentType: file.type, upsert: false, cacheControl: '3600' });
    if (up.error) { setErr(sheetErr(up.error)); return null; }
    var row = {
      title: title, song_key: key, note: note, file_path: path, file_url: '',
      file_type: (ext === 'pdf' ? 'pdf' : 'image'),
      file_name: String((file.name || ('sheet.' + ext))).slice(0, 120),
      uploaded_by: S.user.id, author_name: authorLabel()
    };
    var ins = await client.from('sheet_music').insert(row).select();
    if (ins.error) {
      try { await client.storage.from(SHEET_BUCKET).remove([path]); } catch (e) {}
      setErr(sheetErr(ins.error)); return null;
    }
    await loadAll(); notify();
    return (ins.data && ins.data[0]) || true;
  }
  async function addSheetLink(meta) {
    if (!sheetGuard()) return null;
    var title = String((meta && meta.title) || '').trim();
    if (!title) { setErr('곡명을 적어 주세요'); return null; }
    if (title.length > 120) { setErr('곡명은 120자까지 쓸 수 있어요'); return null; }
    var url = String((meta && meta.file_url) || '').trim();
    if (!/^https?:\/\//i.test(url)) { setErr('https://로 시작하는 링크를 넣어 주세요'); return null; }
    var row = {
      title: title, song_key: String((meta && meta.song_key) || '').trim().slice(0, 12),
      note: String((meta && meta.note) || '').trim().slice(0, 120),
      file_path: '', file_url: url, file_type: 'link', file_name: '',
      uploaded_by: S.user.id, author_name: authorLabel()
    };
    var ins = await client.from('sheet_music').insert(row).select();
    if (ins.error) { setErr(sheetErr(ins.error)); return null; }
    await loadAll(); notify();
    return (ins.data && ins.data[0]) || true;
  }
  async function deleteSheet(id) {
    if (!sheetGuard()) return false;
    var cur = sheetById(id);
    if (!cur) { setErr('악보를 찾을 수 없어요. 새로고침해 주세요'); return false; }
    if (cur.file_path) {
      var rm = await client.storage.from(SHEET_BUCKET).remove([cur.file_path]);
      if (rm.error) { setErr(sheetErr(rm.error)); return false; }
      delete sheetUrlMap[cur.file_path];
    }
    var r = await client.from('sheet_music').delete().eq('id', id);
    if (r.error) { setErr(sheetErr(r.error)); return false; }
    /* 행이 지워진 뒤 loadAll 이 끝나기 전에도 목록·썸네일이 남은 파일을 다시 요청하지 않도록 즉시 제거 */
    D.sheets = (D.sheets || []).filter(function (x) { return x.id !== id; });
    await loadAll(); notify();
    return true;
  }
  function commentsFor(date) {
    var rows = D.comments[date] || [];
    return rows.map(function (r) {
      return { id: r.id, text: r.body, at: r.created_at ? Date.parse(r.created_at) : 0, user_id: r.user_id, author_name: r.author_name || '팀원' };
    });
  }
  /* 팀 공지: 고정(is_pinned) 상단 → 최신순(created_at desc) */
  function notices() {
    return (D.notices || []).slice().sort(function (a, b) {
      return ((b.is_pinned ? 1 : 0) - (a.is_pinned ? 1 : 0)) ||
        String(b.created_at || '').localeCompare(String(a.created_at || '')) ||
        ((b.sort_order || 0) - (a.sort_order || 0));
    });
  }

  /* 달력 일정 (calendar_events · v3.5): 날짜순 → 팀원 일정 먼저 → 임원 전용 */
  function events() {
    return (D.events || []).slice().sort(function (a, b) {
      return String(a.event_date).localeCompare(String(b.event_date)) ||
        ((a.scope === 'exec' ? 1 : 0) - (b.scope === 'exec' ? 1 : 0)) ||
        String(a.created_at || '').localeCompare(String(b.created_at || ''));
    });
  }
  function eventsFor(date) {
    return events().filter(function (e) { return e.event_date === date; });
  }
  function eventById(id) {
    var list = D.events || [];
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }

  /* 실시간 동기화 시작 시각 */
  function lastSync() { return S.lastSyncAt; }

  /* ───────────── data loading ───────────── */
  function clearData() {
    D.contis = {}; D.songs = {}; D.comments = {};
    D.profiles = []; D.execDocs = []; D.budget = []; D.finance = { annual_budget: 3600000, operating_budget: 1300000, team_dues_budget: 0, food_webhook_url: '', central_webhook_url: '', dues_webhook_url: '', updated_at: null };
    D.prayers = []; D.prayerAmens = []; D.execPrayers = [];
    D.notices = []; D.events = []; D.sheets = [];
    D.dues = { members: [], checks: [] };
    D.myDues = { loaded: false, matched: false, months: ['', '', '', '', '', '', '', '', '', '', '', ''], paid_count: 0 };
    D.duesAccount = { loaded: false, bank: '', account_number: '', holder: '', note: '', updated_at: null };
    D.pushSubs = [];
    sheetUrlMap = {}; receiptUrlMap = {};
  }

  function groupSongs(rows) {
    var out = {};
    (rows || []).forEach(function (r) {
      if (!out[r.conti_id]) out[r.conti_id] = [];
      out[r.conti_id].push(r);
    });
    Object.keys(out).forEach(function (k) {
      out[k].sort(function (a, b) { return (a.sort_order || 0) - (b.sort_order || 0) || String(a.id).localeCompare(String(b.id)); });
    });
    return out;
  }
  function groupComments(rows) {
    var out = {};
    (rows || []).forEach(function (r) {
      if (!out[r.conti_id]) out[r.conti_id] = [];
      out[r.conti_id].push(r);
    });
    Object.keys(out).forEach(function (k) {
      out[k].sort(function (a, b) { return String(a.created_at).localeCompare(String(b.created_at)); });
    });
    return out;
  }

  var allSeq = 0;
  async function loadAll() {
    if (!client || !S.user) return;
    var mySeq = ++allSeq;
    S.loading = true; S.error = null;
    try {
      var uid = S.user.id;
      var jobs = [
        client.from('profiles').select('*'),
        client.from('worship_contis').select('*').order('service_date', { ascending: true }),
        client.from('conti_songs').select('*'),
        client.from('conti_comments').select('*'),
        client.from('team_notices').select('*'),
        client.from('calendar_events').select('*').order('event_date', { ascending: true }),
        client.from('sheet_music').select('*').order('created_at', { ascending: false })
      ];
      var res = await Promise.all(jobs);
      for (var i = 0; i < res.length; i++) {
        if (res[i].error) throw res[i].error;
      }
      if (mySeq !== allSeq) return;
      var profRows = res[0].data || [];
      var contiRows = res[1].data || [];
      var songRows = res[2].data || [];
      var commentRows = res[3].data || [];
      var noticeRows = res[4].data || [];
      var eventRows = res[5].data || [];
      var sheetRows = res[6].data || [];

      D.profiles = profRows;
      D.sheets = sheetRows;
      await resolveSheetUrls(false, true);
      if (mySeq !== allSeq) return;
      var me = null;
      for (var p = 0; p < profRows.length; p++) if (profRows[p].id === uid) me = profRows[p];
      if (me) { S.profile = me; S.role = normalizeRole(me.role); S.approval = normalizeApproval(me.approval_status); }
      else { S.role = 'member'; }
      if (!realIsExec()) clearPreview();

      D.contis = {};
      contiRows.forEach(function (r) { D.contis[r.id] = r; });
      D.songs = groupSongs(songRows);
      D.comments = groupComments(commentRows);
      D.notices = noticeRows;
      D.events = eventRows;
      /* v3.6: 데이터 로드는 실제 권한(realIsExec) 기준 — 미리보기 중에도 임원 자료는 메모리에 유지해
         미리보기를 끄면 즉시 원래 화면으로 돌아온다. 화면 노출은 isExec()로 막는다. */
      if (realIsExec()) {
        var ex = await Promise.all([
          client.from('exec_notes').select('*').order('updated_at', { ascending: false }),
          client.from('budget_items').select('*').order('item_date', { ascending: false }),
          client.from('finance_settings').select('*').eq('id', 1).maybeSingle()
        ]);
        if (!ex[0].error) D.execDocs = ex[0].data || [];
        if (!ex[1].error) D.budget = ex[1].data || [];
        if (!ex[2].error && ex[2].data) D.finance = { annual_budget: Number(ex[2].data.annual_budget) || 0, operating_budget: (ex[2].data.operating_budget == null ? 1300000 : (Number(ex[2].data.operating_budget) || 0)), team_dues_budget: (ex[2].data.team_dues_budget == null ? 0 : (Number(ex[2].data.team_dues_budget) || 0)), food_webhook_url: String(ex[2].data.food_webhook_url || ''), central_webhook_url: String(ex[2].data.central_webhook_url || ''), dues_webhook_url: String(ex[2].data.dues_webhook_url || ''), updated_at: ex[2].data.updated_at || null };   /* v4.3.3: 시트 3종 웹훅 URL 자동 로드 (is_exec RLS — member는 이 분기 자체를 타지 않음) */
        else if (ex[2].error) D.finance = { annual_budget: 3600000, operating_budget: 1300000, team_dues_budget: 0, food_webhook_url: '', central_webhook_url: '', dues_webhook_url: '', updated_at: null };
      } else {
        D.execDocs = [];
        D.budget = [];
        D.finance = { annual_budget: 3600000, operating_budget: 1300000, team_dues_budget: 0, food_webhook_url: '', central_webhook_url: '', dues_webhook_url: '', updated_at: null };
      }

      await Promise.all([
        loadPrayers(S.prayerMonth || currentMonth()),
        loadDues(),
        loadMyDues(),
        loadDuesAccount(),
        loadMyPush()
      ]);
      S.lastSyncAt = Date.now();
      S.loads = (S.loads || 0) + 1;
    } catch (e) {
      S.error = (e && e.message) ? e.message : String(e);
    } finally {
      if (mySeq === allSeq) { S.loading = false; S.ready = true; }
    }
  }

  function currentMonth() {
    var d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0');
  }

  var praySeq = 0;
  async function loadPrayers(month) {
    if (!client || !S.user) return;
    var mySeq = ++praySeq;
    var m = month || S.prayerMonth || currentMonth();
    S.prayerMonth = m;
    try {
      var pr = await client.from('prayer_requests').select('*').eq('month_key', m).order('created_at', { ascending: true });
      if (pr.error) throw pr.error;
      var prayers = pr.data || [];
      var amens = [];
      if (prayers.length) {
        var ids = prayers.map(function (x) { return x.id; });
        var pa = await client.from('prayer_amens').select('prayer_id,user_id').in('prayer_id', ids);
        if (!pa.error) amens = pa.data || [];
      }
      var pe = await client.from('prayer_exec_notes').select('*').eq('month_key', m).order('updated_at', { ascending: true });
      if (mySeq !== praySeq) return;
      D.prayers = prayers;
      D.prayerAmens = amens;
      D.execPrayers = pe.error ? [] : (pe.data || []);
    } catch (e) {
      S.error = (e && e.message) ? e.message : String(e);
    }
  }

  /* ───────────── mutations ───────────── */
  async function refresh(silent) {
    await loadAll();
    notify();
    if (!silent) { /* noop */ }
  }

  function weekdayTag(date) {
    var wd = new Date(String(date) + 'T00:00:00').getDay();
    if (wd === 0) return '주일예배';
    if (wd === 5) return '금요모임';
    if (wd === 3) return '수요예배';
    return '금요모임';
  }
  async function ensureConti(date, defaultOrder) {
    if (D.contis[date]) return;
    var tag = weekdayTag(date);
    var row = {
      id: date, service_date: date, title: tag, team_name: 'REJOICE 찬양팀', service_tag: tag,
      memo: buildMemo(defaultOrder || [], ''), is_published: true, subtitle: '', emphasis: ''
    };
    var r = await client.from('worship_contis').upsert(row, { onConflict: 'id' });
    if (r.error) { setErr(r.error); return; }
    await loadAll(); notify();
  }

  /* ── v3.7 콘티 정보 생성 · 수정 · 복제 · 삭제 · 곡 순서 ── */
  function contiErr(e) {
    var m = (e && e.message) ? e.message : String(e);
    if ((e && (e.code === '42501' || e.code === 'PGRST301')) || /row-level security|permission denied/i.test(m)) {
      return '콘티는 팀장·임원만 만들고 고칠 수 있어요';
    }
    if (/duplicate key|23505/i.test(m)) return '그 날짜에는 이미 콘티가 있어요';
    if (/Failed to fetch|NetworkError/i.test(m)) return '인터넷 연결을 확인해 주세요';
    return '오류: ' + m;
  }
  async function createConti(c) {
    if (!S.user) { setErr('로그인 후 이용할 수 있어요'); return false; }
    if (!isExec()) { setErr('콘티는 팀장·임원만 만들 수 있어요'); return false; }
    var date = String((c && c.date) || '');
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) { setErr('날짜를 골라 주세요'); return false; }
    if (D.contis[date]) { setErr('그 날짜에는 이미 콘티가 있어요 — 목록에서 열어 수정해 주세요'); return false; }
    var tag = String((c && c.service_tag) || '').trim().slice(0, 20) || '금요모임';
    var title = String((c && c.title) || '').trim().slice(0, 60) || tag;
    var row = {
      id: date, service_date: date, title: title, team_name: 'REJOICE 찬양팀',
      service_tag: tag, subtitle: String((c && c.subtitle) || '').trim().slice(0, 120),
      emphasis: String((c && c.emphasis) || '').trim().slice(0, 400),
      memo: buildMemo((c && c.order) || [], ''), is_published: true
    };
    var r = await client.from('worship_contis').insert(row);
    if (r.error) { setErr(contiErr(r.error)); return false; }
    await loadAll();
    /* 실시간 이벤트로 loadAll 이 겹치면 내 로드가 버려질 수 있다 → 새 콘티가 D 에 없으면 직접 확인 */
    if (!D.contis[date]) {
      var rr = await client.from('worship_contis').select('*').eq('id', date).maybeSingle();
      if (!rr.error && rr.data) D.contis[date] = rr.data;
    }
    notify();
    return true;
  }
  async function updateContiInfo(date, patch) {
    if (!S.user) { setErr('로그인 후 이용할 수 있어요'); return false; }
    if (!isExec()) { setErr('콘티는 팀장·임원만 수정할 수 있어요'); return false; }
    var cur = D.contis[date];
    if (!cur) { setErr('콘티를 찾을 수 없어요. 새로고침해 주세요'); return false; }
    var row = {
      title: patch && patch.title != null ? (String(patch.title).trim().slice(0, 60) || (cur.title || '주일예배')) : cur.title,
      service_tag: patch && patch.service_tag != null ? (String(patch.service_tag).trim().slice(0, 20) || '금요모임') : (cur.service_tag || '금요모임'),
      subtitle: patch && patch.subtitle != null ? String(patch.subtitle).trim().slice(0, 120) : (cur.subtitle || ''),
      emphasis: patch && patch.emphasis != null ? String(patch.emphasis).trim().slice(0, 400) : (cur.emphasis || '')
    };
    var r = await client.from('worship_contis').update(row).eq('id', date);
    if (r.error) { setErr(contiErr(r.error)); return false; }
    /* 로컬 D 즉시 반영(loadAll 경합과 무관하게 화면이 최신값을 보게) */
    if (D.contis[date]) { D.contis[date].title = row.title; D.contis[date].service_tag = row.service_tag; D.contis[date].subtitle = row.subtitle; D.contis[date].emphasis = row.emphasis; }
    await loadAll(); notify();
    return true;
  }
  async function duplicateConti(date, newDate) {
    if (!S.user) { setErr('로그인 후 이용할 수 있어요'); return false; }
    if (!isExec()) { setErr('콘티는 팀장·임원만 복제할 수 있어요'); return false; }
    var cur = D.contis[date];
    if (!cur) { setErr('콘티를 찾을 수 없어요. 새로고침해 주세요'); return false; }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(String(newDate || ''))) { setErr('새 날짜를 골라 주세요'); return false; }
    if (D.contis[newDate]) { setErr('그 날짜에는 이미 콘티가 있어요 — 다른 날짜를 골라 주세요'); return false; }
    var m = parseMemo(cur.memo);
    var order = (m.order || []).map(function (it) { return { id: uid2(), text: it.text, done: false }; });
    var row = {
      id: newDate, service_date: newDate, title: cur.title || '주일예배', team_name: cur.team_name || 'REJOICE 찬양팀',
      service_tag: cur.service_tag || '금요모임', subtitle: cur.subtitle || '', emphasis: cur.emphasis || '',
      memo: buildMemo(order, m.note || ''), is_published: true
    };
    var r = await client.from('worship_contis').insert(row);
    if (r.error) { setErr(contiErr(r.error)); return false; }
    var list = D.songs[date] || [];
    if (list.length) {
      var copies = list.map(function (s, i) {
        return {
          id: uid2(), conti_id: newDate, sort_order: (i + 1) * 10, title: s.title,
          song_key: s.song_key, bpm: s.bpm, song_form: s.song_form || [], markers: s.markers || {},
          youtube_url: s.youtube_url || '', note: s.note || '', capo: s.capo || 0, ment: s.ment || '', sheet_id: s.sheet_id || null
        };
      });
      var r2 = await client.from('conti_songs').insert(copies);
      if (r2.error) { setErr(contiErr(r2.error)); return false; }
    }
    await loadAll();
    /* 실시간 이벤트로 loadAll 이 겹칠 때를 대비해 복제본을 직접 확인 */
    if (!D.contis[newDate]) {
      var rr = await client.from('worship_contis').select('*').eq('id', newDate).maybeSingle();
      if (!rr.error && rr.data) D.contis[newDate] = rr.data;
    }
    if (!D.songs[newDate] || !D.songs[newDate].length) {
      var rs = await client.from('conti_songs').select('*').eq('conti_id', newDate);
      if (!rs.error && rs.data && rs.data.length) D.songs[newDate] = groupSongs(rs.data)[newDate] || [];
    }
    notify();
    return true;
  }
  /* v3.9: 콘티 날짜 이동 (수정 시트에서 다른 금요일로 옮길 때) */
  async function moveConti(date, newDate) {
    if (!S.user) { setErr('로그인 후 이용할 수 있어요'); return false; }
    if (!isExec()) { setErr('콘티는 팀장·임원만 수정할 수 있어요'); return false; }
    var cur = D.contis[date];
    if (!cur) { setErr('콘티를 찾을 수 없어요. 새로고침해 주세요'); return false; }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(String(newDate || ''))) { setErr('날짜를 골라 주세요'); return false; }
    if (newDate === date) return true;
    if (D.contis[newDate]) { setErr('그 날짜에는 이미 콘티가 있어요 — 다른 날짜를 골라 주세요'); return false; }
    var row = {
      id: newDate, service_date: newDate, title: cur.title || '주일예배', team_name: cur.team_name || 'REJOICE 찬양팀',
      service_tag: cur.service_tag || '금요모임', subtitle: cur.subtitle || '', emphasis: cur.emphasis || '',
      memo: cur.memo || buildMemo([], ''), is_published: cur.is_published !== false
    };
    var ins = await client.from('worship_contis').insert(row);
    if (ins.error) { setErr(contiErr(ins.error)); return false; }
    var s1 = await client.from('conti_songs').update({ conti_id: newDate }).eq('conti_id', date);
    if (s1.error) { await client.from('worship_contis').delete().eq('id', newDate); setErr(contiErr(s1.error)); return false; }
    var s2 = await client.from('conti_comments').update({ conti_id: newDate }).eq('conti_id', date);
    if (s2.error) { setErr(contiErr(s2.error)); }
    var del = await client.from('worship_contis').delete().eq('id', date);
    if (del.error) { setErr(contiErr(del.error)); return false; }
    delete D.contis[date]; delete D.songs[date]; delete D.comments[date];
    await loadAll();
    if (!D.contis[newDate]) {
      var rr = await client.from('worship_contis').select('*').eq('id', newDate).maybeSingle();
      if (!rr.error && rr.data) D.contis[newDate] = rr.data;
    }
    notify();
    return true;
  }

  /* v3.9: 카톡 콘티 붙여넣기 → 자동 분석 결과를 콘티로 바로 올리기 (없으면 INSERT · 있으면 덮어쓰기) */
  async function importConti(date, payload) {
    if (!S.user) { setErr('로그인 후 이용할 수 있어요'); return { ok: false }; }
    if (!isExec()) { setErr('콘티는 팀장·임원만 올릴 수 있어요'); return { ok: false }; }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(String(date || ''))) { setErr('날짜를 골라 주세요'); return { ok: false }; }
    var existed = !!D.contis[date];
    var tag = String((payload && payload.service_tag) || '').trim().slice(0, 20) || '금요모임';
    var title = String((payload && payload.title) || '').trim().slice(0, 60) || tag;
    var rows = (payload && payload.songs) || [];
    var order = (payload && payload.order) || [];
    var row = {
      id: date, service_date: date, title: title, team_name: 'REJOICE 찬양팀',
      service_tag: tag, subtitle: String((payload && payload.subtitle) || '').trim().slice(0, 120),
      emphasis: String((payload && payload.emphasis) || '').trim().slice(0, 400),
      memo: buildMemo(order, ''), is_published: true
    };
    var r = await client.from('worship_contis').upsert(row, { onConflict: 'id' });
    if (r.error) { setErr(contiErr(r.error)); return { ok: false, existed: existed }; }
    var del = await client.from('conti_songs').delete().eq('conti_id', date);
    if (del.error) { setErr(contiErr(del.error)); return { ok: false, existed: existed }; }
    if (rows.length) {
      var copies = rows.map(function (s, i) {
        return {
          id: s.id || uid2(), conti_id: date, sort_order: i + 1, title: s.title,
          song_key: s.song_key || null, bpm: s.bpm ? Math.round(Number(s.bpm)) : null,
          song_form: Array.isArray(s.song_form) ? s.song_form : ['Intro', 'Verse', 'Chorus', 'Bridge', 'Ending'],
          markers: { sections: {} }, youtube_url: s.youtube_url || '', note: s.note || '',
          capo: Math.max(0, Math.min(12, Math.round(Number(s.capo) || 0))), ment: s.ment || '', sheet_id: s.sheet_id || null
        };
      });
      var r2 = await client.from('conti_songs').insert(copies);
      if (r2.error) { setErr(contiErr(r2.error)); return { ok: false, existed: existed }; }
    }
    await loadAll();
    if (!D.contis[date]) {
      var rr = await client.from('worship_contis').select('*').eq('id', date).maybeSingle();
      if (!rr.error && rr.data) D.contis[date] = rr.data;
    }
    if (!D.songs[date] || !D.songs[date].length) {
      var rs = await client.from('conti_songs').select('*').eq('conti_id', date);
      if (!rs.error && rs.data && rs.data.length) D.songs[date] = groupSongs(rs.data)[date] || [];
    }
    notify();
    return { ok: true, existed: existed, id: date };
  }

  async function deleteConti(date) {
    if (!S.user) { setErr('로그인 후 이용할 수 있어요'); return false; }
    if (!isExec()) { setErr('콘티는 팀장·임원만 삭제할 수 있어요'); return false; }
    var r = await client.from('worship_contis').delete().eq('id', date);
    if (r.error) { setErr(contiErr(r.error)); return false; }
    delete D.contis[date]; delete D.songs[date]; delete D.comments[date];
    await loadAll(); notify();
    return true;
  }
  async function reorderSongs(date, ids) {
    if (!isExec()) { setErr('곡 순서는 팀장·임원만 바꿀 수 있어요'); return false; }
    var list = D.songs[date] || [];
    var byId = {};
    list.forEach(function (s) { byId[s.id] = s; });
    var jobs = [];
    (ids || []).forEach(function (id, i) {
      var s = byId[id];
      if (!s) return;
      var target = (i + 1) * 10;
      if ((s.sort_order || 0) !== target) jobs.push(client.from('conti_songs').update({ sort_order: target }).eq('id', id));
    });
    if (!jobs.length) return true;
    var res = await Promise.all(jobs);
    for (var i = 0; i < res.length; i++) if (res[i].error) { setErr(contiErr(res[i].error)); return false; }
    await loadAll(); notify();
    return true;
  }

  async function saveOrder(date, items, note) {
    if (!isExec()) { setErr('임원만 콘티를 편집할 수 있어요'); return false; }
    if (!D.contis[date]) await ensureConti(date, items);
    var cur = parseMemo((D.contis[date] || {}).memo);
    var memo = buildMemo(items, note == null ? cur.note : note);
    var r = await client.from('worship_contis').update({ memo: memo }).eq('id', date);
    if (r.error) { setErr(r.error); return false; }
    await refresh(true);
    return true;
  }

  async function updateContiMeta(date, meta) {
    if (!isExec()) return false;
    var cur = parseMemo((D.contis[date] || {}).memo);
    var r = await client.from('worship_contis').upsert({
      id: date, service_date: date,
      title: meta.title != null ? meta.title : ((D.contis[date] || {}).title || '주일예배'),
      team_name: meta.team_name != null ? meta.team_name : ((D.contis[date] || {}).team_name || 'REJOICE 찬양팀'),
      memo: buildMemo(cur.order || [], meta.note != null ? meta.note : cur.note),
      is_published: meta.is_published != null ? meta.is_published : true
    }, { onConflict: 'id' });
    if (r.error) { setErr(r.error); return false; }
    await refresh(true);
    return true;
  }

  async function upsertSong(date, song) {
    if (!isExec()) { setErr('임원만 곡을 편집할 수 있어요'); return false; }
    if (!D.contis[date]) await ensureConti(date);
    var list = D.songs[date] || [];
    var maxOrder = 0;
    list.forEach(function (s) { if ((s.sort_order || 0) > maxOrder) maxOrder = s.sort_order || 0; });
    var existing = null;
    for (var i = 0; i < list.length; i++) if (list[i].id === song.id) existing = list[i];
    var row = {
      id: song.id || uid2(),
      conti_id: date,
      sort_order: existing ? existing.sort_order : (maxOrder + 1),
      title: song.title || '제목 없는 곡',
      song_key: song.key || null,
      bpm: song.bpm ? Math.round(Number(song.bpm)) : null,
      song_form: Array.isArray(song.form) ? song.form : [],
      markers: { sections: (song.sections && typeof song.sections === 'object') ? song.sections : {} },
      youtube_url: song.yt || '',
      note: song.memo || '',
      capo: Math.max(0, Math.min(12, Math.round(Number(song.capo) || 0))),
      ment: song.ment || '',
      sheet_id: song.sheet_id || null
    };
    var r = await client.from('conti_songs').upsert(row, { onConflict: 'id' });
    if (r.error) { setErr(r.error); return false; }
    await refresh(true);
    return row.id;
  }

  async function deleteSong(id) {
    if (!isExec()) { setErr('임원만 곡을 삭제할 수 있어요'); return false; }
    var r = await client.from('conti_songs').delete().eq('id', id);
    if (r.error) { setErr(r.error); return false; }
    await refresh(true);
    return true;
  }

  /* v4.1 전조 — 팀장·임원이 전조한 키를 현재 키로 저장 (conti_songs.song_key 업데이트 · 실시간 반영) */
  async function updateSongKey(songId, key) {
    if (!isExec()) { setErr('키 저장은 팀장·임원만 할 수 있어요'); return false; }
    var k = String(key == null ? '' : key).trim().slice(0, 16);
    if (!k) { setErr('저장할 키가 비어 있어요'); return false; }
    var r = await client.from('conti_songs').update({ song_key: k }).eq('id', songId);
    if (r.error) { setErr(r.error); return false; }
    await refresh(true);
    return true;
  }

  async function saveSections(songId, date, sections) {
    var list = D.songs[date] || [];
    var target = null;
    for (var i = 0; i < list.length; i++) if (list[i].id === songId) target = list[i];
    if (!target) return false;
    var mk = (target.markers && typeof target.markers === 'object') ? target.markers : {};
    mk.sections = sections || {};
    var r = await client.from('conti_songs').update({ markers: mk }).eq('id', songId);
    if (r.error) { setErr(r.error); return false; }
    await refresh(true);
    return true;
  }


  async function addComment(date, body) {
    if (!S.user) return false;
    if (!isExec()) { setErr('콘티 의견은 팀장·임원만 남길 수 있어요'); return false; }
    if (!D.contis[date]) { setErr('이 날짜에는 콘티가 없어서 의견을 달 수 없어요'); return false; }
    var text = String(body || '').trim();
    if (!text) return false;
    var r = await client.from('conti_comments').insert({
      conti_id: date, user_id: S.user.id, author_name: authorLabel(), body: text
    });
    if (r.error) { setErr(r.error); return false; }
    await refresh(true);
    return true;
  }

  async function deleteComment(id) {
    if (!isExec()) { setErr('콘티 의견 삭제는 팀장·임원만 할 수 있어요'); return false; }
    var r = await client.from('conti_comments').delete().eq('id', id);
    if (r.error) { setErr(r.error); return false; }
    await refresh(true);
    return true;
  }

  async function setRole(userId, nextRole) {
    if (!isLeader()) { setErr('임원 승인·해제는 팀장만 가능해요'); return false; }
    if (nextRole !== 'exec' && nextRole !== 'member') return false;
    var target = null;
    for (var ti = 0; ti < D.profiles.length; ti++) if (D.profiles[ti].id === userId) target = D.profiles[ti];
    if (target && target.role === 'leader') { setErr('팀장 역할은 바꿀 수 없어요'); return false; }
    var r = await client.from('profiles').update({ role: nextRole }).eq('id', userId);
    if (r.error) { setErr(r.error); return false; }
    await refresh(true);
    return true;
  }

  /* v4.2: 가입 승인 (팀장 전용 RPC set_user_approval) — 승인 / 임원 승인 / 거절 */
  async function setUserApproval(targetUid, status, newRole) {
    if (!isLeader()) { setErr('가입 승인은 팀장만 할 수 있어요'); return false; }
    if (!targetUid) return false;
    if (status !== 'approved' && status !== 'rejected') { setErr('승인 상태가 올바르지 않아요'); return false; }
    var r = await client.rpc('set_user_approval', {
      target_uid: targetUid,
      new_status: status,
      new_role: (status === 'approved' && (newRole === 'exec' || newRole === 'member')) ? newRole : null
    });
    if (r.error) {
      var m = (r.error && r.error.message) ? r.error.message : String(r.error);
      setErr(/row-level security|permission denied|팀장/.test(m) ? '가입 승인은 팀장만 할 수 있어요' : '오류: ' + m);
      return false;
    }
    await refresh(true);
    return true;
  }

  /* v4.3.1: 팀원 내보내기(탈퇴 처리) — 팀장 전용 RPC remove_team_member(target_uid)
     서버(SECURITY DEFINER)에서 is_leader() · 본인/팀장 차단 후 push_subscriptions·profiles·auth.users 삭제 */
  async function removeTeamMember(targetUid) {
    if (!isLeader()) { setErr('팀원 탈퇴 처리는 팀장만 할 수 있어요'); return false; }
    if (!targetUid) return false;
    var r = await client.rpc('remove_team_member', { target_uid: targetUid });
    if (r.error) {
      var m = (r.error && r.error.message) ? r.error.message : String(r.error);
      if (/팀장 본인|팀장은 탈퇴|팀장만/.test(m)) setErr(m);
      else if (/row-level security|permission denied/i.test(m)) setErr('팀원 탈퇴 처리는 팀장만 할 수 있어요');
      else if (/찾을 수 없어요/.test(m)) setErr('이미 탈퇴했거나 없는 팀원이에요');
      else setErr('오류: ' + m);
      return false;
    }
    await refresh(true);
    return true;
  }

  /* 승인 대기 중인 본인이 「승인 확인」을 누를 때 — 프로필 다시 읽고 승인되면 데이터 로드 시작 */
  async function checkApproval() {
    if (!client || !S.user) return false;
    await loadProfile();
    notify();
    if (isApproved()) {
      await loadAll(); notify();
      await subscribeRealtime();
      return true;
    }
    return false;
  }

  async function updateMyProfile(meta) {
    if (!S.user) return false;
    if (!isExec()) { setErr('내 이름·파트 수정은 팀장·임원만 할 수 있어요'); return false; }
    var patch = {};
    if (meta.display_name != null) patch.display_name = String(meta.display_name).trim();
    if (meta.part != null) patch.part = String(meta.part).trim();
    var r = await client.from('profiles').update(patch).eq('id', S.user.id);
    if (r.error) { setErr(r.error); return false; }
    await refresh(true);
    return true;
  }

  /* ── v4.3.12: 내 이름(display_name) 직접 수정 — 승인된 팀원 누구나 · 본인 이름만 ──
     서버 RPC public.update_my_display_name(new_name) 가 auth.uid() 본인 행의 display_name 만 바꾼다
     (role · approval_status · part · email · 타인 프로필은 절대 바뀌지 않음 · anon 실행 불가). */
  var MY_NAME_MAX = 20;
  function myNameErrText(e) {
    var m = (e && e.message) ? String(e.message) : String(e || '');
    if (/로그인이 필요해요|가입 승인이 필요해요|이름을 입력해 주세요|이름은 20자|사용할 수 없는 문자|프로필을 찾을 수 없어요/.test(m)) return m;
    if (/Failed to fetch|NetworkError/i.test(m)) return '인터넷 연결을 확인해 주세요';
    return '이름을 저장하지 못했어요: ' + m;
  }
  async function updateMyDisplayName(newName) {
    if (!S.user) return { ok: false, error: '로그인이 필요해요' };
    var name = String(newName == null ? '' : newName).trim();
    if (!name) return { ok: false, error: '이름을 입력해 주세요' };
    if (name.length > MY_NAME_MAX) return { ok: false, error: '이름은 ' + MY_NAME_MAX + '자 이내로 입력해 주세요' };
    if (/[\u0000-\u001f\u007f]/.test(name)) return { ok: false, error: '이름에 사용할 수 없는 문자가 있어요' };
    try {
      var r = await client.rpc('update_my_display_name', { new_name: name });
      if (r.error) return { ok: false, error: myNameErrText(r.error) };
      var j = r.data || {};
      var dn = String(j.display_name || name);
      if (S.profile) S.profile = Object.assign({}, S.profile, { display_name: dn });
      for (var i = 0; i < D.profiles.length; i++) {
        if (D.profiles[i].id === S.user.id) D.profiles[i] = Object.assign({}, D.profiles[i], { display_name: dn });
      }
      notify();
      try { await loadMyDues(); notify(); } catch (e2) {}
      return { ok: true, updated: j.updated !== false, display_name: dn, previous_name: j.previous_name || '' };
    } catch (e) {
      return { ok: false, error: myNameErrText(e) };
    }
  }

  /* ── 팀 공지 (team_notices · v3.3) ── */
  function noticeErr(e) {
    var m = (e && e.message) ? e.message : String(e);
    if ((e && (e.code === '42501' || e.code === 'PGRST301')) || /row-level security|permission denied/i.test(m)) {
      return '공지는 팀장·임원만 올리고 고칠 수 있어요';
    }
    if (/Failed to fetch|NetworkError/i.test(m)) return '인터넷 연결을 확인해 주세요';
    return '오류: ' + m;
  }
  function noticeGuard() {
    if (!S.user) { setErr('로그인 후 이용할 수 있어요'); return false; }
    if (!isExec()) { setErr('공지는 팀장·임원만 올리고 고칠 수 있어요'); return false; }
    return true;
  }
  function cleanNotice(body) {
    var text = String(body == null ? '' : body).trim();
    if (!text) { setErr('공지 내용을 적어 주세요'); return null; }
    if (text.length > 500) { setErr('공지는 500자까지 쓸 수 있어요'); return null; }
    return text;
  }
  async function loadNotices() {
    if (!client || !S.user) return;
    var r = await client.from('team_notices').select('*');
    if (r.error) throw r.error;
    D.notices = r.data || [];
  }
  async function addNotice(body) {
    if (!noticeGuard()) return false;
    var text = cleanNotice(body);
    if (text == null) return false;
    var r = await client.from('team_notices').insert({
      body: text, is_pinned: false, sort_order: 0, author_name: authorLabel(), created_by: S.user.id
    });
    if (r.error) { setErr(noticeErr(r.error)); return false; }
    try { await loadNotices(); } catch (e) { setErr(noticeErr(e)); return false; }
    notify();
    return true;
  }
  async function updateNotice(id, body) {
    if (!noticeGuard()) return false;
    var text = cleanNotice(body);
    if (text == null) return false;
    var r = await client.from('team_notices').update({ body: text }).eq('id', id);
    if (r.error) { setErr(noticeErr(r.error)); return false; }
    try { await loadNotices(); } catch (e) { setErr(noticeErr(e)); return false; }
    notify();
    return true;
  }
  async function toggleNoticePin(id) {
    if (!noticeGuard()) return false;
    var cur = null;
    for (var i = 0; i < D.notices.length; i++) if (D.notices[i].id === id) cur = D.notices[i];
    if (!cur) { setErr('공지를 찾을 수 없어요. 새로고침해 주세요'); return false; }
    var r = await client.from('team_notices').update({ is_pinned: !cur.is_pinned }).eq('id', id);
    if (r.error) { setErr(noticeErr(r.error)); return false; }
    try { await loadNotices(); } catch (e) { setErr(noticeErr(e)); return false; }
    notify();
    return true;
  }
  async function deleteNotice(id) {
    if (!noticeGuard()) return false;
    var r = await client.from('team_notices').delete().eq('id', id);
    if (r.error) { setErr(noticeErr(r.error)); return false; }
    try { await loadNotices(); } catch (e) { setErr(noticeErr(e)); return false; }
    notify();
    return true;
  }

  /* ── 달력 일정 (calendar_events · v3.5) ── */
  function calErr(e) {
    var m = (e && e.message) ? e.message : String(e);
    if ((e && (e.code === '42501' || e.code === 'PGRST301')) || /row-level security|permission denied/i.test(m)) {
      return '일정은 팀장·임원만 추가·수정·삭제할 수 있어요';
    }
    if (/Failed to fetch|NetworkError/i.test(m)) return '인터넷 연결을 확인해 주세요';
    if (/duplicate key|23505/i.test(m)) return '같은 일정이 이미 있어요';
    return '오류: ' + m;
  }
  function calGuard() {
    if (!S.user) { setErr('로그인 후 이용할 수 있어요'); return false; }
    if (!isExec()) { setErr('일정은 팀장·임원만 추가·수정·삭제할 수 있어요'); return false; }
    return true;
  }
  function cleanEvent(ev) {
    var title = String(ev.title == null ? '' : ev.title).trim();
    var detail = String(ev.detail == null ? '' : ev.detail).trim();
    var scope = ev.scope === 'exec' ? 'exec' : 'member';
    var date = String(ev.event_date || '');
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) { setErr('날짜를 골라 주세요'); return null; }
    if (!title) { setErr('일정 이름을 적어 주세요'); return null; }
    if (title.length > 120) { setErr('일정 이름은 120자까지 쓸 수 있어요'); return null; }
    if (detail.length > 400) { setErr('상세 메모는 400자까지 쓸 수 있어요'); return null; }
    var cat = ev.category;
    if (['general', 'meeting', 'worship', 'exec'].indexOf(cat) < 0) cat = (scope === 'exec' ? 'exec' : 'general');
    if (scope === 'exec') cat = 'exec';
    else if (cat === 'exec') cat = 'general';
    return { event_date: date, title: title, detail: detail, scope: scope, category: cat };
  }
  async function loadEvents() {
    if (!client || !S.user) return;
    var r = await client.from('calendar_events').select('*').order('event_date', { ascending: true });
    if (r.error) throw r.error;
    D.events = r.data || [];
  }
  async function addCalendarEvent(ev) {
    if (!calGuard()) return null;
    var row = cleanEvent(ev || {});
    if (!row) return null;
    row.created_by = S.user.id;
    var r = await client.from('calendar_events').insert(row).select();
    if (r.error) { setErr(calErr(r.error)); return null; }
    try { await loadEvents(); } catch (e) { setErr(calErr(e)); return null; }
    notify();
    return (r.data && r.data[0]) || true;
  }
  async function updateCalendarEvent(id, patch) {
    if (!calGuard()) return false;
    var cur = eventById(id);
    if (!cur) { setErr('일정을 찾을 수 없어요. 새로고침해 주세요'); return false; }
    var merged = {
      event_date: patch && patch.event_date != null ? patch.event_date : cur.event_date,
      title: patch && patch.title != null ? patch.title : cur.title,
      detail: patch && patch.detail != null ? patch.detail : cur.detail,
      scope: patch && patch.scope != null ? patch.scope : cur.scope,
      category: patch && patch.category != null ? patch.category : cur.category
    };
    var row = cleanEvent(merged);
    if (!row) return false;
    var r = await client.from('calendar_events').update(row).eq('id', id);
    if (r.error) { setErr(calErr(r.error)); return false; }
    try { await loadEvents(); } catch (e) { setErr(calErr(e)); return false; }
    notify();
    return true;
  }
  async function deleteCalendarEvent(id) {
    if (!calGuard()) return false;
    var r = await client.from('calendar_events').delete().eq('id', id);
    if (r.error) { setErr(calErr(r.error)); return false; }
    try { await loadEvents(); } catch (e) { setErr(calErr(e)); return false; }
    notify();
    return true;
  }

  /* ── 임원 노트 (exec_notes) ── */
  async function saveExecDoc(doc) {
    if (!isExec()) return false;
    var row = { title: doc.title || '제목', body: doc.body || '', updated_by: S.user.id };
    var r;
    if (doc.id) r = await client.from('exec_notes').update(row).eq('id', doc.id);
    else r = await client.from('exec_notes').insert(row);
    if (r.error) { setErr(r.error); return false; }
    await refresh(true);
    return true;
  }
  async function deleteExecDoc(id) {
    if (!isExec()) return false;
    var r = await client.from('exec_notes').delete().eq('id', id);
    if (r.error) { setErr(r.error); return false; }
    await refresh(true);
    return true;
  }

  /* ── v4.2 회계 — 연 예산(finance_settings) · 지출 장부(budget_items) · 영수증(receipts) ── */
  function financeErr(e) {
    var m = (e && e.message) ? e.message : String(e);
    if ((e && (e.code === '42501' || e.code === 'PGRST301')) || /row-level security|permission denied/i.test(m)) {
      return '회계는 팀장·임원만 볼 수 있어요';
    }
    if (/Failed to fetch|NetworkError/i.test(m)) return '인터넷 연결을 확인해 주세요';
    return '오류: ' + m;
  }
  function receiptErr(e) {
    var m = (e && e.message) ? e.message : String(e);
    if ((e && (e.code === '42501' || e.code === 'PGRST301')) || /row-level security|permission denied/i.test(m)) {
      return '영수증은 팀장·임원만 올리고 볼 수 있어요';
    }
    if (/mime type/i.test(m) && /not supported/i.test(m)) return '영수증은 사진(JPG·PNG·WebP) 또는 PDF만 올릴 수 있어요';
    if (/exceeded the maximum allowed size|too large|Payload too large/i.test(m)) return '영수증 파일은 20MB까지 올릴 수 있어요';
    if (/Bucket not found/i.test(m)) return '영수증 저장소를 찾을 수 없어요 — 관리자에게 알려 주세요';
    if (/Failed to fetch|NetworkError/i.test(m)) return '인터넷 연결을 확인해 주세요';
    return '오류: ' + m;
  }
  function receiptUrl(path) {
    if (!path) return '';
    var u = receiptUrlMap[path];
    return (u && u.url && u.exp > Date.now()) ? u.url : '';
  }
  async function prepareReceiptUrl(path, force) {
    if (!path) return '';
    if (force) delete receiptUrlMap[path];
    if (receiptUrl(path)) return receiptUrl(path);
    if (!client || !S.user || !isExec()) return '';
    try {
      var r = await client.storage.from(RECEIPT_BUCKET).createSignedUrl(path, 3600);
      if (r && r.data && r.data.signedUrl) {
        receiptUrlMap[path] = { url: r.data.signedUrl, exp: Date.now() + 3600 * 1000 };
        return r.data.signedUrl;
      }
    } catch (e) {}
    return '';
  }
  async function uploadReceipt(file) {
    if (!S.user) { setErr('로그인 후 이용할 수 있어요'); return null; }
    if (!isExec()) { setErr('영수증은 팀장·임원만 올릴 수 있어요'); return null; }
    if (!file) { setErr('올릴 영수증을 골라 주세요'); return null; }
    var ext = RECEIPT_EXTS[file.type];
    if (!ext) { setErr('영수증은 사진(JPG·PNG·WebP) 또는 PDF만 올릴 수 있어요'); return null; }
    if (file.size > RECEIPT_MAX) { setErr('영수증 파일은 20MB까지 올릴 수 있어요'); return null; }
    var path = 'r' + sheetUuid() + '.' + ext;   /* 예측 불가능한 UUID 파일명 */
    var up = await client.storage.from(RECEIPT_BUCKET).upload(path, file, { contentType: file.type, upsert: false, cacheControl: '3600' });
    if (up.error) { setErr(receiptErr(up.error)); return null; }
    return path;
  }
  async function deleteReceipt(path) {
    if (!path || !isExec()) return false;
    try { await client.storage.from(RECEIPT_BUCKET).remove([path]); } catch (e) { return false; }
    delete receiptUrlMap[path];
    return true;
  }
  function financeBudget() { return Number((D.finance && D.finance.annual_budget) || 0); }   /* 식비 예산 (annual_budget) */
  function financeOpsBudget() { return Number((D.finance && D.finance.operating_budget) || 0); }   /* 운영비 예산 (operating_budget · v4.3.1) */
  function financeTeamBudget() { return Number((D.finance && D.finance.team_dues_budget) || 0); }   /* 팀 회비 수입/이월 (team_dues_budget · v4.3.2) */
  async function setAnnualBudget(amount) {
    if (!isExec()) { setErr('예산 수정은 팀장·임원만 할 수 있어요'); return false; }
    var v = Math.round(Number(amount));
    if (!(v >= 0) || v > 999999999) { setErr('예산을 숫자로 넣어 주세요'); return false; }
    var r = await client.from('finance_settings').upsert({ id: 1, annual_budget: v, updated_at: new Date().toISOString(), updated_by: S.user.id }, { onConflict: 'id' });
    if (r.error) { setErr(financeErr(r.error)); return false; }
    D.finance = Object.assign({}, D.finance || {}, { annual_budget: v, updated_at: new Date().toISOString() });
    await refresh(true);
    return true;
  }
  async function setOperatingBudget(amount) {   /* v4.3.1: 운영비 예산 (식비 예산과 목간이동 불가) */
    if (!isExec()) { setErr('예산 수정은 팀장·임원만 할 수 있어요'); return false; }
    var v = Math.round(Number(amount));
    if (!(v >= 0) || v > 999999999) { setErr('예산을 숫자로 넣어 주세요'); return false; }
    var r = await client.from('finance_settings').upsert({ id: 1, operating_budget: v, updated_at: new Date().toISOString(), updated_by: S.user.id }, { onConflict: 'id' });
    if (r.error) { setErr(financeErr(r.error)); return false; }
    D.finance = Object.assign({}, D.finance || {}, { operating_budget: v, updated_at: new Date().toISOString() });
    await refresh(true);
    return true;
  }
  async function setTeamDuesBudget(amount) {   /* v4.3.2: 팀 회비 수입/이월 (식비·중앙예산과 목간이동 불가) */
    if (!isExec()) { setErr('예산 수정은 팀장·임원만 할 수 있어요'); return false; }
    var v = Math.round(Number(amount));
    if (!(v >= 0) || v > 999999999) { setErr('금액을 숫자로 넣어 주세요'); return false; }
    var r = await client.from('finance_settings').upsert({ id: 1, team_dues_budget: v, updated_at: new Date().toISOString(), updated_by: S.user.id }, { onConflict: 'id' });
    if (r.error) { setErr(financeErr(r.error)); return false; }
    D.finance = Object.assign({}, D.finance || {}, { team_dues_budget: v, updated_at: new Date().toISOString() });
    await refresh(true);
    return true;
  }
  /* ── v4.3.3: 구글 시트 3종 Apps Script 웹 앱 URL — finance_settings (임원 전용 RLS)에 보관 ──
     · 공개 JS에 URL을 하드코딩하지 않는다. exec/leader가 로그인하면 loadAll이 자동으로 읽어 와
       localStorage 없이 모든 임원 폰에서 즉시 연결됨 상태가 된다.
     · member는 finance_settings SELECT RLS가 막히므로 이 값이 절대 내려가지 않는다.
     · 주소 변경/해제는 이 함수로만 (exec·leader). 빈 값 = 해제(null). */
  var FIN_HOOK_COLS = { food: 'food_webhook_url', central: 'central_webhook_url', dues: 'dues_webhook_url' };
  function financeHooks() {
    var f = D.finance || {};
    return { food: String(f.food_webhook_url || ''), central: String(f.central_webhook_url || ''), dues: String(f.dues_webhook_url || '') };
  }
  async function setFinanceHook(kind, url) {
    if (!isExec()) { setErr('자동 연결 설정은 팀장·임원만 바꿀 수 있어요'); return false; }
    var col = FIN_HOOK_COLS[kind];
    if (!col) return false;
    var v = String(url || '').trim();
    if (v && !/^https:\/\/script\.google\.com\//i.test(v)) { setErr('Apps Script 웹 앱 주소(https://script.google.com/…/exec)를 넣어 주세요'); return false; }
    var patch = { id: 1, updated_at: new Date().toISOString(), updated_by: S.user.id };
    patch[col] = v || null;
    var r = await client.from('finance_settings').upsert(patch, { onConflict: 'id' });
    if (r.error) { setErr(financeErr(r.error)); return false; }
    var o = {}; o[col] = v;
    D.finance = Object.assign({}, D.finance || {}, o, { updated_at: new Date().toISOString() });
    try { await refresh(true); } catch (e) {}
    return true;
  }
  async function addBudgetItem(item) {
    if (!isExec()) return false;
    var row = {
      item_date: item.item_date || new Date().toISOString().slice(0, 10),
      category: item.category || '기타',
      title: item.title || '',
      amount: Math.max(0, Math.round(Number(item.amount) || 0)),
      memo: item.memo || '',
      receipt_path: item.receipt_path || null,
      created_by: S.user.id
    };
    var r = await client.from('budget_items').insert(row);
    if (r.error) { setErr(financeErr(r.error)); return false; }
    await refresh(true);
    return true;
  }
  async function deleteBudgetItem(id) {
    if (!isExec()) return false;
    var cur = null, list = D.budget || [];
    for (var i = 0; i < list.length; i++) if (list[i].id === id) cur = list[i];
    var r = await client.from('budget_items').delete().eq('id', id);
    if (r.error) { setErr(financeErr(r.error)); return false; }
    if (cur && cur.receipt_path) {
      try { await client.storage.from(RECEIPT_BUCKET).remove([cur.receipt_path]); } catch (e) {}
      delete receiptUrlMap[cur.receipt_path];
    }
    D.budget = (D.budget || []).filter(function (x) { return x.id !== id; });
    await refresh(true);
    return true;
  }

  /* ── v4.0 회비 입금 체크 (dues_members / dues_checks · 실제 임원만) ── */
  function blankDuesMonths() { return ['', '', '', '', '', '', '', '', '', '', '', '']; }
  function normDuesStatus(s) { return (s === 'O' || s === '-') ? s : ''; }
  async function loadDues() {
    if (!client || !S.user || !realIsExec()) { D.dues = { members: [], checks: [] }; return; }
    try {
      var rs = await Promise.all([
        client.from('dues_members').select('*').order('sheet_row', { ascending: true }),
        client.from('dues_checks').select('*')
      ]);
      if (rs[0].error) throw rs[0].error;
      if (rs[1].error) throw rs[1].error;
      D.dues = { members: rs[0].data || [], checks: rs[1].data || [] };
    } catch (e) {
      D.dues = { members: [], checks: [] };
      S.error = (e && e.message) ? e.message : String(e);
    }
  }

  /* 본인 12개월만 — SECURITY DEFINER public.get_my_dues() (다른 팀원 데이터는 서버가 절대 반환하지 않음) */
  async function loadMyDues() {
    if (!client || !S.user) { D.myDues = { loaded: false, matched: false, months: blankDuesMonths(), paid_count: 0 }; return; }
    try {
      var r = await client.rpc('get_my_dues');
      if (r.error) throw r.error;
      var j = r.data || {};
      var months = Array.isArray(j.months) ? j.months.slice(0, 12).map(normDuesStatus) : [];
      while (months.length < 12) months.push('');
      D.myDues = { loaded: true, matched: !!j.matched, months: months, paid_count: Number(j.paid_count) || 0 };
    } catch (e) {
      D.myDues = { loaded: false, matched: false, months: blankDuesMonths(), paid_count: 0, error: (e && e.message) ? e.message : String(e) };
    }
  }

  async function setDuesCheck(memberId, month, status) {
    if (!isExec()) return false;
    var m = Number(month), st = normDuesStatus(status);
    if (!memberId || !(m >= 1 && m <= 12)) return false;
    var now = new Date().toISOString();
    var row = { member_id: memberId, month: m, status: st, updated_at: now, updated_by: S.user.id };
    var r = await client.from('dues_checks').upsert(row, { onConflict: 'member_id,month' });
    if (r.error) { setErr(r.error); return false; }
    var found = false;
    for (var i = 0; i < D.dues.checks.length; i++) {
      if (D.dues.checks[i].member_id === memberId && Number(D.dues.checks[i].month) === m) {
        D.dues.checks[i].status = st; D.dues.checks[i].updated_at = now; D.dues.checks[i].updated_by = S.user.id; found = true; break;
      }
    }
    if (!found) D.dues.checks.push({ member_id: memberId, month: m, status: st, updated_at: now, updated_by: S.user.id });
    notify();
    return true;
  }

  /* 시트에서 불러오기 등 일괄 반영 — items: [{member_id, month, status}] */
  async function setDuesBulk(items) {
    if (!isExec()) return false;
    if (!items || !items.length) return true;
    var now = new Date().toISOString();
    var rows = [];
    for (var i = 0; i < items.length; i++) {
      var it = items[i] || {};
      var m = Number(it.month);
      if (!it.member_id || !(m >= 1 && m <= 12)) continue;
      rows.push({ member_id: it.member_id, month: m, status: normDuesStatus(it.status), updated_at: now, updated_by: S.user.id });
    }
    if (!rows.length) return true;
    var r = await client.from('dues_checks').upsert(rows, { onConflict: 'member_id,month' });
    if (r.error) { setErr(r.error); return false; }
    await loadDues();
    notify();
    return true;
  }

  /* ── v4.3.10: 회비 입금 계좌 (dues_account_info · SELECT is_approved() · CUD is_exec()) ──
     finance_settings(임원 전용 웹훅 URL)와 분리된 전용 테이블 · 공개 JS에 계좌번호를 두지 않는다. */
  function blankDuesAccount() { return { loaded: false, bank: '', account_number: '', holder: '', note: '', updated_at: null }; }
  function normDuesAccount(r) {
    return {
      loaded: true,
      bank: String((r && r.bank) || '').trim(),
      account_number: String((r && r.account_number) || '').trim(),
      holder: String((r && r.holder) || '').trim(),
      note: String((r && r.note) || '').trim(),
      updated_at: (r && r.updated_at) || null
    };
  }
  async function loadDuesAccount() {
    if (!client || !S.user) { D.duesAccount = blankDuesAccount(); return; }
    try {
      var r = await client.from('dues_account_info').select('bank,account_number,holder,note,updated_at').eq('id', 1).maybeSingle();
      if (r.error) throw r.error;
      D.duesAccount = normDuesAccount(r.data || null);
    } catch (e) {
      if (!D.duesAccount || !D.duesAccount.loaded) D.duesAccount = blankDuesAccount();
      D.duesAccount.error = (e && e.message) ? e.message : String(e);
    }
  }
  async function setDuesAccount(info) {
    if (!client || !S.user) { setErr('로그인 후 이용할 수 있어요'); return false; }
    if (!isExec()) { setErr('계좌 수정은 팀장·임원만 할 수 있어요'); return false; }
    var bank = String((info && info.bank) || '').trim();
    var num = String((info && info.account_number) || '').trim();
    var holder = String((info && info.holder) || '').trim();
    var note = String((info && info.note) || '').trim();
    if (!bank) { setErr('은행 이름을 넣어 주세요'); return false; }
    if (bank.length > 30) { setErr('은행 이름은 30자까지 넣을 수 있어요'); return false; }
    if (!num || !/\d/.test(num)) { setErr('계좌번호를 숫자로 넣어 주세요'); return false; }
    if (num.length > 40) { setErr('계좌번호가 너무 길어요'); return false; }
    if (holder.length > 30 || note.length > 60) { setErr('예금주·안내 문구가 너무 길어요'); return false; }
    var now = new Date().toISOString();
    var r = await client.from('dues_account_info').upsert({ id: 1, bank: bank, account_number: num, holder: holder, note: note, updated_at: now, updated_by: S.user.id }, { onConflict: 'id' });
    if (r.error) {
      var m = (r.error && r.error.message) ? r.error.message : String(r.error);
      if ((r.error && (r.error.code === '42501' || r.error.code === 'PGRST301')) || /row-level security|permission denied/i.test(m)) setErr('계좌 수정은 팀장·임원만 할 수 있어요');
      else if (/Failed to fetch|NetworkError/i.test(m)) setErr('인터넷 연결을 확인해 주세요');
      else setErr('계좌를 저장하지 못했어요: ' + m);
      return false;
    }
    D.duesAccount = { loaded: true, bank: bank, account_number: num, holder: holder, note: note, updated_at: now };
    notify();
    try { await refresh(true); } catch (e) {}
    return true;
  }

  /* ── 기도제목 (prayer_requests / prayer_amens / prayer_exec_notes) ── */
  async function savePrayer(month, body) {
    if (!S.user) return false;
    var text = String(body || '').trim();
    if (!text) { setErr('기도제목 내용을 적어 주세요'); return false; }
    if (text.length > 1000) { setErr('1000자까지 쓸 수 있어요'); return false; }
    var r = await client.from('prayer_requests').upsert({
      month_key: month || currentMonth(), user_id: S.user.id, author_name: authorLabel(), body: text
    }, { onConflict: 'month_key,user_id' });
    if (r.error) { setErr(r.error); return false; }
    await loadPrayers(month || currentMonth()); await loadAll(); notify();
    return true;
  }
  async function deletePrayer(id) {
    if (!S.user) return false;
    var r = await client.from('prayer_requests').delete().eq('id', id);
    if (r.error) { setErr(r.error); return false; }
    await loadPrayers(S.prayerMonth); await loadAll(); notify();
    return true;
  }
  async function saveExecPrayer(month, body) {
    if (!S.user) return false;
    var text = String(body || '').trim();
    if (!text) { setErr('기도제목 내용을 적어 주세요'); return false; }
    if (text.length > 1000) { setErr('1000자까지 쓸 수 있어요'); return false; }
    var r = await client.from('prayer_exec_notes').upsert({
      month_key: month || currentMonth(), user_id: S.user.id, author_name: authorLabel(), body: text
    }, { onConflict: 'month_key,user_id' });
    if (r.error) { setErr(r.error); return false; }
    await loadPrayers(month || currentMonth()); notify();
    return true;
  }
  async function deleteExecPrayer(month) {
    if (!S.user) return false;
    var m = month || S.prayerMonth || currentMonth();
    var r = await client.from('prayer_exec_notes').delete().eq('month_key', m).eq('user_id', S.user.id);
    if (r.error) { setErr(r.error); return false; }
    await loadPrayers(m); notify();
    return true;
  }
  async function toggleAmen(prayerId) {
    if (!S.user) return false;
    var mine = false;
    for (var i = 0; i < D.prayerAmens.length; i++) if (D.prayerAmens[i].prayer_id === prayerId && D.prayerAmens[i].user_id === S.user.id) mine = true;
    var r;
    if (mine) r = await client.from('prayer_amens').delete().eq('prayer_id', prayerId).eq('user_id', S.user.id);
    else r = await client.from('prayer_amens').insert({ prayer_id: prayerId, user_id: S.user.id });
    if (r.error) { setErr(r.error); return false; }
    await loadPrayers(S.prayerMonth); notify();
    return true;
  }
  function amensFor(prayerId) {
    var n = 0, mine = false;
    for (var i = 0; i < D.prayerAmens.length; i++) {
      if (D.prayerAmens[i].prayer_id === prayerId) {
        n++;
        if (S.user && D.prayerAmens[i].user_id === S.user.id) mine = true;
      }
    }
    return { count: n, mine: mine };
  }
  function myPrayer(month) {
    if (!S.user) return null;
    for (var i = 0; i < D.prayers.length; i++) if (D.prayers[i].user_id === S.user.id) return D.prayers[i];
    return null;
  }
  function myExecPrayer(month) {
    if (!S.user) return null;
    for (var i = 0; i < D.execPrayers.length; i++) if (D.execPrayers[i].user_id === S.user.id) return D.execPrayers[i];
    return null;
  }

  function setErr(e) {
    S.error = (e && e.message) ? e.message : String(e);
    notify();
  }
  function clearError() { S.error = null; }

  /* ───────────── auth ───────────── */
  async function loadProfile() {
    if (!client || !S.user) return;
    var r = await client.from('profiles').select('*').eq('id', S.user.id).maybeSingle();
    if (!r.error && r.data) S.profile = r.data;
    if (!S.profile) {
      /* 트리거가 늦었을 경우를 대비한 1회 재시도 */
      await new Promise(function (res) { setTimeout(res, 600); });
      var r2 = await client.from('profiles').select('*').eq('id', S.user.id).maybeSingle();
      if (!r2.error && r2.data) S.profile = r2.data;
    }
    S.role = S.user ? normalizeRole(S.profile && S.profile.role) : 'guest';
    S.approval = S.user ? normalizeApproval(S.profile && S.profile.approval_status) : 'approved';
  }

  async function signIn(email, password) {
    clearError();
    var r = await client.auth.signInWithPassword({ email: email.trim(), password: password });
    if (r.error) { S.error = translateAuthError(r.error.message); notify(); return false; }
    return true;
  }
  async function signUp(email, password, displayName, part) {
    clearError();
    var r = await client.auth.signUp({
      email: email.trim(), password: password,
      options: { data: { display_name: (displayName || '').trim(), part: (part || '').trim() } }
    });
    if (r.error) { S.error = translateAuthError(r.error.message); notify(); return false; }
    if (!r.data.session) {
      /* 확인 메일 설정이 켜져 있는 경우 */
      S.error = '가입 확인 메일을 보냈어요. 메일의 확인 링크를 누른 뒤 로그인해 주세요.';
      notify();
      return false;
    }
    return true;
  }
  async function signOut() {
    try { await client.auth.signOut(); } catch (e) {}
    S.session = null; S.user = null; S.profile = null; S.role = 'guest'; S.ready = false;
    clearPreview();
    clearData();
    notify();
  }
  function translateAuthError(msg) {
    var m = String(msg || '');
    if (/Invalid login credentials/i.test(m)) return '이메일 또는 비밀번호가 맞지 않아요';
    if (/Email not confirmed/i.test(m)) return '이메일 확인이 아직 안 됐어요. 확인 메일의 링크를 눌러 주세요';
    if (/User already registered/i.test(m)) return '이미 가입된 이메일이에요. 로그인해 주세요';
    if (/Password should be at least/i.test(m)) return '비밀번호는 6자 이상이어야 해요';
    if (/Unable to validate email/i.test(m)) return '이메일 형식을 확인해 주세요';
    if (/rate limit/i.test(m)) return '잠시 요청이 많아요. 1분 뒤 다시 시도해 주세요';
    if (/Failed to fetch|NetworkError/i.test(m)) return '인터넷 연결을 확인해 주세요';
    return '오류: ' + m;
  }

  /* ───────────── realtime ───────────── */
  var syncTimer = null;
  function scheduleSync() {
    if (syncTimer) clearTimeout(syncTimer);
    syncTimer = setTimeout(async function () {
      if (!S.user) return;
      await loadAll();
      notify();
    }, 260);
  }

  var channel = null;
  var calChannel = null;
  var duesChannel = null;
  var resubTimer = null;
  async function syncRealtimeAuth() {
    try {
      if (client && client.realtime && client.realtime.setAuth && S.session && S.session.access_token) {
        await client.realtime.setAuth(S.session.access_token);
      }
    } catch (e) {}
  }
  async function subscribeRealtime() {
    if (!client || !S.user) return;
    /* 반드시 로그인 토큰으로 realtime 인증을 끝낸 뒤 채널을 연다 (anon 토큰으로 join되면 RLS 때문에 이벤트가 안 옴) */
    await syncRealtimeAuth();
    if (channel) { try { client.removeChannel(channel); } catch (e) {} channel = null; }
    /* 주의: profiles · exec_notes · budget_items는 RLS 정책(security definer is_exec()) 때문에
       Realtime 구독에 함께 넣으면 그 채널의 이벤트 전체가 끊긴다 → 이 셋은 실시간 구독에서 제외하고
       로그인·새로고침·동작 시마다 조회한다. */
    var tables = ['worship_contis', 'conti_songs', 'conti_comments',
      'prayer_requests', 'prayer_amens', 'prayer_exec_notes', 'team_notices', 'sheet_music', 'dues_account_info'];
    var ch = client.channel('rejoice-v3');
    channel = ch;
    tables.forEach(function (t) {
      ch.on('postgres_changes', { event: '*', schema: 'public', table: t }, function (payload) { S.events = (S.events || 0) + 1; S.lastEvent = t + ':' + (payload && payload.eventType); scheduleSync(); });
    });
    ch.subscribe(function (status, err) {
      S.channelStatus = status;
      if (status === 'SUBSCRIBED') { S.reconnects = 0; }
      if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT' || status === 'CLOSED') {
        if (S.user && channel === ch) {
          if (resubTimer) clearTimeout(resubTimer);
          resubTimer = setTimeout(function () { if (S.user) subscribeRealtime(); }, 2500);
        }
      }
    });
    openCalendarChannel();
    if (realIsExec()) openDuesChannel();
  }

  /* v4.0 dues_members · dues_checks 전용 채널 — SELECT RLS에 is_exec()가 들어가므로 메인 채널과 분리(실제 임원만 구독) */
  async function openDuesChannel() {
    if (!client || !S.user || !realIsExec()) return;
    if (duesChannel) { try { client.removeChannel(duesChannel); } catch (e) {} duesChannel = null; }
    var ch = client.channel('rejoice-v3-dues');
    duesChannel = ch;
    ['dues_members', 'dues_checks', 'finance_settings'].forEach(function (t) {
      ch.on('postgres_changes', { event: '*', schema: 'public', table: t }, function (payload) {
        S.events = (S.events || 0) + 1; S.lastEvent = t + ':' + (payload && payload.eventType);
        scheduleSync();
      });
    });
    ch.subscribe(function (status) { S.duesChannelStatus = status; });
  }

  /* v3.5 calendar_events 전용 채널 — SELECT RLS에 is_exec()가 들어가므로 메인 채널과 분리한다.
     (실서버 검증: member는 scope='member' 이벤트만 수신 · exec 일정은 전달되지 않음 · 메인 채널 이벤트에 영향 없음) */
  async function openCalendarChannel() {
    if (!client || !S.user) return;
    if (calChannel) { try { client.removeChannel(calChannel); } catch (e) {} calChannel = null; }
    var ch = client.channel('rejoice-v3-cal');
    calChannel = ch;
    ch.on('postgres_changes', { event: '*', schema: 'public', table: 'calendar_events' }, function (payload) {
      S.events = (S.events || 0) + 1; S.lastEvent = 'calendar_events:' + (payload && payload.eventType);
      scheduleSync();
    });
    ch.subscribe(function (status) { S.calChannelStatus = status; });
  }

  /* ───────────── v4.3 Web Push 구독 (이 기기) ───────────── */
  async function loadMyPush() {
    if (!client || !S.user) { D.pushSubs = []; return; }
    try {
      var r = await client.from('push_subscriptions').select('*');
      if (r.error) throw r.error;
      D.pushSubs = r.data || [];
    } catch (e) { D.pushSubs = D.pushSubs || []; }
  }
  async function savePushSubscription(sub) {
    if (!client || !S.user || !isApproved()) return { ok: false, error: 'not_approved' };
    if (!sub || !sub.endpoint || !sub.p256dh || !sub.auth) return { ok: false, error: 'bad_subscription' };
    var row = {
      user_id: S.user.id,
      endpoint: sub.endpoint,
      p256dh: sub.p256dh,
      auth: sub.auth,
      notify_notices: sub.notify_notices !== false,
      notify_conti: sub.notify_conti !== false,
      notify_approval: sub.notify_approval !== false,
      notify_prayer: !!sub.notify_prayer
    };
    try {
      var r = await client.from('push_subscriptions').upsert(row, { onConflict: 'endpoint' }).select();
      if (r.error) return { ok: false, error: r.error.message };
      await loadMyPush();
      return { ok: true, data: r.data };
    } catch (e) { return { ok: false, error: String((e && e.message) || e) }; }
  }
  async function updatePushPrefs(id, patch) {
    if (!client || !S.user || !id) return { ok: false, error: 'bad_id' };
    try {
      var r = await client.from('push_subscriptions').update(patch).eq('id', id).select();
      if (r.error) return { ok: false, error: r.error.message };
      await loadMyPush();
      return { ok: true, data: r.data };
    } catch (e) { return { ok: false, error: String((e && e.message) || e) }; }
  }
  async function deletePushSubscription(id) {
    if (!client || !S.user || !id) return { ok: false };
    try {
      var r = await client.from('push_subscriptions').delete().eq('id', id);
      if (r.error) return { ok: false, error: r.error.message };
      await loadMyPush();
      return { ok: true };
    } catch (e) { return { ok: false, error: String((e && e.message) || e) }; }
  }
  async function sendTestPush() {
    var tok = (S.session && S.session.access_token) || '';
    if (!tok) return { ok: false, error: 'not_logged_in' };
    try {
      var res = await fetch(cfg.url + '/functions/v1/send-push', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'apikey': cfg.anonKey, 'Authorization': 'Bearer ' + tok },
        body: JSON.stringify({ event: 'test' })
      });
      var j = null;
      try { j = await res.json(); } catch (e) { j = null; }
      if (!res.ok) return { ok: false, error: (j && (j.error || j.message)) || ('HTTP ' + res.status), status: res.status };
      return j || { ok: true };
    } catch (e) { return { ok: false, error: String((e && e.message) || e) }; }
  }
  /* 백그라운드 복귀 시 실시간 채널이 끊겨 있으면 다시 연결 */
  function reconnectRealtime() {
    if (!client || !S.user || !isApproved()) return false;
    if (S.channelStatus === 'SUBSCRIBED') return false;
    try { subscribeRealtime(); return true; } catch (e) { return false; }
  }

  /* ───────────── init ───────────── */
  async function init() {
    if (!configured) { S.ready = true; notify(); return; }
    client = window.supabase.createClient(cfg.url, cfg.anonKey, {
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false, storageKey: 'rejoice.v3.auth' }
    });
    S.client = client;

    try {
      var s = await client.auth.getSession();
      S.session = s.data && s.data.session ? s.data.session : null;
      S.user = S.session ? S.session.user : null;
    } catch (e) { S.user = null; }

    client.auth.onAuthStateChange(function (evt, session) {
      var prev = S.user ? S.user.id : null;
      S.session = session || null;
      S.user = session ? session.user : null;
      var next = S.user ? S.user.id : null;
      if (next !== prev) {
        if (!S.user) {
          S.role = 'guest'; S.approval = 'approved'; S.profile = null; S.ready = false; clearPreview(); clearData();
          if (channel) { try { client.removeChannel(channel); } catch (e) {} channel = null; }
          if (calChannel) { try { client.removeChannel(calChannel); } catch (e) {} calChannel = null; }
          if (duesChannel) { try { client.removeChannel(duesChannel); } catch (e) {} duesChannel = null; }
          notify();
        } else {
          (async function () {
            await syncRealtimeAuth();
            await loadProfile();
            notify();
            if (!isApproved()) { S.ready = true; notify(); return; }   /* v4.2: 승인 대기·거절 — 데이터 로드·구독 안 함 */
            await loadAll();
            notify();
            await subscribeRealtime();
          })();
        }
      }
    });

    if (S.user) {
      await syncRealtimeAuth();
      await loadProfile();
      notify();
      if (isApproved()) {
        await loadAll();
        notify();
        await subscribeRealtime();
      }
    }
    S.ready = true;
    notify();
  }

  window.addEventListener('online', function () { S.online = true; if (S.user) refresh(true); });
  window.addEventListener('offline', function () { S.online = false; notify(); });

  /* ───────────── export ───────────── */
  window.RejoiceCloud = {
    S: S, D: D,
    init: init,
    onChange: onChange,
    configured: function () { return configured; },
    ready: function () { return S.ready; },
    role: role, isLoggedIn: isLoggedIn, isExec: isExec, isLeader: isLeader, profile: profile,
    approvalStatus: approvalStatus, isApproved: isApproved, checkApproval: checkApproval,
    realIsExec: realIsExec, realIsLeader: realIsLeader, isPreview: isPreview, setPreview: setPreview, clearPreview: clearPreview,
    displayName: displayName, authorLabel: authorLabel,
    lastSync: lastSync, currentMonth: currentMonth,
    /* data */
    contiDates: contiDates, contiRow: contiRow, contiFor: contiFor, songsFor: songsFor, commentsFor: commentsFor,
    myPrayer: myPrayer, myExecPrayer: myExecPrayer, amensFor: amensFor,
    notices: notices, events: events, eventsFor: eventsFor, eventById: eventById,
    sheets: sheets, sheetById: sheetById, sheetUrl: sheetUrl, prepareSheetUrl: prepareSheetUrl, resolveSheetUrls: resolveSheetUrls,
    /* mutations */
    ensureConti: ensureConti, saveOrder: saveOrder, updateContiMeta: updateContiMeta,
    createConti: createConti, updateContiInfo: updateContiInfo, duplicateConti: duplicateConti, deleteConti: deleteConti, reorderSongs: reorderSongs,
    moveConti: moveConti, importConti: importConti,
    uploadSheet: uploadSheet, addSheetLink: addSheetLink, deleteSheet: deleteSheet,
    upsertSong: upsertSong, deleteSong: deleteSong, saveSections: saveSections, updateSongKey: updateSongKey,
    setCheck: function () { return false; }, addComment: addComment, deleteComment: deleteComment,
    setRole: setRole, setUserApproval: setUserApproval, removeTeamMember: removeTeamMember, updateMyProfile: updateMyProfile, updateMyDisplayName: updateMyDisplayName,
    addNotice: addNotice, updateNotice: updateNotice, toggleNoticePin: toggleNoticePin, deleteNotice: deleteNotice,
    addCalendarEvent: addCalendarEvent, updateCalendarEvent: updateCalendarEvent, deleteCalendarEvent: deleteCalendarEvent,
    saveExecDoc: saveExecDoc, deleteExecDoc: deleteExecDoc,
    addBudgetItem: addBudgetItem, deleteBudgetItem: deleteBudgetItem,
    setAnnualBudget: setAnnualBudget, financeBudget: financeBudget,
    setOperatingBudget: setOperatingBudget, financeOpsBudget: financeOpsBudget,
    setTeamDuesBudget: setTeamDuesBudget, financeTeamBudget: financeTeamBudget,
    setFinanceHook: setFinanceHook, financeHooks: financeHooks,
    uploadReceipt: uploadReceipt, deleteReceipt: deleteReceipt, receiptUrl: receiptUrl, prepareReceiptUrl: prepareReceiptUrl,
    loadDues: loadDues, loadMyDues: loadMyDues, setDuesCheck: setDuesCheck, setDuesBulk: setDuesBulk,
    loadDuesAccount: loadDuesAccount, setDuesAccount: setDuesAccount,
    loadMyPush: loadMyPush, savePushSubscription: savePushSubscription, updatePushPrefs: updatePushPrefs,
    deletePushSubscription: deletePushSubscription, sendTestPush: sendTestPush, reconnectRealtime: reconnectRealtime,
    loadPrayers: loadPrayers, savePrayer: savePrayer, deletePrayer: deletePrayer,
    saveExecPrayer: saveExecPrayer, deleteExecPrayer: deleteExecPrayer, toggleAmen: toggleAmen,
    getChannel: function () { return channel; },
    getCalendarChannel: function () { return calChannel; },
    getDuesChannel: function () { return duesChannel; },
    /* auth */
    signIn: signIn, signUp: signUp, signOut: signOut,
    clearError: clearError,
    refresh: refresh
  };
})();
