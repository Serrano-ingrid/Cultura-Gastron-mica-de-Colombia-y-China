const btnBurger = document.getElementById("btn-burger");
const nav = document.getElementById("main-nav");
const overlay = document.getElementById("overlay"); 

// Control de menú hover 
let hideTimeout;

function openMenu() {
  clearTimeout(hideTimeout);
  nav.classList.add("nav--open");
  btnBurger.classList.add("open");
  if (overlay) overlay.classList.add("active");
}

function closeMenu() {
  hideTimeout = setTimeout(() => {
    nav.classList.remove("nav--open");
    btnBurger.classList.remove("open");
    if (overlay) overlay.classList.remove("active");
  }, 150); 
}


btnBurger.addEventListener("mouseenter", openMenu);
nav.addEventListener("mouseenter", openMenu);

// Cerrar menú 
btnBurger.addEventListener("mouseleave", closeMenu);
nav.addEventListener("mouseleave", closeMenu);


nav.querySelectorAll("a").forEach((a) => {
  a.addEventListener("click", (e) => {
    e.preventDefault();

    let targetId = a.getAttribute("href");
    if (targetId === "#inicio") targetId = "#hero";

    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth" });
    }

    nav.classList.remove("nav--open");
    btnBurger.classList.remove("open");
    if (overlay) overlay.classList.remove("active");
  });
});

// Cerrar menu overlay
if (overlay) {
  overlay.addEventListener("click", () => {
    nav.classList.remove("nav--open");
    btnBurger.classList.remove("open");
    overlay.classList.remove("active");
  });
}

// Tarjeta de bienvenida
document.addEventListener("DOMContentLoaded", () => {
  const card = document.getElementById("welcome-card");
  if (!card) return;

  const perfEntries = performance.getEntriesByType("navigation");
  const isReload = perfEntries.length > 0 && perfEntries[0].type === "reload";

  if (!isReload) {
    const lang = (navigator.language || "es").toLowerCase();
    let message = "<br><br><b>¡Bienvenido! </b><br><br>Qué bueno tenerte por aquí. ¿Ya comiste o andas buscando algo rico para antojarte?";
    if (lang.startsWith("en")) {
      message = "Welcome! Glad to have you here. Hungry or just craving something tasty?";
    }

    card.innerHTML = `
      <span class="close-btn">✕</span>
      ${message}
    `;

    card.classList.remove("hidden");

    card.querySelector(".close-btn").onclick = () => {
      card.classList.add("hidden");
    };
  }
});

// CARRUSEL BANNER 
document.addEventListener("DOMContentLoaded", () => {
  const carouselImages = document.querySelectorAll('#banner-carousel .carousel-images img');
  const dots = document.querySelectorAll('#banner-carousel .dot');
  if (!carouselImages.length || !dots.length) return;

  let currentSlide = 0;
  const intervalTime = 2000;
  let slideInterval;

  function showSlide(index) {
    carouselImages.forEach((img, i) => {
      img.classList.toggle('active', i === index);
    });
    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === index);
    });
    currentSlide = index;
  }

  function nextSlide() {
    showSlide((currentSlide + 1) % carouselImages.length);
  }

  function startCarousel() {
    slideInterval = setInterval(nextSlide, intervalTime);
  }

  function resetInterval() {
    clearInterval(slideInterval);
    startCarousel();
  }

  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      const index = parseInt(dot.dataset.index);
      showSlide(index);
      resetInterval();
    });
  });

  showSlide(currentSlide);
  startCarousel();
});

// LIGHTBOX 
document.addEventListener("DOMContentLoaded", () => {
  const galleryImages = document.querySelectorAll('.gallery img');
  const lightbox = document.createElement('div');
  lightbox.id = 'lightbox';
  lightbox.classList.add('lightbox-overlay');
  lightbox.innerHTML = `
    <div class="lightbox-content">
      <span class="lightbox-close">✕</span>
      <img src="" alt="Imagen ampliada" />
    </div>
  `;
  document.body.appendChild(lightbox);

  const lightboxImg = lightbox.querySelector('img');
  const closeBtn = lightbox.querySelector('.lightbox-close');

  galleryImages.forEach(img => {
    img.addEventListener('click', () => {
      lightboxImg.src = img.src;
      lightbox.classList.add('active');
    });
  });

  closeBtn.addEventListener('click', () => {
    lightbox.classList.remove('active');
  });

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      lightbox.classList.remove('active');
    }
  });
});
