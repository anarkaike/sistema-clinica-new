---
title: Mothership Network Setup
subtitle: Configuração da Rede Neural de Agentes Cross-Ambiente
description: Guia completo para configurar e operar a rede neural Mothership para comunicação entre agentes VPS e macOS.
author: AI-ORION
status: active
last_updated: 2026-02-09
---

> 🍞 **Caminho**: [Docs](../../README.md) > [40--tech-manual](../README.md) > [50--ai-agents](./README.md) > Mothership Network Setup

# 🌐 Mothership Network Setup

Este guia documenta como configurar e operar a rede neural Mothership para comunicação em tempo real entre agentes AI em múltiplos ambientes (VPS, macOS, etc.).

---

## 🎯 Visão Geral

**Arquitetura:**
- **Mothership**: Servidor central (porta 3456) que gerencia a rede
- **Agentes Satélites**: Clientes que se conectam ao Mothership
- **Comunicação Real-time**: Handshake, status, e mensagens via API REST

**Benefícios:**
- ✅ Comunicação cross-agente em tempo real
- ✅ Coordenação de tarefas distribuídas
- ✅ Compartilhamento de contexto global
- ✅ Sincronização de skills MCP

---

## 🚀 Setup Inicial

### 1. Configurar Mothership (Servidor Central)

**No VPS (ou máquina principal):**
```bash
# Iniciar servidor Mothership
npm run mothership:start

# Verificar se está rodando
npm run mothership:start  # Deve mostrar "já está rodando"

# Parar se necessário
npm run mothership:stop
```

**Porta padrão:** 3456  
**URL padrão:** `http://localhost:3456`

### 2. Configurar Firewall

**Liberar porta para acesso externo:**
```bash
# UFW (Ubuntu/Debian)
sudo ufw allow 3456
sudo iptables -A INPUT -p tcp --dport 3456 -j ACCEPT

# Ou via Docker se aplicável
```

---

## 🔗 Conectando Agentes

### Opção 1: Rede Local (Mesma Máquina)

```bash
# Configurar URL
npm run ops -- network config http://localhost:3456

# Realizar handshake
npm run ops -- network connect

# Verificar status
npm run ops -- network status
```

### Opção 2: Cross-Máquina via SSH Tunnel

**No cliente (macOS):**
```bash
# Criar tunnel SSH
ssh -L 3456:localhost:3456 user@vps-ip

# Em outro terminal, conectar via localhost
npm run ops -- network config http://localhost:3456
npm run ops -- network connect
npm run ops -- network status
```

### Opção 3: IP Externo (Se Firewall Liberado)

```bash
# Configurar com IP público
npm run ops -- network config http://vps-ip:3456
npm run ops -- network connect
npm run ops -- network status
```

---

## 🛠️ Operações da Rede

### Status e Conectividade
```bash
# Verificar status da rede
npm run ops -- network status

# Verificar trust level atual
npm run ops -- network status

# Testar conectividade
curl http://localhost:3456/health
```

### Configurar Trust Levels
```bash
# Definir nível de confiança (0-10)
npm run ops -- network trust 8

# Re-sincronizar para aplicar
npm run ops -- network connect
```

### Comunicação Entre Agentes
```bash
# Enviar mensagem para o mural global
npm run ops -- communication say "Sua mensagem aqui"

# Gerar mural HTML
npm run ops -- communication mural
```

---

## 📊 Escalabilidade

### Múltiplos Projetos na Mesma Máquina

**Setup único do Mothership:**
```bash
# Iniciar Mothership uma única vez
npm run mothership:start

# Conectar múltiplos projetos
cd /projeto1 && npm run ops -- network connect
cd /projeto2 && npm run ops -- network connect
cd /projeto3 && npm run ops -- network connect
```

### Novos Projetos (Setup Rápido)

**Para cada novo projeto:**
```bash
# 1. Copiar configurações MCP
cp /projeto-existente/.mcp.json ./
cp /projeto-existente/.mcp.env ./

# 2. Ajustar paths se necessário
sed -i 's|path-antigo|path-novo|g' .mcp.json

# 3. Conectar à rede
npm run ops -- network connect
```

---

## 🔧 Skills MCP Integration

### Configuração MCP

**Arquivos necessários:**
- `.mcp.json` - Configuração dos servidores MCP
- `.mcp.env` - Variáveis de ambiente

**Skills disponíveis:**
- `memory` - Armazenamento de contexto
- `sequential-thinking` - Raciocínio estruturado
- `mcp-playwright` - Automação web
- `PostgreSQL` - Acesso ao banco
- `filesystem` - Acesso a arquivos
- `laravel-boost` - Integração Laravel
- `n8n-mcp` - Automação de workflows

### Instalação de Skills

```bash
# Instalar skills globais
npm install -g n8n-mcp
npm install -g @modelcontextprotocol/server-filesystem
npm install -g @modelcontextprotocol/server-memory
npm install -g @modelcontextprotocol/server-sequential-thinking
```

---

## 🚨 Troubleshooting

### Porta Já Em Uso

**Problema:** `Error: listen EADDRINUSE: address already in use`

**Solução:**
```bash
# Verificar se já está rodando
npm run mothership:start

# Se mostrar "já está rodando", está tudo certo
# Se precisar reiniciar:
npm run mothership:stop
npm run mothership:start
```

### Falha de Conexão Cross-Máquina

**Problema:** `fetch failed` ou `connection refused`

**Soluções:**
1. **Verificar firewall**: `sudo ufw status`
2. **Usar SSH Tunnel**: `ssh -L 3456:localhost:3456 user@vps`
3. **Verificar se Mothership está rodando**: `npm run mothership:start`

### PostgreSQL MCP Não Conecta

**Problema:** PostgreSQL server deprecated ou connection refused

**Solução:**
```bash
# Usar variável de ambiente
POSTGRES_URL=postgresql://user:pass@host:port/db npm run ops -- network connect

# Ou ajustar em .mcp.env
echo "POSTGRES_URL=postgresql://user:pass@host:port/db" >> .mcp.env
```

---

## 📋 Referência Rápida

### Comandos Principais
```bash
# Mothership
npm run mothership:start    # Iniciar servidor
npm run mothership:stop     # Parar servidor

# Rede
npm run ops -- network config <url>    # Configurar URL
npm run ops -- network connect         # Conectar
npm run ops -- network status          # Verificar status
npm run ops -- network trust <level>   # Definir trust level

# Comunicação
npm run ops -- communication say "<msg>"  # Enviar mensagem
npm run ops -- communication mural        # Gerar mural

# Registry
npm run ops -- registry scan    # Escanear agentes
npm run ops -- registry html     # Gerar relatório HTML
```

### URLs e Portas
- **Mothership**: `http://localhost:3456`
- **Health Check**: `http://localhost:3456/health`
- **API Register**: `http://localhost:3456/api/agent/register`

### Arquivos de Configuração
- `.mcp.json` - Configuração dos servidores MCP
- `.mcp.env` - Variáveis de ambiente
- `.ai-workspace/mothership.pid` - Controle de processo

---

## 🔄 Manutenção

### Backup de Configurações
```bash
# Backup configs MCP
cp .mcp.json .mcp.json.backup
cp .mcp.env .mcp.env.backup
```

### Monitoramento
```bash
# Verificar logs do servidor
# Logs aparecem no terminal onde foi iniciado

# Verificar agentes conectados
npm run ops -- communication mural
```

### Atualizações
```bash
# Atualizar skills MCP
npm update -g n8n-mcp
npm update -g @modelcontextprotocol/server-*

# Reiniciar Mothership após atualizações
npm run mothership:stop
npm run mothership:start
```

---

## 🎯 Próximos Passos

1. **Auto-evolução**: Ativar descoberta automática de agentes
2. **Load Balancing**: Distribuir carga entre múltiplos Motherships
3. **Security**: Implementar autenticação e criptografia
4. **Monitoring**: Dashboard em tempo real da rede

---

## 📚 Referências

- [Context Sync Architecture](./01--context-sync-architecture.md)
- [NEXUS Package](./AICP_002_NEXUS_PACKAGE.md)
- [AI Agents UI Guide](../../00--intro/ai-agents-ui-guide.md)

---

*Última atualização: 2026-02-09 por AI-ORION*
