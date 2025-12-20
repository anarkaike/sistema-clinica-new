# 🚀 Quick Start - Testes E2E

## Configuração Rápida

### 1. Certifique-se de que o servidor Laravel está rodando

```bash
# Em um terminal
composer dev
# ou
php artisan serve
```

### 2. Configure as variáveis de ambiente (opcional)

```bash
export E2E_TEST_EMAIL=test@example.com
export E2E_TEST_PASSWORD=password123
export PLAYWRIGHT_BASE_URL=http://localhost:8000
```

### 3. Crie um usuário de teste no banco de dados

Você pode criar via seeder ou manualmente:

```php
// Via Tinker
php artisan tinker
>>> $user = \App\Models\User::create(['name' => 'Test User', 'email' => 'test@example.com', 'password' => \Hash::make('password123')]);
```

### 4. Execute os testes

```bash
# Executar todos os testes
npm run test:e2e

# Executar com interface visual (recomendado)
npm run test:e2e:ui

# Executar em modo debug
npm run test:e2e:debug
```

## 📝 Testes Disponíveis

Os seguintes testes estão configurados:

1. ✅ Exibir página de login corretamente
2. ✅ Validar campos obrigatórios no login
3. ✅ Realizar login com credenciais válidas
4. ✅ Exibir erro com credenciais inválidas
5. ✅ Navegar para formulário de registro
6. ✅ Validar campos obrigatórios no registro
7. ✅ Registrar novo business com sucesso
8. ✅ Validar formato de email no registro
9. ✅ Validar confirmação de senha no registro

## 🔧 Troubleshooting

### Erro: "Navigation timeout"
- Verifique se o servidor Laravel está rodando
- Verifique se a URL está correta (`PLAYWRIGHT_BASE_URL`)

### Erro: "Element not found"
- Os seletores podem ter mudado
- Use `npm run test:e2e:debug` para inspecionar elementos

### Erro: "Authentication failed"
- Verifique se o usuário de teste existe no banco
- Verifique as credenciais nas variáveis de ambiente

## 📚 Mais Informações

Veja `README.md` para documentação completa.

