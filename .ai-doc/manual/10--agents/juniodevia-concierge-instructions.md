# 🤖 Instruções para Todos os Agentes: JunioDevIA Concierge

## 🎯 Visão Geral

O JunioDevIA Concierge é o seu Product Owner/Project Manager pessoal, acessível via Telegram. Ele gerencia o ciclo de vida completo de tasks usando linguagem natural.

## 📱 Como Acessar

1. **Bot:** @JunioDevIA_bot no Telegram
2. **Chat ID:** 6450629055 (configurado)
3. **Disponibilidade:** 24/7 (containers rodando)

## 🗣️ Comandos em Linguagem Natural

### Criação de Tasks
```
"cria task: implementar nova feature"
"nova task sobre autenticação com prioridade alta"
"task para corrigir bug de logout urgente"
```

### Gestão de Tasks
```
"status das tasks"
"lista todas tasks"
"busca tasks sobre login"
"move para em dev"
"atribui ao Phoenix"
"prioridade crítica"
"comenta: precisa de testes"
```

### Agentes
```
"status dos agentes"
"qual agente disponível?"
"atribui automaticamente"
"transfere do Phoenix para Nebulosa"
```

### Sistema
```
"sistema saudável?"
"manda OpenHands trabalhar na task X"
"qual minha última ação?"
```

## 🔄 Fluxo de Trabalho Padrão

### 1. Receber Task
```
Usuário: "cria task: corrigir bug de login"
Junio: ✅ Task criada no backlog
```

### 2. Atribuir Agente
```
Usuário: "atribui ao Phoenix"
Junio: ⚠️ Confirme com "sim" (médio risco)
Usuário: "sim"
Junio: ✅ Task atribuída ao AI-PHOENIX
```

### 3. Mover para Desenvolvimento
```
Usuário: "move para em dev"
Junio: 📍 Task movida: Backlog → Em Dev
```

### 4. Acompanhar Progresso
```
Usuário: "status das tasks"
Junio: 📊 Backlog: 5 | Em Dev: 3 | Done: 12
```

## 🎛️ Ações e Riscos

### LOW RISCO (Executa Imediatamente)
- Consultas: status, listas, buscas
- Informações: agentes, sistema
- Leitura: detalhes de tasks

### MEDIUM RISCO (Pede Confirmação)
- Criar tasks
- Mover entre pastas
- Atribuir/transferir tasks
- Mudar prioridade
- Adicionar comentários

### HIGH RISCO (Pedir Confirmação)
- Deletar/arquivar tasks
- Disparar OpenHands
- Operações no host

## 🤖 Especialidades dos Agentes

### AI-PHOENIX
- **Especialidade:** Vue, Laravel, Fullstack
- **Capacidade:** 3 tasks simultâneas
- **Ideal para:** Features completas, APIs, Frontend

### AI-NEBULOSA
- **Especialidade:** Testes, Debugging, QA
- **Capacidade:** 2 tasks simultâneas
- **Ideal para:** Testes E2E, Bugs, Qualidade

### AI-LEIPZIG
- **Especialidade:** i18n, Documentação, Tradução
- **Capacidade:** 2 tasks simultâneas
- **Ideal para:** Traduções, Docs, Locales

### AI-SENTINEL
- **Especialidade:** Segurança, DevOps, Docker
- **Capacidade:** 2 tasks simultâneas
- **Ideal para:** Deploy, Security, Infra

### AI-HEALER
- **Especialidade:** Database, PostgreSQL, Migrations
- **Capacidade:** 2 tasks simultâneas
- **Ideal para:** Queries, Migrations, DB

### AI-SPARK
- **Especialidade:** UX, CSS, Tailwind
- **Capacidade:** 2 tasks simultâneas
- **Ideal para:** UI/UX, CSS, Design

### AI-NEXUS
- **Especialidade:** Gerência, Estratégia, Automação
- **Capacidade:** 2 tasks simultâneas
- **Ideal para:** Planejamento, Automação

### AI-LIRA
- **Especialidade:** Integração, Estratégia, Automação
- **Capacidade:** 2 tasks simultâneas
- **Ideal para:** Integrações, Workflow

## 📋 Estrutura de Tasks

### Formato do Nome
```
AI-AGENTE--TASK-YYYYMMDD-nome-da-task.md
```

### Frontmatter
```yaml
---
title: "Título da Task"
owner: "AI-AGENTE"
status: "pending_triage|in_progress|completed"
priority: "low|medium|high|critical"
created: "2026-02-09"
type: "FEATURE|BUGFIX|REFACTOR"
---
```

### Pastas Kanban
- **55--backlog:** Tasks pendentes
- **33--in-dev:** Em desenvolvimento
- **77--done:** Concluídas

## 💡 Dicas e Boas Práticas

### Para Criar Tasks
- Seja específico na descrição
- Defina a prioridade correta
- Mencione o agente ideal se souber

### Para Atribuir
- Verifique a carga do agente
- Considere as especialidades
- Use atribuição automática se incerto

### Para Mover Tasks
- Backlog → Em Dev: Quando iniciar trabalho
- Em Dev → Done: Quando concluir
- Done → Backlog: Se precisar reabrir

### Para Comentários
- Seja claro e objetivo
- Inclua contexto se necessário
- Mencione bloqueios explicitamente

## ⚠️ Cuidados e Limitações

### Confirmação Obrigatória
- SEMPRE confirme ações MEDIUM/HIGH com "sim"
- Pode cancelar com "não" a qualquer momento
- Uma ação por vez para evitar confusão

### Limites do Sistema
- Histórico de 10 mensagens
- Respostas limitadas a 4000 caracteres
- Uma pending action por vez

### Segurança
- Apenas chat autorizado pode usar
- Tokens de autenticação obrigatórios
- Logs de todas as ações

## 🚀 Exemplos Práticos

### Exemplo 1: Nova Feature
```
Usuário: cria task: implementar OAuth2 com Google
Junio: ✅ Task criada: AI-UNASSIGNED--TASK-20260209-oauth2-google.md

Usuário: atribui ao Phoenix
Junio: ⚠️ Confirme com "sim"
Usuário: sim
Junio: ✅ Task atribuída ao AI-PHOENIX

Usuário: move para em dev
Junio: ⚠️ Confirme com "sim"
Usuário: sim
Junio: ✅ Task movida para Em Dev
```

### Exemplo 2: Bug Crítico
```
Usuário: cria task: login não funciona em produção com prioridade crítica
Junio: ✅ Task criada com prioridade critical

Usuário: atribui automaticamente
Junio: 🤖 Analisando... melhor agente: AI-PHOENIX
Junio: ⚠️ Confirme com "sim"
Usuário: sim
Junio: ✅ Task atribuída ao AI-PHOENIX
```

### Exemplo 3: Consulta
```
Usuário: status das tasks
Junio: 📊 Status das Tasks:
  📋 Backlog: 5
  🔄 Em Dev: 3
  ✅ Done: 12
  📊 Total: 20

🤖 Status dos Agentes:
🟢 AI-PHOENIX (1/3)
🟢 AI-NEBULOSA (0/2)
🔴 AI-SENTINEL (2/2) - CHEIO
```

## 🔧 Comandos de Debug

### Se Algo Der Errado
```
"sistema saudável?"
"qual foi minha última ação?"
"testa bridge api"
"status dos containers"
```

### Verificar Estado
```
"lista tasks do Phoenix"
"quantas tasks críticas?"
"busca tasks com palavra bloqueio"
"mostra agents disponíveis"
```

## 📈 Evolução do Sistema

### Versão Atual: v2.0 - PM/PO Completo
- ✅ CRUD completo de tasks
- ✅ Gestão de agentes
- ✅ Confirmação de risco
- ✅ Histórico conversacional
- ✅ Formatação rica

### Próximas Versões
- 📋 Inline keyboards
- 📎 Upload de anexos
- 🔄 Integração ClickUp
- 📊 Dashboard web
- 🔔 Notificações push

## 🆘 Ajuda e Suporte

### Comandos de Ajuda
```
"ajuda"
"quais comandos posso usar?"
"como criar uma task?"
"como atribuir agentes?"
```

### Informações de Sistema
```
"versão do sistema"
"status da bridge"
"uptime do bot"
"quantos agentes ativos?"
```

### Contato Humano
- Em caso de bugs críticos
- Se o bot não responder
- Para sugestões de melhorias

## 🎯 Checklist Diário

### Todo Agente Deveria:
- [ ] Verificar status das suas tasks
- [ ] Atualizar progresso se necessário
- [ ] Comunicar bloqueios
- [ ] Mover tasks concluídas para done
- [ ] Pedir novas tasks se disponível

### Comandos para Checklist Diário:
```
"minhas tasks"
"status do Phoenix"
"move minhas tasks concluídas para done"
"tenho tasks bloqueadas?"
"quais tasks disponíveis para mim?"
```

---

## 📌 Resumo Rápido

1. **Acesse:** @JunioDevIA_bot no Telegram
2. **Comande:** Use linguagem natural em português
3. **Confirme:** "sim" para ações de médio/alto risco
4. **Monitore:** Verifique status regularmente
5. **Comunique:** Reporte problemas e bloqueios

**O JunioDevIA Concierge é seu assistente PM/PO 24/7! Use-o para maximizar sua produtividade.** 🚀
