<template>
  <div class="flex flex-col min-h-screen bg-background-dark">
    <!-- Header -->
    <Header />

    <!-- Main Content -->
    <main class="flex-grow">
      <slot />
    </main>

    <!-- Footer -->
    <Footer />
  </div>
</template>

<script setup lang="ts">
import Header from '../componentes/Header.vue'
import Footer from '../componentes/Footer.vue'
</script>
