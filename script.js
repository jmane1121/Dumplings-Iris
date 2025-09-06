// ===============================
// Variables globales
// ===============================
let lastScrollTop = 0;
const header = document.getElementById("header");
const hero = document.querySelector(".hero");
const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");
const slides = document.querySelectorAll(".carousel-slide");
const prevBtn = document.querySelector(".carousel-prev");
const nextBtn = document.querySelector(".carousel-next");
const indicators = document.querySelectorAll(".indicator");
let current = 0;
let interval = setInterval(nextSlide, 6000);

// ===============================
// Navbar dinámico + scroll effects
// ===============================
window.addEventListener("scroll", () => {
  const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

  // Header dinámico (aparece / desaparece)
  if (scrollTop > 50) {
    header.classList.add("scrolled");
    if (scrollTop > lastScrollTop && scrollTop > 200) {
      header.classList.add("hidden");
    } else {
      header.classList.remove("hidden");
    }
  } else {
    header.classList.remove("scrolled", "hidden");
  }

  // Hero fade + parallax
  hero.style.opacity = scrollTop > 100 ? 0.6 : 1;
  hero.style.transform = `translate3d(0px, ${scrollTop * 0.5}px, 0px)`;

  lastScrollTop = scrollTop;
});

// ===============================
// Menú hamburguesa
// ===============================
menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("active");
  menuToggle.innerHTML = navMenu.classList.contains("active")
    ? '<i class="fas fa-times"></i>'
    : '<i class="fas fa-bars"></i>';
});

// Cerrar menú al hacer click en un enlace
document.querySelectorAll(".nav-menu a").forEach(link => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active");
    menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
  });
});

// ===============================
// Animaciones con IntersectionObserver
// ===============================
const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add("animate");
    });
  },
  { threshold: 0.2 }
);
document.querySelectorAll(".fade-in").forEach(item => observer.observe(item));

// ===============================
// Typewriter effect (hero title)
// ===============================
function typeWriterEffect() {
  const title = document.querySelector(".logo");
  if(title){
    const icon = title.querySelector("i");
    const text = title.textContent.replace(icon.textContent, "").trim();

    title.textContent = ""; 
    title.appendChild(icon);

    title.style.borderRight = "2px solid #D97706";

    let i = 0;
    function type(){
      if(i < text.length){
        title.innerHTML += text.charAt(i);
        i++;
        setTimeout(type, 100)
      }else{
        title.style.borderRight = "none";
      }
    }
    setTimeout(type, 300)
  }
}
window.addEventListener("load", typeWriterEffect);

// ===============================
// Carrusel
// ===============================
function showSlide(n) {
  slides.forEach((s, i) => {
    s.classList.toggle("active", i === n);
    indicators[i].classList.toggle("active", i === n);
  });
  current = n;
}

function nextSlide() {
  current = (current + 1) % slides.length;
  showSlide(current);
}

function prevSlide() {
  current = (current - 1 + slides.length) % slides.length;
  showSlide(current);
}

function resetInterval() {
  clearInterval(interval);
  interval = setInterval(nextSlide, 6000);
}

nextBtn.addEventListener("click", () => {
  nextSlide();
  resetInterval();
});
prevBtn.addEventListener("click", () => {
  prevSlide();
  resetInterval();
});
indicators.forEach((ind, i) => {
  ind.addEventListener("click", () => {
    showSlide(i);
    resetInterval();
  });
});
