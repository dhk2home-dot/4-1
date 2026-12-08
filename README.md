# 쉼표여행 트레킹 UI/UX 시안

국내 트레킹 여행을 둘러보는 과제용 반응형 웹 프로토타입과 제출용 디자인 산출물입니다.

## 제출 파일

| 구분 | 파일 |
| --- | --- |
| 메인 화면 PNG | [ui/화면1_메인.png](./ui/화면1_메인.png) |
| 트레킹 목록 PNG | [ui/화면2_목록.png](./ui/화면2_목록.png) |
| 트레킹 상세 PNG | [ui/화면3_상세.png](./ui/화면3_상세.png) |
| Figma 가져오기용 화면 흐름 SVG | [figma/화면흐름_Hotspot.svg](./figma/화면흐름_Hotspot.svg) |
| 화면 흐름 미리보기 PNG | [figma/화면흐름_Hotspot.png](./figma/화면흐름_Hotspot.png) |
| 프롬프트 및 작업 로그 | [작업로그.md](./작업로그.md) |

화면 PNG는 데스크톱 1440px 폭의 전체 페이지 캡처입니다. 화면 안의 글자와 정보는 웹 UI에서 직접 렌더링되어 이미지 글자 깨짐 없이 읽을 수 있습니다.

## Figma로 가져오기

[Figma 작업 링크](https://www.figma.com/design/F9u8iE3foxgbsLhscSh6fY/4-1-1?node-id=0-1&p=f&t=WvCiNEr5uBp0vwIO-0)
- ctrl 키 누르고 링크 클릭

1. Figma에서 새 디자인 파일을 만듭니다.
2. `figma/화면흐름_Hotspot.svg`를 파일 브라우저에서 Figma 캔버스로 끌어다 놓습니다.
3. 세 화면, 주황색 점선 Hotspot, 이동 화살표가 포함된 보드를 확인합니다.
4. 편집 가능한 프로토타입 연결이 필요하면 Figma Prototype 탭에서 메인 Hotspot → 목록의 제주 올레길 카드 → 상세 화면 순으로 연결합니다.
5. 과제 제출 전 Figma의 공유 메뉴에서 보기 권한 링크를 만든 뒤 제출처에 전달합니다.

이 저장소에는 가져오기용 파일을 포함했으며, 외부 Figma 계정에 게시된 프로젝트 링크는 아직 생성하지 않았습니다.

## 실행

저장소 루트의 `index.html`을 브라우저에서 엽니다. 메인 Hotspot에서 트레킹 목록으로, 목록 카드에서 상세로 이동합니다. 화면 경로는 `#/trekking`, `#/trekking/jeju-olle` 형식입니다.

## 사용 도구 및 참고 자료

- 웹 UI 구현: ChatGPT의 코드 작성 지원, HTML/CSS/JavaScript
- 화면 캡처 및 보드 미리보기: Playwright / Chromium
- 프로토타입 가져오기: Figma에서 열 수 있는 SVG
- 레이아웃 참고: [트립빌리지](https://www.tvill.co.kr/main)
- 사진: [Unsplash](https://unsplash.com/) 이미지 링크 사용 (세부 출처와 AI 이미지 생성 관련 기록은 [작업로그.md](./작업로그.md) 참고)
