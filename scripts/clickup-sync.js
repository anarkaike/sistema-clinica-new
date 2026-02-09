#!/usr/bin/env node

/**
 * ClickUp Sync - Sincronização bidirecional com ClickUp
 * 
 * Sincroniza tasks locais com ClickUp em tempo real
 */

const fs = require('fs');
const path = require('path');
const https = require('https');

class ClickUpSync {
  constructor() {
    this.config = this.loadConfig();
    this.tasksDir = path.join(__dirname, '../.ai-doc/data/tasks');
    this.inDevDir = path.join(this.tasksDir, '33--in-dev');
    this.syncFile = path.join(__dirname, '../.ai-workspace/ecosystem/clickup-sync.json');
    this.cacheFile = path.join(__dirname, '../.ai-workspace/ecosystem/clickup-cache.json');
  }

  loadConfig() {
    return {
      api_token: process.env.CLICKUP_API_TOKEN || '',
      workspace_id: process.env.CLICKUP_WORKSPACE_ID || '',
      space_id: process.env.CLICKUP_SPACE_ID || '',
      list_id: this.parseClickUpId(process.env.CLICKUP_LIST_ID || ''),
      sync_fields: ['status', 'priority', 'assignee', 'due_date', 'tags', 'description'],
      auto_sync_interval: 600000 // 10 minutos
    };
  }

  // Parseia ID do ClickUp (formato '6-901112847039-1' → '901112847039')
  parseClickUpId(raw) {
    if (!raw) return '';
    const parts = raw.split('-');
    if (parts.length === 3) return parts[1]; // formato 6-ID-1
    return raw.replace(/[^0-9]/g, '');
  }

  // Faz requisição para API ClickUp
  async makeRequest(endpoint, method = 'GET', data = null) {
    return new Promise((resolve, reject) => {
      const url = `https://api.clickup.com/api/v2${endpoint}`;
      const options = {
        method,
        headers: {
          'Authorization': this.config.api_token,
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
              reject(new Error(`ClickUp API Error: ${res.statusCode} - ${response.err || body}`));
            }
          } catch (e) {
            reject(new Error(`Invalid JSON response: ${body}`));
          }
        });
      });

      req.on('error', reject);

      if (data) {
        req.write(JSON.stringify(data));
      }

      req.end();
    });
  }

  // Mapeia status local para ClickUp (status reais: backlog, aberto, desenvolvimento, revisao, concluido)
  mapStatusToClickUp(localStatus) {
    const statusMap = {
      'pending_triage': 'backlog',
      'queued_for_triage': 'backlog',
      'assigned': 'aberto',
      'in_progress': 'desenvolvimento',
      'review_needed': 'revisao',
      'completed': 'concluido'
    };
    return statusMap[localStatus] || 'backlog';
  }

  // Mapeia status ClickUp para local
  mapStatusFromClickUp(clickupStatus) {
    const statusMap = {
      'backlog': 'pending_triage',
      'aberto': 'assigned',
      'desenvolvimento': 'in_progress',
      'revisao': 'review_needed',
      'concluido': 'completed'
    };
    return statusMap[(clickupStatus || '').toLowerCase()] || 'pending_triage';
  }

  // Mapeia prioridade (ClickUp usa números: 1=urgent, 2=high, 3=normal, 4=low)
  mapPriority(priority) {
    const priorityMap = {
      'urgent': 1,
      'high': 2,
      'medium': 3,
      'normal': 3,
      'low': 4
    };
    return priorityMap[(priority || '').toLowerCase()] || 3;
  }

  // Carrega cache de sincronização
  loadCache() {
    if (!fs.existsSync(this.cacheFile)) return {};
    return JSON.parse(fs.readFileSync(this.cacheFile, 'utf8'));
  }

  // Salva cache
  saveCache(cache) {
    fs.writeFileSync(this.cacheFile, JSON.stringify(cache, null, 2));
  }

  // Carrega tasks locais
  loadLocalTasks() {
    if (!fs.existsSync(this.inDevDir)) return [];

    const files = fs.readdirSync(this.inDevDir).filter(file => file.endsWith('.md'));
    const tasks = [];

    for (const file of files) {
      const content = fs.readFileSync(path.join(this.inDevDir, file), 'utf8');
      const task = this.parseTaskFile(file, content);
      if (task) tasks.push(task);
    }

    return tasks;
  }

  // Parse do arquivo de task
  parseTaskFile(filename, content) {
    try {
      // Extrai frontmatter
      const frontmatterMatch = content.match(/^---\n(.*?)\n---/s);
      if (!frontmatterMatch) return null;

      const frontmatter = frontmatterMatch[1];
      const lines = frontmatter.split('\n');
      const metadata = {};

      for (const line of lines) {
        const [key, ...valueParts] = line.split(':');
        if (key && valueParts.length > 0) {
          metadata[key.trim()] = valueParts.join(':').trim();
        }
      }

      // Extrai título do conteúdo
      const titleMatch = content.match(/^# (.+)$/m);
      const title = titleMatch ? titleMatch[1] : filename.replace('.md', '');

      // Extrai descrição
      const descMatch = content.match(/## Contexto\n\n(.+?)(?=\n##|\n---|$)/s);
      const description = descMatch ? descMatch[1].trim() : '';

      return {
        id: filename.replace('.md', ''),
        title,
        description,
        status: metadata.status || 'pending_triage',
        priority: metadata.priority || 'medium',
        owner: metadata.owner || 'unassigned',
        start_date: metadata.start_date,
        type: metadata.category || 'FEATURE',
        file_path: path.join(this.inDevDir, filename),
        metadata
      };
    } catch (error) {
      console.error(`Erro ao parsear task ${filename}:`, error.message);
      return null;
    }
  }

  // Cria task no ClickUp
  async createClickUpTask(localTask) {
    try {
      const descWithMeta = `${localTask.description}\n\n---\n🤖 **Metadata (auto-sync)**\n- Local ID: ${localTask.id}\n- Agent: ${localTask.owner}\n- Type: ${localTask.type}`;

      const taskData = {
        name: localTask.title,
        description: descWithMeta,
        status: this.mapStatusToClickUp(localTask.status),
        priority: this.mapPriority(localTask.priority),
        tags: [localTask.type || 'FEATURE', localTask.owner || 'unassigned']
      };

      // Adiciona due date se existir
      if (localTask.start_date) {
        const dueDate = new Date(localTask.start_date);
        dueDate.setDate(dueDate.getDate() + 7); // 1 semana depois
        taskData.due_date = dueDate.getTime();
      }

      const response = await this.makeRequest(`/list/${this.config.list_id}/task`, 'POST', taskData);

      console.log(`✅ Task criada no ClickUp: ${response.id} - ${localTask.title}`);

      return {
        clickup_id: response.id,
        local_id: localTask.id,
        created_at: new Date().toISOString()
      };
    } catch (error) {
      console.error(`❌ Erro ao criar task ClickUp ${localTask.id}:`, error.message);
      return null;
    }
  }

  // Atualiza task no ClickUp
  async updateClickUpTask(localTask, clickupTaskId) {
    try {
      const updateData = {
        status: this.mapStatusToClickUp(localTask.status),
        priority: this.mapPriority(localTask.priority),
        description: localTask.description
      };

      await this.makeRequest(`/task/${clickupTaskId}`, 'PUT', updateData);

      console.log(`✅ Task atualizada no ClickUp: ${clickupTaskId} - ${localTask.title}`);

      return {
        clickup_id: clickupTaskId,
        local_id: localTask.id,
        updated_at: new Date().toISOString()
      };
    } catch (error) {
      console.error(`❌ Erro ao atualizar task ClickUp ${localTask.id}:`, error.message);
      return null;
    }
  }

  // Busca tasks do ClickUp
  async getClickUpTasks() {
    try {
      const response = await this.makeRequest(`/list/${this.config.list_id}/task`);
      return response.tasks || [];
    } catch (error) {
      console.error('❌ Erro ao buscar tasks do ClickUp:', error.message);
      return [];
    }
  }

  // Sincronização local → ClickUp
  async syncLocalToClickUp() {
    console.log('🔄 Sincronizando tasks locais para ClickUp...');

    const localTasks = this.loadLocalTasks();
    const cache = this.loadCache();
    const results = [];

    for (const localTask of localTasks) {
      try {
        const cachedMapping = cache[localTask.id];

        if (cachedMapping) {
          // Task existe, atualizar
          const result = await this.updateClickUpTask(localTask, cachedMapping.clickup_id);
          if (result) results.push(result);
        } else {
          // Nova task, criar
          const result = await this.createClickUpTask(localTask);
          if (result) {
            results.push(result);
            cache[localTask.id] = result;
          }
        }
      } catch (error) {
        console.error(`❌ Erro ao sincronizar task ${localTask.id}:`, error.message);
      }
    }

    this.saveCache(cache);
    console.log(`✅ Sincronização local→ClickUp concluída: ${results.length} tasks processadas`);

    return results;
  }

  // Sincronização ClickUp → local
  async syncClickUpToLocal() {
    console.log('🔄 Sincronizando ClickUp para local...');

    const clickupTasks = await this.getClickUpTasks();
    const cache = this.loadCache();
    const results = [];

    for (const clickupTask of clickupTasks) {
      try {
        // Procura por task local correspondente
        const localTaskId = this.findLocalTaskId(clickupTask);

        if (localTaskId) {
          // Atualiza task local
          const result = await this.updateLocalTask(localTaskId, clickupTask);
          if (result) results.push(result);
        }
      } catch (error) {
        console.error(`❌ Erro ao sincronizar task ClickUp ${clickupTask.id}:`, error.message);
      }
    }

    console.log(`✅ Sincronização ClickUp→local concluída: ${results.length} tasks processadas`);

    return results;
  }

  // Encontra ID da task local baseada na task ClickUp
  findLocalTaskId(clickupTask) {
    // Procura nos custom fields
    if (clickupTask.custom_fields) {
      const taskIdField = clickupTask.custom_fields.find(field => field.name === 'local_task_id');
      if (taskIdField && taskIdField.value) {
        return taskIdField.value;
      }
    }

    // Procura no cache
    const cache = this.loadCache();
    for (const [localId, mapping] of Object.entries(cache)) {
      if (mapping.clickup_id === clickupTask.id) {
        return localId;
      }
    }

    return null;
  }

  // Atualiza task local baseada na task ClickUp
  async updateLocalTask(localTaskId, clickupTask) {
    try {
      const taskFile = path.join(this.inDevDir, `${localTaskId}.md`);

      if (!fs.existsSync(taskFile)) {
        console.log(`⚠️ Arquivo local não encontrado: ${taskFile}`);
        return null;
      }

      let content = fs.readFileSync(taskFile, 'utf8');

      // Atualiza status no frontmatter
      const clickupStatusName = clickupTask.status ? (clickupTask.status.status || clickupTask.status.name || '') : '';
      const newStatus = this.mapStatusFromClickUp(clickupStatusName);
      content = content.replace(
        /^status: .+$/m,
        `status: ${newStatus}`
      );

      // Atualiza priority se necessário
      if (clickupTask.priority) {
        const priorityMap = {
          'urgent': 'high',
          'high': 'high',
          'normal': 'medium',
          'low': 'low'
        };
        const clickupPriority = typeof clickupTask.priority === 'object' ? (clickupTask.priority.priority || 'normal') : clickupTask.priority;
        const newPriority = priorityMap[clickupPriority] || 'medium';
        content = content.replace(
          /^priority: .+$/m,
          `priority: ${newPriority}`
        );
      }

      // Adiciona seção de sincronização
      const syncSection = `

## 🔄 Sincronização ClickUp
**ClickUp ID:** ${clickupTask.id}
**Status ClickUp:** ${clickupStatusName}
**Última sincronização:** ${new Date().toISOString()}
**URL:** ${clickupTask.url}

---

`;

      // Remove seção antiga e adiciona nova
      content = content.replace(/## 🔄 Sincronização ClickUp[\s\S]*?(?=\n##|$)/g, '').trim();
      content += syncSection;

      fs.writeFileSync(taskFile, content);

      console.log(`✅ Task local atualizada: ${localTaskId} - ${clickupStatusName}`);

      return {
        local_id: localTaskId,
        clickup_id: clickupTask.id,
        updated_at: new Date().toISOString()
      };
    } catch (error) {
      console.error(`❌ Erro ao atualizar task local ${localTaskId}:`, error.message);
      return null;
    }
  }

  // Sincronização completa (bidirecional)
  async fullSync() {
    console.log('🚀 Iniciando sincronização completa com ClickUp...');

    if (!this.config.api_token || !this.config.list_id) {
      console.log('⚠️ Configuração ClickUp incompleta. Pulando sincronização.');
      console.log('   Configure CLICKUP_API_TOKEN e CLICKUP_LIST_ID');
      return { local_to_clickup: [], clickup_to_local: [] };
    }

    try {
      // Sincroniza local → ClickUp
      const localResults = await this.syncLocalToClickUp();

      // Pequena pausa para evitar rate limiting
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Sincroniza ClickUp → local  
      const clickupResults = await this.syncClickUpToLocal();

      // Salva relatório
      const report = {
        timestamp: new Date().toISOString(),
        local_to_clickup: localResults,
        clickup_to_local: clickupResults,
        total_processed: localResults.length + clickupResults.length
      };

      const reportFile = path.join(__dirname, `../.ai-workspace/ecosystem/clickup-sync-${Date.now()}.json`);
      fs.writeFileSync(reportFile, JSON.stringify(report, null, 2));

      console.log(`✅ Sincronização completa concluída:`);
      console.log(`  Local → ClickUp: ${localResults.length} tasks`);
      console.log(`  ClickUp → Local: ${clickupResults.length} tasks`);
      console.log(`  Relatório salvo: ${reportFile}`);

      return report;
    } catch (error) {
      console.error('❌ Erro na sincronização completa:', error.message);
      return { local_to_clickup: [], clickup_to_local: [], error: error.message };
    }
  }

  // Modo daemon - sincronização contínua
  async startDaemon() {
    console.log('🔄 ClickUp Sync iniciado em modo daemon...');

    const runSync = async () => {
      try {
        await this.fullSync();
        console.log('⏰ Próxima sincronização em 10 minutos...');
        setTimeout(runSync, this.config.auto_sync_interval);
      } catch (error) {
        console.error('❌ Erro no ciclo de sincronização:', error.message);
        console.log('🔄 Tentando novamente em 1 minuto...');
        setTimeout(runSync, 60000);
      }
    };

    // Inicia primeira sincronização após 30 segundos
    setTimeout(runSync, 30000);
  }
}

// CLI Interface
async function main() {
  const command = process.argv[2];
  const sync = new ClickUpSync();

  switch (command) {
    case 'daemon':
      await sync.startDaemon();
      break;

    case 'sync':
      await sync.fullSync();
      break;

    case 'local-to-clickup':
      await sync.syncLocalToClickUp();
      break;

    case 'clickup-to-local':
      await sync.syncClickUpToLocal();
      break;

    case 'status':
      const cache = sync.loadCache();
      const localTasks = sync.loadLocalTasks();
      console.log('📊 Status da Sincronização ClickUp:');
      console.log(`  Tasks locais: ${localTasks.length}`);
      console.log(`  Tasks mapeadas: ${Object.keys(cache).length}`);
      console.log(`  API Token: ${sync.config.api_token ? 'Configurado' : 'Não configurado'}`);
      console.log(`  List ID: ${sync.config.list_id || 'Não configurado'}`);
      break;

    default:
      console.log(`
Uso:
  node scripts/clickup-sync.js daemon              # Modo daemon (sincronização contínua)
  node scripts/clickup-sync.js sync                # Sincronização completa bidirecional
  node scripts/clickup-sync.js local-to-clickup    # Apenas local → ClickUp
  node scripts/clickup-sync.js clickup-to-local    # Apenas ClickUp → local
  node scripts/clickup-sync.js status              # Mostra status da sincronização

Variáveis de ambiente necessárias:
  CLICKUP_API_TOKEN    - Token da API ClickUp
  CLICKUP_WORKSPACE_ID - ID do Workspace
  CLICKUP_SPACE_ID     - ID do Space (opcional)
  CLICKUP_LIST_ID      - ID da Lista para sincronizar
      `);
  }
}

if (require.main === module) {
  main().catch(console.error);
}

module.exports = ClickUpSync;
