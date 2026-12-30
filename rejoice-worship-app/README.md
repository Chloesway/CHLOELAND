# REJOICE 찬양팀 2027 — v3.4

REJOICE 찬양팀 2027을 위한 설치형 웹앱(PWA)입니다. GitHub Pages에서 HTTPS로 열리고, 안드로이드 Chrome·아이폰 Safari에서 **홈 화면에 추가**하면 앱처럼 사용할 수 있습니다.

- 주소: https://chloesway.github.io/CHLOELAND/rejoice-worship-app/
- 백엔드: **Supabase 독립 프로젝트 `rejoice-worship-2027`** (리전 ap-northeast-2 서울)
  - `https://iijdikrizrzmizjgrfio.supabase.co`
  - 프런트엔드에는 **Publishable(anon) 키만** 기록(`supabase-config.js`). service_role/secret 키는 어디에도 없음.
- 구성: 하단 탭 **홈 · 콘티 · 연습실 · 기도 · 운영** (자료실은 운영 메뉴에서 진입)
  - **홈 (v3.4 초심플)**: **딱 2개만** — ① 다음 일정 카드(D-DAY + 전체 일정 보기) ② **실시간 팀 공지 · 확인 체크**(팀장·임원만 추가·고정·수정·삭제, 모든 팀원 폰에 즉시 반영 · 확인 체크는 기기별 저장) · 게스트는 상단 로그인 안내 1줄 + 다음 일정 카드
  - **콘티**: 곡 목록 · 예배 순서 · (임원 이상) 파트 편성 / 곡별 상세 · 연속재생 · (임원 이상) 송리스트 카드 · 인쇄/PDF · JSON 백업 / 임원 이상: 연습 체크 · 의견(댓글) — 팀원은 곡 보기·연속재생·카톡 요약·메모 읽기만
  - **연습실**: 메트로놈 · 튜너 · 싱어 건반 · 기타/베이스 코드표 · 드럼 리듬 · 코드 진행 사전 (로그인 없이 오프라인 사용 가능)
  - **기도**: 한 달에 팀원당 1건 · ① 팀 전체 기도제목(팀원 모두 열람 + 🙏 함께 기도했어요) ② 임원에게만 보이기(본인+임원만) — **팀원도 등록·수정·삭제·🙏 가능** · 임원은 「임원 전용 기도제목 모음」·「이달의 기도제목 카톡 요약 복사」
  - **운영**: `2027 전체 일정 열기` · `자료실 열기` · (로그인) 내 정보 · (임원 이상) 임원 전용 노트·회의록 · 식비 지출 장부 · 팀원별 연습 체크 현황 · 팀원 관리(임원 승인·해제는 팀장만!) · 식비 정산 계산기 · 백업/복원 · 링크 설정 · 앱 설치/QR 공유 · 버전/업데이트

## 3단계 권한 (v3.1~v3.2)
| 역할 | 권한 |
|---|---|
| **팀장 `leader`** (이승연 님 · chloesway@kakao.com) | 완전 총괄 — 모든 임원 권한 자동 포함 + 「팀원 관리」에서 유일하게 **임원으로 승인 / 팀원으로 변경** 가능. 팀장 행은 보호 표시로 잠금 |
| **임원 `exec`** | 콘티·송리스트 카드·인쇄/PDF·연습 체크·의견·식비 장부·임원 노트·임원 기도 모음·JSON 백업·링크 설정. 팀원 관리 목록은 보기만(승인/해제 버튼 없음) |
| **팀원 `member`** | **기도제목(공개·임원전용·🙏)만 등록/수정/삭제** · 콘티 읽기 전용(메모 읽기만, 연습 체크 버튼은 읽기 전용 표시) · 운영: 일정·자료실 보기, 내 이름·파트 수정 폼 없음(읽기 전용) |
| **게스트** | 로그인 전 — 연습실 5종·자료실·일정. 홈은 상단 「로그인하면 팀 공지를 볼 수 있어요」 1줄 + 로그인 버튼과 다음 일정 카드만 |

- **역할은 서버 RLS로 강제**됩니다(화면 숨김은 보조).
  - `profiles.role` check: `('leader','exec','member')` · `is_leader()` / `is_exec()` (`leader` 자동 포함, security definer)
  - `guard_profile_role` 트리거: `role` 변경은 **오직 팀장만** `exec ↔ member`로 · `leader` 역할은 인증 사용자 누구도 지정·해제 불가 · `member`는 본인 `profiles` 행(`display_name`,`part`)도 수정 불가
  - 팀원 쓰기 차단: `conti_comments` INSERT/DELETE · `practice_checks` INSERT/UPDATE/DELETE · `profiles` UPDATE → 모두 `is_exec()`만
  - `worship_contis`·`conti_songs`·`exec_notes`·`budget_items` → `is_exec()`만 (기존과 동일, leader 포함)
  - `prayer_requests`·`prayer_amens`·`prayer_exec_notes` → 기존 정책 그대로(팀원 가능)
- Realtime(웹소켓)으로 콘티·곡·연습 체크·의견·기도제목·함께 기도·**팀 공지**가 팀원 화면에 즉시 반영됩니다.
- Service Worker 캐시: `rejoice-v3.4.0` (앱 셸 오프라인 캐시 + 새 버전 자동 갱신, `index.html`에 `?v=3.4.0` 버전 쿼리)

## v3.4 변경 (홈 초심플 — 바로 꺼내쓰기 제거)
- 홈의 **`QUICK · 빠른 실행 / 바로 꺼내 쓰기`** 6버튼 섹션을 완전 삭제 — 홈 화면에는 **다음 일정 카드 + 팀 공지 · 확인 체크**만 남김.
- 게스트 홈은 상단 **로그인 안내 1줄**(+로그인 버튼)과 다음 일정 카드만 — 별도 게스트 카드·공지 안내 카드 제거.
- 바로 꺼내쓰기 버튼이 가리키던 기능은 그대로 보존: 자료실은 운영 탭, 이달의 기도제목은 기도 탭, 식비 계산기는 운영 탭(임원 이상), 코드 진행 사전은 연습실, 앱 설치·단톡 문구는 운영 탭.
- `sw.js` 캐시 `rejoice-v3.4.0` · `index.html` `styles.css?v=3.4.0` / `cloud.js?v=3.4.0` / `app.js?v=3.4.0` 강제 갱신.
- 소스·HTML·JS·CSS·JSON·DB(`team_notices`·`worship_contis`·`exec_notes` 등) 전수 확인: 맨투맨·단체복·실측표·비캔버스·488,750 0건.

## v3.3 변경 (실시간 팀 공지 — Supabase team_notices)
- 홈 공지사항을 Supabase `public.team_notices` 로 이전 — **팀장·임원이 공지를 올리면 모든 팀원 폰에 실시간으로 뜹니다.**
- **팀장(`leader`) · 임원(`exec`)**: 새 공지 입력칸 + `추가` · 고정(`📌`) · 수정 · 삭제 버튼 노출(DB 반영 + Realtime).
- **팀원(`member`)**: 공지 읽기 + 본인 확인 체크만 — 입력칸·추가·고정·수정·삭제 버튼 전부 숨김(서버 RLS `is_exec()`로도 차단).
- **개인 확인 체크(완료 동그라미)** 는 각자 기기 `localStorage`(`rejoice.v3.noticeDone`)에 별도 저장 — 한 사람이 체크해도 다른 사람 화면에선 지워지지 않습니다.
- 정렬: 고정 공지 상단 → 최신순(`created_at` desc). 각 공지에 올린 사람 이름 · 날짜 표시.
- 게스트: 로그인 후 팀 공지를 실시간으로 볼 수 있다는 안내 + 로그인 버튼.
- Supabase: `team_notices` 표 + RLS(SELECT authenticated 전원 · INSERT/UPDATE/DELETE `is_exec()`만 · anon 차단) + Realtime publication + 시드 2건 — `supabase/v3_3_notices.sql`

## v3.2 변경 (맨투맨 제거 · 상시 공지 중심)
- 단체복(맨투맨) UI·문구를 앱 화면·안내에서 전면 제거 — 홈 기본 공지, 운영 탭 섹션, 자료실 회의 자료 설명, 메타 설명, 안내 문서까지 정리. 예전 기기 저장소에 남은 옛 공지도 로드 시 자동 정리.
- Supabase의 `tee_orders` 테이블·RLS 정책은 **그대로 보존**(DB 무변경) — 프런트엔드에서만 조회·UI를 걷어냄.
- 홈 **상시 · 최신 공지 · 체크**: 매번 공지하는 항목을 더하고, 고정·완료 체크·수정·삭제.

## Supabase 스키마 (요약)
`profiles` · `worship_contis` · `conti_songs` · `practice_checks` · `conti_comments` · `tee_orders`(보존, 프런트 미사용) · `exec_notes` · `budget_items` · `prayer_requests` · `prayer_amens` · `prayer_exec_notes` · **`team_notices`(v3.3)**
- DDL/RLS/Realtime/시드: `supabase/v3_schema.sql` · `supabase/v3_prayer.sql` · `supabase/v3_prayer_v2.sql` · **`supabase/v3_1_roles.sql`** · **`supabase/v3_3_notices.sql`**
- 팀장 지정: SQL Editor에서 `update public.profiles set role='leader' where id='<uid>';`
- 첫 임원 승격: `select public.promote_to_exec('가입한 이메일');` (SQL Editor)

© 2027 REJOICE Worship Team · 이승연
