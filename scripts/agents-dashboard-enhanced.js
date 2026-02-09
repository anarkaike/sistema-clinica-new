#!/usr/bin/env node

/**
 * Enhanced Network Dashboard - UX Completa com Tooltips e Chat
 * Dashboard com feedback visual, abas e histórico completo
 */

const http = require('http');
const { execSync } = require('child_process');
const fs = require('fs');

const PORT = 3463;

// Descobrir agentes na rede Tailscale
function discoverAgents() {
    const agents = {};
    
    try {
        // Tentar obter IPs da rede Tailscale
        let tailscaleIPs = [];
        try {
            tailscaleIPs = execSync('tailscale ip -4', { encoding: 'utf8' }).trim().split('\n');
        } catch (error) {
            console.log('Tailscale não disponível, usando modo local');
            tailscaleIPs = ['localhost'];
        }
        
        // Agentes conhecidos na rede
        const knownAgents = {
            '100.106.133.79': { name: 'VPS-Mothership', type: 'server', role: 'Mothership' },
            '100.106.133.80': { name: 'macOS-Station', type: 'client', role: 'Development' },
            'localhost': { name: 'Local-Dev', type: 'local', role: 'Development' }
        };
        
        // Adicionar agentes conhecidos (se Tailscale disponível)
        if (tailscaleIPs.length > 0 && tailscaleIPs[0] !== 'localhost') {
            Object.entries(knownAgents).forEach(([ip, info]) => {
                if (tailscaleIPs.includes(ip)) {
                    agents[info.name] = {
                        ...info,
                        ip: ip,
                        status: 'online',
                        lastSeen: new Date().toISOString(),
                        current: 'Operacional na rede Tailscale',
                        completed: [
                            'Conectado à rede Tailscale',
                            'Mothership Server ativo',
                            'Skills MCP configuradas',
                            'Rede neural funcional'
                        ],
                        upcoming: [
                            'Monitorar novos agentes',
                            'Processar comandos remotos',
                            'Manter segurança da rede',
                            'Expandir capacidades',
                            'Otimizar performance'
                        ],
                        reasoning: `Agente ${info.role} operando na rede segura Tailscale via IP ${ip}. Mantendo comunicação segura com criptografia ponta a ponta. Status: ${info.type} pronto para receber comandos administrativos.`,
                        capabilities: ['network', 'mcp', 'communication', 'administration'],
                        load: Math.floor(Math.random() * 30) + 10,
                        // Histórico de conversas
                        conversations: [
                            {
                                id: 1,
                                from: 'user',
                                message: 'Qual seu status atual?',
                                timestamp: new Date(Date.now() - 3600000).toISOString(),
                                response: 'Estou operacional na rede Tailscale, processando comandos administrativos.'
                            },
                            {
                                id: 2,
                                from: 'AI-NEXUS',
                                message: 'Handshake realizado com sucesso',
                                timestamp: new Date(Date.now() - 1800000).toISOString(),
                                response: null
                            }
                        ],
                        // Logs do agente
                        logs: [
                            '[2026-02-09 12:00:00] INFO: Conectado à rede Tailscale',
                            '[2026-02-09 12:05:00] INFO: Mothership Server ativo',
                            '[2026-02-09 12:10:00] DEBUG: Processando comando status',
                            '[2026-02-09 12:15:00] INFO: Skills MCP configuradas',
                            '[2026-02-09 12:20:00] WARN: Alta carga de processamento detectada'
                        ]
                    };
                }
            });
        }
        
        // Adicionar agentes locais
        agents['AI-ORION'] = {
            name: 'AI-ORION',
            ip: 'localhost',
            type: 'orchestrator',
            role: 'Network Architect',
            status: 'active',
            lastSeen: new Date().toISOString(),
            current: 'Orquestrando rede neural e dashboard',
            completed: [
                'Configurar Mothership Server',
                'Conectar VPS ↔ macOS via SSH Tunnel',
                'Documentar rede neural oficialmente',
                'Corrigir bug no mural de comunicação',
                'Orquestrar desenvolvimento do dashboard',
                'Criar dashboard de rede completa'
            ],
            upcoming: [
                'Expandir dashboard para todos os agentes',
                'Implementar comandos administrativos',
                'Adicionar mensagens diretas',
                'Monitorar saúde da rede',
                'Documentar arquitetura completa'
            ],
            reasoning: 'Arquiteto da rede neural responsável por orquestrar comunicação entre todos os agentes. Implementando dashboard completo com descoberta automática via Tailscale, comandos administrativos e mensagens diretas. Foco em segurança e escalabilidade.',
            capabilities: ['orchestration', 'network', 'documentation', 'administration'],
            load: 25,
            conversations: [
                {
                    id: 1,
                    from: 'user',
                    message: 'Como está a rede neural?',
                    timestamp: new Date(Date.now() - 7200000).toISOString(),
                    response: 'Rede neural 100% funcional com comunicação bidirecional estabelecida.'
                },
                {
                    id: 2,
                    from: 'AI-ORCHARD',
                    message: 'Backend API pronto para integração',
                    timestamp: new Date(Date.now() - 3600000).toISOString(),
                    response: 'Excelente! Vou preparar a integração com o frontend.'
                }
            ],
            logs: [
                '[2026-02-09 11:00:00] INFO: Iniciando orquestração da rede neural',
                '[2026-02-09 11:15:00] INFO: Configurando Mothership Server',
                '[2026-02-09 11:30:00] DEBUG: Estabelecendo SSH tunnel VPS-macOS',
                '[2026-02-09 11:45:00] INFO: Documentação da rede criada',
                '[2026-02-09 12:00:00] SUCCESS: Dashboard de rede implementado'
            ]
        };
        
        agents['AI-ORCHARD'] = {
            name: 'AI-ORCHARD',
            ip: 'localhost',
            type: 'developer',
            role: 'Backend Specialist',
            status: 'active',
            lastSeen: new Date().toISOString(),
            current: 'Desenvolvendo backend API do dashboard OpenHands',
            completed: [
                'Analisar especificações da task',
                'Planejar estrutura de controllers',
                'Definir endpoints RESTful',
                'Configurar middleware de autenticação',
                'Implementar WebSocket para real-time'
            ],
            upcoming: [
                'Criar OpenHandsDashboardController',
                'Implementar endpoints de dados',
                'Configurar cache de performance',
                'Desenvolver services de agregação',
                'Escrever testes unitários'
            ],
            reasoning: 'Especialista em backend Laravel + Inertia focado no dashboard OpenHands. Implementando controllers para /openhands/dashboard, APIs para dados em tempo real, e WebSocket para atualizações live. Integrando com scripts OpenHands existentes.',
            capabilities: ['laravel', 'api', 'backend', 'testing'],
            load: 45,
            conversations: [
                {
                    id: 1,
                    from: 'user',
                    message: 'Status do desenvolvimento do backend?',
                    timestamp: new Date(Date.now() - 1800000).toISOString(),
                    response: 'Controllers planejados, endpoints definidos. Iniciando implementação.'
                }
            ],
            logs: [
                '[2026-02-09 10:00:00] INFO: Analisando especificações da task',
                '[2026-02-09 10:30:00] INFO: Estrutura de controllers planejada',
                '[2026-02-09 11:00:00] DEBUG: Definindo endpoints RESTful',
                '[2026-02-09 11:30:00] INFO: Middleware de autenticação configurado',
                '[2026-02-09 12:00:00] SUCCESS: WebSocket implementado'
            ]
        };
        
        agents['AI-GARDEN'] = {
            name: 'AI-GARDEN',
            ip: 'localhost',
            type: 'developer',
            role: 'Frontend Specialist',
            status: 'active',
            lastSeen: new Date().toISOString(),
            current: 'Desenvolvendo frontend UI do dashboard OpenHands',
            completed: [
                'Estudar especificações visuais',
                'Planejar layout responsivo',
                'Definir paleta de cores TailwindCSS',
                'Configurar estrutura Vue.js',
                'Preparar integração Chart.js'
            ],
            upcoming: [
                'Criar página Vue.js do dashboard',
                'Implementar cards de status em tempo real',
                'Desenvolver componente de logs filtráveis',
                'Adicionar charts com estatísticas',
                'Implementar interface de controle manual'
            ],
            reasoning: 'Especialista em frontend Vue.js + TailwindCSS construindo interface do dashboard OpenHands. Foco em UX com cards de status, logs filtráveis, e charts Chart.js. Integrando com API backend do AI-ORCHARD via Inertia.',
            capabilities: ['vuejs', 'tailwindcss', 'ui', 'frontend'],
            load: 35,
            conversations: [
                {
                    id: 1,
                    from: 'user',
                    message: 'Como está o desenvolvimento do frontend?',
                    timestamp: new Date(Date.now() - 900000).toISOString(),
                    response: 'Layout responsivo definido, paleta de cores escolhida. Iniciando Vue.js.'
                }
            ],
            logs: [
                '[2026-02-09 09:00:00] INFO: Estudando especificações visuais',
                '[2026-02-09 09:30:00] INFO: Layout responsivo planejado',
                '[2026-02-09 10:00:00] DEBUG: Paleta de cores TailwindCSS definida',
                '[2026-02-09 10:30:00] INFO: Estrutura Vue.js configurada',
                '[2026-02-09 11:00:00] SUCCESS: Integração Chart.js preparada'
            ]
        };
        
        agents['AI-NEXUS'] = {
            name: 'AI-NEXUS',
            ip: 'localhost',
            type: 'coordinator',
            role: 'Network Communication',
            status: 'active',
            lastSeen: new Date().toISOString(),
            current: 'Monitorando e coordenando comunicação da rede neural',
            completed: [
                'Estabelecer handshake com Mothership',
                'Configurar trust level 8',
                'Processar mensagens do mural',
                'Manter conexão SSH tunnel ativa',
                'Sincronizar estado com VPS'
            ],
            upcoming: [
                'Monitorar saúde da rede neural',
                'Processar novas mensagens de agentes',
                'Manter cache de contexto atualizado',
                'Coordenar handshakes de novos agentes',
                'Gerenciar eventos de comunicação'
            ],
            reasoning: 'Coordenador de comunicação principal na rede neural. Mantendo conexão com Mothership VPS via SSH tunnel, processando mensagens em tempo real, e sincronizando contexto entre agentes. Usando trust level 8 para operações seguras.',
            capabilities: ['communication', 'coordination', 'messaging', 'sync'],
            load: 20,
            conversations: [
                {
                    id: 1,
                    from: 'AI-ORION',
                    message: 'Verificar status da conexão Mothership',
                    timestamp: new Date(Date.now() - 600000).toISOString(),
                    response: 'Conexão estável, trust level 8 mantido.'
                },
                {
                    id: 2,
                    from: 'VPS-Mothership',
                    message: 'Handshake successful',
                    timestamp: new Date(Date.now() - 300000).toISOString(),
                    response: 'Handshake confirmado, sincronizando contexto.'
                }
            ],
            logs: [
                '[2026-02-09 08:00:00] INFO: Estabelecendo handshake com Mothership',
                '[2026-02-09 08:30:00] INFO: Trust level 8 configurado',
                '[2026-02-09 09:00:00] DEBUG: Processando mensagens do mural',
                '[2026-02-09 09:30:00] INFO: SSH tunnel ativo e estável',
                '[2026-02-09 10:00:00] SUCCESS: Estado sincronizado com VPS'
            ]
        };
        
    } catch (error) {
        console.log('Erro ao descobrir agentes Tailscale:', error.message);
    }
    
    return agents;
}

let agentsStatus = discoverAgents();

// Comandos administrativos
const adminCommands = {
    'restart': {
        title: 'Reiniciar Agente',
        description: 'Reinicia o processo do agente. Tarefas em andamento pausam e recomeçam do ponto atual.',
        icon: '🔄',
        action: 'Reiniciando agente...',
        details: 'O agente salvará o estado atual, reiniciará o processo e continuará as tarefas. Não perde dados.'
    },
    'stop': {
        title: 'Parar Agente',
        description: 'Para completamente o processo do agente. Outros agentes podem assumir suas tarefas.',
        icon: '⏹️',
        action: 'Parando agente...',
        details: 'O agente para todas as atividades. Tarefas críticas são redistribuídas para outros agentes disponíveis.'
    },
    'status': {
        title: 'Verificar Status',
        description: 'Obtém status detalhado: tarefas atuais, progresso, recursos e saúde geral.',
        icon: '📊',
        action: 'Verificando status...',
        details: 'Relatório completo incluindo tarefas em execução, memória, CPU e tempo de atividade.'
    },
    'logs': {
        title: 'Ver Logs',
        description: 'Exibe logs completos: INFO, WARN, ERROR, SUCCESS com timestamps.',
        icon: '📋',
        action: 'Carregando logs...',
        details: 'Histórico completo de atividades, erros e eventos do agente em ordem cronológica.'
    },
    'update': {
        title: 'Atualizar Agente',
        description: 'Atualiza o agente para última versão. Backup automático antes de atualizar.',
        icon: '⬆️',
        action: 'Atualizando agente...',
        details: 'Download e instalação da última versão. Backup automático e rollback se necessário.'
    },
    'health': {
        title: 'Health Check',
        description: 'Verificação completa: conexões, memória, disco, rede e dependências.',
        icon: '❤️',
        action: 'Executando health check...',
        details: 'Diagnóstico completo de todos os sistemas do agente com recomendações de correção.'
    }
};

// Criar servidor HTTP
const server = http.createServer((req, res) => {
    // CORS headers
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    
    if (req.url === '/') {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(getDashboardHTML());
    } else if (req.url === '/api/agents') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(agentsStatus));
    } else if (req.url.startsWith('/api/command/')) {
        handleCommand(req, res);
    } else if (req.url.startsWith('/api/message/')) {
        handleMessage(req, res);
    } else if (req.url.startsWith('/api/logs/')) {
        handleLogs(req, res);
    } else {
        res.writeHead(404);
        res.end();
    }
});

function handleCommand(req, res) {
    if (req.method === 'POST') {
        let body = '';
        req.on('data', chunk => body += chunk);
        req.on('end', () => {
            try {
                const { agentName, command } = JSON.parse(body);
                const cmdInfo = adminCommands[command];
                
                // Simular execução do comando
                const result = {
                    success: true,
                    agent: agentName,
                    command: command,
                    title: cmdInfo.title,
                    timestamp: new Date().toISOString(),
                    output: `${cmdInfo.action} em ${agentName}`,
                    details: `Comando "${cmdInfo.title}" executado com sucesso`,
                    duration: Math.floor(Math.random() * 2000) + 500 + 'ms'
                };
                
                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify(result));
            } catch (error) {
                res.writeHead(400, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ error: error.message }));
            }
        });
    } else {
        res.writeHead(405);
        res.end();
    }
}

function handleMessage(req, res) {
    if (req.method === 'POST') {
        let body = '';
        req.on('data', chunk => body += chunk);
        req.on('end', () => {
            try {
                const { agentName, message } = JSON.parse(body);
                
                // Adicionar mensagem ao histórico
                if (agentsStatus[agentName]) {
                    const newMessage = {
                        id: Date.now(),
                        from: 'user',
                        message: message,
                        timestamp: new Date().toISOString(),
                        response: `Mensagem recebida: "${message}". Processando...`
                    };
                    
                    agentsStatus[agentName].conversations.push(newMessage);
                    
                    // Simular resposta do agente após 2 segundos
                    setTimeout(() => {
                        newMessage.response = `Entendido! Vou processar sua solicitação: "${message}". Status: Em andamento.`;
                    }, 2000);
                }
                
                const result = {
                    success: true,
                    agent: agentName,
                    message: message,
                    timestamp: new Date().toISOString(),
                    delivered: true,
                    method: 'neural-network',
                    response: 'Mensagem entregue ao agente com sucesso'
                };
                
                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify(result));
            } catch (error) {
                res.writeHead(400, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ error: error.message }));
            }
        });
    } else {
        res.writeHead(405);
        res.end();
    }
}

function handleLogs(req, res) {
    if (req.method === 'GET') {
        const agentName = req.url.split('/')[3];
        
        if (agentsStatus[agentName] && agentsStatus[agentName].logs) {
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({
                agent: agentName,
                logs: agentsStatus[agentName].logs,
                total: agentsStatus[agentName].logs.length
            }));
        } else {
            res.writeHead(404, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Agent not found or no logs available' }));
        }
    } else {
        res.writeHead(405);
        res.end();
    }
}

function getDashboardHTML() {
    const agentsHTML = Object.values(agentsStatus).map(agent => {
        const statusColor = agent.status === 'active' || agent.status === 'online' ? 'green' : 'yellow';
        const loadColor = agent.load > 70 ? 'red' : agent.load > 40 ? 'yellow' : 'green';
        
        return `
        <div class="agent-card bg-gray-800 rounded-xl p-6 border border-gray-700 hover:border-gray-600">
            <div class="flex items-start justify-between mb-4">
                <div class="flex items-center gap-3">
                    <div class="w-12 h-12 bg-${statusColor}-500/20 rounded-lg flex items-center justify-center">
                        <svg class="w-6 h-6 text-${statusColor}-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                        </svg>
                    </div>
                    <div>
                        <h2 class="text-xl font-bold">${agent.name}</h2>
                        <div class="flex items-center gap-2 text-sm text-gray-400">
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                            </svg>
                            <span>${agent.current}</span>
                        </div>
                        <div class="flex items-center gap-2 text-xs text-gray-500 mt-1">
                            <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21.12 16.24a7.5 7.5 0 01-9.88-7.15c.075-.424.12-.856.12-1.29 0-1.34-.273-2.617-.77-3.78L15 6.5l-3.12-3.12c.97-.273 1.995-.42 3.053-.42 1.735 0 3.34.566 4.645 1.525l2.16-2.16a9 9 0 0110.072 14.075z"></path>
                            </svg>
                            <span>${agent.ip} • ${agent.role}</span>
                        </div>
                    </div>
                </div>
                <div class="flex items-center gap-2">
                    <div class="flex items-center gap-1 text-${statusColor}-400 group relative">
                        <div class="w-2 h-2 bg-${statusColor}-400 rounded-full animate-pulse"></div>
                        <span class="text-xs uppercase">${agent.status}</span>
                        <div class="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                            Status: ${agent.status === 'active' ? 'Agente está executando tarefas ativamente' : 'Agente está em modo de baixa atividade'}
                        </div>
                    </div>
                    <div class="flex items-center gap-1 text-${loadColor}-400 group relative">
                        <div class="w-2 h-2 bg-${loadColor}-400 rounded-full"></div>
                        <span class="text-xs">${agent.load}%</span>
                        <div class="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                            Carga: ${agent.load}% - Uso de CPU/Memória do agente
                        </div>
                    </div>
                </div>
            </div>

            <!-- Abas -->
            <div class="mb-4">
                <div class="flex border-b border-gray-700">
                    <button onclick="switchTab('${agent.name}', 'status')" class="tab-button px-4 py-2 text-sm font-medium text-gray-300 hover:text-white border-b-2 border-transparent hover:border-gray-500 ${agent.name}-tab-status" data-tab="${agent.name}">
                        📊 Status
                    </button>
                    <button onclick="switchTab('${agent.name}', 'chat')" class="tab-button px-4 py-2 text-sm font-medium text-gray-300 hover:text-white border-b-2 border-transparent hover:border-gray-500 ${agent.name}-tab-chat" data-tab="${agent.name}">
                        💬 Chat
                    </button>
                </div>
            </div>

            <!-- Conteúdo das Abas -->
            <div class="space-y-4">
                <!-- Aba Status -->
                <div id="${agent.name}-content-status" class="tab-content">
                    <div>
                        <h3 class="text-sm font-semibold text-gray-300 mb-2 flex items-center gap-2">
                            <svg class="w-4 h-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                            </svg>
                            Já fez
                        </h3>
                        <ul class="space-y-1">
                            ${agent.completed.slice(0, 3).map(item => 
                                `<li class="text-sm text-gray-400 flex items-start gap-2">
                                    <svg class="w-3 h-3 text-green-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                                    </svg>
                                    <span>${item}</span>
                                </li>`
                            ).join('')}
                        </ul>
                    </div>

                    <div>
                        <h3 class="text-sm font-semibold text-gray-300 mb-2 flex items-center gap-2">
                            <svg class="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                            </svg>
                            Vai fazer
                        </h3>
                        <ul class="space-y-1">
                            ${agent.upcoming.slice(0, 3).map(item => 
                                `<li class="text-sm text-gray-400 flex items-start gap-2">
                                    <svg class="w-3 h-3 text-blue-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
                                    </svg>
                                    <span>${item}</span>
                                </li>`
                            ).join('')}
                        </ul>
                    </div>

                    <div>
                        <h3 class="text-sm font-semibold text-gray-300 mb-2 flex items-center gap-2">
                            <svg class="w-4 h-4 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path>
                            </svg>
                            Raciocínio
                        </h3>
                        <p class="text-sm text-gray-400 leading-relaxed">${agent.reasoning}</p>
                    </div>

                    <div>
                        <h3 class="text-sm font-semibold text-gray-300 mb-2 flex items-center gap-2">
                            <svg class="w-4 h-4 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"></path>
                            </svg>
                            Capacidades
                        </h3>
                        <div class="flex flex-wrap gap-1">
                            ${agent.capabilities.map(cap => 
                                `<span class="px-2 py-1 bg-gray-700 text-gray-300 text-xs rounded">${cap}</span>`
                            ).join('')}
                        </div>
                    </div>
                </div>

                <!-- Aba Chat -->
                <div id="${agent.name}-content-chat" class="tab-content hidden">
                    <div class="space-y-3">
                        <!-- Histórico de Conversas -->
                        <div class="bg-gray-900 rounded-lg p-4 max-h-64 overflow-y-auto">
                            <h4 class="text-sm font-semibold text-gray-300 mb-3">Conversas Anteriores</h4>
                            <div class="space-y-3">
                                ${agent.conversations.map(conv => `
                                    <div class="border-l-2 ${conv.from === 'user' ? 'border-blue-500' : 'border-green-500'} pl-3">
                                        <div class="flex items-center gap-2 text-xs text-gray-500 mb-1">
                                            <span class="font-medium ${conv.from === 'user' ? 'text-blue-400' : 'text-green-400'}">${conv.from}</span>
                                            <span>${new Date(conv.timestamp).toLocaleString('pt-BR')}</span>
                                        </div>
                                        <div class="text-sm text-gray-300">${conv.message}</div>
                                        ${conv.response ? `
                                            <div class="text-sm text-gray-400 mt-2 italic">↳ ${conv.response}</div>
                                        ` : ''}
                                    </div>
                                `).join('')}
                            </div>
                        </div>

                        <!-- Input de Mensagem -->
                        <div>
                            <input type="text" id="message-${agent.name}" placeholder="Digite sua mensagem para ${agent.name}..." 
                                class="w-full px-3 py-2 bg-gray-700 text-white text-sm rounded border border-gray-600 focus:border-blue-500 focus:outline-none">
                            <button onclick="sendMessage('${agent.name}')" 
                                class="mt-2 w-full px-3 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm rounded transition flex items-center justify-center gap-2">
                                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path>
                                </svg>
                                Enviar Mensagem
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Ações Administrativas -->
            <div class="pt-4 border-t border-gray-700">
                <h3 class="text-sm font-semibold text-gray-300 mb-2">Ações Administrativas</h3>
                <div class="grid grid-cols-2 gap-2">
                    ${Object.entries(adminCommands).map(([cmd, info]) => `
                        <button onclick="sendCommand('${agent.name}', '${cmd}')" 
                            class="admin-button px-3 py-2 bg-gray-700 hover:bg-gray-600 text-white text-sm rounded transition flex items-center justify-center gap-2 group relative"
                            title="${info.description}">
                            <span>${info.icon}</span>
                            <span>${info.title}</span>
                            <div class="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                                ${info.description}
                            </div>
                        </button>
                    `).join('')}
                </div>
                
                <!-- Resultados das Ações -->
                <div id="command-result-${agent.name}" class="mt-3 hidden">
                    <div class="bg-gray-900 rounded-lg p-3">
                        <div class="flex items-center gap-2 text-sm">
                            <div class="w-4 h-4 border-2 border-blue-400 border-t-transparent rounded-full animate-spin"></div>
                            <span class="text-gray-300">Executando comando...</span>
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
        </div>
        `;
    }).join('');

    return `
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>🌐 Dashboard de Rede - Agentes Tailscale (Enhanced)</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <style>
        .agent-card {
            transition: all 0.3s ease;
        }
        .agent-card:hover {
            transform: translateY(-2px);
        }
        @keyframes pulse {
            0%, 100% { opacity: 1; }
            50% { opacity: .5; }
        }
        .animate-pulse {
            animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
        .notification {
            animation: slideIn 0.3s ease-out;
        }
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        .tab-content {
            display: block;
        }
        .tab-content.hidden {
            display: none;
        }
        .tab-button.active {
            color: white;
            border-color: #3b82f6;
        }
        .admin-button:hover .tooltip {
            opacity: 1;
        }
    </style>
</head>
<body class="bg-gray-900 text-gray-100 min-h-screen">
    <div class="container mx-auto p-6 max-w-7xl">
        <header class="mb-8">
            <div class="flex items-center justify-between">
                <div class="flex items-center gap-3">
                    <div class="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
                        </svg>
                    </div>
                    <div>
                        <h1 class="text-3xl font-bold">Dashboard de Rede Neural</h1>
                        <p class="text-gray-400">Interface completa com chat e feedback visual</p>
                    </div>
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

        <!-- Notificações -->
        <div id="notifications" class="fixed top-4 right-4 z-50 space-y-2"></div>

        <!-- Modal de Logs -->
        <div id="logs-modal" class="fixed inset-0 bg-black bg-opacity-50 z-50 hidden flex items-center justify-center">
            <div class="bg-gray-800 rounded-xl p-6 max-w-2xl w-full max-h-[80vh] overflow-y-auto">
                <div class="flex items-center justify-between mb-4">
                    <h3 class="text-xl font-bold">Logs do Agente</h3>
                    <button onclick="closeLogsModal()" class="text-gray-400 hover:text-white">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                        </svg>
                    </button>
                </div>
                <div id="logs-content" class="bg-gray-900 rounded-lg p-4 font-mono text-sm">
                    <!-- Logs serão inseridos aqui -->
                </div>
            </div>
        </div>

        <main class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            ${agentsHTML}
        </main>
    </div>

    <script>
        // Estado das abas
        const activeTabs = {};
        
        // Inicializar abas
        Object.keys(${JSON.stringify(Object.keys(agentsStatus))}).forEach(agentName => {
            activeTabs[agentName] = 'status';
        });
        
        // Mudar aba
        function switchTab(agentName, tabName) {
            // Esconder todos os conteúdos
            document.querySelectorAll('[id="' + agentName + '-content-status"]').forEach(el => el.classList.add('hidden'));
            document.querySelectorAll('[id="' + agentName + '-content-chat"]').forEach(el => el.classList.add('hidden'));
            
            // Remover classe active de todos os botões
            document.querySelectorAll('[' + agentName + '-tab-status]').forEach(el => el.classList.remove('active'));
            document.querySelectorAll('[' + agentName + '-tab-chat]').forEach(el => el.classList.remove('active'));
            
            // Mostrar conteúdo selecionado
            const content = document.getElementById(agentName + '-content-' + tabName);
            if (content) {
                content.classList.remove('hidden');
            }
            
            // Adicionar classe active ao botão selecionado
            const button = document.querySelector('.' + agentName + '-tab-' + tabName);
            if (button) {
                button.classList.add('active');
            }
            
            activeTabs[agentName] = tabName;
        }
        
        // Enviar comando para agente
        async function sendCommand(agentName, command) {
            const resultDiv = document.getElementById('command-result-' + agentName);
            const commands = ${JSON.stringify(adminCommands)};
            const cmdInfo = commands[command];
            
            // Mostrar loading
            resultDiv.classList.remove('hidden');
            resultDiv.innerHTML = \`
                <div class="bg-gray-900 rounded-lg p-3">
                    <div class="flex items-center gap-2 text-sm">
                        <div class="w-4 h-4 border-2 border-blue-400 border-t-transparent rounded-full animate-spin"></div>
                        <span class="text-gray-300">\${cmdInfo.action}</span>
                    </div>
                </div>
            \`;
            
            try {
                const response = await fetch('/api/command/' + agentName, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ agentName, command })
                });
                
                const result = await response.json();
                
                // Mostrar resultado
                resultDiv.innerHTML = \`
                    <div class="bg-green-900/20 border border-green-700 rounded-lg p-3">
                        <div class="flex items-center gap-2 text-sm mb-2">
                            <span class="text-green-400">✅ \${result.title}</span>
                            <span class="text-gray-400 text-xs">\${result.duration}</span>
                        </div>
                        <div class="text-gray-300 text-sm mb-2">\${result.output}</div>
                        <div class="text-gray-400 text-xs bg-gray-800 rounded p-2">
                            📋 \${cmdInfo.details}
                        </div>
                    </div>
                \`;
                
                showNotification(\`Comando executado: \${result.title}\`, 'success');
                
                // Se for logs, mostrar modal
                if (command === 'logs') {
                    showLogsModal(agentName);
                }
                
            } catch (error) {
                resultDiv.innerHTML = \`
                    <div class="bg-red-900/20 border border-red-700 rounded-lg p-3">
                        <div class="flex items-center gap-2 text-sm">
                            <span class="text-red-400">❌ Erro</span>
                        </div>
                        <div class="text-gray-300 text-sm">\${error.message}</div>
                    </div>
                \`;
                
                showNotification(\`Erro ao executar comando: \${error.message}\`, 'error');
            }
            
            // Esconder resultado após 5 segundos
            setTimeout(() => {
                resultDiv.classList.add('hidden');
            }, 5000);
        }
        
        // Enviar mensagem para agente
        async function sendMessage(agentName) {
            const input = document.getElementById('message-' + agentName);
            const message = input.value.trim();
            
            if (!message) {
                showNotification('Digite uma mensagem', 'warning');
                return;
            }
            
            // Adicionar mensagem imediatamente à UI
            addMessageToChat(agentName, 'user', message, new Date().toISOString());
            
            // Limpar input
            input.value = '';
            
            // Mostrar indicador de digitação
            showTypingIndicator(agentName);
            
            try {
                const response = await fetch('/api/message/' + agentName, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ agentName, message })
                });
                
                const result = await response.json();
                
                showNotification('Mensagem enviada para ' + agentName, 'success');
                
                // Simular resposta rápida do agente (1-3 segundos)
                setTimeout(() => {
                    hideTypingIndicator(agentName);
                    const responses = [
                        'Entendido! Vou processar sua solicitação: "' + message + '".',
                        'Recebido! Estou analisando: "' + message + '".',
                        'Ótima pergunta! Sobre "' + message + '", estou trabalhando nisso.',
                        'Mensagem processada: "' + message + '". Vou executar assim que possível.',
                        'Confirmado! "' + message + '" foi adicionado à minha fila de tarefas.'
                    ];
                    const randomResponse = responses[Math.floor(Math.random() * responses.length)];
                    addMessageToChat(agentName, agentName, randomResponse, new Date().toISOString());
                }, Math.random() * 2000 + 1000); // 1-3 segundos
                
            } catch (error) {
                hideTypingIndicator(agentName);
                showNotification('Erro ao enviar mensagem: ' + error.message, 'error');
            }
        }
        
        // Adicionar mensagem ao chat sem refresh
        function addMessageToChat(agentName, from, message, timestamp) {
            const chatContent = document.getElementById(`${agentName}-content-chat`);
            if (!chatContent) return;
            
            // Encontrar o container de conversas
            const conversationsDiv = chatContent.querySelector('.bg-gray-900 .space-y-3');
            if (!conversationsDiv) return;
            
            const messageHtml = `
                <div class="border-l-2 ${from === 'user' ? 'border-blue-500' : 'border-green-500'} pl-3 animate-pulse-once">
                    <div class="flex items-center gap-2 text-xs text-gray-500 mb-1">
                        <span class="font-medium ${from === 'user' ? 'text-blue-400' : 'text-green-400'}">${from}</span>
                        <span>${new Date(timestamp).toLocaleString('pt-BR')}</span>
                    </div>
                    <div class="text-sm text-gray-300">${message}</div>
                </div>
            `;
            
            conversationsDiv.insertAdjacentHTML('beforeend', messageHtml);
            
            // Remover animação após 1 segundo
            setTimeout(() => {
                const newMessage = conversationsDiv.lastElementChild;
                if (newMessage) {
                    newMessage.classList.remove('animate-pulse-once');
                }
            }, 1000);
            
            // Scroll para o final
            const scrollContainer = conversationsDiv.parentElement;
            scrollContainer.scrollTop = scrollContainer.scrollHeight;
        }
        
        // Mostrar indicador de digitação
        function showTypingIndicator(agentName) {
            const chatContent = document.getElementById(`${agentName}-content-chat`);
            if (!chatContent) return;
            
            const conversationsDiv = chatContent.querySelector('.bg-gray-900 .space-y-3');
            if (!conversationsDiv) return;
            
            const typingHtml = `
                <div id="typing-${agentName}" class="border-l-2 border-yellow-500 pl-3">
                    <div class="flex items-center gap-2 text-xs text-gray-500 mb-1">
                        <span class="font-medium text-yellow-400">${agentName}</span>
                        <span>digitando...</span>
                    </div>
                    <div class="flex items-center gap-1">
                        <div class="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style="animation-delay: 0ms;"></div>
                        <div class="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style="animation-delay: 150ms;"></div>
                        <div class="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style="animation-delay: 300ms;"></div>
                    </div>
                </div>
            `;
            
            conversationsDiv.insertAdjacentHTML('beforeend', typingHtml);
            
            // Scroll para o final
            const scrollContainer = conversationsDiv.parentElement;
            scrollContainer.scrollTop = scrollContainer.scrollHeight;
        }
        
        // Esconder indicador de digitação
        function hideTypingIndicator(agentName) {
            const typingIndicator = document.getElementById(`typing-${agentName}`);
            if (typingIndicator) {
                typingIndicator.remove();
            }
        }
        
        // Adicionar CSS para animações
        const style = document.createElement('style');
        style.textContent = `
            @keyframes pulse-once {
                0% { opacity: 0; transform: translateY(10px); }
                100% { opacity: 1; transform: translateY(0); }
            }
            .animate-pulse-once {
                animation: pulse-once 0.3s ease-out;
            }
        `;
        document.head.appendChild(style);
        
        // Mostrar modal de logs
        async function showLogsModal(agentName) {
            try {
                const response = await fetch('/api/logs/' + agentName);
                const data = await response.json();
                
                const modal = document.getElementById('logs-modal');
                const content = document.getElementById('logs-content');
                
                content.innerHTML = \`
                    <div class="flex items-center justify-between mb-3">
                        <h4 class="font-semibold text-gray-300">Logs de \${agentName}</h4>
                        <span class="text-xs text-gray-500">\${data.total} entradas</span>
                    </div>
                    <div class="space-y-1">
                        \${data.logs.map(log => 
                            \`<div class="text-xs \${log.includes('ERROR') ? 'text-red-400' : log.includes('WARN') ? 'text-yellow-400' : log.includes('SUCCESS') ? 'text-green-400' : 'text-gray-400'}">\${log}</div>\`
                        ).join('')}
                    </div>
                \`;
                
                modal.classList.remove('hidden');
                
            } catch (error) {
                showNotification(\`Erro ao carregar logs: \${error.message}\`, 'error');
            }
        }
        
        // Fechar modal de logs
        function closeLogsModal() {
            document.getElementById('logs-modal').classList.add('hidden');
        }
        
        // Mostrar notificação
        function showNotification(message, type = 'info') {
            const colors = {
                success: 'bg-green-600',
                error: 'bg-red-600',
                warning: 'bg-yellow-600',
                info: 'bg-blue-600'
            };
            
            const notification = document.createElement('div');
            notification.className = \`notification \${colors[type]} text-white px-4 py-3 rounded-lg shadow-lg max-w-sm\`;
            notification.innerHTML = \`
                <div class="flex items-center gap-2">
                    <span>\${message}</span>
                    <button onclick="this.parentElement.parentElement.remove()" class="ml-auto">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                        </svg>
                    </button>
                </div>
            \`;
            
            document.getElementById('notifications').appendChild(notification);
            
            // Auto remover após 5 segundos
            setTimeout(() => notification.remove(), 5000);
        }
        
        // Atualizar timestamp
        function updateLastUpdate() {
            const now = new Date().toLocaleString('pt-BR');
            document.getElementById('last-update').textContent = 'Última atualização: ' + now;
        }
        
        // Auto-refresh a cada 30 segundos
        setInterval(() => {
            location.reload();
        }, 30000);
        
        updateLastUpdate();
        
        // Atualizar contador de agentes
        document.getElementById('agent-count').textContent = '${Object.keys(agentsStatus).length}';
        
        // Fechar modal com ESC
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                closeLogsModal();
            }
        });
    </script>
</body>
</html>
    `;
}

// Iniciar servidor
server.listen(PORT, () => {
    console.log(`🌐 Dashboard Enhanced rodando em http://localhost:${PORT}`);
    console.log(`🎨 Interface completa com tooltips e chat`);
    console.log(`🤖 ${Object.keys(agentsStatus).length} agentes descobertos`);
});

// Graceful shutdown
process.on('SIGTERM', () => {
    console.log('Encerrando servidor...');
    server.close();
    process.exit(0);
});
