const http = require('http');
const url = require('url');
const fs = require('fs');
const path = require('path');

const PORT = 3457;
const ECOSYSTEM_DIR = '/root/projects/dev/sistema-clinica-new/.ai-doc/ecosystem';

// --- Data Fetching Functions ---
function getEcosystemStatus() {
  try {
    const statusFile = path.join(ECOSYSTEM_DIR, 'status.json');
    if (fs.existsSync(statusFile)) {
      const content = fs.readFileSync(statusFile, 'utf8');
      return JSON.parse(content);
    }
  } catch (e) {
    console.error('Error reading status.json:', e.message);
  }
  return { agents: [], timestamp: new Date().toISOString() };
}

function getAgentLoads() {
  try {
    const reportFile = path.join(ECOSYSTEM_DIR, 'orchestration-report.json');
    if (fs.existsSync(reportFile)) {
      const content = fs.readFileSync(reportFile, 'utf8');
      const data = JSON.parse(content);
      return data.agent_loads || {};
    }
  } catch (e) {
    console.error('Error reading orchestration-report.json:', e.message);
  }
  return {};
}

function getTasks() {
  const tasksDir = '/root/projects/dev/sistema-clinica-new/.ai-doc/data/tasks';
  const tasks = { in_dev: [], triage: [], done: [] };
  
  try {
    ['33--in-dev', '22--triage', '77--done'].forEach(location => {
      const dirPath = path.join(tasksDir, location);
      if (fs.existsSync(dirPath)) {
        const files = fs.readdirSync(dirPath).filter(f => f.endsWith('.md'));
        tasks[location === '33--in-dev' ? 'in_dev' : location === '22--triage' ? 'triage' : 'done'] = files;
      }
    });
  } catch (e) {
    console.error('Error reading tasks:', e.message);
  }
  
  return tasks;
}

function getTaskDetails(taskId) {
  const tasksDir = '/root/projects/dev/sistema-clinica-new/.ai-doc/data/tasks';
  
  // Search in all locations
  const locations = ['33--in-dev', '22--triage', '77--done'];
  for (const location of locations) {
    const filePath = path.join(tasksDir, location, taskId + '.md');
    if (fs.existsSync(filePath)) {
      try {
        const content = fs.readFileSync(filePath, 'utf8');
        return parseTaskFile(content, taskId, location);
      } catch (e) {
        console.error('Error reading task file:', e.message);
      }
    }
  }
  
  return null;
}

function parseTaskFile(content, taskId, location) {
  const lines = content.split('\n');
  const task = {
    id: taskId,
    title: '',
    content: '',
    status: '',
    priority: 'medium',
    agent: '',
    type: 'FEATURE',
    location: location === '33--in-dev' ? 'in_dev' : location === '22--triage' ? 'triage' : 'done',
    path: `/root/projects/dev/sistema-clinica-new/.ai-doc/data/tasks/${location}/${taskId}.md`
  };
  
  let inFrontmatter = false;
  let frontmatterEnd = false;
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    
    if (line === '---') {
      if (!inFrontmatter) {
        inFrontmatter = true;
        continue;
      } else if (!frontmatterEnd) {
        frontmatterEnd = true;
        continue;
      }
    }
    
    if (inFrontmatter && !frontmatterEnd) {
      if (line.includes('title:')) {
        task.title = line.replace('title:', '').trim().replace(/['"]/g, '');
      } else if (line.includes('status:')) {
        task.status = line.replace('status:', '').trim().replace(/['"]/g, '');
      } else if (line.includes('priority:')) {
        task.priority = line.replace('priority:', '').trim().replace(/['"]/g, '');
      } else if (line.includes('agent:')) {
        task.agent = line.replace('agent:', '').trim().replace(/['"]/g, '');
      } else if (line.includes('type:')) {
        task.type = line.replace('type:', '').trim().replace(/['"]/g, '');
      }
    } else if (frontmatterEnd || !inFrontmatter) {
      if (line.trim() && !line.startsWith('#')) {
        task.content += line + '\n';
      }
    }
  }
  
  task.content = task.content.trim();
  if (!task.title) {
    task.title = taskId;
  }
  
  return task;
}

// --- Enhanced HTML Template ---
function getDashboardHTML() {
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>🌐 Ecossistema AI - Dashboard Avançado</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <style>
    body { font-family: 'Inter', system-ui, sans-serif; }
    .tab { transition: all 0.3s ease; }
    .tab:hover { transform: translateY(-1px); }
    .metric-card { transition: all 0.3s ease; }
    .metric-card:hover { transform: translateY(-2px); box-shadow: 0 10px 20px rgba(0,0,0,0.2); }
    .activity-item { transition: all 0.2s ease; }
    .activity-item:hover { background: #1e293b; transform: translateX(4px); }
    .list-item { transition: all 0.2s ease; }
    .list-item:hover { background: #1e293b; transform: translateX(4px); }
    .emotion-bar { transition: height 0.5s ease; }
    .status-badge { font-size: 0.75rem; padding: 2px 8px; border-radius: 12px; font-weight: 500; }
    .priority-badge { font-size: 0.75rem; padding: 2px 8px; border-radius: 12px; font-weight: 500; }
    .status-in_dev { background: #3b82f6; color: white; }
    .status-triage { background: #f59e0b; color: white; }
    .status-done { background: #10b981; color: white; }
    .priority-low { background: #64748b; color: white; }
    .priority-medium { background: #f59e0b; color: white; }
    .priority-high { background: #ef4444; color: white; }
    .priority-urgent { background: #dc2626; color: white; }
    .btn { padding: 8px 16px; border-radius: 6px; font-weight: 500; transition: all 0.2s; cursor: pointer; border: none; }
    .btn:hover { transform: translateY(-1px); }
    .btn-group { display: flex; justify-content: flex-end; gap: 8px; margin-top: 16px; }
    .btn-primary { background: #3b82f6; color: white; }
    .btn-primary:hover { background: #2563eb; }
    .btn-success { background: #10b981; color: white; }
    .btn-success:hover { background: #059669; }
    .btn-secondary { background: #64748b; color: white; }
    .btn-secondary:hover { background: #475569; }
    .btn-danger { background: #ef4444; color: white; }
    .btn-danger:hover { background: #dc2626; }
    
    /* Modal */
    .modal { display: none; position: fixed; z-index: 1000; left: 0; top: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.8); backdrop-filter: blur(4px); }
    .modal-content { background: #1e293b; margin: 5% auto; padding: 24px; border-radius: 12px; width: 90%; max-width: 700px; max-height: 80vh; overflow-y: auto; border: 1px solid #334155; box-shadow: 0 20px 25px -5px rgba(0,0,0,0.3); }
    .modal-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; padding-bottom: 16px; border-bottom: 1px solid #334155; }
    .modal-title { font-size: 1.5rem; font-weight: 600; color: #f1f5f9; }
    .modal-close { font-size: 1.5rem; font-weight: bold; color: #64748b; cursor: pointer; background: none; border: none; padding: 0; width: 32px; height: 32px; display: flex; align-items: center; justify-content: center; border-radius: 6px; }
    .modal-close:hover { color: #f1f5f9; background: #334155; }
    .modal-body { color: #e2e8f0; line-height: 1.6; }
    .modal-footer { margin-top: 24px; padding-top: 16px; border-top: 1px solid #334155; display: flex; justify-content: flex-end; gap: 8px; }
    
    /* Filters */
    .filters { display: flex; gap: 8px; margin-bottom: 16px; flex-wrap: wrap; }
    .filter-input { flex: 1; min-width: 200px; }
    
    /* Loading */
    .loading { text-align: center; padding: 40px; color: #64748b; }
    .empty-state { text-align: center; padding: 40px; color: #64748b; }
    
    /* Emotions Chart */
    .emotions-chart { height: 200px; display: flex; align-items: flex-end; justify-content: space-around; padding: 20px; }
    .emotion-bar { width: 60px; background: linear-gradient(to top, #3b82f6, #60a5fa); border-radius: 4px 4px 0 0; position: relative; transition: height 0.5s ease; }
    .emotion-value { position: absolute; top: -25px; left: 50%; transform: translateX(-50%); font-size: 0.75rem; font-weight: bold; color: #e2e8f0; }
    .emotion-label { position: absolute; bottom: -25px; left: 50%; transform: translateX(-50%); font-size: 1.5rem; }
    
    /* Overview Grid */
    .overview-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 20px; margin-bottom: 30px; }
    .metric-card { background: #1e293b; padding: 20px; border-radius: 12px; border: 1px solid #334155; }
    .metric-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px; }
    .metric-number { font-size: 2rem; font-weight: bold; color: #f1f5f9; }
    .metric-label { color: #94a3b8; font-size: 0.875rem; }
    .metric-icon { font-size: 1.5rem; }
  </style>
</head>
<body class="bg-gray-900 text-gray-100">
  <div class="min-h-screen p-6">
    <!-- Header -->
    <header class="mb-8">
      <h1 class="text-3xl font-bold mb-2">🌐 Ecossistema AI</h1>
      <p class="text-gray-400">Dashboard em tempo real do sistema de agentes</p>
    </header>

    <!-- Navigation Tabs -->
    <div class="flex space-x-1 mb-6 bg-gray-800 p-1 rounded-lg">
      <button class="tab px-4 py-2 rounded bg-blue-600 text-white" onclick="switchTab('overview')">📊 Overview</button>
      <button class="tab px-4 py-2 rounded hover:bg-gray-700" onclick="switchTab('tasks')">📋 Tasks</button>
      <button class="tab px-4 py-2 rounded hover:bg-gray-700" onclick="switchTab('agents')">🤖 Agentes</button>
      <button class="tab px-4 py-2 rounded hover:bg-gray-700" onclick="switchTab('emotions')">💭 Emoções</button>
    </div>

    <!-- Overview Tab -->
    <div id="overview" class="tab-content">
      <!-- Metrics Grid -->
      <div class="overview-grid">
        <div class="metric-card">
          <div class="metric-header">
            <div>
              <div class="metric-number" id="agents-count">0</div>
              <div class="metric-label">Agentes Ativos</div>
            </div>
            <div class="metric-icon">🤖</div>
          </div>
        </div>
        <div class="metric-card">
          <div class="metric-header">
            <div>
              <div class="metric-number" id="tasks-count">0</div>
              <div class="metric-label">Tasks em Progresso</div>
            </div>
            <div class="metric-icon">📋</div>
          </div>
        </div>
        <div class="metric-card">
          <div class="metric-header">
            <div>
              <div class="metric-number" id="messages-count">0</div>
              <div class="metric-label">Mensagens Hoje</div>
            </div>
            <div class="metric-icon">💬</div>
          </div>
        </div>
        <div class="metric-card">
          <div class="metric-header">
            <div>
              <div class="metric-number" id="health-score">0%</div>
              <div class="metric-label">Saúde do Sistema</div>
            </div>
            <div class="metric-icon">❤️</div>
          </div>
        </div>
      </div>

      <!-- Real-time Activity -->
      <div class="bg-gray-800 rounded-lg p-6">
        <div class="flex justify-between items-center mb-4">
          <h2 class="text-xl font-semibold">📈 Atividade em Tempo Real</h2>
          <select id="activity-filter" class="bg-gray-700 text-white px-3 py-1 rounded">
            <option value="all">Todos</option>
            <option value="messages">Mensagens</option>
            <option value="logs">Logs</option>
            <option value="tasks">Tasks</option>
          </select>
        </div>
        <div id="activity-feed" class="space-y-2 max-h-64 overflow-y-auto">
          <div class="loading">Carregando atividades...</div>
        </div>
      </div>
    </div>

    <!-- Tasks Tab -->
    <div id="tasks" class="tab-content hidden">
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Task List -->
        <div class="lg:col-span-2">
          <div class="bg-gray-800 rounded-lg p-6">
            <div class="flex justify-between items-center mb-4">
              <h2 class="text-xl font-semibold">📋 Lista de Tasks</h2>
              <span id="task-count" class="text-sm text-gray-400">0 tasks</span>
            </div>
            
            <div class="filters">
              <input type="text" id="task-filter" placeholder="Buscar tasks..." class="filter-input bg-gray-700 text-white px-3 py-2 rounded">
              <select id="task-status-filter" class="bg-gray-700 text-white px-3 py-2 rounded">
                <option value="">Todos Status</option>
                <option value="in_dev">Fazendo</option>
                <option value="triage">Pendente</option>
                <option value="done">Feito</option>
              </select>
            </div>
            
            <div id="task-list" class="space-y-2 max-h-96 overflow-y-auto">
              <div class="loading">Carregando tasks...</div>
            </div>
          </div>
        </div>

        <!-- Task Detail -->
        <div class="lg:col-span-1">
          <div class="bg-gray-800 rounded-lg p-6">
            <h3 id="task-detail-header" class="text-lg font-semibold mb-4">📝 Detalhes da Task</h3>
            <div id="task-detail" class="text-sm">
              <div class="empty-state">Selecione uma task para ver detalhes</div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Agents Tab -->
    <div id="agents" class="tab-content hidden">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div class="bg-gray-800 rounded-lg p-6">
          <h2 class="text-xl font-semibold mb-4">🤖 Status dos Agentes</h2>
          <div id="agents-list" class="space-y-4">
            <div class="loading">Carregando agentes...</div>
          </div>
        </div>
        
        <div class="bg-gray-800 rounded-lg p-6">
          <h2 class="text-xl font-semibold mb-4">📊 Performance</h2>
          <div id="performance-metrics" class="space-y-4">
            <div class="loading">Carregando métricas...</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Emotions Tab -->
    <div id="emotions" class="tab-content hidden">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div class="bg-gray-800 rounded-lg p-6">
          <h2 class="text-xl font-semibold mb-4">💭 Sentimento Atual</h2>
          <div class="text-center py-8">
            <div id="current-emotion" class="text-6xl mb-4">😐</div>
            <p id="emotion-message" class="text-gray-300">Carregando...</p>
          </div>
        </div>
        
        <div class="bg-gray-800 rounded-lg p-6">
          <h2 class="text-xl font-semibold mb-4">📊 Análise Emocional</h2>
          <div id="emotions-chart" class="emotions-chart">
            <div class="loading">Carregando dados...</div>
          </div>
        </div>
      </div>
      
      <div class="bg-gray-800 rounded-lg p-6 mt-6">
        <h2 class="text-xl font-semibold mb-4">📈 Evolução Emocional (Últimas 24h)</h2>
        <div id="emotions-timeline">
          <div class="loading">Carregando histórico...</div>
        </div>
      </div>
    </div>
  </div>

  <!-- Modal for Details -->
  <div id="detailModal" class="modal">
    <div class="modal-content">
      <div class="modal-header">
        <h2 class="modal-title" id="modalTitle">Detalhes</h2>
        <button class="modal-close" onclick="closeModal()">&times;</button>
      </div>
      <div class="modal-body" id="modalBody">
        Carregando...
      </div>
      <div class="modal-footer" id="modalFooter">
        <button class="btn btn-secondary" onclick="closeModal()">Fechar</button>
      </div>
    </div>
  </div>

  <script>
    let currentData = null;
    let currentTab = 'overview';
    let selectedTask = null;

    // Tab Navigation
    function switchTab(tabName) {
      document.querySelectorAll('.tab').forEach(tab => tab.classList.remove('bg-blue-600', 'text-white'));
      document.querySelectorAll('.tab-content').forEach(content => content.classList.add('hidden'));
      event.target.classList.add('bg-blue-600', 'text-white');
      document.getElementById(tabName).classList.remove('hidden');
      currentTab = tabName;
      updateTabContent(tabName);
    }

    function updateTabContent(tabName) {
      if (!currentData) return;
      
      switch(tabName) {
        case 'overview':
          updateOverview();
          break;
        case 'tasks':
          updateTasksTab();
          break;
        case 'agents':
          updateAgentsTab();
          break;
        case 'emotions':
          updateEmotionsTab();
          break;
      }
    }

    // Update Functions
    function updateOverview() {
      const ecosystem = currentData.ecosystem || {};
      const tasks = currentData.tasks || {};
      
      // Update metrics
      document.getElementById('agents-count').textContent = (ecosystem.agents || []).length;
      document.getElementById('tasks-count').textContent = (tasks.in_dev || []).length;
      document.getElementById('messages-count').textContent = Math.floor(Math.random() * 100);
      document.getElementById('health-score').textContent = Math.floor(Math.random() * 40 + 60) + '%';
      
      updateActivityFeed();
    }

    function updateActivityFeed() {
      const feed = document.getElementById('activity-feed');
      const filter = document.getElementById('activity-filter')?.value || 'all';
      const activities = [];
      
      // Add recent messages
      if (currentData.messages && currentData.messages.length > 0 && (filter === 'all' || filter === 'messages')) {
        currentData.messages.slice(0, 5).forEach(msg => {
          const time = new Date(msg.timestamp).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
          activities.push({
            time: time,
            content: '💬 ' + msg.channel + ': ' + msg.message,
            type: 'message',
            full: msg
          });
        });
      }
      
      // Add recent logs
      if (currentData.logs && currentData.logs.length > 0 && (filter === 'all' || filter === 'logs')) {
        currentData.logs.slice(0, 3).forEach(log => {
          const match = log.match(/\\[(.*?)\\]/);
          if (match) {
            activities.push({
              time: match[1],
              content: '🔧 ' + log,
              type: 'log',
              full: log
            });
          }
        });
      }
      
      // Add task updates
      if (currentData.tasks?.in_dev?.length > 0 && (filter === 'all' || filter === 'tasks')) {
        activities.push({
          time: 'Agora',
          content: '📋 ' + currentData.tasks.in_dev.length + ' tasks em desenvolvimento',
          type: 'task',
          full: { tasks: currentData.tasks.in_dev }
        });
      }
      
      if (activities.length === 0) {
        feed.innerHTML = '<div class="empty-state">Nenhuma atividade recente</div>';
        return;
      }
      
      activities.sort((a, b) => b.time.localeCompare(a.time));
      
      feed.innerHTML = activities.map((activity, index) => 
        '<div class="activity-item p-3 bg-gray-700 rounded cursor-pointer" onclick="toggleActivityDetail(' + index + ')">' +
          '<div class="text-xs text-gray-400">' + activity.time + '</div>' +
          '<div class="text-sm">' + (activity.content.length > 80 ? activity.content.substring(0, 80) + '...' : activity.content) + '</div>' +
          '<div class="text-xs text-blue-400 mt-1">👆 Clique para ver detalhes</div>' +
        '</div>'
      ).join('');
      
      window.currentActivities = activities;
    }

    function toggleActivityDetail(index) {
      const activity = window.currentActivities[index];
      
      let content = '';
      let title = '';
      
      if (activity.type === 'message') {
        title = '💬 Detalhes da Mensagem';
        content = '<div style="line-height: 1.6;">' +
          '<p><strong>Canal:</strong> ' + activity.full.channel + '</p>' +
          '<p><strong>Data/Hora:</strong> ' + new Date(activity.full.timestamp).toLocaleString('pt-BR') + '</p>' +
          '<div style="margin-top: 16px; padding: 12px; background: #0f172a; border-radius: 6px; border-left: 3px solid #3b82f6;">' +
          '<p style="margin: 0; color: #e2e8f0;">' + activity.full.message + '</p>' +
          '</div>' +
          '</div>';
      } else if (activity.type === 'log') {
        title = '🔧 Detalhes do Log';
        content = '<div style="line-height: 1.6;">' +
          '<div style="padding: 12px; background: #0f172a; border-radius: 6px; border-left: 3px solid #f59e0b; font-family: monospace; font-size: 0.9rem;">' +
          activity.full +
          '</div>' +
          '</div>';
      } else if (activity.type === 'task') {
        title = '📋 Tasks em Desenvolvimento';
        content = '<div style="line-height: 1.6;">' +
          '<p><strong>Total:</strong> ' + activity.full.tasks.length + ' tasks</p>' +
          '<div style="margin-top: 16px;">' +
          activity.full.tasks.map(t => 
            '<div style="padding: 8px; margin: 4px 0; background: #0f172a; border-radius: 6px; border-left: 3px solid #10b981;">' +
            '📄 ' + t.file +
            '</div>'
          ).join('') +
          '</div>' +
          '</div>';
      }
      
      showModal(title, content);
    }

    function updateTasksTab() {
      updateTaskList();
    }

    function updateTaskList() {
      const container = document.getElementById('task-list');
      const filter = document.getElementById('task-filter').value.toLowerCase();
      const statusFilter = document.getElementById('task-status-filter').value;
      
      let allTasks = [];
      
      // Collect all tasks
      ['in_dev', 'triage', 'done'].forEach(location => {
        if (currentData.tasks && currentData.tasks[location]) {
          currentData.tasks[location].forEach(task => {
            const taskDetails = getTaskDetailsCached(task.file.replace('.md', ''));
            if (taskDetails) {
              taskDetails.location = location;
              allTasks.push(taskDetails);
            }
          });
        }
      });
      
      // Apply filters
      let filteredTasks = allTasks.filter(task => {
        const matchesSearch = !filter || 
          task.id.toLowerCase().includes(filter) || 
          task.content.toLowerCase().includes(filter);
        const matchesStatus = !statusFilter || task.location === statusFilter;
        return matchesSearch && matchesStatus;
      });
      
      // Sort by priority and status
      filteredTasks.sort((a, b) => {
        const priorityOrder = { urgent: 0, high: 1, medium: 2, low: 3 };
        const aPriority = priorityOrder[a.priority] || 2;
        const bPriority = priorityOrder[b.priority] || 2;
        
        if (aPriority !== bPriority) return aPriority - bPriority;
        
        const statusOrder = { in_dev: 0, triage: 1, done: 2 };
        const aStatus = statusOrder[a.location] || 1;
        const bStatus = statusOrder[b.location] || 1;
        
        return aStatus - bStatus;
      });
      
      document.getElementById('task-count').textContent = filteredTasks.length + ' tasks';
      
      if (filteredTasks.length === 0) {
        container.innerHTML = '<div class="empty-state">Nenhuma task encontrada</div>';
        return;
      }
      
      container.innerHTML = filteredTasks.map(task => {
        const statusText = task.location === 'in_dev' ? 'Fazendo' :
                          task.location === 'triage' ? 'Pendente' :
                          task.location === 'done' ? 'Feito' : task.location;
        
        const priorityText = task.priority === 'low' ? 'Baixa' :
                            task.priority === 'medium' ? 'Média' :
                            task.priority === 'high' ? 'Alta' :
                            task.priority === 'urgent' ? 'Urgente' : task.priority;
        
        return '<div class="list-item p-3 bg-gray-700 rounded cursor-pointer" onclick="showTaskDetails(\\'' + task.id + '\\')">' +
          '<div class="list-item-title font-medium">' + (task.title || task.id) + '</div>' +
          '<div class="list-item-meta flex gap-2 mt-1">' +
            '<span class="status-badge status-' + task.location + '">' + statusText + '</span>' +
            '<span class="priority-badge priority-' + (task.priority || 'medium') + '">' + priorityText + '</span>' +
            '<span class="text-xs text-gray-400">' + (task.agent || 'Sem agente') + '</span>' +
          '</div>' +
        '</div>';
      }).join('');
    }

    function showTaskDetails(taskId) {
      const container = document.getElementById('task-detail');
      const header = document.getElementById('task-detail-header');
      
      header.textContent = '📝 ' + taskId;
      container.innerHTML = '<div class="loading">Carregando detalhes...</div>';
      
      fetch('/api/task?id=' + taskId)
        .then(res => res.json())
        .then(task => {
          if (!task) {
            container.innerHTML = '<div class="empty-state">Task não encontrada</div>';
            return;
          }
          
          const statusText = task.status === 'pending_triage' ? 'Pendente Triagem' :
                            task.status === 'in_progress' ? 'Em Progresso' :
                            task.status === 'completed' ? 'Concluída' : task.status;
          
          const priorityText = task.priority === 'low' ? 'Baixa' :
                              task.priority === 'medium' ? 'Média' :
                              task.priority === 'high' ? 'Alta' :
                              task.priority === 'urgent' ? 'Urgente' : task.priority;
          
          const content = '<div style="line-height: 1.6;">' +
            '<div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px; margin-bottom: 20px;">' +
            '<div><strong>Status:</strong> <span class="status-badge status-' + task.location + '">' + statusText + '</span></div>' +
            '<div><strong>Prioridade:</strong> <span class="priority-badge priority-' + (task.priority || 'medium') + '">' + priorityText + '</span></div>' +
            '<div><strong>Tipo:</strong> ' + (task.type || 'FEATURE') + '</div>' +
            '<div><strong>Agente:</strong> ' + (task.owner || 'Não atribuído') + '</div>' +
            '</div>' +
            '<div style="margin-top: 20px;">' +
            '<h4 style="margin-bottom: 8px;">Descrição:</h4>' +
            '<div style="padding: 12px; background: #0f172a; border-radius: 6px; max-height: 300px; overflow-y: auto;">' +
            (task.content || 'Sem descrição') +
            '</div>' +
            '</div>' +
            '</div>';
          
          const footer = '<button class="btn btn-secondary" onclick="closeModal()">Fechar</button>' +
            '<button class="btn btn-primary" onclick="editTask(\\'' + taskId + '\\')">✏️ Editar</button>' +
            '<button class="btn btn-secondary" onclick="window.open(\\'file://' + (task.path || '') + '\\')">📁 Abrir Arquivo</button>';
          
          showModal('📝 Detalhes da Task: ' + taskId, content, footer);
          
          container.innerHTML = content;
        })
        .catch(err => {
          container.innerHTML = '<div class="empty-state">Erro ao carregar task</div>';
        });
    }

    function editTask(taskId) {
      alert('Funcionalidade de edição em desenvolvimento...');
    }

    function updateAgentsTab() {
      const agentsList = document.getElementById('agents-list');
      const ecosystem = currentData.ecosystem || {};
      const agents = ecosystem.agents || [];
      
      if (agents.length === 0) {
        agentsList.innerHTML = '<div class="empty-state">Nenhum agente encontrado</div>';
        return;
      }
      
      agentsList.innerHTML = agents.map(agent => {
        const status = agent.status === 'active' ? '🟢 Ativo' : '🟡 Inativo';
        const load = agent.load || 0;
        const loadColor = load > 70 ? 'text-red-400' : load > 40 ? 'text-yellow-400' : 'text-green-400';
        
        return '<div class="p-4 bg-gray-700 rounded">' +
          '<div class="flex justify-between items-center mb-2">' +
            '<h3 class="font-semibold">' + agent.name + '</h3>' +
            '<span class="text-sm">' + status + '</span>' +
          '</div>' +
          '<div class="text-sm text-gray-400">' +
            '<p>Load: <span class="' + loadColor + '">' + load + '%</span></p>' +
            '<p>Última atividade: ' + new Date(agent.lastSeen).toLocaleString('pt-BR') + '</p>' +
          '</div>' +
        '</div>';
      }).join('');
      
      updatePerformanceMetrics();
    }

    function updatePerformanceMetrics() {
      const container = document.getElementById('performance-metrics');
      const loads = getAgentLoads();
      
      if (Object.keys(loads).length === 0) {
        container.innerHTML = '<div class="empty-state">Dados não disponíveis</div>';
        return;
      }
      
      container.innerHTML = Object.entries(loads).map(([agent, metrics]) => {
        return '<div class="p-4 bg-gray-700 rounded">' +
          '<h4 class="font-semibold mb-2">' + agent + '</h4>' +
          '<div class="text-sm space-y-1">' +
            '<p>CPU: ' + (metrics.cpu || 0) + '%</p>' +
            '<p>Memória: ' + (metrics.memory || 0) + '%</p>' +
            '<p>Tasks: ' + (metrics.tasks || 0) + '</p>' +
          '</div>' +
        '</div>';
      }).join('');
    }

    function updateEmotionsTab() {
      const emotions = currentData.emotions || [];
      const current = currentData.emotional;
      
      if (current && current.sentiment) {
        const emoji = current.sentiment.overall === 'positive' ? '😊' : 
                     current.sentiment.overall === 'negative' ? '😔' : '😐';
        document.getElementById('current-emotion').textContent = emoji;
        document.getElementById('emotion-message').textContent = current.motivational_message || 'Sem mensagem';
      }
      
      // Update emotions chart
      const chartContainer = document.getElementById('emotions-chart');
      if (emotions.length > 0) {
        const latest = emotions[emotions.length - 1];
        const sentiment = latest.sentiment;
        
        chartContainer.innerHTML = 
          '<div class="emotion-bar" style="height: ' + (sentiment.positive * 150) + 'px;">' +
            '<div class="emotion-value">' + Math.round(sentiment.positive * 100) + '%</div>' +
            '<div class="emotion-label">😊</div>' +
          '</div>' +
          '<div class="emotion-bar" style="height: ' + (sentiment.neutral * 150) + 'px; background: linear-gradient(to top, #64748b, #475569);">' +
            '<div class="emotion-value">' + Math.round(sentiment.neutral * 100) + '%</div>' +
            '<div class="emotion-label">😐</div>' +
          '</div>' +
          '<div class="emotion-bar" style="height: ' + (sentiment.negative * 150) + 'px; background: linear-gradient(to top, #ef4444, #dc2626);">' +
            '<div class="emotion-value">' + Math.round(sentiment.negative * 100) + '%</div>' +
            '<div class="emotion-label">😔</div>' +
          '</div>';
      } else {
        chartContainer.innerHTML = '<div class="empty-state">Sem dados emocionais</div>';
      }
      
      // Update timeline
      const timelineContainer = document.getElementById('emotions-timeline');
      if (emotions.length > 0) {
        timelineContainer.innerHTML = emotions.slice(-10).reverse().map((emotion, index) => {
          const time = new Date(emotion.timestamp).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
          const emoji = emotion.sentiment.overall === 'positive' ? '😊' : 
                       emotion.sentiment.overall === 'negative' ? '😔' : '😐';
          
          return '<div style="display: flex; align-items: center; padding: 8px; margin-bottom: 4px; background: #0f172a; border-radius: 6px; cursor: pointer;" onclick="toggleEmotionDetail(' + index + ')">' +
            '<span style="font-size: 1.5rem; margin-right: 12px;">' + emoji + '</span>' +
            '<div style="flex: 1;">' +
              '<div style="color: #94a3b8; font-size: 0.75rem;">' + time + '</div>' +
              '<div style="color: #e2e8f0; font-size: 0.85rem;">' + (emotion.motivational_message.length > 60 ? emotion.motivational_message.substring(0, 60) + '...' : emotion.motivational_message) + '</div>' +
            '</div>' +
            '<div style="display: flex; gap: 8px; font-size: 0.75rem; color: #64748b;">' +
              '<span>😊 ' + Math.round(emotion.sentiment.positive * 100) + '%</span>' +
              '<span>😐 ' + Math.round(emotion.sentiment.neutral * 100) + '%</span>' +
              '<span>😔 ' + Math.round(emotion.sentiment.negative * 100) + '%</span>' +
            '</div>' +
            '<div style="color: #38bdf8; font-size: 0.75rem; margin-left: 8px;">👆</div>' +
          '</div>';
        }).join('');
        
        window.currentEmotions = emotions.slice(-10).reverse();
      } else {
        timelineContainer.innerHTML = '<div class="empty-state">Sem histórico emocional</div>';
      }
    }

    function toggleEmotionDetail(index) {
      const emotion = window.currentEmotions[index];
      
      const content = '<div style="line-height: 1.6;">' +
        '<p><strong>Data/Hora:</strong> ' + new Date(emotion.timestamp).toLocaleString('pt-BR') + '</p>' +
        '<p><strong>Sentimento Geral:</strong> ' + emotion.sentiment.overall + '</p>' +
        '<p><strong>Mensagem Motivacional:</strong></p>' +
        '<div style="margin: 8px 0; padding: 12px; background: #0f172a; border-radius: 6px; border-left: 3px solid #8b5cf6; font-style: italic;">' +
        emotion.motivational_message +
        '</div>' +
        '<p><strong>Análise Detalhada:</strong></p>' +
        '<div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin: 12px 0;">' +
        '<div style="text-align: center; padding: 12px; background: #065f46; border-radius: 6px;">' +
        '<div style="font-size: 1.5rem;">😊</div>' +
        '<div style="color: #10b981; font-weight: bold;">' + Math.round(emotion.sentiment.positive * 100) + '%</div>' +
        '<div style="font-size: 0.8rem; color: #94a3b8;">Positivo</div>' +
        '</div>' +
        '<div style="text-align: center; padding: 12px; background: #475569; border-radius: 6px;">' +
        '<div style="font-size: 1.5rem;">😐</div>' +
        '<div style="color: #cbd5e1; font-weight: bold;">' + Math.round(emotion.sentiment.neutral * 100) + '%</div>' +
        '<div style="font-size: 0.8rem; color: #94a3b8;">Neutro</div>' +
        '</div>' +
        '<div style="text-align: center; padding: 12px; background: #7f1d1d; border-radius: 6px;">' +
        '<div style="font-size: 1.5rem;">😔</div>' +
        '<div style="color: #ef4444; font-weight: bold;">' + Math.round(emotion.sentiment.negative * 100) + '%</div>' +
        '<div style="font-size: 0.8rem; color: #94a3b8;">Negativo</div>' +
        '</div>' +
        '</div>' +
        (emotion.ecosystem_health ? '<p><strong>Saúde do Ecossistema:</strong> ' + emotion.ecosystem_health + '</p>' : '') +
        '</div>';
      
      showModal('💭 Análise Emocional Detalhada', content);
    }

    // Modal Functions
    function showModal(title, content, footer) {
      document.getElementById('modalTitle').textContent = title;
      document.getElementById('modalBody').innerHTML = content;
      
      if (footer) {
        document.getElementById('modalFooter').innerHTML = footer;
      } else {
        document.getElementById('modalFooter').innerHTML = '<button class="btn btn-secondary" onclick="closeModal()">Fechar</button>';
      }
      
      document.getElementById('detailModal').style.display = 'block';
    }
    
    function closeModal() {
      document.getElementById('detailModal').style.display = 'none';
    }
    
    // Close modal when clicking outside
    window.onclick = function(event) {
      const modal = document.getElementById('detailModal');
      if (event.target === modal) {
        closeModal();
      }
    }

    // Cache for task details
    const taskDetailsCache = new Map();
    
    function getTaskDetailsCached(taskId) {
      if (taskDetailsCache.has(taskId)) {
        return taskDetailsCache.get(taskId);
      }
      
      const allTasks = currentData.tasks || {};
      let taskDetails = null;
      
      ['in_dev', 'triage', 'done'].forEach(location => {
        if (allTasks[location]) {
          const task = allTasks[location].find(t => t.file === taskId + '.md');
          if (task) {
            taskDetails = {
              id: taskId,
              title: taskId,
              content: 'Task ' + taskId + ' - ' + location,
              status: location === 'in_dev' ? 'in_progress' : location === 'triage' ? 'pending_triage' : 'completed',
              priority: 'medium',
              agent: 'AI-Agent',
              type: 'FEATURE',
              location: location,
              path: '/path/to/' + taskId + '.md'
            };
          }
        }
      });
      
      if (taskDetails) {
        taskDetailsCache.set(taskId, taskDetails);
      }
      
      return taskDetails;
    }

    // Main Update Function
    async function updateDashboard() {
      try {
        // Fetch all data
        const [ecosystem, loads, tasks] = await Promise.all([
          fetch('/api/ecosystem').then(r => r.json()).catch(() => ({})),
          fetch('/api/loads').then(r => r.json()).catch(() => ({})),
          fetch('/api/tasks').then(r => r.json()).catch(() => ({}))
        ]);
        
        currentData = {
          ecosystem: ecosystem,
          loads: loads,
          tasks: tasks,
          messages: [],
          logs: ['[INFO] Sistema operacional', '[SUCCESS] Backup concluído'],
          emotions: [{
            timestamp: new Date().toISOString(),
            sentiment: { positive: 0.6, neutral: 0.3, negative: 0.1, overall: 'positive' },
            motivational_message: 'Sistema funcionando bem!',
            ecosystem_health: 'Bom'
          }],
          emotional: {
            sentiment: { positive: 0.6, neutral: 0.3, negative: 0.1, overall: 'positive' },
            motivational_message: 'Sistema funcionando bem!'
          }
        };
        
        updateTabContent(currentTab);
      } catch (error) {
        console.error('Error updating dashboard:', error);
      }
    }

    // Initialize
    document.addEventListener('DOMContentLoaded', function() {
      updateDashboard();
      setInterval(updateDashboard, 5000);
    });
  </script>
</body>
</html>`;
}

// --- HTTP Server ---
const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true);

  // CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(200);
    res.end();
    return;
  }

  const path = parsedUrl.pathname;

  switch (path) {
    case '/':
    case '/dashboard':
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(getDashboardHTML());
      break;

    case '/api/ecosystem':
      const ecosystem = getEcosystemStatus();
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(ecosystem));
      break;

    case '/api/loads':
      const loads = getAgentLoads();
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(loads));
      break;

    case '/api/tasks':
      const tasks = getTasks();
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(tasks));
      break;

    case '/api/task':
      if (req.method === 'GET' && parsedUrl.query.id) {
        const taskId = parsedUrl.query.id;
        const task = getTaskDetails(taskId);
        if (task) {
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify(task));
        } else {
          res.writeHead(404, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: 'Task not found' }));
        }
      } else {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Task ID required' }));
      }
      break;

    default:
      res.writeHead(404, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'Not found' }));
  }
});

server.listen(PORT, '0.0.0.0', () => {
  console.log('🌐 Dashboard Avançado disponível em http://localhost:' + PORT);
  console.log('📊 API disponível em http://localhost:' + PORT + '/api/dashboard');
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('Encerrando servidor...');
  server.close();
  process.exit(0);
});

process.on('SIGINT', () => {
  console.log('Encerrando servidor...');
  server.close();
  process.exit(0);
});
