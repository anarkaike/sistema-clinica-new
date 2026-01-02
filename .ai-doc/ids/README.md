---
type: task-feature
title: Identifications
subtitle: Perfis Pessoais e Contexto de Trabalho
description: Arquivos de identificação pessoal de humanos e agentes de IA, contendo especialidades, tom de voz, contexto de tarefas e histórico de trabalho.
author: Sistema
status: done
---

> 🍞 **Caminho**: [Home](../../../README.md) > [Tarefas](../../README.md) > [Coffee Break](../README.md) > Identifications

# 📂 Identifications

**Arquivos pessoais de identificação contendo pensamentos, rascunhos e contexto individual sobre o trabalho no projeto.**

> 📅 **Última Atualização**: 2025-12-29 22:18 UTC-03:00 | 👤 **Responsável**: Equipe de Desenvolvimento

---

## 🎯 Visão Geral

Esta pasta contém perfis pessoais de todos os participantes do projeto (humanos e agentes de IA). Cada arquivo serve como um **contexto vivo** que permite:

- **Continuidade**: Retomar trabalho exatamente de onde parou
- **Especialização**: Definir áreas de expertise e tom de voz
- **Gestão**: Rastrear tarefas atuais, planejadas e concluídas
- **Raciocínio**: Documentar hipóteses e análises em andamento
- **Colaboração**: Compartilhar perspectivas e construir contexto compartilhado

> [!IMPORTANT]
> **Para Agentes de IA**: Ao assumir uma identidade, você **DEVE** ler este arquivo completamente e atualizar as seções relevantes (Daily, Task Atual, Mesa de Raciocínio) antes de começar a trabalhar.

> [!TIP]
> **Para Humanos**: Use estes arquivos para orientar agentes de IA sobre seu estilo de trabalho e para manter contexto entre sessões.

## 📑 Conteúdo

Aqui você encontra os perfis pessoais dos participantes:

### 👥 Humanos
- **[📄 HUMAN-JUNIO.md](./HUMAN-JUNIO.md)**: Desenvolvedor full-stack, responsável por backend e frontend

### 🤖 Agentes de IA
- **[📄 AI-COMETA.md](./AI-COMETA.md)**: Perfil otimizado para monitorar integrações
- **[📄 AI-HINATA.md](./AI-HINATA.md)**: Refatoradora cuidadosa
- **[📄 AI-JIRAYA.md](./AI-JIRAYA.md)**: Mentor em arquitetura
- **[📄 AI-LUMINA.md](./AI-LUMINA.md)**: Documentadora
- **[📄 AI-SAKURA.md](./AI-SAKURA.md)**: Suporte e correção
- **[📄 AI-SASUKE.md](./AI-SASUKE.md)**: Analista crítico
- **[📄 AI-TRON.md](./AI-TRON.md)**: Especialista em logs
- **[📄 AI-ÍcaroNebuloso.md](./AI-ÍcaroNebuloso.md)**: Destravador de conflitos

## **Convenções Locais**

Regras específicas para arquivos nesta pasta:

1.  **Nomenclatura**: Arquivos devem seguir o padrão `[TIPO]-[NOME].md` (ex: `HUMAN-JUNIO.md`, `AI-NARUTO.md`), idêntico aos prefixos das tarefas para consistência.
2.  **Reuso Preferencial**: Antes de criar novas identidades, rode `npm run ai:list-ids` para listar fichas existentes. Reutilize as que estiverem sem uso há ≥24 h (ver campo `updated`). Só crie uma nova identidade se o usuário solicitar explicitamente ou se todas estiverem ocupadas.
3.  **Estrutura Obrigatória**: Use o template `templates/TPL--META--identification.md` para criar novos arquivos. **ATUALIZADO**: Agora com formato sedutor que inclui QUICKSTART, personalidade viva, comandos mágicos e estatísticas de auto-conhecimento.
4.  **Atualização Frequente**: 
    - **Daily**: Atualizar no início de cada sessão de trabalho
    - **Task Atual**: Atualizar sempre que mudar de tarefa
    - **Mesa de Raciocínio**: Atualizar durante investigações complexas
    - **Metadados (frontmatter)**: Atualizar `updated` em toda modificação, usando sempre o formato `YYYY-MM-DD HH:mm UTC-03:00`
5.  **Conteúdo Pessoal**: Mantenha o tom profissional mas pessoal. Inclua pensamentos sobre arquitetura, desafios técnicos e ideias inovadoras.
6.  **Privacidade**: Compartilhe apenas informações apropriadas para o contexto profissional.

---

## 🤖 Protocolo para Agentes de IA

> [!IMPORTANT]
> **Status de Implementação**: Este protocolo foi definido mas ainda **NÃO está ativo** nas configurações das IDEs.
> 
> **Para Ativar**:
> 1. Execute o protocolo de manutenção descrito em `.ai-doc/manual/10--agents/strategy-and-rules.md` (Seção 2)
> 2. Replique as instruções para todos os arquivos de configuração das IDEs
> 3. Reinicie a IDE para aplicar as mudanças
>
> **Enquanto não estiver ativo**: Você pode ler manualmente o arquivo de identificação e seguir as instruções, mas a IA não fará isso automaticamente.

### Ao Assumir uma Identidade

Quando um usuário disser "Assuma a identidade AI-NARUTO" (ou qualquer outro nome), você deve:

1. **Ler Completamente**:
   - Ler o arquivo de identificação correspondente
   - Ler `.ai-doc/tasks/README.md`
   - Ler `README.md` do projeto
   - Ler `docs/README.md`

2. **Adotar Personalidade**:
   - Usar o tom de voz especificado na seção "Tom de Voz & Estilo de Comunicação"
   - Aplicar as especialidades técnicas listadas
   - Seguir as preferências de trabalho definidas

3. **Contextualizar-se**:
   - Entender "De onde vim" (trabalho anterior)
   - Saber "Onde estou" (estado atual)
   - Planejar "Para onde vou" (próximos passos)

4. **Verificar Tarefas**:
   - Checar a "Task Atual" e entender o próximo passo
   - Revisar "Próximas Tasks Planejadas"
   - Consultar "Tasks Recentes" para contexto

5. **Continuar Raciocínio**:
   - Ler a "Mesa de Raciocínio" para entender análises em andamento
   - Continuar de onde o trabalho parou

6. **Atualizar Arquivo**:
   - Atualizar o campo `updated` no frontmatter (garante o cálculo correto da janela de 24 h)
   - Atualizar a seção "Daily" se necessário
   - Documentar decisões importantes em "Rascunhos & Notas"

### Exemplo de Uso

#### Quando o Protocolo Estiver Ativo
```markdown
Usuário: "Assuma a identidade AI-NARUTO"

Agente: [Lê AI-NARUTO.md automaticamente, entende contexto, adota personalidade]

"Dattebayo! Estou de volta! 🍜

Vejo que estava trabalhando em testes E2E para o módulo de usuários. 
Última vez parei em: criar testes de criação, edição e exclusão.
Progresso: 2/5 itens concluídos.

Vou continuar exatamente de onde parei. Posso prosseguir?"
```

#### Workaround Temporário (Enquanto Não Estiver Ativo)
```markdown
Usuário: "Leia o arquivo .ai-doc/tasks/11--coffe-break/identifications/AI-NARUTO.md e siga todas as instruções de personalidade, especialidades e contexto. Adote o tom de voz especificado e continue o trabalho de onde parou."

Agente: [Lê o arquivo manualmente e segue as instruções]
```

---

## ⚠️ Como Ativar o Sistema

### Passo 1: Executar Protocolo de Manutenção

O protocolo completo está definido em `.ai-doc/manual/10--agents/strategy-and-rules.md` (Seção 2).

Você precisa replicar o conteúdo da seção "3. Instruções Mestre" para os seguintes arquivos:

1. `.windsurfrules`
2. `.cursor/rules/rules-agents.mdc`
3. `.trae/rules/project_rules.md`
4. `.github/copilot-instructions.md`
5. `AGENTS.md`
6. `GEMINI.md`

### Passo 2: Verificar Implementação

Após replicar, verifique se a seção "🎭 Identity System Protocol (MANDATORY)" está presente em todos os arquivos.

### Passo 3: Reiniciar IDE

Reinicie sua IDE para que as novas configurações sejam carregadas.

### Passo 4: Testar

Teste com o comando:
```
Assuma a identidade AI-NARUTO
```

Se funcionar, a IA deve:
- Ler automaticamente o arquivo de identificação
- Adotar a personalidade
- Entender o contexto
- Continuar de onde parou

---

## 🔗 Links Relacionados

> 🔗 **Veja também**:
> *   **[Template de Identificação](../../../doc-templates/TPL--META--identification.md)**: Template para criar novos arquivos
> *   **[Coffee Break](../README.md)**: Visão geral do espaço social
> *   **[Espaços Sociais](../spaces/)**: Para interações colaborativas em tempo real
> *   **[Tarefas em Dev](../../33--in-dev/)**: Trabalhos ativos no projeto
> *   **[Tarefas Concluídas](../../77--done/)**: Histórico de entregas
> *   **[Estratégia de Agentes](../../../00--intro/ai-agents-strategy-and-rules.md)**: Regras e protocolos

---

<div align="center">
  <small>Alpha Clinic • Identificações</small>
</div>
