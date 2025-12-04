<template>
  <div class="relative overflow-hidden">
    <!-- Background Effects -->
    <div class="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,134,51,0.12),transparent_50%)]"></div>
    <div class="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(255,134,51,0.08),transparent_50%)]"></div>

    <!-- Hero Section -->
    <div class="relative container mx-auto px-6 lg:px-8 py-24 md:py-32 lg:py-40">
      <div class="max-w-5xl mx-auto text-center">
        <!-- Badge -->
        <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20 mb-8">
          <span class="w-2 h-2 bg-primary-500 rounded-full animate-pulse"></span>
          <span class="text-primary-500 text-sm font-medium">Sistema de Autenticação Moderno</span>
        </div>

        <!-- Main Heading -->
        <h1 class="text-5xl md:text-6xl lg:text-7xl font-extrabold text-white mb-6 leading-tight">
          Autenticação
          <span class="bg-gradient-to-r from-primary-400 to-primary-600 bg-clip-text text-transparent"> Segura </span>
          e Simples
        </h1>

        <!-- Subtitle -->
        <p class="text-xl md:text-2xl text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed">
          Tudo que você precisa para gerenciar a autenticação dos seus usuários com segurança, rapidez e facilidade.
        </p>

        <!-- CTA Buttons -->
        <div class="flex flex-col sm:flex-row justify-center gap-4 mb-16">
          <NuxtLink 
            to="/login" 
            class="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white bg-gradient-to-r from-primary-500 to-primary-600 rounded-xl hover:from-primary-600 hover:to-primary-700 transition-all duration-200 shadow-xl shadow-primary-500/30 hover:shadow-primary-500/50 hover:scale-105"
          >
            Começar Agora
            <svg class="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"/>
            </svg>
          </NuxtLink>
          
          <a 
            href="#features" 
            class="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white bg-secondary-800/50 backdrop-blur-sm border-2 border-secondary-700 rounded-xl hover:bg-secondary-700/50 hover:border-primary-500/50 transition-all duration-200"
          >
            Saiba Mais
          </a>
        </div>

        <!-- Features Grid -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <!-- Feature 1 -->
          <div class="bg-secondary-900/50 backdrop-blur-sm border border-secondary-800/50 rounded-2xl p-6 hover:border-primary-500/30 transition-all duration-300 hover:transform hover:scale-105">
            <div class="w-12 h-12 bg-primary-500/10 rounded-xl flex items-center justify-center mb-4 mx-auto">
              <svg class="w-6 h-6 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>
              </svg>
            </div>
            <h3 class="text-white font-semibold mb-2">Segurança Avançada</h3>
            <p class="text-gray-400 text-sm">Criptografia de ponta a ponta para proteger seus dados</p>
          </div>

          <!-- Feature 2 -->
          <div class="bg-secondary-900/50 backdrop-blur-sm border border-secondary-800/50 rounded-2xl p-6 hover:border-primary-500/30 transition-all duration-300 hover:transform hover:scale-105">
            <div class="w-12 h-12 bg-primary-500/10 rounded-xl flex items-center justify-center mb-4 mx-auto">
              <svg class="w-6 h-6 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>
              </svg>
            </div>
            <h3 class="text-white font-semibold mb-2">Rápido e Eficiente</h3>
            <p class="text-gray-400 text-sm">Autenticação instantânea sem comprometer a segurança</p>
          </div>

          <!-- Feature 3 -->
          <div class="bg-secondary-900/50 backdrop-blur-sm border border-secondary-800/50 rounded-2xl p-6 hover:border-primary-500/30 transition-all duration-300 hover:transform hover:scale-105">
            <div class="w-12 h-12 bg-primary-500/10 rounded-xl flex items-center justify-center mb-4 mx-auto">
              <svg class="w-6 h-6 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"/>
              </svg>
            </div>
            <h3 class="text-white font-semibold mb-2">Fácil Integração</h3>
            <p class="text-gray-400 text-sm">Configure em minutos e comece a usar imediatamente</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// Layout já está sendo aplicado pelo app.vue
</script>
