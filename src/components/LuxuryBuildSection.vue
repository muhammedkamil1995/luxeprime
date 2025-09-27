<!-- LuxuryShowcaseSection.vue -->
<template>
  <section class="luxury-showcase-section" data-aos="fade-up">
    <div class="container">
      <div class="showcase-content">
        <div class="image-column" data-aos="zoom-in" data-aos-delay="200">
          <div class="image-container">
            <img
              src="@/assets/images/luxury-interior.png"
              alt="Luxury Interior"
              class="showcase-image"
              loading="lazy"
              @error="handleImageError"
            />
            <div class="rating-overlay">
              <div class="rating-value">4.8</div>
              <div class="rating-stars">★★★★★</div>
            </div>
            <div class="stats-overlay">
              <div class="stat-item">
                <span class="stat-number">250+</span>
                <span class="stat-label">Properties for Sale</span>
              </div>
              <div class="stat-item">
                <span class="stat-number">550+</span>
                <span class="stat-label">Apartments for Rent</span>
              </div>
            </div>
          </div>
        </div>
        <div class="text-column">
          <h2 class="section-title">Luxury Showcase</h2>
          <p class="section-description">
            Discover our exquisite collection of luxury residences, crafted with unmatched
            elegance and precision. Stay informed with insights on market trends and
            investment potential.
          </p>
          <router-link to="/luxury-showcase" class="cta-btn">
            Explore Now <span>→</span>
          </router-link>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from "vue";

const handleImageError = (event) => {
  console.error("Image failed to load:", event.target.src);
  event.target.src = "https://via.placeholder.com/600x400?text=Luxury+Interior";
};
</script>

<style scoped>
@import url("https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600&family=Playfair+Display:wght@600;700&display=swap");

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

.luxury-showcase-section {
  background: var(--lp-c-white); /* Plain white background */
  padding: 6rem 0;
  position: relative;
  overflow: hidden;
}

.container {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 2rem;
  width: 100%;
  box-sizing: border-box;
}

.showcase-content {
  display: flex;
  gap: 6rem; /* Increased gap for more space between image and text on desktop */
  max-width: 1200px;
  margin: 0 auto;
  flex-direction: row-reverse; /* Text on right, image on left */
}

.text-column {
  flex: 1;
  padding: 0.5rem 2rem 2rem; /* Added right padding for desktop */
  display: flex;
  flex-direction: column;
  justify-content: flex-start; /* Align text to the top */
  align-items: flex-start; /* Ensure text starts from the left */
}

.section-title {
  font-family: "Playfair Display", serif;
  font-size: clamp(2.5rem, 6vw, 3.5rem);
  font-weight: 700;
  background: linear-gradient(to right, var(--lp-c-primary), var(--lp-c-accent-gold));
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  text-shadow: 0 3px 6px rgba(0, 0, 0, 0.1);
  margin-bottom: 1.5rem;
  letter-spacing: -0.02em;
}

.section-description {
  font-family: "Poppins", sans-serif;
  font-size: clamp(1rem, 2vw, 1.2rem);
  color: var(--lp-c-accent-darkgray);
  line-height: 1.8;
  margin-bottom: 2.5rem;
  max-width: 500px;
}

.image-column {
  flex: 1;
  min-height: 300px;
  position: relative;
  width: 100%;
}

.image-container {
  width: 100%;
  height: 100%;
  background: var(--lp-c-white);
  border-radius: 15px;
  box-shadow: var(--lp-shadow);
  overflow: hidden;
  transform: perspective(1000px) rotateY(0deg);
  transition: var(--lp-transition);
}

.image-column:hover .image-container {
  transform: perspective(1000px) rotateY(2deg);
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.2);
}

.showcase-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 15px;
}

.rating-overlay {
  position: absolute;
  top: 1rem;
  left: 1rem;
  background: rgba(255, 255, 255, 0.9);
  padding: 0.5rem 1rem;
  border-radius: 10px;
  box-shadow: var(--lp-shadow);
  text-align: center;
  z-index: 1;
}

.rating-value {
  font-family: "Poppins", sans-serif;
  font-size: 1.5rem;
  font-weight: 600;
  color: var(--lp-c-accent-darkgray);
  margin-bottom: 0.2rem;
}

.rating-stars {
  font-size: 1rem;
  color: #ffd700; /* Gold color for stars */
}

.stats-overlay {
  position: absolute;
  bottom: 1rem;
  left: 1rem;
  display: flex;
  gap: 1rem;
}

.stat-item {
  background: rgba(255, 255, 255, 0.9);
  padding: 0.5rem 1rem;
  border-radius: 10px;
  box-shadow: var(--lp-shadow);
  text-align: center;
}

.stat-number {
  font-family: "Poppins", sans-serif;
  font-size: 1.2rem;
  font-weight: 600;
  color: var(--lp-c-accent-darkgray);
  display: block;
}

.stat-label {
  font-family: "Poppins", sans-serif;
  font-size: 0.8rem;
  color: var(--lp-c-accent-teal); /* Adjusted to teal for contrast */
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

/* Responsive */
@media (max-width: 1024px) {
  .showcase-content {
    flex-direction: column;
  }
  .image-container {
    height: 250px; /* Fallback height for stacked layout */
  }
  .text-column {
    padding: 0.5rem 1rem 1rem; /* Reset padding for non-desktop */
  }
}

@media (max-width: 768px) {
  .luxury-showcase-section {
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
  .showcase-content {
    flex-direction: column;
    gap: 1.5rem;
    width: 100%;
    max-width: 100%;
    margin: 0 auto;
  }
  .text-column {
    padding: 0.5rem 1rem 1rem; /* Reduced padding for mobile */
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
    font-size: clamp(0.85rem, 2.5vw, 0.95rem);
    line-height: 1.5;
    max-width: 100%;
    margin: 0 auto 1.5rem;
    padding: 0 1rem;
  }
  .image-column {
    min-height: 200px;
    width: 100%;
    max-width: 100%;
    margin: 0 auto;
  }
  .image-container {
    height: 200px;
    width: 100%;
    border-radius: 10px;
    box-sizing: border-box;
  }
  .rating-overlay {
    top: 0.5rem;
    left: 0.5rem;
    padding: 0.3rem 0.8rem;
  }
  .rating-value {
    font-size: 1.2rem;
  }
  .rating-stars {
    font-size: 0.8rem;
  }
  .stats-overlay {
    bottom: 0.5rem;
    left: 0.5rem;
    flex-direction: column;
    gap: 0.5rem;
  }
  .stat-item {
    padding: 0.3rem 0.8rem;
    width: 100%;
    text-align: center;
  }
  .stat-number {
    font-size: 1rem;
  }
  .stat-label {
    font-size: 0.7rem;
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
}
</style>
