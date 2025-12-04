<template>
  <div class="flex flex-col min-h-screen bg-gradient-to-br from-secondary-900 via-secondary-800 to-secondary-950">
    <NuxtRouteAnnouncer />

    <Header />

    <main class="flex-grow">
      <NuxtPage />
    </main>

    <Footer />
  </div>
</template>

<script setup lang="ts">
import Header from './componentes/Header.vue'
import Footer from './componentes/Footer.vue'

</script>
