#!/usr/bin/env node

/**
 * Development Loop - Orquestrador Principal
 * 
 * Coordena todos os componentes do ciclo de desenvolvimento:
 * - Dispatcher (ClickUp → Redis)
 * - Consumer (Redis → OpenHands)
 * - Gate Manager (decisões humanas)
 * - Deployer (deploy automático)
 * - Reporter (feedback loop)
 */

const TaskDispatcher = require('./dispatcher');
const TaskConsumer = require('./consumer');
const GateManager = require('./gate-manager');
const AutoDeployer = require('./deployer');
const TaskReporter = require('./reporter');
const Redis = require('ioredis');
const fs = require('fs');
const path = require('path');
const config = require('./config');

class DevelopmentLoop {
  constructor() {
    this.redis = new Redis(config.redis);
    this.running = false;
    this.components = {};
    this.startTime = null;
    
    this.ensureLogDirectory();
    this.setupGracefulShutdown();
  }

  ensureLogDirectory() {
    const logDir = path.dirname(config.logging.file);
    if (!fs.existsSync(logDir)) {
      fs.mkdirSync(logDir, { recursive: true });
    }
  }

  setupGracefulShutdown() {
    const shutdown = (signal) => {
      console.log(`\n🛑 Recebido ${signal}, encerrando Development Loop...`);
      this.stop().then(() => {
        console.log('✅ Development Loop encerrado com sucesso');
        process.exit(0);
      });
    };

    process.on('SIGINT', () => shutdown('SIGINT'));
    process.on('SIGTERM', () => shutdown('SIGTERM'));
  }

  log(level, message, data = {}) {
    const timestamp = new Date().toISOString();
    const logEntry = {
      timestamp,
      level,
      component: 'dev-loop',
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

  // Inicializa todos os componentes
  async initializeComponents() {
    this.log('info', 'Inicializando componentes do Development Loop');

    try {
      // Inicializa componentes
      this.components.dispatcher = new TaskDispatcher();
      this.components.consumer = new TaskConsumer();
      this.components.gateManager = new GateManager();
      this.components.deployer = new AutoDeployer();
      this.components.reporter = new TaskReporter();

      // Verifica configurações
      await this.validateConfigurations();

      this.log('info', 'Componentes inicializados com sucesso');
      return true;
    } catch (error) {
      this.log('error', 'Erro ao inicializar componentes', { error: error.message });
      return false;
    }
  }

  // Valida configurações necessárias
  async validateConfigurations() {
    const errors = [];

    // ClickUp
    if (!config.clickup.apiToken) {
      errors.push('CLICKUP_API_TOKEN não configurado');
    }
    if (!config.clickup.workspaceId) {
      errors.push('CLICKUP_WORKSPACE_ID não configurado');
    }
    if (!config.clickup.listId) {
      errors.push('CLICKUP_LIST_ID não configurado');
    }

    // Redis
    try {
      await this.redis.ping();
    } catch (error) {
      errors.push(`Redis não disponível: ${error.message}`);
    }

    // Telegram (opcional)
    if (!config.telegram.botToken) {
      this.log('warn', 'Telegram não configurado - gates humanos não funcionarão');
    }

    // OpenHands (opcional)
    if (!config.openhands.baseUrl) {
      this.log('warn', 'OpenHands não configurado - agents não serão despachados');
    }

    if (errors.length > 0) {
      throw new Error(`Configurações inválidas:\n${errors.join('\n')}`);
    }

    this.log('info', 'Configurações validadas com sucesso');
  }

  // Inicia todos os componentes
  async startComponents() {
    this.log('info', 'Iniciando componentes');

    try {
      // Inicia na ordem correta
      await this.components.dispatcher.start();
      this.log('info', '✅ Dispatcher iniciado');

      await this.components.consumer.start();
      this.log('info', '✅ Consumer iniciado');

      await this.components.gateManager.start();
      this.log('info', '✅ Gate Manager iniciado');

      await this.components.deployer.start();
      this.log('info', '✅ Deployer iniciado');

      await this.components.reporter.start();
      this.log('info', '✅ Reporter iniciado');

      this.log('info', '🚀 Todos os componentes iniciados com sucesso');
    } catch (error) {
      this.log('error', 'Erro ao iniciar componentes', { error: error.message });
      throw error;
    }
  }

  // Para todos os componentes
  async stopComponents() {
    this.log('info', 'Parando componentes');

    try {
      // Para na ordem inversa
      if (this.components.reporter) {
        this.components.reporter.stop();
        this.log('info', '✅ Reporter parado');
      }

      if (this.components.deployer) {
        this.components.deployer.stop();
        this.log('info', '✅ Deployer parado');
      }

      if (this.components.gateManager) {
        this.components.gateManager.stop();
        this.log('info', '✅ Gate Manager parado');
      }

      if (this.components.consumer) {
        this.components.consumer.stop();
        this.log('info', '✅ Consumer parado');
      }

      if (this.components.dispatcher) {
        this.components.dispatcher.stop();
        this.log('info', '✅ Dispatcher parado');
      }

      this.log('info', '🛑 Todos os componentes parados');
    } catch (error) {
      this.log('error', 'Erro ao parar componentes', { error: error.message });
    }
  }

  // Health check de todos os componentes
  async healthCheck() {
    const health = {
      status: 'healthy',
      uptime: this.startTime ? Date.now() - this.startTime.getTime() : 0,
      components: {},
      redis: 'unknown',
      timestamp: new Date().toISOString()
    };

    try {
      // Verifica Redis
      await this.redis.ping();
      health.redis = 'healthy';
    } catch (error) {
      health.redis = 'unhealthy';
      health.status = 'degraded';
    }

    // Verifica cada componente
    for (const [name, component] of Object.entries(this.components)) {
      try {
        if (typeof component.getStatus === 'function') {
          const status = await component.getStatus();
          health.components[name] = {
            status: status.running ? 'healthy' : 'unhealthy',
            details: status
          };
          
          if (!status.running) {
            health.status = 'degraded';
          }
        } else {
          health.components[name] = {
            status: 'unknown',
            message: 'No status method available'
          };
        }
      } catch (error) {
        health.components[name] = {
          status: 'unhealthy',
          error: error.message
        };
        health.status = 'unhealthy';
      }
    }

    return health;
  }

  // Monitoramento contínuo
  async startMonitoring() {
    const monitor = async () => {
      if (!this.running) return;

      try {
        const health = await this.healthCheck();
        
        // Log apenas se houver problemas
        if (health.status !== 'healthy') {
          this.log('warn', 'Health check detectou problemas', { health });
        }

        // Verifica se algum componente precisa de restart
        for (const [name, componentHealth] of Object.entries(health.components)) {
          if (componentHealth.status === 'unhealthy' && this.components[name]) {
            this.log('warn', 'Componente não saudável, tentando reiniciar', { 
              component: name,
              error: componentHealth.error
            });
            
            try {
              if (typeof this.components[name].stop === 'function') {
                this.components[name].stop();
              }
              if (typeof this.components[name].start === 'function') {
                await this.components[name].start();
              }
              this.log('info', 'Componente reiniciado com sucesso', { component: name });
            } catch (error) {
              this.log('error', 'Falha ao reiniciar componente', { 
                component: name,
                error: error.message
              });
            }
          }
        }

      } catch (error) {
        this.log('error', 'Erro no monitoramento', { error: error.message });
      }

      // Próximo check em 1 minuto
      setTimeout(monitor, 60000);
    };

    // Inicia monitoramento após 30 segundos
    setTimeout(monitor, 30000);
  }

  // Gera relatório completo
  async generateFullReport() {
    try {
      const health = await this.healthCheck();
      
      // Coleta métricas das filas
      const queues = {
        tasks: await this.redis.llen(config.redis.queues.tasks),
        results: await this.redis.llen(config.redis.queues.results),
        gates: await this.redis.llen(config.redis.queues.gates),
        deployments: await this.redis.llen(config.redis.queues.deployments)
      };

      const report = {
        timestamp: new Date().toISOString(),
        uptime: health.uptime,
        status: health.status,
        redis: health.redis,
        queues,
        components: health.components,
        config: {
          clickup_workspace: config.clickup.workspaceId,
          clickup_list: config.clickup.listId,
          openhands_url: config.openhands.baseUrl,
          telegram_configured: !!config.telegram.botToken,
          auto_deploy_enabled: config.deployment.autoDeploy.enabled
        }
      };

      // Salva relatório
      const reportFile = path.join(
        path.dirname(config.logging.file),
        `dev-loop-report-${Date.now()}.json`
      );
      fs.writeFileSync(reportFile, JSON.stringify(report, null, 2));

      this.log('info', 'Relatório completo gerado', { report_file: reportFile });
      return report;
    } catch (error) {
      this.log('error', 'Erro ao gerar relatório', { error: error.message });
      return null;
    }
  }

  // Inicia o Development Loop
  async start() {
    if (this.running) {
      this.log('warn', 'Development Loop já está rodando');
      return;
    }

    this.log('info', '🚀 Iniciando Development Loop');
    this.startTime = new Date();

    try {
      // Inicializa componentes
      const initialized = await this.initializeComponents();
      if (!initialized) {
        throw new Error('Falha na inicialização dos componentes');
      }

      // Inicia componentes
      await this.startComponents();

      // Inicia monitoramento
      await this.startMonitoring();

      this.running = true;
      this.log('info', '✅ Development Loop iniciado com sucesso', {
        uptime: 0,
        components: Object.keys(this.components)
      });

      // Exibe status inicial
      const health = await this.healthCheck();
      console.log('\n📊 Status Inicial:');
      console.log(JSON.stringify(health, null, 2));

    } catch (error) {
      this.log('error', 'Falha ao iniciar Development Loop', { error: error.message });
      await this.stop();
      throw error;
    }
  }

  // Para o Development Loop
  async stop() {
    if (!this.running) {
      this.log('warn', 'Development Loop não está rodando');
      return;
    }

    this.log('info', '🛑 Parando Development Loop');
    this.running = false;

    try {
      await this.stopComponents();
      
      // Fecha conexão Redis
      await this.redis.quit();
      
      this.log('info', '✅ Development Loop parado com sucesso');
    } catch (error) {
      this.log('error', 'Erro ao parar Development Loop', { error: error.message });
    }
  }

  // Reinicia o Development Loop
  async restart() {
    this.log('info', '🔄 Reiniciando Development Loop');
    
    await this.stop();
    await new Promise(resolve => setTimeout(resolve, 2000)); // Espera 2 segundos
    await this.start();
  }

  // Status completo
  async getStatus() {
    const health = await this.healthCheck();
    const report = await this.generateFullReport();
    
    return {
      running: this.running,
      start_time: this.startTime?.toISOString(),
      health,
      report
    };
  }
}

// CLI Interface
async function main() {
  const command = process.argv[2];
  const devLoop = new DevelopmentLoop();
  
  switch (command) {
    case 'start':
      try {
        await devLoop.start();
        console.log('\n🎉 Development Loop rodando! Pressione Ctrl+C para parar.');
        
        // Mantém processo rodando
        process.stdin.resume();
      } catch (error) {
        console.error('❌ Falha ao iniciar:', error.message);
        process.exit(1);
      }
      break;
      
    case 'stop':
      await devLoop.stop();
      break;
      
    case 'restart':
      await devLoop.restart();
      break;
      
    case 'status':
      const status = await devLoop.getStatus();
      console.log(JSON.stringify(status, null, 2));
      break;
      
    case 'health':
      const health = await devLoop.healthCheck();
      console.log(JSON.stringify(health, null, 2));
      break;
      
    case 'report':
      const report = await devLoop.generateFullReport();
      if (report) {
        console.log(JSON.stringify(report, null, 2));
      }
      break;
      
    default:
      console.log(`
Development Loop - Orquestrador do Ciclo de Desenvolvimento

Uso:
  node dev-loop.js start     # Inicia ciclo completo
  node dev-loop.js stop      # Para ciclo completo
  node dev-loop.js restart   # Reinicia ciclo
  node dev-loop.js status    # Mostra status detalhado
  node dev-loop.js health    # Health check dos componentes
  node dev-loop.js report    # Gera relatório completo

Componentes:
  - Dispatcher: ClickUp → Redis Queue
  - Consumer: Redis Queue → OpenHands
  - Gate Manager: Decisões humanas via Telegram
  - Deployer: Deploy automático HMG/PROD
  - Reporter: Feedback loop → ClickUp

Variáveis de ambiente necessárias:
  CLICKUP_API_TOKEN     - Token da API ClickUp
  CLICKUP_WORKSPACE_ID  - ID do Workspace
  CLICKUP_LIST_ID       - ID da Lista
  REDIS_HOST            - Host do Redis
  REDIS_PORT            - Porta do Redis
  OPENHANDS_URL         - URL da API do OpenHands
  TELEGRAM_BOT_TOKEN    - Token do bot Telegram (opcional)
      `);
  }
}

if (require.main === module) {
  main().catch(console.error);
}

module.exports = DevelopmentLoop;