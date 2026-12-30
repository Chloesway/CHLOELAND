# REJOICE 찬양팀 2027 — v2.0

REJOICE 찬양팀 2027을 위한 설치형 웹앱(PWA)입니다. GitHub Pages에서 HTTPS로 열리고, 안드로이드 Chrome·아이폰 Safari에서 **홈 화면에 추가**하면 앱처럼 사용할 수 있습니다.

- 주소: https://chloesway.github.io/CHLOELAND/rejoice-worship-app/
- 구성(v2.0): **홈**(D-DAY·전체 일정·공지 체크) · **콘티**(곡 목록·예배 순서·파트 편성 + 곡별 상세·연속재생·송리스트 카드·인쇄/PDF·메모·백업) · **연습실**(메트로놈·튜너·싱어 건반·기타/베이스 코드표·드럼 리듬·코드 진행 사전) · **자료실** · **운영**(식비 계산기·맨투맨·앱 설치·백업)
- 외부 CDN 없이 순수 HTML5 / JS / Canvas / Web Audio로 오프라인 동작합니다. (YouTube 연속재생만 인터넷 필요)
- 개인 메모와 설정은 각 기기의 `localStorage`에만 저장되며 서버로 보내지 않습니다. v1.0 데이터(`rejoice.v1.*`)는 지우지 않고 `rejoice.v2.*`로 복사해 옵니다.
- 팀 전용 링크(구글 시트·자료실)는 앱에 포함하지 않고, 사용자가 기기에서 직접 입력하는 칸으로만 제공합니다.
- Service Worker 캐시: `rejoice-v2.0.0` (기존 설치자는 새 버전으로 자동 갱신)

© 2027 REJOICE Worship Team · 이승연
