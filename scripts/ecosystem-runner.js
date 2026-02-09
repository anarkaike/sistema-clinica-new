#!/usr/bin/env node

/**
 * Ecosystem Runner - Orquestrador principal do ecossistema de automação
 * 
 * Coordena todos os componentes: detecção de tasks, orquestração, comunicação,
 * modulação emocional e sincronização com ClickUp
 */

const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');
const yaml = require('js-yaml');

class EcosystemRunner {
  constructor() {
    this.configFile = path.join(__dirname, '../.ai-workspace/ecosystem/config.yaml');
    this.pidFile = path.join(__dirname, '../.ai-workspace/ecosystem/ecosystem.pid');
    this.logFile = path.join(__dirname, '../.ai-workspace/ecosystem/ecosystem.log');
    this.statusFile = path.join(__dirname, '../.ai-workspace/ecosystem/status.json');
    this.processes = new Map();
    this.loadConfig();
  }

  loadConfig() {
    try {
      this.config = yaml.load(fs.readFileSync(this.configFile, 'utf8'));
      console.log('✅ Configuração carregada com sucesso');
    } catch (error) {
      console.error('❌ Erro ao carregar configuração:', error.message);
      process.exit(1);
    }
  }

  // Inicia todos os componentes do ecossistema
  async start() {
    console.log('🚀 Iniciando ecossistema de automação...');

    // Verifica se já está rodando
    if (this.isRunning()) {
      console.log('⚠️ Ecossistema já está rodando. Use "status" para verificar.');
      return;
    }

    // Cria diretórios necessários
    this.ensureDirectories();

    // Inicia componentes em ordem
    await this.startComponent('task-detector', this.config.scripts.task_detector);
    await this.startComponent('task-orchestrator', this.config.scripts.task_orchestrator);
    await this.startComponent('telegram-gateway', this.config.channels.telegram.enabled ? this.config.scripts.telegram_gateway : null);
    await this.startComponent('emotional-modulator', this.config.emotional.enabled ? this.config.scripts.emotional_modulator : null);
    await this.startComponent('clickup-sync', this.config.channels.clickup.enabled ? this.config.scripts.clickup_sync : null);

    // Salva PID do processo principal
    fs.writeFileSync(this.pidFile, process.pid.toString());

    // Atualiza status
    this.updateStatus('running');

    console.log('✅ Ecossistema iniciado com sucesso!');
    console.log('📊 Componentes ativos:', this.processes.size);
    this.showStatus();

    // Mantém o processo rodando
    this.keepAlive();
  }

  // Inicia um componente específico
  async startComponent(name, config) {
    if (!config || !config.enabled) {
      console.log(`⏭️ Componente ${name} desabilitado`);
      return;
    }

    console.log(`🔄 Iniciando ${name}...`);

    const scriptPath = path.join(__dirname, `${name}.js`);

    if (!fs.existsSync(scriptPath)) {
      console.log(`⚠️ Script ${name}.js não encontrado, pulando...`);
      return;
    }

    const child = spawn('node', [scriptPath, 'daemon'], {
      stdio: ['ignore', 'pipe', 'pipe'],
      detached: true
    });

    // Captura output
    child.stdout.on('data', (data) => {
      this.log(`${name}: ${data.toString().trim()}`);
    });

    child.stderr.on('data', (data) => {
      this.log(`ERROR ${name}: ${data.toString().trim()}`);
    });

    child.on('exit', (code) => {
      this.log(`${name} exited with code ${code}`);
      this.processes.delete(name);

      // Reinicia automaticamente se não for shutdown normal
      if (code !== 0 && this.getStatus() === 'running') {
        console.log(`🔄 Reiniciando ${name}...`);
        setTimeout(() => this.startComponent(name, config), 5000);
      }
    });

    // Desconecta do processo pai
    child.unref();

    this.processes.set(name, {
      pid: child.pid,
      process: child,
      started_at: new Date().toISOString()
    });

    console.log(`✅ ${name} iniciado (PID: ${child.pid})`);
  }

  // Para todos os componentes
  async stop() {
    console.log('🛑 Parando ecossistema...');

    if (!this.isRunning()) {
      console.log('⚠️ Ecossistema não está rodando');
      return;
    }

    // Para todos os processos filhos
    for (const [name, component] of this.processes) {
      console.log(`🔄 Parando ${name} (PID: ${component.pid})...`);

      try {
        process.kill(component.pid, 'SIGTERM');

        // Espera um pouco e força kill se necessário
        setTimeout(() => {
          try {
            process.kill(component.pid, 0); // Verifica se ainda existe
            process.kill(component.pid, 'SIGKILL');
          } catch (e) {
            // Processo já não existe
          }
        }, 5000);

      } catch (error) {
        console.log(`⚠️ Erro ao parar ${name}:`, error.message);
      }
    }

    // Limpa arquivos
    try {
      fs.unlinkSync(this.pidFile);
    } catch (e) { }

    this.processes.clear();
    this.updateStatus('stopped');

    console.log('✅ Ecossistema parado');
  }

  // Reinicia o ecossistema
  async restart() {
    console.log('🔄 Reiniciando ecossistema...');
    await this.stop();
    await new Promise(resolve => setTimeout(resolve, 2000));
    await this.start();
  }

  // Verifica se está rodando
  isRunning() {
    if (!fs.existsSync(this.pidFile)) return false;

    try {
      const pid = parseInt(fs.readFileSync(this.pidFile, 'utf8'));
      process.kill(pid, 0); // Verifica se processo existe
      return true;
    } catch (e) {
      // Processo não existe, limpa arquivo
      try {
        fs.unlinkSync(this.pidFile);
      } catch (e2) { }
      return false;
    }
  }

  // Mostra status atual
  showStatus() {
    console.log('\n📊 Status do Ecossistema:');
    console.log('========================');

    const status = this.getStatus();
    console.log(`🔄 Status: ${status}`);
    console.log(`📦 Componentes ativos: ${this.processes.size}`);

    if (this.processes.size > 0) {
      console.log('\n🤖 Componentes:');
      for (const [name, component] of this.processes) {
        const uptime = Date.now() - new Date(component.started_at).getTime();
        const uptimeMinutes = Math.floor(uptime / 60000);
        console.log(`  ${name}: PID ${component.pid} (${uptimeMinutes}min uptime)`);
      }
    }

    // Mostra métricas básicas
    this.showMetrics();
  }

  // Mostra métricas do ecossistema
  showMetrics() {
    console.log('\n📈 Métricas Rápidas:');

    try {
      // Tasks na fila
      const queueFile = path.join(__dirname, '../.ai-workspace/ecosystem/task-queue.json');
      if (fs.existsSync(queueFile)) {
        const queue = JSON.parse(fs.readFileSync(queueFile, 'utf8'));
        console.log(`  📋 Tasks na fila: ${queue.length}`);
      }

      // Conversações ativas
      const conversationsFile = path.join(__dirname, '../.ai-workspace/ecosystem/conversations.json');
      if (fs.existsSync(conversationsFile)) {
        const conversations = JSON.parse(fs.readFileSync(conversationsFile, 'utf8'));
        const activeConversations = Object.values(conversations).filter(c => c.status === 'active').length;
        console.log(`  💬 Conversações ativas: ${activeConversations}`);
      }

      // Saúde emocional
      const emotionsFile = path.join(__dirname, '../.ai-workspace/ecosystem/emotions.json');
      if (fs.existsSync(emotionsFile)) {
        const emotions = JSON.parse(fs.readFileSync(emotionsFile, 'utf8'));
        if (emotions.length > 0) {
          const lastEmotion = emotions[emotions.length - 1];
          console.log(`  😊 Saúde emocional: ${lastEmotion.ecosystem_health}`);
        }
      }

    } catch (error) {
      console.log(`  ⚠️ Erro ao carregar métricas: ${error.message}`);
    }
  }

  // Executa um ritual (daily, planning, etc.)
  async executeRitual(ritualName) {
    console.log(`🎭 Executando ritual: ${ritualName}`);

    const ritualConfig = this.config.sprint.rituals[ritualName];
    if (!ritualConfig || !ritualConfig.enabled) {
      console.log(`⚠️ Ritual ${ritualName} não está configurado ou desabilitado`);
      return;
    }

    // Aqui seria implementada a lógica de cada ritual
    switch (ritualName) {
      case 'daily_standup':
        await this.executeDailyStandup();
        break;
      case 'sprint_planning':
        await this.executeSprintPlanning();
        break;
      case 'sprint_review':
        await this.executeSprintReview();
        break;
      case 'retrospective':
        await this.executeRetrospective();
        break;
      default:
        console.log(`⚠️ Ritual ${ritualName} não implementado`);
    }
  }

  // Executa daily stand-up automático
  async executeDailyStandup() {
    console.log('☀️ Gerando Daily Stand-up automático...');

    const agentData = await this.collectAgentData();
    const emotionsFile = path.join(__dirname, '../.ai-workspace/ecosystem/emotions.json');
    let emotionalHealth = 'good';
    if (fs.existsSync(emotionsFile)) {
      try {
        const emotions = JSON.parse(fs.readFileSync(emotionsFile, 'utf8'));
        if (emotions.length > 0) emotionalHealth = emotions[emotions.length - 1].ecosystem_health || 'good';
      } catch (e) { /* ignore */ }
    }

    const dailyReport = {
      date: new Date().toISOString().split('T')[0],
      generated_at: new Date().toISOString(),
      participants: Object.keys(agentData),
      agents: agentData,
      emotional_health: emotionalHealth
    };

    const reportPath = path.join(__dirname, `../.ai-workspace/ecosystem/daily-${dailyReport.date}.json`);
    fs.writeFileSync(reportPath, JSON.stringify(dailyReport, null, 2));
    console.log(`✅ Daily stand-up gerado: ${reportPath}`);
    return dailyReport;
  }

  // Executa sprint planning
  async executeSprintPlanning() {
    console.log('📋 Gerando Sprint Planning automático...');

    const agentData = await this.collectAgentData();
    const queueFile = path.join(__dirname, '../.ai-workspace/ecosystem/task-queue.json');
    let pendingTasks = [];
    if (fs.existsSync(queueFile)) {
      try {
        const queue = JSON.parse(fs.readFileSync(queueFile, 'utf8'));
        pendingTasks = queue.filter(t => t.status === 'queued_for_triage');
      } catch (e) { /* ignore */ }
    }

    const planning = {
      sprint_start: new Date().toISOString(),
      sprint_end: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
      generated_at: new Date().toISOString(),
      agents: agentData,
      pending_tasks: pendingTasks.length,
      capacity: Object.values(agentData).reduce((sum, a) => sum + a.available_capacity, 0)
    };

    const reportPath = path.join(__dirname, `../.ai-workspace/ecosystem/sprint-planning-${planning.sprint_start.split('T')[0]}.json`);
    fs.writeFileSync(reportPath, JSON.stringify(planning, null, 2));
    console.log(`✅ Sprint Planning gerado: ${reportPath}`);
    return planning;
  }

  // Executa sprint review
  async executeSprintReview() {
    console.log('🔍 Gerando Sprint Review automático...');

    const assignmentsFile = path.join(__dirname, '../.ai-workspace/ecosystem/assignments.json');
    let assignments = [];
    if (fs.existsSync(assignmentsFile)) {
      try { assignments = JSON.parse(fs.readFileSync(assignmentsFile, 'utf8')); } catch (e) { /* ignore */ }
    }

    const oneWeekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
    const weekAssignments = assignments.filter(a => new Date(a.assigned_at).getTime() > oneWeekAgo);

    const review = {
      generated_at: new Date().toISOString(),
      total_tasks_assigned: weekAssignments.length,
      completed: weekAssignments.filter(a => a.status === 'completed').length,
      in_progress: weekAssignments.filter(a => a.status === 'assigned').length,
      by_agent: {}
    };

    for (const a of weekAssignments) {
      if (!review.by_agent[a.agent]) review.by_agent[a.agent] = { assigned: 0, completed: 0 };
      review.by_agent[a.agent].assigned++;
      if (a.status === 'completed') review.by_agent[a.agent].completed++;
    }

    const reportPath = path.join(__dirname, `../.ai-workspace/ecosystem/sprint-review-${new Date().toISOString().split('T')[0]}.json`);
    fs.writeFileSync(reportPath, JSON.stringify(review, null, 2));
    console.log(`✅ Sprint Review gerado: ${reportPath}`);
    return review;
  }

  // Executa retrospective
  async executeRetrospective() {
    console.log('🔄 Gerando Retrospective automático...');

    const emotionsFile = path.join(__dirname, '../.ai-workspace/ecosystem/emotions.json');
    let emotions = [];
    if (fs.existsSync(emotionsFile)) {
      try { emotions = JSON.parse(fs.readFileSync(emotionsFile, 'utf8')); } catch (e) { /* ignore */ }
    }

    const oneWeekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
    const weekEmotions = emotions.filter(e => new Date(e.timestamp).getTime() > oneWeekAgo);

    const retro = {
      generated_at: new Date().toISOString(),
      emotional_trend: weekEmotions.length > 0
        ? weekEmotions.map(e => ({ date: e.timestamp, health: e.ecosystem_health, sentiment: e.sentiment.overall }))
        : [],
      went_well: [],
      to_improve: [],
      action_items: []
    };

    // Auto-generate insights
    const positiveCount = weekEmotions.filter(e => e.sentiment.overall === 'positive').length;
    const negativeCount = weekEmotions.filter(e => e.sentiment.overall === 'negative').length;
    if (positiveCount > negativeCount) retro.went_well.push('Sentimento geral positivo durante a sprint');
    if (negativeCount > 0) retro.to_improve.push(`${negativeCount} momentos de sentimento negativo detectados`);
    retro.action_items.push('Revisar tasks bloqueadas e priorizar desbloqueio');

    const reportPath = path.join(__dirname, `../.ai-workspace/ecosystem/retrospective-${new Date().toISOString().split('T')[0]}.json`);
    fs.writeFileSync(reportPath, JSON.stringify(retro, null, 2));
    console.log(`✅ Retrospective gerado: ${reportPath}`);
    return retro;
  }

  // Coleta dados reais dos agentes a partir das tasks
  async collectAgentData() {
    const inDevDir = path.join(__dirname, '../.ai-doc/data/tasks/33--in-dev');
    const agentData = {
      'AI-NEXUS': { status: 'active', current_tasks: 0, tasks: [], available_capacity: 10 },
      'AI-PHOENIX': { status: 'active', current_tasks: 0, tasks: [], available_capacity: 3 },
      'AI-NEBULOSA': { status: 'active', current_tasks: 0, tasks: [], available_capacity: 2 },
      'AI-LEIPZIG': { status: 'active', current_tasks: 0, tasks: [], available_capacity: 2 },
      'AI-LIRA': { status: 'active', current_tasks: 0, tasks: [], available_capacity: 2 }
    };

    if (fs.existsSync(inDevDir)) {
      const files = fs.readdirSync(inDevDir).filter(f => f.endsWith('.md'));
      for (const file of files) {
        for (const agentName of Object.keys(agentData)) {
          if (file.toUpperCase().includes(agentName)) {
            agentData[agentName].current_tasks++;
            agentData[agentName].tasks.push(file);
            agentData[agentName].available_capacity = Math.max(0, agentData[agentName].available_capacity - 1);
          }
        }
      }
    }

    return agentData;
  }

  // Mantém o processo vivo
  keepAlive() {
    // Graceful shutdown
    process.on('SIGINT', async () => {
      console.log('\n🛑 Recebido SIGINT, parando ecossistema...');
      await this.stop();
      process.exit(0);
    });

    process.on('SIGTERM', async () => {
      console.log('\n🛑 Recebido SIGTERM, parando ecossistema...');
      await this.stop();
      process.exit(0);
    });

    // Status periodicamente
    setInterval(() => {
      if (this.getStatus() === 'running') {
        this.log('Heartbeat - Ecossistema rodando normalmente');
      }
    }, 60000); // 1 minuto
  }

  // Utilitários
  ensureDirectories() {
    const dirs = [
      path.join(__dirname, '../.ai-workspace/ecosystem'),
      path.join(__dirname, '../.ai-workspace/ecosystem/logs'),
      path.join(__dirname, '../.ai-workspace/ecosystem/backups')
    ];

    for (const dir of dirs) {
      fs.mkdirSync(dir, { recursive: true });
    }
  }

  log(message) {
    const timestamp = new Date().toISOString();
    const logMessage = `[${timestamp}] ${message}\n`;

    console.log(message);
    fs.appendFileSync(this.logFile, logMessage);
  }

  updateStatus(status) {
    const statusData = {
      status,
      timestamp: new Date().toISOString(),
      components: this.processes.size,
      pid: process.pid
    };

    fs.writeFileSync(this.statusFile, JSON.stringify(statusData, null, 2));
  }

  getStatus() {
    if (!fs.existsSync(this.statusFile)) return 'unknown';

    try {
      const status = JSON.parse(fs.readFileSync(this.statusFile, 'utf8'));
      return status.status;
    } catch (e) {
      return 'unknown';
    }
  }
}

// CLI Interface
async function main() {
  const command = process.argv[2];
  const runner = new EcosystemRunner();

  switch (command) {
    case 'start':
      await runner.start();
      break;

    case 'stop':
      await runner.stop();
      break;

    case 'restart':
      await runner.restart();
      break;

    case 'status':
      runner.showStatus();
      break;

    case 'ritual':
      const ritualName = process.argv[3];
      if (!ritualName) {
        console.error('❌ Especifique o ritual: daily_standup, sprint_planning, sprint_review, retrospective');
        process.exit(1);
      }
      await runner.executeRitual(ritualName);
      break;

    default:
      console.log(`
🌐 Ecosystem Runner - Sistema Clínica AI

Uso:
  node scripts/ecosystem-runner.js start                    # Inicia ecossistema
  node scripts/ecosystem-runner.js stop                     # Para ecossistema
  node scripts/ecosystem-runner.js restart                  # Reinicia ecossistema
  node scripts/ecosystem-runner.js status                   # Mostra status
  node scripts/ecosystem-runner.js ritual <nome>            # Executa ritual

Rituais disponíveis:
  - daily_standup
  - sprint_planning
  - sprint_review
  - retrospective

Exemplos:
  node scripts/ecosystem-runner.js start
  node scripts/ecosystem-runner.js ritual daily_standup
      `);
      process.exit(1);
  }
}

if (require.main === module) {
  main().catch(console.error);
}

module.exports = EcosystemRunner;
