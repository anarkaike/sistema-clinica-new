# 📜 Snapshot de Logs Laravel

Espaço para armazenar dumps de logs exportados via Laravel Boost (MCP) ou coleta manual.

## 🎯 Objetivo
Servir como fonte intermediária para o pipeline de insights. Os arquivos aqui são lidos por scripts que transformam eventos críticos em `.ai-doc/data/analysis/insights/events/`.

## 📂 Estrutura sugerida
- `errors.json` — array de entradas no formato JSON (ver abaixo).
- `warnings.json` — opcional para avisos não críticos.
- `raw/` — dumps completos preservados (não processados automaticamente).

## 📄 Formato esperado por `insights-import-laravel-logs`
```jsonc
[
  {
    "timestamp": "2026-01-04T23:12:00-03:00",
    "level": "error",
    "message": "QueryException em /api/appointments",
    "channel": "stack",
    "context": {
      "exception": "SQLSTATE[XX]",
      "request_id": "abc123"
    },
    "extra": {
      "business_id": 42
    }
  }
]
```

> Também são aceitos dumps no formato *JSON Lines* (um objeto JSON por linha). Campos adicionais serão copiados para `metadata`.

## 🔄 Rotina
1. Exportar logs recentes (Laravel Boost → `ai-log-processor` ou download do servidor).
2. Salvar o arquivo como `.ai-doc/data/laravel/logs/errors.json`.
3. Executar `npm run ai:insights:import-logs` (ou o script direto) para converter em eventos.
4. Rodar `npm run ai:insights:watch` para atualizar `insights.json`.

## ✅ Checklist
- [ ] Logs normalizados em JSON.
- [ ] Dados sensíveis removidos/redigidos antes de salvar.
- [ ] Script de importação executado.
- [ ] Events/insights sincronizados.
