#!/usr/bin/env node

/**
 * 🔐 SSL Manager Skill for AI Agents
 * 
 * Skill automatizada para gerenciamento de HTTPS wildcard
 * Baseada no playbook: /root/projects/docs/40--tech-manual/20--project-architecture-patterns/https-wildcard-playbook.md
 * 
 * Uso:
 *   node ssl-manager-skill.js status
 *   node ssl-manager-skill.js add <domain> <container> [port]
 *   node ssl-manager-skill.js diagnose
 *   node ssl-manager-skill.js verify-all
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const SSL_MANAGER_SCRIPT = '/root/projects/ssl-manager.sh';
const PLAYBOOK_PATH = '/root/projects/docs/40--tech-manual/20--project-architecture-patterns/https-wildcard-playbook.md';

// Cores para output
const colors = {
    reset: '\x1b[0m',
    red: '\x1b[31m',
    green: '\x1b[32m',
    yellow: '\x1b[33m',
    blue: '\x1b[34m',
    cyan: '\x1b[36m'
};

function log(message, color = 'reset') {
    console.log(`${colors[color]}${message}${colors.reset}`);
}

function logSection(title) {
    log(`\n🔧 ${title}`, 'cyan');
    log('='.repeat(50), 'cyan');
}

function execCommand(command, description = '') {
    try {
        if (description) log(`📋 ${description}`, 'blue');
        const result = execSync(command, { encoding: 'utf8', timeout: 30000 });
        return result.trim();
    } catch (error) {
        log(`❌ Erro executando: ${command}`, 'red');
        log(`   ${error.message}`, 'red');
        return null;
    }
}

// ============================================================
// COMANDOS
// ============================================================

function cmdStatus() {
    logSection('🔍 Status dos Certificados SSL');
    
    const status = execCommand(`${SSL_MANAGER_SCRIPT} status`);
    if (status) {
        console.log(status);
    }
    
    logSection('📊 Resumo Rápido');
    
    // Verificar expiração
    const expiry = execCommand(`openssl x509 -enddate -noout -in /etc/letsencrypt/live/servinder-wildcard/fullchain.pem | cut -d= -f2`);
    if (expiry) {
        log(`📅 Expira: ${expiry}`, 'yellow');
    }
    
    // Verificar proxy
    const proxyStatus = execCommand(`docker ps --format '{{.Names}}\t{{.Status}}' | grep nginx-wildcard-proxy`);
    if (proxyStatus) {
        log(`✅ Proxy: ${proxyStatus}`, 'green');
    } else {
        log(`❌ Proxy não está rodando`, 'red');
    }
    
    // Verificar portas
    const ports = execCommand(`ss -tlnp | grep -E ':(80|443) ' | wc -l`);
    if (ports === '2') {
        log(`✅ Portas 80/443 abertas`, 'green');
    } else {
        log(`⚠️ Portas 80/443 problema (${ports}/2)`, 'yellow');
    }
}

function cmdList() {
    logSection('📋 Subdomínios Configurados');
    
    const list = execCommand(`${SSL_MANAGER_SCRIPT} list`);
    if (list) {
        console.log(list);
    }
    
    // Mostrar containers disponíveis para novos subdomínios
    logSection('🐳 Containers Disponíveis');
    const containers = execCommand(`docker ps --format '{{.Names}}\t{{.Ports}}' | grep -v nginx-wildcard-proxy | grep -v sistema-clinica | head -10`);
    if (containers) {
        console.log(containers);
    }
}

function cmdAdd(domain, container, port = '80') {
    if (!domain || !container) {
        log('❌ Uso: node ssl-manager-skill.js add <domain> <container> [port]', 'red');
        process.exit(1);
    }
    
    logSection(`➕ Adicionando ${domain}`);
    
    log(`🌐 Domínio: ${domain}`, 'blue');
    log(`🐳 Container: ${container}`, 'blue');
    log(`🔌 Porta: ${port}`, 'blue');
    
    // Verificar se container existe
    const containerExists = execCommand(`docker ps --format '{{.Names}}' | grep -w ${container}`);
    if (!containerExists) {
        log(`❌ Container '${container}' não encontrado`, 'red');
        process.exit(1);
    }
    
    // Executar adição
    const result = execCommand(`${SSL_MANAGER_SCRIPT} add ${domain} ${container} ${port}`);
    if (result) {
        console.log(result);
        
        // Testar novo domínio
        logSection('🧪 Testando Novo Domínio');
        const test = execCommand(`curl -s -o /dev/null -w "%{http_code}" https://${domain}/`);
        if (test && test !== '000') {
            log(`✅ ${domain} respondendo com HTTP ${test}`, 'green');
        } else {
            log(`⚠️ ${domain} não respondeu (verifique DNS)`, 'yellow');
        }
    }
}

function cmdDiagnose() {
    logSection('🔬 Diagnóstico Completo HTTPS');
    
    // 1. Status SSL
    cmdStatus();
    
    // 2. Firewall
    logSection('🔥 Firewall Docker');
    const firewall = execCommand(`iptables -L DOCKER-USER -n --line-numbers`);
    if (firewall) {
        console.log(firewall);
    }
    
    // 3. Docker Networks
    logSection('🌐 Docker Networks');
    const networks = execCommand(`docker network ls | grep -E 'projects|edge|internal|secure'`);
    if (networks) {
        console.log(networks);
    }
    
    // 4. Testar todos domínios
    logSection('🌍 Teste de Conectividade');
    const domains = [
        'dev.alphaclinics.servinder.com.br',
        'hmg.alphaclinics.servinder.com.br', 
        'alphaclinics.servinder.com.br',
        'n8n.servinder.com.br',
        'chatwoot.servinder.com.br',
        'grafana.servinder.com.br',
        'portainer.servinder.com.br',
        'pgadmin.servinder.com.br'
    ];
    
    domains.forEach(domain => {
        const code = execCommand(`curl -s -o /dev/null -w "%{http_code}" https://${domain}/`);
        if (code && code !== '000') {
            if (code.startsWith('2') || code.startsWith('3')) {
                log(`✅ ${domain}: ${code}`, 'green');
            } else {
                log(`⚠️ ${domain}: ${code}`, 'yellow');
            }
        } else {
            log(`❌ ${domain}: TIMEOUT`, 'red');
        }
    });
    
    // 5. Logs recentes
    logSection('📋 Logs Recentes');
    const logs = execCommand(`docker logs nginx-wildcard-proxy --tail 10`);
    if (logs) {
        console.log(logs);
    }
}

function cmdVerifyAll() {
    logSection('✅ Verificação Completa do Sistema');
    
    const checks = [
        {
            name: 'SSL Manager Script',
            check: () => fs.existsSync(SSL_MANAGER_SCRIPT),
            critical: true
        },
        {
            name: 'Playbook Documentation',
            check: () => fs.existsSync(PLAYBOOK_PATH),
            critical: false
        },
        {
            name: 'Nginx Proxy Container',
            check: () => execCommand(`docker ps --format '{{.Names}}' | grep nginx-wildcard-proxy`),
            critical: true
        },
        {
            name: 'Port 80 Open',
            check: () => execCommand(`ss -tlnp | grep ':80 '`),
            critical: true
        },
        {
            name: 'Port 443 Open', 
            check: () => execCommand(`ss -tlnp | grep ':443 '`),
            critical: true
        },
        {
            name: 'Certificate Valid',
            check: () => execCommand(`openssl x509 -checkend 86400 -noout -in /etc/letsencrypt/live/servinder-wildcard/fullchain.pem`),
            critical: true
        },
        {
            name: 'Crontab Auto-renew',
            check: () => execCommand(`crontab -l | grep ssl-manager`),
            critical: false
        }
    ];
    
    let criticalErrors = 0;
    let warnings = 0;
    
    checks.forEach(({ name, check, critical }) => {
        try {
            const result = check();
            if (result) {
                log(`✅ ${name}`, 'green');
            } else {
                if (critical) {
                    log(`❌ ${name} (CRÍTICO)`, 'red');
                    criticalErrors++;
                } else {
                    log(`⚠️ ${name}`, 'yellow');
                    warnings++;
                }
            }
        } catch (error) {
            if (critical) {
                log(`❌ ${name} (ERRO: ${error.message})`, 'red');
                criticalErrors++;
            } else {
                log(`⚠️ ${name} (ERRO: ${error.message})`, 'yellow');
                warnings++;
            }
        }
    });
    
    logSection('📊 Resumo da Verificação');
    if (criticalErrors === 0) {
        log(`🎉 Sistema OK! (${warnings} avisos)`, 'green');
    } else {
        log(`🚨 ${criticalErrors} erros críticos encontrados!`, 'red');
        log('   Execute "node ssl-manager-skill.js diagnose" para detalhes', 'yellow');
    }
}

function cmdHelp() {
    console.log(`
🔐 SSL Manager Skill - AI Agent Tool

Baseado no playbook: ${PLAYBOOK_PATH}

Comandos:
  status                    - Mostrar status dos certificados
  list                      - Listar subdomínios configurados  
  add <domain> <container> [port] - Adicionar novo subdomínio
  diagnose                  - Diagnóstico completo do sistema
  verify-all                - Verificação completa de saúde
  help                      - Mostrar esta ajuda

Exemplos:
  node ssl-manager-skill.js status
  node ssl-manager-skill.js add wiki.servinder.com.br wiki 3000
  node ssl-manager-skill.js diagnose
  node ssl-manager-skill.js verify-all

🎯 Regra de Ouro: Sempre usar esta skill para operações HTTPS!
`);
}

// ============================================================
// MAIN
// ============================================================

const command = process.argv[2] || 'help';

switch (command) {
    case 'status':
        cmdStatus();
        break;
    case 'list':
        cmdList();
        break;
    case 'add':
        cmdAdd(process.argv[3], process.argv[4], process.argv[5]);
        break;
    case 'diagnose':
        cmdDiagnose();
        break;
    case 'verify-all':
        cmdVerifyAll();
        break;
    case 'help':
    default:
        cmdHelp();
        break;
}