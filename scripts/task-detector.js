#!/usr/bin/env node

/**
 * Task Detector - Detecção automática de necessidades e criação de tasks
 * 
 * Fluxo:
 * 1. Detecta erro/necessidade (humano ou agente)
 * 2. Busca tasks existentes
 * 3. Atualiza ou cria nova task
 * 4. Adiciona na fila de triagem
 */

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

class TaskDetector {
  constructor() {
    this.tasksDir = path.join(__dirname, '../.ai-doc/data/tasks');
    this.inDevDir = path.join(this.tasksDir, '33--in-dev');
    this.templatesDir = path.join(__dirname, '../docs/doc-templates');
  }

  // Detecta automaticamente necessidades baseado em conversas/logs
  async detectNeeds(context) {
    const needs = [];

    // Analisa contexto em busca de padrões
    const patterns = {
      error: /erro|bug|falha|quebrou|não funciona/i,
      feature: /preciso|gostaria|novo|implementar|criar/i,
      refactor: /melhorar|otimizar|refatorar|limpar/i,
      infrastructure: /openclaw|nanobot|docker|servidor|deploy/i
    };

    for (const [type, pattern] of Object.entries(patterns)) {
      const match = context.match(pattern);
      if (match) {
        needs.push({ type, matched: match[0] });
      }
    }

    return needs;
  }

  // Busca tasks existentes sobre o mesmo assunto
  searchExistingTasks(subject) {
    if (!fs.existsSync(this.inDevDir)) return [];

    const files = fs.readdirSync(this.inDevDir)
      .filter(file => file.endsWith('.md'));

    const existingTasks = [];

    for (const file of files) {
      const content = fs.readFileSync(path.join(this.inDevDir, file), 'utf8');
      if (content.toLowerCase().includes(subject.toLowerCase())) {
        existingTasks.push({
          file,
          content,
          path: path.join(this.inDevDir, file)
        });
      }
    }

    return existingTasks;
  }

  // Gera ID único para task
  generateTaskId(agent, subject) {
    const timestamp = Date.now();
    const hash = crypto.createHash('md5')
      .update(`${agent}-${subject}-${timestamp}`)
      .digest('hex')
      .substring(0, 8);

    return `${agent}--TASK-${timestamp}-${hash}`;
  }

  // Cria nova task baseada no template
  async createTask(agent, subject, context, type = 'FEATURE') {
    const taskId = this.generateTaskId(agent, subject);
    const fileName = `${taskId}.md`;
    const filePath = path.join(this.inDevDir, fileName);

    // Template básico da task
    const template = `---
type: task
status: pending_triage
priority: medium
owner: ${agent}
start_date: ${new Date().toISOString().split('T')[0]}
epic_id: auto-detected
category: ${type}
---

# 🎯 ${subject}

## Contexto
Detectado automaticamente via conversa/interação.

**Fonte:** ${context.source || 'Sistema'}
**Agente:** ${agent}
**Timestamp:** ${new Date().toISOString()}

## 📝 Descrição
${context.description || 'Tarefa detectada automaticamente.'}

## 🗺️ Contexto Relacionado
**Conversa original:**
\`\`\`
${context.original || 'N/A'}
\`\`\`

**Arquivos relacionados:**
- ${context.relatedFiles || 'N/A'}

## ✅ Checklist Inicial
- [ ] Analisar viabilidade e impacto
- [ ] Definir prioridade com AI-NEXUS
- [ ] Atribuir agente especialista
- [ ] Estimar esforço
- [ ] Definir critérios de aceite

## 🧪 Definição de Pronto
- Task completamente executada e testada
- Documentação atualizada
- Código em master (se aplicável)
- Sincronização com ClickUp realizada

## 📊 Metadados
- **Tipo:** ${type}
- **Detectado por:** ${agent}
- **Sistema:** Task Detector v1.0
- **Auto-detected:** true
`;

    // Garante que o diretório existe
    fs.mkdirSync(path.dirname(filePath), { recursive: true });

    // Escreve a task
    fs.writeFileSync(filePath, template);

    return {
      id: taskId,
      file: fileName,
      path: filePath,
      status: 'created',
      type
    };
  }

  // Atualiza task existente
  async updateTask(task, context) {
    let content = fs.readFileSync(task.path, 'utf8');

    // Adiciona atualização ao final
    const update = `
---
## 🔄 Atualização Automática
**Data:** ${new Date().toISOString()}
**Fonte:** ${context.source || 'Sistema'}
**Agente:** ${context.agent || 'Auto-detector'}

**Novo contexto:**
\`\`\`
${context.description || 'N/A'}
\`\`\`

**Arquivos relacionados:**
- ${context.relatedFiles || 'N/A'}
`;

    content += update;
    fs.writeFileSync(task.path, content);

    return {
      ...task,
      status: 'updated',
      lastUpdate: new Date().toISOString()
    };
  }

  // Processo principal de detecção e criação
  async process(agent, subject, context) {
    console.log(`🔍 Processando: ${subject} (agente: ${agent})`);

    // 1. Detecta tipo de necessidade
    const needs = await this.detectNeeds(context.description || subject);
    const type = needs.length > 0 ? needs[0].type.toUpperCase() : 'FEATURE';

    // 2. Busca tasks existentes
    const existingTasks = this.searchExistingTasks(subject);

    let result;

    if (existingTasks.length > 0) {
      // 3a. Atualiza task existente
      console.log(`📝 Atualizando task existente: ${existingTasks[0].file}`);
      result = await this.updateTask(existingTasks[0], {
        ...context,
        agent,
        type
      });
    } else {
      // 3b. Cria nova task
      console.log(`✨ Criando nova task: ${subject}`);
      result = await this.createTask(agent, subject, context, type);
    }

    // 4. Notifica orquestrador
    await this.notifyOrchestrator(result);

    return result;
  }

  // Notifica o orquestrador sobre nova task
  async notifyOrchestrator(task) {
    // Aqui seria integrado com o task-orchestrator
    console.log(`📢 Task ${task.status} e notificada para orquestrador: ${task.id}`);

    // Salva na fila de triagem
    const queueFile = path.join(__dirname, '../.ai-workspace/ecosystem/task-queue.json');
    let queue = [];

    if (fs.existsSync(queueFile)) {
      queue = JSON.parse(fs.readFileSync(queueFile, 'utf8'));
    }

    queue.push({
      ...task,
      queuedAt: new Date().toISOString(),
      status: 'queued_for_triage'
    });

    fs.writeFileSync(queueFile, JSON.stringify(queue, null, 2));
  }
}

// CLI Interface
async function main() {
  const command = process.argv[2];

  if (command === 'daemon') {
    // Modo daemon - fica rodando continuamente
    console.log(`🔄 Task Detector iniciado em modo daemon...`);

    const detector = new TaskDetector();

    // Loop principal
    const runInterval = async () => {
      try {
        // Aqui poderia implementar lógica de detecção contínua
        // Por enquanto, apenas mantém o processo ativo
        await new Promise(resolve => setTimeout(resolve, 300000)); // 5 minutos
        runInterval(); // Próximo ciclo
      } catch (error) {
        console.error('Erro no ciclo do detector:', error);
        setTimeout(runInterval, 30000); // Retry em 30 segundos
      }
    };

    runInterval();
    return;
  }

  const args = process.argv.slice(2);

  if (args.length < 3) {
    console.log(`
Uso:
  node scripts/task-detector.js <agente> <assunto> <descrição>
  node scripts/task-detector.js daemon                     # Modo daemon

Exemplo:
  node scripts/task-detector.js AI-PHOENIX "Bug no login" "Usuários reportaram erro 500 ao fazer login"
    `);
    process.exit(1);
  }

  const [agent, subject, ...descriptionParts] = args;
  const description = descriptionParts.join(' ');

  const detector = new TaskDetector();

  const result = await detector.process(agent, subject, {
    description,
    source: 'CLI',
    original: `${agent}: ${description}`
  });

  console.log(`✅ Task ${result.status}: ${result.id}`);
  console.log(`📁 Arquivo: ${result.file}`);
}

if (require.main === module) {
  main().catch(console.error);
}

module.exports = TaskDetector;
