<template>
  <footer class="footer-section">
    <!-- Top Footer Grid -->
    <div class="container footer-grid">
      <!-- Support / Info -->
      <div class="footer-column support-column">
        <h4 class="footer-heading">Support</h4>
        <ul class="footer-links">
          <li><a href="/about">About Us</a></li>
          <li><a href="/properties">Properties</a></li>
          <li><a href="/services">Services</a></li>
          <li><a href="/projects">Projects</a></li>
          <li><a href="/contact">Contact</a></li>
        </ul>
      </div>

      <!-- Logo & Contact -->
      <div class="footer-column footer-center">
        <div class="footer-logo">
          <!-- Replaced crown with beautiful house SVG -->
          <svg
            class="house-icon"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 64 64"
            role="img"
            aria-labelledby="houseTitle houseDesc"
            width="64"
            height="64"
            focusable="false"
          >
            <title id="houseTitle">Luxeprime Home Logo</title>
            <desc id="houseDesc">
              Stylized house with elegant roof and doorway in gold
            </desc>
            <!-- subtle roof -->
            <path
              d="M2 28 L32 4 L62 28"
              fill="none"
              stroke="currentColor"
              stroke-width="3"
              stroke-linecap="round"
              stroke-linejoin="round"
              opacity="0.95"
            />
            <!-- body of house -->
            <path
              d="M8 30 h48 v24 a2 2 0 0 1 -2 2 H10 a2 2 0 0 1 -2 -2 z"
              fill="currentColor"
              opacity="0.95"
            />
            <!-- door -->
            <rect
              x="28"
              y="38"
              width="8"
              height="16"
              rx="1"
              ry="1"
              fill="var(--lp-c-black)"
            />
            <!-- window left -->
            <rect
              x="14"
              y="36"
              width="6"
              height="6"
              rx="0.8"
              ry="0.8"
              fill="var(--lp-c-white)"
              opacity="0.12"
            />
            <!-- window right -->
            <rect
              x="44"
              y="36"
              width="6"
              height="6"
              rx="0.8"
              ry="0.8"
              fill="var(--lp-c-white)"
              opacity="0.12"
            />
            <!-- decorative trim (thin line) -->
            <path
              d="M8 34 h48"
              stroke="rgba(255,255,255,0.12)"
              stroke-width="1"
              stroke-linecap="round"
            />
          </svg>

          <h3 class="footer-title">Luxeprime Homes</h3>
        </div>
        <p class="footer-text">10 Adeola Odeku Street, Victoria Island, Lagos, Nigeria</p>
        <p class="footer-text">Hotline (Business Hours): +234 1 234 5678</p>
        <p class="footer-text">Email: info@luxeprimeestates.com</p>

        <div class="social-icons">
          <a href="#" aria-label="Visit Luxeprime on Facebook"
            ><i class="fab fa-facebook-f"></i
          ></a>
          <a href="#" aria-label="Visit Luxeprime on YouTube"
            ><i class="fab fa-youtube"></i
          ></a>
          <a href="#" aria-label="Visit Luxeprime on Instagram"
            ><i class="fab fa-instagram"></i
          ></a>
          <hr class="full-width-line left-line" />
          <hr class="full-width-line right-line" />
        </div>
      </div>

      <!-- Opening Hours -->
      <div class="footer-column opening-hours-column">
        <h4 class="footer-heading">Opening Hours</h4>
        <p class="footer-contact">Monday – Friday: 8:00 AM – 6:00 PM</p>
        <p class="footer-contact">Saturday: 9:00 AM – 4:00 PM</p>
        <p class="footer-contact">Sunday: Closed</p>
      </div>
    </div>

    <!-- Bottom Bar -->
    <div class="footer-bottom">
      <div class="footer-bottom-grid">
        <div class="bottom-icons">
          <div class="bottom-item">
            <i class="fas fa-map-marker-alt"></i>
            <span>Find Us on the Map</span>
          </div>
          <div class="bottom-item">
            <i class="fas fa-phone-alt"></i>
            <span>Hotline: +234 1 234 5678</span>
          </div>
          <div class="bottom-item">
            <i class="fas fa-envelope"></i>
            <span>Email: info@luxeprimeestates.com</span>
          </div>
          <div class="bottom-item">
            <i class="fas fa-image"></i>
            <span>Projects Preview</span>
          </div>
        </div>

        <!-- Partner Logos -->
        <div class="partner-logos">
          <img src="@/assets/images/fcmb.png" alt="FCMB" />
          <img src="@/assets/images/gtbank.png" alt="GTBank" />
          <img src="@/assets/images/uba.png" alt="UBA" />
        </div>
      </div>
    </div>

    <!-- Scroll to Top Button -->
    <button
      class="scroll-to-top"
      :class="{ visible: showScrollButton }"
      @click="scrollToTop"
      aria-label="Scroll to top"
      title="Back to top"
    >
      <i class="fas fa-arrow-up"></i>
    </button>
  </footer>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from "vue";

const showScrollButton = ref(false);

const handleScroll = () => {
  showScrollButton.value = window.scrollY > 200;
};

const scrollToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
};

onMounted(() => {
  window.addEventListener("scroll", handleScroll);
});

onUnmounted(() => {
  window.removeEventListener("scroll", handleScroll);
});
</script>

<style scoped>
/* Same imports and root variables as provided */
@import url("https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Inter:wght@500;600&display=swap");
@import url("https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.3/css/all.min.css");

:root {
  --lp-c-white: #ffffff;
  --lp-c-accent-gold: #d4af37;
  --lp-c-black: #000000;
  --lp-c-text-dark: #e0e0e0;
  --lp-c-border-dark: rgba(255, 255, 255, 0.2);
}

/* Base styles (unchanged for non-mobile) */
.footer-section {
  background: transparent;
  color: var(--lp-c-white);
  padding: 2.5rem 0 0;
  font-family: "Inter", sans-serif;
  position: relative;
  z-index: 10;
}

.footer-grid {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  gap: 2rem;
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 2rem;
}

.support-column {
  align-self: flex-start;
  padding-right: 1rem;
  padding-left: 0;
}

.footer-center {
  text-align: center;
  position: relative;
}

.opening-hours-column {
  align-self: flex-start;
  padding-left: 1rem;
  text-align: right;
}

.footer-heading {
  font-size: 1.3rem;
  font-weight: 600;
  color: var(--lp-c-accent-gold);
  margin-bottom: 1.2rem;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.footer-logo {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 1.5rem;
}

.house-icon {
  width: 72px;
  height: 72px;
  color: var(--lp-c-accent-gold); /* SVG uses currentColor */
  margin-bottom: 0.6rem;
  filter: drop-shadow(0 6px 10px rgba(0, 0, 0, 0.35));
}

.footer-title {
  font-family: "Playfair Display", serif;
  font-size: 2rem;
  color: var(--lp-c-accent-gold);
  margin: 0;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
}

.footer-text,
.footer-contact {
  font-size: 0.9rem;
  color: var(--lp-c-text-dark);
  line-height: 1.6;
}

.footer-links {
  list-style: none;
  padding: 0;
  margin: 0;
}

.footer-links li {
  margin-bottom: 0.8rem;
}

.footer-links a {
  color: var(--lp-c-text-dark);
  text-decoration: none;
  font-size: 0.9rem;
  transition: color 0.3s ease;
}

.footer-links a:hover {
  color: var(--lp-c-accent-gold);
}

.social-icons {
  display: flex;
  justify-content: center;
  gap: 1.5rem;
  margin-top: 1.5rem;
  position: relative;
}

.social-icons a {
  color: var(--lp-c-white);
  font-size: 1.4rem;
  width: 45px;
  height: 45px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid var(--lp-c-accent-gold);
  border-radius: 50%;
  transition: all 0.3s ease;
  position: relative;
  z-index: 2;
}

.social-icons a:hover {
  background-color: var(--lp-c-accent-gold);
  color: var(--lp-c-black);
}

.full-width-line {
  position: absolute;
  height: 1px;
  background: var(--lp-c-border-dark);
  border: none;
  top: 50%;
  transform: translateY(-50%);
  z-index: 1;
}

.left-line {
  left: -100vw;
  right: calc(100% + 45px);
}

.right-line {
  left: calc(100% + 45px);
  right: -100vw;
}

.footer-bottom {
  background-color: #1a1a1a;
  padding: 1rem;
  margin-top: 4rem;
  border-top: 2px solid rgba(255, 255, 255, 0.1);
  width: 100%;
  position: relative;
}

.footer-bottom-grid {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  gap: 2rem;
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 2rem;
  align-items: center;
}

.bottom-icons {
  grid-column: 1 / 2;
  display: flex;
  gap: 1.5rem;
  flex-wrap: nowrap;
  padding-right: 1rem;
  padding-left: 0;
  margin: 0;
}

.bottom-item {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  color: var(--lp-c-text-dark);
  font-size: 0.85rem;
  white-space: nowrap;
}

.bottom-item i {
  color: var(--lp-c-accent-gold);
  font-size: 1rem;
}

.partner-logos {
  grid-column: 3 / 4;
  display: flex;
  gap: 1.5rem;
  align-items: center;
  justify-self: end;
  padding-left: 1rem;
}

.partner-logos img {
  height: 30px;
  object-fit: contain;
  transition: transform 0.3s ease;
}

.partner-logos img:hover {
  transform: scale(1.1);
}

.scroll-to-top {
  position: fixed;
  bottom: 2rem;
  right: 1rem;
  width: 40px;
  height: 40px;
  background: rgba(159, 124, 76, 0.25);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border: 2px solid var(--lp-c-accent-gold);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--lp-c-white);
  cursor: pointer;
  opacity: 0;
  visibility: hidden;
  transition: all 0.3s ease;
  z-index: 1000;
}

.scroll-to-top.visible {
  opacity: 1;
  visibility: visible;
  animation: pulse 2s infinite ease-in-out;
}

.scroll-to-top:hover {
  background: var(--lp-c-accent-gold);
  transform: scale(1.1);
  border-color: var(--lp-c-gold);
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
}

/* Mobile Styles */
@media (max-width: 768px) {
  .footer-section {
    padding: 2rem 0 0;
  }

  .footer-grid {
    grid-template-columns: 1fr;
    gap: 1.5rem;
    padding: 0 1rem;
    text-align: center;
  }

  .support-column,
  .opening-hours-column {
    padding: 0;
    text-align: center;
  }

  .footer-center {
    margin: 1rem 0;
  }

  .footer-heading {
    font-size: 1rem;
    margin-bottom: 1rem;
  }

  .footer-title {
    font-size: 1.4rem;
  }

  .footer-text,
  .footer-contact,
  .footer-links a {
    font-size: 0.85rem;
    line-height: 1.5;
  }

  .footer-links li {
    margin-bottom: 0.6rem;
  }

  .social-icons {
    gap: 1rem;
    margin-top: 1rem;
  }

  .social-icons a {
    width: 36px;
    height: 36px;
    font-size: 1.1rem;
  }

  .left-line {
    right: calc(100% + 36px);
  }

  .right-line {
    left: calc(100% + 36px);
  }

  .footer-bottom {
    margin-top: 2rem;
    padding: 1.5rem 0;
  }

  .footer-bottom-grid {
    grid-template-columns: 1fr;
    gap: 1rem;
    padding: 0 1rem;
    text-align: center;
  }

  .bottom-icons {
    flex-wrap: wrap; /* Allow wrapping to prevent overflow */
    justify-content: center;
    gap: 1rem;
    padding: 0;
    margin: 0 auto;
    max-width: 100%;
    overflow: visible;
  }

  .bottom-item {
    font-size: 0.8rem;
    flex: 0 0 48%; /* Two items per row */
    justify-content: flex-start;
  }

  .partner-logos {
    padding: 0;
    justify-content: center;
    gap: 1rem;
    margin-top: 1rem;
  }

  .partner-logos img {
    height: 24px;
    max-width: 80px;
    object-fit: contain;
  }

  .scroll-to-top {
    width: 36px;
    height: 36px;
    bottom: 1.5rem;
    right: 1rem;
  }
}

@media (max-width: 480px) {
  .footer-section {
    padding: 1.5rem 0 0;
  }

  .footer-grid {
    padding: 0 0.75rem;
    gap: 1rem;
  }

  .footer-heading {
    font-size: 0.9rem;
  }

  .footer-title {
    font-size: 1.2rem;
  }

  .footer-text,
  .footer-contact,
  .footer-links a {
    font-size: 0.8rem;
  }

  .social-icons {
    gap: 0.8rem;
  }

  .social-icons a {
    width: 32px;
    height: 32px;
    font-size: 1rem;
  }

  .left-line {
    right: calc(100% + 32px);
  }

  .right-line {
    left: calc(100% + 32px);
  }

  .footer-bottom {
    margin-top: 1.5rem;
    padding: 1rem 0;
  }

  .footer-bottom-grid {
    padding: 0 0.75rem;
  }

  .bottom-icons {
    gap: 0.8rem;
    flex-wrap: wrap;
    justify-content: center;
  }

  .bottom-item {
    font-size: 0.75rem;
    flex: 0 0 100%; /* One item per row for very small screens */
    justify-content: center;
  }

  .partner-logos {
    gap: 0.8rem;
  }

  .partner-logos img {
    height: 20px;
    max-width: 60px;
  }

  .scroll-to-top {
    width: 32px;
    height: 32px;
    bottom: 1rem;
    right: 0.75rem;
  }
}

/* Animations (unchanged) */
@keyframes pulse {
  0% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
  100% {
    transform: scale(1);
  }
}
</style>
