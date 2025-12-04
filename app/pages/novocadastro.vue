<template>
  <div class="relative min-h-[calc(100vh-80px)] flex items-center justify-center overflow-hidden">
    <!-- Background Effects -->
    <div class="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,134,51,0.08),transparent_70%)]"></div>

    <!-- Content -->
    <div class="relative container mx-auto px-6 py-12">
      <div class="max-w-xl mx-auto">
        <!-- Header -->
        <div class="text-center mb-8">
          <h1 class="text-4xl font-bold text-white mb-3">Crie sua conta</h1>
          <p class="text-gray-400">Comece gratuitamente em poucos segundos</p>
        </div>

        <!-- Form Card -->
        <div class="bg-secondary-900/50 backdrop-blur-sm border border-secondary-800/50 rounded-2xl p-8 shadow-2xl">
          <form @submit.prevent="handleSubmit" class="space-y-6">
            <Input 
              v-model="nome" 
              label="Nome Completo" 
              placeholder="Digite seu nome completo"
              required
            />
            
            <Input 
              v-model="email" 
              type="email" 
              label="Email" 
              placeholder="seu@email.com"
              required
            />
            
            <Input 
              v-model="senha" 
              type="password" 
              label="Senha" 
              placeholder="Mínimo 8 caracteres"
              hint="Use letras, números e símbolos para maior segurança"
              required
            />

            <Input 
              v-model="confirmaSenha" 
              type="password" 
              label="Confirmar Senha" 
              placeholder="Digite a senha novamente"
              :error="senha !== confirmaSenha && confirmaSenha ? 'As senhas não conferem' : ''"
              required
            />

            <!-- Terms -->
            <div class="flex items-start gap-3">
              <input 
                type="checkbox" 
                id="terms" 
                v-model="acceptTerms"
                class="mt-1 w-4 h-4 rounded border-secondary-700 bg-secondary-950 text-primary-500 focus:ring-primary-500 focus:ring-offset-0"
                required
              />
              <label for="terms" class="text-sm text-gray-400">
                Eu aceito os 
                <a href="#" class="text-primary-500 hover:text-primary-400 transition-colors">Termos de Uso</a> 
                e a 
                <a href="#" class="text-primary-500 hover:text-primary-400 transition-colors">Política de Privacidade</a>
              </label>
            </div>

            <Botao 
              type="submit" 
              variant="primary" 
              size="lg" 
              class="w-full"
              :disabled="!acceptTerms || senha !== confirmaSenha"
            >
              Criar Conta
            </Botao>
          </form>

          <!-- Divider -->
          <div class="relative my-6">
            <div class="absolute inset-0 flex items-center">
              <div class="w-full border-t border-secondary-800"></div>
            </div>
            <div class="relative flex justify-center text-sm">
              <span class="px-4 bg-secondary-900/50 text-gray-400">ou</span>
            </div>
          </div>

          <!-- Social Login -->
          <div class="space-y-3">
            <button type="button" class="w-full flex items-center justify-center gap-3 px-6 py-3 bg-secondary-800/50 hover:bg-secondary-700/50 border border-secondary-700 rounded-xl transition-all duration-200 text-white font-medium">
              <svg class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              Continuar com Google
            </button>
          </div>
        </div>

        <!-- Footer Link -->
        <div class="mt-6 text-center">
          <p class="text-gray-400 text-sm">
            Já tem uma conta? 
            <NuxtLink to="/login" class="text-primary-500 hover:text-primary-400 font-semibold transition-colors">
              Faça login
            </NuxtLink>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import Input from '../componentes/Input.vue'
import Botao from '../componentes/Botao.vue'
import { ref } from 'vue'

const nome = ref('')
const email = ref('')
const senha = ref('')
const confirmaSenha = ref('')
const acceptTerms = ref(false)

const handleSubmit = () => {
  if (senha.value !== confirmaSenha.value) {
    console.warn('As senhas não conferem')
    return
  }
  
  if (!acceptTerms.value) {
    console.warn('Você precisa aceitar os termos')
    return
  }

  // Placeholder: aqui você chamará sua API de cadastro
  console.log('Cadastrar', { 
    nome: nome.value, 
    email: email.value,
    senha: senha.value 
  })
  
  // Reset form
  nome.value = ''
  email.value = ''
  senha.value = ''
  confirmaSenha.value = ''
  acceptTerms.value = false
}
</script>
