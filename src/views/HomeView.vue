<!-- Home.vue -->
<template>
  <div class="home-page">
    <HeaderNav />
    <HeroSection />
    <WelcomeSection />
    <AdvantageSection />
    <ExpertiseSection />
    <MonthlyReportSection />
    <LuxuryBuildSection />
    <CityProperties />
    <FooterSection />
  </div>
</template>

<script setup>
import HeaderNav from "@/components/HeaderNav.vue";
import HeroSection from "@/components/HeroSection.vue";
import FooterSection from "@/components/FooterSection.vue";
import WelcomeSection from "@/components/WelcomeSection.vue";
import AdvantageSection from "@/components/AdvantageSection.vue";
import CityProperties from "@/components/CityProperties.vue";
import ExpertiseSection from "@/components/ExpertiseSection.vue";
import MonthlyReportSection from "@/components/MonthlyReportSection.vue";
import LuxuryBuildSection from "@/components/LuxuryBuildSection.vue";
</script>

<style scoped>
.home-page {
  min-height: 100vh;
  position: relative;
  overflow: visible;
}

.content-wrapper {
  position: relative;
  z-index: 100;
}

.content-wrapper.no-scroll {
  overflow: hidden;
  height: 100vh;
  position: fixed;
  width: 100%;
}
</style>
