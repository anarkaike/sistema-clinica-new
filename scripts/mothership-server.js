#!/usr/bin/env node

/**
 * Mothership Server - Endpoint mínimo para handshake de agentes
 * Escuta na porta 3456 e responde ao /api/agent/register
 */

const http = require('http');
const url = require('url');
const fs = require('fs');
const path = require('path');

const PORT = 3456;
const HOST = '0.0.0.0'; // Aceita conexões de qualquer IP
const PID_FILE = path.join(__dirname, '../.ai-workspace/mothership.pid');

// Log simples com timestamp
function log(message) {
    console.log(`[${new Date().toISOString()}] ${message}`);
}

// Verificar se já está rodando
function checkIfRunning() {
    try {
        if (fs.existsSync(PID_FILE)) {
            const pid = parseInt(fs.readFileSync(PID_FILE, 'utf8').trim());

            // Verificar se processo ainda existe
            try {
                process.kill(pid, 0); // Não mata, só verifica
                log(`🔄 Mothership já está rodando (PID: ${pid})`);
                console.log(`✅ Para parar: npm run mothership:stop`);
                process.exit(0);
            } catch (e) {
                // Processo não existe mais, limpar arquivo
                fs.unlinkSync(PID_FILE);
            }
        }
    } catch (e) {
        // Arquivo não existe ou não pode ler, continuar
    }
}

// Salvar PID atual
function savePid() {
    try {
        fs.writeFileSync(PID_FILE, process.pid.toString());
    } catch (e) {
        log(`⚠️  Não foi possível salvar PID: ${e.message}`);
    }
}

// Limpar PID ao sair
function cleanup() {
    try {
        if (fs.existsSync(PID_FILE)) {
            fs.unlinkSync(PID_FILE);
        }
    } catch (e) {
        // Ignorar erros ao limpar
    }
}

// Servidor HTTP mínimo
const server = http.createServer((req, res) => {
    const parsedUrl = url.parse(req.url, true);
    const method = req.method;
    const path = parsedUrl.pathname;

    log(`${method} ${path} from ${req.socket.remoteAddress}`);

    // CORS headers para permitir requisições de qualquer origem
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

    // Responder imediatamente a OPTIONS (pre-flight)
    if (method === 'OPTIONS') {
        res.writeHead(200);
        res.end();
        return;
    }

    // Rota principal: /api/agent/register
    if (path === '/api/agent/register' && method === 'POST') {
        let body = '';

        req.on('data', chunk => {
            body += chunk.toString();
        });

        req.on('end', () => {
            try {
                const payload = JSON.parse(body);
                log(`Agente registrado: ${payload.name} (${payload.id}) - Trust Level: ${payload.security_level}`);

                // Resposta de sucesso
                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({
                    status: 'registered',
                    timestamp: new Date().toISOString(),
                    agent_id: payload.id,
                    message: 'Handshake successful'
                }));
            } catch (e) {
                log(`Erro ao parsear JSON: ${e.message}`);
                res.writeHead(400, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({
                    error: 'Invalid JSON',
                    message: e.message
                }));
            }
        });
    }
    // Health check
    else if (path === '/health' && method === 'GET') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
            status: 'ok',
            timestamp: new Date().toISOString(),
            port: PORT
        }));
    }
    // Rota raiz
    else if (path === '/' && method === 'GET') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
            service: 'Mothership Server',
            version: '1.0.0',
            status: 'running',
            endpoints: ['/api/agent/register', '/health']
        }));
    }
    // 404 para outras rotas
    else {
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
            error: 'Not Found',
            path: path,
            method: method
        }));
    }
});

// Iniciar servidor
checkIfRunning(); // Verificar se já está rodando

server.listen(PORT, HOST, () => {
    savePid(); // Salvar PID
    log(`🚀 Mothership Server iniciado em http://${HOST}:${PORT}`);
    log(`📡 Endpoint: /api/agent/register`);
    log(`❤️  Health check: /health`);
    log(`📄 PID: ${process.pid}`);
});

// Graceful shutdown
process.on('SIGTERM', () => {
    log('🛑 Recebido SIGTERM, encerrando servidor...');
    cleanup();
    server.close(() => {
        log('✅ Servidor encerrado gracefully');
        process.exit(0);
    });
});

process.on('SIGINT', () => {
    log('🛑 Recebido SIGINT, encerrando servidor...');
    cleanup();
    server.close(() => {
        log('✅ Servidor encerrado gracefully');
        process.exit(0);
    });
});
