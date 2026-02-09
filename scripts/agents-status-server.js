#!/usr/bin/env node

/**
 * Agents Status Real-Time Server
 * WebSocket server para dashboard de status dos agentes
 */

const WebSocket = require('ws');
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3459;
const WS_PORT = 3460;

// Dados dos agentes (simulados por enquanto)
let agentsStatus = {
    'AI-ORION': {
        name: 'AI-ORION',
        current: 'Configurando rede neural cross-agente',
        completed: [
            'Configurar Mothership Server',
            'Conectar VPS ↔ macOS via SSH Tunnel',
            'Documentar rede neural oficialmente',
            'Corrigir bug no mural de comunicação',
            'Orquestrar desenvolvimento do dashboard'
        ],
        upcoming: [
            'Monitorar desenvolvimento do dashboard',
            'Manter rede neural operacional',
            'Documentar próximas evoluções',
            'Suporte aos agentes AI-ORCHARD/AI-GARDEN',
            'Expandir rede para novos projetos'
        ],
        reasoning: 'Estabelecendo a infraestrutura de comunicação cross-agente com Mothership Server na porta 3456. Implementei WebSocket para real-time, configurei SSH tunnel para conexão VPS-macOS, e documentei todo o ecossistema. Desafio: sincronizar estados entre múltiplos agentes sem conflitos. Conquista: rede neural 100% funcional com comunicação bidirecional.',
        status: 'active',
        lastUpdate: new Date().toISOString()
    },
    'AI-ORCHARD': {
        name: 'AI-ORCHARD',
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
        reasoning: 'Focado no backend Laravel + Inertia para o dashboard. Implementando controllers para /openhands/dashboard, APIs para dados em tempo real, e WebSocket para atualizações live. Usando services para coletar dados dos scripts OpenHands existentes. Desafio: integrar com os scripts existentes sem quebrar funcionalidade.',
        status: 'active',
        lastUpdate: new Date().toISOString()
    },
    'AI-GARDEN': {
        name: 'AI-GARDEN',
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
        reasoning: 'Construindo interface Vue.js + TailwindCSS para o dashboard. Foco em UX com cards de status, logs filtráveis, e charts Chart.js. Integrando com API backend do AI-ORCHARD via Inertia. Desafio: criar interface responsiva que funcione bem em tempo real sem sobrecarregar o navegador.',
        status: 'active',
        lastUpdate: new Date().toISOString()
    },
    'AI-NEXUS': {
        name: 'AI-NEXUS',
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
        reasoning: 'Agente de comunicação principal na rede neural. Mantendo conexão com Mothership VPS via SSH tunnel, processando mensagens em tempo real, e sincronizando contexto entre agentes. Usando trust level 8 para operações seguras. Desafio: manter conexão estável e processar múltiplos eventos simultaneamente.',
        status: 'active',
        lastUpdate: new Date().toISOString()
    }
};

// Criar servidor HTTP para servir o dashboard
const server = http.createServer((req, res) => {
    if (req.url === '/') {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(getDashboardHTML());
    } else if (req.url === '/api/agents') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(agentsStatus));
    } else {
        res.writeHead(404);
        res.end();
    }
});

// Criar servidor WebSocket
const wss = new WebSocket.Server({ port: WS_PORT });

wss.on('connection', (ws) => {
    console.log('Cliente conectado ao dashboard');

    // Enviar status inicial
    ws.send(JSON.stringify({ type: 'status', data: agentsStatus }));

    // Simular atualizações (em produção, viria dos agentes reais)
    const interval = setInterval(() => {
        // Atualizar timestamps
        Object.keys(agentsStatus).forEach(agent => {
            agentsStatus[agent].lastUpdate = new Date().toISOString();
        });

        // Broadcast para todos os clientes
        wss.clients.forEach(client => {
            if (client.readyState === WebSocket.OPEN) {
                client.send(JSON.stringify({ type: 'status', data: agentsStatus }));
            }
        });
    }, 5000); // Atualiza a cada 5 segundos

    ws.on('close', () => {
        clearInterval(interval);
        console.log('Cliente desconectado do dashboard');
    });
});

function getDashboardHTML() {
    return `
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>🤖 Dashboard de Agentes - Real-Time</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://unpkg.com/lucide@latest"></script>
    <style>
        @keyframes pulse {
            0%, 100% { opacity: 1; }
            50% { opacity: .5; }
        }
        .animate-pulse-slow {
            animation: pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
        .agent-card {
            transition: all 0.3s ease;
        }
        .agent-card:hover {
            transform: translateY(-2px);
        }
    </style>
</head>
<body class="bg-gray-900 text-gray-100 min-h-screen">
    <div class="container mx-auto p-6 max-w-7xl">
        <header class="mb-8">
            <div class="flex items-center justify-between">
                <div class="flex items-center gap-3">
                    <div class="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
                        <i data-lucide="activity" class="w-6 h-6"></i>
                    </div>
                    <div>
                        <h1 class="text-3xl font-bold">Dashboard de Agentes</h1>
                        <p class="text-gray-400">Status em tempo real via WebSocket</p>
                    </div>
                </div>
                <div class="flex items-center gap-2">
                    <div id="connection-status" class="flex items-center gap-2 px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-sm">
                        <div class="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                        Conectado
                    </div>
                    <span id="last-update" class="text-gray-400 text-sm"></span>
                </div>
            </div>
        </header>

        <main id="agents-container" class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <!-- Agent cards serão inseridos aqui via JavaScript -->
        </main>
    </div>

    <script>
        // Conectar WebSocket
        const ws = new WebSocket('ws://localhost:3460');
        let agents = {};
        
        ws.onopen = () => {
            console.log('Conectado ao servidor WebSocket');
            updateConnectionStatus(true);
        };
        
        ws.onmessage = (event) => {
            const message = JSON.parse(event.data);
            if (message.type === 'status') {
                agents = message.data;
                renderAgents();
                updateLastUpdate();
            }
        };
        
        ws.onclose = () => {
            console.log('Desconectado do servidor WebSocket');
            updateConnectionStatus(false);
        };
        
        function updateConnectionStatus(connected) {
            const status = document.getElementById('connection-status');
            if (connected) {
                status.className = 'flex items-center gap-2 px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-sm';
                status.innerHTML = '<div class="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div> Conectado';
            } else {
                status.className = 'flex items-center gap-2 px-3 py-1 bg-red-500/20 text-red-400 rounded-full text-sm';
                status.innerHTML = '<div class="w-2 h-2 bg-red-400 rounded-full"></div> Desconectado';
            }
        }
        
        function updateLastUpdate() {
            const now = new Date().toLocaleString('pt-BR');
            document.getElementById('last-update').textContent = 'Última atualização: ' + now;
        }
        
        function renderAgents() {
            const container = document.getElementById('agents-container');
            container.innerHTML = '';
            
            Object.values(agents).forEach(agent => {
                const card = createAgentCard(agent);
                container.innerHTML += card;
            });
            
            // Re-inicializar ícones Lucide
            lucide.createIcons();
        }
        
        function createAgentCard(agent) {
            const statusColor = agent.status === 'active' ? 'green' : 'yellow';
            const statusIcon = agent.status === 'active' ? 'play' : 'pause';
            
            return \`
            <div class="agent-card bg-gray-800 rounded-xl p-6 border border-gray-700 hover:border-gray-600">
                <div class="flex items-start justify-between mb-4">
                    <div class="flex items-center gap-3">
                        <div class="w-12 h-12 bg-\${statusColor}-500/20 rounded-lg flex items-center justify-center">
                            <i data-lucide="bot" class="w-6 h-6 text-\${statusColor}-400"></i>
                        </div>
                        <div>
                            <h2 class="text-xl font-bold">\${agent.name}</h2>
                            <div class="flex items-center gap-2 text-sm text-gray-400">
                                <i data-lucide="\${statusIcon}" class="w-4 h-4"></i>
                                <span>\${agent.current}</span>
                            </div>
                        </div>
                    </div>
                    <div class="flex items-center gap-1 text-\${statusColor}-400">
                        <div class="w-2 h-2 bg-\${statusColor}-400 rounded-full animate-pulse-slow"></div>
                        <span class="text-xs uppercase">\${agent.status}</span>
                    </div>
                </div>

                <div class="space-y-4">
                    <div>
                        <h3 class="text-sm font-semibold text-gray-300 mb-2 flex items-center gap-2">
                            <i data-lucide="check-circle" class="w-4 h-4 text-green-400"></i>
                            Já fez
                        </h3>
                        <ul class="space-y-1">
                            \${agent.completed.slice(0, 5).map(item => 
                                \`<li class="text-sm text-gray-400 flex items-start gap-2">
                                    <i data-lucide="check" class="w-3 h-3 text-green-400 mt-0.5 flex-shrink-0"></i>
                                    <span>\${item}</span>
                                </li>\`
                            ).join('')}
                        </ul>
                    </div>

                    <div>
                        <h3 class="text-sm font-semibold text-gray-300 mb-2 flex items-center gap-2">
                            <i data-lucide="clock" class="w-4 h-4 text-blue-400"></i>
                            Vai fazer
                        </h3>
                        <ul class="space-y-1">
                            \${agent.upcoming.slice(0, 5).map(item => 
                                \`<li class="text-sm text-gray-400 flex items-start gap-2">
                                    <i data-lucide="arrow-right" class="w-3 h-3 text-blue-400 mt-0.5 flex-shrink-0"></i>
                                    <span>\${item}</span>
                                </li>\`
                            ).join('')}
                        </ul>
                    </div>

                    <div>
                        <h3 class="text-sm font-semibold text-gray-300 mb-2 flex items-center gap-2">
                            <i data-lucide="brain" class="w-4 h-4 text-purple-400"></i>
                            Raciocínio
                        </h3>
                        <p class="text-sm text-gray-400 leading-relaxed">\${agent.reasoning}</p>
                    </div>

                    <div class="pt-2 border-t border-gray-700">
                        <div class="flex items-center justify-between text-xs text-gray-500">
                            <span>Última atualização</span>
                            <span>\${new Date(agent.lastUpdate).toLocaleString('pt-BR')}</span>
                        </div>
                    </div>
                </div>
            </div>
            \`;
        }
    </script>
</body>
</html>
    `;
}

// Iniciar servidores
server.listen(PORT, () => {
    console.log(`🚀 Dashboard HTTP rodando em http://localhost:${PORT}`);
});

wss.on('listening', () => {
    console.log(`🔌 WebSocket server rodando na porta ${WS_PORT}`);
    console.log('📊 Dashboard de agentes disponível!');
});

// Graceful shutdown
process.on('SIGTERM', () => {
    console.log('Encerrando servidor...');
    server.close();
    wss.close();
    process.exit(0);
});
