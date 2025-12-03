// JavaScript Document

// cofounder.js
// Minimal scroll or animation effects (extend as needed)
document.addEventListener("DOMContentLoaded", () => {
  const items = document.querySelectorAll(".timeline-item");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  }, { threshold: 0.5 });

  items.forEach(item => observer.observe(item));
});


//up wala button
  window.addEventListener("scroll", function () {
    const upBtn = document.getElementById("up-btn");
    if (window.scrollY > 300) {
      upBtn.style.display = "block";
    } else {
      upBtn.style.display = "none";
    }
  });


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