<template>
  <div class="w-full">
    <!-- Modal de Confirmação -->
    <ModalConfirmacao
      :is-open="modalAberto"
      titulo="Deletar Funcionário"
      :mensagem="`Tem certeza que deseja deletar ${funcionarioParaDeletar?.nome}? Esta ação não pode ser desfeita.`"
      texto-botao-confirmar="Deletar"
      @fechar="fecharModal"
      @confirmar="confirmarDelecao"
    />
    <!-- Loading State -->
    <div v-if="loading" class="flex justify-center items-center py-12">
      <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
    </div>

    <!-- Error State -->
    <div v-else-if="error" class="bg-red-500/10 border border-red-500/20 rounded-xl p-6 text-center">
      <p class="text-red-400">{{ error }}</p>
      <button 
        @click="buscarFuncionarios" 
        class="mt-4 px-6 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded-lg transition-colors"
      >
        Tentar Novamente
      </button>
    </div>

    <!-- Empty State -->
    <div v-else-if="funcionarios.length === 0" class="bg-secondary-900/50 border border-secondary-800/50 rounded-xl p-12 text-center">
      <svg class="w-16 h-16 text-gray-600 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/>
      </svg>
      <p class="text-gray-400 text-lg">Nenhum funcionário cadastrado</p>
    </div>

    <!-- Data Display -->
    <div v-else>
      <!-- Table - Desktop -->
      <div class="hidden md:block bg-secondary-900/50 border border-secondary-800/50 rounded-xl overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full">
            <thead class="bg-secondary-800/50 border-b border-secondary-700">
              <tr>
                <th class="px-6 py-4 text-left text-sm font-semibold text-gray-300">Nome</th>
                <th class="px-6 py-4 text-left text-sm font-semibold text-gray-300">Cargo</th>
                <th class="px-6 py-4 text-left text-sm font-semibold text-gray-300">Email</th>
                <th class="px-6 py-4 text-center text-sm font-semibold text-gray-300">Ações</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-secondary-800/50">
              <tr 
                v-for="funcionario in funcionarios" 
                :key="funcionario.id"
                class="hover:bg-secondary-800/30 transition-colors"
              >
                <td class="px-6 py-4 text-white">{{ funcionario.nome }}</td>
                <td class="px-6 py-4 text-gray-300">{{ funcionario.cargo }}</td>
                <td class="px-6 py-4 text-gray-400">{{ funcionario.email }}</td>
                <td class="px-6 py-4 text-center">
                  <div class="flex items-center justify-center gap-2">
                    <NuxtLink 
                      :to="`/funcionario/${funcionario.id}`"
                      class="inline-flex items-center gap-2 px-4 py-2 bg-primary-500/10 hover:bg-primary-500/20 text-primary-400 rounded-lg transition-colors"
                    >
                      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/>
                      </svg>
                      Editar
                    </NuxtLink>
                    <button
                      @click="abrirModalDeletar(funcionario)"
                      class="inline-flex items-center gap-2 px-4 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-lg transition-colors"
                    >
                      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                      </svg>
                      Deletar
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Cards - Mobile -->
      <div class="md:hidden space-y-4">
        <div 
          v-for="funcionario in funcionarios" 
          :key="funcionario.id"
          class="bg-secondary-900/50 border border-secondary-800/50 rounded-xl p-4 hover:border-primary-500/30 transition-all"
        >
          <div class="space-y-3">
            <div>
              <p class="text-xs text-gray-500 uppercase tracking-wide mb-1">Nome</p>
              <p class="text-white font-medium">{{ funcionario.nome }}</p>
            </div>
            <div>
              <p class="text-xs text-gray-500 uppercase tracking-wide mb-1">Cargo</p>
              <p class="text-gray-300">{{ funcionario.cargo }}</p>
            </div>
            <div>
              <p class="text-xs text-gray-500 uppercase tracking-wide mb-1">Email</p>
              <p class="text-gray-400 text-sm break-all">{{ funcionario.email }}</p>
            </div>
            <div class="pt-2 border-t border-secondary-800/50 flex gap-2">
              <NuxtLink 
                :to="`/funcionario/${funcionario.id}`"
                class="flex items-center justify-center gap-2 flex-1 px-4 py-2 bg-primary-500/10 hover:bg-primary-500/20 text-primary-400 rounded-lg transition-colors"
              >
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/>
                </svg>
                Editar
              </NuxtLink>
              <button
                @click="abrirModalDeletar(funcionario)"
                class="flex items-center justify-center gap-2 flex-1 px-4 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-lg transition-colors"
              >
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                </svg>
                Deletar
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Funcionario } from '../../types/funcionario'

const { funcionarios, loading, error, buscarFuncionarios, deletarFuncionario } = useFuncionario()
const toast = useToast()

const modalAberto = ref(false)
const funcionarioParaDeletar = ref<Funcionario | null>(null)

const abrirModalDeletar = (funcionario: Funcionario) => {
  funcionarioParaDeletar.value = funcionario
  modalAberto.value = true
}

const fecharModal = () => {
  modalAberto.value = false
  funcionarioParaDeletar.value = null
}

const confirmarDelecao = async () => {
  if (!funcionarioParaDeletar.value) return

  const result = await deletarFuncionario(funcionarioParaDeletar.value.id)

  if (result.success) {
    toast.success('Funcionário deletado com sucesso!')
    fecharModal()
  } else {
    toast.error(result.error || 'Erro ao deletar funcionário')
  }
}

onMounted(() => {
  buscarFuncionarios()
})
</script>
