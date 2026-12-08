const trails = [
  {
    id: "jeju-olle",
    name: "제주 올레길",
    english: "JEJU OLLE TRAIL",
    region: "제주 서귀포",
    distance: "15.6km",
    level: "쉬움",
    duration: "약 5시간",
    course: "올레 7코스",
    image:
      "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1400&q=85",
    thumbnail:
      "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=900&q=85",
    description:
      "바다와 숲, 마을의 풍경이 다정하게 이어지는 제주 올레 7코스. 천천히 걸으며 제주의 바람과 햇살을 온전히 느껴보세요.",
    highlights: ["탁 트인 제주 바다", "곶자왈 숲길", "서귀포 마을 산책"],
    schedule: [
      { time: "09:00", title: "외돌개 집결", note: "가이드 미팅 및 코스 안내" },
      { time: "09:30", title: "올레 7코스 출발", note: "외돌개 · 돔베낭길 해안 산책" },
      { time: "12:00", title: "점심 및 휴식", note: "법환포구 인근 자유 식사" },
      { time: "14:30", title: "월평마을 도착", note: "완주 확인 후 일정 마무리" },
    ],
  },
  {
    id: "jirisan",
    name: "지리산 둘레길",
    english: "JIRISAN DULLEGIL",
    region: "전남 구례",
    distance: "12.7km",
    level: "보통",
    duration: "약 4시간",
    course: "산동–주천 구간",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1400&q=85",
    thumbnail:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=85",
    description:
      "지리산 자락의 작은 마을과 숲길을 잇는 길. 계절마다 달라지는 산의 표정과 고즈넉한 시골 풍경을 만납니다.",
    highlights: ["지리산 숲길", "산수유 마을", "마을 돌담길"],
    schedule: [
      { time: "09:00", title: "구례 출발", note: "주천 안내소에서 가이드 미팅" },
      { time: "10:00", title: "마을 숲길 걷기", note: "산동 마을과 돌담길 통과" },
      { time: "12:00", title: "점심 및 휴식", note: "지역 식당에서 점심 식사" },
      { time: "14:00", title: "주천 도착", note: "완주 확인 후 일정 마무리" },
    ],
  },
  {
    id: "haeparang",
    name: "해파랑길",
    english: "HAEPARANG TRAIL",
    region: "부산 해운대",
    distance: "17.3km",
    level: "보통",
    duration: "약 5시간",
    course: "2코스 해안 구간",
    image:
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1400&q=85",
    thumbnail:
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=900&q=85",
    description:
      "동해의 푸른 물결을 곁에 두고 걷는 해안길. 파도 소리와 바닷바람을 따라 부산의 바다를 느긋하게 만나요.",
    highlights: ["동해 바다 전망", "해안 데크 산책로", "청사포 등대"],
    schedule: [
      { time: "09:00", title: "해운대 집결", note: "미포 안내소에서 가이드 미팅" },
      { time: "10:00", title: "해안길 걷기", note: "달맞이길과 해안 산책로 통과" },
      { time: "12:00", title: "점심 및 휴식", note: "청사포 인근 자유 식사" },
      { time: "14:30", title: "송정 도착", note: "완주 확인 후 일정 마무리" },
    ],
  },
  {
    id: "bukhansan",
    name: "북한산 둘레길",
    english: "BUKHANSAN DULLEGIL",
    region: "서울 강북",
    distance: "7.4km",
    level: "쉬움",
    duration: "약 3시간",
    course: "순례길 구간",
    image:
      "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1400&q=85",
    thumbnail:
      "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=900&q=85",
    description:
      "도심 가까이에서 만나는 고요한 숲길. 완만한 산책로와 나무 그늘이 이어져 가볍게 걷기 좋습니다.",
    highlights: ["울창한 숲길", "역사문화 공간", "도심 속 자연"],
    schedule: [
      { time: "09:30", title: "우이역 집결", note: "가이드 미팅 및 코스 안내" },
      { time: "10:00", title: "순례길 걷기", note: "솔밭공원과 숲길 산책" },
      { time: "11:30", title: "전망 쉼터", note: "간식과 함께 여유로운 휴식" },
      { time: "12:30", title: "수유분소 도착", note: "완주 확인 후 일정 마무리" },
    ],
  },
];

const imageUrl =
  "https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=1800&q=90";
const app = document.querySelector("#app");

function header(active = "") {
  return `
    <header class="site-header">
      <a class="brand" href="#/" aria-label="쉼표여행 홈">
        <span class="brand-mark" aria-hidden="true">쉼</span>
        <span class="brand-name">쉼표여행<span class="brand-dot">.</span></span>
      </a>
      <button class="menu-toggle" type="button" aria-label="메뉴 열기" aria-expanded="false">
        <span></span><span></span><span></span>
      </button>
      <nav class="main-nav" aria-label="주요 메뉴">
        <a class="${active === "home" ? "active" : ""}" href="#/">홈</a>
        <a class="${active === "trekking" ? "active" : ""}" href="#/trekking">트레킹</a>
        <a href="#/trekking">국내여행</a>
        <a href="#/trekking">여행 이야기</a>
      </nav>
      <a class="header-cta" href="mailto:hello@comma.travel">여행 문의 <span aria-hidden="true">↗</span></a>
    </header>`;
}

function footer() {
  return `
    <footer class="site-footer">
      <a class="brand footer-brand" href="#/">
        <span class="brand-mark" aria-hidden="true">쉼</span>
        <span class="brand-name">쉼표여행<span class="brand-dot">.</span></span>
      </a>
      <p>바쁜 일상에 쉼표 하나, 당신을 위한 여행</p>
      <span class="footer-copy">© 2025 쉼표여행. All rights reserved.</span>
    </footer>`;
}

function trailCard(trail, index) {
  return `
    <a class="trail-card" href="#/trekking/${trail.id}" aria-label="${trail.name} 상세 보기">
      <div class="trail-image-wrap">
        <img src="${trail.thumbnail}" alt="${trail.name}의 자연 풍경" loading="lazy" />
        <span class="card-number">0${index + 1}</span>
        <span class="card-arrow" aria-hidden="true">↗</span>
      </div>
      <div class="trail-card-body">
        <span class="eyebrow">${trail.english}</span>
        <h3>${trail.name}</h3>
        <p class="card-region">${trail.region} <span>·</span> ${trail.course}</p>
        <div class="card-meta"><span>${trail.distance}</span><span>${trail.level}</span><span>${trail.duration}</span></div>
      </div>
    </a>`;
}

function homePage() {
  return `
    ${header("home")}
    <main>
      <section class="home-hero">
        <img class="hero-image" src="${imageUrl}" alt="햇살이 비치는 푸른 숲속 산책길" />
        <div class="hero-shade"></div>
        <div class="hero-content">
          <span class="hero-kicker"><span></span> SLOW DOWN, FIND YOUR WAY</span>
          <h1>걸을수록<br />좋아지는 여행</h1>
          <p>익숙한 하루에서 잠시 벗어나,<br class="mobile-break" /> 나를 만나는 길 위로 떠나요.</p>
          <a class="button button-light" href="#/trekking">트레킹 여행 둘러보기 <span aria-hidden="true">→</span></a>
        </div>
        <div class="hero-caption"><span>01</span> 우리만의 속도로, 자연 속으로</div>
        <a class="hero-scroll" href="#featured"><span></span> SCROLL TO EXPLORE</a>
      </section>

      <section class="intro-strip" aria-label="쉼표여행 소개">
        <span class="intro-label">A LITTLE PAUSE, A LOT OF YOU</span>
        <p>잘 걷고, 잘 쉬고, 오래 기억할 순간</p>
        <span class="intro-flower" aria-hidden="true">✳</span>
      </section>

      <section class="featured-section section-wrap" id="featured">
        <div class="section-heading">
          <div>
            <span class="eyebrow">YOUR NEXT JOURNEY</span>
            <h2>어떤 길을 걸어볼까요?</h2>
            <p>마음이 끌리는 풍경을 골라보세요.</p>
          </div>
          <a class="text-link" href="#/trekking">모든 트레킹 보기 <span aria-hidden="true">↗</span></a>
        </div>
        <a class="hotspot-card" href="#/trekking" aria-label="트레킹 여행 목록 보기">
          <div class="hotspot-photo">
            <img src="${trails[0].thumbnail}" alt="제주 올레길의 바다와 산책로" loading="lazy" />
            <span class="hotspot-label"><span class="pulse-dot"></span> HOT SPOT</span>
          </div>
          <div class="hotspot-copy">
            <span class="eyebrow">WALK WITH NATURE</span>
            <h3>천천히 걸어 만나는<br />우리나라의 아름다운 길</h3>
            <p>제주 바닷길부터 도심 속 숲길까지,<br />당신에게 꼭 맞는 길을 찾아드릴게요.</p>
            <span class="round-arrow" aria-hidden="true">↗</span>
            <span class="hotspot-count">01 — 04 <i></i> TREKKING</span>
          </div>
        </a>
      </section>

      <section class="popular-section">
        <div class="section-wrap">
          <div class="section-heading">
            <div>
              <span class="eyebrow">LOVED BY WALKERS</span>
              <h2>지금 사랑받는 트레킹</h2>
              <p>처음이어도 괜찮아요. 편안한 코스부터 시작해요.</p>
            </div>
            <a class="text-link" href="#/trekking">코스 전체 보기 <span aria-hidden="true">↗</span></a>
          </div>
          <div class="trail-grid home-trail-grid">${trails.slice(0, 3).map(trailCard).join("")}</div>
        </div>
      </section>

      <section class="closing-banner">
        <span class="eyebrow">TAKE A BREATH, TAKE A WALK</span>
        <p>오늘은 조금 천천히 걸어도 괜찮아요.</p>
        <a href="#/trekking" aria-label="트레킹 코스 모두 보기">나에게 맞는 길 찾기 <span aria-hidden="true">→</span></a>
      </section>
    </main>
    ${footer()}`;
}

function listPage() {
  return `
    ${header("trekking")}
    <main class="subpage">
      <div class="breadcrumb"><a href="#/">홈</a><span> / </span><span>트레킹 여행</span></div>
      <section class="list-intro">
        <div>
          <span class="eyebrow">WALK YOUR OWN WAY</span>
          <h1>국내 트레킹</h1>
          <p>풍경 따라, 마음 따라. 걷고 싶은 길을 골라보세요.</p>
        </div>
        <div class="list-stamp" aria-hidden="true"><span>FIND YOUR<br />OWN PACE</span><i>✳</i></div>
      </section>
      <div class="list-toolbar">
        <span>모두 <strong>04</strong>개의 코스</span>
        <span class="sort-label"><span class="sort-icon">☷</span> 자연 속 걷기</span>
      </div>
      <section class="trail-grid list-trail-grid" aria-label="트레킹 코스 목록">
        ${trails.map(trailCard).join("")}
      </section>
      <aside class="list-note"><span aria-hidden="true">✳</span><p>처음 걷는 분도 걱정 마세요.<br /><strong>내 걸음에 맞는 코스</strong>부터 시작하면 돼요.</p><a href="mailto:hello@comma.travel">코스 추천받기 <span aria-hidden="true">→</span></a></aside>
    </main>
    ${footer()}`;
}

function detailPage(trail) {
  return `
    ${header("trekking")}
    <main class="subpage detail-page">
      <div class="breadcrumb"><a href="#/">홈</a><span> / </span><a href="#/trekking">트레킹 여행</a><span> / </span><span>${trail.name}</span></div>
      <section class="detail-hero">
        <img src="${trail.image}" alt="${trail.name} 풍경" />
        <div class="detail-hero-shade"></div>
        <div class="detail-hero-copy">
          <span class="hero-kicker"><span></span> ${trail.english}</span>
          <h1>${trail.name}</h1>
          <p>${trail.region} <span>·</span> ${trail.course}</p>
        </div>
        <span class="detail-photo-caption">A WALK TO REMEMBER <i>✳</i></span>
      </section>
      <section class="detail-overview">
        <div class="overview-copy">
          <span class="eyebrow">THE JOURNEY</span>
          <h2>길 위에서 만나는<br />나만의 작은 쉼표</h2>
          <p>${trail.description}</p>
          <div class="highlight-list">${trail.highlights.map((item) => `<span><i>✓</i>${item}</span>`).join("")}</div>
        </div>
        <div class="stats-card" aria-label="코스 정보">
          <div><span>총 거리</span><strong>${trail.distance}</strong></div>
          <div><span>난이도</span><strong>${trail.level}</strong></div>
          <div><span>예상 소요 시간</span><strong>${trail.duration}</strong></div>
          <div><span>추천 코스</span><strong>${trail.course}</strong></div>
        </div>
      </section>
      <section class="schedule-section">
        <div class="schedule-heading">
          <div><span class="eyebrow">A DAY ON THE TRAIL</span><h2>오늘의 걸음</h2><p>여유롭게 걷고, 충분히 쉬어가는 하루예요.</p></div>
          <span class="schedule-duration">약 ${trail.duration.replace("약 ", "")} 일정</span>
        </div>
        <div class="schedule-list">${trail.schedule.map((item, index) => `
          <article class="schedule-item">
            <span class="schedule-time">${item.time}</span>
            <span class="schedule-marker ${index === 0 ? "first" : ""}" aria-hidden="true"></span>
            <div><h3>${item.title}</h3><p>${item.note}</p></div>
          </article>`).join("")}</div>
      </section>
      <section class="detail-cta">
        <div><span class="eyebrow">READY WHEN YOU ARE</span><h2>이 길, 함께 걸어볼까요?</h2><p>궁금한 점은 편하게 물어봐 주세요.</p></div>
        <a class="button button-dark" href="mailto:hello@comma.travel?subject=${encodeURIComponent(`${trail.name} 여행 문의`)}">여행 문의하기 <span aria-hidden="true">↗</span></a>
      </section>
      <a class="back-to-list" href="#/trekking"><span aria-hidden="true">←</span> 트레킹 목록으로 돌아가기</a>
    </main>
    ${footer()}`;
}

function render() {
  const route = window.location.hash.replace(/^#/, "") || "/";
  const detailMatch = route.match(/^\/trekking\/([^/]+)$/);
  const selectedTrail = detailMatch && trails.find((trail) => trail.id === detailMatch[1]);

  if (detailMatch && selectedTrail) {
    app.innerHTML = detailPage(selectedTrail);
  } else if (route === "/trekking") {
    app.innerHTML = listPage();
  } else {
    app.innerHTML = homePage();
  }
  document.title = selectedTrail
    ? `${selectedTrail.name} | 쉼표여행`
    : route === "/trekking"
      ? "국내 트레킹 | 쉼표여행"
      : "쉼표여행 | 걸을수록 좋아지는 여행";
  document.querySelector(".menu-toggle")?.addEventListener("click", (event) => {
    const button = event.currentTarget;
    const expanded = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!expanded));
    button.setAttribute("aria-label", expanded ? "메뉴 열기" : "메뉴 닫기");
    document.querySelector(".main-nav").classList.toggle("is-open", !expanded);
  });
  document.querySelectorAll(".main-nav a").forEach((link) => {
    link.addEventListener("click", () => {
      document.querySelector(".main-nav").classList.remove("is-open");
      document.querySelector(".menu-toggle")?.setAttribute("aria-expanded", "false");
    });
  });
  window.scrollTo({ top: 0, behavior: "instant" });
}

window.addEventListener("hashchange", render);
render();
