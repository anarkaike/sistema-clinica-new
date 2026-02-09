#!/usr/bin/env node

/**
 * Mothership Server - Endpoint mínimo para handshake de agentes
 * Escuta na porta 3456 e responde ao /api/agent/register
 */

const http = require('http');
const url = require('url');

const PORT = 3456;
const HOST = '0.0.0.0'; // Aceita conexões de qualquer IP

// Log simples com timestamp
function log(message) {
    console.log(`[${new Date().toISOString()}] ${message}`);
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
server.listen(PORT, HOST, () => {
    log(`🚀 Mothership Server iniciado em http://${HOST}:${PORT}`);
    log(`📡 Endpoint: /api/agent/register`);
    log(`❤️  Health check: /health`);
});

// Graceful shutdown
process.on('SIGTERM', () => {
    log('🛑 Recebido SIGTERM, encerrando servidor...');
    server.close(() => {
        log('✅ Servidor encerrado gracefully');
        process.exit(0);
    });
});

process.on('SIGINT', () => {
    log('🛑 Recebido SIGINT, encerrando servidor...');
    server.close(() => {
        log('✅ Servidor encerrado gracefully');
        process.exit(0);
    });
});
