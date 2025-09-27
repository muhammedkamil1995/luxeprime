<template>
  <section class="welcome-section">
    <div class="background-overlay"></div>
    <div class="welcome-content">
      <Star class="welcome-icon" aria-hidden="true" />
      <h1 class="welcome-title">Welcome to Luxeprime</h1>
      <h2 class="welcome-subtitle">Timeless Elegance, Redefined</h2>
      <p class="welcome-description">
        At Luxeprime Homes, we craft living spaces that transcend the ordinary. Our homes
        blend modern architecture, natural light, and exquisite interiors to create
        sanctuaries of comfort and sophistication. Whether you seek a dream residence or a
        serene retreat, we design experiences that inspire and elevate the art of living.
      </p>
      <a href="#" class="explore-btn">Discover Your Dream Home <span>→</span></a>
    </div>
  </section>
</template>

<script setup>
import { Star } from "lucide-vue-next";
</script>

<style scoped>
:root {
  --lp-c-white: #ffffff;
  --lp-c-black: #1a1a1a;
  --lp-c-primary: #4a90e2; /* Softer Sky Blue */
  --lp-c-secondary: #2a2a72; /* Deep Indigo */
  --lp-c-accent-cyan: #a3d8f4; /* Light Cyan */
  --lp-c-accent-coral: #ff6f61; /* Vibrant Coral */
  --lp-c-accent-lightgray: #f8fafc; /* Soft Light Gray */
  --lp-c-accent-darkgray: #2d3748; /* Dark Gray */
  --lp-c-accent-gold: #e8b923; /* Gold */
  --lp-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
  --lp-transition: all 0.3s ease-in-out;
}

.welcome-section {
  position: relative;
  padding: 120px 2rem;
  background: linear-gradient(135deg, var(--lp-c-accent-lightgray) 0%, #e6f0fa 100%);
  color: var(--lp-c-accent-darkgray);
  text-align: center;
  overflow: hidden;
  min-height: 600px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.background-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: url("https://via.placeholder.com/1920x1080?text=Luxeprime+Background")
    center/cover no-repeat;
  opacity: 0.15;
  z-index: 1;
  animation: subtleScale 20s ease-in-out infinite;
}

.welcome-content {
  max-width: 1000px;
  margin: 0 auto;
  position: relative;
  z-index: 2;
  animation: fadeInUp 1.2s ease-out;
}

.welcome-icon {
  width: 60px;
  height: 60px;
  color: var(--lp-c-accent-gold);
  margin: 0 auto 1.5rem;
  display: block;
  filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.2));
  transition: var(--lp-transition);
}

.welcome-icon:hover {
  transform: rotate(360deg) scale(1.2);
}

.welcome-title {
  font-family: "Playfair Display", serif;
  font-size: clamp(3.5rem, 9vw, 5.5rem);
  font-weight: 700;
  margin-bottom: 0.75rem;
  background: linear-gradient(to right, var(--lp-c-primary), var(--lp-c-accent-gold));
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  text-shadow: 0 3px 6px rgba(0, 0, 0, 0.1);
  letter-spacing: -0.02em;
}

.welcome-subtitle {
  font-family: "Inter", sans-serif;
  font-size: clamp(1.2rem, 3vw, 1.8rem);
  font-weight: 400;
  letter-spacing: 6px;
  margin-bottom: 2.5rem;
  color: var(--lp-c-secondary);
  text-transform: uppercase;
  opacity: 0.9;
}

.welcome-description {
  font-family: "Inter", sans-serif;
  font-size: clamp(1rem, 2.2vw, 1.3rem);
  line-height: 1.9;
  max-width: 800px;
  margin: 0 auto 2rem;
  color: var(--lp-c-accent-darkgray);
  font-weight: 300;
  opacity: 0.85;
}

.explore-btn {
  display: inline-flex;
  align-items: center;
  padding: 14px 28px;
  background: var(--lp-c-white);
  color: var(--lp-c-primary);
  font-family: "Inter", sans-serif;
  font-size: 1.1rem;
  font-weight: 600;
  text-decoration: none;
  border: 2px solid var(--lp-c-primary);
  border-radius: 50px;
  box-shadow: var(--lp-shadow);
  transition: var(--lp-transition);
}

.explore-btn:hover {
  background: var(--lp-c-primary);
  color: var(--lp-c-white);
  transform: translateY(-3px);
  box-shadow: 0 15px 30px rgba(0, 0, 0, 0.2);
}

.explore-btn span {
  font-size: 1.3rem;
  margin-left: 10px;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes subtleScale {
  0%,
  100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
}

/* Responsive adjustments */
@media (max-width: 1024px) {
  .welcome-section {
    padding: 80px 1.5rem;
    min-height: 500px;
  }
  .welcome-title {
    font-size: clamp(2.5rem, 8vw, 4.5rem);
  }
  .welcome-subtitle {
    font-size: clamp(1rem, 2.5vw, 1.5rem);
  }
}

@media (max-width: 768px) {
  .welcome-section {
    padding: 60px 1rem;
    min-height: 400px;
  }
  .welcome-title {
    font-size: clamp(2rem, 7vw, 3.5rem);
  }
  .welcome-subtitle {
    font-size: clamp(0.9rem, 2vw, 1.2rem);
    letter-spacing: 4px;
  }
  .welcome-description {
    font-size: clamp(0.9rem, 2vw, 1.1rem);
  }
  .explore-btn {
    padding: 12px 24px;
    font-size: 1rem;
  }
}
</style>
