#!/usr/bin/env node

/**
 * Task Orchestrator - Orquestração inteligente de tasks entre agentes
 * 
 * Distribui tasks baseado em especialidades e gerencia o fluxo de desenvolvimento
 */

const fs = require('fs');
const path = require('path');

class TaskOrchestrator {
  constructor() {
    this.queueFile = path.join(__dirname, '../.ai-workspace/ecosystem/task-queue.json');
    this.agentsConfig = path.join(__dirname, '../.ai-workspace/ecosystem/agents.yaml');
    this.assignmentsFile = path.join(__dirname, '../.ai-workspace/ecosystem/assignments.json');
  }

  // Carrega configuração dos agentes
  loadAgentsConfig() {
    if (!fs.existsSync(this.agentsConfig)) {
      // Config padrão se não existir
      return {
        agents: {
          'AI-PHOENIX': {
            specialties: ['vue', 'laravel', 'architecture', 'fullstack'],
            capacity: 3,
            current_load: 0
          },
          'AI-NEBULOSA': {
            specialties: ['testing', 'debugging', 'quality', 'e2e'],
            capacity: 2,
            current_load: 0
          },
          'AI-LEIPZIG': {
            specialties: ['i18n', 'documentation', 'translation'],
            capacity: 2,
            current_load: 0
          },
          'AI-LIRA': {
            specialties: ['integration', 'strategy', 'automation'],
            capacity: 2,
            current_load: 0
          },
          'AI-SENTINEL': {
            specialties: ['security', 'devops', 'docker', 'ci_cd', 'monitoring', 'nginx'],
            capacity: 2,
            current_load: 0
          },
          'AI-HEALER': {
            specialties: ['database', 'postgres', 'migrations', 'performance', 'caching'],
            capacity: 2,
            current_load: 0
          },
          'AI-SPARK': {
            specialties: ['ux', 'css', 'tailwind', 'accessibility', 'responsive', 'animations'],
            capacity: 2,
            current_load: 0
          }
        }
      };
    }

    const yaml = require('js-yaml');
    return yaml.load(fs.readFileSync(this.agentsConfig, 'utf8'));
  }

  // Carrega fila de tasks
  loadQueue() {
    if (!fs.existsSync(this.queueFile)) return [];
    return JSON.parse(fs.readFileSync(this.queueFile, 'utf8'));
  }

  // Salva fila atualizada
  saveQueue(queue) {
    fs.writeFileSync(this.queueFile, JSON.stringify(queue, null, 2));
  }

  // Analisa task e determina especialidade necessária
  analyzeTaskSpecialties(task) {
    const content = fs.readFileSync(task.path, 'utf8').toLowerCase();
    const specialties = [];

    // Padrões para detectar especialidades necessárias
    const patterns = {
      'vue': /vue|componente|frontend|ui|interface/i,
      'laravel': /laravel|php|backend|controller|model/i,
      'architecture': /arquitetura|padrão|design|structure/i,
      'testing': /test|teste|spec|e2e|unit/i,
      'debugging': /bug|erro|debug|issue|problem/i,
      'i18n': /i18n|tradução|translation|locale/i,
      'documentation': /doc|documentação|readme|guide/i,
      'integration': /integrar|api|webhook|sync/i,
      'security': /segurança|security|auth|csrf|xss|injection|vulnerab/i,
      'devops': /deploy|ci|cd|pipeline|docker|container|nginx|server/i,
      'database': /database|banco|postgres|sql|migration|query|index/i,
      'performance': /performance|lento|slow|otimiz|cache|redis|memory/i,
      'ux': /ux|usabilidade|acessibilidade|responsiv|animação|css|tailwind/i
    };

    for (const [specialty, pattern] of Object.entries(patterns)) {
      if (pattern.test(content)) {
        specialties.push(specialty);
      }
    }

    // Se não detectou nada, assume fullstack
    if (specialties.length === 0) {
      specialties.push('vue', 'laravel');
    }

    return specialties;
  }

  // Encontra o melhor agente para a task
  findBestAgent(specialties, agentsConfig) {
    let bestAgent = null;
    let bestScore = -1;

    for (const [agentName, config] of Object.entries(agentsConfig.agents)) {
      // Pula se está em capacidade máxima
      if (config.current_load >= config.capacity) continue;

      // Calcula score baseado em especialidades
      let score = 0;
      for (const specialty of specialties) {
        if (config.specialties.includes(specialty)) {
          score += 10; // Bônus por especialidade correspondente
        }
      }

      // Fator de disponibilidade
      score += (config.capacity - config.current_load) * 2;

      if (score > bestScore) {
        bestScore = score;
        bestAgent = agentName;
      }
    }

    return bestAgent;
  }

  // Atribui task a um agente
  async assignTask(task, agentName) {
    console.log(`🎯 Atribuindo task ${task.id} para ${agentName}`);

    // Atualiza arquivo da task com a atribuição
    let content = fs.readFileSync(task.path, 'utf8');

    const assignment = `

## 🤖 Atribuição Automática
**Agente:** ${agentName}
**Data:** ${new Date().toISOString()}
**Orquestrador:** Task Orchestrator v1.0

---

`;

    // Adiciona atribuição após o frontmatter
    const frontmatterEnd = content.indexOf('---', 3) + 3;
    content = content.slice(0, frontmatterEnd) + assignment + content.slice(frontmatterEnd);

    fs.writeFileSync(task.path, content);

    // Registra atribuição
    const assignments = this.loadAssignments();
    assignments.push({
      task_id: task.id,
      agent: agentName,
      assigned_at: new Date().toISOString(),
      status: 'assigned'
    });
    this.saveAssignments(assignments);

    // Atualiza load do agente
    const agentsConfig = this.loadAgentsConfig();
    agentsConfig.agents[agentName].current_load++;
    this.saveAgentsConfig(agentsConfig);

    return {
      task_id: task.id,
      agent: agentName,
      status: 'assigned'
    };
  }

  // Carrega atribuições existentes
  loadAssignments() {
    if (!fs.existsSync(this.assignmentsFile)) return [];
    return JSON.parse(fs.readFileSync(this.assignmentsFile, 'utf8'));
  }

  // Salva atribuições
  saveAssignments(assignments) {
    fs.writeFileSync(this.assignmentsFile, JSON.stringify(assignments, null, 2));
  }

  // Salva configuração dos agentes
  saveAgentsConfig(config) {
    const yaml = require('js-yaml');
    fs.writeFileSync(this.agentsConfig, yaml.dump(config));
  }

  // Processo principal de orquestração
  async orchestrate() {
    console.log(`🎼 Iniciando orquestração de tasks...`);

    const queue = this.loadQueue();
    const agentsConfig = this.loadAgentsConfig();

    if (queue.length === 0) {
      console.log(`📋 Fila vazia. Nenhuma task para orquestrar.`);
      return;
    }

    const pendingTasks = queue.filter(task => task.status === 'queued_for_triage');
    console.log(`📊 Encontradas ${pendingTasks.length} tasks pendentes.`);

    const assignments = [];

    for (const task of pendingTasks) {
      // Analisa especialidades necessárias
      const specialties = this.analyzeTaskSpecialties(task);
      console.log(`🔍 Task ${task.id} precisa de: ${specialties.join(', ')}`);

      // Encontra melhor agente
      const bestAgent = this.findBestAgent(specialties, agentsConfig);

      if (bestAgent) {
        // Atribui task
        const assignment = await this.assignTask(task, bestAgent);
        assignments.push(assignment);

        // Remove da fila
        task.status = 'assigned';
        task.assigned_to = bestAgent;
        task.assigned_at = new Date().toISOString();
      } else {
        console.log(`⚠️ Nenhum agente disponível para task ${task.id}`);
        task.status = 'no_agents_available';
      }
    }

    // Salva fila atualizada
    this.saveQueue(queue);

    // Gera relatório
    this.generateReport(assignments);

    return assignments;
  }

  // Gera relatório de orquestração
  generateReport(assignments) {
    const report = {
      timestamp: new Date().toISOString(),
      total_assigned: assignments.length,
      assignments: assignments,
      agent_loads: this.calculateAgentLoads()
    };

    const reportFile = path.join(__dirname, '../.ai-workspace/ecosystem/orchestration-report.json');
    fs.writeFileSync(reportFile, JSON.stringify(report, null, 2));

    console.log(`📊 Relatório gerado: ${assignments.length} tasks atribuídas`);
  }

  // Calcula carga atual dos agentes
  calculateAgentLoads() {
    const config = this.loadAgentsConfig();
    const loads = {};

    for (const [agent, agentConfig] of Object.entries(config.agents)) {
      loads[agent] = {
        current: agentConfig.current_load,
        capacity: agentConfig.capacity,
        availability: agentConfig.capacity - agentConfig.current_load
      };
    }

    return loads;
  }

  // Libera agente quando task é concluída
  async releaseAgent(agentName) {
    const agentsConfig = this.loadAgentsConfig();
    if (agentsConfig.agents[agentName]) {
      agentsConfig.agents[agentName].current_load = Math.max(0, agentsConfig.agents[agentName].current_load - 1);
      this.saveAgentsConfig(agentsConfig);
      console.log(`✅ Agente ${agentName} liberado. Load atual: ${agentsConfig.agents[agentName].current_load}`);
    }
  }
}

// CLI Interface
async function main() {
  const command = process.argv[2];

  if (command === 'daemon') {
    // Modo daemon - fica rodando continuamente
    console.log(`🎼 Task Orchestrator iniciado em modo daemon...`);

    const orchestrator = new TaskOrchestrator();

    // Loop principal
    const runInterval = async () => {
      try {
        await orchestrator.orchestrate();
        await new Promise(resolve => setTimeout(resolve, 600000)); // 10 minutos
        runInterval(); // Próximo ciclo
      } catch (error) {
        console.error('Erro no ciclo do orquestrador:', error);
        setTimeout(runInterval, 60000); // Retry em 1 minuto
      }
    };

    runInterval();
    return;
  }

  const orchestrator = new TaskOrchestrator();

  switch (command) {
    case 'orchestrate':
      await orchestrator.orchestrate();
      break;

    case 'release':
      const agentName = process.argv[3];
      if (!agentName) {
        console.error('❌ Especifique o nome do agente: release <agent-name>');
        process.exit(1);
      }
      await orchestrator.releaseAgent(agentName);
      break;

    case 'status':
      const loads = orchestrator.calculateAgentLoads();
      console.log('📊 Status dos Agentes:');
      for (const [agent, load] of Object.entries(loads)) {
        console.log(`  ${agent}: ${load.current}/${load.capacity} (${load.availability} disponíveis)`);
      }
      break;

    default:
      console.log(`
Uso:
  node scripts/task-orchestrator.js daemon               # Modo daemon
  node scripts/task-orchestrator.js orchestrate          # Orquestra tasks pendentes
  node scripts/task-orchestrator.js release <agent>      # Libera agente
  node scripts/task-orchestrator.js status               # Mostra status dos agentes
      `);
      process.exit(1);
  }
}

if (require.main === module) {
  main().catch(console.error);
}

module.exports = TaskOrchestrator;
