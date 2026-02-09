const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;

// Dados mock dos agentes
const agentsStatus = {
    'AI-JAY': {
        name: 'AI-JAY',
        status: 'active',
        load: 45,
        lastSeen: new Date(),
        ip: '100.100.100.1',
        port: 3001,
        version: '1.0.0',
        capabilities: ['development', 'testing', 'documentation'],
        completed: ['Setup inicial do projeto', 'Configuração do ambiente', 'Documentação da API'],
        upcoming: ['Refatorar módulo de autenticação', 'Implementar testes E2E', 'Otimizar performance'],
        reasoning: 'Foco em refatoração e otimização de performance para o próximo sprint. Priorizando qualidade de código e testes automatizados.',
        conversations: []
    },
    'AI-SOPHIA': {
        name: 'AI-SOPHIA',
        status: 'active',
        load: 30,
        lastSeen: new Date(),
        ip: '100.100.100.2',
        port: 3002,
        version: '1.0.0',
        capabilities: ['analysis', 'research', 'planning'],
        completed: ['Análise de requisitos', 'Pesquisa de mercado', 'Planejamento estratégico'],
        upcoming: ['Análise de concorrência', 'Relatório de viabilidade', 'Proposta técnica'],
        reasoning: 'Análise profunda do mercado e concorrência para fundamentar decisões estratégicas do projeto.',
        conversations: []
    },
    'AI-ORION': {
        name: 'AI-ORION',
        status: 'active',
        load: 60,
        lastSeen: new Date(),
        ip: '100.100.100.3',
        port: 3003,
        version: '1.0.0',
        capabilities: ['infrastructure', 'deployment', 'monitoring'],
        completed: ['Configuração do servidor', 'Setup de CI/CD', 'Monitoramento implementado'],
        upcoming: ['Escalabilidade horizontal', 'Backup automático', 'Alertas avançados'],
        reasoning: 'Preparando infraestrutura para escalabilidade e implementando sistemas de backup e recuperação.',
        conversations: []
    },
    'AI-NEXUS': {
        name: 'AI-NEXUS',
        status: 'idle',
        load: 15,
        lastSeen: new Date(),
        ip: '100.100.100.4',
        port: 3004,
        version: '1.0.0',
        capabilities: ['integration', 'api', 'database'],
        completed: ['Integração com APIs externas', 'Otimização de queries', 'Schema do banco'],
        upcoming: ['Nova API REST', 'Migração de dados', 'Documentação técnica'],
        reasoning: 'Desenvolvendo novas APIs e preparando migração de dados para melhor performance.',
        conversations: []
    },
    'AI-LUNA': {
        name: 'AI-LUNA',
        status: 'active',
        load: 25,
        lastSeen: new Date(),
        ip: '100.100.100.5',
        port: 3005,
        version: '1.0.0',
        capabilities: ['ui', 'ux', 'frontend'],
        completed: ['Design system', 'Componentes reutilizáveis', 'Responsividade'],
        upcoming: ['Novo dashboard', 'Animações', 'Acessibilidade'],
        reasoning: 'Foco em experiência do usuário e acessibilidade, criando interfaces intuitivas e modernas.',
        conversations: []
    }
};

// Dados de tarefas
const tasksData = {
    'AI-JAY': [
        {
            id: 'TASK-001',
            title: 'Refatorar módulo de autenticação',
            description: 'Melhorar segurança e performance do sistema de login',
            status: 'pending',
            priority: 'high',
            progress: 0,
            created: new Date().toISOString(),
            tags: ['security', 'backend']
        }
    ],
    'AI-SOPHIA': [
        {
            id: 'TASK-002',
            title: 'Análise de concorrência',
            description: 'Estudar soluções similares no mercado',
            status: 'in_progress',
            priority: 'medium',
            progress: 45,
            created: new Date().toISOString(),
            tags: ['research', 'analysis']
        }
    ]
};

function getDashboardHTML() {
    const agentCards = Object.values(agentsStatus).map(agent => {
        const statusColor = agent.status === 'active' ? 'green' : 'yellow';
        const loadColor = agent.load > 70 ? 'red' : agent.load > 40 ? 'yellow' : 'green';
        
        return `
        <div class="bg-gray-800 rounded-xl shadow-2xl border border-gray-700 p-6">
            <!-- Header do Agente -->
            <div class="flex items-center justify-between mb-6">
                <div class="flex items-center gap-4">
                    <div class="w-12 h-12 bg-${statusColor}-500/20 rounded-lg flex items-center justify-center">
                        <svg class="w-6 h-6 text-${statusColor}-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                        </svg>
                    </div>
                    <div>
                        <h2 class="text-xl font-bold">${agent.name}</h2>
                        <div class="flex items-center gap-2 text-sm text-gray-400">
                            <span>${agent.current || 'Desenvolvimento'}</span>
                            <span>•</span>
                            <span>${agent.ip} • ${agent.capabilities[0]}</span>
                        </div>
                    </div>
                </div>
                
                <div class="flex items-center gap-4">
                    <div class="flex items-center gap-1 text-${statusColor}-400">
                        <div class="w-2 h-2 bg-${statusColor}-400 rounded-full animate-pulse"></div>
                        <span class="text-xs uppercase">${agent.status}</span>
                    </div>
                    <div class="flex items-center gap-1 text-${loadColor}-400">
                        <div class="w-2 h-2 bg-${loadColor}-400 rounded-full"></div>
                        <span class="text-xs">${agent.load}%</span>
                    </div>
                </div>
            </div>

            <!-- Abas -->
            <div class="mb-4">
                <div class="flex border-b border-gray-700">
                    <button onclick="switchTab('${agent.name}', 'status')" class="tab-button px-3 py-2 text-sm font-medium text-gray-300 hover:text-white border-b-2 border-transparent hover:border-gray-500 ${agent.name}-tab-status active" data-tab="${agent.name}">
                        📊 Status
                    </button>
                    <button onclick="switchTab('${agent.name}', 'tasks')" class="tab-button px-3 py-2 text-sm font-medium text-gray-300 hover:text-white border-b-2 border-transparent hover:border-gray-500 ${agent.name}-tab-tasks" data-tab="${agent.name}">
                        📋 Tarefas
                    </button>
                    <button onclick="switchTab('${agent.name}', 'chat')" class="tab-button px-3 py-2 text-sm font-medium text-gray-300 hover:text-white border-b-2 border-transparent hover:border-gray-500 ${agent.name}-tab-chat" data-tab="${agent.name}">
                        💬 Chat
                    </button>
                    <button onclick="switchTab('${agent.name}', 'logs')" class="tab-button px-3 py-2 text-sm font-medium text-gray-300 hover:text-white border-b-2 border-transparent hover:border-gray-500 ${agent.name}-tab-logs" data-tab="${agent.name}">
                        📝 Logs
                    </button>
                    <button onclick="switchTab('${agent.name}', 'actions')" class="tab-button px-3 py-2 text-sm font-medium text-gray-300 hover:text-white border-b-2 border-transparent hover:border-gray-500 ${agent.name}-tab-actions" data-tab="${agent.name}">
                        ⚙️ Ações
                    </button>
                </div>
            </div>

            <!-- Conteúdo das Abas -->
            <div class="space-y-4">
                <!-- Aba Status -->
                <div id="${agent.name}-content-status" class="tab-content">
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <div>
                            <h3 class="text-sm font-semibold text-gray-300 mb-2">✅ Já fez</h3>
                            <ul class="space-y-1">
                                ${agent.completed.slice(0, 3).map(item => 
                                    `<li class="text-sm text-gray-400 flex items-start gap-2">
                                        <svg class="w-3 h-3 text-green-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                                        </svg>
                                        <span>${item}</span>
                                    </li>`
                                ).join('')}
                            </ul>
                        </div>
                        <div>
                            <h3 class="text-sm font-semibold text-gray-300 mb-2">🔄 Vai fazer</h3>
                            <ul class="space-y-1">
                                ${agent.upcoming.slice(0, 3).map(item => 
                                    `<li class="text-sm text-gray-400 flex items-start gap-2">
                                        <svg class="w-3 h-3 text-blue-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
                                        </svg>
                                        <span>${item}</span>
                                    </li>`
                                ).join('')}
                            </ul>
                        </div>
                    </div>

                    <div class="mb-4">
                        <h3 class="text-sm font-semibold text-gray-300 mb-2">🧠 Raciocínio</h3>
                        <p class="text-sm text-gray-400">${agent.reasoning}</p>
                    </div>

                    <div class="mb-4">
                        <h3 class="text-sm font-semibold text-gray-300 mb-2">⚡ Capacidades</h3>
                        <div class="flex flex-wrap gap-2">
                            ${agent.capabilities.map(cap => 
                                `<span class="px-2 py-1 bg-gray-700 text-gray-300 text-xs rounded">${cap}</span>`
                            ).join('')}
                        </div>
                    </div>

                    <div>
                        <h3 class="text-sm font-semibold text-gray-300 mb-2">ℹ️ Informações do Sistema</h3>
                        <div class="bg-gray-700/30 rounded-lg p-3">
                            <div class="grid grid-cols-2 gap-4 text-xs">
                                <div><span class="text-gray-400">Endereço:</span> <span class="text-white">${agent.ip}</span></div>
                                <div><span class="text-gray-400">Porta:</span> <span class="text-white">${agent.port}</span></div>
                                <div><span class="text-gray-400">Versão:</span> <span class="text-white">${agent.version}</span></div>
                                <div><span class="text-gray-400">Última atualização:</span> <span class="text-white">${new Date(agent.lastUpdate).toLocaleTimeString('pt-BR')}</span></div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Aba Tarefas -->
                <div id="${agent.name}-content-tasks" class="tab-content hidden">
                    <div class="flex items-center justify-between mb-4">
                        <h3 class="text-sm font-semibold text-gray-300">📋 Tarefas (${tasksData[agent.name] ? tasksData[agent.name].length : 0})</h3>
                        <button onclick="openTaskModal('${agent.name}')" class="px-3 py-1 bg-green-600 hover:bg-green-700 text-white text-sm rounded">
                            + Nova Tarefa
                        </button>
                    </div>
                    <div class="space-y-2">
                        ${(tasksData[agent.name] && tasksData[agent.name].length > 0) ? tasksData[agent.name].map(task => `
                            <div class="bg-gray-700/50 rounded-lg p-3 hover:bg-gray-700 cursor-pointer">
                                <div class="flex items-center justify-between mb-2">
                                    <span class="text-sm font-medium text-yellow-400">${task.status.replace('_', ' ')}</span>
                                    <span class="text-xs px-2 py-1 bg-red-500/20 text-red-400 rounded">${task.priority.toUpperCase()}</span>
                                </div>
                                <div class="text-sm text-gray-300 mb-1">${task.title}</div>
                                <div class="text-xs text-gray-500">${task.description}</div>
                                <div class="w-full bg-gray-600 rounded-full h-1.5 mt-2">
                                    <div class="bg-yellow-500 h-1.5 rounded-full" style="width: ${task.progress}%"></div>
                                </div>
                            </div>
                        `).join('') : '<div class="text-center py-8 text-gray-500"><p>Nenhuma tarefa encontrada</p></div>'}
                    </div>
                </div>

                <!-- Aba Chat -->
                <div id="${agent.name}-content-chat" class="tab-content hidden">
                    <div class="space-y-3">
                        <div class="bg-gray-900 rounded-lg p-4 max-h-64 overflow-y-auto">
                            <h4 class="text-sm font-semibold text-gray-300 mb-3">Conversas Anteriores</h4>
                            <div class="space-y-3" id="chat-${agent.name}">
                                <div class="text-center text-gray-500 text-sm">Nenhuma conversa ainda</div>
                            </div>
                        </div>
                        <div class="flex gap-2">
                            <input type="text" id="chat-input-${agent.name}" placeholder="Enviar mensagem..." 
                                class="flex-1 px-3 py-2 bg-gray-800 text-white rounded border border-gray-700 focus:border-blue-500 focus:outline-none">
                            <button onclick="sendMessage('${agent.name}')" class="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded">
                                Enviar
                            </button>
                        </div>
                    </div>
                </div>

                <!-- Aba Logs -->
                <div id="${agent.name}-content-logs" class="tab-content hidden">
                    <div class="space-y-3">
                        <div class="flex items-center justify-between mb-4">
                            <h3 class="text-sm font-semibold text-gray-300">📝 Logs do Sistema</h3>
                            <button onclick="reloadLogs('${agent.name}')" class="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white text-sm rounded">
                                🔄 Recarregar
                            </button>
                        </div>
                        <div class="bg-gray-900 rounded-lg p-4 max-h-96 overflow-y-auto">
                            <div id="logs-content-${agent.name}" class="font-mono text-xs space-y-1">
                                <div class="text-gray-500 text-center py-8">Carregando logs...</div>
                            </div>
                        </div>
                        <div class="flex items-center justify-center gap-4 text-xs">
                            <label class="flex items-center gap-2 text-gray-400">
                                <input type="checkbox" checked> Auto-refresh (30s)
                            </label>
                            <select class="px-2 py-1 bg-gray-700 text-white rounded">
                                <option>Todos os níveis</option>
                                <option>Apenas erros</option>
                            </select>
                        </div>
                    </div>
                </div>

                <!-- Aba Ações -->
                <div id="${agent.name}-content-actions" class="tab-content hidden">
                    <div class="space-y-3">
                        <h3 class="text-sm font-semibold text-gray-300">⚙️ Comandos Administrativos</h3>
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                            <button onclick="executeCommand('${agent.name}', 'restart')" class="bg-gray-700/50 hover:bg-gray-700 rounded-lg p-3 text-left">
                                <div class="text-green-400 mb-1">🔄</div>
                                <div class="font-medium text-white">Reiniciar Agente</div>
                                <div class="text-xs text-gray-400">Reinicia o serviço do agente</div>
                            </button>
                            <button onclick="executeCommand('${agent.name}', 'status')" class="bg-gray-700/50 hover:bg-gray-700 rounded-lg p-3 text-left">
                                <div class="text-blue-400 mb-1">📊</div>
                                <div class="font-medium text-white">Ver Status</div>
                                <div class="text-xs text-gray-400">Obtém status detalhado</div>
                            </button>
                            <button onclick="executeCommand('${agent.name}', 'logs')" class="bg-gray-700/50 hover:bg-gray-700 rounded-lg p-3 text-left">
                                <div class="text-orange-400 mb-1">📝</div>
                                <div class="font-medium text-white">Ver Logs</div>
                                <div class="text-xs text-gray-400">Abre logs do sistema</div>
                            </button>
                            <button onclick="executeCommand('${agent.name}', 'health')" class="bg-gray-700/50 hover:bg-gray-700 rounded-lg p-3 text-left">
                                <div class="text-purple-400 mb-1">❤️</div>
                                <div class="font-medium text-white">Health Check</div>
                                <div class="text-xs text-gray-400">Verifica saúde do agente</div>
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div class="pt-2 border-t border-gray-700">
                <div class="flex items-center justify-between text-xs text-gray-500">
                    <span>Última atualização</span>
                    <span>${new Date(agent.lastSeen).toLocaleString('pt-BR')}</span>
                </div>
            </div>
        </div>`;
    }).join('');

    return `
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>🌐 Dashboard de Rede - Agentes IA (Final)</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <style>
        .tab-content { display: none; }
        .tab-content.active { display: block; }
        .tab-button { border-bottom: 2px solid transparent; }
        .tab-button.active { border-color: #3b82f6; color: white; }
    </style>
</head>
<body class="bg-gray-900 text-white min-h-screen">
    <div class="container mx-auto p-6">
        <header class="mb-8">
            <div class="flex items-center justify-between">
                <div>
                    <h1 class="text-3xl font-bold">Dashboard de Rede Neural</h1>
                    <p class="text-gray-400">Interface estável com chat em tempo real</p>
                </div>
                <div class="flex items-center gap-2">
                    <div class="flex items-center gap-2 px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-sm">
                        <div class="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                        Rede Segura
                    </div>
                    <div class="flex items-center gap-2 px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full text-sm">
                        <span id="agent-count">${Object.keys(agentsStatus).length}</span> Agentes
                    </div>
                    <span id="last-update" class="text-gray-400 text-sm"></span>
                </div>
            </div>
        </header>

        <main class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            ${agentCards}
        </main>
    </div>

    <!-- Modal de Tarefas -->
    <div id="task-modal" class="fixed inset-0 bg-black bg-opacity-50 hidden items-center justify-center z-50">
        <div class="bg-gray-800 rounded-xl shadow-2xl border border-gray-700 w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
            <div class="p-6">
                <div class="flex items-center justify-between mb-6">
                    <h2 id="task-modal-title" class="text-2xl font-bold text-white">Nova Tarefa</h2>
                    <button onclick="closeTaskModal()" class="text-gray-400 hover:text-white transition">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                        </svg>
                    </button>
                </div>

                <form id="task-form" class="space-y-4">
                    <input type="hidden" id="task-id" value="">
                    <input type="hidden" id="task-agent" value="">
                    
                    <div>
                        <label class="block text-sm font-medium text-gray-300 mb-2">Título *</label>
                        <input type="text" id="task-title" required
                            class="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
                            placeholder="Digite o título da tarefa">
                    </div>

                    <div>
                        <label class="block text-sm font-medium text-gray-300 mb-2">Descrição *</label>
                        <textarea id="task-description" required rows="3"
                            class="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none transition resize-none"
                            placeholder="Descreva a tarefa detalhadamente"></textarea>
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label class="block text-sm font-medium text-gray-300 mb-2">Status</label>
                            <select id="task-status" 
                                class="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none transition">
                                <option value="pending">Pendente</option>
                                <option value="in_progress">Em Progresso</option>
                                <option value="completed">Concluída</option>
                                <option value="cancelled">Cancelada</option>
                            </select>
                        </div>

                        <div>
                            <label class="block text-sm font-medium text-gray-300 mb-2">Prioridade</label>
                            <select id="task-priority"
                                class="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none transition">
                                <option value="low">Baixa</option>
                                <option value="medium">Média</option>
                                <option value="high">Alta</option>
                                <option value="critical">Crítica</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label class="block text-sm font-medium text-gray-300 mb-2">Progresso (%)</label>
                        <div class="flex items-center gap-4">
                            <input type="range" id="task-progress" min="0" max="100" value="0"
                                class="flex-1 h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer">
                            <span id="progress-value" class="text-sm font-medium text-gray-300 w-12 text-right">0%</span>
                        </div>
                    </div>

                    <div>
                        <label class="block text-sm font-medium text-gray-300 mb-2">Tags</label>
                        <input type="text" id="task-tags"
                            class="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
                            placeholder="Separe as tags com vírgula (ex: backend, api, urgent)">
                    </div>

                    <div class="flex items-center justify-end gap-3 pt-4 border-t border-gray-700">
                        <button type="button" onclick="closeTaskModal()"
                            class="px-6 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg transition">
                            Cancelar
                        </button>
                        <button type="submit"
                            class="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition flex items-center gap-2">
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                            </svg>
                            Salvar Tarefa
                        </button>
                    </div>
                </form>
            </div>
        </div>
    </div>

    <script>
        // Estado global
        let currentAgent = '';
        let currentTaskId = null;
        let isEditingTask = false;

        // Função de troca de abas - CORRIGIDA
        function switchTab(agentName, tabName) {
            // Esconder todas as abas do agente
            const contents = document.querySelectorAll('[id^="' + agentName + '-content-"]');
            contents.forEach(content => content.classList.remove('active'));
            
            // Remover active de todos os botões do agente
            const buttons = document.querySelectorAll('[class*="' + agentName + '-tab-"]');
            buttons.forEach(button => button.classList.remove('active'));
            
            // Mostrar aba selecionada
            const targetContent = document.getElementById(agentName + '-content-' + tabName);
            if (targetContent) {
                targetContent.classList.add('active');
            }
            
            // Adicionar active ao botão clicado
            const targetButton = document.querySelector('.' + agentName + '-tab-' + tabName);
            if (targetButton) {
                targetButton.classList.add('active');
            }

            // Carregar logs automaticamente ao abrir aba de logs
            if (tabName === 'logs') {
                setTimeout(() => reloadLogs(agentName), 100);
            }
        }

        // Funções do Modal de Tarefas
        function openTaskModal(agentName, taskId = null) {
            currentAgent = agentName;
            currentTaskId = taskId;
            isEditingTask = taskId !== null;
            
            const modal = document.getElementById('task-modal');
            const title = document.getElementById('task-modal-title');
            const form = document.getElementById('task-form');
            
            // Limpar formulário
            form.reset();
            document.getElementById('task-id').value = taskId || 'TASK-' + Date.now();
            document.getElementById('task-agent').value = agentName;
            document.getElementById('progress-value').textContent = '0%';
            
            if (isEditingTask && tasksData[agentName]) {
                const task = tasksData[agentName].find(t => t.id === taskId);
                if (task) {
                    title.textContent = 'Editar Tarefa';
                    document.getElementById('task-title').value = task.title || '';
                    document.getElementById('task-description').value = task.description || '';
                    document.getElementById('task-status').value = task.status || 'pending';
                    document.getElementById('task-priority').value = task.priority || 'medium';
                    document.getElementById('task-progress').value = task.progress || 0;
                    document.getElementById('progress-value').textContent = (task.progress || 0) + '%';
                    document.getElementById('task-tags').value = task.tags ? task.tags.join(', ') : '';
                }
            } else {
                title.textContent = 'Nova Tarefa';
            }
            
            modal.classList.remove('hidden');
            modal.classList.add('flex');
        }

        function closeTaskModal() {
            const modal = document.getElementById('task-modal');
            modal.classList.add('hidden');
            modal.classList.remove('flex');
            
            // Atualizar lista de tarefas
            updateTasksList(currentAgent);
        }

        function updateTasksList(agentName) {
            const tasksContainer = document.getElementById(agentName + '-content-tasks');
            if (!tasksContainer) return;
            
            const tasks = tasksData[agentName] || [];
            const tasksHtml = tasks.length > 0 ? tasks.map(task => {
                const statusColors = {
                    'pending': 'yellow',
                    'in_progress': 'blue',
                    'completed': 'green',
                    'cancelled': 'red'
                };
                const color = statusColors[task.status] || 'gray';
                const icon = task.status === 'completed' ? '✓' : task.status === 'in_progress' ? '⟳' : '○';
                
                return \`
                    <div class="bg-gray-700/50 rounded-lg p-3 hover:bg-gray-700 cursor-pointer transition" onclick="openTaskModal('\${agentName}', '\${task.id}')">
                        <div class="flex items-center justify-between mb-2">
                            <div class="flex items-center gap-2">
                                <span class="text-sm">\${icon}</span>
                                <span class="text-sm font-medium text-\${color}-400">\${task.status.replace('_', ' ')}</span>
                                <span class="text-sm text-gray-400">\${task.progress}%</span>
                                <span class="text-xs px-2 py-1 bg-red-500/20 text-red-400 rounded">\${task.priority.toUpperCase()}</span>
                            </div>
                        </div>
                        <div class="text-sm text-gray-300 mb-1">\${task.title}</div>
                        <div class="text-xs text-gray-500 mb-2">\${task.description}</div>
                        <div class="text-xs text-gray-500">\${task.id}</div>
                        <div class="w-full bg-gray-600 rounded-full h-1.5 mt-2">
                            <div class="bg-\${color}-500 h-1.5 rounded-full transition-all duration-300" style="width: \${task.progress}%"></div>
                        </div>
                    </div>
                \`;
            }).join('') : '<div class="text-center py-8 text-gray-500"><p>Nenhuma tarefa encontrada</p></div>';
            
            // Atualizar o conteúdo da área de tarefas
            const tasksListDiv = tasksContainer.querySelector('.space-y-2');
            if (tasksListDiv) {
                tasksListDiv.innerHTML = tasksHtml;
            }
        }

        // Salvar tarefa
        document.getElementById('task-form').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const taskData = {
                id: document.getElementById('task-id').value,
                title: document.getElementById('task-title').value,
                description: document.getElementById('task-description').value,
                status: document.getElementById('task-status').value,
                priority: document.getElementById('task-priority').value,
                progress: parseInt(document.getElementById('task-progress').value),
                tags: document.getElementById('task-tags').value.split(',').map(tag => tag.trim()).filter(tag => tag),
                created: new Date().toISOString(),
                updated: new Date().toISOString()
            };
            
            if (!tasksData[currentAgent]) {
                tasksData[currentAgent] = [];
            }
            
            if (isEditingTask) {
                const taskIndex = tasksData[currentAgent].findIndex(t => t.id === currentTaskId);
                if (taskIndex !== -1) {
                    tasksData[currentAgent][taskIndex] = { ...tasksData[currentAgent][taskIndex], ...taskData };
                }
            } else {
                tasksData[currentAgent].push(taskData);
            }
            
            closeTaskModal();
        });

        // Atualizar progresso em tempo real
        document.getElementById('task-progress').addEventListener('input', function(e) {
            document.getElementById('progress-value').textContent = e.target.value + '%';
        });

        // Função de enviar mensagem
        function sendMessage(agentName) {
            const input = document.getElementById('chat-input-' + agentName);
            const message = input.value.trim();
            
            if (!message) return;
            
            const chatContainer = document.getElementById('chat-' + agentName);
            
            // Adicionar mensagem do usuário
            const userMessage = document.createElement('div');
            userMessage.className = 'border-l-2 border-blue-500 pl-3';
            userMessage.innerHTML = 
                '<div class="flex items-center gap-2 text-xs text-gray-500 mb-1">' +
                '<span class="font-medium text-blue-400">Você</span>' +
                '<span>' + new Date().toLocaleString('pt-BR') + '</span>' +
                '</div>' +
                '<div class="text-sm text-gray-300">' + message + '</div>';
            
            chatContainer.appendChild(userMessage);
            
            // Limpar input
            input.value = '';
            
            // Simular resposta do agente
            setTimeout(() => {
                const responses = [
                    'Mensagem recebida! Estou processando sua solicitação.',
                    'Entendido! Vou trabalhar nisso.',
                    'Ótima ideia! Vou implementar essa funcionalidade.',
                    'Recebido! Analisando os requisitos...',
                    'Perfeito! Iniciando o trabalho agora mesmo.'
                ];
                
                const response = responses[Math.floor(Math.random() * responses.length)];
                
                const agentMessage = document.createElement('div');
                agentMessage.className = 'border-l-2 border-green-500 pl-3';
                agentMessage.innerHTML = 
                    '<div class="flex items-center gap-2 text-xs text-gray-500 mb-1">' +
                    '<span class="font-medium text-green-400">' + agentName + '</span>' +
                    '<span>' + new Date().toLocaleString('pt-BR') + '</span>' +
                    '</div>' +
                    '<div class="text-sm text-gray-300">' + response + '</div>';
                
                chatContainer.appendChild(agentMessage);
                chatContainer.scrollTop = chatContainer.scrollHeight;
            }, 1000 + Math.random() * 2000);
            
            chatContainer.scrollTop = chatContainer.scrollHeight;
        }

        // Função de recarregar logs - MELHORADA
        function reloadLogs(agentName) {
            const logsContainer = document.getElementById('logs-content-' + agentName);
            if (!logsContainer) return;
            
            // Mostrar loading
            logsContainer.innerHTML = '<div class="text-gray-500 text-center py-4">🔄 Carregando logs...</div>';
            
            // Simular carregamento assíncrono
            setTimeout(() => {
                const sampleLogs = [
                    { timestamp: new Date().toISOString(), level: 'INFO', message: 'Agente ' + agentName + ' iniciado com sucesso' },
                    { timestamp: new Date().toISOString(), level: 'INFO', message: 'Conectado ao servidor mothership' },
                    { timestamp: new Date().toISOString(), level: 'WARNING', message: 'Uso de memória acima de 70%' },
                    { timestamp: new Date().toISOString(), level: 'INFO', message: 'Tarefa sincronizada: TASK-' + Math.floor(Math.random() * 1000) },
                    { timestamp: new Date().toISOString(), level: 'ERROR', message: 'Falha ao conectar com serviço externo' },
                    { timestamp: new Date().toISOString(), level: 'INFO', message: 'Heartbeat enviado para rede' },
                    { timestamp: new Date().toISOString(), level: 'DEBUG', message: 'Executando verificação de estado' },
                    { timestamp: new Date().toISOString(), level: 'INFO', message: 'Status atualizado para online' }
                ];
                
                logsContainer.innerHTML = sampleLogs.map(log => {
                    const colorClass = log.level === 'ERROR' ? 'text-red-400' : 
                                      log.level === 'WARNING' ? 'text-yellow-400' : 
                                      log.level === 'SUCCESS' ? 'text-green-400' : 'text-gray-400';
                    
                    return '<div class="' + colorClass + '">[' + new Date(log.timestamp).toLocaleTimeString('pt-BR') + '] ' + log.message + '</div>';
                }).join('');
            }, 500);
        }

        // Função de executar comando
        function executeCommand(agentName, command) {
            const messages = {
                'restart': '🔄 Reiniciando agente ' + agentName + '...',
                'status': '📊 Obtendo status detalhado de ' + agentName + '...',
                'logs': '📝 Abrindo logs do sistema para ' + agentName + '...',
                'health': '❤️ Verificando saúde do agente ' + agentName + '...'
            };
            
            alert(messages[command] || 'Executando comando: ' + command);
        }

        // Atualizar timestamp
        function updateLastUpdate() {
            document.getElementById('last-update').textContent = 'Última atualização: ' + new Date().toLocaleTimeString('pt-BR');
        }

        // Inicialização
        document.addEventListener('DOMContentLoaded', function() {
            updateLastUpdate();
            setInterval(updateLastUpdate, 30000);
            
            // Carregar logs iniciais para todos os agentes
            setTimeout(() => {
                Object.keys(agentsStatus).forEach(agentName => {
                    reloadLogs(agentName);
                });
            }, 1000);
        });
    </script>
</body>
</html>`;
}

// Criar servidor HTTP
const server = http.createServer((req, res) => {
    // CORS
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        res.writeHead(200);
        res.end();
        return;
    }

    const url = req.url;
    
    if (url === '/' || url === '/dashboard') {
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(getDashboardHTML());
    } else if (url === '/api/agents') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(agentsStatus));
    } else {
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Not found' }));
    }
});

server.listen(PORT, '0.0.0.0', () => {
    console.log('🌐 Dashboard Final rodando em http://localhost:' + PORT);
    console.log('🎨 Interface estável com chat em tempo real');
    console.log('🤖 ' + Object.keys(agentsStatus).length + ' agentes descobertos');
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
