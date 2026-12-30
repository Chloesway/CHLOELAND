# REJOICE 찬양팀 2027 — v3.0

REJOICE 찬양팀 2027을 위한 설치형 웹앱(PWA)입니다. GitHub Pages에서 HTTPS로 열리고, 안드로이드 Chrome·아이폰 Safari에서 **홈 화면에 추가**하면 앱처럼 사용할 수 있습니다.

- 주소: https://chloesway.github.io/CHLOELAND/rejoice-worship-app/
- 백엔드: **Supabase 독립 프로젝트 `rejoice-worship-2027`** (리전 ap-northeast-2 서울)
  - `https://iijdikrizrzmizjgrfio.supabase.co`
  - 프런트엔드에는 **Publishable(anon) 키만** 기록(`supabase-config.js`). service_role/secret 키는 어디에도 없음.
- 구성(v3.0): 하단 탭 **홈 · 콘티 · 연습실 · 기도 · 운영** (자료실은 홈 빠른 실행 맨 위 · 운영 메뉴에서 진입)
  - **홈**: 게스트 로그인 안내 · D-DAY · 전체 일정 · 빠른 실행(자료실 · 이달의 기도제목 · 식비 계산기(임원) · 코드 진행 사전 · 앱 설치 · 단톡 공유) · 공지 체크
  - **콘티**: 곡 목록 · 예배 순서 · (임원) 파트 편성 / 곡별 상세 · 연속재생 · (임원) 송리스트 카드 · 인쇄/PDF · JSON 백업 / 모두: 본인 연습 체크 · 의견(댓글)
  - **연습실**: 메트로놈 · 튜너 · 싱어 건반 · 기타/베이스 코드표 · 드럼 리듬 · 코드 진행 사전 (로그인 없이 오프라인 사용 가능)
  - **기도**: 한 달에 팀원당 1건 · ① 팀 전체 기도제목(팀원 모두 열람 + 🙏 함께 기도했어요) ② 임원에게만 보이기(본인+임원만) · 임원은 「임원 전용 기도제목 모음」·「이달의 기도제목 카톡 요약 복사」
  - **운영**: 일정 · 자료실 · (팀원) 맨투맨 사이즈 제출 / (임원) 임원 노트 · 식비 지출 장부 · 팀원별 연습 체크 현황 · 팀원 역할 관리 · 식비 계산기 · JSON 백업 · 링크 설정 · 앱 설치/QR · 앱 정보
- **역할은 서버 RLS로 강제**됩니다(화면 숨김은 보조). `exec_notes`·`budget_items`·`prayer_exec_notes`는 DB 자체가 임원/본인만 조회 가능.
- Realtime(웹소켓)으로 콘티·곡·연습 체크·의견·맨투맨 제출·기도제목·함께 기도가 팀원 화면에 즉시 반영됩니다.
- 로그인 전(게스트)에도 연습실 5종·자료실·일정은 그대로 쓸 수 있고, 콘티·기도·맨투맨 제출은 로그인 안내가 나옵니다.
- Service Worker 캐시: `rejoice-v3.0.0` (앱 셸 오프라인 캐시 + 새 버전 자동 갱신)

## Supabase 스키마 (요약)
`profiles` · `worship_contis` · `conti_songs` · `practice_checks` · `conti_comments` · `tee_orders` · `exec_notes` · `budget_items` · `prayer_requests` · `prayer_amens` · `prayer_exec_notes`
- DDL/RLS/Realtime/시드: `supabase/v3_schema.sql` · `supabase/v3_prayer.sql` · `supabase/v3_prayer_v2.sql`
- 첫 임원 승격: `select public.promote_to_exec('가입한 이메일');` (SQL Editor)

© 2027 REJOICE Worship Team · 이승연
