<?php

namespace App\Exceptions;

use Illuminate\Auth\Access\AuthorizationException;
use Illuminate\Auth\AuthenticationException;
use Illuminate\Database\Eloquent\ModelNotFoundException;
use Illuminate\Foundation\Exceptions\Handler as ExceptionHandler;
use Illuminate\Http\Exceptions\ThrottleRequestsException;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Validation\ValidationException;
use Symfony\Component\HttpKernel\Exception\HttpException;
use Symfony\Component\HttpKernel\Exception\MethodNotAllowedHttpException;
use Symfony\Component\HttpKernel\Exception\NotFoundHttpException;
use Throwable;

class Handler extends ExceptionHandler
{
    /**
     * A list of the exception types that are not reported.
     *
     * @var array<int, class-string<Throwable>>
     */
    protected $dontReport = [
        //
    ];

    /**
     * A list of the inputs that are never flashed for validation exceptions.
     *
     * @var array<int, string>
     */
    protected $dontFlash = [
        'current_password',
        'password',
        'password_confirmation',
    ];

    /**
     * Register the exception handling callbacks for the application.
     *
     * @return void
     */
    public function register()
    {
        $this->reportable(function (Throwable $e) {
            // Gera sugestões de IA para exceções quando APP_DEBUG=true
            if (config('app.debug') && config('ai.enabled', true)) {
                $this->addAiSuggestionToLog($e);
            }
        });
    }

    /**
     * Adiciona sugestão de IA ao log da exceção
     */
    protected function addAiSuggestionToLog(Throwable $exception): void
    {
        try {
            $error = $exception->getMessage();
            $context = [
                'exception' => $exception,
                'trace' => $exception->getTraceAsString(),
                'file' => $exception->getFile(),
                'line' => $exception->getLine(),
            ];

            $suggestion = ai_suggest($error, $context);

            if ($suggestion) {
                Log::channel('single')->error('[AI Suggestion]', [
                    'exception' => get_class($exception),
                    'message' => $error,
                    'ai_suggestion' => $suggestion,
                    'file' => $exception->getFile(),
                    'line' => $exception->getLine(),
                ]);
            }
        } catch (\Throwable $e) {
            // Silenciosamente ignora erros ao gerar sugestões de IA
            // para não interferir no fluxo normal de logging
            Log::debug('[AI] Erro ao gerar sugestão de IA', [
                'error' => $e->getMessage(),
            ]);
        }
    }

    /**
     * Render an exception into an HTTP response.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Symfony\Component\HttpFoundation\Response
     *
     * @throws \Throwable
     */
    public function render($request, Throwable $e)
    {
        // Se for uma requisição de API, retorne JSON
        if ($request->expectsJson() || $request->is('api/*')) {
            return $this->handleApiException($request, $e);
        }

        return parent::render($request, $e);
    }

    /**
     * Handle API exceptions
     *
     * @param  Request  $request
     */
    private function handleApiException($request, Throwable $exception): JsonResponse
    {
        $exception = $this->prepareException($exception);

        if ($exception instanceof AuthenticationException) {
            return $this->errorResponse(__('api.unauthenticated'), 401);
        }

        if ($exception instanceof AuthorizationException) {
            return $this->errorResponse(__('api.unauthorized'), 403);
        }

        if ($exception instanceof ModelNotFoundException) {
            return $this->errorResponse(__('api.not_found_model'), 404);
        }

        if ($exception instanceof NotFoundHttpException) {
            return $this->errorResponse(__('api.not_found'), 404);
        }

        if ($exception instanceof MethodNotAllowedHttpException) {
            return $this->errorResponse(__('api.method_not_allowed'), 405);
        }

        if ($exception instanceof ValidationException) {
            return $this->errorResponse(
                __('api.validation_error'),
                422,
                $exception->errors()
            );
        }

        if ($exception instanceof ThrottleRequestsException) {
            return $this->errorResponse(
                __('api.too_many_requests'),
                $exception->getStatusCode()
            );
        }

        // Se for um erro HTTP genérico
        if ($exception instanceof HttpException) {
            $statusCode = $exception->getStatusCode();
            $message = $exception->getMessage() ?: __('api.error_occurred');

            return $this->errorResponse($message, $statusCode);
        }

        // Se for um erro inesperado, retorne 500
        if (config('app.debug')) {
            return $this->errorResponse(
                $exception->getMessage(),
                500,
                [
                    'exception' => get_class($exception),
                    'file' => $exception->getFile(),
                    'line' => $exception->getLine(),
                    'trace' => $exception->getTraceAsString(),
                ]
            );
        }

        return $this->errorResponse(__('api.server_error'), 500);
    }

    /**
     * Return a standardized JSON error response
     */
    private function errorResponse(string $message, int $code, array $errors = []): JsonResponse
    {
        $response = [
            'success' => false,
            'message' => $message,
        ];

        if (! empty($errors)) {
            $response['errors'] = $errors;
        }

        return response()->json($response, $code);
    }
}
