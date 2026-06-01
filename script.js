/* =========================
   PRELOADER
========================= */

window.addEventListener("load", () => {

  const loader = document.getElementById("preloader");
  const sound = document.getElementById("doneSound");

  if (!loader) return;

  setTimeout(() => {

    if (sound) {
      sound.play().catch(() => {});
    }

    loader.style.transition = "1.2s ease";
    loader.style.opacity = "0";
    loader.style.transform = "scale(0.95) translateY(20px)";
    loader.style.filter = "blur(10px)";

    setTimeout(() => {
      loader.style.display = "none";
    }, 1200);

  }, 2800);

});

/* =========================
   MOBILE MENU
========================= */

const menuBtn = document.getElementById("menuBtn");
const navMenuBtn = document.getElementById("navMenuBtn");
const navbar = document.getElementById("navbar");
const closeBtn = document.getElementById("closeBtn");
const mobileMenu = document.getElementById("mobileMenu");

// Handle navbar toggle (header hamburger)
if (navMenuBtn && navbar) {

  navMenuBtn.addEventListener("click", () => {

    navbar.classList.toggle("active");

    navMenuBtn.innerHTML = navbar.classList.contains("active")
      ? '<i class="fa-solid fa-xmark"></i>'
      : '<i class="fa-solid fa-bars"></i>';

  });

  document.querySelectorAll("#navbar a").forEach(link => {

    link.addEventListener("click", () => {

      navbar.classList.remove("active");

      navMenuBtn.innerHTML =
        '<i class="fa-solid fa-bars"></i>';

    });

  });

}

// Handle mobile menu (mobile section hamburger)
if (menuBtn && mobileMenu && closeBtn) {

  menuBtn.addEventListener("click", () => {
    mobileMenu.classList.add("active");
  });

  closeBtn.addEventListener("click", () => {
    mobileMenu.classList.remove("active");
  });

  document.querySelectorAll(".mobile-menu a").forEach(link => {
    link.addEventListener("click", () => {
      mobileMenu.classList.remove("active");
    });
  });

}

/* =========================
   CARD TILT EFFECT
========================= */

const cards = document.querySelectorAll(
  ".service-card,.premium-product-card,.ultra-team-card"
);

cards.forEach(card => {

  card.addEventListener("mousemove", (e) => {

    const rect = card.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateY = ((x / rect.width) - 0.5) * 20;
    const rotateX = ((y / rect.height) - 0.5) * -20;

    card.style.transform =
      `perspective(1000px)
       rotateX(${rotateX}deg)
       rotateY(${rotateY}deg)
       translateY(-10px)`;

  });

  card.addEventListener("mouseleave", () => {

    card.style.transform =
      "perspective(1000px) rotateX(0) rotateY(0)";

  });

});

/* =========================
   PARTICLES
========================= */

function createParticles() {

  const preloader = document.querySelector(".preloader");

  if (!preloader) return;

  const particles = document.createElement("div");
  particles.id = "particles";

  preloader.appendChild(particles);

  for (let i = 0; i < 50; i++) {

    const span = document.createElement("span");

    span.style.left = Math.random() * 100 + "vw";
    span.style.animationDuration =
      (3 + Math.random() * 5) + "s";

    span.style.animationDelay =
      Math.random() * 5 + "s";

    span.style.opacity = Math.random();

    particles.appendChild(span);

  }

}

createParticles();

/* =========================
   COUNTER
========================= */

const counters =
document.querySelectorAll(".counter");

const counterObserver =
new IntersectionObserver(entries => {

  entries.forEach(entry => {

    if (!entry.isIntersecting) return;

    const counter = entry.target;
    const target =
      Number(counter.dataset.target);

    let count = 0;

    const increment =
      Math.max(target / 100, 1);

    function updateCounter() {

      count += increment;

      if (count < target) {

        counter.innerText =
          Math.ceil(count);

        requestAnimationFrame(updateCounter);

      } else {

        counter.innerText = target;

      }

    }

    updateCounter();

    counterObserver.unobserve(counter);

  });

}, { threshold: 0.6 });

counters.forEach(counter => {
  counterObserver.observe(counter);
});

/* =========================
   SMOOTH SCROLL
========================= */

document
.querySelectorAll("a[href^='#']")
.forEach(anchor => {

  anchor.addEventListener("click", function(e){

    const target =
      document.querySelector(
        this.getAttribute("href")
      );

    if (!target) return;

    e.preventDefault();

    target.scrollIntoView({
      behavior: "smooth"
    });

  });

});

/* =========================
   HEADER EFFECT
========================= */

const header =
document.getElementById("header");

window.addEventListener("scroll", () => {

  if (!header) return;

  if (window.scrollY > 60) {

    header.classList.add("shrink");

  } else {

    header.classList.remove("shrink");

  }

});

/* =========================
   BUTTON RIPPLE
========================= */

document
.querySelectorAll(".btn,.nav-btn")
.forEach(btn => {

  btn.addEventListener("click", function(e){

    const ripple =
      document.createElement("span");

    ripple.classList.add("ripple");

    const rect =
      this.getBoundingClientRect();

    ripple.style.left =
      (e.clientX - rect.left) + "px";

    ripple.style.top =
      (e.clientY - rect.top) + "px";

    this.appendChild(ripple);

    setTimeout(() => {
      ripple.remove();
    }, 600);

  });

});

/* =========================
   HERO SLIDER
========================= */

const slides =
document.querySelectorAll(".slide");

const dots =
document.querySelectorAll(".dot");

let currentSlide = 0;
let sliderInterval;

function showSlide(index){

  slides.forEach((slide,i)=>{

    slide.classList.remove("active");

    if(dots[i]){
      dots[i].classList.remove("active");
    }

  });

  slides[index].classList.add("active");

  if(dots[index]){
    dots[index].classList.add("active");
  }

  currentSlide = index;

}

function nextSlide(){

  currentSlide++;

  if(currentSlide >= slides.length){
    currentSlide = 0;
  }

  showSlide(currentSlide);

}

function startSlider(){

  clearInterval(sliderInterval);

  sliderInterval =
    setInterval(nextSlide, 5000);

}

dots.forEach((dot,index)=>{

  dot.addEventListener("click",()=>{

    showSlide(index);

    startSlider();

  });

});

if(slides.length > 0){

  showSlide(0);

  startSlider();

}

document.addEventListener(
  "visibilitychange",
  () => {

    if(document.hidden){

      clearInterval(sliderInterval);

    } else {

      startSlider();

    }

  }
);

/* =========================
   RIPPLE CSS
========================= */

const style =
document.createElement("style");

style.innerHTML = `

.ripple{
position:absolute;
width:100px;
height:100px;
background:rgba(255,255,255,.4);
border-radius:50%;
transform:translate(-50%,-50%) scale(0);
animation:ripple .6s linear;
pointer-events:none;
}

@keyframes ripple{
to{
transform:translate(-50%,-50%) scale(4);
opacity:0;
}
}
`;

document.head.appendChild(style);

/* =========================
   SCROLL REVEAL
========================= */

const revealElements =
document.querySelectorAll(".reveal");

const revealObserver =
new IntersectionObserver(entries => {

  entries.forEach(entry => {

    if(entry.isIntersecting){

      entry.target.classList.add("active");

      revealObserver.unobserve(
        entry.target
      );

    }

  });

},{ threshold: 0.2 });

revealElements.forEach(element => {
  revealObserver.observe(element);
});