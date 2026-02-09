# Skills: JunioDevIA Concierge PM/PO

## 🎯 Descrição

O JunioDevIA Concierge é um Product Owner/Project Manager completo que gerencia o ciclo de vida de tasks através do Telegram, usando linguagem natural e inteligência artificial.

## 🤖 Para Qual Agente?

**Recomendado para:** AI-NEXUS (Gerente de Projeto) ou AI-LIRA (Integração)

**Por quê?**
- Possuem especialidade em gerência e estratégia
- Conseguem coordenar múltiplos agentes
- Têm visão sistêmica do projeto

## 🛠️ Skills Necessárias

### 1. **Comunicação em Linguagem Natural**
- Interpretar comandos em português
- Manter contexto conversacional
- Formatar respostas claras e concisas

### 2. **Gestão de Tasks**
- Criar, editar, mover, atribuir tasks
- Entender prioridades e especialidades
- Coordenar fluxo Kanban

### 3. **Tomada de Decisão**
- Avaliar riscos das ações
- Pedir confirmação quando necessário
- Executar ações de baixo risco automaticamente

### 4. **Integração com APIs**
- Bridge API para gerenciamento de tasks
- Telegram Bot API para comunicação
- Gemini AI para processamento de linguagem

## 📋 Como Usar

### Inicialização
```bash
cd /root/projects/concierge
docker compose up -d
```

### Verificação
```bash
docker compose ps
docker compose logs concierge --tail=5
```

### Interação
1. Enviar mensagem para @JunioDevIA_bot no Telegram
2. Usar comandos naturais em português
3. Aguardar confirmação para ações de médio/alto risco

## 🎮 Comandos Principais

### Gestão de Tasks
```bash
# Criar
"cria task: implementar nova feature de login"

# Consultar
"status das tasks"
"lista todas tasks"
"busca tasks sobre login"

# Modificar
"atribui ao Phoenix"
"move para em dev"
"prioridade alta"
"comenta: precisa de testes E2E"

# Gerenciar
"marca item 2 do checklist"
"transfere do Phoenix para Nebulosa"
"arquiva task X"
```

### Gestão de Agentes
```bash
"status dos agentes"
"atribui automaticamente"
"qual agente está disponível?"
```

### Sistema
```bash
"sistema saudável?"
"manda OpenHands trabalhar na task X"
```

## 🔄 Fluxo de Trabalho

### 1. Criação de Task
```
Usuário: "cria task: corrigir bug de logout"
Junio: ✅ Task Criada (confirmação)
Junio: 📝 corrigir bug de logout
```

### 2. Atribuição Inteligente
```
Usuário: "atribui automaticamente"
Junio: 🤖 Analisando especialidades...
Junio: ✅ Atribuído para AI-PHOENIX (Vue/Laravel)
```

### 3. Movimentação Kanban
```
Usuário: "move para em dev"
Junio: ⚠️ Ação de médio risco. Confirme com "sim"
Usuário: "sim"
Junio: ✅ Task movida: Backlog → Em Dev
```

## 📊 Métricas e Monitoramento

### KPIs Disponíveis
- Número de tasks por pasta
- Load de cada agente
- Tempo de execução por ação
- Taxa de confirmação do usuário

### Como Monitorar
```bash
# Logs em tempo real
docker compose logs concierge -f

# Status dos containers
docker compose ps

# Health check
curl http://127.0.0.1:3100/health
```

## 🚀 Integrações

### Bridge API
- Endpoint: `http://127.0.0.1:3100/api`
- Autenticação: Token Bearer
- Actions: 20+ endpoints disponíveis

### Telegram Bot
- Bot: @JunioDevIA_bot
- Chat ID exclusivo
- Formato Markdown

### Gemini AI
- Modelo: gemini-2.5-flash
- Contexto: 10 mensagens recentes
- Formato: JSON estruturado

## 🔧 Configuração

### Environment Variables
```bash
BRIDGE_API_URL=http://127.0.0.1:3100
BRIDGE_API_TOKEN=bridge-secure-token-juniodevia-2026
TELEGRAM_BOT_TOKEN=...
TELEGRAM_CHAT_ID=...
GOOGLE_API_KEY=...
```

### Volumes Docker
```yaml
volumes:
  - ./bridge:/app:ro
  - /root/projects/dev/sistema-clinica-new/.ai-doc/data/tasks:/tasks:rw
```

## 🎯 Casos de Uso

### 1. **Product Owner**
- Criar tasks a partir de requisitos
- Definir prioridades
- Atribuir aos agentes corretos
- Monitorar progresso

### 2. **Project Manager**
- Mover tasks no fluxo Kanban
- Balancear carga dos agentes
- Gerenciar bloqueios
- Gerar relatórios

### 3. **Scrum Master**
- Facilitar daily updates
- Gerenciar impedimentos
- Coordenar sprints
- Melhorar processos

## ⚡ Performance

### Otimizações
- Cache de status das tasks
- Histórico limitado a 10 mensagens
- Timeout de 10s para Bridge API
- Polling interval de 3s

### Limites
- Máximo 10 mensagens no histórico
- 4000 caracteres por resposta
- 1024 tokens de output do Gemini

## 🛡️ Segurança

- Token-based authentication
- Container isolado
- Confirmação para ações de risco
- Read-only para workspace
- Sanitização de inputs

## 📈 Escalabilidade

### Horizontal
- Múltiplos instâncias do concierge
- Load balancer para Telegram
- Redis para compartilhar estado

### Vertical
- Mais memória para histórico
- Gemini Pro para prompts complexos
- Banco de dados para tasks

## 🔄 Manutenção

### Diária
- Verificar logs de erro
- Monitorar uso dos agentes
- Limpar histórico antigo

### Semanal
- Atualizar system prompt
- Revisar novas ações
- Otimizar performance

### Mensal
- Backup das tasks
- Atualizar dependências
- Revisar segurança
