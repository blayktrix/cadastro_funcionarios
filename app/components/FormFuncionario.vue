<template>
  <div class="bg-secondary-900/50 backdrop-blur-sm border border-secondary-800/50 rounded-2xl p-8 shadow-2xl">
    <form @submit.prevent="handleSubmit" class="space-y-8">
      <Input 
        v-model="formData.nome" 
        label="Nome Completo" 
        placeholder="Digite o nome completo"
        required
      />
      
      <BaseDropdown
        v-model="formData.cargo"
        :options="cargoOptions"
        label="Cargo"
        placeholder="Selecione o cargo"
        required
      />
      
      <Input 
        :model-value="formData.endereco || ''"
        @update:model-value="formData.endereco = $event || null"
        label="Endereço" 
        placeholder="Digite o endereço (opcional)"
      />
      
      <Input 
        v-model="formData.email" 
        type="email" 
        label="Email" 
        placeholder="email@exemplo.com"
        required
      />
      
      <Input 
        v-model="salarioString" 
        type="number" 
        label="Salário" 
        placeholder="0.00"
        step="0.01"
        min="0"
        required
      />

      <Botao 
        type="submit" 
        variant="primary" 
        size="lg" 
        class="w-full"
        :disabled="loading"
      >
        {{ loading ? 'Salvando...' : (isNovo ? 'Salvar' : 'Editar') }}
      </Botao>
    </form>
  </div>
</template>

<script setup lang="ts">
import type { Funcionario, FuncionarioInsert } from '../../types/funcionario'

interface Props {
  isNovo?: boolean
  funcionarioInicial?: Funcionario | null
}

const props = withDefaults(defineProps<Props>(), {
  isNovo: true,
  funcionarioInicial: null
})

const { criarFuncionario, atualizarFuncionario, loading } = useFuncionario()
const toast = useToast()
const router = useRouter()

const cargoOptions = [
  'Product Manager — lidera roadmap e priorização de produto',
  'Desenvolvedor(a) Full Stack — cria e mantém APIs e front-end',
  'Designer UI/UX — pesquisa, prototipação e design de interface',
  'Cientista de Dados — modelagem, métricas e insights de negócio',
  'Engenheiro(a) DevOps — CI/CD, observabilidade e infraestrutura',
  'Gerente de Operações — processos, SLAs e eficiência operacional',
  'Analista Financeiro(a) — DRE, fluxo de caixa e KPIs financeiros',
  'Especialista de RH — R&S, onboarding e desenvolvimento',
  'Executivo(a) de Contas (Vendas) — prospecção, negociação e fechamento',
  'Coordenador(a) de Marketing de Performance — mídia paga e atribuição'
]

const formData = ref<FuncionarioInsert>({
  nome: props.funcionarioInicial?.nome || '',
  cargo: props.funcionarioInicial?.cargo || '',
  endereco: props.funcionarioInicial?.endereco || null,
  email: props.funcionarioInicial?.email || '',
  salario: props.funcionarioInicial?.salario || 0
})

// Atualiza o formulário quando funcionarioInicial mudar
watch(() => props.funcionarioInicial, (novoFuncionario) => {
  if (novoFuncionario) {
    formData.value = {
      nome: novoFuncionario.nome,
      cargo: novoFuncionario.cargo,
      endereco: novoFuncionario.endereco,
      email: novoFuncionario.email,
      salario: novoFuncionario.salario
    }
  }
})

const salarioString = computed({
  get: () => formData.value.salario.toString(),
  set: (value: string) => {
    formData.value.salario = parseFloat(value) || 0
  }
})

const resetForm = () => {
  formData.value = {
    nome: '',
    cargo: '',
    endereco: null,
    email: '',
    salario: 0
  }
}

const handleSubmit = async () => {
  if (props.isNovo) {
    const result = await criarFuncionario(formData.value)
    
    if (result.success) {
      toast.success('Funcionário cadastrado com sucesso!')
      resetForm()
    } else {
      toast.error(result.error || 'Erro ao cadastrar funcionário')
    }
  } else {
    if (!props.funcionarioInicial?.id) {
      toast.error('ID do funcionário não encontrado')
      return
    }

    const result = await atualizarFuncionario(props.funcionarioInicial.id, formData.value)
    
    if (result.success) {
      toast.success('Funcionário atualizado com sucesso!')
      router.push('/')
    } else {
      toast.error(result.error || 'Erro ao atualizar funcionário')
    }
  }
}
</script>
