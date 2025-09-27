<template>
  <HeaderNav />
  <section class="about-hero">
    <div class="background-image-wrapper">
      <img
        src="@/assets/images/about-hero.png"
        alt="About Luxeprime Hero"
        class="hero-bg"
        @error="handleImageError"
      />
      <div class="overlay"></div>
    </div>
    <div class="hero-content">
      <h1 class="hero-title">About Luxeprime Homes</h1>
      <p class="hero-subtitle">Crafting Dreams into Timeless Residences</p>
    </div>
  </section>

  <section class="about-story">
    <div class="story-content-wrapper">
      <div class="story-text">
        <h2>Our Journey</h2>
        <p>
          Founded in 2010, Luxeprime Homes has been at the forefront of luxury real
          estate, blending innovative design with unparalleled craftsmanship. Our passion
          for creating spaces that inspire and elevate lifestyles drives every project we
          undertake.
        </p>
        <p>
          With a team of visionary architects and dedicated builders, we transform visions
          into reality, ensuring every detail reflects elegance and sophistication.
        </p>
      </div>
      <div class="story-image">
        <img
          src="@/assets/images/about-story.png"
          alt="Luxeprime Team Journey"
          class="story-img"
          @error="handleImageError"
        />
      </div>
    </div>
  </section>

  <section class="team-section">
    <div class="team-content-wrapper">
      <h2 class="section-title">Meet Our Team</h2>
      <div class="team-grid">
        <div class="team-card">
          <div class="card-image-wrapper">
            <img
              src="@/assets/images/team1.png"
              alt="John Doe - Founder & CEO"
              class="team-image"
              @error="handleTeamImageError"
            />
            <div class="image-overlay">
              <svg
                class="team-icon"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"
                />
              </svg>
            </div>
          </div>
          <div class="card-content">
            <h3>Ogele Mariam</h3>
            <p>Founder & CEO</p>
            <div class="team-social">
              <a href="#" aria-label="LinkedIn">
                <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
                  />
                </svg>
              </a>
              <a href="#" aria-label="Twitter">
                <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.213c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"
                  />
                </svg>
              </a>
            </div>
          </div>
        </div>
        <div class="team-card">
          <div class="card-image-wrapper">
            <img
              src="@/assets/images/team2.png"
              alt="Jane Smith - Lead Architect"
              class="team-image"
              @error="handleTeamImageError"
            />
            <div class="image-overlay">
              <svg
                class="team-icon"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"
                />
              </svg>
            </div>
          </div>
          <div class="card-content">
            <h3>Muhammed Kamil</h3>
            <p>Lead Architect</p>
            <div class="team-social">
              <a href="#" aria-label="LinkedIn">
                <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
                  />
                </svg>
              </a>
              <a href="#" aria-label="Twitter">
                <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.213c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"
                  />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="stats-section">
    <div class="stats-content-wrapper">
      <div class="stats-grid">
        <div class="stat-item">
          <svg class="stat-icon" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M2 62h60V2H2v60zm4-56h52v52H6V6z"
              fill="none"
              stroke="#e8b923"
              stroke-width="3"
            />
            <path d="M20 20h24v24H20z" fill="none" stroke="#e8b923" stroke-width="3" />
          </svg>
          <span class="stat-number">500+</span>
          <p>Projects Completed</p>
        </div>
        <div class="stat-item">
          <svg class="stat-icon" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M32 2L2 32h12v30h40V32h12z"
              fill="none"
              stroke="#e8b923"
              stroke-width="3"
            />
            <path d="M18 18h28v28H18z" fill="none" stroke="#e8b923" stroke-width="3" />
            <circle cx="32" cy="32" r="8" fill="none" stroke="#e8b923" stroke-width="3" />
          </svg>
          <span class="stat-number">98%</span>
          <p>Client Satisfaction</p>
        </div>
        <div class="stat-item">
          <svg class="stat-icon" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M32 2v60M2 32h60"
              stroke="#e8b923"
              stroke-width="3"
              stroke-linecap="round"
            />
            <circle
              cx="32"
              cy="32"
              r="20"
              fill="none"
              stroke="#e8b923"
              stroke-width="3"
            />
            <circle cx="32" cy="32" r="8" fill="#e8b923" />
          </svg>
          <span class="stat-number">15+</span>
          <p>Years Experience</p>
        </div>
      </div>
    </div>
  </section>
  <FooterSection />
</template>

<script setup>
import HeaderNav from "@/components/HeaderNav.vue";
import FooterSection from "@/components/FooterSection.vue";
import { onMounted } from "vue";

// Handle image loading errors
const handleImageError = (event) => {
  console.error("Image failed to load:", event.target.src);
  event.target.src =
    "https://via.placeholder.com/800x600/38b6ff/ffffff?text=Luxeprime+Homes";
};

// Handle team image loading errors
const handleTeamImageError = (event) => {
  console.error("Team image failed to load:", event.target.src);
  event.target.src = "https://via.placeholder.com/300x400/38b6ff/ffffff?text=Team+Member";
};

onMounted(() => {
  // Assuming VanillaTilt library is installed via CDN or npm
  if (typeof VanillaTilt !== "undefined") {
    VanillaTilt.init(document.querySelectorAll(".team-card"), {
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

.about-hero {
  position: relative;
  height: 100vh;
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
  background: linear-gradient(135deg, rgba(56, 182, 255, 0.2), rgba(29, 78, 216, 0.3));
  z-index: 1;
}

.hero-content {
  position: relative;
  z-index: 2;
  max-width: 800px;
  padding: 0 2rem;
  opacity: 0;
  transform: translateY(30px);
  animation: fadeInUp 1s ease forwards;
}

.hero-title {
  font-family: "Playfair Display", serif;
  font-size: 4rem;
  font-weight: 700;
  margin: 0 0 1rem;
  line-height: 1.2;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.5);
}

.hero-subtitle {
  font-size: 1.5rem;
  font-weight: 400;
  margin: 0;
  opacity: 0.9;
  animation: fadeInUp 1s ease 0.3s both;
}

@keyframes fadeInUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.about-story {
  padding: 6rem 0;
  background-color: var(--lp-c-accent-lightgray);
}

.story-content-wrapper {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 2rem;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;
}

.story-text h2 {
  font-family: "Playfair Display", serif;
  font-size: 2.5rem;
  color: var(--lp-c-accent-darkgray);
  margin-bottom: 1.5rem;
  font-weight: 700;
}

.story-text p {
  font-size: 1.1rem;
  color: var(--lp-c-accent-darkgray);
  line-height: 1.7;
  margin-bottom: 1rem;
  font-weight: 400;
}

.story-image {
  position: relative;
}

.story-img {
  width: 100%;
  height: 500px;
  object-fit: cover;
  border-radius: 20px;
  box-shadow: var(--lp-shadow);
  transition: var(--lp-transition);
}

.story-image:hover .story-img {
  transform: scale(1.02);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
}

.team-section {
  padding: 6rem 0;
  background-color: var(--lp-c-white);
}

.team-content-wrapper {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 2rem;
}

.section-title {
  text-align: center;
  font-family: "Playfair Display", serif;
  font-size: 2.5rem;
  color: var(--lp-c-accent-darkgray);
  margin-bottom: 3rem;
  font-weight: 700;
}

.team-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 3rem;
  max-width: 800px;
  margin: 0 auto;
}

.team-card {
  background: var(--lp-c-white);
  border-radius: 20px;
  overflow: hidden;
  box-shadow: var(--lp-shadow);
  transition: var(--lp-transition);
  cursor: pointer;
  position: relative;
}

.team-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
}

.card-image-wrapper {
  overflow: hidden;
  height: 400px;
  position: relative;
}

.team-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: var(--lp-transition);
}

.team-card:hover .team-image {
  transform: scale(1.05);
}

.image-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(to bottom, transparent 60%, rgba(56, 182, 255, 0.7));
  display: flex;
  align-items: flex-end;
  justify-content: center;
  padding-bottom: 2rem;
  opacity: 0;
  transition: var(--lp-transition);
}

.team-card:hover .image-overlay {
  opacity: 1;
}

.team-icon {
  width: 40px;
  height: 40px;
  fill: var(--lp-c-white);
  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.3));
}

.card-content {
  padding: 2rem;
  text-align: center;
  position: relative;
}

.card-content h3 {
  font-family: "Playfair Display", serif;
  color: var(--lp-c-accent-darkgray);
  margin: 0 0 0.5rem;
  font-weight: 700;
  font-size: 1.5rem;
}

.card-content p {
  color: var(--lp-c-primary);
  margin: 0 0 1.5rem;
  font-weight: 500;
  font-size: 1.1rem;
}

.team-social {
  display: flex;
  justify-content: center;
  gap: 1rem;
}

.team-social a {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: var(--lp-c-primary);
  transition: var(--lp-transition);
}

.team-social a:hover {
  background: var(--lp-c-secondary);
  transform: translateY(-3px);
}

.team-social svg {
  width: 18px;
  height: 18px;
  fill: var(--lp-c-white);
}

.stats-section {
  padding: 4rem 0;
  background-color: var(--lp-c-accent-lightgray);
  color: var(--lp-c-accent-darkgray);
}

.stats-content-wrapper {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 2rem;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 2rem;
  text-align: center;
}

.stat-item {
  opacity: 0;
  transform: translateY(20px);
  animation: fadeInUp 0.8s ease forwards;
  background: var(--lp-c-white);
  padding: 2rem;
  border-radius: 15px;
  box-shadow: var(--lp-shadow);
}

.stat-item:nth-child(1) {
  animation-delay: 0.1s;
}
.stat-item:nth-child(2) {
  animation-delay: 0.2s;
}
.stat-item:nth-child(3) {
  animation-delay: 0.3s;
}

.stat-icon {
  width: 64px;
  height: 64px;
  margin: 0 auto 1rem;
  display: block;
  opacity: 0.8;
  transition: var(--lp-transition);
}

.stat-item:hover .stat-icon {
  opacity: 1;
  transform: scale(1.1);
}

.stat-number {
  font-family: "Playfair Display", serif;
  font-size: 3rem;
  font-weight: 700;
  color: var(--lp-c-accent-gold);
  display: block;
  margin-bottom: 0.5rem;
}

.stat-item p {
  font-family: "Inter", sans-serif;
  font-size: 1rem;
  margin: 0;
  opacity: 0.9;
  font-weight: 400;
}

/* Responsive */
@media (max-width: 1024px) {
  .story-content-wrapper {
    grid-template-columns: 1fr;
    gap: 2rem;
    text-align: center;
  }

  .story-img {
    height: 400px;
  }

  .team-grid {
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 2rem;
  }
}

@media (max-width: 768px) {
  .story-content-wrapper,
  .team-content-wrapper,
  .stats-content-wrapper {
    padding: 0 1.5rem;
  }

  .hero-title {
    font-size: 2.5rem;
  }

  .hero-subtitle {
    font-size: 1.2rem;
  }

  .section-title {
    font-size: 2rem;
  }

  .story-text h2 {
    font-size: 2rem;
  }

  .story-img {
    height: 300px;
  }

  .stats-grid {
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: 1rem;
  }

  .stat-number {
    font-size: 2.5rem;
  }

  .team-grid {
    grid-template-columns: 1fr;
    max-width: 400px;
  }

  .card-image-wrapper {
    height: 350px;
  }

  .about-story,
  .team-section {
    padding: 3rem 0;
  }

  .stats-section {
    padding: 2rem 0;
  }

  .stat-item {
    padding: 1.5rem;
  }

  .stat-icon {
    width: 48px;
    height: 48px;
  }
}

@media (min-width: 1920px) {
  .hero-title {
    font-size: 5rem;
  }

  .hero-subtitle {
    font-size: 1.8rem;
  }

  .story-content-wrapper,
  .team-content-wrapper,
  .stats-content-wrapper {
    padding: 0 4rem;
  }

  .story-img {
    height: 600px;
  }

  .section-title,
  .story-text h2 {
    font-size: 3rem;
  }

  .stat-number {
    font-size: 4rem;
  }

  .team-grid {
    max-width: 1000px;
  }

  .card-image-wrapper {
    height: 450px;
  }
}
</style>
