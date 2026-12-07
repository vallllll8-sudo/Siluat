const slides = document.querySelectorAll(".hero-slideshow .slide");
const prev = document.getElementById("prev");
const next = document.getElementById("next");

let current = 0;

// Отображение слайда
function showSlide(index) {
  slides[current].classList.remove("active");

  current = (index + slides.length) % slides.length;

  slides[current].classList.add("active");
}

// Предыдущий баннер
prev.addEventListener("click", function () {
  showSlide(current - 1);
});

// Следующий баннер
next.addEventListener("click", function () {
  showSlide(current + 1);
});
