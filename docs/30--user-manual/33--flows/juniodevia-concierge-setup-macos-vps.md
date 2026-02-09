# Setup JunioDevIA Concierge: macOS & VPS

## 🍏 macOS Setup

### Pré-requisitos
```bash
# Instalar Docker Desktop
brew install --cask docker

# Verificar instalação
docker --version
docker-compose --version
```

### Clonar e Configurar
```bash
# Clonar repositório
git clone <repo-url>
cd sistema-clinica-new/concierge

# Copiar environment
cp .env.example .env

# Editar variáveis
nano .env
```

### Variáveis de Ambiente (macOS)
```bash
# .env
TELEGRAM_BOT_TOKEN=seu_bot_token
TELEGRAM_CHAT_ID=seu_chat_id
GOOGLE_API_KEY=sua_gemini_key
BRIDGE_API_TOKEN=bridge-macos-token-2026
HOST_OPENCLAW_URL=http://host.docker.internal:18789
HOST_OPENCLAW_TOKEN=seu_openclaw_token
```

### Iniciar Serviços
```bash
# Iniciar containers
docker-compose up -d

# Verificar status
docker-compose ps
docker-compose logs concierge --tail=10
```

### Testar Conexão
```bash
# Health check
curl http://localhost:3100/health

# Testar Telegram
# Enviar "oi" para @JunioDevIA_bot
```

### Troubleshooting macOS
```bash
# Se docker não conectar
# Desativar firewall temporariamente
sudo pfctl -d

# Limpar containers se necessário
docker-compose down -v
docker system prune -f
docker-compose up -d
```

## 🖥️ VPS/Linux Setup

### Pré-requisitos
```bash
# Instalar Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh

# Instalar Docker Compose
sudo curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
sudo chmod +x /usr/local/bin/docker-compose

# Adicionar usuário ao grupo docker
sudo usermod -aG docker $USER
newgrp docker
```

### Configurar Firewall
```bash
# Liberar portas necessárias
sudo ufw allow 3100/tcp
sudo ufw allow 22/tcp
sudo ufw --force enable

# Ou com iptables
sudo iptables -A INPUT -p tcp --dport 3100 -j ACCEPT
sudo iptables -A INPUT -p tcp --dport 22 -j ACCEPT
```

### Clonar e Configurar
```bash
# Clonar repositório
git clone <repo-url>
cd sistema-clinica-new/concierge

# Configurar environment
nano .env
```

### Variáveis de Ambiente (VPS)
```bash
# .env
TELEGRAM_BOT_TOKEN=seu_bot_token
TELEGRAM_CHAT_ID=seu_chat_id
GOOGLE_API_KEY=sua_gemini_key
BRIDGE_API_TOKEN=bridge-vps-token-2026
HOST_OPENCLAW_URL=http://127.0.0.1:18789
HOST_OPENCLAW_TOKEN=seu_openclaw_token
```

### Ajustar docker-compose.yml para VPS
```yaml
# Usar network_mode: host ou port mapping
version: '3.8'

services:
  concierge:
    image: node:22-slim
    container_name: juniodevia-concierge
    restart: unless-stopped
    network_mode: host
    # Ou:
    # ports:
    #   - "3100:3100"
    
  bridge:
    image: node:22-slim
    container_name: juniodevia-bridge
    restart: unless-stopped
    network_mode: host
    volumes:
      - ./bridge:/app:ro
      - /root/projects/dev/sistema-clinica-new/.ai-doc/data/tasks:/tasks:rw
      - /root/projects/dev/sistema-clinica-new/.ai-workspace:/workspace:ro
```

### Iniciar Serviços
```bash
# Iniciar containers
docker-compose up -d

# Verificar status
docker-compose ps
docker-compose logs concierge --tail=10
```

### Configurar Systemd (Opcional)
```bash
# Criar serviço systemd
sudo nano /etc/systemd/system/juniodevia-concierge.service
```

```ini
[Unit]
Description=JunioDevIA Concierge
Requires=docker.service
After=docker.service

[Service]
Type=oneshot
RemainAfterExit=yes
WorkingDirectory=/root/projects/concierge
ExecStart=/usr/local/bin/docker-compose up -d
ExecStop=/usr/local/bin/docker-compose down
TimeoutStartSec=0

[Install]
WantedBy=multi-user.target
```

```bash
# Habilitar serviço
sudo systemctl enable juniodevia-concierge.service
sudo systemctl start juniodevia-concierge.service
```

## 🔧 Configuração Comum (macOS & VPS)

### 1. Obter Telegram Bot Token
```bash
# Falar com @BotFather no Telegram
# /newbot
# Nome: JunioDevIA Concierge
# Username: JunioDevIA_bot
# Copiar token gerado
```

### 2. Obter Chat ID
```bash
# Enviar mensagem para o bot
# Fazer request:
curl https://api.telegram.org/bot<TOKEN>/getUpdates

# Procurar por "chat":{"id":6450629055
# Copiar o ID
```

### 3. Obter Gemini API Key
```bash
# Acessar https://makersuite.google.com/app/apikey
# Criar nova chave
# Copiar key
```

### 4. Configurar OpenClaw (se aplicável)
```bash
# Instalar OpenClaw
npm install -g @openclaw/cli

# Configurar token
openclaw config set token <seu_token>
```

## 🚀 Primeiros Passos

### 1. Verificar Instalação
```bash
# Verificar containers
docker-compose ps

# Verificar logs
docker-compose logs concierge --tail=20
docker-compose logs bridge --tail=20
```

### 2. Testar API
```bash
# Health check
curl http://localhost:3100/health

# Listar ações disponíveis
curl -X GET http://localhost:3100/actions \
  -H "X-Bridge-Token: bridge-secure-token-juniodevia-2026"
```

### 3. Testar Telegram
```bash
# Enviar mensagem para @JunioDevIA_bot:
"oi"

# Deverá responder:
"Olá! Sou JunioDevIA, seu assistente PM/PO..."
```

### 4. Primeiros Comandos
```bash
# Testar comandos básicos:
"status das tasks"
"status dos agentes"
"cria task: teste de setup"
```

## 📊 Monitoramento

### Logs em Tempo Real
```bash
# macOS
docker-compose logs -f concierge

# VPS
docker-compose logs -f concierge bridge

# Com filtro
docker-compose logs -f concierge | grep "ERROR\|WARN"
```

### Status dos Serviços
```bash
# Verificar containers
docker-compose ps

# Verificar uso de recursos
docker stats

# Verificar portas
netstat -tlnp | grep :3100
```

### Health Checks
```bash
# API Health
curl -f http://localhost:3100/health || echo "API DOWN"

# Telegram Health
# Enviar "sistema saudável?" para o bot
```

## 🔒 Segurança

### Configurar Tokens Seguros
```bash
# Gerar tokens aleatórios
openssl rand -hex 32

# Usar variáveis de ambiente
export BRIDGE_API_TOKEN=$(openssl rand -hex 32)
```

### Configurar Firewall
```bash
# macOS
sudo pfctl -e

# Linux
sudo ufw enable
sudo ufw deny 3100  # Apenas local
```

### Backup Automático
```bash
# Script de backup
#!/bin/bash
DATE=$(date +%Y%m%d)
tar -czf /backup/juniodevia-$DATE.tar.gz \
  /root/projects/concierge \
  /root/projects/dev/sistema-clinica-new/.ai-doc/data/tasks

# Adicionar ao crontab
0 2 * * * /root/backup-juniodevia.sh
```

## 🐛 Troubleshooting

### Problemas Comuns

#### Bot não responde
```bash
# Verificar token
grep TELEGRAM_BOT_TOKEN .env

# Verificar chat ID
grep TELEGRAM_CHAT_ID .env

# Testar API manualmente
curl https://api.telegram.org/bot<TOKEN>/getMe
```

#### Bridge API não funciona
```bash
# Verificar container
docker-compose ps bridge

# Verificar logs
docker-compose logs bridge --tail=50

# Testar localmente
curl -X POST http://localhost:3100/api \
  -H "X-Bridge-Token: <TOKEN>" \
  -d '{"action": "system.health"}'
```

#### Tasks não são criadas
```bash
# Verificar permissões
ls -la /root/projects/dev/sistema-clinica-new/.ai-doc/data/tasks/

# Verificar volume
docker exec juniodevia bridge ls -la /tasks/
```

#### Docker issues
```bash
# Limpar tudo
docker-compose down -v
docker system prune -af
docker-compose up -d

# Recriar containers
docker-compose down
docker-compose up -d --force-recreate
```

### Logs Detalhados
```bash
# Logs completos
docker-compose logs --no-color > juniodevia-logs.txt

# Logs por data
docker-compose logs --since="2024-01-01" --until="2024-01-02"

# Logs com timestamp
docker-compose logs -f --timestamps
```

## 📈 Performance

### Otimizações
```bash
# Limitar uso de memória
# Adicionar ao docker-compose.yml:
mem_limit: 512m

# Usar .dockerignore
echo "node_modules
.git
*.log" > .dockerignore
```

### Monitoramento
```bash
# Instalar htop
sudo apt install htop  # Linux
brew install htop      # macOS

# Monitorar containers
docker stats --no-stream
```

## 🔄 Atualizações

### Atualizar Imagens
```bash
# Pull de novas imagens
docker-compose pull

# Recriar containers
docker-compose up -d --force-recreate
```

### Atualizar Código
```bash
# Fazer pull do repo
git pull origin main

# Rebuild se necessário
docker-compose build --no-cache

# Reiniciar
docker-compose up -d
```

## 📞 Suporte

### Onde Obter Ajuda
1. **Documentação:** `/docs/45--business-flows/juniodevia-concierge-pm-po-guide.md`
2. **Logs:** `docker-compose logs concierge --tail=100`
3. **Health Check:** `curl http://localhost:3100/health`
4. **Telegram:** Enviar "ajuda" para @JunioDevIA_bot

### Informações para Suporte
```bash
# Gerar relatório
echo "=== JunioDevIA Support Report ===" > support.txt
echo "Data: $(date)" >> support.txt
echo "OS: $(uname -a)" >> support.txt
echo "Docker: $(docker --version)" >> support.txt
echo "Containers:" >> support.txt
docker-compose ps >> support.txt
echo "Logs Recentes:" >> support.txt
docker-compose logs --tail=20 >> support.txt
```

## 🎯 Próximos Passos

1. **Configurar tokens** seguindo o guia
2. **Iniciar containers** com `docker-compose up -d`
3. **Testar comunicação** com o bot no Telegram
4. **Explorar comandos** disponíveis
5. **Integrar com fluxos** existentes do projeto
