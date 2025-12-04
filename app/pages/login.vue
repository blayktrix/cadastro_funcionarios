<template>
  <div class="relative min-h-[calc(100vh-80px)] flex items-center justify-center overflow-hidden">
    <!-- Background Effects -->
    <div class="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,134,51,0.08),transparent_70%)]"></div>

    <!-- Content -->
    <div class="relative container mx-auto px-6 py-12">
      <div class="max-w-md mx-auto">
        <!-- Header -->
        <div class="text-center mb-8">
          <h1 class="text-4xl font-bold text-white mb-3">Bem-vindo ao KIRO</h1>
          <p class="text-gray-400">Faça login ou crie sua conta</p>
        </div>

        <!-- Login Form -->
        <LoginForm />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import LoginForm from '../componentes/LoginForm.vue'
</script>
