// JavaScript Document

function openModal(id) {
  document.getElementById(id).classList.add('active');
}

function closeModal(id) {
  document.getElementById(id).classList.remove('active');
}

document.addEventListener('DOMContentLoaded', () => {
  const forms = ['installmentForm', 'mortgageForm', 'tradeinForm'];

  forms.forEach(formId => {
    const form = document.getElementById(formId);
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        alert("Your application has been submitted!");
        closeModal(`modal${formId.replace('Form', '')}`);
        this.reset();
      });
    }
  });
});

document.addEventListener("DOMContentLoaded", function () {
  const overlay = document.getElementById("formOverlay");
  const modalTitle = document.querySelector(".container .title");
  const closeBtn = document.querySelector(".close-form");
  const body = document.body;

  // Unified open modal function
  function openForm(titleText) {
    modalTitle.textContent = titleText;
    overlay.classList.add("active");
    body.classList.add("modal-open");
  }

  // Installment trigger
  document.querySelector(".installment-button").addEventListener("click", function () {
    openForm("Application for Installment Plan.");
  });

  // Mortgage trigger
  document.querySelector(".mortage-button").addEventListener("click", function () {
    openForm("Application for Mortgage.");
  });

  // Trade-in trigger
  document.querySelector(".circle-button").addEventListener("click", function () {
    openForm("Application for Trade-in.");
  });

  // Close modal
  closeBtn.addEventListener("click", function () {
    overlay.classList.remove("active");
    body.classList.remove("modal-open");
  });

  // On Submit
  document.getElementById("applicationForm").addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Application Submitted!");
    overlay.classList.remove("active");
    body.classList.remove("modal-open");
  });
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

// === Responsive & Modal Enhancements ===

// External JavaScript for how to buy interactions
document.addEventListener("DOMContentLoaded", function () {
  const overlay = document.getElementById("formOverlay");
  const modalTitle = document.querySelector(".container .title");
  const closeBtn = document.querySelector(".close-form");
  const body = document.body;

  function openForm(titleText) {
    modalTitle.textContent = titleText;
    overlay.classList.add("active");
    body.classList.add("modal-open");
  }

  document.querySelector(".installment-button").addEventListener("click", function () {
    openForm("Application for Installment Plan.");
  });

  document.querySelector(".mortage-button").addEventListener("click", function () {
    openForm("Application for Mortgage.");
  });

  document.querySelector(".circle-button").addEventListener("click", function () {
    openForm("Application for Trade-in.");
  });

  closeBtn.addEventListener("click", function () {
    overlay.classList.remove("active");
    body.classList.remove("modal-open");
  });

  document.getElementById("applicationForm").addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Application Submitted!");
    overlay.classList.remove("active");
    body.classList.remove("modal-open");
  });

  window.addEventListener("scroll", function () {
    const upBtn = document.getElementById("up-btn");
    if (window.scrollY > 300) {
      upBtn.style.display = "block";
    } else {
      upBtn.style.display = "none";
    }
  });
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