<template>
  <section class="expertise-section" data-aos="fade-up">
    <div class="container">
      <div class="expertise-content">
        <div class="text-column">
          <h2 class="section-title">What Sets Luxeprime Expertise Apart</h2>
          <p class="section-description">
            At Luxeprime Homes, our expertise transforms your living experience with
            tailored solutions and unmatched knowledge.
          </p>
          <div class="expertise-cards">
            <div class="expertise-card" data-aos="fade-right" data-aos-delay="100">
              <HomeIcon class="card-icon" />
              <h3 class="card-title">Buy A New Home</h3>
              <p class="card-text">
                Discover properties designed for your dream lifestyle with expert
                guidance.
              </p>
            </div>
            <div class="expertise-card" data-aos="fade-right" data-aos-delay="200">
              <KeyIcon class="card-icon" />
              <h3 class="card-title">Rent A Home</h3>
              <p class="card-text">
                Flexible rental options with premium living spaces tailored to your needs.
              </p>
            </div>
          </div>
          <router-link to="/contact" class="cta-btn"
            >Learn More <span>→</span></router-link
          >
        </div>
        <div class="image-column" data-aos="zoom-in" data-aos-delay="300">
          <img
            src="@/assets/images/luxeprime-expertise.png"
            alt="Luxeprime expertise in action"
            class="expertise-image"
            loading="lazy"
            @error="handleImageError"
          />
          <div class="floating-labels">
            <span class="floating-label">Proven Expertise</span>
            <span class="floating-label">Custom Solutions</span>
            <span class="floating-label">Local Area Knowledge</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { Home as HomeIcon, Key as KeyIcon } from "lucide-vue-next";

const handleImageError = (event) => {
  console.error("Image failed to load:", event.target.src);
  event.target.src = "https://via.placeholder.com/800x600?text=Luxeprime+Expertise";
};
</script>

<style scoped>
@import url("https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600&family=Playfair+Display:wght@600;700&display=swap");

:root {
  --lp-c-white: #ffffff;
  --lp-c-primary: #38b6ff; /* Sky Blue */
  --lp-c-secondary: #2a2a72; /* Deep Indigo */
  --lp-c-accent-cyan: #a3d8f4; /* Light Cyan */
  --lp-c-accent-coral: #ff6f61; /* Vibrant Coral */
  --lp-c-accent-lightgray: #f8fafc; /* Soft Light Gray */
  --lp-c-accent-darkgray: #2d3748; /* Dark Gray */
  --lp-c-accent-gold: #e8b923; /* Gold */
  --lp-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
  --lp-transition: all 0.3s ease-in-out;
}

.expertise-section {
  background: linear-gradient(135deg, var(--lp-c-accent-lightgray), #e6f0fa);
  padding: 6rem 0;
  position: relative;
  overflow: hidden;
}

.container {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 2rem;
  display: flex;
  justify-content: center;
  width: 100%;
  box-sizing: border-box;
}

.expertise-content {
  display: flex;
  gap: 4rem;
  max-width: 1200px;
}

.text-column {
  flex: 1;
  padding: 2rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.section-title {
  font-family: "Playfair Display", serif;
  font-size: clamp(2.5rem, 6vw, 3.5rem);
  font-weight: 700;
  color: var(--lp-c-primary);
  margin-bottom: 1.5rem;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.section-description {
  font-family: "Poppins", sans-serif;
  font-size: clamp(1rem, 2vw, 1.2rem);
  color: var(--lp-c-accent-darkgray);
  line-height: 1.8;
  margin-bottom: 2rem;
  max-width: 400px;
}

.expertise-cards {
  display: flex;
  gap: 1.5rem;
  margin-bottom: 2.5rem;
}

.expertise-card {
  background: var(--lp-c-white);
  padding: 1.5rem;
  border-radius: 15px;
  box-shadow: var(--lp-shadow);
  width: 100%;
  transition: var(--lp-transition);
  transform: perspective(1000px) rotateY(0deg);
}

.expertise-card:hover {
  transform: perspective(1000px) rotateY(2deg);
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.2);
}

.card-icon {
  width: 30px;
  height: 30px;
  color: var(--lp-c-accent-gold);
  margin-bottom: 1rem;
}

.card-title {
  font-family: "Poppins", sans-serif;
  font-size: 1.2rem;
  font-weight: 600;
  color: var(--lp-c-secondary);
  margin-bottom: 0.5rem;
}

.card-text {
  font-family: "Poppins", sans-serif;
  font-size: 0.9rem;
  color: var(--lp-c-accent-darkgray);
  line-height: 1.6;
}

.cta-btn {
  align-self: flex-start;
  padding: 12px 24px;
  background: var(--lp-c-primary);
  color: var(--lp-c-white);
  font-family: "Poppins", sans-serif;
  font-size: 1rem;
  font-weight: 600;
  text-decoration: none;
  border-radius: 50px;
  transition: var(--lp-transition);
  display: inline-flex;
  align-items: center;
  box-shadow: var(--lp-shadow);
}

.cta-btn:hover {
  background: var(--lp-c-accent-coral);
  transform: translateY(-3px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
}

.cta-btn span {
  font-size: 1.2rem;
  margin-left: 8px;
}

.image-column {
  flex: 1;
  position: relative;
  min-height: 400px;
  width: 100%;
}

.expertise-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 15px;
  box-shadow: var(--lp-shadow);
  transition: transform 0.5s ease;
}

.image-column:hover .expertise-image {
  transform: scale(1.05);
}

.floating-labels {
  position: absolute;
  top: 10%;
  left: 10%;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.floating-label {
  background: rgba(255, 255, 255, 0.9);
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-family: "Poppins", sans-serif;
  font-size: 0.9rem;
  color: var(--lp-c-accent-darkgray);
  box-shadow: var(--lp-shadow);
  animation: float 3s ease-in-out infinite;
}

@keyframes float {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
}

/* Responsive */
@media (max-width: 1024px) {
  .expertise-content {
    flex-direction: column;
  }
  .expertise-cards {
    flex-direction: column;
  }
  .image-column {
    min-height: 300px;
  }
}

@media (max-width: 768px) {
  .expertise-section {
    padding: 1rem 0;
    overflow-x: hidden;
  }
  .container {
    padding: 0 0.5rem;
    width: 100%;
    max-width: 100%;
    box-sizing: border-box;
    margin: 0;
  }
  .expertise-content {
    flex-direction: column;
    gap: 1.5rem;
    width: 100%;
    max-width: 100%;
    margin: 0 auto;
  }
  .text-column {
    padding: 1rem;
    width: 100%;
    box-sizing: border-box;
    text-align: center;
  }
  .section-title {
    font-size: clamp(1.5rem, 5vw, 2rem);
    margin-bottom: 1rem;
    padding: 0 1rem;
  }
  .section-description {
    font-size: clamp(0.85rem, 3vw, 0.95rem);
    line-height: 1.5;
    max-width: 100%;
    margin: 0 auto 1.5rem;
    padding: 0 1rem;
  }
  .expertise-cards {
    flex-direction: column;
    gap: 1rem;
    width: 100%;
    margin: 0 auto;
  }
  .expertise-card {
    padding: 1rem;
    border-radius: 10px;
    width: 100%;
    max-width: 100%;
    box-sizing: border-box;
    margin: 0 auto;
  }
  .card-icon {
    width: 24px;
    height: 24px;
    margin-bottom: 0.8rem;
  }
  .card-title {
    font-size: clamp(1rem, 3vw, 1.1rem);
    margin-bottom: 0.5rem;
  }
  .card-text {
    font-size: clamp(0.8rem, 2.5vw, 0.9rem);
    line-height: 1.4;
  }
  .cta-btn {
    padding: 8px 16px;
    font-size: 0.9rem;
    margin: 0 auto;
    display: block;
    text-align: center;
  }
  .cta-btn span {
    font-size: 1rem;
    margin-left: 6px;
  }
  .image-column {
    min-height: 200px;
    width: 100%;
    max-width: 100%;
    margin: 0 auto;
  }
  .expertise-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 10px;
    display: block;
  }
  .floating-labels {
    position: absolute;
    top: 5%;
    left: 50%;
    transform: translateX(-50%);
    flex-direction: row;
    flex-wrap: wrap;
    gap: 0.5rem;
    width: 90%;
    justify-content: center;
    align-items: center;
  }
  .floating-label {
    font-size: clamp(0.7rem, 2.5vw, 0.8rem);
    padding: 0.3rem 0.8rem;
    border-radius: 15px;
    margin: 0 0.3rem;
    animation: float 2.5s ease-in-out infinite;
  }
}
</style>
