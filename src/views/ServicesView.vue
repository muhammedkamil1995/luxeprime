<template>
  <HeaderNav />
  <section class="services-hero">
    <div class="background-image-wrapper">
      <img
        src="@/assets/images/services-hero.png"
        alt="Services Hero"
        class="hero-bg"
        @error="handleImageError"
      />
      <div class="overlay"></div>
    </div>
    <div class="hero-content">
      <h1 class="hero-title">Our Services</h1>
      <p class="hero-subtitle">Elevate Your Living with Premium Real Estate Solutions</p>
      <router-link to="/contact" class="cta-btn">Get Started Today</router-link>
    </div>
  </section>

  <section class="services-grid-section">
    <div class="services-content-wrapper">
      <div class="grid">
        <div class="service-card" data-tilt>
          <div class="service-icon">
            <i class="fas fa-home"></i>
          </div>
          <h3>Custom Home Design</h3>
          <p>
            Tailored architectural designs that reflect your unique vision and lifestyle
            preferences.
          </p>
        </div>
        <div class="service-card" data-tilt>
          <div class="service-icon">
            <i class="fas fa-hammer"></i>
          </div>
          <h3>Construction Management</h3>
          <p>
            Expert oversight from groundbreaking to completion, ensuring quality and
            timeliness.
          </p>
        </div>
        <div class="service-card" data-tilt>
          <div class="service-icon">
            <i class="fas fa-paint-brush"></i>
          </div>
          <h3>Interior Styling</h3>
          <p>
            Luxurious interiors curated with premium materials and contemporary
            aesthetics.
          </p>
        </div>
        <div class="service-card" data-tilt>
          <div class="service-icon">
            <i class="fas fa-search-dollar"></i>
          </div>
          <h3>Property Consultation</h3>
          <p>
            Personalized advice on investments, market trends, and optimal property
            choices.
          </p>
        </div>
        <div class="service-card" data-tilt>
          <div class="service-icon">
            <i class="fas fa-shield-alt"></i>
          </div>
          <h3>Renovation Services</h3>
          <p>
            Transform existing spaces into modern masterpieces with seamless renovations.
          </p>
        </div>
        <div class="service-card" data-tilt>
          <div class="service-icon">
            <i class="fas fa-chart-line"></i>
          </div>
          <h3>Investment Advisory</h3>
          <p>Strategic guidance for maximizing returns on real estate portfolios.</p>
        </div>
        <div class="service-card" data-tilt>
          <div class="service-icon">
            <i class="fas fa-calculator"></i>
          </div>
          <h3>Property Valuation</h3>
          <p>Accurate appraisals and market analysis to determine true property value.</p>
        </div>
        <div class="service-card" data-tilt>
          <div class="service-icon">
            <i class="fas fa-bullhorn"></i>
          </div>
          <h3>Real Estate Marketing</h3>
          <p>Dynamic marketing strategies to showcase properties and attract buyers.</p>
        </div>
        <div class="service-card" data-tilt>
          <div class="service-icon">
            <i class="fas fa-balance-scale"></i>
          </div>
          <h3>Legal Assistance</h3>
          <p>Comprehensive legal support for transactions, contracts, and compliance.</p>
        </div>
      </div>
    </div>
  </section>
  <FooterSection />
</template>

<script setup>
import { onMounted } from "vue";
import HeaderNav from "@/components/HeaderNav.vue";
import FooterSection from "@/components/FooterSection.vue";

// Handle image loading errors
const handleImageError = (event) => {
  console.error("Image failed to load:", event.target.src);
  event.target.src = "https://via.placeholder.com/1200x600?text=Services+Hero";
};

onMounted(() => {
  // Assuming VanillaTilt library is available via CDN or npm
  if (typeof VanillaTilt !== "undefined") {
    VanillaTilt.init(document.querySelectorAll("[data-tilt]"), {
      max: 20,
      speed: 400,
      glare: true,
      "max-glare": 0.4,
    });
  }
});
</script>

<style scoped>
@import url("https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Inter:wght@300;400;500;600;700&display=swap");
@import url("https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css");

:deep(.header-nav) {
  background: rgba(0, 0, 0, 0.3);
  backdrop-filter: blur(10px);
}

:root {
  --lp-c-white: #ffffff;
  --lp-c-primary: #38b6ff; /* Sky Blue */
  --lp-c-secondary: #1d4ed8; /* Deep Indigo */
  --lp-c-accent-coral: #ff7a38; /* Vibrant Coral */
  --lp-c-accent-lightgray: #f8fafc; /* Soft Light Gray */
  --lp-c-accent-darkgray: #2d3748; /* Dark Gray */
  --lp-c-accent-gold: #e8b923; /* Gold */
  --lp-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
  --lp-transition: all 0.3s ease-in-out;
}

.services-hero {
  position: relative;
  height: 80vh;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  color: var(--lp-c-white);
  font-family: "Inter", sans-serif;
}

.background-image-wrapper {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
}

.hero-bg {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: brightness(0.7) contrast(1.1);
  transition: var(--lp-transition);
}

.overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, rgba(56, 182, 255, 0.3), rgba(29, 78, 216, 0.4));
  z-index: 1;
}

.hero-content {
  position: relative;
  z-index: 2;
  max-width: 900px;
  padding: 0 2rem;
  opacity: 0;
  transform: translateY(30px);
  animation: fadeInUp 1s ease forwards;
}

.hero-title {
  font-family: "Playfair Display", serif;
  font-size: 4.5rem;
  font-weight: 700;
  margin: 0 0 1rem;
  line-height: 1.2;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.5);
  color: var(--lp-c-white);
}

.hero-subtitle {
  font-size: 1.6rem;
  font-weight: 400;
  margin: 0 0 2rem;
  opacity: 0.95;
  animation: fadeInUp 1s ease 0.3s both;
  color: var(--lp-c-white);
}

.cta-btn {
  display: inline-block;
  padding: 1rem 2.5rem;
  background: linear-gradient(135deg, var(--lp-c-primary), var(--lp-c-secondary));
  color: var(--lp-c-white);
  text-decoration: none;
  border-radius: 50px;
  font-family: "Inter", sans-serif;
  font-weight: 600;
  font-size: 1.1rem;
  transition: var(--lp-transition);
  box-shadow: 0 5px 15px rgba(56, 182, 255, 0.3);
  animation: fadeInUp 1s ease 0.6s both;
}

.cta-btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 25px rgba(56, 182, 255, 0.4);
}

@keyframes fadeInUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.services-grid-section {
  padding: 6rem 0;
  background-color: var(--lp-c-accent-lightgray);
}

.services-content-wrapper {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 2rem;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2.5rem;
}

.service-card {
  background: var(--lp-c-white);
  padding: 2.5rem 2rem;
  border-radius: 20px;
  text-align: center;
  box-shadow: var(--lp-shadow);
  transition: var(--lp-transition);
  cursor: pointer;
  position: relative;
  overflow: hidden;
  opacity: 0;
  transform: translateY(50px);
  animation: slideInUp 0.8s ease forwards;
}

.service-card:nth-child(1) {
  animation-delay: 0.1s;
}
.service-card:nth-child(2) {
  animation-delay: 0.2s;
}
.service-card:nth-child(3) {
  animation-delay: 0.3s;
}
.service-card:nth-child(4) {
  animation-delay: 0.4s;
}
.service-card:nth-child(5) {
  animation-delay: 0.5s;
}
.service-card:nth-child(6) {
  animation-delay: 0.6s;
}
.service-card:nth-child(7) {
  animation-delay: 0.7s;
}
.service-card:nth-child(8) {
  animation-delay: 0.8s;
}
.service-card:nth-child(9) {
  animation-delay: 0.9s;
}

.service-card::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(135deg, var(--lp-c-primary), var(--lp-c-accent-gold));
  opacity: 0;
  transition: var(--lp-transition);
}

.service-card:hover::before {
  opacity: 1;
}

.service-card:hover {
  transform: translateY(-10px) rotateX(5deg);
  box-shadow: 0 20px 40px rgba(56, 182, 255, 0.2);
}

.service-icon {
  width: 80px;
  height: 80px;
  background: linear-gradient(135deg, var(--lp-c-primary), var(--lp-c-secondary));
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1.5rem;
  box-shadow: 0 5px 15px rgba(56, 182, 255, 0.3);
  transition: var(--lp-transition);
}

.service-card:hover .service-icon {
  transform: scale(1.1) rotate(5deg);
  box-shadow: 0 8px 20px rgba(56, 182, 255, 0.4);
}

.service-icon i {
  font-size: 2rem;
  color: var(--lp-c-white);
}

.service-card h3 {
  font-family: "Playfair Display", serif;
  color: var(--lp-c-accent-darkgray);
  margin: 0 0 1rem;
  font-size: 1.5rem;
  font-weight: 700;
  transition: var(--lp-transition);
}

.service-card:hover h3 {
  color: var(--lp-c-primary);
}

.service-card p {
  font-family: "Inter", sans-serif;
  color: var(--lp-c-accent-darkgray);
  line-height: 1.6;
  margin: 0;
  font-size: 1rem;
  opacity: 0.9;
  transition: var(--lp-transition);
}

.service-card:hover p {
  color: var(--lp-c-accent-darkgray);
  opacity: 1;
}

@keyframes slideInUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Responsive */
@media (max-width: 1024px) {
  .grid {
    grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
    gap: 2rem;
  }

  .hero-title {
    font-size: 3.5rem;
  }

  .hero-subtitle {
    font-size: 1.3rem;
  }
}

@media (max-width: 768px) {
  .services-content-wrapper {
    padding: 0 1.5rem;
  }

  .hero-title {
    font-size: 2.5rem;
  }

  .hero-subtitle {
    font-size: 1.2rem;
  }

  .cta-btn {
    padding: 0.9rem 2rem;
    font-size: 1rem;
  }

  .grid {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }

  .service-card {
    padding: 2rem 1.5rem;
  }

  .service-icon {
    width: 70px;
    height: 70px;
  }

  .service-icon i {
    font-size: 1.8rem;
  }

  .services-grid-section {
    padding: 4rem 0;
  }

  .contact-section,
  .map-section {
    padding: 3rem 0;
  }
}

@media (min-width: 1920px) {
  .hero-title {
    font-size: 5.5rem;
  }

  .hero-subtitle {
    font-size: 1.8rem;
  }

  .services-content-wrapper {
    padding: 0 4rem;
  }

  .grid {
    grid-template-columns: repeat(3, 1fr);
    gap: 3rem;
  }

  .service-card {
    padding: 3rem 2.5rem;
  }

  .service-icon {
    width: 100px;
    height: 100px;
  }

  .service-icon i {
    font-size: 2.5rem;
  }
}
</style>
