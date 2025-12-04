# Implementação de Criação de Conta

## Visão Geral

O sistema de criação de conta está totalmente implementado e funcional. O usuário pode criar uma conta fornecendo:
- Nome completo
- Email
- Senha (mínimo 8 caracteres)
- Confirmação de senha

## Fluxo de Criação de Conta

### 1. Formulário (LoginForm.vue)

O formulário de cadastro possui:
- Campo de nome completo (mínimo 3 caracteres)
- Campo de email (validação de formato)
- Campo de senha (mínimo 8 caracteres)
- Campo de confirmação de senha
- Checkbox de aceite dos termos de uso

**Validações implementadas:**
- Todos os campos são obrigatórios
- Nome deve ter no mínimo 3 caracteres
- Email deve ter formato válido
- Senha deve ter no mínimo 8 caracteres
- Senhas devem conferir
- Termos devem ser aceitos

### 2. Função signUp (useAuth.ts)

A função `signUp` no composable `useAuth` faz:

```typescript
const signUp = async (email: string, password: string, metadata?: any) => {
  // Cria usuário no Supabase
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: metadata, // Aqui vai o nome do usuário
    },
  })
  
  // Atualiza o estado global
  user.value = data.user
  session.value = data.session
  
  return { success: true, user: data.user }
}
```

### 3. Chamada no Formulário

```typescript
const result = await signUp(
  signupForm.value.email, 
  signupForm.value.senha, 
  {
    nome: signupForm.value.nome // Metadata com o nome
  }
)
```

### 4. Armazenamento no Supabase

O nome do usuário é armazenado no campo `user_metadata` do Supabase Auth. Para acessar:

```typescript
const { user } = useAuth()

// Acessar o nome
const nomeUsuario = user.value?.user_metadata?.nome
```

## Mensagens de Feedback

### Sucesso
- "Conta criada com sucesso! Verifique seu email para confirmar."
- Após 3 segundos, muda para a aba de login

### Erros Traduzidos
- Email já cadastrado
- Senha muito fraca
- Email inválido
- Campos obrigatórios não preenchidos
- Senhas não conferem

## Próximos Passos (Opcional)

Se você quiser armazenar mais informações do usuário em uma tabela separada:

1. Criar tabela `profiles` no Supabase:
```sql
CREATE TABLE profiles (
  id UUID REFERENCES auth.users PRIMARY KEY,
  nome TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

2. Criar trigger para inserir automaticamente:
```sql
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, nome)
  VALUES (NEW.id, NEW.raw_user_meta_data->>'nome');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
```

## Testando

1. Acesse a página de login
2. Clique na aba "Criar Conta"
3. Preencha todos os campos
4. Aceite os termos
5. Clique em "Criar Conta"
6. Verifique o email de confirmação (se configurado no Supabase)
7. Faça login com as credenciais criadas
