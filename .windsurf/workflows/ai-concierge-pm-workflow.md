---
description: Workflow completo para gestão de tasks via JunioDevIA Concierge PM/PO
---

# Workflow: Gestão de Tasks com JunioDevIA Concierge

## 🎯 Objetivo

Automatizar o ciclo de vida completo de tasks usando o JunioDevIA Concierge como Product Owner/Project Manager via Telegram.

## 🔄 Fluxo Principal

### 1. Criação de Task
```bash
# Comando via Telegram
"cria task: [descrição] com prioridade [alta|media|baixa] para [agente]"

# Exemplo:
"cria task: implementar autenticação OAuth2 com prioridade alta para AI-PHOENIX"
```

### 2. Atribuição Inteligente
```bash
# Atribuição manual
"atribui ao AI-PHOENIX"

# Atribuição automática
"atribui automaticamente"
"qual o melhor agente para esta task?"
```

### 3. Movimentação Kanban
```bash
# Mover entre pastas
"move para backlog"
"move para em dev"
"move para done"

# Verificar status
"status das tasks"
"quantas tasks em dev?"
```

### 4. Atualizações
```bash
# Comentários
"comenta: precisa de testes E2E"
"adiciona nota: bloqueado pela API externa"

# Prioridade
"prioridade crítica"
"muda prioridade para baixa"

# Checklist
"marca item 1 como feito"
"desmarca item 3"
```

## 📋 Sub-workflows

### Workflow A: Onboarding de Nova Feature
1. **Criar task principal**
   ```
   "cria task: implementar feature X com prioridade alta"
   ```

2. **Decompor em subtarefas**
   ```
   "cria task: API para feature X"
   "cria task: Frontend para feature X"
   "cria task: Testes para feature X"
   ```

3. **Atribuir especialistas**
   ```
   "atribui API para AI-PHOENIX"
   "atribui Frontend para AI-SPARK"
   "atribui Testes para AI-NEBULOSA"
   ```

4. **Mover para desenvolvimento**
   ```
   "move todas para em dev"
   ```

### Workflow B: Gestão de Bug Crítico
1. **Reportar bug**
   ```
   "cria task: bug crítico - login não funciona com prioridade crítica"
   ```

2. **Atribuição urgente**
   ```
   "atribui ao agente disponível mais rápido"
   "move para em dev imediatamente"
   ```

3. **Monitoramento**
   ```
   "status da task de bug"
   "comenta: usuário impactado, urgência máxima"
   ```

### Workflow C: Daily Standup Automático
1. **Status geral**
   ```
   "status das tasks"
   "status dos agentes"
   ```

2. **Bloqueios**
   ```
   "busca tasks com palavra bloqueado"
   "lista tasks paradas há mais de 2 dias"
   ```

3. **Realocação**
   ```
   "transfere tasks sobrecarregadas"
   "balanceia carga dos agentes"
   ```

## 🤖 Integração com Outros Agentes

### AI-PHOENIX (Fullstack)
```bash
"atribui tasks Vue/Laravel ao Phoenix"
"move tasks do Phoenix para done quando finalizar"
```

### AI-NEBULOSA (QA)
```bash
"move tasks para Nebulosa para testes"
"cria task de teste para feature X"
```

### AI-SENTINEL (DevOps)
```bash
"atribui tasks de deploy ao Sentinel"
"move tasks de segurança para Sentinel"
```

## 📊 Relatórios Automáticos

### Relatório Diário
```bash
"gera relatório do dia"
"mostra produtividade dos agentes"
"lista tasks concluídas hoje"
```

### Relatório Semanal
```bash
"relatório semanal de progresso"
"métricas do sprint"
"previsão de conclusão"
```

## ⚡ Comandos Avançados

### Operações em Lote
```bash
"move todas tasks do Phoenix para done"
"atribui todas tasks de teste à Nebulosa"
"muda prioridade de tasks bloqueadas para alta"
```

### Busca e Filtro
```bash
"busca tasks sobre autenticação"
"lista tasks críticas em dev"
"mostra tasks sem atribuição"
```

### Análise e Previsão
```bash
"previsão de conclusão do sprint"
"análise de carga dos agentes"
"recomenda alocação ótima"
```

## 🔧 Configuração e Manutenção

### Setup Inicial
```bash
# 1. Iniciar containers
cd /root/projects/concierge
docker compose up -d

# 2. Verificar status
docker compose ps
docker compose logs concierge --tail=10

# 3. Testar conexão
curl http://127.0.0.1:3100/health
```

### Monitoramento Contínuo
```bash
# Logs em tempo real
docker compose logs concierge -f

# Verificar ações recentes
docker compose logs bridge --tail=50 | grep "MEDIUM\|HIGH"

# Status dos agentes
curl -X POST http://127.0.0.1:3100/api \
  -H "X-Bridge-Token: bridge-secure-token-juniodevia-2026" \
  -d '{"action": "agents.status"}'
```

### Backup e Recovery
```bash
# Backup das tasks
tar -czf tasks-backup-$(date +%Y%m%d).tar.gz \
  /root/projects/dev/sistema-clinica-new/.ai-doc/data/tasks/

# Restore
tar -xzf tasks-backup-YYYYMMDD.tar.gz -C /
docker compose restart bridge
```

## 🚀 Otimizações

### Performance
- Manter histórico limitado a 10 mensagens
- Usar cache para status frequentes
- Paralelizar operações de baixo risco

### Experiência do Usuário
- Respostas formatadas com emojis
- Confirmação clara para ações de risco
- Feedback imediato para operações

### Escalabilidade
- Múltiplas instâncias do concierge
- Load balancer para Telegram
- Banco de dados para persistência

## 🛡️ Segurança e Boas Práticas

### Autenticação
- Token único para Bridge API
- Chat ID exclusivo no Telegram
- Validação de todas as entradas

### Controle de Acesso
- Ações de alto risco exigem confirmação
- Auditoria de todas as operações
- Logs detalhados para troubleshooting

### Recuperação de Desastres
- Backup automático das tasks
- Rollback rápido para configurações
- Modo degradado para emergências

## 📈 KPIs e Métricas

### Produtividade
- Tasks criadas por dia
- Tempo médio de conclusão
- Taxa de conclusão por agente

### Qualidade
- Tasks reabertas
- Bugs pós-implementação
- Satisfação do usuário

### Eficiência
- Tempo de resposta do bot
- Taxa de confirmação do usuário
- Uso dos comandos avançados

## 🔄 Melhoria Contínua

### Feedback Loop
1. Coletar feedback dos usuários
2. Analisar logs de uso
3. Identificar padrões de erro
4. Implementar melhorias

### Atualizações
- Novos comandos baseados no uso
- Melhorias no system prompt
- Otimizações de performance
- Correções de segurança

## 🎯 Casos de Uso Avançados

### 1. Gestão de Sprints
```bash
"cria sprint 2 semanas"
"move tasks do sprint atual para done"
"planeja próximo sprint baseado no backlog"
```

### 2. Gestão de Releases
```bash
"cria release v1.2.0"
"move tasks concluídas para release"
"agenda deploy para produção"
```

### 3. Gestão de Equipe
```bash
"adiciona agente AI-ORION com especialidade X"
"remove agente AI-LEGADO"
"rebalanceia carga da equipe"
```

## 📞 Suporte e Troubleshooting

### Problemas Comuns
- **Bot não responde:** Verificar containers e logs
- **Ação não executa:** Confirmar token e permissões
- **Task não encontrada:** Verificar nome e pasta

### Comandos de Debug
```bash
# Verificar saúde do sistema
"sistema saudável?"

# Testar conexão com Bridge
"testa bridge api"

# Verificar última ação
"qual foi minha última ação?"
```

### Contato e Escalation
- Logs detalhados em `docker compose logs`
- Status em tempo real no Telegram
- Documentação completa em `/docs/`
