// JavaScript Document

document.getElementById("registerForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const name = document.getElementById("fullname").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const password = document.getElementById("password").value;
  const confirm = document.getElementById("confirmPassword").value;
  const terms = document.getElementById("terms").checked;

  if (!name || !email || !phone || !password || !confirm) {
    alert("Please fill out all fields.");
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    alert("Invalid email format.");
    return;
  }

  if (!/^[0-9]{10}$/.test(phone)) {
    alert("Phone number must be 10 digits.");
    return;
  }

  if (password.length < 6) {
    alert("Password must be at least 6 characters.");
    return;
  }

  if (password !== confirm) {
    alert("Passwords do not match.");
    return;
  }

  if (!terms) {
    alert("You must agree to the Terms and Conditions.");
    return;
  }

  alert("Registration successful!");
  // You can redirect or clear form here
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