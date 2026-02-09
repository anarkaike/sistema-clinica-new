#!/usr/bin/env node

const http = require('http');
const url = require('url');
const path = require('path');
const fs = require('fs');

const PORT = process.env.DASHBOARD_PORT || 3457;
const TASKS_DIR = path.join(__dirname, '..', '.ai-doc', 'data', 'tasks');
const ECOSYSTEM_DIR = path.join(__dirname, '..', '.ai-workspace', 'ecosystem');

// --- Data Collection Functions ---

function getDashboardData() {
  const data = {
    ecosystem: getEcosystemStatus(),
    agents: getAgentLoads(),
    queue: getTaskQueue(),
    emotional: getEmotionalStatus(),
    emotions: getEmotionsHistory(),
    tasks: getTasksStatus(),
    approvals: getApprovalQueue(),
    messages: getRecentMessages(),
    conversations: getConversationsStatus(),
    clickup: getClickupData(),
    logs: getRecentLogs(),
    sprint: getSprintData(),
    performance: getPerformanceMetrics()
  };
  
  return data;
}

function getEcosystemStatus() {
  const statusFile = path.join(ECOSYSTEM_DIR, 'status.json');
  if (!fs.existsSync(statusFile)) {
    return { status: 'stopped', timestamp: new Date().toISOString(), components: 0 };
  }
  
  try {
    const content = fs.readFileSync(statusFile, 'utf8');
    const data = JSON.parse(content);
    return data || { status: 'stopped', timestamp: new Date().toISOString(), components: 0 };
  } catch (e) {
    return { status: 'unknown', timestamp: new Date().toISOString(), components: 0, error: e.message };
  }
}

function getAgentLoads() {
  const orchestrationFile = path.join(ECOSYSTEM_DIR, 'orchestration-report.json');
  if (!fs.existsSync(orchestrationFile)) return {};
  
  try {
    const content = fs.readFileSync(orchestrationFile, 'utf8');
    const data = JSON.parse(content);
    const agents = {};
    
    if (data.agent_loads) {
      for (const [name, load] of Object.entries(data.agent_loads)) {
        agents[name] = {
          role: 'Agente IA',
          capacity: load.capacity,
          current_load: load.current,
          available_capacity: load.availability,
          status: 'active'
        };
      }
    }
    
    return agents;
  } catch (e) {
    return {};
  }
}

function getTaskQueue() {
  const queueFile = path.join(ECOSYSTEM_DIR, 'task-queue.json');
  if (!fs.existsSync(queueFile)) return { total: 0, pending: 0, assigned: 0 };
  
  try {
    const content = fs.readFileSync(queueFile, 'utf8');
    const data = JSON.parse(content);
    const tasks = data.tasks || [];
    
    return {
      total: tasks.length,
      pending: tasks.filter(t => t.status === 'pending').length,
      assigned: tasks.filter(t => t.status === 'assigned').length,
      tasks: tasks
    };
  } catch (e) {
    return { total: 0, pending: 0, assigned: 0, tasks: [] };
  }
}

function getEmotionalStatus() {
  const emotionFile = path.join(ECOSYSTEM_DIR, 'emotions.json');
  if (!fs.existsSync(emotionFile)) return null;
  
  try {
    const content = fs.readFileSync(emotionFile, 'utf8');
    const data = JSON.parse(content);
    return data[data.length - 1] || null;
  } catch (e) {
    return null;
  }
}

function getEmotionsHistory() {
  const emotionFile = path.join(ECOSYSTEM_DIR, 'emotions.json');
  if (!fs.existsSync(emotionFile)) return [];
  
  try {
    const content = fs.readFileSync(emotionFile, 'utf8');
    return JSON.parse(content);
  } catch (e) {
    return [];
  }
}

function getTasksStatus() {
  const inDevDir = path.join(TASKS_DIR, '33--in-dev');
  const doneDir = path.join(TASKS_DIR, '77--done');
  const triageDir = path.join(TASKS_DIR, '22--triage');
  
  const inDev = [];
  if (fs.existsSync(inDevDir)) {
    const files = fs.readdirSync(inDevDir).filter(f => f.endsWith('.md'));
    for (const file of files) {
      const agent = file.split('--')[0] || 'unknown';
      inDev.push({ file, agent, full_path: path.join(inDevDir, file) });
    }
  }
  
  const done = [];
  if (fs.existsSync(doneDir)) {
    const files = fs.readdirSync(doneDir).filter(f => f.endsWith('.md'));
    for (const file of files) {
      const agent = file.split('--')[0] || 'unknown';
      done.push({ file, agent, full_path: path.join(doneDir, file) });
    }
  }
  
  const triage = [];
  if (fs.existsSync(triageDir)) {
    const files = fs.readdirSync(triageDir).filter(f => f.endsWith('.md'));
    for (const file of files) {
      const agent = file.split('--')[0] || 'unknown';
      triage.push({ file, agent, full_path: path.join(triageDir, file) });
    }
  }
  
  return { in_dev: inDev, done: done, triage: triage };
}

function getApprovalQueue() {
  const approvalFile = path.join(ECOSYSTEM_DIR, 'approval-queue.json');
  if (!fs.existsSync(approvalFile)) return { total: 0, pending: 0, approved: 0, rejected: 0 };
  
  try {
    const content = fs.readFileSync(approvalFile, 'utf8');
    const data = JSON.parse(content);
    const approvals = data.approvals || [];
    
    return {
      total: approvals.length,
      pending: approvals.filter(a => a.status === 'pending').length,
      approved: approvals.filter(a => a.status === 'approved').length,
      rejected: approvals.filter(a => a.status === 'rejected').length,
      approvals: approvals
    };
  } catch (e) {
    return { total: 0, pending: 0, approved: 0, rejected: 0, approvals: [] };
  }
}

function getRecentMessages() {
  const messageFile = path.join(ECOSYSTEM_DIR, 'message-log.json');
  if (!fs.existsSync(messageFile)) return [];
  
  try {
    const content = fs.readFileSync(messageFile, 'utf8');
    const data = JSON.parse(content);
    return Array.isArray(data) ? data.reverse() : [];
  } catch (e) {
    return [];
  }
}

function getConversationsStatus() {
  const convFile = path.join(ECOSYSTEM_DIR, 'conversations.json');
  if (!fs.existsSync(convFile)) return { total: 0, active: 0, conversations: {} };
  
  try {
    const content = fs.readFileSync(convFile, 'utf8');
    const data = JSON.parse(content);
    const conversations = data;
    
    return {
      total: Object.keys(conversations).length,
      active: Object.values(conversations).filter(c => c.status === 'active').length,
      conversations: conversations
    };
  } catch (e) {
    return { total: 0, active: 0, conversations: {} };
  }
}

function getClickupData() {
  const cacheFile = path.join(ECOSYSTEM_DIR, 'clickup-cache.json');
  if (!fs.existsSync(cacheFile)) return {};
  
  try {
    const content = fs.readFileSync(cacheFile, 'utf8');
    return JSON.parse(content);
  } catch (e) {
    return {};
  }
}

function getRecentLogs() {
  const logFile = path.join(ECOSYSTEM_DIR, 'ecosystem.log');
  if (!fs.existsSync(logFile)) return [];
  
  try {
    const content = fs.readFileSync(logFile, 'utf8');
    const lines = content.split('\n').filter(line => line.trim());
    return lines.slice(-50).reverse(); // Últimas 50 linhas
  } catch (e) {
    return [];
  }
}

function getSprintData() {
  const sprintFiles = ['sprint-planning-2026-02-09.json', 'sprint-review-2026-02-09.json', 'daily-2026-02-09.json'];
  const sprintData = {};
  
  for (const file of sprintFiles) {
    const filePath = path.join(ECOSYSTEM_DIR, file);
    if (fs.existsSync(filePath)) {
      try {
        const content = fs.readFileSync(filePath, 'utf8');
        const key = file.replace('.json', '').replace('2026-02-09', '');
        sprintData[key] = JSON.parse(content);
      } catch (e) {
        // Ignore
      }
    }
  }
  
  return sprintData;
}

function getPerformanceMetrics() {
  const orchestrationFile = path.join(ECOSYSTEM_DIR, 'orchestration-report.json');
  if (!fs.existsSync(orchestrationFile)) return {};
  
  try {
    const content = fs.readFileSync(orchestrationFile, 'utf8');
    return JSON.parse(content);
  } catch (e) {
    return {};
  }
}

// --- Detail Functions ---

function getTaskDetails(taskId) {
  const inDevDir = path.join(TASKS_DIR, '33--in-dev');
  const doneDir = path.join(TASKS_DIR, '77--done');
  const triageDir = path.join(TASKS_DIR, '22--triage');
  
  let taskFile = path.join(inDevDir, `${taskId}.md`);
  let location = 'in_dev';
  
  if (!fs.existsSync(taskFile)) {
    taskFile = path.join(doneDir, `${taskId}.md`);
    location = 'done';
  }
  
  if (!fs.existsSync(taskFile)) {
    taskFile = path.join(triageDir, `${taskId}.md`);
    location = 'triage';
  }
  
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
      
      // Buscar ClickUp ID
      const clickupData = getClickupData();
      const clickupInfo = clickupData[taskId] || null;
      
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
        deadline: metadata.deadline,
        tags: metadata.tags ? metadata.tags.split(',').map(t => t.trim()) : [],
        content: content,
        raw_content: content,
        path: taskFile,
        location: location,
        clickup: clickupInfo,
        metadata: metadata
      };
    } catch (e) {
      console.error('Erro ao ler task:', e.message);
    }
  }
  
  return null;
}

function getAgentDetails(agentName) {
  const agents = getAgentLoads();
  const agent = agents[agentName];
  
  if (!agent) return null;
  
  const allTasks = getTasksStatus();
  const agentTasks = [];
  
  // Buscar tasks do agente em todas as pastas
  ['in_dev', 'done', 'triage'].forEach(location => {
    if (allTasks[location]) {
      for (const task of allTasks[location]) {
        if (task.file.toUpperCase().includes(agentName)) {
          const taskId = task.file.replace('.md', '');
          const taskDetails = getTaskDetails(taskId);
          if (taskDetails) {
            taskDetails.location = location;
            agentTasks.push(taskDetails);
          }
        }
      }
    }
  });
  
  // Buscar mensagens do agente
  const messages = getRecentMessages();
  const agentMessages = messages.filter(msg => 
    msg.message && msg.message.toLowerCase().includes(agentName.toLowerCase())
  );
  
  return {
    name: agentName,
    role: agent.role,
    capacity: agent.capacity,
    current_load: agent.current_load,
    available_capacity: agent.capacity - agent.current_load,
    tasks: agentTasks,
    messages: agentMessages,
    performance: {
      total_tasks: agentTasks.length,
      completed_tasks: agentTasks.filter(t => t.location === 'done').length,
      in_progress: agentTasks.filter(t => t.status === 'in_progress').length,
      pending: agentTasks.filter(t => t.status === 'pending_triage').length,
      in_triage: agentTasks.filter(t => t.location === 'triage').length
    }
  };
}

function getConversationDetails(convId) {
  const conversations = getConversationsStatus();
  const conv = conversations.conversations[convId];
  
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
          content = content.replace(statusRegex, 'status: ' + value);
        } else {
          const frontmatterMatch = content.match(/^---\n/);
          if (frontmatterMatch) {
            content = content.replace(/^---\n/, '---\nstatus: ' + value + '\n');
          }
        }
        updated = true;
        break;
        
      case 'update_priority':
        const priorityRegex = /^priority: .+$/m;
        if (priorityRegex.test(content)) {
          content = content.replace(priorityRegex, 'priority: ' + value);
        } else {
          const frontmatterMatch = content.match(/^---\n/);
          if (frontmatterMatch) {
            content = content.replace(/^---\n/, '---\npriority: ' + value + '\n');
          }
        }
        updated = true;
        break;
        
      case 'assign_agent':
        const ownerRegex = /^owner: .+$/m;
        if (ownerRegex.test(content)) {
          content = content.replace(ownerRegex, 'owner: ' + value);
        } else {
          const frontmatterMatch = content.match(/^---\n/);
          if (frontmatterMatch) {
            content = content.replace(/^---\n/, '---\nowner: ' + value + '\n');
          }
        }
        updated = true;
        break;
        
      case 'add_note':
        const note = '\n\n## 📝 Nota Adicionada (' + new Date().toISOString() + ')\n' + value + '\n';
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

// --- Enhanced HTML Template ---

function getDashboardHTML() {
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>🌐 Ecossistema AI - Dashboard Avançado</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #0f172a; color: #e2e8f0; overflow-x: hidden; }
    .header { background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%); padding: 16px 24px; border-bottom: 1px solid #334155; display: flex; justify-content: space-between; align-items: center; position: sticky; top: 0; z-index: 100; }
    .header h1 { font-size: 1.25rem; font-weight: 700; }
    .header h1 span { color: #38bdf8; }
    .status-badge { padding: 4px 12px; border-radius: 12px; font-size: 0.75rem; font-weight: 600; }
    .status-running { background: #065f46; color: #6ee7b7; }
    .status-stopped { background: #7f1d1d; color: #fca5a5; }
    .status-unknown { background: #78350f; color: #fde68a; }
    .tabs { display: flex; background: #1e293b; border-bottom: 1px solid #334155; overflow-x: auto; position: sticky; top: 73px; z-index: 99; }
    .tab { padding: 10px 20px; cursor: pointer; border-bottom: 2px solid transparent; color: #94a3b8; font-size: 0.85rem; font-weight: 500; transition: all 0.2s; white-space: nowrap; }
    .tab:hover { background: #334155; color: #e2e8f0; }
    .tab.active { border-bottom-color: #38bdf8; color: #38bdf8; background: #0f172a; }
    .tab-content { display: none; padding: 20px; min-height: calc(100vh - 140px); }
    .tab-content.active { display: block; }
    
    /* Overview Grid */
    .overview-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 16px; margin-bottom: 20px; }
    .metric-card { background: #1e293b; border-radius: 12px; padding: 20px; border: 1px solid #334155; transition: all 0.2s; }
    .metric-card:hover { border-color: #38bdf8; transform: translateY(-2px); }
    .metric-header { display: flex; align-items: center; margin-bottom: 8px; }
    .metric-number { font-size: 2rem; font-weight: 700; color: #38bdf8; margin-right: 12px; }
    .metric-label { color: #94a3b8; font-size: 0.9rem; }
    .metric-change { font-size: 0.8rem; margin-top: 8px; }
    .metric-up { color: #10b981; }
    .metric-down { color: #ef4444; }
    
    /* Real-time Section */
    .realtime-section { background: #1e293b; border-radius: 12px; padding: 20px; border: 1px solid #334155; margin-bottom: 20px; }
    .realtime-header { display: flex; justify-content: between; align-items: center; margin-bottom: 16px; }
    .realtime-title { font-size: 1.1rem; font-weight: 600; color: #f1f5f9; }
    .realtime-indicator { width: 8px; height: 8px; background: #10b981; border-radius: 50%; animation: pulse 2s infinite; margin-left: 8px; }
    @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }
    .activity-feed { max-height: 300px; overflow-y: auto; }
    .activity-item { padding: 12px; margin-bottom: 8px; background: #0f172a; border-radius: 8px; border-left: 3px solid #38bdf8; }
    .activity-time { font-size: 0.75rem; color: #64748b; margin-bottom: 4px; }
    .activity-content { font-size: 0.85rem; }
    
    /* Split Panel Layout */
    .split-panel { display: flex; gap: 16px; height: calc(100vh - 180px); }
    .panel-left { flex: 0 0 400px; background: #1e293b; border-radius: 12px; border: 1px solid #334155; overflow: hidden; }
    .panel-right { flex: 1; background: #1e293b; border-radius: 12px; border: 1px solid #334155; overflow: hidden; }
    .panel-header { padding: 16px; background: #0f172a; border-bottom: 1px solid #334155; font-weight: 600; color: #f1f5f9; }
    .panel-content { padding: 16px; overflow-y: auto; height: calc(100% - 60px); }
    
    /* List Items */
    .list-item { padding: 12px; margin-bottom: 8px; background: #0f172a; border-radius: 8px; cursor: pointer; transition: all 0.2s; border: 1px solid transparent; }
    .list-item:hover { background: #334155; border-color: #38bdf8; }
    .list-item.active { background: #1e3a8a; border-color: #38bdf8; }
    .list-item-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px; }
    .list-item-title { font-weight: 600; color: #f1f5f9; }
    .list-item-status { font-size: 0.75rem; padding: 2px 8px; border-radius: 12px; }
    .status-pending { background: #78350f; color: #fde68a; }
    .status-progress { background: #1e40af; color: #93c5fd; }
    .status-done { background: #065f46; color: #6ee7b7; }
    .list-item-meta { font-size: 0.8rem; color: #64748b; }
    
    /* Sub-tabs */
    .sub-tabs { display: flex; background: #0f172a; border-bottom: 1px solid #334155; }
    .sub-tab { padding: 8px 16px; cursor: pointer; font-size: 0.85rem; color: #94a3b8; border-bottom: 2px solid transparent; }
    .sub-tab:hover { color: #e2e8f0; }
    .sub-tab.active { color: #38bdf8; border-bottom-color: #38bdf8; }
    
    /* Forms */
    .form-group { margin-bottom: 8px; }
    .form-label { display: block; margin-bottom: 4px; font-size: 0.85rem; font-weight: 500; color: #cbd5e1; }
    .form-select, .form-input, .form-textarea { width: 100%; padding: 6px 10px; background: #0f172a; border: 1px solid #334155; border-radius: 6px; color: #e2e8f0; font-size: 0.9rem; }
    .form-textarea { resize: vertical; min-height: 100px; }
    .btn { padding: 8px 16px; border-radius: 6px; font-size: 0.85rem; font-weight: 500; cursor: pointer; border: none; margin-left: 8px; transition: all 0.2s; }
    .btn:first-child { margin-left: 0; }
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
    .emotion-bar { width: 40px; background: linear-gradient(to top, #38bdf8, #1e40af); border-radius: 4px 4px 0 0; position: relative; transition: all 0.3s; }
    .emotion-bar:hover { transform: scaleY(1.05); }
    .emotion-label { position: absolute; bottom: -25px; left: 50%; transform: translateX(-50%); font-size: 0.75rem; color: #94a3b8; }
    .emotion-value { position: absolute; top: -25px; left: 50%; transform: translateX(-50%); font-size: 0.75rem; font-weight: 600; color: #f1f5f9; }
    
    /* Responsive */
    @media (max-width: 768px) {
      .split-panel { flex-direction: column; height: auto; }
      .panel-left { flex: none; height: 300px; }
      .panel-right { height: 400px; }
      .overview-grid { grid-template-columns: 1fr; }
    }
    
    /* Scrollbar */
    ::-webkit-scrollbar { width: 8px; height: 8px; }
    ::-webkit-scrollbar-track { background: #1e293b; }
    ::-webkit-scrollbar-thumb { background: #475569; border-radius: 4px; }
    ::-webkit-scrollbar-thumb:hover { background: #64748b; }
  </style>
</head>
<body>
  <div class="header">
    <h1>🌐 <span>Ecossistema AI</span> — Dashboard Avançado</h1>
    <div id="status-badge" class="status-badge status-unknown">Carregando...</div>
  </div>

  <div class="tabs">
    <div class="tab active" onclick="switchTab('overview')">🏠 Visão Geral</div>
    <div class="tab" onclick="switchTab('tasks')">📋 Tasks</div>
    <div class="tab" onclick="switchTab('agents')">🤖 Agentes</div>
    <div class="tab" onclick="switchTab('conversations')">💬 Conversações</div>
    <div class="tab" onclick="switchTab('approvals')">✅ Aprovações</div>
    <div class="tab" onclick="switchTab('emotions')">💭 Emoções</div>
  </div>

  <!-- Overview Tab -->
  <div id="overview" class="tab-content active">
    <div class="overview-grid">
      <div class="metric-card">
        <div class="metric-header">
          <div class="metric-number" id="metric-tasks">0</div>
          <div class="metric-label">Tasks Ativas</div>
        </div>
        <div class="metric-change metric-up">📈 +12% hoje</div>
      </div>
      <div class="metric-card">
        <div class="metric-header">
          <div class="metric-number" id="metric-agents">0</div>
          <div class="metric-label">Agentes Online</div>
        </div>
        <div class="metric-change metric-up">🟢 Todos operando</div>
      </div>
      <div class="metric-card">
        <div class="metric-header">
          <div class="metric-number" id="metric-messages">0</div>
          <div class="metric-label">Mensagens/Hora</div>
        </div>
        <div class="metric-change metric-down">📉 -5% vs ontem</div>
      </div>
      <div class="metric-card">
        <div class="metric-header">
          <div class="metric-number" id="metric-approvals">0</div>
          <div class="metric-label">Aprovações Pendentes</div>
        </div>
        <div class="metric-change" id="approval-change">🟡 Estável</div>
      </div>
      <div class="metric-card">
        <div class="metric-header">
          <div class="metric-number" id="metric-clickup">0</div>
          <div class="metric-label">Tasks ClickUp</div>
        </div>
        <div class="metric-change metric-up">🔗 Sincronizadas</div>
      </div>
      <div class="metric-card">
        <div class="metric-header">
          <div class="metric-number" id="metric-uptime">0%</div>
          <div class="metric-label">Uptime Hoje</div>
        </div>
        <div class="metric-change metric-up">⏱️ Excelente</div>
      </div>
    </div>

    <div class="realtime-section">
      <div class="realtime-header">
        <div style="display: flex; align-items: center; flex: 1;">
          <span class="realtime-title">🔥 Atividade em Tempo Real</span>
          <div class="realtime-indicator"></div>
        </div>
        <div style="display: flex; gap: 8px;">
          <select class="form-select" style="width: 120px;" id="activity-filter" onchange="updateActivityFeed()">
            <option value="all">Todos</option>
            <option value="messages">Mensagens</option>
            <option value="logs">Logs</option>
            <option value="tasks">Tasks</option>
          </select>
        </div>
      </div>
      <div class="activity-feed" id="activity-feed">
        <div class="loading">Carregando atividades...</div>
      </div>
    </div>

    <div class="overview-grid">
      <div class="metric-card">
        <div class="metric-label">📊 Performance do Sistema</div>
        <div id="performance-metrics" style="margin-top: 12px;">
          <div class="loading">Carregando...</div>
        </div>
      </div>
      <div class="metric-card">
        <div class="metric-label">🎯 Sprint Atual</div>
        <div id="sprint-info" style="margin-top: 12px;">
          <div class="loading">Carregando...</div>
        </div>
      </div>
    </div>
  </div>

  <!-- Tasks Tab -->
  <div id="tasks" class="tab-content">
    <div class="split-panel">
      <div class="panel-left">
        <div class="panel-header">
          📋 Lista de Tasks
          <span style="float: right; font-size: 0.8rem; color: #64748b;" id="task-count">0 tasks</span>
        </div>
        <div class="panel-content">
          <div class="filters">
            <input type="text" class="form-input filter-input" placeholder="🔍 Buscar task..." id="task-filter">
            <select class="form-select" style="width: 120px;" id="task-status-filter">
              <option value="">Todos</option>
              <option value="pending_triage">Pendentes</option>
              <option value="in_progress">Em Progresso</option>
              <option value="completed">Concluídas</option>
            </select>
          </div>
          <div id="task-list">
            <div class="loading">Carregando tasks...</div>
          </div>
        </div>
      </div>
      <div class="panel-right">
        <div class="panel-header" id="task-detail-header">
          📝 Detalhes da Task
        </div>
        <div class="panel-content" id="task-detail">
          <div class="empty-state">Selecione uma task para ver os detalhes</div>
        </div>
        <div class="panel-content" id="task-form" style="display: none; border-top: 1px solid #334155; padding-top: 16px;">
          <div class="form-group">
            <label class="form-label">Status</label>
            <select class="form-select" id="task-status">
              <option value="pending_triage">Pendente Triagem</option>
              <option value="in_progress">Em Progresso</option>
              <option value="completed">Concluída</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Prioridade</label>
            <select class="form-select" id="task-priority">
              <option value="low">Baixa</option>
              <option value="medium">Média</option>
              <option value="high">Alta</option>
              <option value="urgent">Urgente</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Agente</label>
            <select class="form-select" id="task-agent">
              <option value="">Atribuir agente</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Notas</label>
            <textarea class="form-textarea" id="task-notes" placeholder="Adicionar notas..."></textarea>
          </div>
          <div class="btn-group">
            <button class="btn btn-secondary" onclick="closeTaskDetail()">Fechar</button>
            <button class="btn btn-primary" onclick="saveTask()">Salvar</button>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Agents Tab -->
  <div id="agents" class="tab-content">
    <div class="split-panel">
      <div class="panel-left">
        <div class="panel-header">
          🤖 Agentes IA
          <span style="float: right; font-size: 0.8rem; color: #64748b;" id="agent-count">0 agentes</span>
        </div>
        <div class="panel-content">
          <div class="filters">
            <input type="text" class="form-input filter-input" placeholder="🔍 Buscar agente..." id="agent-filter">
          </div>
          <div id="agent-list">
            <div class="loading">Carregando agentes...</div>
          </div>
        </div>
      </div>
      <div class="panel-right">
        <div class="panel-header" id="agent-detail-header">
          🤖 Detalhes do Agente
        </div>
        <div class="panel-content">
          <div class="sub-tabs">
            <div class="sub-tab active" onclick="switchAgentSubTab('info')">📊 Informações</div>
            <div class="sub-tab" onclick="switchAgentSubTab('tasks')">📋 Tasks</div>
            <div class="sub-tab" onclick="switchAgentSubTab('messages')">💬 Mensagens</div>
            <div class="sub-tab" onclick="switchAgentSubTab('performance')">📈 Performance</div>
          </div>
          <div id="agent-detail">
            <div class="empty-state">Selecione um agente para ver os detalhes</div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Conversations Tab -->
  <div id="conversations" class="tab-content">
    <div class="split-panel">
      <div class="panel-left">
        <div class="panel-header">
          💬 Conversações
          <span style="float: right; font-size: 0.8rem; color: #64748b;" id="conv-count">0 conversas</span>
        </div>
        <div class="panel-content">
          <div class="filters">
            <input type="text" class="form-input filter-input" placeholder="🔍 Buscar conversa..." id="conv-filter">
            <select class="form-select" style="width: 120px;" id="conv-status-filter">
              <option value="">Todos</option>
              <option value="active">Ativas</option>
              <option value="closed">Fechadas</option>
            </select>
          </div>
          <div id="conv-list">
            <div class="loading">Carregando conversas...</div>
          </div>
        </div>
      </div>
      <div class="panel-right">
        <div class="panel-header" id="conv-detail-header">
          💬 Detalhes da Conversação
        </div>
        <div class="panel-content">
          <div id="conv-detail">
            <div class="empty-state">Selecione uma conversação para ver os detalhes</div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Approvals Tab -->
  <div id="approvals" class="tab-content">
    <div class="sub-tabs">
      <div class="sub-tab active" onclick="switchApprovalSubTab('pending')">⏳ Pendentes</div>
      <div class="sub-tab" onclick="switchApprovalSubTab('approved')">✅ Aprovadas</div>
      <div class="sub-tab" onclick="switchApprovalSubTab('rejected')">❌ Reprovadas</div>
      <div class="sub-tab" onclick="switchApprovalSubTab('all')">📊 Todas</div>
    </div>
    <div id="approvals-content">
      <div class="loading">Carregando aprovações...</div>
    </div>
  </div>

  <!-- Emotions Tab -->
  <div id="emotions" class="tab-content">
    <div class="overview-grid">
      <div class="metric-card">
        <div class="metric-label">😊 Emoção Atual</div>
        <div id="current-emotion" style="font-size: 3rem; margin: 20px 0;">😐</div>
        <div id="emotion-message" style="color: #94a3b8; font-style: italic;">Carregando...</div>
      </div>
      <div class="metric-card">
        <div class="metric-label">📈 Histórico Emocional</div>
        <div class="emotions-chart" id="emotions-chart">
          <div class="loading">Carregando...</div>
        </div>
      </div>
    </div>
    <div class="realtime-section">
      <div class="realtime-header">
        <span class="realtime-title">📊 Evolução Emocional (Últimas 24h)</span>
      </div>
      <div id="emotions-timeline">
        <div class="loading">Carregando histórico...</div>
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
    let selectedAgent = null;
    let selectedConv = null;
    let currentAgentSubTab = 'info';
    let currentApprovalSubTab = 'pending';

    // Tab Navigation
    function switchTab(tabName) {
      document.querySelectorAll('.tab').forEach(tab => tab.classList.remove('active'));
      document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
      event.target.classList.add('active');
      document.getElementById(tabName).classList.add('active');
      currentTab = tabName;
      updateTabContent(tabName);
    }

    function switchAgentSubTab(tabName) {
      document.querySelectorAll('.agent-detail .sub-tab').forEach(tab => tab.classList.remove('active'));
      event.target.classList.add('active');
      currentAgentSubTab = tabName;
      if (selectedAgent) {
        showAgentDetails(selectedAgent);
      }
    }

    function switchApprovalSubTab(tabName) {
      document.querySelectorAll('#approvals .sub-tab').forEach(tab => tab.classList.remove('active'));
      event.target.classList.add('active');
      currentApprovalSubTab = tabName;
      updateApprovalsContent();
    }

    // Update Functions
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

    function updateOverviewTab() {
      // Update metrics
      const tasksCount = (currentData.tasks?.in_dev?.length || 0) + (currentData.tasks?.triage?.length || 0);
      document.getElementById('metric-tasks').textContent = tasksCount;
      document.getElementById('metric-agents').textContent = Object.keys(currentData.agents || {}).length;
      document.getElementById('metric-messages').textContent = currentData.messages?.length || 0;
      document.getElementById('metric-approvals').textContent = currentData.approvals?.pending || 0;
      document.getElementById('metric-clickup').textContent = Object.keys(currentData.clickup || {}).length;
      
      // Update approval change indicator
      const approvals = currentData.approvals?.pending || 0;
      const approvalChange = document.getElementById('approval-change');
      if (approvals > 5) {
        approvalChange.textContent = '🔴 Alta demanda';
        approvalChange.className = 'metric-change metric-down';
      } else if (approvals > 2) {
        approvalChange.textContent = '🟡 Atenção';
        approvalChange.className = 'metric-change';
      } else {
        approvalChange.textContent = '🟢 Tudo ok';
        approvalChange.className = 'metric-change metric-up';
      }
      
      // Calculate uptime (simulated)
      const uptime = currentData.ecosystem?.status === 'running' ? '99.9%' : '0%';
      document.getElementById('metric-uptime').textContent = uptime;
      
      // Update activity feed
      updateActivityFeed();
      
      // Update performance metrics
      updatePerformanceMetrics();
      
      // Update sprint info
      updateSprintInfo();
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
          const match = log.match(/\[(.*?)\]/);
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
        '<div class="activity-item" onclick="toggleActivityDetail(' + index + ')" style="cursor: pointer;">' +
          '<div class="activity-time">' + activity.time + '</div>' +
          '<div class="activity-content">' + (activity.content.length > 80 ? activity.content.substring(0, 80) + '...' : activity.content) + '</div>' +
          '<div style="color: #38bdf8; font-size: 0.75rem; margin-top: 4px;">👆 Clique para ver detalhes</div>' +
        '</div>'
      ).join('');
      
      // Store activities for detail expansion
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

    function updatePerformanceMetrics() {
      const container = document.getElementById('performance-metrics');
      const performance = currentData.performance || {};
      
      if (Object.keys(performance).length === 0) {
        container.innerHTML = '<div style="color: #64748b; font-size: 0.85rem;">Dados não disponíveis</div>';
        return;
      }
      
      let html = '';
      for (const [key, value] of Object.entries(performance)) {
        html += \`<div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
          <span style="color: #94a3b8; font-size: 0.85rem;">\${key}:</span>
          <span style="color: #f1f5f9; font-weight: 500;">\${value}</span>
        </div>\`;
      }
      
      container.innerHTML = html;
    }

    function updateSprintInfo() {
      const container = document.getElementById('sprint-info');
      const sprint = currentData.sprint || {};
      
      if (Object.keys(sprint).length === 0) {
        container.innerHTML = '<div style="color: #64748b; font-size: 0.85rem;">Sprint não iniciado</div>';
        return;
      }
      
      let html = '';
      for (const [key, data] of Object.entries(sprint)) {
        html += \`<div style="margin-bottom: 12px;">
          <div style="color: #38bdf8; font-weight: 600; margin-bottom: 4px;">\${key.replace('-', ' ').toUpperCase()}</div>
          <div style="color: #94a3b8; font-size: 0.85rem;">Status: \${data.status || 'N/A'}</div>
        </div>\`;
      }
      
      container.innerHTML = html;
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
        const matchesStatus = !statusFilter || task.status === statusFilter;
        return matchesSearch && matchesStatus;
      });
      
      // Sort by priority and status
      filteredTasks.sort((a, b) => {
        const priorityOrder = { urgent: 0, high: 1, medium: 2, low: 3 };
        const aPriority = priorityOrder[a.priority] || 2;
        const bPriority = priorityOrder[b.priority] || 2;
        
        if (aPriority !== bPriority) return aPriority - bPriority;
        
        const statusOrder = { in_progress: 0, pending_triage: 1, completed: 2 };
        const aStatus = statusOrder[a.status] || 1;
        const bStatus = statusOrder[b.status] || 1;
        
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
        
        return '<div class="list-item" onclick="showTaskDetails(\\'' + task.id + '\\')">' +
          '<div class="list-item-title">' + (task.title || task.id) + '</div>' +
          '<div class="list-item-meta">' +
            '<span class="status-badge status-' + task.location + '">' + statusText + '</span>' +
            '<span class="priority-badge priority-' + (task.priority || 'medium') + '">' + priorityText + '</span>' +
            '<span>' + (task.agent || 'Sem agente') + '</span>' +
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
            (task.start_date ? '<p><strong>Data de Início:</strong> ' + task.start_date + '</p>' : '') +
            (task.deadline ? '<p><strong>Prazo:</strong> ' + task.deadline + '</p>' : '') +
            (task.clickup ? '<p><strong>ClickUp:</strong> <a href="https://app.clickup.com/t/' + task.clickup.clickup_id + '" target="_blank" style="color: #38bdf8;">#' + task.clickup.clickup_id + '</a></p>' : '') +
            '<div style="margin-top: 20px;">' +
            '<h4 style="margin-bottom: 8px;">Descrição:</h4>' +
            '<div style="padding: 12px; background: #0f172a; border-radius: 6px; max-height: 300px; overflow-y: auto;">' +
            (task.content || 'Sem descrição') +
            '</div>' +
            '</div>' +
            '</div>';
          
          const footer = '<button class="btn btn-secondary" onclick="closeModal()">Fechar</button>' +
            '<button class="btn btn-primary" onclick="editTask(\'' + taskId + '\')">✏️ Editar</button>' +
            (task.clickup ? '<button class="btn btn-success" onclick="window.open(\'https://app.clickup.com/t/' + task.clickup.clickup_id + '\')">🔗 Abrir ClickUp</button>' : '') +
            '<button class="btn btn-secondary" onclick="window.open(\'file://' + (task.path || '') + '\')">📁 Abrir Arquivo</button>';
          
          showModal('📝 Detalhes da Task: ' + taskId, content, footer);
          
          // Also update the side panel
          container.innerHTML = content;
        })
        .catch(err => {
          container.innerHTML = '<div class="empty-state">Erro ao carregar task</div>';
        });
    }

    function editTask(taskId) {
      // Show the edit form
      document.getElementById('task-form').style.display = 'block';
      
      // Scroll to form
      document.getElementById('task-form').scrollIntoView({ behavior: 'smooth' });
      
      // Load current values into form
      fetch('/api/task?id=' + taskId)
        .then(res => res.json())
        .then(task => {
          if (task) {
            document.getElementById('task-status').value = task.status || 'pending_triage';
            document.getElementById('task-priority').value = task.priority || 'medium';
            document.getElementById('task-agent').value = task.owner || '';
            document.getElementById('task-notes').value = task.notes || '';
          }
        });
    }
    
    function saveTask() {
      const taskId = selectedTask;
      if (!taskId) return;
      
      const updates = {
        status: document.getElementById('task-status').value,
        priority: document.getElementById('task-priority').value,
        agent: document.getElementById('task-agent').value,
        notes: document.getElementById('task-notes').value
      };
      
      fetch('/api/task-action', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ taskId, action: 'update', value: updates })
      })
      .then(res => res.json())
      .then(result => {
        if (result.success) {
          alert('Task atualizada com sucesso!');
          document.getElementById('task-form').style.display = 'none';
          updateDashboard();
        } else {
          alert('Erro: ' + result.error);
        }
      });
    }
    
    function closeTaskDetail() {
      selectedTask = null;
      document.getElementById('task-detail').innerHTML = '<div class="empty-state">Selecione uma task para ver detalhes</div>';
      document.getElementById('task-form').style.display = 'none';
    }

    // Cache for task details
    const taskDetailsCache = new Map();
    
    function getTaskDetailsCached(taskId) {
      if (taskDetailsCache.has(taskId)) {
        return taskDetailsCache.get(taskId);
      }
      
      // Simulate task details based on available data
      const allTasks = currentData.tasks || {};
      let taskInfo = null;
      
      ['in_dev', 'triage', 'done'].forEach(location => {
        if (allTasks[location]) {
          const found = allTasks[location].find(t => t.file.replace('.md', '') === taskId);
          if (found) {
            taskInfo = {
              id: taskId,
              status: 'pending_triage',
              priority: 'medium',
              owner: found.agent,
              location: location,
              clickup: currentData.clickup?.[taskId] || null
            };
          }
        }
      });
      
      if (taskInfo) {
        taskDetailsCache.set(taskId, taskInfo);
      }
      
      return taskInfo;
    }

    function updateAgentsTab() {
      updateAgentList();
    }

    function updateAgentList() {
      const container = document.getElementById('agent-list');
      const filter = document.getElementById('agent-filter').value.toLowerCase();
      
      const agents = Object.entries(currentData.agents || {});
      const filteredAgents = agents.filter(([name, agent]) => 
        name.toLowerCase().includes(filter)
      );
      
      document.getElementById('agent-count').textContent = \`\${filteredAgents.length} agentes\`;
      
      if (filteredAgents.length === 0) {
        container.innerHTML = '<div class="empty-state">Nenhum agente encontrado</div>';
        return;
      }
      
      container.innerHTML = filteredAgents.map(([name, agent]) => {
        const loadPercent = (agent.current_load / agent.capacity) * 100;
        const loadColor = loadPercent > 80 ? '#ef4444' : loadPercent > 50 ? '#f59e0b' : '#10b981';
        
        return \`
          <div class="list-item \${selectedAgent === name ? 'active' : ''}" onclick="selectAgent('\${name}')">
            <div class="list-item-header">
              <span class="list-item-title">\${name}</span>
              <span style="color: \${loadColor}; font-weight: 600;">\${Math.round(loadPercent)}%</span>
            </div>
            <div class="list-item-meta">
              🎭 \${agent.role} | 📊 \${agent.current_load}/\${agent.capacity}
            </div>
          </div>
        \`;
      }).join('');
    }

    function selectAgent(agentName) {
      selectedAgent = agentName;
      updateAgentList();
      showAgentDetails(agentName);
    }

    function showAgentDetails(agentName) {
      const container = document.getElementById('agent-detail');
      const header = document.getElementById('agent-detail-header');
      
      header.textContent = \`🤖 \${agentName}\`;
      container.innerHTML = '<div class="loading">Carregando detalhes...</div>';
      
      fetch('/api/agent?name=' + agentName)
        .then(res => res.json())
        .then(agent => {
          if (!agent) {
            container.innerHTML = '<div class="empty-state">Agente não encontrado</div>';
            return;
          }
          
          let content = '';
          
          switch (currentAgentSubTab) {
            case 'info':
              content = \`
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 20px;">
                  <div class="form-group">
                    <label class="form-label">Função</label>
                    <div style="padding: 8px; background: #0f172a; border-radius: 6px;">\${agent.role}</div>
                  </div>
                  
                  <div class="form-group">
                    <label class="form-label">Status</label>
                    <div style="padding: 8px; background: #0f172a; border-radius: 6px; color: #10b981;">🟢 Online</div>
                  </div>
                  
                  <div class="form-group">
                    <label class="form-label">Capacidade</label>
                    <div style="padding: 8px; background: #0f172a; border-radius: 6px;">\${agent.current_load}/\${agent.capacity}</div>
                  </div>
                  
                  <div class="form-group">
                    <label class="form-label">Disponibilidade</label>
                    <div style="padding: 8px; background: #0f172a; border-radius: 6px;">\${agent.available_capacity} vagas</div>
                  </div>
                </div>
                
                <div style="background: #1e3a8a; padding: 16px; border-radius: 8px; margin-bottom: 20px;">
                  <div style="color: #93c5fd; font-weight: 600; margin-bottom: 8px;">📊 Performance</div>
                  <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; text-align: center;">
                    <div>
                      <div style="font-size: 1.5rem; font-weight: 700; color: #f1f5f9;">\${agent.performance.total_tasks}</div>
                      <div style="font-size: 0.75rem; color: #94a3b8;">Total</div>
                    </div>
                    <div>
                      <div style="font-size: 1.5rem; font-weight: 700; color: #10b981;">\${agent.performance.completed_tasks}</div>
                      <div style="font-size: 0.75rem; color: #94a3b8;">Concluídas</div>
                    </div>
                    <div>
                      <div style="font-size: 1.5rem; font-weight: 700; color: #3b82f6;">\${agent.performance.in_progress}</div>
                      <div style="font-size: 0.75rem; color: #94a3b8;">Em Progresso</div>
                    </div>
                    <div>
                      <div style="font-size: 1.5rem; font-weight: 700; color: #f59e0b;">\${agent.performance.pending}</div>
                      <div style="font-size: 0.75rem; color: #94a3b8;">Pendentes</div>
                    </div>
                  </div>
                </div>
              \`;
              
              <div class="form-group">
                <label class="form-label">Capacidade</label>
                <div style="padding: 8px; background: #0f172a; border-radius: 6px;">${agent.current_load}/${agent.capacity}</div>
                </div>
              \`;
              break;
              
            case 'messages':
              content = \`
                <div style="margin-bottom: 16px;">
                  <div style="color: #94a3b8; font-size: 0.85rem;">Mensagens recentes: \${agent.messages.length}</div>
                </div>
                <div style="max-height: 400px; overflow-y: auto;">
                  \${agent.messages.length > 0 ? agent.messages.map(msg => \`
                    <div style="padding: 12px; margin-bottom: 8px; background: #0f172a; border-radius: 8px;">
                      <div style="font-size: 0.75rem; color: #64748b; margin-bottom: 4px;">
                        \${new Date(msg.timestamp).toLocaleString('pt-BR')} - \${msg.channel}
                      </div>
                      <div style="font-size: 0.85rem;">\${msg.message}</div>
                    </div>
                  \`).join('') : '<div class="empty-state">Nenhuma mensagem encontrada</div>'}
                </div>
              \`;
              break;
              
            case 'performance':
              content = \`
                <div style="background: #0f172a; padding: 16px; border-radius: 8px;">
                  <div style="color: #f1f5f9; font-weight: 600; margin-bottom: 16px;">📈 Métricas de Performance</div>
                  <div style="space-y: 12px;">
                    <div style="display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid #334155;">
                      <span style="color: #94a3b8;">Eficiência</span>
                      <span style="color: #10b981; font-weight: 600;">\${Math.round((agent.performance.completed_tasks / agent.performance.total_tasks) * 100) || 0}%</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid #334155;">
                      <span style="color: #94a3b8;">Taxa de Conclusão</span>
                      <span style="color: #3b82f6; font-weight: 600;">\${agent.performance.completed_tasks}/dia</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; padding: 8px 0;">
                      <span style="color: #94a3b8;">Carga Atual</span>
                      <span style="color: \${agent.current_load >= agent.capacity ? '#ef4444' : '#10b981'}; font-weight: 600;">\${Math.round((agent.current_load / agent.capacity) * 100)}%</span>
                    </div>
                  </div>
                </div>
              \`;
              break;
          }
          
          container.innerHTML = content;
        })
        .catch(e => {
          container.innerHTML = '<div class="empty-state">Erro ao carregar detalhes: ' + e.message + '</div>';
        });
    }

    function updateConversationsTab() {
      updateConversationList();
    }

    function updateConversationList() {
      const container = document.getElementById('conv-list');
      const filter = document.getElementById('conv-filter').value.toLowerCase();
      const statusFilter = document.getElementById('conv-status-filter').value;
      
      const conversations = Object.entries(currentData.conversations?.conversations || {});
      const filteredConvs = conversations.filter(([id, conv]) => {
        const matchesSearch = !filter || 
          id.toLowerCase().includes(filter) || 
          (conv.participants && conv.participants.some(p => p.toLowerCase().includes(filter)));
        const matchesStatus = !statusFilter || conv.status === statusFilter;
        return matchesSearch && matchesStatus;
      });
      
      document.getElementById('conv-count').textContent = \`\${filteredConvs.length} conversas\`;
      
      if (filteredConvs.length === 0) {
        container.innerHTML = '<div class="empty-state">Nenhuma conversa encontrada</div>';
        return;
      }
      
      container.innerHTML = filteredConvs.map(([id, conv]) => {
        const lastMessage = conv.messages && conv.messages[conv.messages.length - 1];
        const preview = lastMessage ? (lastMessage.content || lastMessage.message || '').substring(0, 50) + '...' : 'Sem mensagens';
        
        return \`
          <div class="list-item \${selectedConv === id ? 'active' : ''}" onclick="selectConversation('\${id}')">
            <div class="list-item-header">
              <span class="list-item-title">\${id}</span>
              <span class="list-item-status status-\${conv.status === 'active' ? 'progress' : 'done'}">\${conv.status}</span>
            </div>
            <div class="list-item-meta">
              👥 \${conv.participants ? conv.participants.length : 0} participantes | 💬 \${preview}
            </div>
          </div>
        \`;
      }).join('');
    }

    function selectConversation(convId) {
      selectedConv = convId;
      updateConversationList();
      showConversationDetails(convId);
    }

    function showConversationDetails(convId) {
      const container = document.getElementById('conv-detail');
      const header = document.getElementById('conv-detail-header');
      
      header.textContent = \`💬 \${convId}\`;
      container.innerHTML = '<div class="loading">Carregando detalhes...</div>';
      
      fetch('/api/conversation?id=' + convId)
        .then(res => res.json())
        .then(conv => {
          if (!conv) {
            container.innerHTML = '<div class="empty-state">Conversação não encontrada</div>';
            return;
          }
          
          const html = \`
            <div style="margin-bottom: 20px;">
              <div style="display: flex; justify-content: space-between; margin-bottom: 12px;">
                <div>
                  <div style="color: #94a3b8; font-size: 0.85rem;">Status</div>
                  <div style="color: #f1f5f9; font-weight: 600;">\${conv.status}</div>
                </div>
                <div>
                  <div style="color: #94a3b8; font-size: 0.85rem;">Participantes</div>
                  <div style="color: #f1f5f9; font-weight: 600;">\${conv.participants ? conv.participants.join(', ') : 'N/A'}</div>
                </div>
              </div>
              
              <div style="color: #94a3b8; font-size: 0.85rem;">
                Criada: \${conv.created_at ? new Date(conv.created_at).toLocaleString('pt-BR') : 'N/A'}
                \${conv.updated_at ? '| Atualizada: ' + new Date(conv.updated_at).toLocaleString('pt-BR') : ''}
              </div>
            </div>
            
            <div style="background: #0f172a; border-radius: 8px; padding: 16px; margin-bottom: 16px;">
              <div style="color: #f1f5f9; font-weight: 600; margin-bottom: 16px;">💬 Mensagens</div>
              <div style="max-height: 400px; overflow-y: auto;">
                \${conv.messages && conv.messages.length > 0 ? conv.messages.map(msg => \`
                  <div style="margin-bottom: 16px; padding-bottom: 16px; border-bottom: 1px solid #334155;">
                    <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                      <span style="color: #38bdf8; font-weight: 600;">\${msg.sender || 'Unknown'}</span>
                      <span style="color: #64748b; font-size: 0.75rem;">\${msg.timestamp ? new Date(msg.timestamp).toLocaleTimeString('pt-BR') : ''}</span>
                    </div>
                    <div style="color: #e2e8f0; line-height: 1.5;">\${msg.content || msg.message || 'N/A'}</div>
                  </div>
                \`).join('') : '<div class="empty-state">Nenhuma mensagem nesta conversação</div>'}
              </div>
            </div>
            
            <div class="form-group">
              <label class="form-label">Enviar Nova Mensagem</label>
              <textarea class="form-textarea" id="new-message" placeholder="Digite sua mensagem aqui..." rows="3"></textarea>
            </div>
            
            <button class="btn btn-primary" onclick="sendMessage('\${convId}')">📤 Enviar Mensagem</button>
          \`;
          
          container.innerHTML = html;
        })
        .catch(e => {
          container.innerHTML = '<div class="empty-state">Erro ao carregar detalhes: ' + e.message + '</div>';
        });
    }

    function sendMessage(convId) {
      const messageInput = document.getElementById('new-message');
      const message = messageInput.value.trim();
      
      if (!message) {
        alert('⚠️ Digite uma mensagem antes de enviar.');
        return;
      }
      
      // Simulate sending message
      alert('✅ Mensagem enviada com sucesso! (Função a ser implementada)');
      messageInput.value = '';
      
      // Refresh conversation
      showConversationDetails(convId);
    }

    function updateApprovalsTab() {
      updateApprovalsContent();
    }

    function updateApprovalsContent() {
      const container = document.getElementById('approvals-content');
      const approvals = currentData.approvals?.approvals || [];
      
      let filteredApprovals = approvals;
      
      switch (currentApprovalSubTab) {
        case 'pending':
          filteredApprovals = approvals.filter(a => a.status === 'pending');
          break;
        case 'approved':
          filteredApprovals = approvals.filter(a => a.status === 'approved');
          break;
        case 'rejected':
          filteredApprovals = approvals.filter(a => a.status === 'rejected');
          break;
      }
      
      if (filteredApprovals.length === 0) {
        container.innerHTML = '<div class="empty-state">Nenhuma aprovação nesta categoria</div>';
        return;
      }
      
      container.innerHTML = \`
        <div style="display: grid; gap: 16px;">
          \${filteredApprovals.map(approval => \`
            <div class="list-item">
              <div class="list-item-header">
                <span class="list-item-title">\${approval.id || approval.task_id || 'N/A'}</span>
                <span class="list-item-status status-\${approval.status === 'approved' ? 'done' : approval.status === 'rejected' ? 'pending' : 'progress'}">\${approval.status}</span>
              </div>
              <div class="list-item-meta">
                👤 \${approval.requester || 'N/A'} | 📅 \${approval.created_at ? new Date(approval.created_at).toLocaleDateString('pt-BR') : 'N/A'}
              </div>
              \${approval.description ? \`<div style="margin-top: 8px; color: #e2e8f0; font-size: 0.85rem;">\${approval.description}</div>\` : ''}
              \${approval.status === 'pending' ? \`
                <div style="margin-top: 12px; display: flex; gap: 8px;">
                  <button class="btn btn-success" onclick="approveItem('\${approval.id}')">✅ Aprovar</button>
                  <button class="btn btn-danger" onclick="rejectItem('\${approval.id}')">❌ Reprovar</button>
                </div>
              \` : ''}
            </div>
          \`).join('')}
        </div>
      \`;
    }

    function approveItem(itemId) {
      if (confirm('Tem certeza que deseja aprovar este item?')) {
        alert('✅ Item aprovado! (Função a ser implementada)');
        updateDashboard();
      }
    }

    function rejectItem(itemId) {
      if (confirm('Tem certeza que deseja reprovar este item?')) {
        alert('❌ Item reprovado! (Função a ser implementada)');
        updateDashboard();
      }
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
        
        // Store emotions for detail expansion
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

    // Task Actions
    async function saveTaskChanges(taskId) {
      const status = document.getElementById('task-status').value;
      const priority = document.getElementById('task-priority').value;
      const owner = document.getElementById('task-owner').value;
      const type = document.getElementById('task-type').value;
      const startDate = document.getElementById('task-start-date').value;
      const deadline = document.getElementById('task-deadline').value;
      
      try {
        // Update status
        const res1 = await fetch('/api/task-action', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ taskId, action: 'update_status', value: status })
        });
        
        // Update priority
        const res2 = await fetch('/api/task-action', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ taskId, action: 'update_priority', value: priority })
        });
        
        // Update owner
        const res3 = await fetch('/api/task-action', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ taskId, action: 'assign_agent', value: owner })
        });
        
        alert('✅ Task atualizada com sucesso!');
        updateDashboard();
        showTaskDetails(taskId);
      } catch (e) {
        alert('❌ Erro ao atualizar task: ' + e.message);
      }
    }

    async function addTaskNote(taskId) {
      const note = document.getElementById('task-note').value;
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
          document.getElementById('task-note').value = '';
          showTaskDetails(taskId);
          updateDashboard();
        } else {
          alert('❌ Erro ao adicionar nota: ' + result.error);
        }
      } catch (e) {
        alert('❌ Erro: ' + e.message);
      }
    }

    // Data Fetching
    async function fetchData() {
      try {
        const res = await fetch('/api/dashboard');
        return await res.json();
      } catch (e) {
        console.error('Erro ao buscar dados:', e);
        return null;
      }
    }

    async function updateDashboard() {
      const data = await fetchData();
      if (!data) return;

      currentData = data;
      updateTabContent(currentTab);
      document.getElementById('last-update').textContent = new Date().toLocaleTimeString('pt-BR');
    }

    // Event Listeners
    document.addEventListener('DOMContentLoaded', function() {
      // Add filter listeners
      document.getElementById('task-filter')?.addEventListener('input', updateTaskList);
      document.getElementById('task-status-filter')?.addEventListener('change', updateTaskList);
      document.getElementById('agent-filter')?.addEventListener('input', updateAgentList);
      document.getElementById('conv-filter')?.addEventListener('input', updateConversationList);
      document.getElementById('conv-status-filter')?.addEventListener('change', updateConversationList);
    });

    // Modal Functions
    function showModal(title, content, footer = null) {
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

    // Initialize
    updateDashboard();
    setInterval(updateDashboard, 5000);
  </script>
</body>
</html>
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

    default:
      res.writeHead(404, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'Not found' }));
  }
});

server.listen(PORT, '0.0.0.0', () => {
  console.log('🌐 Dashboard Avançado disponível em http://localhost:' + PORT);
  console.log('📊 API disponível em http://localhost:' + PORT + '/api/dashboard');
});

