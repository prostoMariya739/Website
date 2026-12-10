// Галерея — немного лучших работ
const photos = [
  ["photo_4_2026-12-10_13-24-35.jpg", "Проверка посадки и баланса"],
  ["photo_7_2026-12-10_13-24-35.jpg", "Рабочие лекала в натуральную величину"],
  ["photo_8_2026-12-10_13-24-35.jpg", "Новая работа — построение в CAD"],
  ["photo_9_2026-12-10_13-24-35.jpg", "Раскладка на ткани"],
  ["photo_13_2026-12-10_13-24-35.jpg", "Эскиз и технический рисунок"],
];

const grid = document.getElementById("gallery-grid");
grid.innerHTML = photos
  .map(
    ([f, cap]) => `
  <figure>
    <img src="img/${f}" alt="${cap}" loading="lazy">
    <figcaption>${cap}</figcaption>
  </figure>`,
  )
  .join("");

// Мобильное меню
const burger = document.getElementById("burger");
const nav = document.getElementById("nav");
burger.addEventListener("click", () => nav.classList.toggle("open"));
nav.addEventListener("click", () => nav.classList.remove("open"));

// Появление секций при прокрутке
const io = new IntersectionObserver(
  (entries) => entries.forEach((en) => en.isIntersecting && en.target.classList.add("revealed")),
  { threshold: 0.15 },
);
document.querySelectorAll(".section-title, .section-sub, .card, .step, .pricing-table-wrap, .pricing-list, .pricing-note, .faq-list details, .contact-text").forEach((el) => {
  el.classList.add("reveal");
  io.observe(el);
});

// Анимация ответов FAQ: плавное открытие/закрытие
document.querySelectorAll(".faq-list details").forEach((d) => {
  const answer = d.querySelector("p");
  if (!answer) return;
  d.addEventListener("click", (e) => {
    if (d.open && e.target.closest("summary")) {
      e.preventDefault();
      answer.style.maxHeight = "0";
      setTimeout(() => (d.open = false), 350);
    } else if (e.target.closest("summary")) {
      e.preventDefault();
      d.open = true;
      answer.style.maxHeight = answer.scrollHeight + "px";
    }
  });
});

// Баннер контактов: шторка плавно закрывает его снизу вверх при появлении
const banner = document.querySelector(".contact-banner");
if (banner) {
  new IntersectionObserver(
    (entries) => entries.forEach((en) => en.isIntersecting && banner.classList.add("visible")),
    { threshold: 0.25 },
  ).observe(banner);
}
