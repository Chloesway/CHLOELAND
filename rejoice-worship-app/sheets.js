/* REJOICE 찬양팀 2027 — sheets.js v3.5
   구글 드라이브(스프레드시트) 2종을 실시간 CORS(gviz CSV)로 바로 읽어 달력에 반영
     1) 리조이스 순서정리표(2027) · 탭 '월별 순서' → 날짜별 찬양팀 순서(인도자·보컬·건반·베이스·일렉·드럼·추가 / 예배 없음)
     2) 리조이스 생일 달력(2027) · 탭 '생일 달력'  → 날짜별 생일자(이름·기수·파트)
   - 달력을 열 때 자동 fetch · '순서표·생일 새로고침' 버튼 · 마지막 동기화 시각
   - 오프라인 대비 localStorage 캐시(rejoice.v3.sheets.order / rejoice.v3.sheets.birthday)
*/
(function () {
  'use strict';

  var ORDER_ID = '1_isNfN4OY8nCwd4gJSSF-4gBI6wF1URq_WT6wnVh1B4';
  var ORDER_TAB = '월별 순서';
  var BDAY_ID = '17APXLCR5jxrg1lRJ8Qghe1HIbc0ZYqaoZTvhV7IySoU';
  var BDAY_TAB = '생일 달력';
  var YEAR = 2027;
  var K_ORDER = 'rejoice.v3.sheets.order';
  var K_BDAY = 'rejoice.v3.sheets.birthday';
  var ROLE_ORDER = ['인도자', '보컬', '건반', '베이스', '일렉', '드럼', '추가'];

  var S = {
    loaded: false, loading: false, at: 0, orderAt: 0, bdayAt: 0,
    error: null, orderError: null, bdayError: null, fromCache: false, attempts: 0
  };
  var ORDER = null;   /* { '2027-01-15': { date, none, note, roles: [{role, names:[]}] } } */
  var BDAYS = [];     /* [{ month, day, name, info }] */
  var listeners = [];
  var inflight = null;

  function onChange(fn) { if (typeof fn === 'function') listeners.push(fn); }
  function notify() { for (var i = 0; i < listeners.length; i++) { try { listeners[i](); } catch (e) {} } }

  function pad2(n) { return String(n).padStart(2, '0'); }
  function clean(s) { return String(s == null ? '' : s).replace(/\u00a0/g, ' ').replace(/\r/g, '').trim(); }

  /* ── CSV 파서 (따옴표·줄바꿈 포함 셀 처리) ── */
  function parseCSV(text) {
    var rows = [], row = [], cur = '', inQ = false;
    var t = String(text || '').replace(/^\ufeff/, '');
    for (var i = 0; i < t.length; i++) {
      var ch = t[i];
      if (inQ) {
        if (ch === '"') {
          if (t[i + 1] === '"') { cur += '"'; i++; }
          else inQ = false;
        } else cur += ch;
      } else if (ch === '"') {
        inQ = true;
      } else if (ch === ',') {
        row.push(cur); cur = '';
      } else if (ch === '\n') {
        row.push(cur); cur = '';
        rows.push(row); row = [];
      } else if (ch !== '\r') {
        cur += ch;
      }
    }
    if (cur.length || row.length) { row.push(cur); rows.push(row); }
    return rows;
  }

  /* ── 순서정리표 '월별 순서' 파서 ──
     월 헤더(1월..12월) → '파트' 행(날짜: '1월 15일 (금)') → 일정 행('예배 없음' 등) → '이름' 행
     → 역할 행(인도자 / 보컬 / 건반 / 베이스 / 일렉 / 드럼 / 추가 …) → '지원자' 행에서 종료 */
  function parseOrder(rows) {
    var out = {};
    var i = 0;
    while (i < rows.length) {
      var r = rows[i] || [];
      var c1 = clean(r[1]);
      var next1 = clean(((rows[i + 1] || [])[1]));
      var isHeader = /^\d{1,2}월/.test(c1) && next1 === '파트';
      if (!isHeader) { i++; continue; }

      var dr = rows[i + 1] || [];
      var dates = [];
      for (var c = 2; c < dr.length; c++) {
        var dm = clean(dr[c]).match(/^(\d{1,2})월\s*(\d{1,2})일/);
        if (dm) {
          var date = YEAR + '-' + pad2(+dm[1]) + '-' + pad2(+dm[2]);
          dates.push({ date: date, col: c });
          out[date] = { date: date, none: false, note: '', roles: [], _map: {} };
        }
      }
      i += 2; /* 파트 행 다음부터 */
      if (!dates.length) { continue; }

      /* '이름' 행 전까지 = 그날 일정(예배 없음 / 수련회 메모 등) */
      while (i < rows.length) {
        var nr = rows[i] || [];
        if (clean(nr[dates[0].col]) === '이름') { i++; break; }
        for (var di = 0; di < dates.length; di++) {
          var dv = clean(nr[dates[di].col]);
          if (!dv) continue;
          var ent = out[dates[di].date];
          if (dv.indexOf('예배 없음') >= 0) ent.none = true;
          ent.note = ent.note ? (ent.note + ' · ' + dv) : dv;
        }
        i++;
      }

      /* 역할 행 (지원자 행 / 다음 달 헤더에서 종료) */
      var curRole = null;
      while (i < rows.length) {
        var pr = rows[i] || [];
        var pc1 = clean(pr[1]);
        var pn1 = clean(((rows[i + 1] || [])[1]));
        if (pc1 === '지원자') break;
        if (/^\d{1,2}월/.test(pc1) && pn1 === '파트') break;
        if (pc1) curRole = pc1;
        if (curRole && pc1 !== '이름') {
          for (var dj = 0; dj < dates.length; dj++) {
            var nm = clean(pr[dates[dj].col]);
            if (!nm) continue;
            var ent2 = out[dates[dj].date];
            var names = nm.split(/[,\n\/]/).map(clean).filter(function (x) { return x && x !== '예배 없음'; });
            if (!names.length) continue;
            var key = curRole.replace(/\s+/g, '');
            if (!ent2._map[key]) ent2._map[key] = { role: curRole, names: [] };
            for (var ni = 0; ni < names.length; ni++) {
              if (ent2._map[key].names.indexOf(names[ni]) < 0) ent2._map[key].names.push(names[ni]);
            }
          }
        }
        i++;
      }
    }

    /* _map → roles(역할 순서대로) */
    Object.keys(out).forEach(function (d) {
      var e = out[d], rest = [];
      ROLE_ORDER.forEach(function (rn) {
        var k = rn.replace(/\s+/g, '');
        if (e._map[k]) { e.roles.push(e._map[k]); delete e._map[k]; }
      });
      Object.keys(e._map).forEach(function (k) { rest.push(e._map[k]); });
      e.roles = e.roles.concat(rest);
      delete e._map;
    });
    return out;
  }

  /* ── 생일 달력 '생일 달력' 파서 ──
     월 헤더('1월' … '12월')가 있는 열을 기억 → 같은 열의 '7일 (목)' / 이름 / '18기 · 엔지니어' */
  function parseBirthdays(rows) {
    var list = [], seen = {};
    var monthAt = {};
    for (var i = 0; i < rows.length; i++) {
      var r = rows[i] || [];
      for (var c = 0; c < r.length; c++) {
        var mm = clean(r[c]).match(/^(\d{1,2})월$/);
        if (mm && +mm[1] >= 1 && +mm[1] <= 12) monthAt[c] = +mm[1];
      }
      for (var key in monthAt) {
        var cc = +key;
        var dm = clean(r[cc]).match(/^(\d{1,2})일/);
        if (!dm) continue;
        var name = clean(r[cc + 1]);
        if (!name || name.indexOf('생일자') >= 0) continue;
        var info = clean(r[cc + 2]);
        var k = monthAt[cc] + '-' + (+dm[1]) + '-' + name;
        if (seen[k]) continue;
        seen[k] = 1;
        list.push({ month: monthAt[cc], day: +dm[1], name: name, info: info });
      }
    }
    list.sort(function (a, b) { return (a.month - b.month) || (a.day - b.day) || String(a.name).localeCompare(String(b.name)); });
    return list;
  }

  function orderUrl() {
    return 'https://docs.google.com/spreadsheets/d/' + ORDER_ID + '/gviz/tq?tqx=out:csv&sheet=' +
      encodeURIComponent(ORDER_TAB) + '&_=' + Date.now();
  }
  function bdayUrl() {
    return 'https://docs.google.com/spreadsheets/d/' + BDAY_ID + '/gviz/tq?tqx=out:csv&sheet=' +
      encodeURIComponent(BDAY_TAB) + '&_=' + Date.now();
  }

  function readCache(key) {
    try { var raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : null; } catch (e) { return null; }
  }
  function writeCache(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
  }

  function loadCache() {
    var co = readCache(K_ORDER);
    if (co && co.data && typeof co.data === 'object') {
      ORDER = co.data; S.orderAt = co.at || 0;
      if (!S.at || (co.at || 0) > S.at) S.at = co.at || 0;
    }
    var cb = readCache(K_BDAY);
    if (cb && Array.isArray(cb.data)) {
      BDAYS = cb.data; S.bdayAt = cb.at || 0;
      if (!S.at || (cb.at || 0) > S.at) S.at = cb.at || 0;
    }
    if (ORDER || BDAYS.length) S.loaded = true;
  }

  function fetchText(url) {
    return fetch(url, { method: 'GET', cache: 'no-store', credentials: 'omit' }).then(function (res) {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res.text();
    });
  }

  async function doFetch() {
    S.loading = true; S.attempts = (S.attempts || 0) + 1;
    S.orderError = null; S.bdayError = null; S.error = null;
    var okOrder = false, okBday = false;
    var now = Date.now();
    try {
      var res = await Promise.allSettled([fetchText(orderUrl()), fetchText(bdayUrl())]);
      if (res[0].status === 'fulfilled') {
        var txt = res[0].value || '';
        if (/<html/i.test(txt.slice(0, 200))) throw new Error('시트 응답 오류');
        ORDER = parseOrder(parseCSV(txt));
        S.orderAt = now; okOrder = true;
        writeCache(K_ORDER, { at: now, data: ORDER });
      } else { S.orderError = (res[0].reason && res[0].reason.message) || '순서표 연결 실패'; }
      if (res[1].status === 'fulfilled') {
        var txt2 = res[1].value || '';
        if (/<html/i.test(txt2.slice(0, 200))) throw new Error('시트 응답 오류');
        BDAYS = parseBirthdays(parseCSV(txt2));
        S.bdayAt = now; okBday = true;
        writeCache(K_BDAY, { at: now, data: BDAYS });
      } else { S.bdayError = (res[1].reason && res[1].reason.message) || '생일 달력 연결 실패'; }
      S.fromCache = !(okOrder || okBday);
      if (okOrder || okBday) {
        S.at = Math.max(S.orderAt || 0, S.bdayAt || 0);
        S.loaded = true;
      }
      if (S.orderError || S.bdayError) {
        S.error = (S.orderError ? '순서표' : '') + (S.orderError && S.bdayError ? ' · ' : '') + (S.bdayError ? '생일 달력' : '') + ' 연결 실패';
      }
    } catch (e) {
      S.error = (e && e.message) || String(e);
      S.fromCache = true;
    } finally {
      S.loading = false;
      notify();
    }
    return !!(okOrder || okBday);
  }

  /* load(): 달력 열 때 자동 — 최근 15초 안에 받았으면 건너뜀 · refresh(): 무조건 새로 */
  function load() {
    if (inflight) return inflight;
    if (S.loaded && S.at && (Date.now() - S.at) < 15000 && !S.error) return Promise.resolve(true);
    inflight = doFetch().then(function (r) { inflight = null; return r; }, function () { inflight = null; return false; });
    return inflight;
  }
  function refresh() {
    if (inflight) return inflight;
    inflight = doFetch().then(function (r) { inflight = null; return r; }, function () { inflight = null; return false; });
    return inflight;
  }

  /* ── 조회 ── */
  function orderFor(dateStr) {
    if (!ORDER) return null;
    return ORDER[dateStr] || null;
  }
  function birthdaysOn(dateStr) {
    if (!BDAYS || !BDAYS.length) return [];
    var p = String(dateStr).split('-');
    var m = +p[1], d = +p[2];
    return BDAYS.filter(function (b) { return b.month === m && b.day === d; });
  }
  function birthdayDaysOfMonth(monthNum) {
    var map = {};
    (BDAYS || []).forEach(function (b) { if (b.month === monthNum) { map[b.day] = (map[b.day] || []).concat([b]); } });
    return map;
  }
  function lastSyncAt() { return S.at || 0; }
  function hasOrder() { return !!ORDER; }
  function hasBirthdays() { return !!(BDAYS && BDAYS.length); }

  loadCache();

  window.RejoiceSheets = {
    S: S,
    ORDER_ID: ORDER_ID, BDAY_ID: BDAY_ID, ORDER_TAB: ORDER_TAB, BDAY_TAB: BDAY_TAB,
    parseCSV: parseCSV, parseOrder: parseOrder, parseBirthdays: parseBirthdays,
    onChange: onChange, load: load, refresh: refresh,
    orderFor: orderFor, birthdaysOn: birthdaysOn, birthdayDaysOfMonth: birthdayDaysOfMonth,
    lastSyncAt: lastSyncAt, hasOrder: hasOrder, hasBirthdays: hasBirthdays
  };
})();
