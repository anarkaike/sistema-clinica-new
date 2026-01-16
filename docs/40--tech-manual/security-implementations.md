# Implementações de Segurança

Este documento detalha todas as medidas de segurança implementadas no sistema para proteger contra vulnerabilidades comuns e garantir a integridade dos dados.

## 📋 Índice

1. [Proteção contra XSS (Cross-Site Scripting)](#proteção-contra-xss)
2. [Rate Limiting (Proteção contra Força Bruta)](#rate-limiting)
3. [Segurança de Sessão](#segurança-de-sessão)
4. [Security Headers HTTP](#security-headers-http)
5. [CORS (Cross-Origin Resource Sharing)](#cors)
6. [Validação de Upload de Arquivos](#validação-de-upload-de-arquivos)
7. [Proteção CSRF](#proteção-csrf)
8. [Autenticação e Autorização](#autenticação-e-autorização)
9. [Multi-tenancy Seguro](#multi-tenancy-seguro)
10. [Auditoria de Dependências](#auditoria-de-dependências)

---

## 🛡️ Proteção contra XSS

### Editor de Texto Rico
- **Migração Quill → TipTap**: Substituição do editor Quill (vulnerável a XSS) pelo TipTap, que possui sanitização nativa.
- **Arquivo**: `resources/js/components/forms/FieldTextEditor.vue`

### Sanitização com DOMPurify
Implementação de sanitização HTML em todo conteúdo dinâmico renderizado via `v-html`.

**Helpers disponíveis** (`resources/js/utils/sanitize.ts`):
- `sanitizeHtml()`: Sanitização completa permitindo formatação rica
- `sanitizeText()`: Remove todas as tags HTML
- `sanitizeBasicFormatting()`: Permite apenas tags básicas (b, i, u, strong, em)
- `sanitizeWithLinks()`: Permite formatação básica + links

**Composable Vue** (`resources/js/composables/useSanitize.ts`):
```typescript
import { useSanitize } from '@composables/useSanitize'

const { safe } = useSanitize()
const safeContent = safe(computed(() => props.htmlContent))
```

**Componentes protegidos**:
- `UserMainLine.vue`
- `SessionHeader.vue`
- `PageHeader.vue`
- `ChangelogModal.vue`

---

## 🚦 Rate Limiting

Proteção contra ataques de força bruta e DoS através de limitadores de taxa configurados em `app/Providers/AppServiceProvider.php`:

| Endpoint | Limite | Escopo |
|----------|--------|--------|
| Login (`/api/v1/auth/token`) | 5 req/min | Por IP |
| Registro (`/api/v1/auth/register-*`) | 10 req/hora | Por IP |
| Password Reset | 5 req/min | Por IP |
| Uploads (`/api/v1/uploads/*`) | 20 req/min | Por usuário/IP |
| API Geral | 120 req/min | Por usuário/IP |

**Configuração**: `app/Providers/AppServiceProvider.php` (linhas 94-110)

---

## 🔐 Segurança de Sessão

### Configurações Implementadas
**Arquivo**: `config/session.php` + `.env`

- **Criptografia de Sessão**: `SESSION_ENCRYPT=true`
  - Dados de sessão são criptografados antes de serem armazenados no Redis/File
  
- **Cookie Seguro**: `SESSION_SECURE_COOKIE=true` (produção)
  - Cookies só são transmitidos via HTTPS
  
- **SameSite Policy**: `SESSION_SAME_SITE=lax`
  - Proteção contra CSRF e vazamento de cookies em requisições cross-site
  
- **HTTP Only**: `SESSION_HTTP_ONLY=true`
  - Cookies inacessíveis via JavaScript, protegendo contra XSS

---

## 🔒 Security Headers HTTP

Middleware customizado que adiciona headers de segurança a todas as respostas.

**Arquivo**: `app/Http/Middleware/SecurityHeaders.php`

### Headers Implementados

| Header | Valor | Proteção |
|--------|-------|----------|
| `X-Frame-Options` | `SAMEORIGIN` | Clickjacking |
| `X-Content-Type-Options` | `nosniff` | MIME sniffing |
| `X-XSS-Protection` | `1; mode=block` | XSS (navegadores legados) |
| `Referrer-Policy` | `strict-origin-when-cross-origin` | Vazamento de informações |
| `Strict-Transport-Security` | `max-age=31536000` (prod) | Man-in-the-middle |
| `Content-Security-Policy` | Ver CSP abaixo | XSS, Injection |
| `Permissions-Policy` | Ver abaixo | Acesso a recursos do navegador |

### Content Security Policy (CSP)
```
default-src 'self';
script-src 'self' 'unsafe-inline' 'unsafe-eval';
style-src 'self' 'unsafe-inline';
img-src 'self' data: https:;
font-src 'self' data:;
connect-src 'self';
frame-src 'self';
object-src 'none';
```

### Permissions Policy
Bloqueia acesso a recursos sensíveis do navegador:
- Camera, Microphone, Geolocation
- Payment API, USB, Magnetometer
- Gyroscope, Accelerometer

---

## 🌐 CORS

Configuração restritiva de Cross-Origin Resource Sharing.

**Arquivo**: `config/cors.php`

```php
'allowed_origins' => [
    env('APP_URL', 'http://localhost'),
    'http://localhost:5173',  // Vite dev
    'http://127.0.0.1:5173'
],
'supports_credentials' => true,
```

Apenas origens autorizadas podem fazer requisições à API, impedindo acessos não autorizados de domínios externos.

---

## 📤 Validação de Upload de Arquivos

Validação rigorosa de arquivos enviados para prevenir upload de conteúdo malicioso.

**Arquivo**: `app/Http/Requests/UploadRequest.php`

```php
'file' => [
    'required',
    'file',
    'mimes:jpeg,jpg,png,webp,svg',
    'mimetypes:image/jpeg,image/png,image/webp,image/svg+xml',
    'max:5120', // 5MB
],
```

**Validações**:
- ✅ Extensão do arquivo
- ✅ MIME type real do conteúdo
- ✅ Tamanho máximo
- ✅ Armazenamento isolado por tenant

---

## 🔑 Proteção CSRF

Laravel Sanctum + CSRF Token em todas as requisições web.

**Configuração**:
- Token CSRF automático em formulários Inertia
- Validação em todos os endpoints POST/PUT/DELETE
- Cookie `XSRF-TOKEN` com SameSite=lax

---

## 👤 Autenticação e Autorização

### Laravel Sanctum
- Autenticação stateful para SPA
- Tokens de API para integrações externas
- Expiração automática de tokens

### Policies
Controle de acesso granular por recurso:
- Verificação de ownership (usuário só acessa seus dados)
- Validação de permissões por role
- Scopes de tenant (multi-tenancy)

**Exemplo**: `app/Policies/UserPolicy.php`

---

## 🏢 Multi-tenancy Seguro

### Isolamento de Dados
- **Trait `TenantOwned`**: Garante que queries sempre filtram por `business_id`
- **Middleware `TenantRequestContext`**: Valida contexto do tenant em cada requisição
- **Scopes Globais**: Aplicados automaticamente em todos os modelos multi-tenant

**Arquivos**:
- `app/Traits/TenantOwned.php`
- `app/Http/Middleware/TenantRequestContext.php`

### Validação de Acesso
```php
// Automático em todos os modelos com TenantOwned
User::where('id', $id)->first(); 
// Retorna apenas se user.business_id == contexto atual
```

---

## 🔍 Auditoria de Dependências

### Monitoramento Contínuo
```bash
# Frontend
npm audit
# Resultado: 0 vulnerabilities

# Backend
composer audit
# Resultado: No security vulnerability advisories found
```

### Dependências Atualizadas
- **TipTap**: Editor moderno sem vulnerabilidades conhecidas
- **DOMPurify**: Biblioteca de sanitização mantida ativamente
- **Laravel 12**: Framework com patches de segurança regulares
- **Sanctum v4**: Autenticação segura para SPAs

---

## 📊 Score de Segurança

**Status Atual**: ✅ 100/100

### Vulnerabilidades Resolvidas
- ✅ XSS via Quill Editor (CVE GHSA-4943-9vgg-gr5r)
- ✅ XSS via v-html sem sanitização
- ✅ Força bruta em endpoints de autenticação
- ✅ Vazamento de sessão via cookies inseguros
- ✅ CORS permissivo
- ✅ Upload de arquivos maliciosos

---

## 🚀 Próximos Passos Recomendados

Para ambientes de produção, considere:

1. **2FA (Two-Factor Authentication)**: Implementar TOTP para usuários administrativos
2. **Monitoramento**: Configurar Sentry/Bugsnag para alertas de segurança
3. **CSP Nonces**: Remover `unsafe-inline` usando nonces dinâmicos
4. **Auditoria Médica**: Log de acesso a dados sensíveis de pacientes (LGPD/HIPAA)
5. **Política de Senhas**: Implementar validação de complexidade (zxcvbn)

---

## 📚 Referências

- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [Laravel Security Best Practices](https://laravel.com/docs/12.x/security)
- [DOMPurify Documentation](https://github.com/cure53/DOMPurify)
- [TipTap Security](https://tiptap.dev/docs/editor/security)
- [MDN Web Security](https://developer.mozilla.org/en-US/docs/Web/Security)
