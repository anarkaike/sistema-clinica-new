<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

/**
 * Middleware para log automático de atividades de usuários
 * 
 * Registra ações importantes como visualizações, exportações e ações administrativas
 * usando o pacote spatie/laravel-activitylog
 */
class LogActivity
{
    /**
     * Handle an incoming request.
     */
    public function handle(Request $request, Closure $next): Response
    {
        $response = $next($request);

        // Apenas logar requisições autenticadas e bem-sucedidas
        if (!auth()->check() || $response->getStatusCode() >= 400) {
            return $response;
        }

        // Logar apenas rotas específicas (evitar overhead)
        $this->logSpecificActions($request);

        return $response;
    }

    /**
     * Loga ações específicas baseadas na rota
     */
    private function logSpecificActions(Request $request): void
    {
        $route = $request->route();
        if (!$route) {
            return;
        }

        $routeName = $route->getName();
        $method = $request->method();

        // Exemplo: Logar visualizações de recursos sensíveis
        if ($method === 'GET' && str_contains($routeName, '.show')) {
            $this->logResourceView($request, $routeName);
        }

        // Exemplo: Logar exportações
        if (str_contains($routeName, 'export')) {
            $this->logExport($request, $routeName);
        }
    }

    /**
     * Loga visualização de recurso
     */
    private function logResourceView(Request $request, string $routeName): void
    {
        $resourceType = $this->extractResourceType($routeName);
        
        activity()
            ->causedBy(auth()->user())
            ->withProperties([
                'ip' => $request->ip(),
                'user_agent' => $request->userAgent(),
                'route' => $routeName,
            ])
            ->log("Visualizou {$resourceType}");
    }

    /**
     * Loga exportação de dados
     */
    private function logExport(Request $request, string $routeName): void
    {
        activity()
            ->causedBy(auth()->user())
            ->withProperties([
                'ip' => $request->ip(),
                'route' => $routeName,
                'filters' => $request->query(),
            ])
            ->log('Exportou relatório');
    }

    /**
     * Extrai o tipo de recurso do nome da rota
     */
    private function extractResourceType(string $routeName): string
    {
        // Exemplo: "users.show" -> "usuário"
        $parts = explode('.', $routeName);
        return $parts[0] ?? 'recurso';
    }
}
