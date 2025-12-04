# Configuração do Supabase

## Passo 1: Criar conta no Supabase

1. Acesse [https://supabase.com](https://supabase.com)
2. Clique em "Start your project"
3. Crie uma conta ou faça login

## Passo 2: Criar um novo projeto

1. No dashboard, clique em "New Project"
2. Escolha um nome para o projeto
3. Defina uma senha forte para o banco de dados
4. Selecione a região mais próxima
5. Clique em "Create new project"

## Passo 3: Obter as credenciais

1. No menu lateral, clique em "Settings" (ícone de engrenagem)
2. Clique em "API"
3. Você verá duas informações importantes:
   - **Project URL**: Esta é sua `SUPABASE_URL`
   - **anon public**: Esta é sua `SUPABASE_KEY`

## Passo 4: Configurar o arquivo .env

1. Copie o arquivo `.env.example` para `.env`:
   ```bash
   cp .env.example .env
   ```

2. Edite o arquivo `.env` e adicione suas credenciais:
   ```
   SUPABASE_URL=https://seu-projeto.supabase.co
   SUPABASE_KEY=sua-chave-publica-anon-key
   ```

## Passo 5: Configurar autenticação no Supabase

1. No dashboard do Supabase, vá em "Authentication"
2. Em "Providers", certifique-se que "Email" está habilitado
3. Configure as opções conforme necessário:
   - **Enable email confirmations**: Se você quer que usuários confirmem o email
   - **Enable email change confirmations**: Para confirmar mudanças de email
   - **Secure email change**: Requer senha atual para mudar email

## Passo 6: Testar a aplicação

1. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```

2. Acesse `http://localhost:3000`
3. Tente criar uma conta em `/novocadastro`
4. Faça login em `/login`

## Recursos adicionais

### Políticas de segurança (RLS)

Por padrão, o Supabase usa Row Level Security (RLS). Para criar tabelas personalizadas:

1. Vá em "Table Editor" no dashboard
2. Crie suas tabelas
3. Configure as políticas de segurança em "Authentication" > "Policies"

### Exemplo de política básica:

```sql
-- Permitir que usuários leiam apenas seus próprios dados
CREATE POLICY "Users can read own data"
ON public.users
FOR SELECT
USING (auth.uid() = id);

-- Permitir que usuários atualizem apenas seus próprios dados
CREATE POLICY "Users can update own data"
ON public.users
FOR UPDATE
USING (auth.uid() = id);
```

## Troubleshooting

### Erro: "Invalid API key"
- Verifique se copiou a chave correta (anon public)
- Certifique-se que não há espaços extras no .env

### Erro: "Invalid login credentials"
- Verifique se o email e senha estão corretos
- Se habilitou confirmação de email, verifique sua caixa de entrada

### Erro: "Email not confirmed"
- Acesse o email de confirmação enviado pelo Supabase
- Ou desabilite a confirmação de email nas configurações

## Próximos passos

- [ ] Implementar recuperação de senha
- [ ] Adicionar autenticação social (Google, GitHub, etc)
- [ ] Criar perfis de usuário
- [ ] Implementar roles e permissões
