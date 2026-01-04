# 🕵️ Scanner: Identificação de Projeto (Fingerprinting)

Este é o scanner primário. Deve ser rodado antes de qualquer análise profunda para determinar o contexto tecnológico.

## 📋 Checklist de Identificação

### 1. Backend & Linguagem
*   [ ] Verificar `composer.json`:
    *   Existe? -> É PHP.
    *   Dependências chave: `laravel/framework`, `symfony/*`, `filament/*`.
    *   Versão do PHP (`require.php`).
*   [ ] Verificar `requirements.txt` ou `pyproject.toml` -> Python.
*   [ ] Verificar `Gemfile` -> Ruby.
*   [ ] Verificar `go.mod` -> Go.

### 2. Frontend & JS Ecosystem
*   [ ] Verificar `package.json`:
    *   Frameworks: `vue`, `react`, `angular`, `svelte`.
    *   Meta-frameworks: `next`, `nuxt`, `inertia`.
    *   Build Tools: `vite`, `webpack`, `tailwind`.
    *   Type System: `typescript` (tsconfig.json existe?).

### 3. Infraestrutura & DevOps
*   [ ] Existe `Dockerfile` ou `docker-compose.yml`?
*   [ ] Existe `.github/workflows`? (CI/CD)
*   [ ] Existe `.env.example`?

---

## 📝 Saída Esperada (JSON Fragment)

```json
{
  "stack": {
    "backend": "Laravel 10",
    "frontend": "Vue 3",
    "database": "MySQL (deduzido de config)",
    "language": "PHP 8.2"
  },
  "architecture": {
    "type": "Monolith | API Only | Microservices",
    "is_headless": true/false
  }
}
```
