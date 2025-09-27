<template>
  <section class="advantage-section" data-aos="fade-up">
    <div class="container">
      <h2 class="main-title" data-aos="fade-up" data-aos-delay="100">
        Discover Luxeprime Living
      </h2>

      <div class="advantage-content">
        <div class="content-row" data-aos="fade-up" data-aos-delay="200">
          <div class="image-container">
            <img
              src="@/assets/images/building.png"
              alt="Modern Luxeprime building"
              class="content-image"
              loading="lazy"
              @error="handleImageError"
            />
            <div class="image-overlay"></div>
          </div>
          <div class="text-container">
            <h3 class="section-title">Prime Location Advantages</h3>
            <div class="title-divider"></div>
            <ul class="advantage-list">
              <li>
                <MapPin class="icon" />
                Strategically located in vibrant, fast-growing neighborhoods
              </li>
              <li>
                <Building class="icon" />
                Seamless access to business districts and shopping centers
              </li>
              <li>
                <Trees class="icon" />
                Proximity to top schools, hospitals, and recreational hubs
              </li>
              <li>
                <Car class="icon" />
                Exceptional road networks for effortless connectivity
              </li>
            </ul>
            <router-link to="/contact" class="cta-btn"
              >Explore Locations <span>→</span></router-link
            >
          </div>
        </div>

        <div class="content-row reverse" data-aos="fade-up" data-aos-delay="300">
          <div class="text-container">
            <h3 class="section-title">Why Choose Luxeprime Homes</h3>
            <div class="title-divider"></div>
            <ul class="advantage-list two-columns">
              <li>
                <Home class="icon" />
                Spacious designs with premium, modern finishes
              </li>
              <li>
                <Key class="icon" />
                Flexible purchase and leasing options
              </li>
              <li>
                <Wallet class="icon" />
                High long-term investment value
              </li>
              <li>
                <Sofa class="icon" />
                Elegant interiors with abundant natural light
              </li>
              <li>
                <Shield class="icon" />
                Secure gated communities with 24/7 surveillance
              </li>
              <li>
                <Building2 class="icon" />
                Breathtaking city and landscape views
              </li>
              <li>
                <Leaf class="icon" />
                Eco-friendly, energy-efficient living spaces
              </li>
              <li>
                <Handshake class="icon" />
                Dedicated support for a seamless experience
              </li>
            </ul>
            <router-link to="/contact" class="cta-btn"
              >Discover Homes <span>→</span></router-link
            >
          </div>
          <div class="image-container">
            <img
              src="@/assets/images/bedroom.png"
              alt="Elegant Luxeprime bedroom"
              class="content-image"
              loading="lazy"
              @error="handleImageError"
            />
            <div class="image-overlay"></div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import {
  MapPin,
  Building,
  Trees,
  Car,
  Home,
  Key,
  Wallet,
  Sofa,
  Shield,
  Building2,
  Leaf,
  Handshake,
} from "lucide-vue-next";

const handleImageError = (event) => {
  console.error("Image failed to load:", event.target.src);
  event.target.src = "https://via.placeholder.com/800?text=Image+Not+Found";
};
</script>

<style scoped>
@import url("https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600&family=Playfair+Display:wght@600;700&display=swap");

:root {
  --lp-c-white: #ffffff;
  --lp-c-black: #1a1a1a;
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

.advantage-section {
  background: #f8f8f8;
  padding: 6rem 0;
  font-family: "Poppins", sans-serif;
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

.main-title {
  font-family: "Playfair Display", serif;
  font-size: clamp(2.5rem, 6vw, 4rem);
  font-weight: 700;
  background: linear-gradient(to right, var(--lp-c-primary), var(--lp-c-accent-gold));
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  text-align: center;
  margin-bottom: 4rem;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.advantage-content {
  display: flex;
  flex-direction: column;
  gap: 4rem;
}

.content-row {
  display: flex;
  align-items: stretch;
  gap: 0;
  background: var(--lp-c-white);
  border-radius: 20px;
  overflow: hidden;
  box-shadow: var(--lp-shadow);
  transition: var(--lp-transition);
  transform: perspective(1000px) rotateY(0deg);
}

.content-row:hover {
  transform: perspective(1000px) rotateY(1deg);
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.2);
}

.content-row.reverse {
  flex-direction: row-reverse;
}

.image-container {
  flex: 1;
  min-height: 400px;
  position: relative;
  overflow: hidden;
  width: 100%;
}

.content-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.content-row:hover .content-image {
  transform: scale(1.08) rotate(0.5deg);
}

.image-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(to bottom, rgba(0, 0, 0, 0.1), rgba(0, 0, 0, 0.4));
  opacity: 0.3;
  transition: opacity 0.3s ease;
}

.content-row:hover .image-overlay {
  opacity: 0.5;
}

.text-container {
  flex: 1;
  padding: 3rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
  background: linear-gradient(to bottom, var(--lp-c-white), #f9f9f9);
}

.section-title {
  font-family: "Playfair Display", serif;
  font-size: clamp(1.8rem, 4vw, 2.2rem);
  font-weight: 600;
  color: var(--lp-c-primary);
  margin-bottom: 1.2rem;
}

.title-divider {
  width: 80px;
  height: 4px;
  background: linear-gradient(to right, var(--lp-c-primary), var(--lp-c-accent-coral));
  margin-bottom: 2rem;
  border-radius: 2px;
}

.advantage-list {
  list-style: none;
  padding: 0;
  margin: 0 0 2.5rem 0;
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
}

.advantage-list.two-columns {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.2rem 2.5rem;
}

.advantage-list li {
  font-size: clamp(0.95rem, 2vw, 1.1rem);
  line-height: 1.7;
  display: flex;
  align-items: center;
  color: var(--lp-c-accent-darkgray);
  transition: var(--lp-transition);
}

.advantage-list li:hover {
  color: var(--lp-c-primary);
  transform: translateX(5px);
}

.icon {
  width: 26px;
  height: 26px;
  margin-right: 1rem;
  stroke-width: 2;
  color: var(--lp-c-accent-gold);
  flex-shrink: 0;
  transition: var(--lp-transition);
}

.advantage-list li:hover .icon {
  transform: scale(1.2);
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
  .content-row {
    flex-direction: column;
  }
  .content-row.reverse {
    flex-direction: column;
  }
  .image-container {
    min-height: 300px;
  }
  .text-container {
    padding: 2rem;
  }
  .advantage-list.two-columns {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .advantage-section {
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
  .main-title {
    font-size: clamp(1.5rem, 5vw, 2rem);
    margin-bottom: 2rem;
    text-align: center;
    padding: 0 1rem;
  }
  .advantage-content {
    gap: 2rem;
  }
  .content-row,
  .content-row.reverse {
    flex-direction: column;
    border-radius: 10px;
    width: 100%;
    max-width: 100%;
    margin: 0 auto;
    box-sizing: border-box;
    overflow: hidden;
  }
  .image-container {
    min-height: 200px;
    width: 100%;
    max-width: 100%;
    overflow: hidden;
  }
  .content-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 10px 10px 0 0;
    display: block;
  }
  .image-overlay {
    border-radius: 10px 10px 0 0;
  }
  .text-container {
    padding: 1.5rem;
    width: 100%;
    box-sizing: border-box;
    text-align: center;
  }
  .section-title {
    font-size: clamp(1.2rem, 4vw, 1.5rem);
    margin-bottom: 0.8rem;
  }
  .title-divider {
    width: 50px;
    height: 3px;
    margin: 0 auto 1.2rem;
  }
  .advantage-list {
    gap: 0.8rem;
    margin-bottom: 1.5rem;
    padding: 0;
  }
  .advantage-list.two-columns {
    grid-template-columns: 1fr;
    gap: 0.8rem;
  }
  .advantage-list li {
    font-size: clamp(0.85rem, 2.5vw, 0.95rem);
    line-height: 1.5;
    display: flex;
    align-items: flex-start;
    text-align: left;
    padding: 0 0.5rem;
  }
  .icon {
    width: 20px;
    height: 20px;
    margin-right: 0.5rem;
    margin-top: 0.2rem;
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
