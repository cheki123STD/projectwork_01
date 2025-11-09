let slideIndex = 0;
const track = document.querySelector('.carousel-track');
const items = document.querySelectorAll('.carousel-track .item');
const totalSlides = items.length;

function moveSlide(direction) {
  slideIndex += direction;

  if (slideIndex < 0) {
    slideIndex = totalSlides - 1;
  }
  if (slideIndex >= totalSlides) {
    slideIndex = 0;
  }

  track.style.transform = `translateX(-${slideIndex * 100}%)`;
}

/* Touch swipe support */
let startX = 0;

track.addEventListener("touchstart", e => {
  startX = e.touches[0].clientX;
});

track.addEventListener("touchend", e => {
  let endX = e.changedTouches[0].clientX;

  if (startX - endX > 50) moveSlide(1);      // swipe left → next
  if (endX - startX > 50) moveSlide(-1);     // swipe right → previous
});
