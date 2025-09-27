<template>
  <div class="hero-section">
    <img
      src="@/assets/images/banner.png"
      alt="Luxury property with elegant interior as main background"
      class="hero-background-image"
      @error="handleImageError"
    />
    <div class="hero-background-overlay"></div>

    <div class="hero-content">
      <h1 class="hero-title">Discover Your Dream Home with Luxeprime</h1>
      <p class="hero-subtitle">Experience Unparalleled Elegance and Comfort</p>

      <div class="image-slider">
        <button
          @click="prevImage"
          class="slider-button prev-button"
          aria-label="Previous Image"
        >
          <i class="fas fa-chevron-left"></i>
        </button>
        <div class="slider-image-container">
          <img
            :src="currentImage"
            alt="Luxury Property Interior"
            class="slider-image"
            @error="handleImageError"
          />
        </div>
        <button
          @click="nextImage"
          class="slider-button next-button"
          aria-label="Next Image"
        >
          <i class="fas fa-chevron-right"></i>
        </button>
      </div>

      <div class="slideshow-controls">
        <button
          class="pause-play-button"
          :aria-label="isSlideshowActive ? 'Pause Slideshow' : 'Play Slideshow'"
          @click="toggleSlideshow"
        >
          <i :class="isSlideshowActive ? 'fas fa-pause' : 'fas fa-play'"></i>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import room1 from "@/assets/images/room1.png";
import room2 from "@/assets/images/room2.png";
import room3 from "@/assets/images/room3.png";
import room4 from "@/assets/images/room4.png";
import room5 from "@/assets/images/room5.png";
import room6 from "@/assets/images/room6.png";

const images = [room1, room2, room3, room4, room5, room6];

const currentImageIndex = ref(0);
const currentImage = ref(images[currentImageIndex.value]);
const isSlideshowActive = ref(true);
let slideshowInterval = null;

const prevImage = () => {
  currentImageIndex.value = (currentImageIndex.value - 1 + images.length) % images.length;
  currentImage.value = images[currentImageIndex.value];
  if (isSlideshowActive.value) {
    // Reset interval to keep timing consistent
    clearInterval(slideshowInterval);
    startSlideshow();
  }
};

const nextImage = () => {
  currentImageIndex.value = (currentImageIndex.value + 1) % images.length;
  currentImage.value = images[currentImageIndex.value];
  if (isSlideshowActive.value) {
    // Reset interval to keep timing consistent
    clearInterval(slideshowInterval);
    startSlideshow();
  }
};

const startSlideshow = () => {
  slideshowInterval = setInterval(() => {
    currentImageIndex.value = (currentImageIndex.value + 1) % images.length;
    currentImage.value = images[currentImageIndex.value];
  }, 5000); // Change every 5 seconds
};

const toggleSlideshow = () => {
  if (isSlideshowActive.value) {
    clearInterval(slideshowInterval);
    slideshowInterval = null;
    isSlideshowActive.value = false;
  } else {
    isSlideshowActive.value = true;
    startSlideshow();
  }
};

const handleImageError = (event) => {
  console.error("Image failed to load:", event.target.src);
  event.target.src = "https://via.placeholder.com/800?text=Image+Not+Found";
};

onMounted(() => {
  // Pre-load images to ensure smooth transitions
  images.forEach((src) => {
    const img = new Image();
    img.src = src;
  });

  // Start slideshow by default
  startSlideshow();
});

onUnmounted(() => {
  if (slideshowInterval) {
    clearInterval(slideshowInterval);
  }
});
</script>

<style scoped>
@import url("https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Inter:wght@500;600&display=swap");
@import url("https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.3/css/all.min.css");

.hero-section {
  position: relative;
  width: 100%;
  height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  color: #ffffff;
  overflow: hidden;
  padding-top: 10rem; /* Increased to push content down */
  box-sizing: border-box;
  font-family: "Inter", sans-serif;
}

.hero-background-image {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  z-index: 0;
  filter: brightness(0.8) contrast(1.1);
  transition: transform 0.5s ease;
}

.hero-section:hover .hero-background-image {
  transform: scale(1.05);
}

.hero-background-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.3));
  z-index: 1;
}

.hero-content {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.5rem; /* Reduced gap for tighter layout */
  max-width: 90%;
}

.hero-title {
  font-family: "Playfair Display", serif;
  font-size: 3.5rem; /* Reduced for smaller write-up */
  font-weight: 700;
  margin: 0;
  text-shadow: 0 3px 6px rgba(0, 0, 0, 0.4);
  line-height: 1.2;
  opacity: 0;
  transform: translateY(20px);
  animation: fadeInUp 0.8s ease 0.3s forwards;
}

.hero-subtitle {
  font-family: "Inter", sans-serif;
  font-size: 1.8rem; /* Reduced for smaller write-up */
  font-weight: 600;
  color: #d4af37; /* Gold accent */
  margin: 0;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
  opacity: 0;
  transform: translateY(20px);
  animation: fadeInUp 0.8s ease 0.5s forwards;
}

@keyframes fadeInUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.image-slider {
  position: relative;
  margin-top: 2.5rem; /* Slightly reduced */
  display: flex;
  align-items: center;
  gap: 1.2rem; /* Reduced for smaller buttons */
  width: fit-content;
}

.slider-image-container {
  width: fit-content;
  max-width: 700px; /* Consistent max size */
  max-height: 400px; /* Limit height for balance */
  padding: 8px; /* Reduced for thinner frame */
  border: 0px solid #ffffff; /* Thinner border */
  box-shadow: 0 8px 28px rgba(0, 0, 0, 0.5);
  border-radius: 8px; /* Slightly smaller radius */
  background: #ffffff;
  overflow: hidden;
}

.slider-image {
  width: auto;
  height: auto;
  max-width: 100%;
  max-height: 400px; /* Ensure all images fit consistently */
  display: block;
  transition: opacity 0.8s ease-in-out;
  image-rendering: optimizeQuality;
}

.slider-button {
  background: rgba(0, 0, 0, 0.7);
  color: #ffffff;
  border: 2px solid #d4af37;
  border-radius: 50%;
  width: 2.5rem; /* Smaller size */
  height: 2.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-size: 1rem; /* Smaller icon */
  transition: background-color 0.3s ease, transform 0.3s ease, border-color 0.3s ease;
  z-index: 3;
}

.slider-button:hover {
  background-color: #d4af37;
  border-color: #ffffff;
  transform: scale(1.1);
}

.slider-button:active {
  transform: scale(0.95);
}

.slideshow-controls {
  margin-top: 1.2rem; /* Slightly reduced */
  display: flex;
  justify-content: center;
}

.pause-play-button {
  background: rgba(255, 255, 255, 0.2);
  color: #ffffff;
  border: 2px solid #d4af37;
  border-radius: 50%;
  width: 50px; /* Slightly smaller for balance */
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-size: 1rem; /* Slightly smaller */
  transition: background 0.3s ease, transform 0.3s ease, border-color 0.3s ease;
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
}

.pause-play-button:hover {
  background: #d4af37;
  border-color: #ffffff;
  transform: scale(1.1);
}

.pause-play-button:active {
  transform: scale(0.95);
}

/* Responsive adjustments */
@media (max-width: 1024px) {
  .hero-title {
    font-size: 3rem;
  }

  .hero-subtitle {
    font-size: 1.6rem;
  }

  .slider-image-container {
    max-width: 600px;
    max-height: 350px;
  }

  .slider-image {
    max-height: 350px;
  }

  .slider-button {
    width: 2.2rem;
    height: 2.2rem;
    font-size: 0.9rem;
  }

  .pause-play-button {
    width: 45px;
    height: 45px;
    font-size: 0.9rem;
  }
}

@media (max-width: 768px) {
  .hero-section {
    padding-top: 8rem; /* Adjusted for smaller screens */
  }

  .hero-title {
    font-size: 2.5rem;
  }

  .hero-subtitle {
    font-size: 1.4rem;
  }

  .slider-image-container {
    max-width: 500px;
    max-height: 300px;
  }

  .slider-image {
    max-height: 300px;
  }

  .slider-button {
    width: 1.8rem;
    height: 1.8rem;
    font-size: 0.8rem;
  }

  .pause-play-button {
    width: 40px;
    height: 40px;
    font-size: 0.8rem;
  }
}

@media (max-width: 480px) {
  .hero-title {
    font-size: 2rem;
  }

  .hero-subtitle {
    font-size: 1.2rem;
  }

  .slider-image-container {
    max-width: 400px;
    max-height: 250px;
  }

  .slider-image {
    max-height: 250px;
  }

  .slider-button {
    width: 1.5rem;
    height: 1.5rem;
    font-size: 0.7rem;
  }

  .pause-play-button {
    width: 35px;
    height: 35px;
    font-size: 0.7rem;
  }
}

/* 4K and large screens */
@media (min-width: 1921px) {
  .hero-title {
    font-size: 4rem; /* Slightly reduced for balance */
  }

  .hero-subtitle {
    font-size: 2rem;
  }

  .slider-image-container {
    max-width: 800px;
    max-height: 450px;
  }

  .slider-image {
    max-height: 450px;
  }

  .slider-button {
    width: 3rem;
    height: 3rem;
    font-size: 1.2rem;
  }

  .pause-play-button {
    width: 60px;
    height: 60px;
    font-size: 1.2rem;
  }
}
</style>
