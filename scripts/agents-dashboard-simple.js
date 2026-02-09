#!/usr/bin/env node

/**
 * Agents Status Dashboard - Versão Simplificada
 * Dashboard sem WebSocket, apenas HTTP com polling
 */

const http = require('http');
const fs = require('fs');

const PORT = 3461;

// Dados dos agentes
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

// Criar servidor HTTP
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

function getDashboardHTML() {
    const agentsHTML = Object.values(agentsStatus).map(agent => {
        const statusColor = agent.status === 'active' ? 'green' : 'yellow';
        const statusIcon = agent.status === 'active' ? 'play' : 'pause';
        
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
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"></path>
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                            </svg>
                            <span>${agent.current}</span>
                        </div>
                    </div>
                </div>
                <div class="flex items-center gap-1 text-${statusColor}-400">
                    <div class="w-2 h-2 bg-${statusColor}-400 rounded-full animate-pulse"></div>
                    <span class="text-xs uppercase">${agent.status}</span>
                </div>
            </div>

            <div class="space-y-4">
                <div>
                    <h3 class="text-sm font-semibold text-gray-300 mb-2 flex items-center gap-2">
                        <svg class="w-4 h-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                        </svg>
                        Já fez
                    </h3>
                    <ul class="space-y-1">
                        ${agent.completed.slice(0, 5).map(item => 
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
                        ${agent.upcoming.slice(0, 5).map(item => 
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

                <div class="pt-2 border-t border-gray-700">
                    <div class="flex items-center justify-between text-xs text-gray-500">
                        <span>Última atualização</span>
                        <span>${new Date(agent.lastUpdate).toLocaleString('pt-BR')}</span>
                    </div>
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
    <title>🤖 Dashboard de Agentes</title>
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
                        <h1 class="text-3xl font-bold">Dashboard de Agentes</h1>
                        <p class="text-gray-400">Status em tempo real dos agentes AI</p>
                    </div>
                </div>
                <div class="flex items-center gap-2">
                    <div class="flex items-center gap-2 px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-sm">
                        <div class="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                        Online
                    </div>
                    <span id="last-update" class="text-gray-400 text-sm"></span>
                </div>
            </div>
        </header>

        <main class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            ${agentsHTML}
        </main>
    </div>

    <script>
        // Atualizar timestamp
        function updateLastUpdate() {
            const now = new Date().toLocaleString('pt-BR');
            document.getElementById('last-update').textContent = 'Última atualização: ' + now;
        }
        
        // Auto-refresh a cada 10 segundos
        setInterval(() => {
            location.reload();
        }, 10000);
        
        updateLastUpdate();
    </script>
</body>
</html>
    `;
}

// Iniciar servidor
server.listen(PORT, () => {
    console.log(`🚀 Dashboard Simplificado rodando em http://localhost:${PORT}`);
});

// Graceful shutdown
process.on('SIGTERM', () => {
    console.log('Encerrando servidor...');
    server.close();
    process.exit(0);
});
