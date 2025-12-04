<template>
  <div class="flex flex-col min-h-screen bg-background-dark">
    <!-- Header -->
    <Header />

    <!-- Main Content -->
    <main class="flex-grow container mx-auto px-8 md:px-12 lg:px-16 xl:px-20 py-6">
      <slot />
    </main>

    <!-- Footer -->
    <Footer />
  </div>
</template>

<script setup lang="ts">
// Componentes são auto-importados pelo Nuxt
</script>
