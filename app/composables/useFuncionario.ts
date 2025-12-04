import type { Funcionario } from '../../types/funcionario'

export const useFuncionario = () => {
  const { supabase } = useAuth()
  const funcionarios = ref<Funcionario[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  const buscarFuncionarios = async () => {
    loading.value = true
    error.value = null

    try {
      const { data, error: supabaseError } = await supabase
        .from('funcionarios')
        .select('*')
        .order('created_at', { ascending: false })

      if (supabaseError) throw supabaseError

      funcionarios.value = data || []
    } catch (err: any) {
      error.value = err.message || 'Erro ao buscar funcionários'
      console.error('Erro ao buscar funcionários:', err)
    } finally {
      loading.value = false
    }
  }

  return {
    funcionarios,
    loading,
    error,
    buscarFuncionarios
  }
}
