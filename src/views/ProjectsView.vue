<template>
  <HeaderNav />
  <section class="projects-hero">
    <div class="background-image-wrapper">
      <img
        src="@/assets/images/projects-hero.png"
        alt="Projects Hero"
        class="hero-bg"
        @error="handleImageError"
      />
      <div class="overlay"></div>
    </div>
    <div class="hero-content">
      <h1 class="hero-title">Our Projects</h1>
      <p class="hero-subtitle">Masterpieces of Innovation and Elegance Across Nigeria</p>
      <router-link to="/contact" class="cta-btn">Explore More</router-link>
    </div>
  </section>

  <section class="projects-grid-section">
    <div class="projects-content-wrapper">
      <div class="grid">
        <div class="project-card" data-tilt>
          <div class="card-image-container">
            <img
              src="@/assets/images/azure-residences.png"
              alt="Azure Residences Lagos"
              class="card-image"
              @error="handleImageError"
            />
            <div class="card-overlay">
              <h3>Azure Residences</h3>
              <p>Luxury Waterfront Development in Lagos</p>
              <div class="project-meta">
                <span><i class="fas fa-bed"></i> 4-6 Beds</span>
                <span><i class="fas fa-dollar-sign"></i> ₦500M+</span>
              </div>
            </div>
          </div>
        </div>
        <div class="project-card" data-tilt>
          <div class="card-image-container">
            <img
              src="@/assets/images/golden-heights.png"
              alt="Golden Heights Abuja"
              class="card-image"
              @error="handleImageError"
            />
            <div class="card-overlay">
              <h3>Golden Heights</h3>
              <p>Urban Penthouse Collection in Abuja</p>
              <div class="project-meta">
                <span><i class="fas fa-bed"></i> 5-7 Beds</span>
                <span><i class="fas fa-dollar-sign"></i> ₦800M+</span>
              </div>
            </div>
          </div>
        </div>
        <div class="project-card" data-tilt>
          <div class="card-image-container">
            <img
              src="@/assets/images/eternal-villas.png"
              alt="Eternal Villas Port Harcourt"
              class="card-image"
              @error="handleImageError"
            />
            <div class="card-overlay">
              <h3>Eternal Villas</h3>
              <p>Seaside Estate Series in Port Harcourt</p>
              <div class="project-meta">
                <span><i class="fas fa-bed"></i> 3-5 Beds</span>
                <span><i class="fas fa-dollar-sign"></i> ₦300M+</span>
              </div>
            </div>
          </div>
        </div>
        <div class="project-card" data-tilt>
          <div class="card-image-container">
            <img
              src="@/assets/images/summit-lofts.png"
              alt="Summit Lofts Kano"
              class="card-image"
              @error="handleImageError"
            />
            <div class="card-overlay">
              <h3>Summit Lofts</h3>
              <p>Mountain Modern Retreats in Kano</p>
              <div class="project-meta">
                <span><i class="fas fa-bed"></i> 4 Beds</span>
                <span><i class="fas fa-dollar-sign"></i> ₦400M+</span>
              </div>
            </div>
          </div>
        </div>
        <div class="project-card" data-tilt>
          <div class="card-image-container">
            <img
              src="@/assets/images/enugu-estates.png"
              alt="Enugu Estates"
              class="card-image"
              @error="handleImageError"
            />
            <div class="card-overlay">
              <h3>Enugu Estates</h3>
              <p>Contemporary Gated Communities in Enugu</p>
              <div class="project-meta">
                <span><i class="fas fa-bed"></i> 3-4 Beds</span>
                <span><i class="fas fa-dollar-sign"></i> ₦250M+</span>
              </div>
            </div>
          </div>
        </div>
        <div class="project-card" data-tilt>
          <div class="card-image-container">
            <img
              src="@/assets/images/calabar-retreats.png"
              alt="Calabar Retreats"
              class="card-image"
              @error="handleImageError"
            />
            <div class="card-overlay">
              <h3>Calabar Retreats</h3>
              <p>Tropical Eco-Friendly Homes in Calabar</p>
              <div class="project-meta">
                <span><i class="fas fa-bed"></i> 4-5 Beds</span>
                <span><i class="fas fa-dollar-sign"></i> ₦350M+</span>
              </div>
            </div>
          </div>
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
  event.target.src = "https://via.placeholder.com/1000x600?text=Project+Image";
};

onMounted(() => {
  // Assuming VanillaTilt library is available via CDN or npm
  if (typeof VanillaTilt !== "undefined") {
    VanillaTilt.init(document.querySelectorAll("[data-tilt]"), {
      max: 15,
      speed: 400,
      glare: true,
      "max-glare": 0.3,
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

.projects-hero {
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

.projects-grid-section {
  padding: 6rem 0;
  background-color: var(--lp-c-accent-lightgray);
}

.projects-content-wrapper {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 2rem;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 2.5rem;
}

.project-card {
  position: relative;
  height: 450px;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: var(--lp-shadow);
  cursor: pointer;
  transition: var(--lp-transition);
  opacity: 0;
  transform: translateY(50px);
  animation: slideInUp 0.8s ease forwards;
}

.project-card:nth-child(1) {
  animation-delay: 0.1s;
}
.project-card:nth-child(2) {
  animation-delay: 0.2s;
}
.project-card:nth-child(3) {
  animation-delay: 0.3s;
}
.project-card:nth-child(4) {
  animation-delay: 0.4s;
}
.project-card:nth-child(5) {
  animation-delay: 0.5s;
}
.project-card:nth-child(6) {
  animation-delay: 0.6s;
}

.project-card:hover {
  transform: translateY(-10px) scale(1.02);
  box-shadow: 0 20px 40px rgba(56, 182, 255, 0.2);
}

.card-image-container {
  width: 100%;
  height: 100%;
  position: relative;
}

.card-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: var(--lp-transition);
}

.project-card:hover .card-image {
  transform: scale(1.1);
}

.card-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: linear-gradient(transparent, rgba(0, 0, 0, 0.85));
  color: var(--lp-c-white);
  padding: 2rem 1.5rem 1.5rem;
  transform: translateY(0);
  transition: var(--lp-transition);
}

.card-overlay h3 {
  font-family: "Playfair Display", serif;
  margin: 0 0 0.5rem;
  font-size: 1.6rem;
  font-weight: 700;
}

.card-overlay p {
  margin: 0 0 1rem;
  font-family: "Inter", sans-serif;
  opacity: 0.9;
  font-size: 1rem;
  line-height: 1.5;
}

.project-meta {
  display: flex;
  gap: 1rem;
  font-size: 0.9rem;
  opacity: 0.8;
}

.project-meta span {
  display: flex;
  align-items: center;
  gap: 0.25rem;
}

.project-meta i {
  font-size: 0.8rem;
  color: var(--lp-c-accent-gold);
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
    grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
    gap: 2rem;
  }

  .hero-title {
    font-size: 3.5rem;
  }

  .hero-subtitle {
    font-size: 1.3rem;
  }

  .project-card {
    height: 400px;
  }
}

@media (max-width: 768px) {
  .projects-content-wrapper {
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

  .project-card {
    height: 350px;
  }

  .card-overlay {
    padding: 1.5rem 1rem 1rem;
  }

  .card-overlay h3 {
    font-size: 1.4rem;
  }

  .projects-grid-section {
    padding: 4rem 0;
  }
}

@media (min-width: 1920px) {
  .hero-title {
    font-size: 5.5rem;
  }

  .hero-subtitle {
    font-size: 1.8rem;
  }

  .projects-content-wrapper {
    padding: 0 4rem;
  }

  .grid {
    grid-template-columns: repeat(3, 1fr);
    gap: 3rem;
  }

  .project-card {
    height: 500px;
  }

  .card-overlay h3 {
    font-size: 1.8rem;
  }
}
</style>
