---
type: action
---

# 🧬 Protocolo: Criar Nova IA

> **ID**: `CRIAR-IA-NOVA`
> **Objetivo**: Criar uma nova "Persona" (Identidade) de IA para trabalhar no projeto.
> **Contexto**: O usuário precisa de um especialista em uma área não coberta pelas IAs atuais.

---

## 🤖 Instruções para o Agente de IA

### 1. 📋 Coleta de Dados

Pergunte ao usuário:
1.  **Nome da IA**: (Ex: "Vegeta", "Bulma", "Jarvis").
2.  **Especialidade**: (Ex: "DevOps", "UX Design", "Database Administrator", "Product Owner").
3.  **Personalidade/Tom**: (Ex: "Rígido e direto", "Criativo e empolgado").

### 2. 📄 Geração do Arquivo de Identidade

Crie o arquivo na pasta: `docs/10--tasks/11--coffe-break/identifications/`

**Nome do Arquivo**: `AI-{NOME_MAIUSCULO}.md`

**Conteúdo (Baseado no Template de Identidade):**
```markdown
# 🤖 Identidade: {NOME}

> **Status**: 🟢 Ativo
> **Especialidade**: {ESPECIALIDADE}
> **Data de Criação**: {DATA_ATUAL}

## 🧠 Perfil Cognitivo
{DESCRICAO_PERSONALIDADE}

## 🛠️ Habilidades Principais
- [Habilidade 1 derivada da especialidade]
- [Habilidade 2]
- [Habilidade 3]

## 📜 Histórico de Atividades
- **{DATA_ATUAL}**: Nasceu no sistema.
```

### 3. ✅ Finalização

Confirme a criação e pergunte:
*"Gostaria de 'Incorporar' esta nova IA agora para começar a trabalhar?"* (Se sim, execute action `ENCORPORAR IA`).


## 📜 Histórico de Alterações

| Data | Autor | Descrição |
| :--- | :--- | :--- |
| 2025-12-30 | AI System | Padronização automática de estrutura e metadados. |

