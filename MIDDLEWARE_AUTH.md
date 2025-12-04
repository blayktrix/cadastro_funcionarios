# Middleware de Autenticação

## Como Funciona

O middleware `auth.global.ts` protege automaticamente todas as rotas do aplicativo, exceto as rotas públicas definidas.

### Rotas Públicas

As seguintes rotas são acessíveis sem autenticação:
- `/login` - Página de login
- `/novocadastro` - Página de cadastro

### Comportamento

1. **Usuário não autenticado:**
   - Ao tentar acessar qualquer rota protegida → Redireciona para `/login`
   - Pode acessar livremente as rotas públicas

2. **Usuário autenticado:**
   - Ao tentar acessar rotas públicas (login/cadastro) → Redireciona para `/` (index)
   - Pode acessar todas as rotas protegidas normalmente

### Adicionar Novas Rotas Públicas

Para adicionar uma nova rota pública, edite o arquivo `app/middleware/auth.global.ts` e adicione o caminho no array `publicRoutes`:

```typescript
const publicRoutes = ['/login', '/novocadastro', '/sua-nova-rota']
```

## Fluxo de Autenticação

1. O plugin `auth.client.ts` carrega a sessão do Supabase ao iniciar o app
2. O middleware `auth.global.ts` verifica a autenticação em cada navegação
3. O composable `useAuth.ts` gerencia o estado de autenticação globalmente
