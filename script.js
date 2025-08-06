window.addEventListener("scroll", () => {
  const nav = document.querySelector("header");
  if (window.scrollY > 50) {
    nav.style.boxShadow = "0 4px 10px rgba(0,0,0,0.2)";
  } else {
    nav.style.boxShadow = "none";
  }
});

const fadeElements = document.querySelectorAll('.fade-in');
const appearOnScroll = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }
  });
}, { threshold: 0.1 });

fadeElements.forEach(el => appearOnScroll.observe(el));
