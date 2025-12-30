# 🏗️ Action Space: Scaffold & Criação
> **ID**: `ACTION--SPACE--scaffold.md`
> **Contexto**: Área dedicada à criação de novos artefatos (código, documentação, tasks).
> **Tipo**: `SPACE` (Sub-Menu)

---

## ⚡ Ações de Criação (Creation Actions)

> Antes de criar qualquer coisa, valide se já existe análise em `docs/80--analyses-wip/` ou task aberta em `docs/10--tasks/33--in-dev/`. Use este espaço como roteiro rápido para sair do zero até um card executável.

### 📋 Gestão de Tasks
*   **Criar Nova Task**: `ACTION--TASK--create-new.md`
    *   *Uso*: Iniciar uma nova feature ou correção do zero.
*   **Criar Task via Análise**: `ACTION--TASK--create-from-analysis.md`
    *   *Uso*: Quando já existe um plano aprovado em `docs/80--analyses-wip/`.
*   **Criar Task de Correção (Bug)**: `ACTION--TASK--create-from-tests.md`
    *   *Uso*: Quando testes falham e é preciso criar uma task de correção.

### 🧠 Análise & Planejamento
*   **Nova Análise Técnica**: `ACTION--ANALYSIS--create.md`
    *   *Uso*: Antes de codar features complexas. Gera um RFC/Plano.

### 🤖 Sistema & Agentes
*   **Criar Novo Agente de IA**: `ACTION--SYSTEM--create-ai-agent.md`
    *   *Uso*: Definir nova persona ou especialista.
*   **Incorporar Persona**: `ACTION--SYSTEM--embody-persona.md`
    *   *Uso*: Assumir a personalidade de um agente existente.

---

## 🧭 Checklist Operacional
1. **Levantar contexto**  
   - Leia `docs/10--tasks/README.md` e verifique WIP atual.  
   - Consulte identidades em `.ai-doc/ids/`.
2. **Escolher template**  
   - Tasks: `.ai-doc/templates/TPL--TASK--feature.md` ou `TPL--TASK--bug-fix.md`.  
   - Análises: `TPL--DOC--analysis-rfc.md`.
3. **Registrar plano**  
   - Crie/atualize arquivo em `.ai-doc/analysis/` antes de alterar código.
4. **Gerar task**  
   - Copie checklist da análise e mova para `docs/10--tasks/33--in-dev/AI-<CODINOME>--TASK-YYYYMMDD-...md`.

---

## 🛠️ Ferramentas de Apoio
- `npm run ai:scaffold` *(alias para scripts futuros)*  
- `.ai-doc/scripts/docs/generate-docs.js` para reconstruir documentação após grandes mudanças.

---

## 🔙 Navegação
*   [🏠 Voltar ao Menu Principal](ACTION--SPACE--root.md)
