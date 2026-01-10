<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Symfony\Component\HttpFoundation\Response;

/**
 * Middleware para envolver requests de teste em transactions
 *
 * Permite rollback automático após cada request, acelerando testes
 * e eliminando necessidade de cleanup manual.
 *
 * Uso: Adicionar ao grupo de middleware 'api' apenas em ambiente testing
 */
class TestDatabaseTransaction
{
    /**
     * Handle an incoming request.
     */
    public function handle(Request $request, Closure $next): Response
    {
        // Só ativar em ambiente de teste
        if (! app()->environment('testing')) {
            return $next($request);
        }

        // Iniciar transaction antes da request
        DB::beginTransaction();

        try {
            $response = $next($request);

            // Rollback após response (mesmo se bem-sucedida)
            // Isso garante que dados de teste não persistam
            DB::rollBack();

            return $response;
        } catch (\Throwable $e) {
            // Em caso de erro, também fazer rollback
            DB::rollBack();
            throw $e;
        }
    }
}
