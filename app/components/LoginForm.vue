<template>
  <div class="bg-secondary-900/50 backdrop-blur-sm border border-secondary-800/50 rounded-2xl p-6 sm:p-8 shadow-2xl max-w-md mx-auto">
    <!-- Tab Buttons -->
    <div class="flex gap-1 sm:gap-2 mb-8 border-b border-secondary-800">
      <button
        type="button"
        @click="switchTab('login')"
        :class="[
          'flex-1 sm:flex-none px-4 sm:px-6 py-3 font-semibold transition-all duration-200 text-sm sm:text-base',
          activeTab === 'login'
            ? 'text-primary-500 border-b-2 border-primary-500'
            : 'text-gray-400 hover:text-gray-300'
        ]"
      >
        Login
      </button>
      <button
        type="button"
        @click="switchTab('signup')"
        :class="[
          'flex-1 sm:flex-none px-4 sm:px-6 py-3 font-semibold transition-all duration-200 text-sm sm:text-base',
          activeTab === 'signup'
            ? 'text-primary-500 border-b-2 border-primary-500'
            : 'text-gray-400 hover:text-gray-300'
        ]"
      >
        Criar Conta
      </button>
    </div>

    <!-- Login Form -->
    <form v-if="activeTab === 'login'" @submit.prevent="handleLogin" class="space-y-5">
      <Input
        v-model="loginForm.email"
        type="email"
        label="Email"
        placeholder="seu@email.com"
        :disabled="loading"
        :error="loginForm.email && !isValidEmail(loginForm.email) ? 'Email inválido' : ''"
        required
      />
      
      <div>
        <Input
          v-model="loginForm.senha"
          type="password"
          label="Senha"
          placeholder="••••••••"
          :disabled="loading"
          :error="loginForm.senha && !isValidPassword(loginForm.senha) ? 'Mínimo 6 caracteres' : ''"
          required
        />
        <div class="mt-2 text-right">
          <a href="#" class="text-sm text-primary-500 hover:text-primary-400 transition-colors">
            Esqueceu a senha?
          </a>
        </div>
      </div>

      <!-- Remember Me -->
      <div class="flex items-center gap-3">
        <input 
          type="checkbox" 
          id="remember" 
          v-model="rememberMe"
          :disabled="loading"
          class="w-4 h-4 rounded border-secondary-700 bg-secondary-950 text-primary-500 focus:ring-primary-500 focus:ring-offset-0"
        />
        <label for="remember" class="text-sm text-gray-400">
          Lembrar de mim
        </label>
      </div>
      
      <Botao 
        type="submit" 
        variant="primary" 
        size="lg" 
        class="w-full mt-6"
        :disabled="loading"
      >
        <span v-if="loading" class="flex items-center justify-center gap-2">
          <svg class="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          Entrando...
        </span>
        <span v-else>Entrar</span>
      </Botao>

      <!-- Error Message (Login) -->
      <div v-if="authError" class="mt-4 p-3 sm:p-4 bg-error-500/10 border border-error-500/30 rounded-lg animate-fade-in">
        <p class="text-error-400 text-xs sm:text-sm leading-relaxed">{{ authError }}</p>
      </div>

      <!-- Success Message (Login) -->
      <div v-if="successMessage" class="mt-4 p-3 sm:p-4 bg-success-500/10 border border-success-500/30 rounded-lg animate-fade-in">
        <p class="text-success-400 text-xs sm:text-sm leading-relaxed">{{ successMessage }}</p>
      </div>
    </form>

    <!-- Signup Form -->
    <form v-if="activeTab === 'signup'" @submit.prevent="handleSignup" class="space-y-5">
      <Input
        v-model="signupForm.nome"
        type="text"
        label="Nome Completo"
        placeholder="Digite seu nome completo"
        :disabled="loading"
        :error="signupForm.nome && signupForm.nome.trim().length < 3 ? 'Mínimo 3 caracteres' : ''"
        required
      />

      <Input
        v-model="signupForm.email"
        type="email"
        label="Email"
        placeholder="seu@email.com"
        :disabled="loading"
        :error="signupForm.email && !isValidEmail(signupForm.email) ? 'Email inválido' : ''"
        required
      />
      
      <Input
        v-model="signupForm.senha"
        type="password"
        label="Senha"
        placeholder="Mínimo 8 caracteres"
        :hint="!signupForm.senha ? 'Use letras, números e símbolos para maior segurança' : ''"
        :error="signupForm.senha && signupForm.senha.length < 8 ? 'Mínimo 8 caracteres' : ''"
        :disabled="loading"
        required
      />

      <Input
        v-model="signupForm.confirmaSenha"
        type="password"
        label="Confirmar Senha"
        placeholder="Digite a senha novamente"
        :error="signupForm.senha !== signupForm.confirmaSenha && signupForm.confirmaSenha ? 'As senhas não conferem' : ''"
        :disabled="loading"
        required
      />

      <!-- Terms -->
      <div class="flex items-start gap-3">
        <input 
          type="checkbox" 
          id="terms" 
          v-model="acceptTerms"
          :disabled="loading"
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
        class="w-full mt-6"
        :disabled="loading || !acceptTerms || signupForm.senha !== signupForm.confirmaSenha"
      >
        <span v-if="loading" class="flex items-center justify-center gap-2">
          <svg class="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          Criando conta...
        </span>
        <span v-else>Criar Conta</span>
      </Botao>

      <!-- Error Message (Signup) -->
      <div v-if="authError" class="mt-4 p-3 sm:p-4 bg-error-500/10 border border-error-500/30 rounded-lg animate-fade-in">
        <p class="text-error-400 text-xs sm:text-sm leading-relaxed">{{ authError }}</p>
      </div>

      <!-- Success Message (Signup) -->
      <div v-if="successMessage" class="mt-4 p-3 sm:p-4 bg-success-500/10 border border-success-500/30 rounded-lg animate-fade-in">
        <p class="text-success-400 text-xs sm:text-sm leading-relaxed">{{ successMessage }}</p>
      </div>
    </form>

    <!-- Divider -->
    <div :class="['relative', authError || successMessage ? 'mt-6 mb-6' : 'my-8']">
      <div class="absolute inset-0 flex items-center">
        <div class="w-full border-t border-secondary-700"></div>
      </div>
      <div class="relative flex justify-center text-xs sm:text-sm">
        <span class="px-4 bg-gradient-to-br from-secondary-900 via-secondary-800 to-secondary-950 text-gray-400">ou</span>
      </div>
    </div>

    <!-- Social Login -->
    <div class="space-y-3">
      <button type="button" class="w-full flex items-center justify-center gap-2 sm:gap-3 px-4 sm:px-6 py-3 bg-secondary-800/50 hover:bg-secondary-700/50 border border-secondary-700 rounded-xl transition-all duration-200 text-white font-medium text-sm sm:text-base">
        <svg class="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
          <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
          <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
          <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
          <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
        </svg>
        Continuar com Google
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import Input from './Input.vue'
import Botao from './Botao.vue'

const router = useRouter()
const { signIn, signUp, loading } = useAuth()

const activeTab = ref<'login' | 'signup'>('login')

const loginForm = ref({
  email: '',
  senha: ''
})

const signupForm = ref({
  nome: '',
  email: '',
  senha: '',
  confirmaSenha: ''
})

const rememberMe = ref(false)
const acceptTerms = ref(false)
const authError = ref<string | null>(null)
const successMessage = ref<string | null>(null)

// Função para trocar de aba e limpar mensagens
const switchTab = (tab: 'login' | 'signup') => {
  activeTab.value = tab
  authError.value = null
  successMessage.value = null
}

// Limpar mensagens de erro quando o usuário começar a digitar
watch([() => loginForm.value.email, () => loginForm.value.senha], () => {
  if (activeTab.value === 'login') {
    authError.value = null
    successMessage.value = null
  }
})

watch([() => signupForm.value.nome, () => signupForm.value.email, () => signupForm.value.senha, () => signupForm.value.confirmaSenha], () => {
  if (activeTab.value === 'signup') {
    authError.value = null
    successMessage.value = null
  }
})

// Função para validar email
const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

// Função para validar senha
const isValidPassword = (password: string): boolean => {
  return password.length >= 6
}

const handleLogin = async () => {
  authError.value = null
  successMessage.value = null

  // Validação: campos vazios
  if (!loginForm.value.email || !loginForm.value.senha) {
    authError.value = 'Por favor, preencha todos os campos'
    return
  }

  // Validação: email válido
  if (!isValidEmail(loginForm.value.email)) {
    authError.value = 'Por favor, insira um email válido'
    return
  }

  // Validação: senha mínima
  if (!isValidPassword(loginForm.value.senha)) {
    authError.value = 'A senha deve ter no mínimo 6 caracteres'
    return
  }

  const result = await signIn(loginForm.value.email, loginForm.value.senha)

  if (result.success) {
    successMessage.value = 'Login realizado com sucesso!'
    
    // Redirecionar após 1 segundo
    setTimeout(() => {
      router.push('/')
    }, 1000)
  } else {
    // Traduzir mensagens de erro comuns
    if (result.error?.includes('Invalid login credentials')) {
      authError.value = 'Email ou senha incorretos. Verifique suas credenciais e tente novamente.'
    } else if (result.error?.includes('Email not confirmed')) {
      authError.value = 'Por favor, confirme seu email antes de fazer login. Verifique sua caixa de entrada.'
    } else if (result.error?.includes('Invalid email')) {
      authError.value = 'Email inválido. Por favor, verifique o formato do email.'
    } else if (result.error?.includes('Too many requests')) {
      authError.value = 'Muitas tentativas de login. Por favor, aguarde alguns minutos e tente novamente.'
    } else {
      authError.value = result.error || 'Erro ao fazer login. Tente novamente mais tarde.'
    }
  }
}

const handleSignup = async () => {
  authError.value = null
  successMessage.value = null

  // Validação: campos vazios
  if (!signupForm.value.nome || !signupForm.value.email || !signupForm.value.senha || !signupForm.value.confirmaSenha) {
    authError.value = 'Por favor, preencha todos os campos'
    return
  }

  // Validação: nome mínimo
  if (signupForm.value.nome.trim().length < 3) {
    authError.value = 'O nome deve ter no mínimo 3 caracteres'
    return
  }

  // Validação: email válido
  if (!isValidEmail(signupForm.value.email)) {
    authError.value = 'Por favor, insira um email válido'
    return
  }

  // Validação: senha mínima
  if (signupForm.value.senha.length < 8) {
    authError.value = 'A senha deve ter no mínimo 8 caracteres'
    return
  }

  // Validação: senhas conferem
  if (signupForm.value.senha !== signupForm.value.confirmaSenha) {
    authError.value = 'As senhas não conferem. Por favor, digite a mesma senha nos dois campos.'
    return
  }

  // Validação: termos aceitos
  if (!acceptTerms.value) {
    authError.value = 'Você precisa aceitar os termos de uso para criar uma conta'
    return
  }

  const result = await signUp(signupForm.value.email, signupForm.value.senha, {
    nome: signupForm.value.nome
  })

  if (result.success) {
    // Verificar se o usuário já está logado (login automático)
    const { session } = useAuth()
    
    if (session.value) {
      // Se já está logado, redirecionar para a página principal
      successMessage.value = 'Conta criada com sucesso! Redirecionando...'
      
      setTimeout(() => {
        router.push('/')
      }, 1500)
    } else {
      // Se precisa confirmar email, mostrar mensagem
      successMessage.value = 'Conta criada com sucesso! Verifique seu email para confirmar.'
      
      // Limpar formulário
      signupForm.value = {
        nome: '',
        email: '',
        senha: '',
        confirmaSenha: ''
      }
      acceptTerms.value = false

      // Mudar para aba de login após 3 segundos
      setTimeout(() => {
        activeTab.value = 'login'
        successMessage.value = 'Agora você pode fazer login!'
      }, 3000)
    }
  } else {
    // Traduzir mensagens de erro comuns
    if (result.error?.includes('User already registered')) {
      authError.value = 'Este email já está cadastrado. Tente fazer login ou use outro email.'
    } else if (result.error?.includes('Password should be at least')) {
      authError.value = 'A senha deve ter no mínimo 8 caracteres'
    } else if (result.error?.includes('Invalid email')) {
      authError.value = 'Email inválido. Por favor, verifique o formato do email.'
    } else if (result.error?.includes('Password is too weak')) {
      authError.value = 'Senha muito fraca. Use letras, números e símbolos para maior segurança.'
    } else {
      authError.value = result.error || 'Erro ao criar conta. Tente novamente mais tarde.'
    }
  }
}
</script>
