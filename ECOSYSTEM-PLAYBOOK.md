# 📚 Ecossistema de Automação - Playbook Operacional

## 🎯 Visão Geral
Ecossistema auto-orquestrado para desenvolvimento contínuo com IA, humanos e sincronização ClickUp.

## 🚀 Iniciação Rápida

### 1. Setup Inicial
```bash
# Configurar variáveis de ambiente
export TELEGRAM_BOT_TOKEN="seu_bot_token"
export TELEGRAM_CHAT_ID="seu_chat_id"
export CLICKUP_API_TOKEN="seu_token"
export CLICKUP_LIST_ID="sua_lista_id"

# Instalar dependências
npm install js-yaml

# Iniciar ecossistema completo
node scripts/ecosystem-runner.js start
```

### 2. Verificação de Status
```bash
# Status geral do ecossistema
node scripts/ecosystem-runner.js status

# Status específico da sincronização
node scripts/clickup-sync.js status

# Status dos agentes
node scripts/task-orchestrator.js status
```

## 🔄 Fluxos de Trabalho

### **Fluxo 1: Detecção Automática**
```
Humano/Agente detecta necessidade
       ↓
Task Detector cria/atualiza task
       ↓
Task Orchestrator atribui para agente especialista
       ↓
Agente executa e reporta progresso
       ↓
ClickUp Sync atualiza (se configurado)
```

### **Fluxo 2: Aprovação Externa**
```
OpenClaw/Nanobot envia requisição
       ↓
Telegram Gateway cria task remota
       ↓
Humano aprova/rejeita via Telegram
       ↓
Task criada formalmente e orquestrada
       ↓
Resultado comunicado via Telegram
```

### **Fluxo 3: Rituais Automáticos**
```
Sistema detecta horário do ritual
       ↓
Coleta dados de todos agentes
       ↓
Gera relatório automático
       ↓
Envia resumo para canais configurados
       ↓
Emotional Modulator celebra se necessário
```

## 🤖 Gestão de Agentes

### **Capacidade e Carga**
```bash
# Verificar carga atual
node scripts/task-orchestrator.js status

# Liberar agente manualmente
node scripts/task-orchestrator.js release AI-PHOENIX

# Forçar orquestração
node scripts/task-orchestrator.js orchestrate
```

### **Especialidades**
- **AI-PHOENIX**: Vue 3, Laravel, Arquitetura (capacity: 3)
- **AI-NEBULOSA**: Testing, Debugging, E2E (capacity: 2)
- **AI-LEIPZIG**: i18n, Documentação (capacity: 2)
- **AI-LIRA**: Integração, Estratégia (capacity: 2)

## 📱 Comunicação e Aprovação

### **Telegram Gateway**
```bash
# Enviar task para aprovação
node scripts/telegram-gateway.js send-task "Título" "Descrição" "TIPO" "Arquivos"

# Aprovar task
node scripts/telegram-gateway.js approve TASK_ID

# Rejeitar task
node scripts/telegram-gateway.js reject TASK_ID "Motivo"

# Gerar relatório diário
node scripts/telegram-gateway.js report
```

### **Comandos no Telegram**
- `/approve_TASKID` - Aprovar task
- `/reject_TASKID` - Rejeitar task
- `/info_TASKID` - Mais informações
- `/priority_TASKID_high` - Definir prioridade

## 🎭 Modulação Emocional

### **Controle Manual**
```bash
# Modular ecossistema
node scripts/emotional-modulator.js modulate

# Criar coffee break
node scripts/emotional-modulator.js coffee-break

# Celebrar conquista
node scripts/emotional-modulator.js celebrate task_completed AGENTE TASK_ID "Detalhes"

# Relatório semanal
node scripts/emotional-modulator.js report
```

### **Gatilhos Automáticos**
- Sentimento negativo > 30% → Coffee break
- Task concluída → Celebração
- Marco alcançado → Celebração especial

## 🔄 Sincronização ClickUp

### **Configuração**
```bash
# Variáveis necessárias
export CLICKUP_API_TOKEN="seu_token"
export CLICKUP_WORKSPACE_ID="workspace_id"
export CLICKUP_LIST_ID="lista_id"
```

### **Operações**
```bash
# Sincronização completa
node scripts/clickup-sync.js sync

# Apenas local → ClickUp
node scripts/clickup-sync.js local-to-clickup

# Apenas ClickUp → local
node scripts/clickup-sync.js clickup-to-local

# Status da sincronização
node scripts/clickup-sync.js status
```

### **Campos Sincronizados**
- Status (pending_triage ↔ to do)
- Prioridade (high/medium/low ↔ urgent/high/normal/low)
- Descrição
- Tags (tipo de task)
- Custom fields (ID local, agente owner)

## 🎭 Rituais do Sprint

### **Execução Manual**
```bash
# Daily stand-up
node scripts/ecosystem-runner.js ritual daily_standup

# Sprint planning
node scripts/ecosystem-runner.js ritual sprint_planning

# Sprint review
node scripts/ecosystem-runner.js ritual sprint_review

# Retrospective
node scripts/ecosystem-runner.js ritual retrospective
```

### **Agendamento Automático**
- **Daily**: 09:30 todos os dias
- **Planning**: Segunda 10:00
- **Review**: Sexta 16:00
- **Retro**: Sexta 17:00

## 📊 Monitoramento e Logs

### **Logs do Sistema**
```bash
# Log principal do ecossistema
tail -f .ai-workspace/ecosystem/ecosystem.log

# Logs de sincronização
ls -la .ai-workspace/ecosystem/clickup-sync-*.json

# Relatórios diários
ls -la .ai-workspace/ecosystem/daily-report-*.json
```

### **Métricas em Tempo Real**
```bash
# Status completo
node scripts/ecosystem-runner.js status

# Métricas emocionais
node scripts/emotional-modulator.js report

# Performance dos agentes
node scripts/task-orchestrator.js status
```

## 🚨 Troubleshooting

### **Problemas Comuns**

#### Ecossistema não inicia
```bash
# Verificar logs
tail -f .ai-workspace/ecosystem/ecosystem.log

# Verificar configuração
node -e "console.log(require('js-yaml').load(require('fs').readFileSync('.ai-workspace/ecosystem/config.yaml', 'utf8')))"

# Parar e reiniciar
node scripts/ecosystem-runner.js stop
node scripts/ecosystem-runner.js start
```

#### Agentes sobrecarregados
```bash
# Verificar carga
node scripts/task-orchestrator.js status

# Liberar agentes específicos
node scripts/task-orchestrator.js release AI-PHOENIX
node scripts/task-orchestrator.js release AI-NEBULOSA

# Ajustar capacidades no config.yaml
```

#### Sincronização ClickUp falha
```bash
# Verificar configuração
echo $CLICKUP_API_TOKEN
echo $CLICKUP_LIST_ID

# Testar conexão
node scripts/clickup-sync.js status

# Forçar sincronização manual
node scripts/clickup-sync.js sync
```

#### Comunicação Telegram não funciona
```bash
# Verificar token
echo $TELEGRAM_BOT_TOKEN

# Testar gateway
node scripts/telegram-gateway.js send-task "Teste" "Mensagem teste"

# Verificar logs
grep "telegram" .ai-workspace/ecosystem/ecosystem.log
```

### **Recuperação de Desastres**

#### Backup do Estado
```bash
# Backup completo do ecossistema
cp -r .ai-workspace/ecosystem backup-ecosystem-$(date +%Y%m%d)

# Backup das tasks
cp -r .ai-doc/data/tasks backup-tasks-$(date +%Y%m%d)
```

#### Restauração
```bash
# Parar ecossistema
node scripts/ecosystem-runner.js stop

# Restaurar backup
cp -r backup-ecosystem-YYYYMMDD/* .ai-workspace/ecosystem/

# Reiniciar
node scripts/ecosystem-runner.js start
```

## 🔧 Personalização

### **Adicionar Novo Agente**
1. Editar `.ai-workspace/ecosystem/config.yaml`
2. Adicionar em `agents`
3. Definir `specialties` e `capacity`
4. Reiniciar ecossistema

###Modificar Rituais**
1. Editar `sprint.rituais` no config.yaml
2. Ajustar horários e dias
3. Reiniciar ecossistema

### **Novos Canais de Comunicação**
1. Adicionar em `channels` no config.yaml
2. Implementar script específico
3. Adicionar ao ecosystem-runner.js

## 📈 Melhores Práticas

### **Operação Diária**
1. **Manhã**: Verificar status do ecossistema
2. **Durante**: Monitorar carga dos agentes
3. **Tarde**: Revisar tasks concluídas
4. **Noite**: Verificar relatórios e logs

### **Gestão de Tasks**
1. Manter descrições claras e objetivas
2. Definir prioridades corretamente
3. Aprovar/rejeitar tasks rapidamente
4. Documentar decisões importantes

### **Comunicação**
1. Usar comandos padrão do Telegram
2. Responder a solicitações de aprovação
3. Fornecer feedback construtivo
4. Celebrar conquistas do time

## 🎯 KPIs e Métricas

### **Performance**
- Tempo médio de orquestração
- Taxa de conclusão de tasks
- Utilização dos agentes
- Tempo de sincronização ClickUp

### **Qualidade**
- Taxa de rejeição de tasks
- Número de blockers
- Saúde emocional do ecossistema
- Satisfação do time humano

### **Produtividade**
- Tasks por dia/semana
- Velocity do sprint
- Tempo de ciclo das tasks
- Taxa de entrega contínua

---

## 🆘 Suporte

### **AI-NEXUS - Gateway Central**
Para qualquer dúvida de gestão, roadmap ou coordenação:
```
"AI-NEXUS, qual o status atual do projeto?"
"AI-NEXUS, preciso de um status report"
"AI-NEXUS, qual a prioridade agora?"
```

### **Comandos de Emergência**
```bash
# Parada emergencial
node scripts/ecosystem-runner.js stop

# Verificação crítica
node scripts/ecosystem-runner.js status

# Reinício completo
node scripts/ecosystem-runner.js restart
```

---

**Versão:** 1.0.0  
**Atualizado:** 2026-02-09  
**Status:** Produção ✅
