const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3464;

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
        logs: [
            { timestamp: new Date().toISOString(), level: 'INFO', message: 'Agente iniciado com sucesso' },
            { timestamp: new Date().toISOString(), level: 'INFO', message: 'Conectado ao ecossistema' }
        ]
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
        logs: [
            { timestamp: new Date().toISOString(), level: 'INFO', message: 'Análise concluída' },
            { timestamp: new Date().toISOString(), level: 'SUCCESS', message: 'Relatório gerado' }
        ]
    }
};

function getDashboardHTML() {
    return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>🌐 Dashboard de Rede - Agentes IA</title>
    <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-gray-900 text-white min-h-screen">
    <div class="container mx-auto p-6">
        <header class="mb-8">
            <h1 class="text-3xl font-bold mb-2">🌐 Dashboard de Rede - Agentes IA</h1>
            <p class="text-gray-400">Monitoramento em tempo real dos agentes via Tailscale</p>
        </header>

        <main class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            ${Object.values(agentsStatus).map(agent => {
                const statusColor = agent.status === 'active' ? 'green' : 'yellow';
                const loadColor = agent.load > 70 ? 'red' : agent.load > 40 ? 'yellow' : 'green';
                
                return `
                <div class="bg-gray-800 rounded-lg p-6 border border-gray-700">
                    <div class="flex items-center justify-between mb-4">
                        <h2 class="text-xl font-semibold">${agent.name}</h2>
                        <div class="flex items-center gap-2">
                            <div class="w-3 h-3 bg-${statusColor}-500 rounded-full"></div>
                            <span class="text-sm text-gray-400">${agent.status}</span>
                        </div>
                    </div>
                    
                    <div class="space-y-4">
                        <div>
                            <div class="flex justify-between text-sm mb-1">
                                <span>Load</span>
                                <span class="text-${loadColor}-400">${agent.load}%</span>
                            </div>
                            <div class="w-full bg-gray-700 rounded-full h-2">
                                <div class="bg-${loadColor}-500 h-2 rounded-full" style="width: ${agent.load}%"></div>
                            </div>
                        </div>
                        
                        <div class="grid grid-cols-2 gap-4 text-sm">
                            <div>
                                <span class="text-gray-400">IP:</span>
                                <span class="ml-1">${agent.ip}</span>
                            </div>
                            <div>
                                <span class="text-gray-400">Porta:</span>
                                <span class="ml-1">${agent.port}</span>
                            </div>
                        </div>
                        
                        <div>
                            <h3 class="text-sm font-semibold mb-2">Capacidades</h3>
                            <div class="flex flex-wrap gap-2">
                                ${agent.capabilities.map(cap => 
                                    `<span class="px-2 py-1 bg-gray-700 text-gray-300 text-xs rounded">${cap}</span>`
                                ).join('')}
                            </div>
                        </div>
                        
                        <div>
                            <h3 class="text-sm font-semibold mb-2">Logs Recentes</h3>
                            <div class="space-y-1 max-h-32 overflow-y-auto">
                                ${agent.logs.slice(0, 3).map(log => 
                                    `<div class="text-xs ${log.level === 'ERROR' ? 'text-red-400' : log.level === 'SUCCESS' ? 'text-green-400' : 'text-gray-400'}">
                                        [${new Date(log.timestamp).toLocaleTimeString('pt-BR')}] ${log.message}
                                    </div>`
                                ).join('')}
                            </div>
                        </div>
                    </div>
                </div>
                `;
            }).join('')}
        </main>
    </div>

    <script>
        // Auto-refresh a cada 30 segundos
        setTimeout(() => {
            window.location.reload();
        }, 30000);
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
    } else if (url.startsWith('/api/agent/') && url.includes('/logs')) {
        const agentName = url.split('/')[3];
        if (agentsStatus[agentName]) {
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({
                agent: agentName,
                logs: agentsStatus[agentName].logs,
                total: agentsStatus[agentName].logs.length
            }));
        } else {
            res.writeHead(404, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Agent not found' }));
        }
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
