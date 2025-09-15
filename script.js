// Fade-in on scroll
const faders = document.querySelectorAll('.fade-in');
window.addEventListener('scroll', () => {
  faders.forEach(fader => {
    const top = fader.getBoundingClientRect().top;
    if(top < window.innerHeight - 100) fader.classList.add('visible');
  });
});

// Animate circular skills
function animateCircularSkills() {
  const skillCircles = document.querySelectorAll('.skill-circle .progress');
  skillCircles.forEach(circle => {
    const top = circle.getBoundingClientRect().top;
    if(top < window.innerHeight - 50) {
      const progress = circle.getAttribute('data-progress');
      const dashoffset = 314 - (314 * progress / 100); // circumference 2πr
      circle.style.strokeDashoffset = dashoffset;
    }
  });
}
window.addEventListener('scroll', animateCircularSkills);
window.addEventListener('load', animateCircularSkills);
