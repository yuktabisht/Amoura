// JavaScript Document


//loader

const loader = document.getElementById('loader');
  const video = document.querySelector('#loader video');

  let videoEnded = false;
  let pageLoaded = false;

  // When video finishes
  video.addEventListener('ended', function() {
    videoEnded = true;
    checkDone();
  });

  // When page fully loads
  window.addEventListener('load', function() {
    pageLoaded = true;
    checkDone();
  });

  // If video fails to autoplay, force it to play
  video.play().catch(() => {
    // Some browsers block autoplay, so force it muted
    video.muted = true;
    video.play();
  });

  // When both are done, hide loader
  function checkDone() {
    if (videoEnded && pageLoaded) {
      loader.classList.add('fade-out');
    }
  }

//

const scrollTexts = document.querySelectorAll(".scroll-text");

window.addEventListener("scroll", () => {
  const scrollY = window.scrollY;
  
  scrollTexts.forEach((el, i) => {
    const direction = parseInt(el.dataset.direction);
    const offset = scrollY * 0.05 * direction; // adjust multiplier for subtlety
    el.style.transform = `translateX(${offset}px)`;
  });
});


//childrens section

gsap.registerPlugin(ScrollTrigger);

gsap.to("#greenCircle", {
  scrollTrigger: {
    trigger: ".green-bg-wrapper",
    start: "top center",
    end: "bottom top",
    scrub: true,
  },
  scale: 15,
  ease: "power1.inOut",
});

//safety


  const track = document.querySelector('.slider-track');
  const slides = document.querySelectorAll('.slide');
  const nextBtn = document.querySelector('.nav.next');
  const prevBtn = document.querySelector('.nav.prev');

  let currentIndex = 0;

  function updateSlider() {
    const slideWidth = slides[0].offsetWidth + 1; // Account for 1px gap
    track.style.transform = `translateX(-${currentIndex * slideWidth}px)`;
  }

  nextBtn.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % slides.length;
    updateSlider();
  });

  prevBtn.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    updateSlider();
  });

  window.addEventListener('resize', updateSlider);
  window.addEventListener('load', updateSlider);

//lobby section


const slide_s = document.querySelectorAll('.slide_s');
const topText = document.getElementById('topText');
const middleText = document.getElementById('middleText');
const bottomText = document.getElementById('bottomText');

const topTexts = [
  "A BEAUTIFUL INTERIOR AND MAXIMUM COMFORT FOR RESIDENTS AND GUESTS",
  "YOUR CHILDREN WILL LOVE THE SPECIAL TWO-LEVEL PLAY ZONE, WITH PLENTY OF SPACE FOR GAMES",
  "THE PRIVATE ZONES ARE DESIGNED FOR ENITEO RESIDENTS AND GUESTS TO SPEND TIME IN A GRANDIOSE SETTING",
  "YOUR CHILDREN WILL LOVE THE SPECIAL TWO-LEVEL PLAY ZONE, WITH PLENTY OF SPACE FOR GAMES",
  "THERE IS A SPACIOUS ROOM FOR WASHING PETS’ PAWS"
];

const middleTexts = [
  "Designer lobby",
  "Play zone",
  "Private lobbies",
  "Stroller room",
  "Pet washing room"
];

const bottomTexts = [
  "1/5",
  "2/5",
  "3/5",
  "4/5",
  "5/5"
];

let current = 0;

function showSlide_s(index) {
  slide_s.forEach((slide_s, i) => {
    slide_s.classList.toggle('active', i === index);
  });

  topText.textContent = topTexts[index];
  middleText.textContent = middleTexts[index];
  bottomText.textContent = bottomTexts[index];
}

document.getElementById('nextBtn').addEventListener('click', () => {
  current = (current + 1) % slide_s.length;
  showSlide_s(current);
});

document.getElementById('prevBtn').addEventListener('click', () => {
  current = (current - 1 + slide_s.length) % slide_s.length;
  showSlide_s(current);
});

showSlide_s(current);


//up wala button
  window.addEventListener("scroll", function () {
    const upBtn = document.getElementById("up-btn");
    if (window.scrollY > 300) {
      upBtn.style.display = "block";
    } else {
      upBtn.style.display = "none";
    }
  });