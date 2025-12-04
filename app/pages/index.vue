<template>
  <div class="relative overflow-hidden">
    <!-- Background Effects -->
    <div class="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,134,51,0.12),transparent_50%)]"></div>
    <div class="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(255,134,51,0.08),transparent_50%)]"></div>

    <!-- Main Content -->
    <div class="relative max-w-5xl mx-auto w-full pt-12 md:pt-16 pb-16 md:pb-20">
      <!-- Header -->
      <div class="mb-6 md:mb-8">
        <h1 class="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-2">
          Lista de Funcionários
        </h1>
        <p class="text-gray-400 text-base md:text-lg">
          Gerencie todos os funcionários cadastrados no sistema
        </p>
      </div>

      <!-- Tabela de Funcionários -->
      <TabelaFuncionarios />
    </div>
  </div>
</template>

<script setup lang="ts">
// Layout já está sendo aplicado pelo app.vue
</script>
