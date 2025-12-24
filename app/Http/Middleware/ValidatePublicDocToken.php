<?php

namespace App\Http\Middleware;

use App\Models\Doc;
use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class ValidatePublicDocToken
{
    /**
     * Handle an incoming request.
     * Valida acesso a documentos via public_token quando visibility_level é 'public_link'
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        // Obtém o token da query string ou header
        $publicToken = $request->query('token') ?? $request->header('X-Public-Doc-Token');

        if (! $publicToken) {
            return response()->json([
                'type' => 'about:blank',
                'title' => 'Unauthorized',
                'status' => 401,
                'detail' => __('Public token is required to access this document.'),
            ], 401);
        }

        // Busca o documento pelo token
        $doc = Doc::where('public_token', $publicToken)
            ->where('visibility_level', 'public_link')
            ->first();

        if (! $doc) {
            return response()->json([
                'type' => 'about:blank',
                'title' => 'Not Found',
                'status' => 404,
                'detail' => __('Document not found or token is invalid.'),
            ], 404);
        }

        // Adiciona o documento ao request para uso posterior
        $request->merge(['doc' => $doc]);

        return $next($request);
    }
}
