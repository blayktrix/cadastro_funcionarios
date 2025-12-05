import type { Funcionario, FuncionarioInsert } from '../../types/funcionario'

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

  const buscarFuncionarioPorId = async (id: number) => {
    loading.value = true
    error.value = null

    try {
      const { data, error: supabaseError } = await supabase
        .from('funcionarios')
        .select('*')
        .eq('id', id)
        .single()

      if (supabaseError) throw supabaseError

      return { success: true, data }
    } catch (err: any) {
      error.value = err.message || 'Erro ao buscar funcionário'
      console.error('Erro ao buscar funcionário:', err)
      return { success: false, error: error.value }
    } finally {
      loading.value = false
    }
  }

  const criarFuncionario = async (funcionario: FuncionarioInsert) => {
    loading.value = true
    error.value = null

    try {
      const { data, error: supabaseError } = await supabase
        .from('funcionarios')
        .insert([funcionario])
        .select()
        .single()

      if (supabaseError) throw supabaseError

      return { success: true, data }
    } catch (err: any) {
      error.value = err.message || 'Erro ao criar funcionário'
      console.error('Erro ao criar funcionário:', err)
      return { success: false, error: error.value }
    } finally {
      loading.value = false
    }
  }

  const atualizarFuncionario = async (id: number, funcionario: Partial<FuncionarioInsert>) => {
    loading.value = true
    error.value = null

    try {
      const { data, error: supabaseError } = await supabase
        .from('funcionarios')
        .update(funcionario)
        .eq('id', id)
        .select()
        .single()

      if (supabaseError) throw supabaseError

      return { success: true, data }
    } catch (err: any) {
      error.value = err.message || 'Erro ao atualizar funcionário'
      console.error('Erro ao atualizar funcionário:', err)
      return { success: false, error: error.value }
    } finally {
      loading.value = false
    }
  }

  const deletarFuncionario = async (id: number) => {
    loading.value = true
    error.value = null

    try {
      const { error: supabaseError } = await supabase
        .from('funcionarios')
        .delete()
        .eq('id', id)

      if (supabaseError) throw supabaseError

      // Remove do array local
      funcionarios.value = funcionarios.value.filter(f => f.id !== id)

      return { success: true }
    } catch (err: any) {
      error.value = err.message || 'Erro ao deletar funcionário'
      console.error('Erro ao deletar funcionário:', err)
      return { success: false, error: error.value }
    } finally {
      loading.value = false
    }
  }

  return {
    funcionarios,
    loading,
    error,
    buscarFuncionarios,
    buscarFuncionarioPorId,
    criarFuncionario,
    atualizarFuncionario,
    deletarFuncionario
  }
}
