---
type: task
title: Fix ApiKeyController SQL Injection Test
status: completed
agent: AI-SASUKE
author: Junio Vitorino
created: 2026-01-02 04:11:00 UTC-03:00
updated: 2026-01-02 04:12:00 UTC-03:00
---

# ✅ Task Concluída: Fix ApiKeyController SQL Injection Test

**Agente**: AI-SASUKE  
**Status**: Concluída  
**Issue**: Teste `test_show_handles_non_existent_id_with_sql_injection` falhando com erro 500 em vez de 404

---

## 📋 Resumo da Correção

### Problema Identificado
- **Teste**: `test_show_handles_non_existent_id_with_sql_injection`
- **Erro Esperado**: Status 404
- **Erro Atual**: Status 500 com PDOException
- **Causa**: SQL injection attempt sendo passada diretamente para query PostgreSQL

### Solução Aplicada
**Arquivo**: `routes/api.php`  
**Linha 11**: Adicionado `Route::pattern('api_key_id', '[0-9]+');`

**Resultado**: SQL injection agora é bloqueado pelo router e retorna 404 corretamente.
