# 📜 Changelog System (Micro-Kernel)

Este sub-kernel gerencia o versionamento e histórico do projeto.
A Fonte da Verdade dos dados é: `.ai-doc/changelog/changelog.json`.

## 🔄 Fluxo de Atualização

Sempre que uma tarefa for concluída ou uma versão fechada:

1.  **Leia o estado atual:**
    *   Verifique `.ai-doc/changelog/changelog.json`.
    *   Identifique a última versão (ex: 1.5.0).

2.  **Determine a nova versão (SemVer):**
    *   `MAJOR` (2.0.0): Mudanças que quebram compatibilidade.
    *   `MINOR` (1.6.0): Novas features compatíveis.
    *   `PATCH` (1.5.1): Correções de bugs.

3.  **Atualize o JSON:**
    *   Adicione a nova entrada no topo do array `versions`.
    *   Preencha: `version`, `type` (feature, bugfix, docs), `name` (Nome criativo da release), `description` (Resumo HTML), `date`.

4.  **Sincronize Markdown (Opcional):**
    *   Se houver um arquivo `.md` de changelog humano (ex: `CHANGELOG.md`), atualize-o com os dados do JSON.

## 📝 Template do JSON
```json
{
  "version": "1.6.0",
  "type": "feature",
  "name": "Nome da Release",
  "description": "<p>Descrição detalhada do que mudou.</p>",
  "date": "2025-01-04T10:00:00Z",
  "authors": ["AI Agent"],
  "files": ["src/User.php"]
}
```
