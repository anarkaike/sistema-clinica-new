#!/usr/bin/env node

/**
 * Dashboard Server - Monitoramento web do ecossistema de automação
 * 
 * Servidor Express leve que serve o dashboard e fornece API REST
 * para dados em tempo real do ecossistema.
 */

const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');

const PORT = process.env.DASHBOARD_PORT || 3456;
const ECOSYSTEM_DIR = path.join(__dirname, '../.ai-workspace/ecosystem');
const TASKS_DIR = path.join(__dirname, '../.ai-doc/data/tasks');

// --- API Handlers ---

function getEcosystemStatus() {
  const statusFile = path.join(ECOSYSTEM_DIR, 'status.json');
  if (fs.existsSync(statusFile)) {
    try { return JSON.parse(fs.readFileSync(statusFile, 'utf8')); } catch (e) { /* ignore */ }
  }
  return { status: 'unknown', timestamp: new Date().toISOString(), components: 0 };
}

function getAgentLoads() {
  const agentsFile = path.join(ECOSYSTEM_DIR, 'agents.yaml');
  const defaultAgents = {
    'AI-NEXUS': { role: 'PM Gateway', capacity: 10, current_load: 0 },
    'AI-PHOENIX': { role: 'Fullstack Architect', capacity: 3, current_load: 0 },
    'AI-NEBULOSA': { role: 'QA/Debug', capacity: 2, current_load: 0 },
    'AI-LEIPZIG': { role: 'i18n/Docs', capacity: 2, current_load: 0 },
    'AI-LIRA': { role: 'Integration', capacity: 2, current_load: 0 },
    'AI-SENTINEL': { role: 'Security/DevOps', capacity: 2, current_load: 0 },
    'AI-HEALER': { role: 'Database/Perf', capacity: 2, current_load: 0 },
    'AI-SPARK': { role: 'UX/Frontend', capacity: 2, current_load: 0 }
  };

  if (fs.existsSync(agentsFile)) {
    try {
      const yaml = require('js-yaml');
      const config = yaml.load(fs.readFileSync(agentsFile, 'utf8'));
      if (config && config.agents) {
        for (const [name, data] of Object.entries(config.agents)) {
          if (defaultAgents[name]) {
            defaultAgents[name].current_load = data.current_load || 0;
          }
        }
      }
    } catch (e) { /* ignore */ }
  }

  return defaultAgents;
}

function getTaskQueue() {
  const queueFile = path.join(ECOSYSTEM_DIR, 'task-queue.json');
  if (fs.existsSync(queueFile)) {
    try { return JSON.parse(fs.readFileSync(queueFile, 'utf8')); } catch (e) { /* ignore */ }
  }
  return [];
}

function getAssignments() {
  const file = path.join(ECOSYSTEM_DIR, 'assignments.json');
  if (fs.existsSync(file)) {
    try { return JSON.parse(fs.readFileSync(file, 'utf8')); } catch (e) { /* ignore */ }
  }
  return [];
}

function getEmotions() {
  const file = path.join(ECOSYSTEM_DIR, 'emotions.json');
  if (fs.existsSync(file)) {
    try { return JSON.parse(fs.readFileSync(file, 'utf8')); } catch (e) { /* ignore */ }
  }
  return [];
}

function getConversations() {
  const file = path.join(ECOSYSTEM_DIR, 'conversations.json');
  if (fs.existsSync(file)) {
    try { return JSON.parse(fs.readFileSync(file, 'utf8')); } catch (e) { /* ignore */ }
  }
  return {};
}

function getApprovalQueue() {
  const file = path.join(ECOSYSTEM_DIR, 'approval-queue.json');
  if (fs.existsSync(file)) {
    try { return JSON.parse(fs.readFileSync(file, 'utf8')); } catch (e) { /* ignore */ }
  }
  return [];
}

function getLocalTasks() {
  const inDevDir = path.join(TASKS_DIR, '33--in-dev');
  const doneDir = path.join(TASKS_DIR, '77--done');
  const tasks = { in_dev: [], done: [] };

  if (fs.existsSync(inDevDir)) {
    tasks.in_dev = fs.readdirSync(inDevDir).filter(f => f.endsWith('.md')).map(f => ({
      file: f,
      agent: f.split('--')[0] || 'unassigned'
    }));
  }
  if (fs.existsSync(doneDir)) {
    tasks.done = fs.readdirSync(doneDir).filter(f => f.endsWith('.md')).map(f => ({
      file: f,
      agent: f.split('--')[0] || 'unassigned'
    }));
  }

  return tasks;
}

function getMessageLog() {
  const file = path.join(ECOSYSTEM_DIR, 'message-log.json');
  if (fs.existsSync(file)) {
    try {
      const log = JSON.parse(fs.readFileSync(file, 'utf8'));
      return log.slice(-20); // últimas 20
    } catch (e) { /* ignore */ }
  }
  return [];
}

function getDashboardData() {
  const status = getEcosystemStatus();
  const agents = getAgentLoads();
  const queue = getTaskQueue();
  const assignments = getAssignments();
  const emotions = getEmotions();
  const conversations = getConversations();
  const approvalQueue = getApprovalQueue();
  const localTasks = getLocalTasks();
  const messages = getMessageLog();

  const lastEmotion = emotions.length > 0 ? emotions[emotions.length - 1] : null;

  return {
    ecosystem: status,
    agents,
    queue: { total: queue.length, pending: queue.filter(t => t.status === 'queued_for_triage').length, assigned: queue.filter(t => t.status === 'assigned').length },
    assignments: { total: assignments.length, recent: assignments.slice(-5) },
    emotional: { current: lastEmotion, history_count: emotions.length },
    conversations: { total: Object.keys(conversations).length, active: Object.values(conversations).filter(c => c.status === 'active').length },
    approvals: { total: approvalQueue.length, pending: approvalQueue.filter(t => t.status === 'awaiting_approval').length, approved: approvalQueue.filter(t => t.status === 'approved').length },
    tasks: localTasks,
    messages: messages.slice(-10),
    timestamp: new Date().toISOString()
  };
}

// --- HTML Dashboard ---

function getDashboardHTML() {
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>🌐 Ecossistema AI - Dashboard Interativo</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #0f172a; color: #e2e8f0; min-height: 100vh; }
    .header { background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%); padding: 20px 32px; border-bottom: 1px solid #334155; display: flex; justify-content: space-between; align-items: center; }
    .header h1 { font-size: 1.5rem; font-weight: 700; }
    .header h1 span { color: #38bdf8; }
    .status-badge { padding: 6px 16px; border-radius: 20px; font-size: 0.8rem; font-weight: 600; }
    .status-running { background: #065f46; color: #6ee7b7; }
    .status-stopped { background: #7f1d1d; color: #fca5a5; }
    .status-unknown { background: #78350f; color: #fde68a; }
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 20px; padding: 24px 32px; }
    .card { background: #1e293b; border-radius: 12px; padding: 20px; border: 1px solid #334155; transition: border-color 0.2s; }
    .card:hover { border-color: #38bdf8; }
    .card h2 { font-size: 1rem; font-weight: 600; margin-bottom: 16px; color: #94a3b8; display: flex; align-items: center; gap: 8px; }
    .card h2 .emoji { font-size: 1.2rem; }
    .metric { display: flex; justify-content: space-between; align-items: center; padding: 8px 0; border-bottom: 1px solid #334155; }
    .metric:last-child { border-bottom: none; }
    .metric-label { color: #94a3b8; font-size: 0.85rem; }
    .metric-value { font-weight: 700; font-size: 1.1rem; }
    .metric-value.green { color: #6ee7b7; }
    .metric-value.blue { color: #38bdf8; }
    .metric-value.yellow { color: #fde68a; }
    .metric-value.red { color: #fca5a5; }
    .metric-value.purple { color: #c4b5fd; }
    .agent-row { display: flex; justify-content: space-between; align-items: center; padding: 10px 12px; margin-bottom: 6px; background: #0f172a; border-radius: 8px; }
    .agent-name { font-weight: 600; font-size: 0.9rem; }
    .agent-role { color: #64748b; font-size: 0.75rem; }
    .agent-load { display: flex; gap: 4px; align-items: center; }
    .load-bar { width: 60px; height: 8px; background: #334155; border-radius: 4px; overflow: hidden; }
    .load-fill { height: 100%; border-radius: 4px; transition: width 0.5s; }
    .load-low { background: #6ee7b7; }
    .load-medium { background: #fde68a; }
    .load-high { background: #fca5a5; }
    .task-item { padding: 8px 12px; margin-bottom: 4px; background: #0f172a; border-radius: 6px; font-size: 0.8rem; display: flex; justify-content: space-between; }
    .task-agent { color: #38bdf8; font-weight: 600; }
    .task-file { color: #94a3b8; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; max-width: 200px; }
    .emotion-indicator { text-align: center; padding: 16px; }
    .emotion-emoji { font-size: 3rem; }
    .emotion-label { margin-top: 8px; font-size: 0.9rem; color: #94a3b8; }
    .message-item { padding: 8px 12px; margin-bottom: 4px; background: #0f172a; border-radius: 6px; font-size: 0.75rem; }
    .message-time { color: #64748b; }
    .message-channel { color: #38bdf8; font-weight: 600; text-transform: uppercase; font-size: 0.65rem; }
    .refresh-info { text-align: center; padding: 12px; color: #475569; font-size: 0.75rem; }
    .wide { grid-column: span 2; }
    /* Navegação por Abas */
    .tabs { display: flex; background: #1e293b; border-bottom: 1px solid #334155; overflow-x: auto; }
    .tab { padding: 12px 24px; cursor: pointer; border-bottom: 2px solid transparent; color: #94a3b8; font-size: 0.9rem; font-weight: 500; transition: all 0.2s; white-space: nowrap; }
    .tab:hover { background: #334155; color: #e2e8f0; }
    .tab.active { border-bottom-color: #38bdf8; color: #38bdf8; background: #0f172a; }
    .tab-content { display: none; padding: 24px 32px; }
    .tab-content.active { display: block; }
    
    /* Modais */
    .modal { display: none; position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.8); z-index: 1000; overflow-y: auto; }
    .modal.active { display: flex; align-items: center; justify-content: center; }
    .modal-content { background: #1e293b; border-radius: 12px; padding: 24px; max-width: 90%; max-height: 90%; overflow-y: auto; border: 1px solid #334155; position: relative; }
    .modal-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; padding-bottom: 16px; border-bottom: 1px solid #334155; }
    .modal-title { font-size: 1.25rem; font-weight: 600; color: #f1f5f9; }
    .modal-close { background: none; border: none; color: #94a3b8; font-size: 1.5rem; cursor: pointer; padding: 4px; border-radius: 4px; transition: all 0.2s; }
    .modal-close:hover { background: #334155; color: #e2e8f0; }
    
    /* Cards clicáveis */
    .clickable { cursor: pointer; transition: all 0.2s; }
    .clickable:hover { transform: translateY(-2px); box-shadow: 0 4px 12px rgba(0,0,0,0.3); }
    
    /* Botões de ação */
    .btn { padding: 8px 16px; border-radius: 6px; font-size: 0.85rem; font-weight: 500; cursor: pointer; border: none; transition: all 0.2s; display: inline-flex; align-items: center; gap: 6px; }
    .btn-primary { background: #3b82f6; color: white; }
    .btn-primary:hover { background: #2563eb; }
    .btn-secondary { background: #64748b; color: white; }
    .btn-secondary:hover { background: #475569; }
    .btn-success { background: #10b981; color: white; }
    .btn-success:hover { background: #059669; }
    .btn-warning { background: #f59e0b; color: white; }
    .btn-warning:hover { background: #d97706; }
    .btn-danger { background: #ef4444; color: white; }
    .btn-danger:hover { background: #dc2626; }
    .btn-sm { padding: 4px 8px; font-size: 0.75rem; }
    
    /* Formulários */
    .form-group { margin-bottom: 16px; }
    .form-label { display: block; margin-bottom: 6px; font-size: 0.85rem; font-weight: 500; color: #cbd5e1; }
    .form-input, .form-select, .form-textarea { width: 100%; padding: 8px 12px; background: #0f172a; border: 1px solid #334155; border-radius: 6px; color: #e2e8f0; font-size: 0.9rem; }
    .form-input:focus, .form-select:focus, .form-textarea:focus { outline: none; border-color: #38bdf8; box-shadow: 0 0 0 2px rgba(56, 189, 248, 0.2); }
    .form-textarea { resize: vertical; min-height: 100px; }
    
    /* Conteúdo renderizado */
    .markdown-content { line-height: 1.6; }
    .markdown-content h1 { font-size: 1.5rem; font-weight: 700; margin: 20px 0 12px; color: #f1f5f9; }
    .markdown-content h2 { font-size: 1.25rem; font-weight: 600; margin: 16px 0 8px; color: #e2e8f0; }
    .markdown-content h3 { font-size: 1.1rem; font-weight: 600; margin: 12px 0 6px; color: #cbd5e1; }
    .markdown-content p { margin: 8px 0; }
    .markdown-content ul, .markdown-content ol { margin: 8px 0 8px 20px; }
    .markdown-content li { margin: 4px 0; }
    .markdown-content code { background: #334155; padding: 2px 6px; border-radius: 3px; font-size: 0.85rem; color: #38bdf8; }
    .markdown-content pre { background: #0f172a; padding: 12px; border-radius: 6px; overflow-x: auto; margin: 12px 0; border: 1px solid #334155; }
    .markdown-content blockquote { border-left: 3px solid #38bdf8; padding-left: 12px; margin: 12px 0; color: #94a3b8; }
    
    /* Loading */
    .loading { text-align: center; padding: 40px; color: #64748b; }
    .loading::after { content: ''; display: inline-block; width: 20px; height: 20px; border: 2px solid #334155; border-top-color: #38bdf8; border-radius: 50%; animation: spin 1s linear infinite; margin-left: 10px; }
    
    @keyframes spin { to { transform: rotate(360deg); } }
    
    @media (max-width: 768px) { 
      .grid { grid-template-columns: 1fr; padding: 16px; } 
      .wide { grid-column: span 1; } 
      .header { padding: 16px; }
      .modal-content { margin: 16px; max-width: calc(100% - 32px); }
      .tabs { padding: 0 16px; }
      .tab-content { padding: 16px; }
    }
  </style>
</head>
<body>
  <div class="header">
    <h1>🌐 <span>Ecossistema AI</span> — Dashboard Interativo</h1>
    <div id="status-badge" class="status-badge status-unknown">Carregando...</div>
  </div>

  <!-- Navegação por Abas -->
  <div class="tabs">
    <div class="tab active" onclick="switchTab('overview')">🏠 Visão Geral</div>
    <div class="tab" onclick="switchTab('tasks')">📋 Tasks</div>
    <div class="tab" onclick="switchTab('agents')">🤖 Agentes</div>
    <div class="tab" onclick="switchTab('conversations')">� Conversações</div>
    <div class="tab" onclick="switchTab('approvals')">✅ Aprovações</div>
    <div class="tab" onclick="switchTab('emotions')">💭 Emoções</div>
  </div>

  <!-- Conteúdo das Abas -->
  <div id="overview" class="tab-content active">
    <div class="grid">
      <div class="card wide">
        <h2>🏠 Status do Ecossistema</h2>
        <div id="ecosystem-status" class="loading">Carregando...</div>
      </div>
      <div class="card">
        <h2>📊 Métricas Rápidas</h2>
        <div id="metrics-status" class="loading">Carregando...</div>
      </div>
      <div class="card">
        <h2>🔥 Atividade Recente</h2>
        <div id="activity-status" class="loading">Carregando...</div>
      </div>
    </div>
  </div>

  <div id="tasks" class="tab-content">
    <div class="grid">
      <div class="card wide">
        <h2>⚙️ Tasks em Desenvolvimento</h2>
        <div id="tasks-status" class="loading">Carregando...</div>
      </div>
      <div class="card">
        <h2>📋 Fila de Tasks</h2>
        <div id="queue-status" class="loading">Carregando...</div>
      </div>
      <div class="card">
        <h2>✅ Concluídas</h2>
        <div id="done-status" class="loading">Carregando...</div>
      </div>
    </div>
  </div>

  <div id="agents" class="tab-content">
    <div class="grid">
      <div class="card wide">
        <h2>🤖 Status dos Agentes</h2>
        <div id="agents-status" class="loading">Carregando...</div>
      </div>
      <div class="card">
        <h2>📊 Carga de Trabalho</h2>
        <div id="workload-status" class="loading">Carregando...</div>
      </div>
    </div>
  </div>

  <div id="conversations" class="tab-content">
    <div class="grid">
      <div class="card wide">
        <h2>💬 Conversações Ativas</h2>
        <div id="conversations-status" class="loading">Carregando...</div>
      </div>
      <div class="card">
        <h2>📨 Mensagens Recentes</h2>
        <div id="messages-status" class="loading">Carregando...</div>
      </div>
    </div>
  </div>

  <div id="approvals" class="tab-content">
    <div class="grid">
      <div class="card wide">
        <h2>✅ Fila de Aprovações</h2>
        <div id="approvals-status" class="loading">Carregando...</div>
      </div>
    </div>
  </div>

  <div id="emotions" class="tab-content">
    <div class="grid">
      <div class="card wide">
        <h2>💭 Estado Emocional</h2>
        <div id="emotional-status" class="loading">Carregando...</div>
      </div>
      <div class="card">
        <h2>📈 Histórico Emocional</h2>
        <div id="emotional-history" class="loading">Carregando...</div>
      </div>
    </div>
  </div>

  <!-- Modais -->
  <div id="taskModal" class="modal">
    <div class="modal-content">
      <div class="modal-header">
        <h3 class="modal-title" id="taskModalTitle">Detalhes da Task</h3>
        <button class="modal-close" onclick="closeModal('taskModal')">&times;</button>
      </div>
      <div id="taskModalBody" class="loading">Carregando...</div>
    </div>
  </div>

  <div id="agentModal" class="modal">
    <div class="modal-content">
      <div class="modal-header">
        <h3 class="modal-title" id="agentModalTitle">Detalhes do Agente</h3>
        <button class="modal-close" onclick="closeModal('agentModal')">&times;</button>
      </div>
      <div id="agentModalBody" class="loading">Carregando...</div>
    </div>
  </div>

  <div id="conversationModal" class="modal">
    <div class="modal-content">
      <div class="modal-header">
        <h3 class="modal-title" id="conversationModalTitle">Detalhes da Conversação</h3>
        <button class="modal-close" onclick="closeModal('conversationModal')">&times;</button>
      </div>
      <div id="conversationModalBody" class="loading">Carregando...</div>
    </div>
  </div>

  <div class="refresh-info">
    🔄 Auto-refresh a cada 5s • Última atualização: <span id="last-update">--</span>
  </div>

  <script>
    // Estado global
    let currentData = null;
    let currentTab = 'overview';

    // Funções de navegação
    function switchTab(tabName) {
      // Remove active de todas as abas
      document.querySelectorAll('.tab').forEach(tab => tab.classList.remove('active'));
      document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
      
      // Adiciona active na aba selecionada
      event.target.classList.add('active');
      document.getElementById(tabName).classList.add('active');
      
      currentTab = tabName;
      updateTabContent(tabName);
    }

    function updateTabContent(tabName) {
      if (!currentData) return;
      
      switch(tabName) {
        case 'overview':
          updateOverviewTab();
          break;
        case 'tasks':
          updateTasksTab();
          break;
        case 'agents':
          updateAgentsTab();
          break;
        case 'conversations':
          updateConversationsTab();
          break;
        case 'approvals':
          updateApprovalsTab();
          break;
        case 'emotions':
          updateEmotionsTab();
          break;
      }
    }

    // Funções de modais
    function openModal(modalId) {
      document.getElementById(modalId).classList.add('active');
      document.body.style.overflow = 'hidden';
    }

    function closeModal(modalId) {
      document.getElementById(modalId).classList.remove('active');
      document.body.style.overflow = 'auto';
    }

    // Funções de detalhes
    async function showTaskDetails(taskId) {
      openModal('taskModal');
      document.getElementById('taskModalTitle').textContent = 'Task: ' + taskId;
      document.getElementById('taskModalBody').innerHTML = '<div class="loading">Carregando...</div>';
      
      try {
        const res = await fetch('/api/task?id=' + taskId);
        const task = await res.json();
        
        if (!task) {
          document.getElementById('taskModalBody').innerHTML = '<div class="status-error">❌ Task não encontrada</div>';
          return;
        }

        document.getElementById('taskModalBody').innerHTML = `
          <div class="task-details">
            <div class="form-group">
              <label class="form-label">Status:</label>
              <select class="form-select" id="taskStatus">
                <option value="pending_triage" ${task.status === 'pending_triage' ? 'selected' : ''}>Pendente Triagem</option>
                <option value="queued_for_triage" ${task.status === 'queued_for_triage' ? 'selected' : ''}>Na Fila</option>
                <option value="assigned" ${task.status === 'assigned' ? 'selected' : ''}>Atribuída</option>
                <option value="in_progress" ${task.status === 'in_progress' ? 'selected' : ''}>Em Progresso</option>
                <option value="review_needed" ${task.status === 'review_needed' ? 'selected' : ''}>Revisão Necessária</option>
                <option value="completed" ${task.status === 'completed' ? 'selected' : ''}>Concluída</option>
              </select>
            </div>
            
            <div class="form-group">
              <label class="form-label">Prioridade:</label>
              <select class="form-select" id="taskPriority">
                <option value="low" ${task.priority === 'low' ? 'selected' : ''}>Baixa</option>
                <option value="medium" ${task.priority === 'medium' ? 'selected' : ''}>Média</option>
                <option value="high" ${task.priority === 'high' ? 'selected' : ''}>Alta</option>
                <option value="urgent" ${task.priority === 'urgent' ? 'selected' : ''}>Urgente</option>
              </select>
            </div>
            
            <div class="form-group">
              <label class="form-label">Responsável:</label>
              <select class="form-select" id="taskOwner">
                <option value="unassigned" ${task.owner === 'unassigned' ? 'selected' : ''}>Não atribuído</option>
                <option value="AI-NEXUS" ${task.owner === 'AI-NEXUS' ? 'selected' : ''}>AI-NEXUS</option>
                <option value="AI-PHOENIX" ${task.owner === 'AI-PHOENIX' ? 'selected' : ''}>AI-PHOENIX</option>
                <option value="AI-NEBULOSA" ${task.owner === 'AI-NEBULOSA' ? 'selected' : ''}>AI-NEBULOSA</option>
                <option value="AI-LEIPZIG" ${task.owner === 'AI-LEIPZIG' ? 'selected' : ''}>AI-LEIPZIG</option>
                <option value="AI-LIRA" ${task.owner === 'AI-LIRA' ? 'selected' : ''}>AI-LIRA</option>
                <option value="AI-SENTINEL" ${task.owner === 'AI-SENTINEL' ? 'selected' : ''}>AI-SENTINEL</option>
                <option value="AI-HEALER" ${task.owner === 'AI-HEALER' ? 'selected' : ''}>AI-HEALER</option>
                <option value="AI-SPARK" ${task.owner === 'AI-SPARK' ? 'selected' : ''}>AI-SPARK</option>
              </select>
            </div>
            
            <div class="form-group">
              <label class="form-label">Conteúdo Completo:</label>
              <div class="markdown-content">${renderMarkdown(task.content)}</div>
            </div>
            
            <div class="form-group">
              <label class="form-label">Adicionar Nota:</label>
              <textarea class="form-textarea" id="taskNote" placeholder="Digite sua nota aqui..."></textarea>
            </div>
            
            <div style="display: flex; gap: 8px; flex-wrap: wrap;">
              <button class="btn btn-primary" onclick="saveTaskChanges('${taskId}')">💾 Salvar Alterações</button>
              <button class="btn btn-success" onclick="addTaskNote('${taskId}')">📝 Adicionar Nota</button>
              <button class="btn btn-secondary" onclick="window.open('file://${task.path}')">📁 Abrir Arquivo</button>
            </div>
          </div>
        `;
      } catch (e) {
        document.getElementById('taskModalBody').innerHTML = `<div class="status-error">❌ Erro: ${e.message}</div>`;
      }
    }

    async function showAgentDetails(agentName) {
      openModal('agentModal');
      document.getElementById('agentModalTitle').textContent = `Agente: ${agentName}`;
      document.getElementById('agentModalBody').innerHTML = '<div class="loading">Carregando...</div>';
      
      try {
        const res = await fetch(`/api/agent?name=${agentName}`);
        const agent = await res.json();
        
        if (!agent) {
          document.getElementById('agentModalBody').innerHTML = '<div class="status-error">❌ Agente não encontrado</div>';
          return;
        }

        document.getElementById('agentModalBody').innerHTML = `
          <div class="agent-details">
            <div class="form-group">
              <label class="form-label">Função:</label>
              <div>${agent.role}</div>
            </div>
            
            <div class="form-group">
              <label class="form-label">Capacidade:</label>
              <div>${agent.current_load}/${agent.capacity} (${agent.available_capacity} disponíveis)</div>
            </div>
            
            <div class="form-group">
              <label class="form-label">Performance:</label>
              <div>
                <div>Total: ${agent.performance.total_tasks}</div>
                <div>Em Progresso: ${agent.performance.in_progress}</div>
                <div>Pendentes: ${agent.performance.pending}</div>
                <div>Concluídas: ${agent.performance.completed_tasks}</div>
              </div>
            </div>
            
            <div class="form-group">
              <label class="form-label">Tasks do Agente:</label>
              <div>
                ${agent.tasks.length > 0 ? agent.tasks.map(task => `
                  <div class="clickable" onclick="showTaskDetails('${task.id}')" style="padding: 8px; margin: 4px 0; background: #0f172a; border-radius: 4px; cursor: pointer;">
                    <strong>${task.id}</strong><br>
                    <small>Status: ${task.status} | Prioridade: ${task.priority}</small>
                  </div>
                `).join('') : '<div class="status-message">✅ Nenhuma task atribuída</div>'}
              </div>
            </div>
          </div>
        `;
      } catch (e) {
        document.getElementById('agentModalBody').innerHTML = `<div class="status-error">❌ Erro: ${e.message}</div>`;
      }
    }

    async function showConversationDetails(convId) {
      openModal('conversationModal');
      document.getElementById('conversationModalTitle').textContent = `Conversação: ${convId}`;
      document.getElementById('conversationModalBody').innerHTML = '<div class="loading">Carregando...</div>';
      
      try {
        const res = await fetch(`/api/conversation?id=${convId}`);
        const conv = await res.json();
        
        if (!conv) {
          document.getElementById('conversationModalBody').innerHTML = '<div class="status-error">❌ Conversação não encontrada</div>';
          return;
        }

        document.getElementById('conversationModalBody').innerHTML = `
          <div class="conversation-details">
            <div class="form-group">
              <label class="form-label">Status:</label>
              <div>${conv.status}</div>
            </div>
            
            <div class="form-group">
              <label class="form-label">Participantes:</label>
              <div>${conv.participants ? conv.participants.join(', ') : 'N/A'}</div>
            </div>
            
            <div class="form-group">
              <label class="form-label">Criada em:</label>
              <div>${conv.created_at ? new Date(conv.created_at).toLocaleString('pt-BR') : 'N/A'}</div>
            </div>
            
            <div class="form-group">
              <label class="form-label">Mensagens:</label>
              <div>
                ${conv.messages && conv.messages.length > 0 ? conv.messages.map(msg => `
                  <div style="padding: 8px; margin: 4px 0; background: #0f172a; border-radius: 4px;">
                    <strong>${msg.sender || 'Unknown'}</strong> - <small>${msg.timestamp ? new Date(msg.timestamp).toLocaleTimeString('pt-BR') : ''}</small><br>
                    ${msg.content || msg.message || 'N/A'}
                  </div>
                `).join('') : '<div class="status-message">✅ Nenhuma mensagem</div>'}
              </div>
            </div>
          </div>
        `;
      } catch (e) {
        document.getElementById('conversationModalBody').innerHTML = `<div class="status-error">❌ Erro: ${e.message}</div>`;
      }
    }

    // Funções de ações
    async function saveTaskChanges(taskId) {
      const status = document.getElementById('taskStatus').value;
      const priority = document.getElementById('taskPriority').value;
      const owner = document.getElementById('taskOwner').value;
      
      try {
        const res = await fetch('/api/task-action', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ taskId, action: 'update_status', value: status })
        });
        
        const result = await res.json();
        if (result.success) {
          // Atualiza prioridade
          await fetch('/api/task-action', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ taskId, action: 'update_priority', value: priority })
          });
          
          // Atualiza owner
          await fetch('/api/task-action', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ taskId, action: 'assign_agent', value: owner })
          });
          
          alert('✅ Task atualizada com sucesso!');
          updateDashboard();
        } else {
          alert('❌ Erro ao atualizar task: ' + result.error);
        }
      } catch (e) {
        alert('❌ Erro: ' + e.message);
      }
    }

    async function addTaskNote(taskId) {
      const note = document.getElementById('taskNote').value;
      if (!note.trim()) {
        alert('⚠️ Digite uma nota antes de salvar.');
        return;
      }
      
      try {
        const res = await fetch('/api/task-action', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ taskId, action: 'add_note', value: note })
        });
        
        const result = await res.json();
        if (result.success) {
          alert('✅ Nota adicionada com sucesso!');
          document.getElementById('taskNote').value = '';
          showTaskDetails(taskId); // Recarrega os detalhes
          updateDashboard();
        } else {
          alert('❌ Erro ao adicionar nota: ' + result.error);
        }
      } catch (e) {
        alert('❌ Erro: ' + e.message);
      }
    }

    // Renderização de Markdown (simplificada)
    function renderMarkdown(content) {
      if (!content) return '';
      
      return content
        .replace(/^### (.*$)/gim, '<h3>$1</h3>')
        .replace(/^## (.*$)/gim, '<h2>$1</h2>')
        .replace(/^# (.*$)/gim, '<h1>$1</h1>')
        .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.+?)\*/g, '<em>$1</em>')
        .replace(/\`(.+?)\`/g, '<code>$1</code>')
        .replace(/^- (.+)$/gim, '<li>$1</li>')
        .replace(/(<li>.*<\/li>)/s, '<ul>$1</ul>')
        .replace(/\n/g, '<br>');
    }

    // Funções de atualização das abas
    function updateOverviewTab() {
      updateEcosystemStatus(currentData);
      updateMetricsStatus(currentData);
      updateActivityStatus(currentData);
    }

    function updateTasksTab() {
      updateTasksStatus(currentData);
      updateQueueStatus(currentData);
      updateDoneStatus(currentData);
    }

    function updateAgentsTab() {
      updateAgentsStatus(currentData);
      updateWorkloadStatus(currentData);
    }

    function updateConversationsTab() {
      updateConversationsStatus(currentData);
      updateMessagesStatus(currentData);
    }

    function updateApprovalsTab() {
      updateApprovalsStatus(currentData);
    }

    function updateEmotionsTab() {
      updateEmotionalStatus(currentData);
      updateEmotionalHistory(currentData);
    }

    // Funções de atualização (mantidas as existentes + novas)
    function updateEcosystemStatus(data) {
      const status = data.ecosystem;
      const statusEl = document.getElementById('ecosystem-status');
      const badgeEl = document.getElementById('status-badge');
      
      if (!status) {
        statusEl.innerHTML = '<div class="status-error">❌ Offline</div>';
        badgeEl.className = 'status-badge status-stopped';
        badgeEl.textContent = 'Offline';
        return;
      }

      const statusClass = status.status === 'running' ? 'status-running' : 
                          status.status === 'stopped' ? 'status-stopped' : 'status-unknown';
      
      badgeEl.className = `status-badge ${statusClass}`;
      badgeEl.textContent = status.status.charAt(0).toUpperCase() + status.status.slice(1);

      statusEl.innerHTML = `
        <div class="status-item">
          <span class="status-label">Status:</span>
          <span class="status-value status-${status.status}">${status.status}</span>
        </div>
        <div class="status-item">
          <span class="status-label">Componentes:</span>
          <span class="status-value">${status.components}</span>
        </div>
        <div class="status-item">
          <span class="status-label">PID:</span>
          <span class="status-value">${status.pid || 'N/A'}</span>
        </div>
        <div class="status-item">
          <span class="status-label">Última atualização:</span>
          <span class="status-value">${new Date(status.timestamp).toLocaleString('pt-BR')}</span>
        </div>
      `;
    }

    function updateMetricsStatus(data) {
      const metricsEl = document.getElementById('metrics-status');
      
      metricsEl.innerHTML = `
        <div class="status-item">
          <span class="status-label">Tasks Ativas:</span>
          <span class="status-value">${data.tasks?.in_dev?.length || 0}</span>
        </div>
        <div class="status-item">
          <span class="status-label">Agentes:</span>
          <span class="status-value">${Object.keys(data.agents || {}).length}</span>
        </div>
        <div class="status-item">
          <span class="status-label">Conversas:</span>
          <span class="status-value">${data.conversations?.total || 0}</span>
        </div>
        <div class="status-item">
          <span class="status-label">Aprovações:</span>
          <span class="status-value">${data.approvals?.pending || 0}</span>
        </div>
      `;
    }

    function updateActivityStatus(data) {
      const activityEl = document.getElementById('activity-status');
      const messages = data.messages || [];
      const recentMessages = messages.slice(-3).reverse();
      
      let html = '';
      for (const msg of recentMessages) {
        const time = new Date(msg.timestamp).toLocaleTimeString('pt-BR', { 
          hour: '2-digit', 
          minute: '2-digit' 
        });
        
        html += `
          <div class="message-item">
            <div class="message-time">${time}</div>
            <div class="message-channel">${msg.channel}</div>
            <div>${msg.message.substring(0, 80)}${msg.message.length > 80 ? '...' : ''}</div>
          </div>
        `;
      }
      
      activityEl.innerHTML = html || '<div class="status-message">✅ Nenhuma atividade recente</div>';
    }

    function updateDoneStatus(data) {
      const doneEl = document.getElementById('done-status');
      const doneTasks = data.tasks?.done || [];
      
      if (doneTasks.length === 0) {
        doneEl.innerHTML = '<div class="status-message">✅ Nenhuma task concluída</div>';
        return;
      }

      let html = '';
      for (const task of doneTasks.slice(-5)) {
        html += `
          <div class="task-item clickable" onclick="showTaskDetails('${task.file.replace('.md', '')}')">
            <div class="task-header">
              <span class="task-agent">${task.agent}</span>
              <span class="task-file">${task.file}</span>
            </div>
          </div>
        `;
      }
      
      doneEl.innerHTML = html;
    }

    function updateWorkloadStatus(data) {
      const workloadEl = document.getElementById('workload-status');
      const agents = data.agents || {};
      
      let html = '';
      for (const [name, agent] of Object.entries(agents)) {
        const loadPercent = (agent.current_load / agent.capacity) * 100;
        const loadClass = loadPercent > 80 ? 'load-high' : loadPercent > 50 ? 'load-medium' : 'load-low';
        
        html += `
          <div class="agent-card clickable" onclick="showAgentDetails('${name}')">
            <div class="agent-header">
              <span class="agent-name">${name}</span>
              <span class="agent-role">${agent.role}</span>
            </div>
            <div class="agent-load">
              <div class="load-bar">
                <div class="load-fill ${loadClass}" style="width: ${loadPercent}%"></div>
              </div>
              <span class="load-text">${agent.current_load}/${agent.capacity}</span>
            </div>
          </div>
        `;
      }
      
      workloadEl.innerHTML = html;
    }

    function updateConversationsStatus(data) {
      const convEl = document.getElementById('conversations-status');
      convEl.innerHTML = '<div class="status-message">💬 Funcionalidade em desenvolvimento</div>';
    }

    function updateEmotionalHistory(data) {
      const historyEl = document.getElementById('emotional-history');
      historyEl.innerHTML = '<div class="status-message">📈 Histórico em desenvolvimento</div>';
    }

    // Mantém as funções existentes
    function updateAgentsStatus(data) {
      const agents = data.agents;
      const statusEl = document.getElementById('agents-status');
      
      if (!agents || Object.keys(agents).length === 0) {
        statusEl.innerHTML = '<div class="status-error">❌ Nenhum agente encontrado</div>';
        return;
      }

      let html = '';
      for (const [name, agent] of Object.entries(agents)) {
        const loadPercent = (agent.current_load / agent.capacity) * 100;
        const loadClass = loadPercent > 80 ? 'load-high' : loadPercent > 50 ? 'load-medium' : 'load-low';
        
        html += `
          <div class="agent-card clickable" onclick="showAgentDetails('${name}')">
            <div class="agent-header">
              <span class="agent-name">${name}</span>
              <span class="agent-role">${agent.role}</span>
            </div>
            <div class="agent-load">
              <div class="load-bar">
                <div class="load-fill ${loadClass}" style="width: ${loadPercent}%"></div>
              </div>
              <span class="load-text">${agent.current_load}/${agent.capacity}</span>
            </div>
          </div>
        `;
      }
      
      statusEl.innerHTML = html;
    }

    function updateQueueStatus(data) {
      const queue = data.queue;
      const statusEl = document.getElementById('queue-status');
      
      if (!queue) {
        statusEl.innerHTML = '<div class="status-error">❌ Fila não encontrada</div>';
        return;
      }

      statusEl.innerHTML = `
        <div class="queue-item">
          <span class="queue-label">Total:</span>
          <span class="queue-value">${queue.total}</span>
        </div>
        <div class="queue-item">
          <span class="queue-label">Pendentes:</span>
          <span class="queue-value queue-pending">${queue.pending}</span>
        </div>
        <div class="queue-item">
          <span class="queue-label">Atribuídas:</span>
          <span class="queue-value queue-assigned">${queue.assigned}</span>
        </div>
      `;
    }

    function updateEmotionalStatus(data) {
      const emotional = data.emotional;
      const statusEl = document.getElementById('emotional-status');
      
      if (!emotional || !emotional.current) {
        statusEl.innerHTML = '<div class="status-error">❌ Dados emocionais não encontrados</div>';
        return;
      }

      const current = emotional.current;
      const sentiment = current.sentiment;
      
      statusEl.innerHTML = `
        <div class="emotion-indicator">
          <div class="emotion-emoji">${getEmojiForSentiment(sentiment.overall)}</div>
          <div class="emotion-label">${current.motivational_message}</div>
          <div class="emotion-details">
            <div>Positivo: ${sentiment.positive}</div>
            <div>Negativo: ${sentiment.negative}</div>
            <div>Neutro: ${sentiment.neutral}</div>
          </div>
        </div>
      `;
    }

    function updateTasksStatus(data) {
      const tasks = data.tasks;
      const statusEl = document.getElementById('tasks-status');
      
      if (!tasks || !tasks.in_dev) {
        statusEl.innerHTML = '<div class="status-error">❌ Tasks não encontradas</div>';
        return;
      }

      let html = '';
      for (const task of tasks.in_dev) {
        html += `
          <div class="task-item clickable" onclick="showTaskDetails('${task.file.replace('.md', '')}')">
            <div class="task-header">
              <span class="task-agent">${task.agent}</span>
              <span class="task-file">${task.file}</span>
            </div>
          </div>
        `;
      }
      
      statusEl.innerHTML = html || '<div class="status-message">✅ Nenhuma task em desenvolvimento</div>';
    }

    function updateApprovalsStatus(data) {
      const approvals = data.approvals;
      const statusEl = document.getElementById('approvals-status');
      
      if (!approvals) {
        statusEl.innerHTML = '<div class="status-error">❌ Aprovações não encontradas</div>';
        return;
      }

      statusEl.innerHTML = `
        <div class="approval-item">
          <span class="approval-label">Total:</span>
          <span class="approval-value">${approvals.total}</span>
        </div>
        <div class="approval-item">
          <span class="approval-label">Pendentes:</span>
          <span class="approval-value approval-pending">${approvals.pending}</span>
        </div>
        <div class="approval-item">
          <span class="approval-label">Aprovadas:</span>
          <span class="approval-value approval-approved">${approvals.approved}</span>
        </div>
      `;
    }

    function updateMessagesStatus(data) {
      const messages = data.messages;
      const statusEl = document.getElementById('messages-status');
      
      if (!messages || messages.length === 0) {
        statusEl.innerHTML = '<div class="status-message">✅ Nenhuma mensagem recente</div>';
        return;
      }

      let html = '';
      for (const message of messages.slice(-5)) {
        const time = new Date(message.timestamp).toLocaleTimeString('pt-BR', { 
          hour: '2-digit', 
          minute: '2-digit' 
        });
        
        html += `
          <div class="message-item">
            <div class="message-time">${time}</div>
            <div class="message-channel">${message.channel}</div>
            <div>${message.message.substring(0, 100)}${message.message.length > 100 ? '...' : ''}</div>
          </div>
        `;
      }
      
      statusEl.innerHTML = html;
    }

    function getEmojiForSentiment(sentiment) {
      switch (sentiment) {
        case 'positive': return '😊';
        case 'negative': return '😔';
        case 'neutral': return '😐';
        default: return '🤔';
      }
    }

    // Função principal de fetch
    async function fetchData() {
      try {
        const res = await fetch('/api/dashboard');
        return await res.json();
      } catch (e) {
        console.error('Erro ao buscar dados:', e);
        return null;
      }
    }

    // Função principal de atualização
    async function updateDashboard() {
      const data = await fetchData();
      if (!data) return;

      currentData = data;
      updateTabContent(currentTab);
      document.getElementById('last-update').textContent = new Date().toLocaleTimeString('pt-BR');
    }

    // Fecha modais ao clicar fora
    document.addEventListener('click', function(event) {
      if (event.target.classList.contains('modal')) {
        event.target.classList.remove('active');
        document.body.style.overflow = 'auto';
      }
    });

    // Inicia dashboard
    updateDashboard();
    setInterval(updateDashboard, 5000);
  </script>
</body>
</html>
// --- HTTP Server ---

const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true);

  // CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  // Routes
  switch (parsedUrl.pathname) {
    case '/':
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(getDashboardHTML());
      break;

    case '/api/dashboard':
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(getDashboardData()));
      break;

    case '/api/task':
      const taskId = parsedUrl.query.id;
      if (taskId) {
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

    case '/api/agent':
      const agentName = parsedUrl.query.name;
      if (agentName) {
        const agent = getAgentDetails(agentName);
        if (agent) {
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify(agent));
        } else {
          res.writeHead(404, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: 'Agent not found' }));
        }
      } else {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Agent name required' }));
      }
      break;

    case '/api/conversation':
      const convId = parsedUrl.query.id;
      if (convId) {
        const conv = getConversationDetails(convId);
        if (conv) {
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify(conv));
        } else {
          res.writeHead(404, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: 'Conversation not found' }));
        }
      } else {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Conversation ID required' }));
      }
      break;

    case '/api/task-action':
      if (req.method === 'POST') {
        let body = '';
        req.on('data', chunk => body += chunk);
        req.on('end', () => {
          try {
            const { taskId, action, value } = JSON.parse(body);
            const result = executeTaskAction(taskId, action, value);
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify(result));
          } catch (e) {
            res.writeHead(400, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Invalid request' }));
          }
        });
      } else {
        res.writeHead(405, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Method not allowed' }));
      }
      break;

    case '/api/agents':
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(getAgentLoads()));
      break;

    case '/api/queue':
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(getTaskQueue()));
      break;

    case '/api/emotions':
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(getEmotions()));
      break;

    case '/api/tasks':
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(getLocalTasks()));
      break;

    case '/api/conversations':
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(getConversations()));
      break;

    case '/api/approvals':
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(getApprovalQueue()));
      break;

    default:
      res.writeHead(404, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'Not found' }));
  }
});

// --- Funções de Detalhes e Ações ---

function getTaskDetails(taskId) {
  // Busca em desenvolvimento
  const inDevDir = path.join(TASKS_DIR, '33--in-dev');
  const taskFile = path.join(inDevDir, `${taskId}.md`);
  
  if (fs.existsSync(taskFile)) {
    try {
      const content = fs.readFileSync(taskFile, 'utf8');
      const frontmatterMatch = content.match(/^---\n(.*?)\n---/s);
      let metadata = {};
      if (frontmatterMatch) {
        const lines = frontmatterMatch[1].split('\n');
        for (const line of lines) {
          const [key, ...valueParts] = line.split(':');
          if (key && valueParts.length > 0) {
            metadata[key.trim()] = valueParts.join(':').trim();
          }
        }
      }
      
      return {
        id: taskId,
        filename: `${taskId}.md`,
        status: metadata.status || 'pending_triage',
        priority: metadata.priority || 'medium',
        owner: metadata.owner || 'unassigned',
        type: metadata.category || 'FEATURE',
        start_date: metadata.start_date,
        created: metadata.created,
        updated: metadata.updated,
        content: content,
        raw_content: content,
        path: taskFile,
        location: 'in_dev'
      };
    } catch (e) {
      console.error('Erro ao ler task:', e.message);
    }
  }
  
  // Busca em concluídas
  const doneDir = path.join(TASKS_DIR, '77--done');
  const doneFile = path.join(doneDir, `${taskId}.md`);
  if (fs.existsSync(doneFile)) {
    try {
      const content = fs.readFileSync(doneFile, 'utf8');
      return {
        id: taskId,
        filename: `${taskId}.md`,
        content: content,
        raw_content: content,
        path: doneFile,
        location: 'done'
      };
    } catch (e) {
      console.error('Erro ao ler task concluída:', e.message);
    }
  }
  
  return null;
}

function getAgentDetails(agentName) {
  const agents = getAgentLoads();
  const agent = agents[agentName];
  
  if (!agent) return null;
  
  // Busca tasks do agente
  const inDevDir = path.join(TASKS_DIR, '33--in-dev');
  const agentTasks = [];
  
  if (fs.existsSync(inDevDir)) {
    const files = fs.readdirSync(inDevDir).filter(f => f.endsWith('.md'));
    for (const file of files) {
      if (file.toUpperCase().includes(agentName)) {
        const taskId = file.replace('.md', '');
        const task = getTaskDetails(taskId);
        if (task) agentTasks.push(task);
      }
    }
  }
  
  return {
    name: agentName,
    role: agent.role,
    capacity: agent.capacity,
    current_load: agent.current_load,
    available_capacity: agent.capacity - agent.current_load,
    tasks: agentTasks,
    performance: {
      total_tasks: agentTasks.length,
      completed_tasks: 0, // TODO: calcular do histórico
      in_progress: agentTasks.filter(t => t.status === 'in_progress').length,
      pending: agentTasks.filter(t => t.status === 'pending_triage').length
    }
  };
}

function getConversationDetails(convId) {
  const convFile = path.join(ECOSYSTEM_DIR, 'conversations.json');
  if (!fs.existsSync(convFile)) return null;
  
  try {
    const conversations = JSON.parse(fs.readFileSync(convFile, 'utf8'));
    const conv = conversations[convId];
    
    if (!conv) return null;
    
    return {
      id: convId,
      status: conv.status,
      participants: conv.participants,
      messages: conv.messages || [],
      created_at: conv.created_at,
      updated_at: conv.updated_at,
      metadata: conv.metadata || {}
    };
  } catch (e) {
    console.error('Erro ao ler conversa:', e.message);
    return null;
  }
}

function executeTaskAction(taskId, action, value) {
  const task = getTaskDetails(taskId);
  if (!task) {
    return { success: false, error: 'Task not found' };
  }
  
  try {
    let content = task.content;
    let updated = false;
    
    switch (action) {
      case 'update_status':
        const statusRegex = /^status: .+$/m;
        if (statusRegex.test(content)) {
          content = content.replace(statusRegex, `status: ${value}`);
        } else {
          const frontmatterMatch = content.match(/^---\n/);
          if (frontmatterMatch) {
            content = content.replace(/^---\n/, `---\nstatus: ${value}\n`);
          }
        }
        updated = true;
        break;
        
      case 'update_priority':
        const priorityRegex = /^priority: .+$/m;
        if (priorityRegex.test(content)) {
          content = content.replace(priorityRegex, `priority: ${value}`);
        } else {
          const frontmatterMatch = content.match(/^---\n/);
          if (frontmatterMatch) {
            content = content.replace(/^---\n/, `---\npriority: ${value}\n`);
          }
        }
        updated = true;
        break;
        
      case 'assign_agent':
        const ownerRegex = /^owner: .+$/m;
        if (ownerRegex.test(content)) {
          content = content.replace(ownerRegex, `owner: ${value}`);
        } else {
          const frontmatterMatch = content.match(/^---\n/);
          if (frontmatterMatch) {
            content = content.replace(/^---\n/, `---\nowner: ${value}\n`);
          }
        }
        updated = true;
        break;
        
      case 'add_note':
        const note = `\n\n## 📝 Nota Adicionada (${new Date().toISOString()})\n${value}\n`;
        content += note;
        updated = true;
        break;
        
      default:
        return { success: false, error: 'Unknown action' };
    }
    
    if (updated) {
      fs.writeFileSync(task.path, content);
      return { 
        success: true, 
        action: action, 
        value: value,
        updated_at: new Date().toISOString()
      };
    }
    
    return { success: false, error: 'No changes made' };
  } catch (e) {
    return { success: false, error: e.message };
  }
}

server.listen(PORT, '0.0.0.0', () => {
  console.log(`🌐 Dashboard disponível em http://localhost:${PORT}`);
  console.log(`📊 API disponível em http://localhost:${PORT}/api/dashboard`);
});
