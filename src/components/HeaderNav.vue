<template>
  <header class="header-nav">
    <nav class="container">
      <div class="logo">
        <span class="logo-text">Luxeprime Homes</span>
      </div>
      <button
        class="hamburger"
        :class="{ active: isMenuOpen }"
        @click="toggleMenu"
        aria-label="Toggle Menu"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>
      <ul class="nav-links" :class="{ 'nav-open': isMenuOpen }">
        <li><router-link to="/" @click="closeMenu">Home</router-link></li>
        <li><router-link to="/about" @click="closeMenu">About Us</router-link></li>
        <li><router-link to="/properties" @click="closeMenu">Properties</router-link></li>
        <li><router-link to="/services" @click="closeMenu">Services</router-link></li>
        <li><router-link to="/projects" @click="closeMenu">Projects</router-link></li>
        <li><router-link to="/contact" @click="closeMenu">Contact</router-link></li>
        <!-- Mobile-only social icons inside nav menu -->
        <li class="mobile-social-icons">
          <a href="#" class="social-link" aria-label="Visit Luxeprime on Facebook">
            <i class="fab fa-facebook-f"></i>
          </a>
          <a href="#" class="social-link" aria-label="Visit Luxeprime on YouTube">
            <i class="fab fa-youtube"></i>
          </a>
          <a href="#" class="social-link" aria-label="Visit Luxeprime on Instagram">
            <i class="fab fa-instagram"></i>
          </a>
        </li>
      </ul>
      <!-- Desktop social icons -->
      <div class="social-icons">
        <a href="#" class="social-link" aria-label="Visit Luxeprime on Facebook">
          <i class="fab fa-facebook-f"></i>
        </a>
        <a href="#" class="social-link" aria-label="Visit Luxeprime on YouTube">
          <i class="fab fa-youtube"></i>
        </a>
        <a href="#" class="social-link" aria-label="Visit Luxeprime on Instagram">
          <i class="fab fa-instagram"></i>
        </a>
      </div>
    </nav>
  </header>
</template>

<script setup>
import { inject, watch } from "vue";

const menuState = inject("menuState");
const { isMenuOpen, toggleMenu, closeMenu } = menuState;

watch(isMenuOpen, (newVal) => {
  const appEl = document.getElementById("app");
  if (newVal) {
    appEl.classList.add("menu-open");
    document.body.style.overflow = "hidden";
  } else {
    appEl.classList.remove("menu-open");
    document.body.style.overflow = "";
  }
});
</script>

<style scoped>
@import url("https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Inter:wght@500;600&display=swap");
@import url("https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.3/css/all.min.css");

:root {
  --lp-c-white: #ffffff;
  --lp-c-accent-gold: #d4af37;
  --lp-c-black: #000000;
}

.header-nav {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  padding: 1.5rem 0;
  background: transparent;
  z-index: 1000;
  font-family: "Inter", sans-serif;
}

.container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 1600px;
  margin: 0 auto;
  padding: 0 3rem;
}

.logo {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  opacity: 0;
  transform: translateY(-20px);
  animation: fadeInDown 0.8s ease 0.2s forwards;
}

.logo-text {
  font-family: "Playfair Display", serif;
  font-size: 1.2rem;
  font-weight: 700;
  color: var(--lp-c-white);
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.5);
}

.nav-links {
  list-style: none;
  display: flex;
  gap: 1.5rem;
  margin: 0;
  padding: 0;
  opacity: 0;
  transform: translateY(-20px);
  animation: fadeInDown 0.8s ease 0.4s forwards;
}

.nav-links li a {
  color: var(--lp-c-white);
  text-decoration: none;
  font-family: "Inter", sans-serif;
  font-weight: 400;
  font-size: 0.85rem;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.5);
  transition: color 0.3s ease, transform 0.3s ease;
}

.nav-links li a:hover {
  color: var(--lp-c-accent-gold);
  transform: scale(1.05);
}

.social-icons {
  display: flex;
  gap: 1rem;
  opacity: 0;
  transform: translateY(-20px);
  animation: fadeInDown 0.8s ease 0.6s forwards;
}

.social-link {
  color: var(--lp-c-white);
  font-size: 1.2rem;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.5);
  transition: color 0.3s ease, transform 0.3s ease;
}

.social-link:hover {
  color: var(--lp-c-accent-gold);
  transform: scale(1.1);
}

.hamburger {
  display: none;
  flex-direction: column;
  justify-content: space-between;
  width: 24px;
  height: 18px;
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 0;
  z-index: 1001;
}

.hamburger span {
  width: 100%;
  height: 2px;
  background: var(--lp-c-white);
  transition: all 0.3s ease;
}

.hamburger.active span:nth-child(1) {
  transform: rotate(45deg) translate(5px, 5px);
}

.hamburger.active span:nth-child(2) {
  opacity: 0;
}

.hamburger.active span:nth-child(3) {
  transform: rotate(-45deg) translate(7px, -7px);
}

@keyframes fadeInDown {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Mobile-only social icons - hidden by default */
.mobile-social-icons {
  display: none;
}

/* Responsive adjustments */
@media (max-width: 1024px) {
  .container {
    padding: 0 2rem;
  }

  .logo-text {
    font-size: 1.1rem;
  }

  .nav-links {
    gap: 1rem;
  }

  .nav-links li a {
    font-size: 0.8rem;
  }

  .social-link {
    font-size: 1.1rem;
  }
}

@media (max-width: 768px) {
  .header-nav {
    padding: 1rem 0;
    /* Keep background transparent on mobile */
    background: transparent;
    backdrop-filter: blur(10px);
    box-shadow: 0 2px 20px rgba(0, 0, 0, 0.3);
  }

  .container {
    padding: 0 1.5rem;
    justify-content: flex-start;
  }

  .logo {
    margin-right: 1rem;
  }

  .hamburger {
    display: flex;
  }

  .hamburger span {
    background: var(--lp-c-white);
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.5);
  }

  .nav-links {
    display: none;
    position: fixed;
    top: 100%;
    left: 0;
    width: 100vw;
    flex-direction: column;
    align-items: flex-start;
    background: rgba(0, 0, 0, 0.98);
    padding: 2rem 1.5rem;
    gap: 0;
    margin: 0;
    border-radius: 0 0 20px 20px;
    box-shadow: 0 4px 30px rgba(0, 0, 0, 0.4);
    z-index: 999;
    max-height: 60vh;
    overflow-y: auto;
  }

  .nav-links.nav-open {
    display: flex;
    animation: slideDown 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
  }

  .nav-links li {
    width: 100%;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  }

  .nav-links li:last-child {
    border-bottom: none;
  }

  .nav-links li a {
    display: block;
    font-size: 1.1rem;
    font-weight: 500;
    color: var(--lp-c-white);
    text-shadow: none;
    padding: 1rem 0;
    width: 100%;
    text-align: left;
    transition: all 0.3s ease;
  }

  .nav-links li a:hover {
    color: var(--lp-c-accent-gold);
    padding-left: 1rem;
    background: rgba(212, 175, 55, 0.05);
    border-left: 3px solid var(--lp-c-accent-gold);
  }

  /* Hide desktop social icons on mobile */
  .social-icons {
    display: none;
  }

  /* Show mobile social icons inside the nav menu */
  .mobile-social-icons {
    display: flex;
    justify-content: flex-start;
    gap: 1.5rem;
    padding: 1.5rem 0 0.5rem;
    width: 100%;
    border-bottom: none !important;
  }

  .mobile-social-icons .social-link {
    font-size: 1.5rem;
    color: var(--lp-c-white);
    transition: all 0.3s ease;
  }

  .mobile-social-icons .social-link:hover {
    color: var(--lp-c-accent-gold);
    transform: scale(1.2);
  }

  @keyframes slideDown {
    from {
      opacity: 0;
      transform: translateY(-20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @keyframes fadeInOverlay {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }
}

@media (max-width: 480px) {
  .container {
    padding: 0 1rem;
  }

  .logo {
    margin-right: 0.75rem;
  }

  .logo-text {
    font-size: 0.9rem;
  }

  .header-nav {
    padding: 0.75rem 0;
  }

  .nav-links {
    padding: 1.5rem 1rem;
    top: calc(100% + 3rem);
  }

  .nav-links li a {
    font-size: 1rem;
    padding: 0.875rem 0;
  }

  .hamburger {
    width: 22px;
    height: 16px;
  }

  .hamburger span {
    height: 2px;
  }

  .mobile-social-icons {
    gap: 1.2rem;
    padding: 1.2rem 0 0.5rem;
  }

  .mobile-social-icons .social-link {
    font-size: 1.3rem;
  }
}

/* 4K and large screens */
@media (min-width: 1921px) {
  .container {
    max-width: 1800px;
    padding: 0 4rem;
  }

  .logo-text {
    font-size: 1.3rem;
  }

  .nav-links {
    gap: 2rem;
  }

  .nav-links li a {
    font-size: 0.95rem;
  }

  .social-link {
    font-size: 1.4rem;
  }
}
</style>
