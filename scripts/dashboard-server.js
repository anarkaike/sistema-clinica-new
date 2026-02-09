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
  <title>🌐 Ecossistema AI - Dashboard</title>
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
    @media (max-width: 768px) { .grid { grid-template-columns: 1fr; padding: 16px; } .wide { grid-column: span 1; } .header { padding: 16px; } }
  </style>
</head>
<body>
  <div class="header">
    <h1>🌐 <span>Ecossistema AI</span> — Dashboard</h1>
    <div id="status-badge" class="status-badge status-unknown">Carregando...</div>
  </div>

  <div class="grid">
    <!-- Visão Geral -->
    <div class="card">
      <h2><span class="emoji">📊</span> Visão Geral</h2>
      <div id="overview"></div>
    </div>

    <!-- Saúde Emocional -->
    <div class="card">
      <h2><span class="emoji">🎭</span> Saúde Emocional</h2>
      <div id="emotional"></div>
    </div>

    <!-- Agentes -->
    <div class="card wide">
      <h2><span class="emoji">🤖</span> Agentes</h2>
      <div id="agents"></div>
    </div>

    <!-- Tasks em Desenvolvimento -->
    <div class="card">
      <h2><span class="emoji">🔧</span> Tasks em Desenvolvimento</h2>
      <div id="tasks-dev"></div>
    </div>

    <!-- Fila de Aprovação -->
    <div class="card">
      <h2><span class="emoji">⏳</span> Fila de Aprovação</h2>
      <div id="approvals"></div>
    </div>

    <!-- Mensagens Recentes -->
    <div class="card wide">
      <h2><span class="emoji">💬</span> Mensagens Recentes</h2>
      <div id="messages"></div>
    </div>
  </div>

  <div class="refresh-info">Auto-refresh a cada 10 segundos | <span id="last-update"></span></div>

  <script>
    async function fetchData() {
      try {
        const res = await fetch('/api/dashboard');
        return await res.json();
      } catch (e) {
        console.error('Erro ao buscar dados:', e);
        return null;
      }
    }

    function renderOverview(data) {
      const el = document.getElementById('overview');
      el.innerHTML = \`
        <div class="metric"><span class="metric-label">Tasks na Fila</span><span class="metric-value blue">\${data.queue.total}</span></div>
        <div class="metric"><span class="metric-label">Pendentes Triagem</span><span class="metric-value yellow">\${data.queue.pending}</span></div>
        <div class="metric"><span class="metric-label">Atribuídas</span><span class="metric-value green">\${data.queue.assigned}</span></div>
        <div class="metric"><span class="metric-label">Em Desenvolvimento</span><span class="metric-value blue">\${data.tasks.in_dev.length}</span></div>
        <div class="metric"><span class="metric-label">Concluídas</span><span class="metric-value green">\${data.tasks.done.length}</span></div>
        <div class="metric"><span class="metric-label">Conversações Ativas</span><span class="metric-value purple">\${data.conversations.active}</span></div>
      \`;
    }

    function renderEmotional(data) {
      const el = document.getElementById('emotional');
      const current = data.emotional.current;
      if (!current) {
        el.innerHTML = '<div class="emotion-indicator"><div class="emotion-emoji">🔄</div><div class="emotion-label">Sem dados emocionais</div></div>';
        return;
      }
      const emoji = current.ecosystem_health === 'thriving' ? '😊' : current.ecosystem_health === 'needs_attention' ? '😐' : '🤔';
      const label = current.ecosystem_health === 'thriving' ? 'Ecossistema Saudável' : 'Precisa de Atenção';
      const pos = (current.sentiment.positive * 100).toFixed(0);
      const neg = (current.sentiment.negative * 100).toFixed(0);
      el.innerHTML = \`
        <div class="emotion-indicator">
          <div class="emotion-emoji">\${emoji}</div>
          <div class="emotion-label">\${label}</div>
        </div>
        <div class="metric"><span class="metric-label">Positivo</span><span class="metric-value green">\${pos}%</span></div>
        <div class="metric"><span class="metric-label">Negativo</span><span class="metric-value red">\${neg}%</span></div>
        <div class="metric"><span class="metric-label">Sentimento</span><span class="metric-value blue">\${current.sentiment.overall}</span></div>
        <div class="metric"><span class="metric-label">Histórico</span><span class="metric-value">\${data.emotional.history_count} registros</span></div>
      \`;
    }

    function renderAgents(data) {
      const el = document.getElementById('agents');
      let html = '';
      for (const [name, agent] of Object.entries(data.agents)) {
        const pct = agent.capacity > 0 ? (agent.current_load / agent.capacity) * 100 : 0;
        const colorClass = pct > 75 ? 'load-high' : pct > 40 ? 'load-medium' : 'load-low';
        html += \`
          <div class="agent-row">
            <div>
              <div class="agent-name">\${name}</div>
              <div class="agent-role">\${agent.role}</div>
            </div>
            <div class="agent-load">
              <span style="font-size:0.8rem;color:#94a3b8">\${agent.current_load}/\${agent.capacity}</span>
              <div class="load-bar"><div class="load-fill \${colorClass}" style="width:\${pct}%"></div></div>
            </div>
          </div>
        \`;
      }
      el.innerHTML = html || '<div style="color:#64748b;text-align:center;padding:16px">Nenhum agente configurado</div>';
    }

    function renderTasks(data) {
      const el = document.getElementById('tasks-dev');
      if (data.tasks.in_dev.length === 0) {
        el.innerHTML = '<div style="color:#64748b;text-align:center;padding:16px">Nenhuma task em desenvolvimento</div>';
        return;
      }
      el.innerHTML = data.tasks.in_dev.map(t => \`
        <div class="task-item">
          <span class="task-agent">\${t.agent}</span>
          <span class="task-file" title="\${t.file}">\${t.file.substring(0, 50)}</span>
        </div>
      \`).join('');
    }

    function renderApprovals(data) {
      const el = document.getElementById('approvals');
      el.innerHTML = \`
        <div class="metric"><span class="metric-label">Total</span><span class="metric-value">\${data.approvals.total}</span></div>
        <div class="metric"><span class="metric-label">Pendentes</span><span class="metric-value yellow">\${data.approvals.pending}</span></div>
        <div class="metric"><span class="metric-label">Aprovadas</span><span class="metric-value green">\${data.approvals.approved}</span></div>
      \`;
    }

    function renderMessages(data) {
      const el = document.getElementById('messages');
      if (data.messages.length === 0) {
        el.innerHTML = '<div style="color:#64748b;text-align:center;padding:16px">Nenhuma mensagem recente</div>';
        return;
      }
      el.innerHTML = data.messages.slice(-8).reverse().map(m => {
        const time = new Date(m.timestamp).toLocaleTimeString('pt-BR');
        const preview = (m.message || '').substring(0, 100).replace(/[\\n*]/g, ' ');
        return \`
          <div class="message-item">
            <span class="message-time">\${time}</span>
            <span class="message-channel">\${m.channel}</span>
            <span style="margin-left:8px">\${preview}...</span>
          </div>
        \`;
      }).join('');
    }

    function updateStatusBadge(data) {
      const badge = document.getElementById('status-badge');
      const s = data.ecosystem.status;
      badge.textContent = s === 'running' ? '🟢 Rodando' : s === 'stopped' ? '🔴 Parado' : '🟡 Desconhecido';
      badge.className = 'status-badge status-' + (s || 'unknown');
    }

    async function refresh() {
      const data = await fetchData();
      if (!data) return;
      updateStatusBadge(data);
      renderOverview(data);
      renderEmotional(data);
      renderAgents(data);
      renderTasks(data);
      renderApprovals(data);
      renderMessages(data);
      document.getElementById('last-update').textContent = 'Atualizado: ' + new Date().toLocaleTimeString('pt-BR');
    }

    refresh();
    setInterval(refresh, 10000);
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

server.listen(PORT, '0.0.0.0', () => {
  console.log(`🌐 Dashboard disponível em http://localhost:${PORT}`);
  console.log(`📊 API disponível em http://localhost:${PORT}/api/dashboard`);
});
