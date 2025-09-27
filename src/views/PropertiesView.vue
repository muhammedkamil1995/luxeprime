<template>
  <HeaderNav />
  <section class="hero-section">
    <div class="background-image-wrapper">
      <img
        src="@/assets/images/hero-house.png"
        alt="Luxury Home Hero"
        class="hero-bg"
        @error="handleImageError"
      />
      <div class="overlay"></div>
    </div>
    <div class="hero-content">
      <h1>Find A House<br />That Suits you</h1>
      <p>
        Want to find a home? We are ready to help you Find<br />
        one that suits your lifestyle and needs
      </p>
      <div class="stats-bar">
        <div class="stat-item">
          <span>1200+</span>
          <p>Listed Properties</p>
        </div>
        <div class="stat-item">
          <span>4500+</span>
          <p>Happy Customers</p>
        </div>
        <div class="stat-item">
          <span>100+</span>
          <p>Awards</p>
        </div>
      </div>
    </div>
  </section>

  <section class="search-bar-section">
    <div class="search-content-wrapper">
      <div class="search-bar-card">
        <h3>Search for available properties</h3>
        <div class="search-form">
          <div class="search-input-group">
            <label for="location">Location</label>
            <div class="input-wrapper">
              <input type="text" id="location" placeholder="Location" />
              <i class="fas fa-map-marker-alt"></i>
            </div>
          </div>
          <div class="search-input-group">
            <label for="property-type">Property Type</label>
            <div class="input-wrapper">
              <input type="text" id="property-type" placeholder="Property Type" />
              <i class="fas fa-home"></i>
            </div>
          </div>
          <div class="search-input-group">
            <label for="budget">Budget</label>
            <div class="input-wrapper">
              <input type="text" id="budget" placeholder="Budget" />
              <i class="fas fa-dollar-sign"></i>
            </div>
          </div>
          <button class="get-started-btn">Get Started</button>
        </div>
      </div>
    </div>
  </section>

  <section class="popular-homes-section">
    <div class="properties-content-wrapper">
      <div class="section-header">
        <h2>Our Popular Homes</h2>
        <a href="#" class="explore-all">Explore All →</a>
      </div>
      <div class="property-list">
        <div class="property-card">
          <img
            src="@/assets/images/banana-island.png"
            alt="Banana Island Property"
            class="property-image"
            @error="handleImageError"
          />
          <div class="card-content">
            <div class="property-location">
              <i class="fas fa-map-marker-alt"></i>
              <span>Banana Island, Lagos</span>
            </div>
            <div class="property-details">
              <span><i class="fas fa-bed"></i> 4 Beds</span>
              <span><i class="fas fa-arrows-alt"></i> 10x10m</span>
              <span><i class="fas fa-square"></i> 1600m</span>
            </div>
            <div class="card-footer">
              <button class="get-started-btn">Get Started</button>
              <span class="price">₦150,000,000</span>
            </div>
          </div>
        </div>

        <div class="property-card">
          <img
            src="@/assets/images/parkview-estate.png"
            alt="Parkview Estate Property"
            class="property-image"
            @error="handleImageError"
          />
          <div class="card-content">
            <div class="property-location">
              <i class="fas fa-map-marker-alt"></i>
              <span>Parkview Estate, Lagos</span>
            </div>
            <div class="property-details">
              <span><i class="fas fa-bed"></i> 5 Beds</span>
              <span><i class="fas fa-arrows-alt"></i> 10x10m</span>
              <span><i class="fas fa-square"></i> 1600m</span>
            </div>
            <div class="card-footer">
              <button class="get-started-btn">Get Started</button>
              <span class="price">₦200,000,000</span>
            </div>
          </div>
        </div>

        <div class="property-card">
          <img
            src="@/assets/images/eko-atlantic.png"
            alt="Eko Atlantic Property"
            class="property-image"
            @error="handleImageError"
          />
          <div class="card-content">
            <div class="property-location">
              <i class="fas fa-map-marker-alt"></i>
              <span>Eko Atlantic, Lagos</span>
            </div>
            <div class="property-details">
              <span><i class="fas fa-bed"></i> 3 Beds</span>
              <span><i class="fas fa-arrows-alt"></i> 10x10m</span>
              <span><i class="fas fa-square"></i> 1600m</span>
            </div>
            <div class="card-footer">
              <button class="get-started-btn">Get Started</button>
              <span class="price">₦500,000,000</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  <FooterSection />
</template>

<script setup>
import HeaderNav from "@/components/HeaderNav.vue";
import FooterSection from "@/components/FooterSection.vue";

// Handle image loading errors
const handleImageError = (event) => {
  console.error("Image failed to load:", event.target.src);
  event.target.src = "https://via.placeholder.com/800?text=Image+Not+Found";
};
</script>

<style scoped>
@import url("https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap");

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

.hero-section {
  position: relative;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  text-align: center;
  color: var(--lp-c-white);
  font-family: "Poppins", sans-serif;
  padding-top: 10rem;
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
  filter: brightness(0.8) contrast(1.1);
  transition: transform 0.5s ease;
}

.overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.3);
}

.hero-content {
  position: relative;
  z-index: 2;
  max-width: 800px;
  padding: 0 2rem;
  opacity: 0;
  transform: translateY(50px);
  animation: fadeInUp 0.6s ease forwards;
}

.hero-content h1 {
  font-size: 3.5rem;
  font-weight: 700;
  margin-bottom: 1rem;
  line-height: 1.2;
}

.hero-content p {
  font-size: 1.1rem;
  margin-bottom: 2rem;
  line-height: 1.5;
  font-weight: 400;
}

.stats-bar {
  display: flex;
  gap: 3rem;
  margin-top: 2rem;
  justify-content: center;
}

.stat-item span {
  font-size: 2rem;
  font-weight: bold;
  color: var(--lp-c-primary);
  display: block;
}

.stat-item p {
  font-size: 1rem;
  color: var(--lp-c-white);
  margin: 0;
}

.search-bar-section {
  position: relative;
  z-index: 10;
  margin-top: -15rem;
  display: flex;
  justify-content: center;
  width: 100%;
  padding-bottom: 4rem;
  background-color: transparent;
}

.search-content-wrapper {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 2rem;
  display: flex;
  justify-content: center;
  width: 100%;
}

.search-bar-card {
  background-color: var(--lp-c-white);
  padding: 2rem 3rem;
  border-radius: 15px;
  box-shadow: var(--lp-shadow);
  text-align: center;
  width: 100%;
  max-width: 800px;
}

.search-bar-card h3 {
  font-size: 1.5rem;
  color: var(--lp-c-accent-darkgray);
  margin-bottom: 1.5rem;
  font-weight: 600;
}

.search-form {
  display: flex;
  gap: 1.5rem;
  align-items: center;
  flex-wrap: wrap;
  justify-content: center;
}

.search-input-group {
  display: flex;
  flex-direction: column;
  position: relative;
  min-width: 200px;
  flex: 1;
  max-width: 250px;
}

.search-input-group label {
  font-size: 0.9rem;
  color: #666;
  text-align: left;
  margin-bottom: 0.5rem;
  font-weight: 500;
}

.input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}

.input-wrapper input {
  padding: 0.75rem 3rem 0.75rem 1rem;
  border: 1px solid #ddd;
  border-radius: 8px;
  width: 100%;
  box-sizing: border-box;
  font-size: 1rem;
  background-color: var(--lp-c-white);
}

.input-wrapper i {
  position: absolute;
  right: 1rem;
  top: 50%;
  transform: translateY(-50%);
  color: var(--lp-c-primary);
  pointer-events: none;
  font-size: 1.1rem;
  z-index: 1;
}

.get-started-btn {
  background-color: var(--lp-c-primary);
  color: var(--lp-c-white);
  padding: 1rem 2rem;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: var(--lp-transition);
  white-space: nowrap;
  font-weight: 600;
}

.get-started-btn:hover {
  background-color: var(--lp-c-secondary);
}

.popular-homes-section {
  padding: 4rem 0;
  background-color: var(--lp-c-accent-lightgray);
  text-align: center;
  font-family: "Poppins", sans-serif;
}

.properties-content-wrapper {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 2rem;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}

.section-header h2 {
  font-size: 2rem;
  color: var(--lp-c-accent-darkgray);
  font-weight: 700;
}

.explore-all {
  color: var(--lp-c-primary);
  text-decoration: none;
  font-weight: bold;
  font-size: 1rem;
}

.property-list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  justify-content: center;
}

.property-card {
  background-color: var(--lp-c-white);
  border-radius: 15px;
  box-shadow: var(--lp-shadow);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: transform 0.3s ease;
  opacity: 0;
  transform: translateY(50px);
  animation: slideIn 0.6s ease forwards;
}

.property-card:nth-child(1) {
  animation-delay: 0.2s;
}
.property-card:nth-child(2) {
  animation-delay: 0.4s;
}
.property-card:nth-child(3) {
  animation-delay: 0.6s;
}

.property-card:hover {
  transform: translateY(-10px);
}

.property-image {
  width: 100%;
  height: 250px;
  object-fit: contain;
  background-color: #f8f9fa;
}

.card-content {
  padding: 1.5rem;
  text-align: left;
  flex-grow: 1;
  display: flex;
  flex-direction: column;
}

.property-location {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--lp-c-accent-darkgray);
  font-weight: bold;
  margin-bottom: 1rem;
  font-size: 1rem;
}

.property-details {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 1.5rem;
  font-size: 0.9rem;
  color: #666;
  flex-grow: 1;
}

.property-details i {
  color: var(--lp-c-primary);
  margin-right: 0.25rem;
}

.card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: auto;
}

.card-footer .get-started-btn {
  padding: 0.75rem 1.5rem;
  background-color: var(--lp-c-primary);
  font-size: 0.9rem;
}

.card-footer .get-started-btn:hover {
  background-color: var(--lp-c-secondary);
}

.card-footer .price {
  font-size: 1.25rem;
  font-weight: bold;
  color: var(--lp-c-accent-darkgray);
}

/* Animations */
@keyframes fadeInUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes slideIn {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Responsive */
@media (max-width: 1024px) {
  .hero-section {
    height: 90vh;
    padding-top: 8rem;
  }
  .hero-content h1 {
    font-size: 2.5rem;
  }
  .hero-content p {
    font-size: 1rem;
  }
  .stats-bar {
    gap: 2rem;
  }
  .stat-item span {
    font-size: 1.5rem;
  }
  .search-bar-section {
    margin-top: -12rem;
  }
  .search-content-wrapper,
  .properties-content-wrapper {
    padding: 0 2rem;
  }
  .property-list {
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 1.5rem;
  }
}

@media (max-width: 768px) {
  .hero-section {
    height: 80vh;
    padding-top: 6rem;
  }
  .hero-content h1 {
    font-size: 2rem;
  }
  .hero-content p {
    font-size: 0.9rem;
  }
  .stats-bar {
    flex-direction: column;
    gap: 1rem;
    align-items: center;
  }
  .stat-item span {
    font-size: 1.8rem;
  }
  .search-bar-section {
    margin-top: -10rem;
  }
  .search-bar-card {
    padding: 1.5rem 2rem;
  }
  .search-form {
    flex-direction: column;
    align-items: stretch;
  }
  .search-input-group {
    max-width: none;
    min-width: auto;
  }
  .input-wrapper input {
    padding: 0.75rem 3rem 0.75rem 1rem;
  }
  .popular-homes-section {
    padding: 3rem 0;
  }
  .section-header {
    flex-direction: column;
    gap: 1rem;
  }
  .section-header h2 {
    font-size: 1.8rem;
  }
  .property-list {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
  .property-image {
    height: 200px;
  }
}

/* 4K and HD Optimization */
@media (min-width: 1920px) {
  .hero-section {
    height: 100vh;
    padding-top: 12rem;
  }
  .hero-content h1 {
    font-size: 4.5rem;
  }
  .hero-content p {
    font-size: 1.3rem;
  }
  .stats-bar {
    gap: 4rem;
  }
  .stat-item span {
    font-size: 2.5rem;
  }
  .search-bar-section {
    margin-top: -18rem;
  }
  .search-content-wrapper,
  .properties-content-wrapper {
    padding: 0 8rem;
    max-width: 1600px;
  }
  .section-header h2 {
    font-size: 2.5rem;
  }
  .property-list {
    gap: 3rem;
  }
  .property-card {
    min-width: 400px;
  }
}
</style>
