// JavaScript Document

const wrapper = document.querySelector('.images-wrapper');
  window.addEventListener('mousemove', (e) => {
    const y = e.clientY / window.innerHeight;
    const offset = y * -550; // Adjust scroll intensity
    wrapper.style.transform = `translateY(${offset}vh)`;
  });