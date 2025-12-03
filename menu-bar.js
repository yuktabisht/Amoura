// JavaScript Document

const wrapper = document.querySelector('.images-wrapper');
  window.addEventListener('mousemove', (e) => {
    const y = e.clientY / window.innerHeight;
    const offset = y * -550; // Adjust scroll intensity
    wrapper.style.transform = `translateY(${offset}vh)`;
  });

//callback

document.addEventListener("DOMContentLoaded", function () {
  const overlay = document.getElementById("formOverlay");
  const closeBtn = document.querySelector(".close-form");
  const callbackTrigger = document.querySelector(".callback");
  const body = document.body;
  const form = document.getElementById("callbackForm");

  // Open modal
  callbackTrigger.addEventListener("click", function () {
    overlay.classList.add("active");
    body.classList.add("modal-open");
  });

  // Close modal
  closeBtn.addEventListener("click", function () {
    overlay.classList.remove("active");
    body.classList.remove("modal-open");
  });

  // Handle form submission
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const phoneInput = form.querySelector("#phone");
    const phone = phoneInput.value.trim();

    if (!/^\d{10}$/.test(phone)) {
      alert("Please enter a valid 10-digit phone number.");
      phoneInput.focus();
      return;
    }

    alert("Your callback request has been submitted!");
    form.reset();
    overlay.classList.remove("active");
    body.classList.remove("modal-open");
  });
});
