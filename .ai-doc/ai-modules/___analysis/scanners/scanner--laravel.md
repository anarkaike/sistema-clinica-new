# 🐘 Scanner: Laravel Framework

Executar apenas se `laravel/framework` for detectado.

## 🎯 Pontos de Análise

### 1. Arquitetura de Pastas
*   Padrão Default (`app/Models`, `app/Http/Controllers`)?
*   DDD ou Modular (`src/Domain`, `modules/`)?
*   Onde estão as Regras de Negócio? (Services, Actions, Observers?)

### 2. Banco de Dados
*   Verificar pasta `database/migrations`.
*   Quantidade aproximada de tabelas.
*   Uso de Factories e Seeders?

### 3. Rotas & API
*   Analisar `routes/web.php` vs `routes/api.php`.
*   Uso de `sanctum` ou `passport`?
*   Versionamento de API (v1, v2)?

### 4. Pacotes Críticos
*   Admin Panels (Filament, Nova)?
*   Debug (Telescope, Debugbar)?
*   Testing (Pest, PHPUnit)?

---

## 📝 Saída Esperada (JSON Fragment)

```json
{
  "laravel": {
    "version": "10.x",
    "structure": "Default",
    "key_packages": ["filament/filament", "spatie/laravel-permission"],
    "api_centric": false
  }
}
```
