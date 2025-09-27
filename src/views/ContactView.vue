<template>
  <HeaderNav />
  <section class="contact-hero">
    <div class="background-image-wrapper">
      <img
        src="@/assets/images/contact-hero.png"
        alt="Contact Hero"
        class="hero-bg"
        @error="handleImageError"
      />
      <div class="overlay"></div>
    </div>
    <div class="hero-content">
      <h1 class="hero-title">Contact Us</h1>
      <p class="hero-subtitle">Let's Build Your Dream Together</p>
    </div>
  </section>

  <section class="contact-section">
    <div class="contact-content-wrapper">
      <div class="contact-grid">
        <div class="contact-info">
          <h2 class="section-title">Get In Touch</h2>
          <div class="info-list">
            <div class="info-item">
              <i class="fas fa-map-marker-alt"></i>
              <div>
                <h3>Address</h3>
                <p>123 Luxe Street, Prime City, PC 12345</p>
              </div>
            </div>
            <div class="info-item">
              <i class="fab fa-whatsapp"></i>
              <div>
                <h3>WhatsApp</h3>
                <p>+234 706 044 8901</p>
                <a
                  href="https://wa.me/2347060448901?text=Hi%20Luxeprime%20Homes%2C%20I'm%20interested%20in%20your%20services."
                  class="whatsapp-link"
                  target="_blank"
                >
                  <i class="fas fa-paper-plane"></i> Start Chat
                </a>
              </div>
            </div>
            <div class="info-item">
              <i class="fas fa-phone"></i>
              <div>
                <h3>Phone</h3>
                <p>+234 706 044 8901</p>
              </div>
            </div>
            <div class="info-item">
              <i class="fas fa-envelope"></i>
              <div>
                <h3>Email</h3>
                <p>hello@luxeprime.com</p>
              </div>
            </div>
            <div class="info-item">
              <i class="fas fa-clock"></i>
              <div>
                <h3>Hours</h3>
                <p>Mon - Fri: 9AM - 6PM</p>
              </div>
            </div>
          </div>
        </div>
        <div class="contact-form">
          <h2 class="section-title">Send a Message</h2>
          <form @submit.prevent="submitForm">
            <div class="form-fields">
              <div class="form-group">
                <input type="text" v-model="form.name" placeholder="Your Name" required />
              </div>
              <div class="form-group">
                <input
                  type="email"
                  v-model="form.email"
                  placeholder="Your Email"
                  required
                />
              </div>
              <div class="form-group">
                <input type="tel" v-model="form.phone" placeholder="Your Phone" />
              </div>
              <div class="form-group">
                <textarea
                  v-model="form.message"
                  placeholder="Tell us about your dream home or project..."
                  rows="5"
                  required
                ></textarea>
              </div>
            </div>
            <button type="submit" class="submit-btn">
              <i class="fas fa-paper-plane"></i> Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  </section>

  <section class="map-section">
    <div class="map-content-wrapper">
      <h2 class="section-title">Find Us</h2>
      <div class="map-container">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.142870614298!2d-73.987319684591!3d40.758895979328!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a9b3117469%3A0xd134e199a405a163!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2sus!4v1630000000000"
          width="100%"
          height="400"
          style="border: 0; border-radius: 15px"
          allowfullscreen=""
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </div>
  </section>
  <FooterSection />
</template>

<script setup>
import { ref } from "vue";
import HeaderNav from "@/components/HeaderNav.vue";
import FooterSection from "@/components/FooterSection.vue";

const form = ref({
  name: "",
  email: "",
  phone: "",
  message: "",
});

const handleImageError = (event) => {
  console.error("Image failed to load:", event.target.src);
  event.target.src = "https://via.placeholder.com/800?text=Image+Not+Found";
};

const submitForm = () => {
  const whatsappNumber = "2347060448901";
  const message = `Hi Luxeprime Homes! My name is ${form.value.name}, email: ${form.value.email}, phone: ${form.value.phone}. Message: ${form.value.message}`;
  const encodedMessage = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
  window.open(whatsappUrl, "_blank");
  form.value = { name: "", email: "", phone: "", message: "" };
};
</script>

<style scoped>
@import url("https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Inter:wght@300;400;500;600;700&display=swap");
@import url("https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css");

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

.contact-hero {
  position: relative;
  height: 80vh;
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

.contact-section {
  padding: 6rem 0;
  background-color: var(--lp-c-accent-lightgray);
}

.contact-content-wrapper {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 2rem;
}

.contact-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: stretch;
}

.section-title {
  font-family: "Playfair Display", serif;
  font-size: 2.5rem;
  color: var(--lp-c-accent-darkgray);
  margin-bottom: 1.5rem;
  font-weight: 700;
  text-align: center;
}

.contact-info {
  background: var(--lp-c-white);
  padding: 2rem;
  border-radius: 20px;
  box-shadow: var(--lp-shadow);
  display: flex;
  flex-direction: column;
}

.info-list {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.info-item {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  padding: 0.75rem;
  border-radius: 12px;
  transition: var(--lp-transition);
}

.info-item:hover {
  background: rgba(56, 182, 255, 0.05);
}

.info-item i {
  font-size: 1.5rem;
  color: var(--lp-c-primary);
  width: 40px;
  margin-top: 0.25rem;
  flex-shrink: 0;
}

.info-item h3 {
  font-family: "Inter", sans-serif;
  color: var(--lp-c-accent-darkgray);
  margin: 0 0 0.25rem;
  font-size: 1.1rem;
  font-weight: 600;
}

.info-item p {
  margin: 0;
  color: var(--lp-c-accent-darkgray);
  font-size: 1rem;
  line-height: 1.5;
}

.whatsapp-link {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: #25d366;
  color: var(--lp-c-white);
  padding: 0.75rem 1.5rem;
  border-radius: 25px;
  text-decoration: none;
  font-weight: 500;
  font-size: 0.95rem;
  margin-top: 0.5rem;
  transition: var(--lp-transition);
}

.whatsapp-link:hover {
  background: #128c7e;
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(37, 211, 102, 0.3);
}

.contact-form {
  background: var(--lp-c-white);
  padding: 2rem;
  border-radius: 20px;
  box-shadow: var(--lp-shadow);
  display: flex;
  flex-direction: column;
}

.form-fields {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.form-group {
  flex: 1;
}

.form-group textarea {
  height: 100%;
  min-height: 140px;
}

.contact-form input,
.contact-form textarea {
  width: 100%;
  padding: 1rem 1.25rem;
  border: 2px solid #e2e8f0;
  border-radius: 12px;
  font-family: "Inter", sans-serif;
  font-size: 1rem;
  transition: var(--lp-transition);
  background: var(--lp-c-white);
  box-sizing: border-box;
}

.contact-form input:focus,
.contact-form textarea:focus {
  outline: none;
  border-color: var(--lp-c-primary);
  box-shadow: 0 0 0 3px rgba(56, 182, 255, 0.1);
}

.contact-form textarea {
  resize: vertical;
}

.submit-btn {
  width: 100%;
  padding: 1.25rem;
  background: linear-gradient(135deg, var(--lp-c-primary), var(--lp-c-secondary));
  color: var(--lp-c-white);
  border: none;
  border-radius: 12px;
  font-family: "Inter", sans-serif;
  font-weight: 600;
  font-size: 1.1rem;
  cursor: pointer;
  transition: var(--lp-transition);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  margin-top: 1rem;
}

.submit-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 25px rgba(56, 182, 255, 0.3);
}

.map-section {
  padding: 6rem 0;
  background-color: var(--lp-c-white);
}

.map-content-wrapper {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 2rem;
  text-align: center;
}

.map-container {
  border-radius: 20px;
  overflow: hidden;
  box-shadow: var(--lp-shadow);
  margin-top: 2rem;
}

/* Responsive */
@media (max-width: 1024px) {
  .contact-grid {
    grid-template-columns: 1fr;
    gap: 3rem;
  }

  .story-content-wrapper {
    grid-template-columns: 1fr;
    gap: 2rem;
    text-align: center;
  }

  .contact-info,
  .contact-form {
    min-height: auto;
  }
}

@media (max-width: 768px) {
  .contact-content-wrapper,
  .map-content-wrapper {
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

  .contact-info,
  .contact-form {
    padding: 1.5rem;
  }

  .info-item {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.5rem;
  }

  .info-item i {
    margin-top: 0;
  }

  .contact-section,
  .map-section {
    padding: 3rem 0;
  }

  .submit-btn {
    padding: 1rem;
    font-size: 1rem;
  }

  .contact-info,
  .contact-form {
    min-height: auto;
  }

  .form-fields {
    gap: 0.75rem;
  }

  .form-group {
    flex: none;
  }

  .form-group textarea {
    height: auto;
    min-height: 100px;
  }

  .submit-btn {
    margin-top: 0.75rem;
  }
}

@media (min-width: 1920px) {
  .hero-title {
    font-size: 5rem;
  }

  .hero-subtitle {
    font-size: 1.8rem;
  }

  .contact-content-wrapper,
  .map-content-wrapper {
    padding: 0 4rem;
  }

  .section-title {
    font-size: 3rem;
  }
}
</style>
