const appStyles = `
  :root {
    --page: #f6f6f6;
    --panel: #ffffff;
    --surface: #ffffff;
    --image-bg: #dedfe2;
    --text: #0b1f33;
    --muted: #526170;
    --accent: #ff5636;
    --accent-dark: #f04a2a;
    --border: #e5e7eb;
    --shadow: 0 1px 4px rgba(15, 23, 42, 0.13);
  }

  * {
    box-sizing: border-box;
  }

  body {
    margin: 0;
    min-height: 100vh;
    color: var(--text);
    background: var(--page);
    font-family: Arial, Helvetica, sans-serif;
  }

  .page-shell {
    width: min(100%, 1460px);
    margin: 0 auto;
    padding: 16px clamp(12px, 3vw, 32px);
  }

  .compare-section {
    width: 100%;
    overflow: hidden;
    border: 1px solid var(--border);
    border-radius: 18px;
    background: var(--panel);
    box-shadow: 0 1px 3px rgba(15, 23, 42, 0.08);
    padding: clamp(16px, 2vw, 24px);
  }

  .section-head h1 {
    margin: 0 0 12px;
    font-size: clamp(22px, 2vw, 26px);
    line-height: 1.25;
    letter-spacing: 0;
  }

  .carousel-wrap {
    position: relative;
  }

  .carousel {
    display: grid;
    grid-auto-columns: calc((100% - 48px) / 3);
    grid-auto-flow: column;
    gap: 24px;
    overflow-x: auto;
    overscroll-behavior-inline: contain;
    scroll-behavior: smooth;
    scroll-snap-type: inline mandatory;
    scrollbar-width: none;
  }

  .carousel::-webkit-scrollbar {
    display: none;
  }

  .compare-card {
    min-width: 0;
    overflow: hidden;
    border: 1px solid var(--border);
    border-radius: 8px;
    background: var(--surface);
    box-shadow: var(--shadow);
    scroll-snap-align: start;
  }

  .cars-visual {
    position: relative;
    display: grid;
    grid-template-columns: 1fr 1fr;
    min-height: 146px;
    overflow: hidden;
    background: var(--image-bg);
  }

  .car-image {
    display: flex;
    align-items: center;
    justify-content: center;
    min-width: 0;
    padding: 14px 10px 8px;
  }

  .car-image img {
    width: min(100%, 210px);
    height: 118px;
    object-fit: contain;
    filter: drop-shadow(0 10px 10px rgba(0, 0, 0, 0.18));
  }

  .vs-badge {
    position: absolute;
    top: 50%;
    left: 50%;
    z-index: 2;
    display: grid;
    width: 42px;
    height: 42px;
    place-items: center;
    transform: translate(-50%, -50%);
    border: 3px solid #ffffff;
    border-radius: 50%;
    background: #0f1a2a;
    color: #ffffff;
    font-size: 15px;
    font-weight: 700;
    line-height: 1;
  }

  .details-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 18px;
    padding: 18px 20px 14px;
  }

  .brand {
    margin: 0 0 4px;
    color: var(--muted);
    font-size: 16px;
    line-height: 1.2;
  }

  .model {
    margin: 0 0 4px;
    font-size: 20px;
    font-weight: 700;
    line-height: 1.15;
  }

  .price {
    margin: 0;
    font-size: 20px;
    line-height: 1.2;
  }

  .price sup {
    font-size: 12px;
    vertical-align: super;
  }

  .compare-btn {
    width: calc(100% - 40px);
    min-height: 50px;
    margin: 4px 20px 18px;
    border: 1px solid var(--accent);
    border-radius: 8px;
    background: #ffffff;
    color: var(--accent);
    cursor: pointer;
    font-size: 17px;
    font-weight: 700;
    transition: background 0.2s ease, color 0.2s ease, transform 0.2s ease;
  }

  .compare-btn:hover,
  .compare-btn:focus-visible {
    background: var(--accent);
    color: #ffffff;
  }

  .compare-btn:active {
    transform: translateY(1px);
  }

  .nav-btn {
    position: absolute;
    top: 50%;
    z-index: 5;
    display: grid;
    width: 56px;
    height: 56px;
    place-items: center;
    transform: translateY(-50%);
    border: 0;
    border-radius: 50%;
    background: #ffffff;
    box-shadow: 0 8px 20px rgba(15, 23, 42, 0.15);
    color: #6b7280;
    cursor: pointer;
    font-size: 42px;
    line-height: 1;
    transition: opacity 0.2s ease, transform 0.2s ease;
  }

  .nav-btn:hover,
  .nav-btn:focus-visible {
    transform: translateY(-50%) scale(1.04);
  }

  .nav-btn[disabled] {
    opacity: 0;
    pointer-events: none;
  }

  .nav-btn--prev {
    left: -28px;
  }

  .nav-btn--next {
    right: -28px;
  }

  .section-foot {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    margin-top: 20px;
  }

  .view-link {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    color: var(--accent);
    font-size: 16px;
    font-weight: 700;
    text-decoration: none;
  }

  .view-link span {
    display: grid;
    width: 18px;
    height: 18px;
    place-items: center;
    border-radius: 50%;
    background: var(--accent);
    color: #ffffff;
    font-size: 20px;
    line-height: 1;
  }

  .dots {
    display: none;
    align-items: center;
    gap: 8px;
  }

  .dot {
    width: 8px;
    height: 8px;
    border: 0;
    border-radius: 50%;
    background: #c9ced6;
    cursor: pointer;
    padding: 0;
  }

  .dot.is-active {
    width: 18px;
    border-radius: 999px;
    background: var(--accent-dark);
  }

  @media (max-width: 1100px) {
    .carousel {
      grid-auto-columns: calc((100% - 20px) / 2);
      gap: 20px;
    }

    .nav-btn--prev {
      left: -18px;
    }

    .nav-btn--next {
      right: -18px;
    }
  }

  @media (max-width: 720px) {
    .page-shell {
      padding: 10px;
    }

    .compare-section {
      border-radius: 14px;
      padding: 14px;
    }

    .carousel {
      grid-auto-columns: 86%;
      gap: 14px;
    }

    .cars-visual {
      min-height: 128px;
    }

    .car-image {
      padding: 12px 6px 6px;
    }

    .car-image img {
      height: 102px;
    }

    .details-grid {
      gap: 12px;
      padding: 14px 14px 12px;
    }

    .brand {
      font-size: 14px;
    }

    .model,
    .price {
      font-size: 17px;
    }

    .compare-btn {
      width: calc(100% - 28px);
      min-height: 46px;
      margin: 2px 14px 14px;
      font-size: 15px;
    }

    .nav-btn {
      display: none;
    }

    .section-foot {
      align-items: flex-start;
    }

    .dots {
      display: flex;
      padding-top: 5px;
    }
  }

  @media (max-width: 460px) {
    .carousel {
      grid-auto-columns: 100%;
    }

    .cars-visual {
      min-height: 118px;
    }

    .car-image img {
      height: 92px;
    }

    .vs-badge {
      width: 36px;
      height: 36px;
      font-size: 13px;
    }

    .details-grid {
      gap: 10px;
    }

    .brand {
      font-size: 13px;
    }

    .model,
    .price {
      font-size: 16px;
    }

    .section-foot {
      flex-direction: column;
    }
  }
`;

const appMarkup = `
  <main class="page-shell">
    <section class="compare-section" aria-labelledby="compare-title">
      <div class="section-head">
        <h1 id="compare-title">Compare to buy the right car</h1>
      </div>

      <div class="carousel-wrap">
        <button class="nav-btn nav-btn--prev" type="button" aria-label="Previous comparisons">
          <span aria-hidden="true">&#8249;</span>
        </button>

        <div class="carousel" id="comparisonCarousel" tabindex="0" aria-label="Popular car comparisons"></div>

        <button class="nav-btn nav-btn--next" type="button" aria-label="Next comparisons">
          <span aria-hidden="true">&#8250;</span>
        </button>
      </div>

      <div class="section-foot">
        <a class="view-link" href="#" aria-label="View all car comparisons">
          View All Car Comparisons
          <span aria-hidden="true">&#8250;</span>
        </a>
        <div class="dots" id="carouselDots" aria-label="Carousel position"></div>
      </div>
    </section>
  </main>
`;

function addStyles() {
  const style = document.createElement("style");
  style.textContent = appStyles;
  document.head.appendChild(style);
}

function addMarkup() {
  document.body.innerHTML = appMarkup;
}

addStyles();
addMarkup();

const comparisons = [
  {
    left: {
      brand: "Tata",
      model: "Punch",
      price: "\u20B95.65 - 10.60 Lakh",
      image:
        "https://imgd.aeplcdn.com/664x374/n/cw/ec/39015/punch-exterior-right-front-three-quarter-54.jpeg?isig=0&q=80",
    },
    right: {
      brand: "Tata",
      model: "Tiago",
      price: "\u20B94.70 - 8.55 Lakh",
      image:
        "https://imgd.aeplcdn.com/664x374/n/cw/ec/39345/tiago-exterior-right-front-three-quarter-25.jpeg?isig=0&q=80",
    },
  },
  {
    left: {
      brand: "Maruti Suzuki",
      model: "Baleno",
      price: "\u20B95.99 - 9.10 Lakh",
      image:
        "https://imgd.aeplcdn.com/664x374/n/cw/ec/102663/baleno-exterior-right-front-three-quarter-69.jpeg?isig=0&q=80",
    },
    right: {
      brand: "Maruti Suzuki",
      model: "FRONX",
      price: "\u20B96.85 - 11.98 Lakh",
      image:
        "https://imgd.aeplcdn.com/664x374/n/cw/ec/130591/fronx-exterior-right-front-three-quarter-108.jpeg?isig=0&q=80",
    },
  },
  {
    left: {
      brand: "Tata",
      model: "Tiago EV",
      price: "\u20B96.99 - 9.99 Lakh",
      image:
        "https://imgd.aeplcdn.com/664x374/n/cw/ec/125193/tiago-ev-exterior-right-front-three-quarter-14.jpeg?isig=0&q=80",
    },
    right: {
      brand: "Tata",
      model: "Punch EV",
      price: "\u20B99.69 - 12.59 Lakh",
      image:
        "https://imgd.aeplcdn.com/664x374/n/cw/ec/148309/punch-ev-exterior-right-front-three-quarter-12.jpeg?isig=0&q=80",
    },
  },
  {
    left: {
      brand: "Hyundai",
      model: "Exter",
      price: "\u20B96.13 - 10.43 Lakh",
      image:
        "https://imgd.aeplcdn.com/664x374/n/cw/ec/144851/exter-exterior-right-front-three-quarter-29.jpeg?isig=0&q=80",
    },
    right: {
      brand: "Maruti Suzuki",
      model: "Brezza",
      price: "\u20B98.34 - 14.14 Lakh",
      image:
        "https://imgd.aeplcdn.com/664x374/n/cw/ec/107543/brezza-exterior-right-front-three-quarter-9.jpeg?isig=0&q=80",
    },
  },
];

const carousel = document.querySelector("#comparisonCarousel");
const dotsWrap = document.querySelector("#carouselDots");
const prevButton = document.querySelector(".nav-btn--prev");
const nextButton = document.querySelector(".nav-btn--next");

function carBlock(car) {
  return `
    <div class="car-info">
      <p class="brand">${car.brand}</p>
      <p class="model">${car.model}</p>
      <p class="price">${car.price}<sup>*</sup></p>
    </div>
  `;
}

function createComparisonCard(item) {
  const title = `${item.left.model} vs ${item.right.model}`;

  return `
    <article class="compare-card">
      <div class="cars-visual" aria-hidden="true">
        <div class="car-image">
          <img src="${item.left.image}" alt="" loading="lazy" />
        </div>
        <span class="vs-badge">VS</span>
        <div class="car-image">
          <img src="${item.right.image}" alt="" loading="lazy" />
        </div>
      </div>
      <div class="details-grid">
        ${carBlock(item.left)}
        ${carBlock(item.right)}
      </div>
      <button class="compare-btn" type="button">${title}</button>
    </article>
  `;
}

function renderComparisons() {
  carousel.innerHTML = comparisons.map(createComparisonCard).join("");
  dotsWrap.innerHTML = comparisons
    .map((_, index) => `<button class="dot" type="button" aria-label="Go to comparison ${index + 1}"></button>`)
    .join("");
}

function getCardStep() {
  const card = carousel.querySelector(".compare-card");
  if (!card) return carousel.clientWidth;

  const style = window.getComputedStyle(carousel);
  return card.getBoundingClientRect().width + Number.parseFloat(style.columnGap || style.gap || 0);
}

function getActiveIndex() {
  return Math.round(carousel.scrollLeft / getCardStep());
}

function updateControls() {
  const maxScroll = carousel.scrollWidth - carousel.clientWidth - 1;
  const activeIndex = Math.max(0, Math.min(comparisons.length - 1, getActiveIndex()));

  prevButton.disabled = carousel.scrollLeft <= 1;
  nextButton.disabled = carousel.scrollLeft >= maxScroll;

  dotsWrap.querySelectorAll(".dot").forEach((dot, index) => {
    dot.classList.toggle("is-active", index === activeIndex);
  });
}

function scrollByCards(direction = 1) {
  carousel.scrollBy({
    left: getCardStep() * direction,
    behavior: "smooth",
  });
}

function scrollToCard(index) {
  carousel.scrollTo({
    left: getCardStep() * index,
    behavior: "smooth",
  });
}

renderComparisons();
updateControls();

prevButton.addEventListener("click", () => scrollByCards(-1));
nextButton.addEventListener("click", () => scrollByCards(1));

dotsWrap.addEventListener("click", (event) => {
  const dot = event.target.closest(".dot");
  if (!dot) return;

  const index = [...dotsWrap.children].indexOf(dot);
  scrollToCard(index);
});

carousel.addEventListener("scroll", () => {
  window.requestAnimationFrame(updateControls);
});

window.addEventListener("resize", updateControls);

carousel.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight") scrollByCards(1);
  if (event.key === "ArrowLeft") scrollByCards(-1);
});
