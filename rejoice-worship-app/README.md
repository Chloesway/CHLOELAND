# REJOICE 찬양팀 2027 — v3.8

REJOICE 찬양팀 2027을 위한 홈 화면 앱(PWA · standalone)입니다. GitHub Pages에서 HTTPS로 열리고, 안드로이드 Chrome·아이폰 Safari에서 **홈 화면에 추가**하면 주소창 없는 **앱**으로 열립니다(아이콘·스플래시·상태바까지 앱 설정).

- 주소: https://chloesway.github.io/CHLOELAND/rejoice-worship-app/
- 백엔드: **Supabase 독립 프로젝트 `rejoice-worship-2027`** (리전 ap-northeast-2 서울)
  - `https://iijdikrizrzmizjgrfio.supabase.co`
  - 프런트엔드에는 **Publishable(anon) 키만** 기록(`supabase-config.js`). service_role/secret 키는 어디에도 없음.
- 구성: 하단 탭 **홈 · 콘티 · 연습실 · 기도 · 운영** (악보 자료실은 운영 메뉴에서 진입)
  - **홈**: ① *(게스트만)* 로그인 안내 1줄 ② **다음 일정(D-DAY) 카드** ③ **월간 인터랙티브 달력 + 선택 날짜 상세 패널**(일정 · 그날 찬양팀 순서 · 🎂 생일) ④ **실시간 팀 공지 · 확인 체크**.
    - `다음 일정` 카드의 **`전체 일정 보기`** → 홈의 달력 섹션으로 부드럽게 스크롤.
    - 달력 날짜를 누르면 바로 아래 상세에 **그날 일정(팀원 / 임원 전용) · 「리조이스 순서정리표(2027)」 순서 · 생일자**가 즉시 표시.
    - `바로 꺼내 쓰기` 없음.

## v3.8 변경 (📊 식비 지출 장부 → 구글 드라이브 연동 · 파일 생성)
- 구글 드라이브 **`예산·회비`** 폴더(`1dungSzRzpOo0x8bs4wTOtnptSlLLklc-`, `daonsway@gmail.com`)에 **`리조이스 식비 지출 장부(2027)`** 시트 생성
  - `spreadsheetId`: `18oBHFSBczGsJ6g0OhJDHvq9dWIYFGEx0y4uJOVnRInE`
  - https://docs.google.com/spreadsheets/d/18oBHFSBczGsJ6g0OhJDHvq9dWIYFGEx0y4uJOVnRInE/edit
  - 탭 `지출 내역`: 1행 제목(병합) · 2행 `연 예산 3,600,000 | 총 지출 =SUM(D5:D1000) | 남은 잔액 =B2-D2 | 건수 =COUNTA(C5:C1000)` · 4행 헤더(`날짜 · 분류 · 내용 · 금액(원) · 메모 · 등록일시`, 네이비 #0A2C59 + 흰색 굵게, 4행 고정) · `#,##0` 서식 · 열 너비 정리 · 공유는 폴더 상속 그대로(변경 없음)
- **`운영 → 식비 지출 장부`** 를 「드라이브 연동」으로 확장(팀장·임원 전용 섹션 안 — 팀원에게는 보이지 않음)
  - **`📥 CSV 내려받기`** — UTF-8 BOM CSV(한글 안 깨짐 · 엑셀/구글 시트 바로 업로드) · 파일명 `리조이스_식비지출장부_YYYY-MM-DD.csv`
  - **`📋 시트 복붙 복사`** — TSV(6열) 클립보드 복사 → 시트 `지출 내역` **A5** 칸에 붙여넣기 한 번
  - **`↗ 드라이브 시트 열기`** — 생성한 `리조이스 식비 지출 장부(2027)` 바로 열기
  - **`⚡ 자동 업로드 연결 (선택)`** — Apps Script 웹 앱 주소(`…/exec`)를 저장해 두면 지출 등록 직후 `POST`(text/plain, no-cors)로 시트 5행부터 자동 한 줄 추가 · 로컬 설정 `LS.settings.budgetHook`(이 기기에만 저장)
  - 내보내기 순서: 날짜 오름차순 · 같은 날은 등록 순 · 금액은 쉼표 없는 숫자 · 등록일시는 `YYYY-MM-DD HH:MM`
- 완전 자동 업로드용 Apps Script 안내문: `downloads/rejoice_app/식비장부_드라이브_자동연동_스크립트.md` (`doPost(e)` + 3줄 설정)
- DB 변경 없음(Supabase `budget_items` 그대로) · `CHLOELAND-deploy/rejoice-worship-app/` 폴더만 커밋
- `sw.js` 캐시 `rejoice-v3.8.0` · `index.html` `?v=3.8.0` · `APP_VERSION = '3.8.0'`.

## v3.7 변경 (🎼 악보 전용 자료실 · 콘티연습실형 콘티 목록→상세 · 송리스트 카드 테마 4종)
- **자료실 = 오직 `악보 자료실`만** (교재 4종 · 실전 합주 플레이북 · 제1차 임원회의 자료 · 말씀 복사 카드 전부 제거)
  - Supabase `public.sheet_music` + Storage 비공개 버킷 **`sheet-music`** (signed URL 3600s · JPG/PNG/WebP/PDF · 파일당 20MB · UUID 파일명)
  - RLS: `anon` 전면 차단 · `authenticated` SELECT(로그인 팀원 전원) · INSERT/UPDATE/DELETE는 **`public.is_exec()`(팀장·임원)만** — Storage 객체도 동일
  - 화면: 검색창(`곡명 · Key 검색`) · 임원 `+ 악보 올리기`(파일 또는 외부 링크 · 곡명/Key/메모) · 카드별 삭제(임원) · 팀원은 검색·미리보기만
  - 미리보기: 이미지 = 1탭 전체화면 뷰어(1× → 1.6× → 2.2× 확대 · 이미지 탭으로도 확대/원래대로) / PDF = 새 탭 열기 · 다운로드 / 링크 = 새 탭
- **`콘티` 탭 = 콘티연습실형 (목록 → 상세)**
  - 목록: 검색(`콘티 제목 · 예배 이름 검색`) · 임원 `+ 새 콘티 만들기` · 카드(날짜 · 예배 구분 · 제목 · 한 줄 설명 · `곡 N개`)
  - 상세: `‹ 목록` · 날짜·예배 구분 · 큰 제목 · 한 줄 설명 · `곡 N개` · **`▶ 콘티 연속 재생 시작`**(네이비) · 임원 2×2(`송리스트 카드` · `PDF 만들기` · `수정` · `복제`) + `카톡 요약 복사` · `삭제` (팀원은 연속 재생 + 카톡 요약 복사만)
  - `전체 강조사항` 카드 · `연습 진행 N / M곡` 바 · 곡 카드(번호 · 제목 · YouTube 칩 · `연습키 · ♩BPM · 카포` · 송폼 칩 · `곡 위 멘트/기도` · `📄 악보 보기`) · 임원 곡 추가/수정/삭제/악보 연결/▲▼ 순서 조정
  - 콘티 의견·댓글 · 예배 순서 체크리스트(접힘 details · 기존 데이터 유지) · 곡 위 멘트(`conti_songs.ment`) · 카포(`capo`) · 악보 연결(`sheet_id`)
  - 연속 재생 플레이어: YouTube + 재생 속도 + **구간 반복 ON/OFF**(저장한 송폼 시간 사이) + 송폼 구간 점프 + 곡 목록 큐 + 이전/재생/다음
  - 송리스트 카드: **테마 4종(네이비 클래식 · 크림 미니멀 · 딥 차콜 · 골드)** + PNG 저장 + 인스타/카톡 문구 복사
  - PDF 미리보기/인쇄: `전체 강조사항` · 한 줄 설명 · `카포` · `곡 위 멘트` 포함
- DB: `worship_contis + subtitle · emphasis · service_tag`(기존 주일예배 행은 `주일예배`로 보정) · `conti_songs + capo · ment · sheet_id` — `supabase/v3_7_sheets.sql`
- `sw.js` 캐시 `rejoice-v3.7.0` · `index.html` `?v=3.7.0` · `APP_VERSION = '3.7.0'`.
- 검증: RLS·Storage API `supabase/rls_test_v37.py` 26/26 · 로컬 e2e `test_v37_local.py` 47/47 · 실배포 `verify_live_v37.py` · 보드 `shots/live37_conti_and_sheets.png`

## v3.6 변경 (👁 팀원 화면 미리보기 스위치 · 달력 오늘 날짜로 바로 열기 · 실제 권한/화면 분리)
- **실제 권한 vs 화면 미리보기 분리 (`cloud.js`)**: `realIsExec()` / `realIsLeader()` = 진짜 DB 권한(`profiles.role`, 미리보기 스위치 노출·데이터 로드에만 사용) · `isExec()` / `isLeader()` = 화면 권한(팀원 화면 미리보기 중 `false`) · `isPreview()` / `setPreview(on)` / `clearPreview()`.
- `previewAsMember`는 `sessionStorage('rejoice.v3.previewMember')`에만 저장 — DB RLS·서버 권한은 전혀 바꾸지 않으므로 보안 무결성 그대로.
- **스위치 2곳 (실제 팀장·임원에게만 노출)**
  - 홈 달력 헤더 `🔒 임원 달력 | 팀원 달력` 전환 칩 — 탭 한 번으로 팀원/임원 달력 즉시 전환
  - 운영 탭 상단 `👁 팀원 화면으로 미리보기` 스위치 카드 — 앱 전체를 팀원 시점으로 점검
- **미리보기 중 상단 골드 띠**: 헤더 바로 아래 `👁 팀원 화면 미리보기 중 · [원래대로]` — `원래대로`를 누르면 즉시 팀장 화면 복귀.
- 미리보기 중 화면: 홈(임원 전용 일정 · `+ 일정 추가` · 공지 입력/수정/삭제 숨김) · 콘티(편집·송리스트 카드·인쇄·메모 입력 숨김, 읽기 전용) · 기도(임원 전용 기도제목 모음 · 카톡 요약 복사 숨김) · 운영(임원 노트·식비 장부·팀원 관리·백업/링크 설정 숨김).
- **달력 초기 화면 (v3.6.1)**: 앱을 열면 **오늘 날짜(2026-12-30)의 달과 날짜가 바로 선택**됨 · 월 범위 `2026-12 ~ 2027-12` · 오늘 날짜 칸은 `today`(골드 테두리) + 선택(`sel` 하이라이트) 동시 표시.
- `sw.js` 캐시 `rejoice-v3.6.1` · `index.html` `?v=3.6.1` · `APP_VERSION = '3.6.1'`.

## v3.5 변경 (임원/팀원 분리 달력 · 순서·생일 실시간 연동 · 홈 달력 · 앱 풀세팅)

### 1) 임원/팀원 분리 달력 — Supabase `calendar_events`
- 표 `public.calendar_events` (`scope`: `member` 팀원 전체 / `exec` 임원 전용 · `category`: general/meeting/worship/exec)
- **RLS**
  - `SELECT`: `scope = 'member' OR public.is_exec()` → **팀원은 `exec` 일정 절대 조회 불가**, 팀장·임원은 member+exec 전부 조회.
  - `INSERT / UPDATE / DELETE`: `public.is_exec()` (팀장 leader + 임원 exec)만 · anon 전면 차단 · authenticated에만 grant.
- Realtime: `supabase_realtime` publication 등록 + **전용 채널 `rejoice-v3-cal`**(메인 채널과 분리 — SELECT RLS에 `is_exec()`가 들어가도 다른 실시간 이벤트에 영향 없음, 실서버 검증 완료: member는 member 이벤트만 수신).
- 2027 시드 15건: **매달 마지막 주 주일 `리조이스 정기모임` 12건**(1/31, 2/28, 3/28, 4/25, 5/30, 6/27, 7/25, 8/29, 9/26, 10/31, 11/28, 12/26 · member/meeting) + `2027-01-03 리조이스 오디션`(17:30 · 청년부실 · member/worship) + `2027-01-03 제1차 임원회의`(exec/exec) + `2027-01-15 금요 모임 시작`(member/worship).
- 팀장·임원: 상세 패널에서 **`+ 일정 추가`**(범위: `팀원 전체` / `임원 전용`) · **수정** · **삭제** 가능 → 모든 기기에 실시간 반영.
- 팀원: 일정은 읽기 전용(서버 RLS로도 차단) · `임원 전용` 일정은 화면·DB 어디에도 안 옴.

### 2) 구글 드라이브 「리조이스 순서정리표(2027)」「리조이스 생일 달력(2027)」 실시간 직접 연동
- `sheets.js`가 gviz CSV를 **브라우저에서 CORS로 직접 fetch**(`access-control-allow-origin: https://chloesway.github.io` 확인).
  - 순서표: `1_isNfN4OY8nCwd4gJSSF-4gBI6wF1URq_WT6wnVh1B4` 탭 `월별 순서` → 월별 날짜(`1월 15일 (금)`)·`예배 없음`·역할(인도자 / 보컬 / 건반 / 베이스 / 일렉 / 드럼 / 추가)을 파싱.
  - 생일: `17APXLCR5jxrg1lRJ8Qghe1HIbc0ZYqaoZTvhV7IySoU` 탭 `생일 달력` → 21명 생일(이름 · 기수 · 파트) 파싱.
- 달력을 열 때 자동 fetch + **`↻ 순서표·생일 새로고침`** 버튼 + **`마지막 동기화 HH:MM`** 표시 + 오프라인 대비 `localStorage` 캐시(`rejoice.v3.sheets.order` / `rejoice.v3.sheets.birthday`).
- 시트를 수정하면 새로고침(또는 다음 열기) 때 바로 달력에 반영.

### 3) 월간 인터랙티브 달력 UI (`홈` + `운영 → 2027 전체 일정 열기`)
- `< 2027년 1월 >` 월 이동 · 일~토 7열 · 오늘/선택 날짜 하이라이트 · 날짜별 점 색상:
  **네이비 = 팀원 일정 · 골드(자물쇠) = 임원 전용(임원·팀장 화면만) · 민트/틸 = 순서 배정(예배 없음은 회색) · 코랄 🎂 = 생일**.
- 날짜를 누르면 하단 상세 패널: ① 그날 일정(팀원 일정 + 임원 전용 골드 배지 + 2027 연간 일정) ② 그날 찬양팀 순서 ③ 🎂 생일 카드(`OO 님 생일 축하해요!`).
- 게스트: 2027 연간 일정 · 순서표 · 생일 달력은 보이고, 팀 일정(DB)은 로그인 후 표시.

### 4) iOS / Android 홈 화면 추가 시 **앱**으로 보이게 풀세팅
- `index.html`: `viewport`에 `maximum-scale=1.0, user-scalable=no` · `apple-mobile-web-app-capable=yes` · `mobile-web-app-capable=yes` · `apple-mobile-web-app-status-bar-style=black-translucent` · `apple-mobile-web-app-title=REJOICE` · `theme-color=#0A2C59` · `apple-touch-icon 180×180` · iOS 스플래시 4종(`apple-touch-startup-image`).
- `manifest.webmanifest`: `display: standalone`, `display_override`, `orientation: portrait`, `short_name: REJOICE`, `theme_color / background_color: #0A2C59`.
- 아이콘 5종·스플래시 4종 모두 네이비 **#0A2C59** + 골드 로고.
- **iOS 더블탭 확대 방지**: `touch-action: manipulation` + `user-select: none` + TAP 템포·드럼 패드 `pointerdown` 처리(뒤따르는 click 중복 무시).
- `sw.js` 캐시 `rejoice-v3.5.0` · `index.html` `?v=3.5.0` · `APP_VERSION = '3.5.0'`.

## 3단계 권한 (v3.1~)
| 역할 | 권한 |
|---|---|
| **팀장 `leader`** (이승연 님 · chloesway@kakao.com) | 완전 총괄 — 모든 임원 권한 + 「팀원 관리」에서 유일하게 임원 승인/변경 가능. 팀장 행 보호 |
| **임원 `exec`** | 콘티·송리스트 카드·인쇄/PDF·연습 체크·의견·식비 장부·임원 노트·임원 기도 모음·JSON 백업·링크 설정·**달력 일정 CUD(팀원 전체 + 임원 전용)** |
| **팀원 `member`** | 기도제목(공개·임원전용·🙏)만 등록/수정/삭제 · 콘티 읽기 전용 · **달력은 팀원 일정만 읽기** |
| **게스트** | 로그인 전 — 연습실 5종·2027 연간 일정·순서표·생일 달력 (악보 자료실은 로그인 후) |

- 역할은 서버 RLS로 강제(`profiles.role` check · `is_leader()` / `is_exec()` · `guard_profile_role` 트리거).
- Realtime(웹소켓): 콘티·곡·연습 체크·의견·기도제목·함께 기도·팀 공지 + **달력 일정(전용 채널)**.
- Service Worker 캐시: `rejoice-v3.7.0` (앱 셸 오프라인 캐시 + 새 버전 자동 갱신).

## Supabase 스키마 (요약)
`profiles` · `worship_contis` · `conti_songs` · `practice_checks` · `conti_comments` · `tee_orders`(보존, 프런트 미사용) · `exec_notes` · `budget_items` · `prayer_requests` · `prayer_amens` · `prayer_exec_notes` · `team_notices`(v3.3) · `calendar_events`(v3.5) · **`sheet_music`(v3.7)** + Storage 버킷 **`sheet-music`**(v3.7 · 비공개)
- DDL/RLS/Realtime/시드: `supabase/v3_schema.sql` · `v3_prayer.sql` · `v3_prayer_v2.sql` · `v3_1_roles.sql` · `v3_3_notices.sql` · `v3_5_calendar.sql` · **`v3_7_sheets.sql`**
- 팀장 지정: SQL Editor에서 `update public.profiles set role='leader' where id='<uid>';`
- 첫 임원 승격: `select public.promote_to_exec('가입한 이메일');`

© 2027 REJOICE Worship Team · 이승연
