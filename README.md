# 기로의 정원 — 다운로드 공개 설정

공개 시각: **2026년 12월 25일 00:00 (한국 시간, KST)**.
12월 24일에서 25일로 넘어가는 자정입니다.

## 적용 방법
이 압축 파일은 기존 사이트에 덮어쓸 **교체 파일**입니다.
기존 이미지와 폰트는 포함하지 않았으므로 기존 assets/img 및 assets/fonts 폴더를 유지하세요.

- index.html을 교체합니다.
- assets/css/style.css를 교체합니다.
- assets/js/release.js를 추가합니다.
- GitHub Pages에 변경 사항을 올립니다.

상단과 하단의 다운로드 버튼은 공개 전 비활성화되며 남은 시간을 표시합니다.
공개 시각이 되면 새로고침 없이 두 버튼이 활성화됩니다.
JavaScript가 꺼져 있으면 버튼은 비활성화된 상태를 유지합니다.

## 게임 파일
기존 다운로드 주소를 유지했습니다:
https://github.com/SAMOSLMO/samo/releases/latest/download/SAMO.zip

공개 시각에 해당 주소에서 SAMO.zip을 받을 수 있도록 Release와 파일을 준비하세요.
이 코드는 GitHub Release 자체를 예약 발행하지 않습니다.
브라우저 시계를 기준으로 표시하므로 기기 시간 변경을 통한 우회를 막지는 않습니다.
공개 전 파일 접근을 막으려면 게임 파일 자체를 공개하지 않아야 합니다.

## 날짜 변경
assets/js/release.js의 releaseAt과 index.html의 공개일 안내 두 곳을 함께 변경하세요.
현재 시각 값: 2026-12-25T00:00:00+09:00

