export interface Funcionario {
  id: number
  nome: string
  cargo: string
  endereco: string | null
  email: string
  salario: number
  created_at: string
}

export interface FuncionarioInsert {
  nome: string
  cargo: string
  endereco?: string | null
  email: string
  salario: number
}

export interface FuncionarioUpdate {
  nome?: string
  cargo?: string
  endereco?: string | null
  email?: string
  salario?: number
}
