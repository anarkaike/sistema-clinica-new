<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

/**
 * Security Headers Middleware
 * 
 * Adiciona headers de segurança HTTP para proteger contra:
 * - Clickjacking (X-Frame-Options)
 * - MIME sniffing (X-Content-Type-Options)
 * - XSS (X-XSS-Protection)
 * - Man-in-the-middle (Strict-Transport-Security)
 * - Information leakage (Referrer-Policy)
 * - XSS e injection attacks (Content-Security-Policy)
 */
class SecurityHeaders
{
    /**
     * Handle an incoming request.
     */
    public function handle(Request $request, Closure $next): Response
    {
        $response = $next($request);

        // Proteção contra Clickjacking
        // Permite que a página seja exibida apenas no mesmo domínio
        $response->headers->set('X-Frame-Options', 'SAMEORIGIN');

        // Proteção contra MIME sniffing
        // Força o navegador a respeitar o Content-Type declarado
        $response->headers->set('X-Content-Type-Options', 'nosniff');

        // Proteção XSS legada (para navegadores antigos)
        // Ativa o filtro XSS do navegador
        $response->headers->set('X-XSS-Protection', '1; mode=block');

        // Política de Referrer
        // Envia referrer apenas para o mesmo domínio ou HTTPS
        $response->headers->set('Referrer-Policy', 'strict-origin-when-cross-origin');

        // HSTS (HTTP Strict Transport Security)
        // Força HTTPS por 1 ano (apenas em produção)
        if (config('app.env') === 'production') {
            $response->headers->set(
                'Strict-Transport-Security',
                'max-age=31536000; includeSubDomains; preload'
            );
        }

        // Content Security Policy (CSP)
        // Define fontes permitidas para recursos
        $csp = $this->getContentSecurityPolicy();
        $response->headers->set('Content-Security-Policy', $csp);

        // Permissions Policy (Feature Policy)
        // Controla quais recursos do navegador podem ser usados
        $response->headers->set('Permissions-Policy', $this->getPermissionsPolicy());

        return $response;
    }

    /**
     * Gera a política de Content Security Policy
     */
    private function getContentSecurityPolicy(): string
    {
        // Define origens de desenvolvimento para Vite (suporta porta padrão 5173 e fallback 5174)
        $devOrigins = config('app.env') !== 'production' ? " http://localhost:5173 http://localhost:5174" : "";
        $devConnect = config('app.env') !== 'production' ? " http://localhost:5173 http://localhost:5174 ws://localhost:5173 ws://localhost:5174" : "";

        $directives = [
            // Fallback padrão: apenas recursos do mesmo domínio
            "default-src 'self'",

            // Scripts: permite inline e eval (necessário para Vue.js em dev)
            // TODO: Remover 'unsafe-inline' e 'unsafe-eval' em produção usando nonces
            "script-src 'self' 'unsafe-inline' 'unsafe-eval'" . $devOrigins,

            // Estilos: permite inline (necessário para Tailwind e componentes)
            "style-src 'self' 'unsafe-inline'" . $devOrigins,

            // Imagens: permite data URIs e HTTPS externo
            "img-src 'self' data: https:" . $devOrigins,

            // Fontes: permite data URIs
            "font-src 'self' data:" . $devOrigins,

            // Conexões (AJAX, WebSocket): permite localhost:5173/5174 para Vite HMR
            "connect-src 'self'" . $devConnect,

            // Frames: apenas mesmo domínio
            "frame-src 'self'",

            // Objetos (Flash, etc): bloqueia
            "object-src 'none'",

            // Media (audio, video): apenas mesmo domínio
            "media-src 'self'",

            // Workers: apenas mesmo domínio
            "worker-src 'self'",

            // Formulários: apenas mesmo domínio
            "form-action 'self'",

            // Frames ancestrais: apenas mesmo domínio (complementa X-Frame-Options)
            "frame-ancestors 'self'",

            // Base URI: apenas mesmo domínio
            "base-uri 'self'",

            // Upgrade insecure requests (força HTTPS em produção)
            config('app.env') === 'production' ? 'upgrade-insecure-requests' : '',
        ];

        return implode('; ', array_filter($directives));
    }

    /**
     * Gera a política de Permissions Policy
     */
    private function getPermissionsPolicy(): string
    {
        return implode(', ', [
            'camera=()',           // Bloqueia acesso à câmera
            'microphone=()',       // Bloqueia acesso ao microfone
            'geolocation=()',      // Bloqueia acesso à localização
            'payment=()',          // Bloqueia Payment Request API
            'usb=()',              // Bloqueia acesso USB
            'magnetometer=()',     // Bloqueia magnetômetro
            'gyroscope=()',        // Bloqueia giroscópio
            'accelerometer=()',    // Bloqueia acelerômetro
        ]);
    }
}
