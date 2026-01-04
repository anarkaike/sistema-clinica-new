# 🏗️ Action Space: Scaffold & Criação
> **ID**: `tool--space-scaffold.md`
> **Contexto**: Área dedicada à criação de novos artefatos (código, documentação, tasks).
> **Tipo**: `SPACE` (Sub-Menu)

---

## ⚡ Ações de Criação (Creation Actions)

> Antes de criar qualquer coisa, valide se já existe análise em `.ai-doc/data/analysis/` ou task aberta em `.ai-doc/data/tasks/33--in-dev/`. Use este espaço como roteiro rápido para sair do zero até um card executável.

### 📋 Gestão de Tasks
*   **Criar Nova Task**: `../___tasks/tools/tool--execute.md`
    *   *Uso*: Iniciar uma nova feature ou correção do zero.
*   **Criar Task via Análise**: `../___tasks/tools/tool--from-analysis.md`
    *   *Uso*: Quando já existe um plano aprovado em `.ai-doc/data/analysis/`.
*   **Criar Task de Correção (Bug)**: `../___tasks/tools/tool--from-tests.md`
    *   *Uso*: Quando testes falham e é preciso criar uma task de correção.

### 🧠 Análise & Planejamento
*   **Nova Análise Técnica**: `../___analysis/tools/tool--analysis-create.md`
    *   *Uso*: Antes de codar features complexas. Gera um RFC/Plano.

### 🤖 Sistema & Agentes
*   **Criar Novo Agente de IA**: `../../../.windsurf/workflows/ai-create-agent.md`
    *   *Uso*: Definir nova persona ou especialista.
*   **Incorporar Persona**: `../___identity/tools/tool--identity.md`
    *   *Uso*: Assumir a personalidade de um agente existente.

---

## 🧭 Checklist Operacional
1. **Levantar contexto**  
   - Leia `.ai-doc/data/tasks/README.md` e verifique WIP atual.  
   - Consulte identidades em `.ai-doc/data/identity/identities.json`.
2. **Escolher template**  
   - Tasks: `.ai-doc/ai-modules/___tasks/templates/tmp--tasks--task.md`.  
   - Análises: `.ai-doc/ai-modules/___templates/assets/tmp--global--doc-analysis-rfc.md`.
3. **Registrar plano**  
   - Crie/atualize arquivo em `.ai-doc/data/analysis/` antes de alterar código.
4. **Gerar task**  
   - Copie checklist da análise e mova para `.ai-doc/data/tasks/33--in-dev/AI-<CODINOME>--TASK-YYYYMMDD-...md`.

---

## 🛠️ Ferramentas de Apoio
- `npm run ai:scaffold` *(alias para scripts futuros)*  
- `.ai-doc/kernel/scripts/docs/generate-docs.js` para reconstruir documentação após grandes mudanças.

---

## 🔙 Navegação
*   [🏠 Voltar ao Menu Principal](tool--space-root.md)
