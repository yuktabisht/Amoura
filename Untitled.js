// JavaScript Document


// Horizontal Navigation
let currentSlide = 0;
const hSlider = document.getElementById('hSlider');
const totalSlides = hSlider.children.length;

// Use arrow keys to move left/right
document.addEventListener('keydown', (e) => {
  const slide2Top = document.getElementById('slide2').getBoundingClientRect().top;
  const inView = slide2Top < window.innerHeight / 2;

  if (inView) {
    if (e.key === 'ArrowRight' && currentSlide < totalSlides - 1) {
      currentSlide++;
      updateHorizontal();
    } else if (e.key === 'ArrowLeft' && currentSlide > 0) {
      currentSlide--;
      updateHorizontal();
    }
  }
});

function updateHorizontal() {
  hSlider.style.transform = `translateX(-${currentSlide * 100}%)`;
}
