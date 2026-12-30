# REJOICE 찬양팀 2027 — v4.1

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

## v4.1 변경 (🎹 콘티 전조 · 곡 구성 자동 나누기 · 달력 중복 정리 · 금성 겹침 정리)
- **곡 카드(`콘티` 탭 상세) 전조 컨트롤 바 `.tp-bar`**
  - **`−1` / `+1` 반음 전조** + **`키 선택` 12키 칩** (`C, Db, D, Eb, E, F, Gb, G, Ab, A, Bb, B`)
  - **복합/전조 키(`G-A`, `E→F`, `F-G`, `A→B`)**: 앞/뒤 키를 함께 반음 이동 (`G-A` +2 → `A-B`)
  - **원키 → 전조키 표시 + 카포 자동 계산**: `원키 G → A +2반음 · 카포 2 (G폼)` · `원키 E → G +3반음 · 카포 3 (E폼)` (기타 오픈키 C/D/E/G/A 기준)
  - **권한**: 팀장·임원 = `현재 키로 저장`(Supabase `conti_songs.song_key` 업데이트 · realtime 반영) / `원래 키로` · 저장 뒤 `저장 전 키로` 되돌리기 · 팀원 = 기기에서만 미리보기(`localStorage rejoice.v4.transpose`) · 새로고침 유지 · `원래 키로`로 초기화
  - 전조 중인 키가 카드 메타·`{키}폼`·곡 정보 시트·연속재생·송리스트 카드·콘티 PDF·카톡 요약에 반영 · **`연습실 코드표`** 링크 → 연습실 코드 진행 사전이 그 키로 전조됨(`UI.codeKey` · 키 칩 `C·G 기본` + 12키 · `Cmaj7` 같은 코드 기호 반음 이동)
- **곡 구성(송폼) 자동 나누기**
  - `songFormOf(song)` — 제목 · `song_form` · `ment`(곡 위 멘트) · 카톡 파서 모두 연동: `후렴만`/`(후렴)` → **`Chorus`** 한 칩 · `1절·2절·벌스·V1·V2` → Verse · `프리코러스·Pre` → Pre-Chorus · `후렴·코러스·C` → Chorus · `브릿지·간주·B` → Bridge · `인트로·전주` → Intro · `아웃트로·엔딩·후주` → Ending · `V-C-B-C` / `인트로·벌스·후렴·브릿지` 같은 나열은 순서 유지 · 표기 없으면 기본 예배 구성(`Intro · Verse · Chorus · Bridge · Ending`)
  - 곡 카드·곡 정보 시트·플레이어 구간·PDF·카톡 요약에 **컬러 섹션 칩**(Intro 인디고 · Verse 그린 · Pre-Chorus 앰버 · Chorus 로열 블루 · Bridge 퍼플 · Ending 그레이)
  - 임원·팀장 편집: `송폼` 칩을 톡 눌러 켜고 끄기(누른 순서 유지) + 실시간 순서 미리보기 · 제목/멘트에 `후렴` 을 넣으면 Chorus만 자동 선택(힌트 표시)
- **달력 중복 정리**: `calendar_events` DB(회원 로그인·동기화 완료)에 일정이 있으면 옛 정적 `EVENTS` 19건은 폴백으로만(표시 안 함) → `4/9 · 6/25 · 8/13 · 12/25 · 12/31` 등 중복 0건 · DB 91건 기준
- **금요성경집회 겹침 정리 (DB)**: `title` 이 `금요성경집회 겹침 — …` 인 마커 4건 DELETE(95→91) · 나머지 행사 `detail` 에서 `· 금요성경집회 겹침: …` 문구 11건 제거(행사 본문·요일·청년부 표기는 그대로) · 달력 전체 `금요성경집회`/`겹침` 0건
- DB 스키마 변경 없음(`updateSongKey` 만 추가 — `conti_songs.song_key` UPDATE) · `cloud.js` `updateSongKey`
- `APP_VERSION = '4.1.0'` · `?v=4.1.0` · `sw.js` `CACHE = 'rejoice-v4.1.0'`
- 검증: 로컬 e2e `test_v41_local.py` · 실배포 `verify_live_v41.py` · 보드 `shots/live41_transpose_form_board.png`

## v4.0 변경 (💰 회비 입금 체크 — 운영 → 회비 입금 현황 · 시트 연동 · 양방향 · 팀원 본인 현황)
- **구글 드라이브 「리조이스 회비 장부(2027)」** (`예산·회비` 폴더 · `daonsway@gmail.com`)
  - `spreadsheetId`: `125HJcDD2g081foZOKiEFSRBKBzsJC8LZVK2dyv0OpQg`
  - https://docs.google.com/spreadsheets/d/125HJcDD2g081foZOKiEFSRBKBzsJC8LZVK2dyv0OpQg/edit
  - 탭 `납부 체크`: 5행 헤더 · **6~26행 21명 명단** · **F6:Q26 = 1~12월 납부 체크**(`O` 완납 · `-` 면제·휴식 · 빈칸 미납 · 시트 조건부서식 `=F6="O"` 그대로)
- **DB `public.dues_members` · `public.dues_checks` + SECURITY DEFINER `public.get_my_dues()`** (`supabase/v4_0_dues.sql` · 시드 `v4_0_dues_seed.sql`은 로컬 전용 — 실제 이름은 공개 프런트·GitHub에 0건!)
  - `dues_members`: `id · sheet_row(unique 6~26) · no · display_name · gen · part · note` — SELECT/CUD **`public.is_exec()`만** · anon 전면 차단
  - `dues_checks`: `(member_id, month 1..12)` PK · `status check in ('','O','-')` · `updated_at · updated_by` — SELECT/CUD **`is_exec()`만**
  - `get_my_dues()`: 로그인한 본인의 `profiles.display_name`이 명단과 같을 때만 `{matched, months[12], paid_count}` 반환 — 팀원은 `dues_members`·`dues_checks` 직접 SELECT 0건(타인 데이터 절대 불가)
  - Realtime 전용 채널 `rejoice-v3-dues`(실제 임원만 구독 · `dues_members`·`dues_checks`)
- **팀장·임원 화면 (`운영 → 회비 입금 현황 · 시트 연동`)**
  - 요약 배지 **`완납 N명 · 면제 N명 · 미납 N명`** + **월 선택 칩 `1월`~`12월`**(2행 6열 · 기본 1월/현재 월)
  - 21명 리스트: `번호 · 이름 · 기수/파트`(비고 있으면 작은 힌트) + **3버튼 `미납` / `O 완납` / `- 면제`** — 톡 누르면 Supabase 즉시 저장 + 새로고침·다른 임원 화면에도 실시간 반영
  - **`📥 CSV 내려받기`** — `납부 체크` F6:Q26 그대로 21행×12열 UTF-8 BOM CSV (`리조이스_회비납부체크_YYYY-MM-DD.csv`)
  - **`📋 시트 복붙 복사`** — 21행×12열 TSV → 시트 `납부 체크` **F6**에 한 번에 붙여넣기
  - **`↗ 회비 장부 시트 열기`** — `리조이스 회비 장부(2027)` 바로 열기
  - **`⚡ 자동 업로드 연결 (선택)`** (`LS.settings.duesHook`) — Apps Script 웹 앱 주소(`…/exec`)를 넣으면 체크할 때마다 `POST {action:'setCell', row, month, status}`로 시트 해당 행·월 칸에 즉시 기록
  - **`↻ 시트에서 불러오기`** — 연결된 경우 Apps Script `GET ?mode=read`로 F6:Q26 현재 값 → Supabase 일괄 반영(미연결 시 안내 토스트)
- **팀원 화면 (`운영 → 내 회비 납부 현황`)**
  - `get_my_dues()`로 **본인 1~12월 납부 뱃지 그리드**(완납 초록 · 면제 회색 · 미납) + **`완납 N개월`** 요약만
  - 이름이 명단과 다르면 `이름이 회비 명단과 일치하지 않아요 — 팀장에게 문의해 주세요`
  - 팀원 화면에는 다른 팀원 이름 · 전체 완납 수 · 시트 URL · 업로드 버튼 **0건** (팀원 미리보기에서도 동일)
- Apps Script 양방향 스크립트 안내문: `downloads/rejoice_app/회비장부_드라이브_자동연동_스크립트.md` (`doPost setCell/syncAll` · `doGet ?mode=read` · Chromium 스텁 검증 13/13)
- 검증: RLS REST API `supabase/rls_test_v40.py` 36/36 · 로컬 e2e `test_v40_local.py` 71/71 · 실배포 `verify_live_v40.py` · 보드 `shots/live40_dues_board.png`
- `sw.js` 캐시 `rejoice-v4.0.0` · `index.html` `?v=4.0.0` · `APP_VERSION = '4.0.0'`

## v3.9 변경 (🎬 콘티연습실 1:1급 콘티 탭 재구현 · 금요일 날짜 선택 칩 · 카톡 콘티 자동 등록 · 운영 정리)
- **`콘티` 탭 전면 재구현** — 콘티 전용 스코프 `.conti-studio` · 라이트 `#F5F7FB` 바탕 · 순백 `#FFFFFF` 카드(1px `#E5E7EB`) · 로열 블루 **`#2563EB`**
  - **목록**: 큰 제목 `콘티 목록` + 검색창(`콘티 제목 · 예배 이름 · 설명 검색`) + 임원 `＋ 새 콘티 만들기` · `카톡으로 등록` + 흰 카드(파란 아이콘 · 날짜·예배 구분 · 제목 · 한 줄 설명 · `곡 N개` 칩 + `확정/초안` 칩)
  - **상세**: 그라데이션 히어로 카드(작은 `날짜 · 예배 구분` 라벨 · 큰 볼드 제목 · 한 줄 설명 · `곡 N개` 파란 칩 + `확정/초안`) → 풀와이드 로열 블루 **`▶ 콘티 연속 재생 시작`** → 2×2 아웃라인(팀장·임원만 `송리스트 카드` · `PDF 만들기` · `수정` · `복제`) + `↻ 새로고침` / `삭제` → 좌측 포인트 바 **`전체 강조사항`** → **`연습 진행 N/M곡`** 블루 프로그레스
  - **곡 카드**: 연파랑 번호 원 + 제목 + `YouTube` 빨강 칩 + `연습키 · 카포 · BPM` + `{키}폼` + 송폼 · 우측 음표 썸네일 · 하단 연한 박스 `곡 위 멘트/기도` + `📄 악보 보기`(연결 시 1탭 뷰어) · 우측 완료 체크 원(임원·팀장 토글, 팀원 읽기 전용) · 임원 ▲▼·수정
  - **연속재생 플레이어(라이트)**: `콘티 재생 · 콘티 연속재생` 헤더 `1/6곡` → 16:9 YouTube 임베드 → `▶ 재생/⏸ 일시정지` · `5초 뒤로` · `5초 앞으로` · 시크바 → **재생속도 슬라이더(0.5x~2x)** → `구간반복 OFF/ON` + **송폼 구간 탭(Intro/Verse/Chorus/Bridge/Ending)** + `곡 구성 및 구간반복` 목록(구간 이동·임원 저장) + 현재 곡 카드 + **`곡 목록 큐`**(재생 중 파랑 하이라이트/대기) + 하단 고정 바 `‹ 이전 곡 | ▶ 재생 | 다음 곡 ›`
  - **송리스트 카드 편집기(전체 화면)**: 실시간 미리보기 + `크게 보기` · `팀 사진`/`팀 로고` 업로드 · **테마 6종(레코드 · 거울 숲 · 모던 · 꽃길 · 네이비 클래식 · 크림 미니멀)** 실시간 미니 썸네일 · 입력칸 `팀 이름 · 예배명 · 예배일 · 카드용 순서` · `선택한 줄에 예배 구분 추가` · `인스타그램 문구` 펼치기+`문구 복사` · `상세 설정`(곡 번호·Key·BPM·1:1) · 하단 고정 바 `공유` + `PNG 저장`
  - **콘티 PDF 미리보기(전체 화면)**: `저장/공유` · 표지/곡별 체크박스(콘티 이름 · 날짜/이름 · 전체 설명 · 전체 강조사항 · 송폼 · Key · BPM · 곡 설명) + `악보 이미지 포함` · 흰 A4 미리보기(페이지 수) · 인쇄/PDF 저장
  - **하단**: `콘티 의견 / 댓글`(1000자 입력 + `댓글 등록` · 임원만 작성/삭제, 팀원 읽기 전용) · `공개 콘티 공유`(`카톡 요약 복사` · `백업 JSON 공유`) · 기존 `예배 순서 체크리스트` 접힘 유지
- **금요일 날짜 선택 칩 UI** (`새 콘티 만들기` · `콘티 수정` · `복제` · 카톡 등록) — `<input type="date">`·`<select>` 없이 **월 탭(`2026.12`~`2027.12`) + 금요일 날짜 칩 2열 그리드**(`12월 4일 (금)`), 선택은 로열 블루, 이미 콘티가 있는 금요일은 `등록됨` 힌트. 기존 `2027-01-03`(주일)처럼 금요일이 아닌 콘티를 수정할 때만 `기존 날짜 유지` 예외 칩. 수정 시 다른 금요일로 옮기면 `moveConti`로 곡·의견까지 함께 이동
- **카톡 콘티 붙여넣기 → 자동 분석 → 1탭 업로드** (팀장·임원 전용, 목록 상단 `카톡으로 등록`): 제목·날짜(`12월 4일`, `2026-12-04`, `1/15`) 자동 추출 → 금요일 자동 선택, `1.`/`1)`/`①`/`1 제목` 번호 줄 + 바로 아래 유튜브 링크 매칭, 제목 끝·괄호 `(C)`/`G-A` 키 추출, `강조/참고/공지/*/-/•` 및 번호 참조 안내문 → `전체 강조사항`, 곡 아래 설명 → 곡별 멘트. 미리보기 카드 + 날짜 칩 + `바로 콘티 목록에 올리기`(기존 날짜면 `기존 콘티 덮어쓰고 올리기`) → `importConti` INSERT/UPSERT → 상세로 이동
- **운영 탭 정리**: `PRACTICE · 연습 현황` / `팀원별 연습 체크 현황` 섹션 제거(UI만 — DB `practice_checks` 무변경) · 긴 버전 설명 삭제 → `REJOICE · v3.9.0` 한 줄 + `업데이트 확인` 버튼만
- DB 스키마 변경 없음(기존 `worship_contis` · `conti_songs` · `conti_comments` · `practice_checks` 100% 보존) · `cloud.js`에 `moveConti` · `importConti` 추가
- `sw.js` 캐시 `rejoice-v3.9.0` · `index.html` `?v=3.9.0` · `APP_VERSION = '3.9.0'`
- 검증: 로컬 e2e `test_v39_local.py` · 실배포 `verify_live_v39.py` · 보드 `shots/live39_conti_clone_board.png`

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
| **팀원 `member`** | 기도제목(공개·임원전용·🙏)만 등록/수정/삭제 · 콘티 읽기 전용 · **달력은 팀원 일정만 읽기** · **회비는 `get_my_dues()`로 본인 1~12개월만** |
| **게스트** | 로그인 전 — 연습실 5종·2027 연간 일정·순서표·생일 달력 (악보 자료실은 로그인 후) |

- 역할은 서버 RLS로 강제(`profiles.role` check · `is_leader()` / `is_exec()` · `guard_profile_role` 트리거).
- Realtime(웹소켓): 콘티·곡·연습 체크·의견·기도제목·함께 기도·팀 공지 + **달력 일정(전용 채널)**.
- Service Worker 캐시: `rejoice-v3.7.0` (앱 셸 오프라인 캐시 + 새 버전 자동 갱신).

## Supabase 스키마 (요약)
`profiles` · `worship_contis` · `conti_songs` · `practice_checks` · `conti_comments` · `tee_orders`(보존, 프런트 미사용) · `exec_notes` · `budget_items` · `prayer_requests` · `prayer_amens` · `prayer_exec_notes` · `team_notices`(v3.3) · `calendar_events`(v3.5) · **`sheet_music`(v3.7)** + Storage 버킷 **`sheet-music`**(v3.7 · 비공개) · **`dues_members` · `dues_checks`(v4.0)** + `get_my_dues()`
- DDL/RLS/Realtime/시드: `supabase/v3_schema.sql` · `v3_prayer.sql` · `v3_prayer_v2.sql` · `v3_1_roles.sql` · `v3_3_notices.sql` · `v3_5_calendar.sql` · `v3_7_sheets.sql` · **`v4_0_dues.sql`** (+ 로컬 전용 `v4_0_dues_seed.sql`)
- 팀장 지정: SQL Editor에서 `update public.profiles set role='leader' where id='<uid>';`
- 첫 임원 승격: `select public.promote_to_exec('가입한 이메일');`

© 2027 REJOICE Worship Team · 이승연
