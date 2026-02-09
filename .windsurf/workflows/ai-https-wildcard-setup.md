---
description: Setup completo de HTTPS wildcard para novos projetos/ambientes
---

# 🔐 HTTPS Wildcard Setup Workflow

Workflow automatizado para configurar HTTPS wildcard resiliente usando Let's Encrypt, Nginx proxy e scripts de gerenciamento.

## 🎯 Objetivo

Configurar HTTPS válido para múltiplos subdomínios `*.servinder.com.br` de forma automatizada e resiliente, eliminando sofrimento manual com certificados.

## 📋 Pré-requisitos

- Docker + Docker Compose instalados
- Domínio apontando para VPS: `*.servinder.com.br → IP_VPS`
- Acesso root à VPS
- Portas 80/443 disponíveis

## 🚀 Execução do Workflow

### Passo 1: Diagnóstico Inicial
```bash
# Verificar portas
ss -tlnp | grep -E ':(80|443) '

# Verificar Docker
docker --version && docker compose --version

# Verificar DNS
dig +short *.servinder.com.br
```

### Passo 2: Criar Estrutura de Diretórios
```bash
mkdir -p /root/projects/{logs,acme-challenge,letsencrypt}
```

### Passo 3: Gerar Certificados Iniciais
```bash
# Parar qualquer proxy existente
docker stop nginx-proxy-alphaclinics 2>/dev/null || true

# Gerar certificado multi-domínio
certbot certonly --standalone \
  -d dev.alphaclinics.servinder.com.br \
  -d hmg.alphaclinics.servinder.com.br \
  -d alphaclinics.servinder.com.br \
  -d n8n.servinder.com.br \
  -d chatwoot.servinder.com.br \
  -d grafana.servinder.com.br \
  -d portainer.servinder.com.br \
  -d pgadmin.servinder.com.br \
  --non-interactive --agree-tos --email admin@servinder.com.br \
  --cert-name servinder-wildcard
```

### Passo 4: Copiar Certificados para Volume
```bash
# Copiar certificados para bind mount
cp -rL /etc/letsencrypt/live/servinder-wildcard /root/projects/letsencrypt/live/
cp -rL /etc/letsencrypt/archive/servinder-wildcard /root/projects/letsencrypt/archive/
```

### Passo 5: Configurar Nginx Proxy
```bash
# Criar config nginx (já existe em /root/projects/conf/nginx-wildcard.conf)
# Criar docker-compose (já existe em /root/projects/nginx-wildcard-proxy.yml)
```

### Passo 6: Subir Proxy
```bash
cd /root/projects
docker compose -f nginx-wildcard-proxy.yml up -d
```

### Passo 7: Configurar Firewall Docker
```bash
# Adicionar regras DOCKER-USER
iptables -I DOCKER-USER -p tcp --dport 80 -j ACCEPT
iptables -I DOCKER-USER -p tcp --dport 443 -j ACCEPT

# Persistir via crontab
echo "@reboot /root/projects/fix-docker-firewall.sh" | crontab -
```

### Passo 8: Configurar Auto-renovação
```bash
# Adicionar crontab de renovação
echo "0 3 * * * /root/projects/ssl-manager.sh renew >> /root/projects/logs/ssl-renew.log 2>&1" | crontab -
```

### Passo 9: Verificação Final
```bash
# Usar skill de verificação
node /root/projects/dev/sistema-clinica-new/scripts/ops/ssl-manager-skill.js verify-all

# Testar todos domínios
for d in dev.alphaclinics.servinder.com.br hmg.alphaclinics.servinder.com.br alphaclinics.servinder.com.br n8n.servinder.com.br chatwoot.servinder.com.br grafana.servinder.com.br portainer.servinder.com.br pgadmin.servinder.com.br; do
  echo -n "$d: "
  curl -s -o /dev/null -w "%{http_code}" https://$d/
done
```

## 🛠️ Operações Pós-Setup

### Adicionar Novo Subdomínio
```bash
# Usar skill automatizada
node /root/projects/dev/sistema-clinica-new/scripts/ops/ssl-manager-skill.js add wiki.servinder.com.br wiki-container 3000

# Ou manualmente
/root/projects/ssl-manager.sh add wiki.servinder.com.br wiki-container 3000
```

### Verificar Status
```bash
# Status completo
node /root/projects/dev/sistema-clinica-new/scripts/ops/ssl-manager-skill.js status

# Diagnóstico completo
node /root/projects/dev/sistema-clinica-new/scripts/ops/ssl-manager-skill.js diagnose
```

### Renovação Manual
```bash
/root/projects/ssl-manager.sh renew
```

## 🔧 Troubleshooting Comum

### ERR_CONNECTION_TIMED_OUT
```bash
# Verificar firewall Docker
iptables -L DOCKER-USER -n --line-numbers

# Corrigir se necessário
iptables -I DOCKER-USER -p tcp --dport 80 -j ACCEPT
iptables -I DOCKER-USER -p tcp --dport 443 -j ACCEPT
```

### NET::ERR_CERT_AUTHORITY_INVALID
```bash
# Limpar HSTS no Chrome
# chrome://net-internals/#hsts → Delete domain policies

# Ou testar em aba anônima
```

### Assets 404 (página branca)
```bash
# Copiar assets do app para nginx
docker cp sistema-clinica-dev-app:/var/www/html/public/build/. sistema-clinica-dev-nginx:/var/www/html/public/build/
docker restart sistema-clinica-dev-nginx
```

## 📚 Documentação de Referência

- **Playbook completo:** `/root/projects/docs/40--tech-manual/20--project-architecture-patterns/https-wildcard-playbook.md`
- **Skill para agentes:** `/root/projects/dev/sistema-clinica-new/scripts/ops/ssl-manager-skill.js`
- **Script principal:** `/root/projects/ssl-manager.sh`

## 🔄 Manutenção

### Automática (via crontab)
- Renovação diária às 3h da manhã
- Firewall no boot

### Manual recomendada
- Semanal: verificar logs de renovação
- Mensal: backup de certificados
- Trimestral: revisão de novos subdomínios

## 🎯 Checklist de Validação

- [ ] Portas 80/443 abertas
- [ ] Certificado gerado e válido
- [ ] Proxy nginx rodando
- [ ] Firewall Docker configurado
- [ ] Auto-renovação agendada
- [ ] Todos subdomínios respondendo HTTPS 200/302
- [ ] Documentação acessível aos agentes
- [ ] Skills funcionais

---

**⚠️ Importante:** Este workflow deve ser executado exatamente como documentado. Qualquer desvio pode causar falha no setup. Use sempre as skills automatizadas para operações diárias.