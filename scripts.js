* { margin: 0; padding: 0; box-sizing: border-box; }

body {
  font-family: 'Manrope', sans-serif;
  background: #0e0e0e;
  color: #fff;
}

a { color: inherit; text-decoration: none; }

/* HEADER */
.header {
  position: fixed;
  width: 100%;
  background: rgba(0,0,0,.7);
  backdrop-filter: blur(10px);
  z-index: 100;
}

.container {
  max-width: 1200px;
  margin: auto;
  padding: 20px;
  display: flex;
  justify-content: space-between;
}

.logo {
  font-weight: 700;
  letter-spacing: 2px;
  background: linear-gradient(135deg,#d4af37,#b8962e);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

/* HERO */
.hero {
  height: 100vh;
  background: url("images/hero.jpg") center / cover no-repeat;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  position: relative;
}

.overlay {
  position: absolute;
  inset: 0;
  background: rgba(0,0,0,.6);
}

.hero-content { position: relative; z-index: 1; }

.btn {
  display: inline-block;
  margin-top: 30px;
  padding: 15px 35px;
  background: linear-gradient(135deg,#d4af37,#b8962e);
  color: #000;
  border-radius: 30px;
  font-weight: 600;
}

/* SECTIONS */
.section {
  padding: 140px 20px;
  max-width: 1200px;
  margin: auto;
  text-align: center;
  opacity: 0;
  transform: translateY(40px);
  transition: .8s ease;
}

.hero + .section {
  margin-top: 120px;
}

.section.show {
  opacity: 1;
  transform: translateY(0);
}

.section:not(:last-of-type)::after {
  content: "";
  display: block;
  width: 120px;
  height: 2px;
  background: linear-gradient(135deg,#d4af37,#b8962e);
  margin: 80px auto 0;
  opacity: .6;
}

.section h2 {
  margin-bottom: 30px;
}

/* CARDS */
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit,minmax(250px,1fr));
  gap: 30px;
}

.card {
  background: #181818;
  padding: 40px;
  border-radius: 20px;
}

.card.highlight {
  background: linear-gradient(135deg,#d4af37,#b8962e);
  color: #000;
}

/* GALLERY */
.gallery-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit,minmax(250px,1fr));
  gap: 20px;
  margin-top: 40px;
}

.gallery-grid img {
  width: 100%;
  border-radius: 20px;
  cursor: pointer;
  transition: transform .3s;
}

.gallery-grid img:hover {
  transform: scale(1.05);
}

/* LIGHTBOX */
.lightbox {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,.9);
  display: none;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.lightbox.show { display: flex; }

.lightbox img {
  max-width: 85%;
  max-height: 85%;
  border-radius: 20px;
}

.close {
  position: absolute;
  top: 30px;
  right: 40px;
  font-size: 50px;
  cursor: pointer;
}

.nav {
  position: absolute;
  top: 50%;
  font-size: 80px;
  cursor: pointer;
}

.prev { left: 40px; }
.next { right: 40px; }

/* VIDEO */
.video-wrapper {
  position: relative;
  padding-bottom: 56.25%;
  height: 0;
  max-width: 900px;
  margin: 40px auto;
}

.video-wrapper iframe {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

/* CONTACT */
.contact-form {
// ====== GALLERY LIGHTBOX ======
const images = [
  "images/1.jpg","images/2.jpg","images/3.jpg",
  "images/4.jpg","images/5.jpg","images/6.jpg",
  "images/7.jpg","images/8.jpg","images/9.jpg"
];

let current = 0;
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");

function openLightbox(index) {
  current = index;
  lightboxImg.src = images[current];
  lightbox.classList.add("show");
}

function closeLightbox() {
  lightbox.classList.remove("show");
}

function changeSlide(step) {
  current = (current + step + images.length) % images.length;
  lightboxImg.src = images[current];
}

// Клавиатура
document.addEventListener("keydown", e => {
  if (!lightbox.classList.contains("show")) return;

  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowRight") changeSlide(1);
  if (e.key === "ArrowLeft") changeSlide(-1);
});


// ====== SECTION ANIMATION ======
const sections = document.querySelectorAll('.section');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }
  });
}, { threshold: 0.15 });

sections.forEach(section => observer.observe(section));
