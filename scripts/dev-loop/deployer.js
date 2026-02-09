#!/usr/bin/env node

/**
 * Auto Deployer - Deploy automático em ambientes
 * 
 * Monitora fila de deployments, executa deploy em HMG/PROD
 * e reporta status via ClickUp
 */

const Redis = require('ioredis');
const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const https = require('https');
const config = require('./config');

class AutoDeployer {
  constructor() {
    this.redis = new Redis(config.redis);
    this.running = false;
    this.activeDeployments = new Map();
    
    this.ensureLogDirectory();
  }

  ensureLogDirectory() {
    const logDir = path.dirname(config.logging.file);
    if (!fs.existsSync(logDir)) {
      fs.mkdirSync(logDir, { recursive: true });
    }
  }

  log(level, message, data = {}) {
    const timestamp = new Date().toISOString();
    const logEntry = {
      timestamp,
      level,
      component: 'deployer',
      message,
      data
    };
    
    console.log(`[${timestamp}] ${level.toUpperCase()}: ${message}`, data);
    
    try {
      const logLine = JSON.stringify(logEntry) + '\n';
      fs.appendFileSync(config.logging.file, logLine);
    } catch (error) {
      console.error('Erro ao salvar log:', error.message);
    }
  }

  // Adiciona comentário no ClickUp sobre deploy
  async addDeployComment(taskId, message, status = 'deploy') {
    try {
      const timestamp = new Date().toLocaleString('pt-BR');
      const comment = `🚀 **Deploy Automático**

**Status**: ${status}
**Atualizado em**: ${timestamp}

${message}

---

*Comentário automático do Auto Deployer.*`;

      const clickupRequest = (endpoint, method, data) => {
        return new Promise((resolve, reject) => {
          const url = `https://api.clickup.com/api/v2${endpoint}`;
          const options = {
            method,
            headers: {
              'Authorization': config.clickup.apiToken,
              'Content-Type': 'application/json'
            }
          };

          const req = https.request(url, options, (res) => {
            let body = '';
            res.on('data', chunk => body += chunk);
            res.on('end', () => {
              try {
                const response = JSON.parse(body);
                if (res.statusCode >= 200 && res.statusCode < 300) {
                  resolve(response);
                } else {
                  reject(new Error(`ClickUp API Error ${res.statusCode}`));
                }
              } catch (e) {
                reject(new Error(`Invalid JSON`));
              }
            });
          });

          req.on('error', reject);
          if (data) req.write(JSON.stringify(data));
          req.end();
        });
      };

      await clickupRequest(`/task/${taskId}/comment`, 'POST', {
        comment_text: comment
      });
      
      this.log('info', 'Comentário de deploy adicionado', { task_id: taskId });
    } catch (error) {
      this.log('error', 'Erro ao adicionar comentário de deploy', {
        task_id: taskId,
        error: error.message
      });
    }
  }

  // Executa deploy em ambiente
  async executeDeploy(deployment) {
    const { environment, task_id, clickup_id, agent } = deployment;
    const envConfig = config.deployment.environments[environment];
    
    if (!envConfig) {
      throw new Error(`Ambiente ${environment} não configurado`);
    }

    this.log('info', 'Iniciando deploy', {
      task_id,
      environment,
      agent,
      container: envConfig.container
    });

    try {
      // 1. Build dos assets
      await this.addDeployComment(
        clickup_id,
        `Iniciando deploy em **${envConfig.name}**...\n\n1️⃣ Buildando assets...`,
        'building'
      );

      execSync('npm run build', { 
        cwd: '/root/projects/dev/sistema-clinica-new',
        stdio: 'pipe'
      });

      // 2. Copiar assets para container
      await this.addDeployComment(
        clickup_id,
        `2️⃣ Copiando assets para container ${envConfig.container}...`,
        'copying'
      );

      execSync(`docker cp build/. ${envConfig.container}:/var/www/html/public/build/`, {
        cwd: '/root/projects/dev/sistema-clinica-new',
        stdio: 'pipe'
      });

      // 3. Limpar caches Laravel
      await this.addDeployComment(
        clickup_id,
        `3️⃣ Limpando caches Laravel...`,
        'clearing'
      );

      execSync(`docker exec ${envConfig.container} php artisan optimize:clear`, {
        stdio: 'pipe'
      });

      // 4. Reiniciar container se necessário
      await this.addDeployComment(
        clickup_id,
        `4️⃣ Reiniciando container...`,
        'restarting'
      );

      execSync(`docker restart ${envConfig.container}`, { stdio: 'pipe' });
      
      // Aguardar container iniciar
      await new Promise(resolve => setTimeout(resolve, 10000));

      // 5. Verificar deploy
      await this.addDeployComment(
        clickup_id,
        `5️⃣ Verificando deploy...`,
        'verifying'
      );

      const healthCheck = await this.verifyDeploy(envConfig);
      
      if (!healthCheck.success) {
        throw new Error(`Health check falhou: ${healthCheck.error}`);
      }

      // 6. Deploy concluído
      await this.addDeployComment(
        clickup_id,
        `✅ **Deploy concluído com sucesso!**

**Ambiente**: ${envConfig.name}
**URL**: ${envConfig.url}
**Agente**: ${agent}
**Concluído em**: ${new Date().toLocaleString('pt-BR')}

**Verificação**: ✅ Funcionando
**Próximo passo**: Teste manual e aprovação para próximo ambiente

---

*Deploy automático executado com sucesso!*`,
        'completed'
      );

      this.log('info', 'Deploy concluído com sucesso', {
        task_id,
        environment,
        url: envConfig.url
      });

      return {
        success: true,
        environment,
        url: envConfig.url,
        completed_at: new Date().toISOString()
      };

    } catch (error) {
      this.log('error', 'Deploy falhou', {
        task_id,
        environment,
        error: error.message
      });

      await this.addDeployComment(
        clickup_id,
        `❌ **Deploy falhou**

**Ambiente**: ${envConfig.name}
**Agente**: ${agent}
**Falha em**: ${new Date().toLocaleString('pt-BR')}

**Erro**:
${error.message}

**Ação necessária**: Investigar e fazer deploy manual.

---

*Deploy automático falhou - intervenção manual necessária.*`,
        'failed'
      );

      return {
        success: false,
        environment,
        error: error.message,
        failed_at: new Date().toISOString()
      };
    }
  }

  // Verifica se deploy está funcionando
  async verifyDeploy(envConfig) {
    try {
      // Testa HTTP response
      const response = await this.makeHttpRequest(envConfig.url);
      
      if (response.statusCode !== 200) {
        return {
          success: false,
          error: `HTTP ${response.statusCode}`
        };
      }

      // Verifica se contém conteúdo esperado
      const content = response.body.toLowerCase();
      const hasContent = content.includes('id="app"') || content.includes('clinica');
      
      if (!hasContent) {
        return {
          success: false,
          error: 'Contúdo da página inválido'
        };
      }

      return {
        success: true,
        response_time: response.responseTime
      };

    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }

  // Faz requisição HTTP simples
  async makeHttpRequest(url) {
    return new Promise((resolve, reject) => {
      const startTime = Date.now();
      
      const req = https.request(url, { timeout: 30000 }, (res) => {
        let body = '';
        res.on('data', chunk => body += chunk);
        res.on('end', () => {
          resolve({
            statusCode: res.statusCode,
            body: body,
            responseTime: Date.now() - startTime
          });
        });
      });

      req.on('error', reject);
      req.on('timeout', () => {
        req.destroy();
        reject(new Error('Request timeout'));
      });

      req.end();
    });
  }

  // Processa deploy da fila
  async processDeployment() {
    try {
      // Pega deployment da fila
      const result = await this.redis.brpop(config.redis.queues.deployments, 10);
      
      if (!result) {
        return; // Timeout sem deployments
      }
      
      const deployment = JSON.parse(result[1]);
      
      this.log('info', 'Deployment recebido da fila', {
        task_id: deployment.task_id,
        environment: deployment.environment,
        agent: deployment.agent
      });

      // Verifica se auto-deploy está habilitado para este ambiente
      if (!config.deployment.autoDeploy.enabled) {
        this.log('info', 'Auto-deploy desabilitado', {
          task_id: deployment.task_id
        });
        
        await this.addDeployComment(
          deployment.clickup_id,
          `⏸️ **Deploy automático desabilitado**

**Ambiente**: ${deployment.environment}
**Ação**: Deploy pendente de execução manual.

Configure \`deployment.autoDeploy.enabled = true\` para habilitar.`,
          'disabled'
        );
        
        return;
      }

      if (!config.deployment.autoDeploy.environments.includes(deployment.environment)) {
        this.log('info', 'Deploy não permitido para este ambiente', {
          task_id: deployment.task_id,
          environment: deployment.environment
        });
        
        // Para PROD, solicita aprovação manual
        if (deployment.environment === 'prod') {
          await this.addDeployComment(
            deployment.clickup_id,
            `🔒 **Deploy em PROD requer aprovação manual**

**Task**: ${deployment.task_id}
**Agente**: ${deployment.agent}

**Ação necessária**: Aprovar manualmente o deploy em produção.

Use o comando: \`/deploy_approve_${deployment.task_id}\``,
            'approval_required'
          );
        }
        
        return;
      }

      // Adiciona na lista de deployments ativos
      this.activeDeployments.set(deployment.task_id, {
        ...deployment,
        started_at: new Date().toISOString()
      });

      // Executa deploy
      const deployResult = await this.executeDeploy(deployment);
      
      // Remove da lista de ativos
      this.activeDeployments.delete(deployment.task_id);

      // Se deploy em HMG foi bem-sucedido, enfileira para PROD se aplicável
      if (deployResult.success && deployment.environment === 'hmg') {
        await this.scheduleProdDeployment(deployment);
      }

    } catch (error) {
      this.log('error', 'Erro ao processar deployment', { error: error.message });
    }
  }

  // Agenda deploy em PROD após sucesso em HMG
  async scheduleProdDeployment(hmgDeployment) {
    if (!config.deployment.autoDeploy.environments.includes('prod')) {
      return; // PROD não configurado para auto-deploy
    }

    this.log('info', 'Agendando deploy em PROD', {
      task_id: hmgDeployment.task_id
    });

    // Adiciona comentário sobre agendamento
    await this.addDeployComment(
      hmgDeployment.clickup_id,
      `🎯 **Deploy em HMG concluído - PROD agendado**

**Próximo passo**: Deploy automático em PROD após aprovação.

**Aprovar**: Use \`/deploy_approve_${hmgDeployment.task_id}\`
**Rejeitar**: Use \`/deploy_reject_${hmgDeployment.task_id}\` motivo`,
      'prod_scheduled'
    );

    // Cria deployment para PROD
    const prodDeployment = {
      ...hmgDeployment,
      environment: 'prod',
      created_at: new Date().toISOString(),
      requires_approval: true
    };

    // Enfileira em gate humano
    await this.redis.lpush(config.redis.queues.gates, JSON.stringify(prodDeployment));
  }

  // Inicia o deployer
  async start() {
    if (this.running) {
      this.log('warn', 'Deployer já está rodando');
      return;
    }
    
    this.running = true;
    this.log('info', 'Auto Deployer iniciado', {
      queue_interval: config.performance.queueProcessingInterval,
      auto_deploy: config.deployment.autoDeploy
    });
    
    // Loop principal
    const run = async () => {
      if (!this.running) return;
      
      // Processa um deployment por vez para evitar conflitos
      if (this.activeDeployments.size === 0) {
        await this.processDeployment();
      }
      
      // Agenda próxima execução
      setTimeout(run, config.performance.queueProcessingInterval);
    };
    
    // Inicia loop
    run();
  }

  // Para o deployer
  stop() {
    this.running = false;
    this.log('info', 'Auto Deployer parado');
  }

  // Status do deployer
  async getStatus() {
    const queueLength = await this.redis.llen(config.redis.queues.deployments);
    const gatesLength = await this.redis.llen(config.redis.queues.gates);
    
    return {
      running: this.running,
      active_deployments: this.activeDeployments.size,
      queue_length: queueLength,
      gates_length: gatesLength,
      auto_deploy_enabled: config.deployment.autoDeploy.enabled,
      active_deployments_detail: Array.from(this.activeDeployments.entries()).map(([id, dep]) => ({
        task_id: id,
        environment: dep.environment,
        agent: dep.agent,
        started_at: dep.started_at
      }))
    };
  }

  // Força deploy manual
  async forceDeploy(taskId, environment = 'hmg') {
    this.log('info', 'Deploy manual forçado', {
      task_id: taskId,
      environment
    });

    const deployment = {
      task_id: taskId,
      environment,
      manual: true,
      created_at: new Date().toISOString()
    };

    await this.redis.lpush(config.redis.queues.deployments, JSON.stringify(deployment));
    
    return {
      success: true,
      message: `Deploy forçado enfileirado para ${environment}`
    };
  }
}

// CLI Interface
async function main() {
  const command = process.argv[2];
  const deployer = new AutoDeployer();
  
  switch (command) {
    case 'start':
      await deployer.start();
      break;
      
    case 'stop':
      deployer.stop();
      break;
      
    case 'status':
      const status = await deployer.getStatus();
      console.log(JSON.stringify(status, null, 2));
      break;
      
    case 'force':
      const taskId = process.argv[3];
      const environment = process.argv[4] || 'hmg';
      
      if (!taskId) {
        console.error('Task ID é obrigatório');
        process.exit(1);
      }
      
      const result = await deployer.forceDeploy(taskId, environment);
      console.log(JSON.stringify(result, null, 2));
      break;
      
    default:
      console.log(`
Uso:
  node deployer.js start              # Inicia auto-deployer
  node deployer.js stop               # Para auto-deployer
  node deployer.js status             # Mostra status
  node deployer.js force <task_id> [env]  # Força deploy manual

Ambientes disponíveis:
  hmg - Homologação (padrão)
  prod - Produção (requer aprovação)
      `);
  }
}

if (require.main === module) {
  main().catch(console.error);
}

module.exports = AutoDeployer;