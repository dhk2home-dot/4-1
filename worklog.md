# 작업 로그 — Tripnest UI/UX 디자인 시안

- **미션**: B-Term-A · AI 기반 UI/UX 디자인 시안 제작
- **프로젝트명**: Tripnest — 여행 일정 플래너 (데스크탑 웹)
- **브랜드 콘셉트**: "여행의 모든 계획을, 한곳에." 흩어진 항공·숙소·일정 정보를 한 화면에서 확정하는 클린 미니멀 데스크탑 플래너
- **사용자 목표(1개)**: 2주 뒤 교토 여행(2명)을 출발 전까지 **일정·예약·경비를 한곳에서 확정**한다
- **핵심 플로우(3단계)**: 메인(탐색·추천) → 내 여행(목록·선택) → 일정 상세(확정·예약 확인)
- **사용 AI 도구**: Pollinations.ai 이미지 생성(FLUX 모델) · Claude 계열 LLM(프롬프트·카피·레이아웃 설계) · HTML/CSS(후가공·프로토타입)
- **화면 규격**: 1600 × 900 px (16:9), 2x 캡처(3200 × 1800)
- **산출물 위치**: `B-Term-A/outputs/`

---

## 1. 프롬프트 개선 과정 (초안 → 수정 → 최종)

### 단계 요약

| 단계 | 목적 | 결과 및 개선점 |
|---|---|---|
| **초안** | 키워드만으로 생성 가능성 확인 | `travel app UI, blue color, simple` — 스타일·레이아웃·화면 역할 지시가 없어 **추상적인 분위기 이미지**에 가까움. 사이드바/검색/카드 같은 **정보 구조를 통제할 수 없고**, 이후 단계에서 쓸 수 있는 레이아웃 근거가 없음 |
| **수정 1** | 정보 구조를 문장으로 고정 | 화면비(16:9)·배경/포인트 색·**좌측 세로 내비게이션**·상단 검색·히어로 배너·가로 카드 3개를 명시. 레이아웃 뼈대는 잡혔지만 **문자 영역이 판독 불가능한 장식 텍스트**로 렌더링되고, 카드 간격·정렬이 미세하게 어긋남 |
| **최종** | 브랜드·그리드·디테일까지 고정 | 서비스명·8pt 그리드·라운드 값·그림자 강도·"no lorem text"까지 명시. 톤과 구도는 목적에 근접했으나 **한글 UI 텍스트는 여전히 재현 불가** → 최종 화면은 **AI 이미지를 비주얼 자산으로 사용하고 텍스트 레이어를 코드로 재구성**하는 후가공으로 확정 |

### 단계별 프롬프트 원문

**초안**
```text
travel app UI, blue color, simple
```

**수정 1**
```text
Desktop web app UI design for a travel planning service, 16:9 landscape,
clean minimal style, white background with blue accents,
left vertical navigation sidebar, top search bar,
large hero banner with a photo of Kyoto temples,
horizontal row of destination cards,
high fidelity SaaS dashboard layout, rounded corners, lots of white space,
Figma style mockup
```

**최종**
```text
High fidelity desktop web UI mockup for a travel itinerary planner, 16:9,
clean minimal Scandinavian style, light gray background, primary blue accent,
left sidebar with simple line icons, top bar with rounded search field and circular avatar,
big rounded hero card showing a Kyoto temple photo at sunrise with soft gradient overlay
and two pill buttons, section title above three equal destination cards with photos of
Tokyo, Lisbon and Jeju, dashboard style upcoming trip card on the right,
generous spacing, subtle soft shadows, professional product design, crisp geometry
```

### 화면에 배치한 이미지 자산 프롬프트

UI 텍스트는 코드로 처리하고, 사진 영역만 AI로 생성했습니다. 공통 접미사(`travel photography, no text`)로 톤을 묶었습니다.

| 자산 | 프롬프트 |
|---|---|
| `hero_kyoto` | `Kyoto temple pagoda at sunrise, soft morning mist, warm sunlight, blue sky, travel photography, wide cinematic shot, high detail, no text` |
| `city_tokyo` | `Tokyo cityscape at dusk with Tokyo Tower, soft blue hour light, travel photography, no text` |
| `city_lisbon` | `Lisbon Portugal old town with yellow tram and tiled buildings, sunny afternoon, travel photography, no text` |
| `city_jeju` | `Jeju island coastline with volcanic rocks and turquoise sea, sunny day, travel photography, no text` |
| `detail_kyoto` | `Kyoto Arashiyama bamboo grove path in morning light, travel photography, no text` |

### 각 수정에서 바꾼 것과 이유

| 변경 요소 | 초안 → 수정 1 | 수정 1 → 최종 | 이유 |
|---|---|---|---|
| 화면비 | 없음 | `16:9 landscape` | 요구사항의 데스크탑 비율을 결과물 단계에서 고정 |
| 레이아웃 | 없음 | 좌측 사이드바 + 상단 검색 + 히어로 + 카드 열 | 3개 화면이 공유할 **앱 셸**을 먼저 고정해야 화면 간 일관성이 생김 |
| 색 | `blue color` | `white background with blue accents` | 파랑을 "전체 색"이 아니라 **포인트 역할**로 한정해 정보 위계 확보 |
| 밀도 | `simple` | `lots of white space`, `generous spacing` | 데스크탑에서 카드 3열을 안정적으로 배치하려면 여백을 수치화해야 함 |
| 브랜드/디테일 | 없음 | 서비스명·8pt 그리드·라운드·그림자·`crisp geometry` | 결과물이 "예쁜 목업"에서 **제품 화면**으로 넘어가게 하는 조건 |
| 텍스트 | 없음 | `no readable text` 지향 | 한글 UI 문구는 생성 모델이 재현하지 못하므로, 텍스트는 후가공 단계로 분리 |

### 프롬프트 요소가 결과에 미친 영향 (관찰)

1. **레이아웃 어휘의 유무**가 가장 큰 변수였습니다. "sidebar", "hero banner", "row of cards"를 넣기 전에는 화면 역할을 특정할 수 없었고, 넣은 뒤에야 3개 화면을 같은 앱 셸 위에 얹을 수 있었습니다.
2. **색을 역할로 지시**했을 때(`blue accents`) 결과가 UI에 가까워졌습니다. `blue color`만 지시하면 배경까지 파랗게 물드는 경향이 있었습니다.
3. **여백·정렬 어휘**(`generous spacing`, `8pt grid`, `crisp geometry`)를 추가해야 카드 간격이 균등해졌습니다.
4. **텍스트는 프롬프트로 해결되지 않았습니다.** 문장형 프롬프트를 아무리 정교하게 써도 한글 글자는 판독 불가능한 형태로 남았고, 이 지점이 후가공 단계를 설계하게 만든 결정적 근거입니다.

> 원본 이미지: `outputs/raw/attempt_01_draft.jpg`, `attempt_02_revised.jpg`, `attempt_03_final.jpg`
> 참고: 요청 규격(1536×864)과 달리 생성 서비스가 **1024×576 JPEG**로 반환했습니다. 비율은 16:9로 유지되어 레이아웃 검토에는 문제가 없었지만, 최종 화면은 이 원본을 그대로 확대하지 않고 1600×900·2x로 다시 렌더링해 해상도 문제를 해결했습니다.

---

## 2. 후가공 (텍스트 깨짐·왜곡 수정)

### 문제 진단
- AI 생성 UI 목업의 **문자 영역은 픽셀 덩어리(의사 텍스트)** 로 렌더링되어 판독이 불가능했습니다.
- 동일 프롬프트에서도 카드 폭·간격이 미세하게 달라져, 3개 화면을 나란히 두면 정렬이 어긋났습니다.
- 한글 문구는 생성 모델의 학습 분포상 사실상 재현되지 않아, 프롬프트 수정만으로는 해결되지 않았습니다.

### 수정 방식과 선택 이유

| 문제 | 처리 방식 | 왜 이 방식인가 |
|---|---|---|
| 텍스트 판독 불가 | **텍스트 레이어를 HTML/CSS로 재구성**하고, AI 이미지는 사진(히어로·도시·지도) 영역에만 배치 | 인페인팅으로 글자를 "지우는" 것보다, 정보 구조를 코드로 다시 세우는 편이 **정렬·줄바꿈·접근성**까지 한 번에 해결됨. 수정 결과가 픽셀이 아니라 **재현 가능한 규칙**으로 남음 |
| 화면 간 정렬 불일치 | 동일한 디자인 토큰(8pt 간격, 20px 라운드, 1px `#EDF0F7` 테두리, 동일 그림자) 적용 | 3개 화면이 같은 앱 셸을 공유하므로, 토큰만 고정하면 화면을 추가해도 일관성이 유지됨 |
| 사진 톤 불일치 | 생성 이미지에 공통 색보정(밝기·채도) + 히어로만 그라데이션 오버레이 | 사진마다 다른 노출을 UI가 흡수하도록 오버레이를 **역할별로** 다르게 적용 |
| 해상도 | 2x 캡처(3200×1800) | 발표·문서 삽입 시 확대해도 텍스트가 깨지지 않음 |

### 후가공 전/후 체크포인트 비교

| 체크 항목 | 후가공 전 (AI 원본) | 후가공 후 (최종 시안) |
|---|---|---|
| 텍스트 판독 | 불가 (의사 텍스트) | 전 문구 판독 가능, 한글 폰트(Noto Sans KR) 적용 |
| 정렬 | 카드 폭·간격 불균등 | 8pt 그리드, 3열 균등, 좌측 정렬선 일치 |
| 색 | 파랑이 배경까지 확산 | 배경 `#F4F6FB` / 포인트 `#1B6EF3` / 본문 `#0E1726` 3단 고정 |
| 화면 간 일관성 | 없음 (매 생성마다 셸이 달라짐) | 3개 화면이 동일 사이드바·상단바·카드 토큰 공유 |
| 정보 위계 | 없음 | 제목 26px / 섹션 15px / 본문 13px / 보조 11.5px 4단 |

---

## 3. 일관성 유지 전략

| 전략 | 적용 방법 | 근거 |
|---|---|---|
| **고정 프리픽스 + 고정 접미사** | 모든 프롬프트에 스타일 블록(`clean minimal, light gray, primary blue`)과 품질 블록(`professional product design, crisp geometry`)을 동일하게 반복 | 장면이 달라져도 **톤·조명·질감**이 흔들리지 않게 하는 가장 저비용 장치 |
| **시드·레퍼런스 운영** | 생성 요청에 `seed` 값을 명시하고, 3차 목업을 스타일 레퍼런스로 사용 | 시드는 재현·비교의 기준점을 만들고, 레퍼런스는 톤을 고정함. 다만 시드만으로 정보 구조까지 고정되지는 않아 토큰·셸을 함께 사용 |
| **디자인 토큰 고정** | 색 3종, 라운드 3종(20/16/12), 간격 8pt, 그림자 2종으로 제한 | 화면이 늘어나도 결정을 반복하지 않아 일관성이 유지됨 |
| **동일 앱 셸** | 사이드바 232px, 상단바 72px, 콘텐츠 패딩 32px을 3개 화면에 공통 적용 | 화면 전환 시 **위치가 변하지 않는 요소**를 만들어 학습·인지 부담 감소 |
| **역할별 사진 규칙** | 히어로=와이드+그라데이션, 카드=16:10 무오버레이, 상세=4:3+핀 배지 | 같은 사진이라도 역할에 따라 처리 규칙을 통일 |

**적용 전후 근거**: 적용 전에는 3개 화면의 사이드바 폭·카드 간격·색이 매번 달랐지만, 토큰과 셸을 고정한 뒤에는 3개 화면의 좌측 정렬선(x=264), 카드 높이(132/232), 포인트 색이 동일하게 유지되었습니다.

---

## 4. 산출물 구성

| 파일 | 설명 |
|---|---|
| `images/screen_01_main.png` | 메인(탐색) — 검색·히어로·인기 여행지·다가오는 여행 |
| `images/screen_02_list.png` | 내 여행 목록 — 탭·D-day·완성도·통계 |
| `images/screen_03_detail.png` | 일정 상세 — Day 탭·타임라인·예약 정보·경비 |
| `raw/attempt_*.jpg` | 프롬프트 단계별 AI 원본 |
| `prototype/index.html` | 클릭형 프로토타입 (핫스팟 토글 포함) |
| `worklog.md` | 본 작업 로그 |
| `interview_script.md` | 평가질문 인터뷰 대본 |

### Figma 대체 도구 사용 이유
이 작업 환경에서는 Figma 파일을 직접 생성·링크할 수 없어, **동일한 요구사항(Hotspot으로 화면 전환)** 을 검증할 수 있는 **HTML/CSS 클릭 프로토타입**으로 대체했습니다.
- 사용 도구: HTML/CSS/JavaScript (Chromium 렌더링, 1600×900)
- 대체 이유: ① 화면 전환·핫스팟을 **실제로 클릭해 검증** 가능 ② 텍스트가 살아있는 벡터 UI라 후가공 결과를 그대로 확인 가능 ③ 캡처와 프로토타입이 **같은 소스**에서 나와 불일치가 없음
- 제출 형태: `prototype/index.html`(동작) + `images/screen_*.png`(정지 화면)
