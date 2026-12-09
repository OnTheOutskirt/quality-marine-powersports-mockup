const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector("#site-nav");

toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});

document.querySelectorAll(".dropdown > a").forEach((link) => {
  link.addEventListener("click", (event) => {
    if (window.matchMedia("(max-width: 760px)").matches) {
      event.preventDefault();
      link.parentElement.classList.toggle("open");
    }
  });
});

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

document.querySelectorAll("[data-promo]").forEach((root) => {
  const track = root.querySelector(".promo-track");
  const slides = [...root.querySelectorAll(".promo-slide")];
  if (!track || slides.length < 2) return;
  let index = 0;
  const go = (next) => {
    index = (next + slides.length) % slides.length;
    track.style.transform = `translateX(-${index * 100}%)`;
  };
  root.querySelector(".promo-prev").addEventListener("click", () => go(index - 1));
  root.querySelector(".promo-next").addEventListener("click", () => go(index + 1));
  if (reduceMotion) return;
  let timer = setInterval(() => go(index + 1), 5000);
  root.addEventListener("mouseenter", () => clearInterval(timer));
  root.addEventListener("mouseleave", () => {
    timer = setInterval(() => go(index + 1), 5000);
  });
});

document.querySelectorAll("[data-featured]").forEach((root) => {
  const windowEl = root.querySelector(".featured-window");
  const track = root.querySelector(".featured-track");
  const cards = [...track.children];
  let page = 0;

  const perPage = () => {
    if (window.matchMedia("(max-width: 760px)").matches) return 1;
    if (window.matchMedia("(max-width: 980px)").matches) return 2;
    return 4;
  };

  const layout = () => {
    const count = perPage();
    const gap = 16;
    const width = windowEl.clientWidth;
    const card = (width - gap * (count - 1)) / count;
    const total = Math.ceil(cards.length / count);
    if (page > total - 1) page = 0;
    cards.forEach((cardEl) => {
      cardEl.style.flex = `0 0 ${card}px`;
    });
    track.style.gap = `${gap}px`;
    track.style.transform = `translateX(-${page * count * (card + gap)}px)`;
  };

  const go = (next) => {
    const total = Math.ceil(cards.length / perPage());
    page = (next + total) % total;
    layout();
  };

  root.querySelector(".featured-prev").addEventListener("click", () => go(page - 1));
  root.querySelector(".featured-next").addEventListener("click", () => go(page + 1));
  window.addEventListener("resize", layout);
  layout();
  if (reduceMotion) return;
  let timer = setInterval(() => go(page + 1), 6500);
  root.addEventListener("mouseenter", () => clearInterval(timer));
  root.addEventListener("mouseleave", () => {
    timer = setInterval(() => go(page + 1), 6500);
  });
});
