# Erros Conhecidos (Known Errors)

## 📂 Visão Geral
Base de conhecimento para erros que já foram diagnosticados e resolvidos, ou limitações conhecidas do sistema.

## 🐛 Como reportar
Use o template `06-bug-error.md` na pasta `10--tasks/55--new` para novos bugs. Quando resolvidos e documentados, mova para cá se for um conhecimento útil de longo prazo.

## 📚 Catálogo de Erros

### [ERR-001] Timeout na Sincronização
*   **Sintoma**: App trava ao tentar sincronizar muitos dados pela primeira vez.
*   **Causa**: Volume excessivo de dados sem paginação no endpoint de sync.
*   **Solução**: Implementada paginação em lote no `SyncableController`.

### [ERR-002] Business ID nulo em Jobs
*   **Sintoma**: Jobs de fila falham ao acessar models tenant-owned.
*   **Causa**: Contexto do tenant não é preservado automaticamente na fila.
*   **Solução**: Passar `business_id` no construtor do Job e carregar manualmente.

## 🔗 Links Relacionados
*   [Template de Bug Report](../../doc-templates/06-bug-error.md)
