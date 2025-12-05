<template>
  <div class="relative min-h-[calc(100vh-80px)] flex items-center justify-center overflow-hidden">
    <!-- Background Effects -->
    <div class="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,134,51,0.08),transparent_70%)]"></div>

    <!-- Content -->
    <div class="relative container mx-auto px-6 py-12">
      <div class="max-w-xl mx-auto">
        <!-- Loading State -->
        <div v-if="loading" class="flex justify-center items-center py-12">
          <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
        </div>

        <!-- Error State -->
        <div v-else-if="error" class="bg-red-500/10 border border-red-500/20 rounded-xl p-6 text-center">
          <p class="text-red-400 mb-4">{{ error }}</p>
          <Botao @click="router.push('/')" variant="primary">
            Voltar para Lista
          </Botao>
        </div>

        <!-- Form -->
        <div v-else-if="funcionario">
          <!-- Header -->
          <div class="text-center mb-8">
            <h1 class="text-4xl font-bold text-white mb-3">Editar Funcionário</h1>
            <p class="text-gray-400">Atualize as informações do funcionário</p>
          </div>

          <!-- Form Funcionário -->
          <FormFuncionario :is-novo="false" :funcionario-inicial="funcionario" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Funcionario } from '../../../types/funcionario'

const route = useRoute()
const router = useRouter()
const { funcionarios, buscarFuncionarioPorId, loading, error } = useFuncionario()

const funcionario = ref<Funcionario | null>(null)

onMounted(async () => {
  const id = parseInt(route.params.id as string)

  if (isNaN(id)) {
    error.value = 'ID inválido'
    return
  }

  // Tenta pegar do estado global primeiro (cache)
  const funcionarioCache = funcionarios.value.find(f => f.id === id)

  if (funcionarioCache) {
    funcionario.value = funcionarioCache
  } else {
    // Se não encontrou no cache, busca do Supabase
    const result = await buscarFuncionarioPorId(id)
    
    if (result.success && result.data) {
      funcionario.value = result.data
    }
  }
})
</script>
