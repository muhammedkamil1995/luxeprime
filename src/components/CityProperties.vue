<template>
  <section class="city-properties">
    <div class="content-wrapper">
      <div class="header-section">
        <div class="header-text">
          <h2>Homes In Our Cities</h2>
          <p class="description">
            Explore luxury listings in Nigeria's vibrant cities with Luxeprime Homes.
          </p>
        </div>
        <a href="#" class="see-all-link">SEE ALL PROPERTIES <span>→</span></a>
      </div>
      <div class="city-cards-container">
        <div v-for="(city, index) in cities" :key="index" class="city-card">
          <img :src="city.image" :alt="city.name" class="city-image" />
          <div class="card-info">
            <h3>{{ city.name }}</h3>
            <p>{{ city.properties }} homes</p>
          </div>
        </div>
      </div>
      <div class="pagination">
        <button class="arrow-btn">←</button>
        <button class="arrow-btn">→</button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from "vue";

const cities = ref([
  {
    name: "Abuja",
    properties: 18,
    image: new URL("@/assets/images/abuja.png", import.meta.url).href,
  },
  {
    name: "Port Harcourt",
    properties: 15,
    image: new URL("@/assets/images/portharcourt.png", import.meta.url).href,
  },
  {
    name: "Kano",
    properties: 10,
    image: new URL("@/assets/images/kano.png", import.meta.url).href,
  },
  {
    name: "Lagos",
    properties: 12,
    image: new URL("@/assets/images/ibadan.png", import.meta.url).href,
  },
]);
</script>

<style scoped>
:root {
  --lp-c-white: #ffffff;
  --lp-c-black: #1a1a1a;
  --lp-c-primary: #4a90e2; /* Softer Sky Blue for luxury */
  --lp-c-secondary: #2a2a72; /* Deep Indigo for depth */
  --lp-c-accent-cyan: #a3d8f4; /* Light Cyan for hover effects */
  --lp-c-accent-coral: #ff6f61; /* Vibrant Coral for warmth */
  --lp-c-accent-lightgray: #f8fafc; /* Softer light gray for background */
  --lp-c-accent-darkgray: #2d3748; /* Darker gray for text */
  --lp-c-accent-gold: #e8b923; /* Gold for premium accents */
  --lp-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
  --lp-transition: all 0.3s ease-in-out;
}

.city-properties {
  padding: 80px 0;
  background: linear-gradient(135deg, var(--lp-c-accent-lightgray) 0%, #e6f0fa 100%);
  font-family: "Poppins", sans-serif; /* Modern, elegant font */
  color: var(--lp-c-accent-darkgray);
  position: relative;
  overflow: hidden;
}

.content-wrapper {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 24px;
}

.header-section {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 40px;
  position: relative;
  z-index: 2;
}

.header-text h2 {
  font-size: 3rem;
  font-weight: 700;
  color: var(--lp-c-secondary);
  background: linear-gradient(to right, var(--lp-c-primary), var(--lp-c-accent-gold));
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  letter-spacing: -0.02em;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.header-text .description {
  font-size: 1.1rem;
  color: var(--lp-c-accent-darkgray);
  line-height: 1.8;
  max-width: 600px;
  margin-top: 8px;
  font-weight: 300;
}

.see-all-link {
  color: var(--lp-c-primary);
  text-decoration: none;
  font-weight: 600;
  font-size: 1.1rem;
  display: flex;
  align-items: center;
  padding: 10px 20px;
  border: 2px solid var(--lp-c-primary);
  border-radius: 50px;
  transition: var(--lp-transition);
  background: var(--lp-c-white);
  box-shadow: var(--lp-shadow);
}

.see-all-link:hover {
  background: var(--lp-c-primary);
  color: var(--lp-c-white);
  transform: translateY(-2px);
}

.see-all-link span {
  font-size: 1.2rem;
  margin-left: 8px;
}

.city-cards-container {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 30px;
  position: relative;
  z-index: 1;
}

.city-card {
  background: var(--lp-c-white);
  border-radius: 20px;
  overflow: hidden;
  box-shadow: var(--lp-shadow);
  transition: var(--lp-transition);
  position: relative;
  transform: perspective(1000px) rotateY(0deg);
}

.city-card:hover {
  transform: perspective(1000px) rotateY(2deg) translateY(-10px);
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.2);
}

.image-wrapper {
  position: relative;
  overflow: hidden;
}

.city-image {
  width: 100%;
  height: 280px;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.city-card:hover .city-image {
  transform: scale(1.1) rotate(1deg);
}

.image-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(to bottom, rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.5));
  opacity: 0.3;
  transition: opacity 0.3s ease;
}

.city-card:hover .image-overlay {
  opacity: 0.5;
}

.card-info {
  padding: 24px;
  text-align: center;
}

.card-info h3 {
  font-size: 1.5rem;
  font-weight: 600;
  color: var(--lp-c-primary);
  margin-bottom: 8px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.card-info p {
  font-size: 1rem;
  color: var(--lp-c-accent-darkgray);
  font-weight: 400;
}

.pagination {
  display: flex;
  justify-content: center;
  margin-top: 50px;
  gap: 20px;
}

.arrow-btn {
  background: var(--lp-c-white);
  border: 2px solid var(--lp-c-primary);
  color: var(--lp-c-primary);
  font-size: 1.8rem;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: var(--lp-transition);
  box-shadow: var(--lp-shadow);
}

.arrow-btn:hover:not(:disabled) {
  background: var(--lp-c-primary);
  color: var(--lp-c-white);
  transform: scale(1.1);
}

.arrow-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* Responsive adjustments */
@media (max-width: 1024px) {
  .city-cards-container {
    grid-template-columns: repeat(2, 1fr);
  }
  .header-text h2 {
    font-size: 2.5rem;
  }
}

@media (max-width: 768px) {
  .header-section {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }
  .header-text {
    margin-bottom: 20px;
  }
  .header-text h2 {
    font-size: 2rem;
  }
  .header-text .description {
    font-size: 1rem;
  }
  .see-all-link {
    margin-top: 15px;
  }
  .city-cards-container {
    grid-template-columns: 1fr;
  }
  .city-image {
    height: 250px;
  }
  .pagination {
    gap: 15px;
  }
  .arrow-btn {
    width: 45px;
    height: 45px;
    font-size: 1.5rem;
  }
}
</style>
