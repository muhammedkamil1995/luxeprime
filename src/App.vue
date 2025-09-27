<template>
  <div id="app">
    <router-view />
  </div>
</template>

<script setup>
import { provide, ref } from "vue";

const isMenuOpen = ref(false);

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value;
};
const closeMenu = () => {
  isMenuOpen.value = false;
};

provide("menuState", {
  isMenuOpen,
  toggleMenu,
  closeMenu,
});
</script>

<style>
#app {
  min-height: 100vh;
  overflow: hidden;
}

#app.menu-open {
  overflow: hidden; /* keep page locked when menu is open */
}
</style>
