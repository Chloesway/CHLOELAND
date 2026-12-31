# REJOICE 찬양팀 2027 — v4.3.10

REJOICE 찬양팀 2027을 위한 홈 화면 앱(PWA · standalone)입니다. GitHub Pages에서 HTTPS로 열리고, 안드로이드 Chrome·아이폰 Safari에서 **홈 화면에 추가**하면 주소창 없는 **앱**으로 열립니다(아이콘·스플래시·상태바까지 앱 설정).

- 주소: https://chloesway.github.io/CHLOELAND/rejoice-worship-app/
- 백엔드: **Supabase 독립 프로젝트 `rejoice-worship-2027`** (리전 ap-northeast-2 서울)
  - `https://iijdikrizrzmizjgrfio.supabase.co`
  - 프런트엔드에는 **Publishable(anon) 키만** 기록(`supabase-config.js`). service_role/secret 키는 어디에도 없음.
- 구성: 하단 탭 **홈 · 콘티 · 연습실 · 기도 · 회계 · 운영** (팀장·임원 6탭 · 팀원·게스트는 5탭 `회계` 숨김 · **악보 자료실은 `콘티` 탭 상단 전환 탭 `[콘티 목록 | 악보]`에서만** · 운영/더보기의 「악보 자료실」 섹션 제거 · 「일정 한눈에 보기」는 임원·팀장 `운영`에만, 팀원·미리보기 `더보기`에선 제거)
  - **홈**: ① *(게스트만)* 로그인 안내 1줄 ② **다음 일정(D-DAY) 카드** ③ **월간 인터랙티브 달력 + 선택 날짜 상세 패널**(일정 · 그날 찬양팀 순서 · 🎂 생일) ④ **실시간 팀 공지 · 확인 체크**.
    - `다음 일정` 카드의 **`전체 일정 보기`** → 홈의 달력 섹션으로 부드럽게 스크롤.
    - 달력 날짜를 누르면 바로 아래 상세에 **그날 일정(팀원 / 임원 전용) · 「리조이스 순서정리표(2027)」 순서 · 생일자**가 즉시 표시.
    - `바로 꺼내 쓰기` 없음.

## v4.3.10 변경 (💳 회비 입금 계좌 카드 + 1탭 복사 — 팀원 「더보기 → 회비」 · 임원 「회계 → 회비 입금」)
- **요청**: 회비 입금 계좌(은행 · 계좌번호 · 예금주)를 앱에서 바로 보여 주고 한 번에 복사 — 「계좌번호는 공개 저장소에 넣지 말 것」
- **`회비 입금 계좌` 카드** (딥 네이비 `#0A2C59` · 골드 `#B59457` · 웜 크림 `#FAF6F0`) — 은행 칩 · 큰 계좌번호(`tabular-nums`) · `예금주 ○○○ · 월 5,000원` · 버튼 2개
  - **`계좌 복사`** → `은행 계좌번호`(`navigator.clipboard.writeText` + `execCommand('copy')` 폴백) · 누르면 2초간 `복사됨 ✓` + 토스트 `은행 계좌번호 복사했어요`
  - **`번호만 복사`** → 계좌번호만 복사(토스·은행앱 계좌번호 칸에 바로 붙여넣기)
  - 팀원 **`더보기` → `MY · 회비 / 내 회비 납부 현황`** 카드 바로 위 · 임원·팀장 **`회계` → `DUES · 회비 입금`** 섹션 맨 위 · **임원 팀원 화면 미리보기 `더보기`** 에도 똑같이 표시
  - 임원·팀장 전용 **`계좌 수정`** 접이식 폼(은행 · 예금주 · 계좌번호 · 안내 문구 → `계좌 저장` 시 Supabase에 바로 반영 · 팀원 화면은 실시간 갱신)
- **보안**: 계좌 정보는 공개 repo의 HTML/JS/CSS/MD에 **하드코딩하지 않음** — Supabase 전용 테이블 **`dues_account_info`**(싱글턴 `id=1` · `bank`·`account_number`·`holder`·`note`)에만 저장
  - RLS: `SELECT` = `is_approved()` (로그인 + 승인된 팀원만 · 비로그인·승인 대기·거절 거부) / `INSERT·UPDATE·DELETE` = `is_approved() AND is_exec()` (팀장·임원만)
  - `anon`·`public` 권한 회수 · `authenticated`에만 `select/insert/update/delete` · Realtime publication 추가
  - 기존 `finance_settings`(임원 전용 웹훅 URL)와 **완전 분리** — 팀원에게 `finance_settings` SELECT를 열지 않음(웹훅 URL 노출 0)
- **버전/캐시**: `APP_VERSION = '4.3.10'` · `?v=4.3.10` · `sw.js CACHE = 'rejoice-v4.3.10'` · `version.json` — v4.3.7 iOS 상단 설정 · v4.3.9 운영/더보기 정리 유지
- DB: `dues_account_info` 테이블 1개 추가(1행) — 기존 테이블·데이터·트리거·정책 변경 없음
- 검증: `verify_v4310_live.py` (실배포 HTTP 200 · RLS 4종(anon 거부/승인 팀원 조회/팀원 수정 거부/임원·팀장 수정 성공) · 웹훅 URL 노출 0 · 390·320 팀원 회비 카드·임원 회계 카드·미리보기 카드 · 복사 버튼 클립보드 값 · 「복사됨 ✓」 2초 · 겹침 0 · 콘솔 에러 0 · `shots/live4310_dues_account_member_exec.png`)

## v4.3.9 변경 (🧹 운영/더보기 정리 — 「악보 자료실」 제거 · 팀원 「더보기」에서 「일정 한눈에 보기」 제거)
- **요청**: 「운영 / 더보기에서 악보 자료실은 없애고 콘티 탭에서만 보이게 해줘」
- **`악보 자료실` 섹션/버튼 제거** — 임원·팀장 `운영` 탭과 팀원 `더보기` 탭 모두에서 `LIBRARY · 자료실 / 악보 자료실 / 악보 자료실 열기` 섹션 삭제
  - 악보 자료실은 **`콘티` 탭 상단 전환 탭 `[콘티 목록 | 악보]`의 `악보` 화면에서만** — 검색 · 같은 곡 묶음 60카드(79행) · 버전 탭 뷰어 · 전체화면 확대 · `📥 저장` · 임원 `+ 악보 올리기`/삭제 그대로
  - `콘티` 곡 카드의 `악보 보기` / `+ 악보 연결` 그대로 · `?tab=library` 딥링크는 남겨 두고 열리면 `콘티 → 악보`로 이동
  - 곡 편집 시트의 악보 없음 안내도 `콘티 탭 → 악보에서 먼저 올려 주세요.`로 수정
- **팀원 `더보기` 탭에서 `일정 한눈에 보기` 제거** — 팀원(`member`)과 **팀원 화면 미리보기 모드**(`isExec()=false`)의 `더보기`에서 `CALENDAR · 2027 / 일정 한눈에 보기 / 2027 전체 일정 열기` 섹션 삭제
  - 임원·팀장(`exec`/`leader`, 미리보기 OFF)의 `운영` 탭에는 **그대로 유지** — `2027 전체 일정 열기` → 월별 연대기 정상 표시·동작
  - 홈 화면의 월간 달력은 팀원·임원 모두 그대로
- **버전/캐시**: `APP_VERSION = '4.3.9'` · `?v=4.3.9` · `sw.js CACHE = 'rejoice-v4.3.9'` · `version.json` — v4.3.7 iOS 상단 `apple-mobile-web-app-status-bar-style="black"` · `.topbar padding-top:calc(var(--safe-t) + 12px)` 유지
- DB 스키마·데이터 변경 없음 · `index.html`·`styles.css`(주석만)·`app.js`·`sw.js`·`version.json`·`README.md`
- 검증: `verify_v439_live.py` (실배포 HTTP 200 · 임원 390 운영 악보 자료실 0건·전체 일정 열기 정상 · 팀원 390 더보기 악보 자료실 0건·일정 한눈에 보기 0건 · 미리보기 더보기 0건 · 콘티 → 악보 정상 · 겹침 0 · 콘솔 에러 0 · `shots/live439_ops_clean_member_more.png`)

## v4.3.8 변경 (📑 콘티 탭 상단 전환 탭 `[콘티 목록 | 악보]` — 악보 자료실을 콘티 탭 안으로)
- **요청**: 「악보있는곳을 콘티 탭에 넣을까?」 → 선택 카드에서 **`📑 상단 전환 탭 [콘티 목록 | 악보]`** 확정
- **`콘티` 탭 목록 화면 상단(제목 영역 바로 아래, 검색창 위)** 에 세그먼트 전환 탭 `#contiSubtabs` — **`콘티 목록` | `악보`**
  - 테마: **딥 네이비 `#0A2C59` · 골드 `#B59457` · 웜 크림 `#FAF6F0`** (트랙 `#F3ECDF`·테두리 `#E7DCC8`·활성 탭 네이비 + 골드 밑단선 + 크림 글자) — 기존 `임원 달력 | 팀원 달력` 스위치와 나란히 어울리는 디자인
  - **기본 선택 = `콘티 목록`** (기존 목록·연도/날짜 드로어·검색창·`+ 새 콘티 만들기`·`카톡으로 등록` 그대로) · 다른 탭에 갔다 오면 다시 `콘티 목록`부터
  - **`악보`** 를 누르면 제목이 `악보 자료실`(+ `악보 79개` 배지)로 바뀌고 **기존 악보 자료실 화면이 인라인으로** 표시 — 검색창(`#sheetSearch`) · 같은 곡 묶음 79행→60카드 · 버전 탭 뷰어 · 전체화면 확대 · `📥 저장` 다운로드 · 팀장·임원 전용 `+ 악보 올리기`/삭제
  - **콘티 상세 화면**에서는 전환 탭이 DOM에 없음 · **연속재생(플레이어)** 중에는 `html.player-open .cs-subtabs{display:none}` 으로 숨김 → 목록으로 돌아오면 다시 표시
  - **운영 / 더보기 → `악보 자료실 열기`** 버튼은 그대로 두고, 누르면 `콘티` 탭의 **`악보`** 서브탭으로 바로 이동(옛 `#subpage` 자료실 대신 · 설명서·구습관 호환 · `?tab=library` 딥링크도 동일)
- **버전/캐시**: `APP_VERSION = '4.3.8'` · `?v=4.3.8` · `sw.js CACHE = 'rejoice-v4.3.8'` · `version.json` — v4.3.7 iOS 상단 `apple-mobile-web-app-status-bar-style="black"` · `.topbar padding-top:calc(var(--safe-t) + 12px)` 유지
- DB 스키마·데이터 변경 없음 (`sheet_music` 79행 그대로 · 프런트 그룹핑만) · `index.html`·`styles.css`·`app.js`·`sw.js`·`version.json`·`README.md`
- 검증: `verify_v438_live.py` (실배포 HTTP 200 · 임원/팀원 390×844 · 320×568 · 전환·검색·드로어·뷰어·확대·저장·상세/재생 숨김 · 겹침 0 · 콘솔 에러 0 · `shots/live438_conti_sheet_tabs.png`)

## v4.3.7 변경 (🎨 iOS 26/27 홈 화면 앱 상단 로고·2027·팀장 배지 윗부분 흐림 완전 수정)
- **증상 (아이폰 실기기 IMG_5586)**: 상단 `Rejoice` 로고·`2027`·`팀장` 배지의 **윗부분(상단 ~20px)**에만 가우시안 블러가 걸리고 바로 아래 `WORSHIP TEAM`·`이승연`은 선명
- **원인**: iOS 26 Liquid Glass 의 상단 **스크롤엣지(스크롤 포켓) 점진 블러** — `apple-mobile-web-app-status-bar-style="black-translucent"` 이면 페이지가 상태바 밑까지 올라가(obscured inset 0) WebKit 이 "고정·전폭·불투명 박스 색 확장"으로 블러를 대체할 수 없음
- **수정 ① `index.html`** — `<meta name="apple-mobile-web-app-status-bar-style" content="black">` (black-translucent → black) · `theme-color="#0A2C59"` · `viewport-fit=cover` 유지
  → 홈 화면 앱의 웹뷰가 상태바 **아래**에서 시작하고, 화면 맨 위의 고정·전폭·불투명 `.topbar`(#0A2C59 · backdrop-filter 없음)가 색 확장으로 잡혀 블러 대신 단색으로 칠해짐
- **수정 ② `styles.css`** — `.topbar{padding-top:calc(var(--safe-t) + 12px)}` (기존 `max(10px, safe-t)` → 10px → **12px** · safe-t=0 일반 설치 기준) · `:root --topbar-h:calc(env(safe-area-inset-top,0px) + 61px)` (기존 49px → **61px**)
  → 혹시 어떤 기기에서 블러 띠가 남아도 로고·2027·팀장 배지가 블러 영역 아래 선명한 자리에 놓임 · `syncTopbarH()` 가 실제 `.topbar` 높이를 재서 `.main` padding-top 을 보정하므로 본문 겹침 0
- **⚠️ 아이폰 사용자 안내**: `black-translucent` 설정은 **홈 화면 아이콘 설치 시점에 캐시**되므로, 이번 한 번만 **기존 홈 화면 아이콘 삭제 → Safari에서 다시 「홈 화면에 추가」**해야 상태바 블러가 완전히 풀림 (CSS 변경은 바로 적용)
- DB 스키마·데이터 변경 없음 · `index.html`·`styles.css`·`app.js`·`sw.js`·`version.json`·`README.md`
- `APP_VERSION = '4.3.7'` · `?v=4.3.7` · `sw.js CACHE = 'rejoice-v4.3.7'` · `version.json`
- 검증: `verify_v437_live.py` (실배포 HTTP 200 · 메타·CSS 실측 · 390×844 / 320×568 상단바 겹침 0 · `shots/live437_topbar_sharp.png`)

## v4.3.6 변경 (🗓 전체 일정 월별 연대기 · 💰 회비 입금 현황 간격 · 🔍 320~390px 겹침 전수조사 · 💬 회비 문의 회계(백승준))
- **🗓 운영 → 전체 일정 열기 = 월별 연대기 — 「날짜 누르지 않아도 쭉 보이면 좋겠어 월별로 연대기처럼」**
  - `운영 → 전체 일정 열기`(`#subpage` `schedule`) 맨 위에 **월별 탭 한 줄 가로 스크롤** `#schTabs`: **`전체 · 1월 · 2월 … 12월`** — 각 탭에 **건수 배지**(`1월 7` … · 전체 92)
  - **`전체`** = `2026년 12월`~`2027년 12월` 모든 일정을 **월 헤더(`2026년 12월 · 3건`)별 연대기**로 날짜를 누르지 않아도 쭉 내려 보임
  - **`N월`** = 그 달 일정만 날짜순으로 쭉 (`12월` 은 2026-12 · 2027-12 둘 다 월 헤더로 구분)
  - 각 항목 `.sch-item`: **날짜·요일(`1/3 (일)`)** · **시각 칩(`17:30`)** · **제목** · **장소/상세(`청년부실`)** · **공개 범위 배지(`팀원` / `🔒 임원 전용`)** + 정기모임·예배·모임·연간 배지
  - 임원·팀장은 기존 **수정(✎)·삭제(🗑)** 그대로(항목 오른쪽), 팀원은 읽기 전용 · 팀원 화면에는 임원 전용 일정이 나오지 않음(RLS + `dbEventObjs`)
  - 맨 아래 **`월간 달력으로 보기`**(`#schCalDet` 접힘)를 펼치면 기존 월간 달력·날짜 상세(순서표·생일·`+ 일정 추가`) 그대로 사용
- **💰 회비 입금 현황 · 시트 연동 — 「월 이름이랑 완납이랑 간격이 너무 좁아서 겹쳐」**
  - 원인: `.dues-sum`(완납/면제/미납 요약)에 위 여백이 없어 `.dues-months` 바로 아래 **0px** 로 붙어 있었음
  - `.dues-sum{margin-top:14px; gap:8px}` · `.dues-months{gap:8px 6px; margin-top:10px}` → **월 칩 줄 ↔ 완납 요약 0px → 14px** · 칩 사이 5px→8px · 요약 알약 사이 6px→8px (320/360/375/390 전부 실측)
- **💬 회비 납부 확인 문의 — 「회비 납부 확인은 회계 백승준한테」**
  - `납부 확인이 안 된 달은 회계(백승준)에게 문의해 주세요.` · `이름이 회비 명단과 일치하지 않아요 — 회계(백승준)에게 문의해 주세요` (`팀장` → `회계(백승준)`)
- **🏷️ 하단 탭 라벨 분기 — 「팀원용에는 운영이 아니라 다른 이름으로 표시될 수 있나?」 → `더보기`**
  - 팀장·임원(미리보기 OFF): 6번째 탭 **`운영`** · 팀원·게스트·팀원 화면 미리보기(`isExec()=false`): 5번째 탭 **`더보기`** (`#tabbar .tabbtn[data-tab="ops"] span` + `aria-label` 을 `syncTabbar()` 에서 함께 변경 · `index.html` 기본값도 `더보기`)
- **🙏 회원가입 이름 칸 — 교역자 직분 표기**
  - placeholder: **`예: 홍길동 (교역자는 「홍길동 전도사」·「홍길동 목사」)`**
  - 도움말(`#authNameHelp`): **`팀원은 실명으로 가입해 주세요. 교역자분은 「○○○ 전도사」·「○○○ 목사」처럼 직분을 함께 적어 주시면 앱 전체에 그대로 표시돼요.`**
  - `display_name` 은 `trim()` 만 하고 내부 공백을 그대로 두므로 「홍길동 전도사」가 상단바·팀원 관리·기도 작성자에 그대로 표시됨(길이 제한 20자)
- **📄 하위 화면 스크롤 초기화** — `운영 → 전체 일정 열기` / `악보 자료실` 을 열 때 `#subpage.scrollTop = 0` 으로 맨 위부터 보이게(이전 화면 스크롤 위치가 남아 중간부터 열리던 문제 수정)
- **🔍 전 화면 겹침·잘림·가로 넘침 전수조사 (320×568 · 360×740 · 375×812 · 390×844)**
  - 홈(팀장·팀원 미리보기) · 콘티 목록/드로어/상세/플레이어/카드 편집기/PDF · 연습실 5도구 · 기도 · 악보 자료실·뷰어 · 회계(3카드·지출 폼·내역·회비 펼침/접힘·자동 업로드) · 운영(승인함·미리보기·팀원관리·설치·업데이트) · 전체 일정 연대기 — **자동 bounding-box 측정**
  - 결과: **121 상태 × 4 뷰포트 = 484 점검** — 텍스트 겹침 0 · 컨트롤 겹침 0 · 가로 넘침 0 · 텍스트 잘림 0 · 고정바 가림 0 (의도된 피아노 검은 건반 42 · 검색창 안 📅 버튼 10 만 예외 처리 · `work/rejoice_v436_audit/` 리포트 참조)
- DB 스키마·데이터 변경 없음(`dues_checks` 252칸 그대로) · `app.js`·`styles.css`·`index.html`·`sw.js`·`version.json`·`README.md`
- `APP_VERSION = '4.3.6'` · `?v=4.3.6` · `sw.js CACHE = 'rejoice-v4.3.6'` · `version.json`
- 검증: `verify_v436_live.py` 로컬/실배포 · 보드 `shots/live436_audit_and_chronicle.png`

## v4.3.5 변경 (🎚 재생속도 1x 눈금 정렬 · 🎨 송폼 구간 색 구분/1탭 찍기 · 📥 악보 저장·같은 곡 묶음 · 💰 팀 회비 완납 자동 합산)
- **🎚 재생속도 — 「1x로 되어있는곳이 그게 아니야」**
  - 원인: 슬라이더 thumb 중심은 `0.5x`~`2x` 범위에서 `value=1`일 때 **33.333%**(`11px + (폭-22px)/3`)인데, 눈금은 `space-between` 3칸이라 `1x`가 정확히 50%에 놓여 **손잡이와 어긋남**
  - `.cs-rate-ticks` → **`position:relative; height:18px`** + 각 눈금을 실제 비율로 배치(`left:calc(11px + (100% - 22px) * 0.333333)` / `0.666667`) · 양 끝(`0.5x`·`2x`)은 **thumb 반지름 11px** 만큼 안쪽 정렬 → **value=1 손잡이 중심 ↔ `1x` 글자 중심 오차 0.02px** (0.5x 0.5px · 1.5x 0px · 2x 0px)
  - 눈금 `0.5x`(0%) · **`1x`(33.333%)** · `1.5x`(66.667%) · `2x`(100%) — 현재 속도 눈금은 네이비 굵게
  - **원터치 속도 칩** `.cs-rate-chip` **`0.75x · 1x · 1.25x · 1.5x · 2x`** — 현재 속도와 같으면 `.on`(네이비) · 탭하면 슬라이더·`#plRateVal`·YouTube `setPlaybackRate` **즉시 동기화** (`plApplyRate()` 한 곳으로 모음) · 0.5~2x 슬라이더(0.05 단위) 그대로 유지
  - YouTube `infoDelivery` 의 늦게 도착한 예전 `playbackRate` 가 방금 바꾼 속도를 되돌리지 않도록 2초 가드(`PL.rateCmdAt`)
- **🎨 송폼 구간 구분 — 「intro verse chorus 이런거는 왜 구별이 안되어있어?」**
  - 플레이어 `.cs-sec-tab`(칩)과 `.cs-secrow`(행)에 **기존 송폼 팔레트(`fm-*`)** 적용 — **Intro**(슬레이트) · **Verse**(초록) · **Pre-Chorus**(골드) · **Chorus**(네이비) · **Bridge**(퍼플) · **Ending**(샌드) · **Interlude**(틸) → 6색 이상 구분 · 선택 `.on` 은 그 색의 진한 톤
  - **시간 상태 표시**: 저장됐으면 **`0:42`**(탭·행), 안 됐으면 **`미설정`** 작은 회색 글씨
  - **임원 1탭 찍기**: 각 구간 행에 **`지금 찍기`**(현재 재생 위치를 그 구간 시작으로 즉시 저장 — `plMarkSection`→`plSaveSectionTime`) · **`직접`**(`mm:ss` 입력 시트) · **`×`**(해당 구간 시간 삭제) → `RC().saveSections()` 가 `conti_songs.markers.sections` 에 저장, 실시간으로 모든 팀원에게 공유
  - **재생 중 하이라이트**: `infoDelivery` 의 `PL.time` 이 속한 구간 행·탭에 **`재생 중`** 배지 + 초록 외곽선(`.live`)이 자동 이동
  - **구간반복 미설정 안내 한 줄**: 임원 `아직 구간 시간이 없어요 — 임원이 영상 보며 '지금 찍기'로 설정하면 모든 팀원에게 공유돼요` / 팀원 `아직 설정된 구간 시간이 없어요`
  - 팀원은 읽기 전용(버튼 0개) — 색 구분·시간·재생 중 표시는 그대로
- **📥 악보 자료실 — 「악보는 자료실에서 다운받을 수 있게 해주고」**
  - 목록 카드·전체화면 뷰어·묶음 뷰어 섹션마다 **`📥 저장`** — Supabase 1시간 서명 URL → `fetch` → `Blob` → `<a download="원본 한글 파일명">` (iOS 는 `navigator.share({files})` → 실패 시 blob 저장 → 그것도 막히면 새 창) · 저장 중 `저장 중…` → 토스트 `악보를 저장했어요 — 파일명` · **팀장·임원·팀원 전원 사용 가능**
- **🎼 같은 곡은 한 카드로 — 「같은곡이면 하나 눌렀을때 거기에 다 보이게 해줘야지」** (DB 79행 무변경 · 프런트 그룹핑)
  - `sheetGroupKey(title)` — 제목 끝의 **쪽수 `(1/3)`·`(2-3)`**, **키 `(E키)`·`G키`**, **`(코드차트)`·`PDF`** 꼬리표만 떼고 공백·대소문자 무시. 부제 괄호(`더 원합니다 (예수 사랑합니다)`)와 날짜(`청년부 금성 기도회 콘티 (2026-12-11)`)는 그대로 → **79행 → 60개 곡 카드**
  - 묶인 카드 배지: **`3개`** + **`3쪽`**(쪽수 여러 장) 또는 **`A · E · G`**(키 여러 개) · 썸네일 우하단 개수 배지
  - 카드를 누르면 **묶음 뷰어**: 상단 스티키 칩(`1/3 · G키` / `2/3 · G키` / `3/3 · G키`, `A키` / `E키 PDF` / `G키`)으로 전환 + **아래로 모든 버전 나란히**(각 섹션에 `📥 저장`) · 콘티에서 `sheet_id` 로 열면 그 버전이 선택된 채 열림 · 상단 `📥 저장` 은 현재 보는 파일
- **💰 회계 — 「회비 완납 체크하면 회비 잔액도 올라가야하는거 아니야?」**
  - `finTotals()`: **팀 회비 수입 = 이월/기본액(`team_dues_budget`) + 완납 건수 × 5,000원** · **잔액 = 수입 − 지출** (전에는 참고 문구만 있고 잔액에 반영 안 됨)
  - 카드: 첫 칸 라벨 **`팀 회비 수입`** · 설명 줄 **`이월 0원 + 완납 5건 × 5,000원 = 25,000원`** · `팀 회비 지출` · **`팀 회비 잔액`**(음수면 빨강)
  - `O 완납`/`미납`/`- 면제` 탭 즉시(낙관적 반영) `#finSummary` 팀 회비 수입·잔액과 명단 완납 카운트가 함께 갱신 — 저장 실패하면 원래 상태로 되돌림
- DB 스키마 변경 없음(`sheet_music`·`conti_songs`·`dues_checks`·`worship_contis` 그대로) · `app.js`·`styles.css`·`index.html`(뷰어 헤더 저장 버튼)·`sw.js`·`version.json` 만 변경
- `APP_VERSION = '4.3.5'` · `?v=4.3.5` · `sw.js CACHE = 'rejoice-v4.3.5'` · `version.json` (v4.3.6 에서 `4.3.6` 으로 갱신)
- 검증: `verify_v435_live.py` 로컬/실배포 **95/95 PASS** · 보드 `shots/live435_player_speed_sections.png`

## v4.3.4 변경 (📅 콘티 연도 분리 · 🎨 iOS 상단 fixed 단색 매트 #0A2C59)
- **📅 콘티 연도 분리 (`#23940` "그리고 콘티는 연도도 나눠야해")**
  - **검색창 드로어(`#contiDrawer`) 맨 윗줄 = 연도 선택 탭** `#contiYears`: **`전체 · 2027년 · 2026년`** — 실제 DB 콘티 연도 + 올해/내년(2027) 기본 포함 · 최신순 (`contiYearsInfo()`)
  - 연도를 고르면 아랫줄 **월 선택 탭(`#contiMonths`)이 그 연도 월만**으로 필터: `2026년` → `전체 · 12월 (2) · 11월 (3) … 2월 (1)` · `2027년` → 2027년 콘티 월만(0건이면 월 탭은 `전체`만, 날짜 격자에 **`2027년 콘티가 아직 없어요` + `＋ 새 콘티 만들기` 버튼**)
  - **연도 탭은 목록 필터로도 적용** — 연도만 고르면 그 연도 콘티 전체(`2026년 콘티 29개`) · 2027년은 `2027년 콘티가 아직 없어요` + `＋ 새 콘티 만들기` + `전체 보기` · 월 탭은 v4.3.3대로 날짜 격자만 바꿈
  - **콘티 목록 연도별 그룹 헤더** `.cs-year-head`: `2027년`(빈 연도 → 0건 안내 카드) · `2026년 · 29개` · 전체 보기일 때도 연도가 섞이지 않게 구분 · 검색·날짜·연도 필터 중에는 맞는 연도 그룹만
  - **날짜 배지는 연도까지 표시**: `📅 26.12.11(금) ×` · 연도만 고르면 `2026년 ×`(골드 배지) · `×`는 한 단계씩 해제(날짜 → 연도 → 전체)
  - **검색어 + 연도 + 날짜 AND** 완벽 유지 (예: `11일` + `2026년` + `12/11(금)` → 1개 · `2026-12-11 검색 결과 1개`)
  - 320/360/375/390px 가로 넘침 0 · 연도 칩 1줄 · 드로어·목록 320px 실측 PASS
- **🎨 iOS 상단 다이나믹 아일랜드 blur/두 톤 제거 (실기기 `IMG_5584` · "위에가 좀 흐리잖아")**
  - `IMG_5584` 실측: status bar 뒤는 `rgb(10,44,89)` = #0A2C59 그대로 · 로고 줄 부근에 ±1~2 밝은 띠(약한 서리(프로스트) 느낌)는 **iOS 26 Liquid Glass 의 top edge scroll-frost**(OS가 safe-area 위에 거는 효과)로 확인 — 앱 CSS 에는 그런 색이 없음
  - `.topbar`: **`position: sticky` → `position: fixed; top:0; left:0; right:0; z-index:60`** · **`background:#0A2C59 !important`** · `background-image:none !important` · **`backdrop-filter:none !important`** · `box-shadow:none !important` · `::before/::after` 없음 · `padding-top:max(10px, env(safe-area-inset-top))` → 상태바~로고 줄까지 같은 단색 매트
  - `html`/`body` 배경: 모바일에서 **`linear-gradient` 제거** → 상단·오버스크롤 전부 단색 **#0A2C59** · `html{scroll-padding-top:var(--topbar-h)}`
  - **컨텐츠 `--topbar-h` 보정**: `syncTopbarH()` 가 실제 topbar 높이를 측정해 `--topbar-h` 로 설정 → `.main{padding-top:var(--topbar-h)}` · resize·orientationchange·폰트 로드·미리보기 띠 전환 때 재측정 · 첫 페인트 기본값 `calc(max(10px, safe-area) + 49px)`
  - 고정 헤더(z 60) 위로 올라와야 하는 기존 레이어 z-index 재정렬: `.subpage` 61 · `.scrim` 62 · `.cs-player` 63 · `.sheet`/`.cs-editor`/`.cs-pdf` 64 (`.viewer`·`.appr-gate`·`.toast` 80 · `.cs-zoom` 95 그대로) → 하위 화면·바텀시트·플레이어·에디터·스크림이 헤더를 정상적으로 덮음
  - `index.html`: `<meta name="theme-color" content="#0A2C59">` 1개 · `apple-mobile-web-app-status-bar-style=black-translucent` · `viewport-fit=cover` 유지 · manifest `theme_color`/`background_color` `#0A2C59` 그대로
- `APP_VERSION = '4.3.4'` · `?v=4.3.4` · `sw.js CACHE = 'rejoice-v4.3.4'` · `version.json`
- 검증: `verify_v434_live.py` 로컬/실배포 PASS ·보드 `shots/live434_year_tabs_and_topbar.png`

## v4.3.3 변경 (🔍 콘티 검색창 날짜 드로어 · ⚡ 시트 3종 자동 연결(임원 DB) · iOS 상단 상태바 #0A2C59)
- **콘티 목록 — 검색창 1개 + 접이식 날짜 드로어**
  - 평소 화면: 가로 스크롤 월/날짜 칩 바(`.cf-bar` · `#contiDays` 노출) **제거** → 검색창 1개(우측 작은 `📅` 버튼) + `+ 새 콘티 만들기` · `카톡으로 등록` + 메타 + 목록만 · 높이 대폭 절약
  - **검색창 focus(탭) 또는 `📅` 탭** → 검색창 바로 아래 **접이식 드로어(`#contiDrawer`)**가 열림: 윗줄 **월 선택 탭**(`전체 · 12월 · 11월 · 10월 · 9월 · …`, wrap 그리드) · 아랫줄 선택한 달의 **날짜 3~4열 격자**(`#contiDays` · 가로 스크롤 없음 · 달력 순서 오름차순) — 콘티 있는 날 **네이비 + 점**, 콘티 없는 금요일 **점선 회색**
  - **날짜 탭 → 즉시 필터 적용 + 드로어 자동 닫힘** · `닫기` 버튼 · 드로어 바깥 탭 → 닫힘 · 월 탭은 격자만 바꾸고 목록 필터는 날짜를 골라야 적용 · **검색어와 AND** 유지
  - 날짜 필터가 적용 중이면 검색창 바로 아래 **배지 1개**: `📅 12/11(금) ×` (`×` 누르면 즉시 해제) · 콘티 없는 금요일 탭 → `그 날짜 콘티가 없어요` + `전체 보기`
  - 320/360/375/390px 가로 넘침 0 · 격자 320px 3열 / 360px+ 4열 · 타일 높이 42px
- **⚡ 구글 시트 3종 Apps Script 웹훅 — 임원 전용 DB 자동 연결**
  - 공개 GitHub Pages JS에는 웹훅 URL을 하드코딩하지 않음(공개 JS 내 `AKfyc` 0건) — **`public.finance_settings`** (RLS `is_exec()` 이미 적용)에 `food_webhook_url` · `central_webhook_url` · `dues_webhook_url` 컬럼 추가, 3개 URL 저장 (`supabase/v4_3_3_finance_webhook_urls.sql`)
  - `exec`/`leader` 로그인 → `loadAll`이 3개 URL 자동 로드 → **localStorage 없이 모든 임원 폰에서 즉시 `⚡ 연결됨`** · `member`는 `finance_settings` SELECT RLS로 행 자체가 안 내려와 URL 절대 비노출(화면·응답·REST 모두)
  - 회계 → `⚡ 자동 업로드 연결` 요약에 **`✅ 식비 · 중앙예산 · 회비 시트 자동 연결됨`** 배지(부분 연결 시 `✅ 식비 · 중앙예산 시트 자동 연결됨 · 회비 미연결`) · 열어서 주소 **변경/해제**(빈 칸 저장) → `finance_settings`에 저장(`setFinanceHook`)
  - `+ 지출 기록 추가` → `식비` → `food_webhook_url`, `중앙예산/간식/장비/기타` → `central_webhook_url` 자동 POST(기존 그대로 · 팀 회비는 제외 안내) · 회비 입금 체크는 `dues_webhook_url`로 `시트에서 불러오기`(doGet `?mode=read`) · 체크 시 `setCell` POST
- **iOS 상단 상태바 뒤 #0A2C59 고정 (아이폰 실기기 피드백)**
  - `apple-mobile-web-app-status-bar-style: black-translucent` 유지 · `<meta name="theme-color" content="#0A2C59">` 고정(미디어쿼리 없음) · manifest `theme_color`/`background_color` #0A2C59
  - `.topbar` → **불투명 `#0A2C59`**(그라데이션·backdrop-filter 없음) + `padding-top: max(10px, env(safe-area-inset-top))` → 다이나믹 아일랜드/상태바 뒤까지 앱 네이비가 끊김 없이 채워짐
  - 좁은 화면 `html{background:#0A2C59; overscroll-behavior-y:none}` + `body` 상단 96px까지 `#0A2C59` 그라데이션(그 아래 크림) → 상태바·바운스 영역이 크림으로 비쳐 뿌옇게 보이던 문제 제거

## v4.3.2 변경 (📅 콘티 목록 금요일 날짜 칩 바 · 팀원 관리 접힘 아코디언 · 회계 「팀 회비」 3번째 주머니 · 우측 여백 틈새 0)
- **📅 콘티 목록 — 날짜 달력 피커 제거 → 금요일 날짜 칩 바**
  - 월별 칩 바로 아래 **2번째 줄 가로 스크롤 날짜 칩**(`#contiDays`) · 칩 높이 36px+ · 양끝 페이드 · 선택 칩 자동 가운데 정렬
  - **월 선택**(예: `12월`): 그 달의 날짜 칩 = **콘티 있는 날 먼저(최신순, 특별예배 포함) → 콘티 없는 금요일(최신순)** · `12/11(금)` · `12/4(금)` … · 콘티 있는 칩은 **진한 네이비 글자 + 점**, 콘티 없는 칩은 **점선 회색** · 콘티 없는 날짜도 탭하면 `그 날짜 콘티가 없어요` + `전체 보기`
  - **`전체`**: 실제 콘티가 있는 날 최신순 1줄 칩 (`12/11` · `12/4` · `11/27` …) — 금요일은 요일 생략, 금요일이 아닌 특별예배만 `4/5(일)` · `3/8(일)`
  - 선택한 날짜 칩 **다시 탭** 또는 칩 안 **`×`** → 즉시 해제 · 월 칩을 탭하면 날짜 자동 해제 · 기존 검색어와 AND 조합 그대로
- **운영 → 팀원 관리 — 기본 접힘 아코디언 + 2줄 카드형 행**
  - **`팀장 · 임원 (N명) ▾`**(딥 네이비) · **`팀원 (M명) ▾`**(웜 크림+골드) 헤더를 탭하면 명단이 바로 아래 펼쳐짐 / 다시 탭하면 접힘 · **초기 상태 둘 다 접힘**(운영 탭이 짧고 시원하게 · `가입 승인 요청함`은 맨 위 그대로)
  - 펼친 각 행: 윗줄 **이름(15px 굵게) · 파트(회색)** + 우측 끝 배지(`나`/`팀장`/`임원`/`팀원`) / 아랫줄 오른쪽 정렬 **`팀원으로`·`임원으로 승인` + `탈퇴`**(간격 8px · 높이 38px · 패딩 0 14px · 행마다 하단 구분선) · 팀장 본인 행은 아랫줄 없음 · 다른 팀장은 `보호`
- **회계 — 세 번째 주머니 「팀 회비」 (드라이브 시트 3개와 1:1)**
  - 카드 ③ **TEAM DUES · 팀 회비**(화이트/슬레이트 + 네이비·골드): `수입/예산`(연필 수정 · 신규 `finance_settings.team_dues_budget` 기본 0) · `팀 회비 지출` · **`팀 회비 잔액`** · `완납 기준 자동 합계 참고: N건 × 5,000원 = M원`(`dues_checks` 완납 O 자동 집계) · `🔒 팀 회비 별도 관리` · **세 주머니 합산 잔액 없음**
  - 분류 칩 `식비 / 중앙예산 / 팀 회비 / 간식 / 장비 / 기타` — `식비`→식비 잔액 · `팀 회비`→팀 회비 잔액 · 나머지→중앙예산 잔액 차감 (`팀 회비 잔액에서만 차감 (목간이동 불가)` 안내)
  - 지출 내역 필터 **`전체 / 식비 / 중앙예산 / 팀 회비`** · `CSV`·`시트 복붙`도 팀 회비 지원(`리조이스_팀회비지출장부_날짜.csv` · `팀 회비 시트 「지출 내역」 A5`) · 회비는 회비 장부 시트 구조가 달라 자동 업로드(Apps Script POST)만 제외
  - 드라이브 시트 버튼 3개: `↗ 식비 시트 열기` · `↗ 중앙예산 시트 열기` · **`↗ 회비 시트 열기 (팀 회비)`**(기존 `리조이스 회비 장부(2027)` 125HJcDD…)
- **우측 여백 틈새 0**: 좁은 화면(`max-width:559px`)은 `html/body` 배경도 크림 · `html/body/.app` `overflow-x:clip` · `.card/.sec/.fin-card` width 100% → 가장자리에 어두운 띠가 생기지 않음
- **DB**: `supabase/v4_3_2_team_dues_budget.sql` (재실행 안전 · `team_dues_budget bigint not null default 0`)
- 검증: `verify_v432_live.py` 로컬/실배포 PASS · 보드 `shots/live432_friday_chips.png`
- `APP_VERSION = '4.3.2'` · `?v=4.3.2` · `sw.js CACHE = 'rejoice-v4.3.2'` · `version.json`

## v4.3.1 변경 (📅 콘티 목록 월·날짜 필터 · 팀원 관리 분리·탈퇴 · 가입 실명 안내 · 회계 식비/중앙예산 분리)
- **📅 콘티 목록 필터 (검색창 바로 아래)**
  - **월별 칩 가로 스크롤**: `전체` + 실제 콘티가 있는 월 최신순(`12월 (2)` · `11월 (3)` · `10월 (4)` …) · 연도가 2개 이상이면 `26년 12월 (2)` · 선택 칩 자동 가운데 정렬 · 가장자리 페이드
  - **📅 날짜 선택 칩**: 네이티브 `input[type=date]`(투명 입력이 칩 전체를 덮음 → 탭하면 기기 날짜 피커) · 선택하면 그 날짜 콘티만 필터 · 선택 후 `×`로 해제
  - 기존 **검색어와 AND 조합** · 월 칩 ↔ 날짜는 서로 배타 · 목록 메타가 `전체 콘티 29개` → `2026년 12월 콘티 2개` / `2026-12-11 콘티 1개` / `2026년 12월 검색 결과 1개`로 바뀜
  - 해당 날짜 콘티가 없으면 **`그 날짜 콘티가 없어요`** + **`전체 보기`**(월·날짜·검색어 모두 초기화) · 검색 결과 0건이면 `검색 결과가 없어요.` + `전체 보기`
- **운영 → 팀원 관리 2개 섹션 분리**: **`팀장 · 임원 (N명)`**(팀장 위 → 임원, 네이비 헤더) / **`팀원 (N명)`**(웜 크림 헤더) · 기존 역할 배지·`임원으로 승인` / `팀원으로` 버튼 그대로
- **팀원 내보내기(탈퇴 처리) — 팀장 전용**: 다른 팀원 행마다 **빨강 아웃라인 `탈퇴`** → 페이지 내 확인 시트(confirm 미사용) *"OO님을 팀에서 탈퇴 처리할까요? 다시 쓰려면 새로 가입·승인이 필요해요."* + `취소` / `탈퇴 처리`
  - RPC **`public.remove_team_member(target_uid uuid)`** SECURITY DEFINER · **오직 `is_leader()`** · **본인/팀장 대상 차단** · 없는 uid 차단 → `push_subscriptions` · `profiles` · `auth.users` 삭제(모든 FK 가 CASCADE / SET NULL 확인 → 이메일 재가입 가능)
- **회원가입 실명 안내**: 이름 칸 라벨 `이름 (실명)` · placeholder `실명 입력 (예: 홍길동)` · 입력칸 바로 아래 골드/네이비 안내 **`※ 꼭 실명으로 가입해 주세요! (회비·승인 확인에 사용돼요)`** · 회원가입 탭 전환 시 시트 제목도 `회원가입`
- **회계 — 식비 / 중앙예산 두 주머니 (목간이동 불가 · 합산 잔액 없음)**
  - 카드 ① **식비**(딥 네이비): `예산 3,600,000원`(연필 수정 · `finance_settings.annual_budget`) · `식비 지출` · **`식비 잔액`** · `🔒 식비 전용 · 목간이동 불가`
  - 카드 ② **중앙예산**(웜 크림 + 골드 보더): `예산 1,300,000원`(연필 수정 · 신규 `finance_settings.operating_budget`, 기본 1,300,000) · `중앙예산 지출`(중앙예산·간식·장비·기타 합산) · **`중앙예산 잔액`** · `🔒 중앙예산 전용 · 목간이동 불가`
  - 분류 칩 `식비 / 중앙예산 / 간식 / 장비 / 기타` — `식비`만 식비 잔액에서, 나머지 4개는 중앙예산 잔액에서 차감 · 분류 선택 시 안내 1줄(`식비/중앙예산 잔액에서만 차감 (목간이동 불가)`)
  - 지출 내역 필터 **`전체 / 식비 / 중앙예산`** · `CSV`·`시트 복붙`도 현재 필터 기준(파일명 `리조이스_식비지출장부_` / `리조이스_중앙예산지출장부_` / `리조이스_전체지출장부_`)
  - 드라이브 시트 버튼 2개: **`↗ 식비 시트 열기`**(18oBHFS… 기존) · **`↗ 중앙예산 시트 열기`**(1npfQzs2aMqpLWpeXbKui6dwutZSAiltH7CZ_3vo5_-g 신규) · 자동 업로드 URL 2칸(식비 / 중앙예산 Apps Script 웹앱 URL)로 분리
- **DB**: `supabase/v4_3_1_finance_split_and_remove_member.sql` (재실행 안전) · `worship_contis` 찌꺼기 `2099-12-31` 테스트 콘티 0건 확인(이미 정리됨 · 2026년 29건·159곡 보존)
- 검증: `supabase/rls_test_v431.py` **22/22** · `verify_v431_live.py` **로컬/실배포 PASS** · 보드 `shots/live431_conti_date_filter.png`
- `APP_VERSION = '4.3.1'` · `?v=4.3.1` · `sw.js CACHE = 'rejoice-v4.3.1'` · `version.json`

## v4.3 변경 (🔔 무료 Web Push 알림 · 자동/당겨서 새로고침 · 새 버전 배너 · 회계 입력폼 수정 · 회비 접힘)
- **🔔 알림 설정 (운영 탭 → PUSH · 알림)**: `🔔 알림 켜기 / 끄기` 토글 · 세부 항목 토글(`새 팀 공지` · `새 콘티 등록` · 팀장 전용 `가입 승인 요청` · 임원·팀장 `기도제목`) · 팀장 전용 **`테스트 알림 보내기`**
  - iPhone Safari(홈 화면 앱 아님)로 열면 *"공유 → 홈 화면에 추가한 앱에서 열어야 아이폰 알림이 와요!"* 안내 표시 (iOS 16.4+ 홈 화면 웹앱 · Android 모두 동작)
  - 구독은 `push_subscriptions`(본인 row만 RLS) · 발송은 Supabase Edge Function **`send-push`**(VAPID ES256 + RFC 8291 aes128gcm · 외부 모듈 없음) · 발송 기록은 `push_logs`(팀장만 SELECT)
  - 트리거: `team_notices` INSERT → 전체 승인 구독자 · `worship_contis` INSERT → 전체 · `profiles` INSERT(pending) → 팀장만 · `prayer_requests` INSERT → 기도제목 알림을 켠 구독자 (pg_net → send-push)
  - `sw.js` `push` 핸들러(제목·본문·180×180 배지·tag) + `notificationclick`(앱 탭 포커스 / `?tab=conti&date=…`·`?tab=ops` 열기) · `?tab=` 딥링크 지원
- **자동 재동기화**: 앱으로 돌아오면(`visibilitychange` · `pageshow` · `focus` · `online`) 10초 쿨다운 후 실시간 채널 재연결 + 핵심 데이터 백그라운드 리로드 + 서비스워커·`version.json` 체크
- **당겨서 새로고침(Pull-to-Refresh)**: 각 탭 맨 위에서 아래로 당기면 `당겨서 새로고침` → `놓으면 새로고침` → `새로고침 중…` → `새로고침 완료` (입력칸·모달·연습실 탭 템포/드럼 패드에서는 동작 안 함)
- **새 버전 배너**: `version.json`(no-store)·SW `updatefound`/`controllerchange` 감지 → 슬림 골드 띠 `새 버전이 나왔어요 · [지금 업데이트]` → 누르면 `SKIP_WAITING` + 즉시 리로드
- **회계 입력폼 수정**: 지출 기록의 `날짜`(`input[type=date]`)와 `금액(원)`이 아이폰에서 겹치던 문제 해결 — 2열 grid `minmax(0,1fr)` · `min-width:0` · `-webkit-appearance:none` · 480px 이하 1열(위 날짜·아래 금액) 스택
- **회비 입금 현황 접힘**: 기본은 월 칩 + `완납/면제/미납` 요약 숫자만 → `명단 보기 · 체크 (21명) ▾` 또는 요약 칩을 누르면 해당 필터로 명단·시트 연동 펼침 (`접기 ▴`)
- `APP_VERSION = '4.3.0'` · `?v=4.3.0` · `sw.js CACHE = 'rejoice-v4.3.0'` · `version.json`
- DB: `supabase/v4_3_push_and_refresh.sql` (재실행 안전) · Edge Function: `supabase/functions/send-push/index.ts`

## v4.2 변경 (🧾 회계 탭 신설 · 영수증 사진 · 가입 승인 요청함 · 콘티 테마 통일 · 연습 체크 제거)
- **콘티 탭 REJOICE 테마 통일** — 구조·배치는 100% 그대로, `.conti-studio` 색만 로열 블루 → **딥 네이비 `#0A2C59`(hover `#0D3870`) · 골드 `#B59457`/`#C9A76A` · 웜 크림 `#FAF6F0` · 웜 보더 `#E7E0D4`** (플레이어·송리스트 카드 편집기·PDF 미리보기 포함 · 송폼 칩 Intro/Verse/Pre-Chorus/Chorus/Bridge/Ending 차분한 톤)
- **콘티 목록 우측 잘림 수정** — `.cs-page` 좌우 padding safe-area + `overflow-x:clip` + `min-width:0` 전수 점검 → 320/360/375/390px 모두 `1개` 오른쪽 16px 여백 확보 · 가로 넘침 0
- **연습 체크 제거** — 콘티 상세 `연습 진행 N/M곡` 프로그레스 카드 · 곡 카드 완료 체크 원 · 곡 시트 `연습 완료 체크` 버튼 · `practice_checks` 읽기/쓰기 호출 전부 제거 (DB `practice_checks` 테이블은 보존)
- **팀장·임원 전용 `회계` 탭 신설** (하단 탭 6개: 홈 · 콘티 · 연습실 · 기도 · **회계** · 운영 · 팀원·게스트는 기존 5탭 그대로 — `회계` 숨김, 팀원은 `운영 → 내 회비 납부 현황`만)
  - **초심플 예산 요약 카드** — `예산 3,600,000원`(연필 아이콘으로 팀장·임원 수정 · `public.finance_settings`) · `총 지출` · `남은 잔액`(크게, 예산 − 총 지출 실시간) + 작은 소계 `식비 N원 · 운영비 N원`
  - 기존 **식비 정산 계산기 · 진행 주수 · 인원 14명 · 회당 예산 · 월별 진행 주수 · 제외 8회 · 43주 · 360만 원** 문구/UI 완전 삭제
  - **지출 장부** — 분류 칩 `식비 / 운영비 / 간식 / 장비 / 기타` · `날짜 · 내용 · 금액 · 메모` · **📷 영수증 사진 첨부**(JPG·PNG·WebP·PDF · 20MB · 비공개 Storage 버킷 **`receipts`** · `budget_items.receipt_path`) → 지출 행 **`🧾 영수증`** 버튼 → **1시간 서명 URL 전체화면 확대 보기(1×→1.6×→2.2×)**
  - 구글 드라이브 「리조이스 식비 지출 장부(2027)」 연동 3버튼(`📥 CSV 내려받기` · `📋 시트 복붙 복사` · `↗ 드라이브 시트 열기`) + `⚡ 자동 업로드 연결 (선택)` 그대로 유지
  - **회비 입금 현황 · 시트 연동**(v4.0 21명 1~12월 O/-/미납 체크 · CSV · 복붙 · 시트 열기 · `↻ 시트에서 불러오기` · `⚡ 자동 업로드 연결`)을 `운영`에서 `회계` 탭으로 그대로 이전 — 공개 JS에 타인 이름 0건 유지(명단은 `dues_members` DB에서만)
- **팀장 전용 `가입 승인 요청함`** — `운영` 탭 맨 위 카드(대기 건수 레드 배지 + 하단 `운영` 탭 숫자 배지) · 각 요청 `이름 · 파트 · 이메일 · 요청 일시` + 1탭 **`팀원 승인` / `임원 승인` / `거절`**
  - `profiles + approval_status('pending'|'approved'|'rejected' default 'approved') + email` · 신규 가입 트리거 `handle_new_user` → **pending** · 기존 계정(이승연 leader · 승연2 member) approved 유지
  - `pending`/`rejected` 로그인 시 **전체 화면 안내**(`가입 승인 대기 중이에요 · 팀장님 승인 후 바로 사용할 수 있어요` / `가입이 승인되지 않았어요`)만 보이고 데이터 로드·실시간 구독 0 · **RLS `is_approved()`** 를 `calendar_events`·`team_notices`·`worship_contis`·`conti_songs`·`conti_comments`·`sheet_music`·`prayer_*`·`dues_*`·`budget_items`·`finance_settings`·Storage·`get_my_dues()` 전부에 반영
  - RPC **`public.set_user_approval(target_uid, new_status, new_role)`** SECURITY DEFINER · **오직 `is_leader()`** · 팀장/본인 보호 · 승인 상태 변경은 트리거로 팀장만
- DB 마이그레이션 `supabase/v4_2_finance_and_approval.sql` (재실행 안전)
- 검증: RLS REST `supabase/rls_test_v42.py` **80/80** · 로컬 e2e `test_v42_local.py` **105/105** · 실배포 `verify_live_v42.py` **132/132** · v4.1 회귀 68/68 · 보드 `shots/live42_finance_approval_theme_board.png`
- `APP_VERSION = '4.2.0'` · `?v=4.2.0` · `sw.js CACHE = 'rejoice-v4.2.0'`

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
  - 이름이 명단과 다르면 `이름이 회비 명단과 일치하지 않아요 — 회계(백승준)에게 문의해 주세요`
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
| **팀장 `leader`** (이승연 님 · chloesway@kakao.com) | 완전 총괄 — 모든 임원 권한 + 「운영」 맨 위 **「가입 승인 요청함」(팀원 승인 / 임원 승인 / 거절 · `set_user_approval` RPC — 팀장만)** + 「팀원 관리」에서 유일하게 임원 승인/변경 가능. 팀장 행 보호 |
| **임원 `exec`** | **`회계` 탭(예산 · 지출 장부 · 영수증 · 회비 입금 현황)** · 콘티·송리스트 카드·인쇄/PDF·의견·임원 노트·임원 기도 모음·JSON 백업·링크 설정·**달력 일정 CUD(팀원 전체 + 임원 전용)** |
| **팀원 `member`** | 기도제목(공개·임원전용·🙏)만 등록/수정/삭제 · 콘티 읽기 전용 · **달력은 팀원 일정만 읽기** · **회비는 `get_my_dues()`로 본인 1~12개월만**(`운영 → 내 회비 납부 현황`) · **`회계` 탭 없음** |
| **게스트** | 로그인 전 — 연습실 5종·2027 연간 일정·순서표·생일 달력 (악보 자료실은 로그인 후) |
| **가입 승인 대기 `pending` · 거절 `rejected`** | 로그인은 되지만 안내 화면만 보이고 **모든 팀 데이터 RLS 차단(`is_approved()`)** — 데이터 로드·실시간 구독 없음 · 팀장이 승인(팀원/임원)하면 바로 이용 |

- 역할은 서버 RLS로 강제(`profiles.role` check · `is_leader()` / `is_exec()` / `is_approved()` · `guard_profile_role` 트리거 — 승인 상태 변경은 팀장만).
- Realtime(웹소켓): 콘티·곡·연습 체크·의견·기도제목·함께 기도·팀 공지 + **달력 일정(전용 채널)**.
- Service Worker 캐시: `rejoice-v4.3.8` (앱 셸 오프라인 캐시 + 새 버전 자동 갱신).

## Supabase 스키마 (요약)
`profiles`(+`approval_status`·`email` v4.2) · `worship_contis` · `conti_songs` · `practice_checks`(보존, 프런트 호출 없음) · `conti_comments` · `tee_orders`(보존, 프런트 미사용) · `exec_notes` · `budget_items`(+`receipt_path` v4.2) · `finance_settings`(v4.2 · 연 예산 싱글턴) · `prayer_requests` · `prayer_amens` · `prayer_exec_notes` · `team_notices`(v3.3) · `calendar_events`(v3.5) · **`sheet_music`(v3.7)** + Storage 버킷 **`sheet-music`**(v3.7 · 비공개) · **`dues_members` · `dues_checks`(v4.0)** + `get_my_dues()` · **Storage 버킷 `receipts`(v4.2 · 비공개 · 영수증)** + `set_user_approval()` · `is_approved()`
- DDL/RLS/Realtime/시드: `supabase/v3_schema.sql` · `v3_prayer.sql` · `v3_prayer_v2.sql` · `v3_1_roles.sql` · `v3_3_notices.sql` · `v3_5_calendar.sql` · `v3_7_sheets.sql` · `v4_0_dues.sql` (+ 로컬 전용 `v4_0_dues_seed.sql`) · **`v4_2_finance_and_approval.sql`**
- 팀장 지정: SQL Editor에서 `update public.profiles set role='leader' where id='<uid>';`
- 첫 임원 승격: `select public.promote_to_exec('가입한 이메일');`

© 2027 REJOICE Worship Team · 이승연
