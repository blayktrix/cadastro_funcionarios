<template>
  <header class="sticky top-0 z-50 bg-secondary-900/80 backdrop-blur-md border-b border-primary-500/10 shadow-lg">
    <div class="container mx-auto px-6 lg:px-8">
      <div class="flex items-center justify-between h-20">
        <!-- Logo -->
        <NuxtLink to="/" class="flex items-center gap-3 group">
          <div class="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center shadow-lg shadow-primary-500/30 group-hover:shadow-primary-500/50 transition-all duration-300 group-hover:scale-105">
            <span class="text-white font-bold text-xl">K</span>
          </div>
          <span class="text-2xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">KIRO</span>
        </NuxtLink>

        <!-- Navigation Menu (desktop) -->
        <nav class="hidden md:flex items-center gap-2">
          <NuxtLink to="/" class="px-4 py-2 rounded-lg text-gray-300 hover:text-white hover:bg-secondary-800/50 transition-all duration-200 font-medium">
            Home
          </NuxtLink>
          <NuxtLink to="#features" class="px-4 py-2 rounded-lg text-gray-300 hover:text-white hover:bg-secondary-800/50 transition-all duration-200 font-medium">
            Recursos
          </NuxtLink>
          <NuxtLink to="#" class="px-4 py-2 rounded-lg text-gray-300 hover:text-white hover:bg-secondary-800/50 transition-all duration-200 font-medium">
            Sobre
          </NuxtLink>
          <NuxtLink to="#" class="px-4 py-2 rounded-lg text-gray-300 hover:text-white hover:bg-secondary-800/50 transition-all duration-200 font-medium">
            Contato
          </NuxtLink>
        </nav>

        <!-- Actions / Mobile Toggle -->
        <div class="flex items-center gap-3">
          <!-- User authenticated -->
          <div v-if="isAuthenticated" class="hidden md:flex items-center gap-3">
            <span class="text-gray-300 text-sm">{{ user?.email }}</span>
            <button 
              @click="handleLogout"
              :disabled="loading"
              class="bg-secondary-800/50 hover:bg-secondary-700/50 text-white px-4 py-2.5 rounded-lg transition-all duration-200 font-semibold border border-secondary-700"
            >
              {{ loading ? 'Saindo...' : 'Sair' }}
            </button>
          </div>

          <!-- User not authenticated -->
          <NuxtLink 
            v-else
            to="/login" 
            class="hidden md:inline-flex bg-gradient-to-r from-primary-500 to-primary-600 text-white px-6 py-2.5 rounded-lg hover:from-primary-600 hover:to-primary-700 transition-all duration-200 font-semibold shadow-lg shadow-primary-500/30 hover:shadow-primary-500/50"
          >
            Login
          </NuxtLink>

          <button @click="open = !open" aria-label="Abrir menu" class="md:hidden p-2 rounded-lg text-gray-300 hover:text-white hover:bg-secondary-800/50 transition-all">
            <svg v-if="!open" xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            <svg v-else xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>

      <!-- Mobile menu -->
      <transition
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="opacity-0 -translate-y-2"
        enter-to-class="opacity-100 translate-y-0"
        leave-active-class="transition duration-150 ease-in"
        leave-from-class="opacity-100 translate-y-0"
        leave-to-class="opacity-0 -translate-y-2"
      >
        <div v-if="open" class="md:hidden py-4 border-t border-secondary-800/50">
          <div class="flex flex-col space-y-1">
            <NuxtLink @click="open = false" to="/" class="px-4 py-3 rounded-lg text-gray-300 hover:text-white hover:bg-secondary-800/50 transition-all">Home</NuxtLink>
            <NuxtLink @click="open = false" to="#features" class="px-4 py-3 rounded-lg text-gray-300 hover:text-white hover:bg-secondary-800/50 transition-all">Recursos</NuxtLink>
            <NuxtLink @click="open = false" to="#" class="px-4 py-3 rounded-lg text-gray-300 hover:text-white hover:bg-secondary-800/50 transition-all">Sobre</NuxtLink>
            <NuxtLink @click="open = false" to="#" class="px-4 py-3 rounded-lg text-gray-300 hover:text-white hover:bg-secondary-800/50 transition-all">Contato</NuxtLink>
            
            <!-- Mobile Auth Actions -->
            <div v-if="isAuthenticated" class="pt-2 border-t border-secondary-800/50 mt-2">
              <div class="px-4 py-2 text-gray-400 text-sm">{{ user?.email }}</div>
              <button 
                @click="handleLogout" 
                :disabled="loading"
                class="w-full text-left px-4 py-3 rounded-lg text-gray-300 hover:text-white hover:bg-secondary-800/50 transition-all"
              >
                {{ loading ? 'Saindo...' : 'Sair' }}
              </button>
            </div>
            <NuxtLink 
              v-else
              @click="open = false" 
              to="/login" 
              class="mt-2 bg-gradient-to-r from-primary-500 to-primary-600 text-white px-4 py-3 rounded-lg font-semibold text-center shadow-lg shadow-primary-500/30"
            >
              Login
            </NuxtLink>
          </div>
        </div>
      </transition>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const open = ref(false)
const router = useRouter()
const { user, isAuthenticated, signOut, loading } = useAuth()

const handleLogout = async () => {
  const result = await signOut()
  
  if (result.success) {
    open.value = false
    router.push('/login')
  }
}
</script>
