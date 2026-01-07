---
title: README
status: draft
last_updated: 2026-01-06T22:59:38.415Z
---

# 🧱 Estrutura Modelo (`.ai-doc/structure-model`)

Esta pasta define o **blueprint** que o script `generate-docs.js` usa para reconstruir `/docs`.  
Manter este diretório versionado garante que a clonagem seja determinística e segura.

## Como funciona
1. `node .ai-doc/kernel/scripts/docs/generate-docs.js` clona a árvore de arquivos/pastas daqui para `docs/`.
2. Depois da clonagem, os builders configurados em `.ai-doc/kernel/scripts/config.json` são executados (ex.: `build-tech-stack.js`) para preencher conteúdos dinâmicos.
3. Arquivos com conteúdo real devem ser colocados aqui **apenas se forem estáticos** ou se servirem de placeholders que serão sobrescritos pelos builders.

## Boas práticas
- Use diretórios vazios + `.gitkeep` quando precisar apenas da estrutura.
- Para arquivos auto-gerados, adicione comentários avisando para editar o SSoT (ex.: `.ai-doc/data/...`).
- Sempre rode `npm run ai:gen-docs` após alterar esta pasta para validar o pipeline.

> **Importante:** Este diretório pode ficar vazio inicialmente; o script de geração criará as pastas necessárias antes de executar os builders.
