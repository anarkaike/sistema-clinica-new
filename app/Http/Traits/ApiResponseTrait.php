<?php

namespace App\Http\Traits;

use Illuminate\Http\JsonResponse;
use Illuminate\Http\Response;
use Illuminate\Support\Facades\Log;

/**
 * Trait para padronizar respostas da API
 */
trait ApiResponseTrait
{
    /**
     * Retorna uma resposta de sucesso
     *
     * @param  mixed  $data
     */
    protected function successResponse($data = null, string $message = '', int $statusCode = Response::HTTP_OK): JsonResponse
    {
        $response = [
            'success' => true,
            'message' => $message ?: __('api.success'),
        ];

        if (! is_null($data)) {
            $response['data'] = $data;
        }

        return response()->json($response, $statusCode);
    }

    /**
     * Retorna uma resposta de erro
     */
    protected function errorResponse(string $message = '', int $statusCode = Response::HTTP_BAD_REQUEST, array $errors = []): JsonResponse
    {
        $response = [
            'success' => false,
            'message' => $message ?: __('api.error_occurred'),
        ];

        if (! empty($errors)) {
            $response['errors'] = $errors;
        }

        // Log de erros do servidor (500)
        if ($statusCode >= 500) {
            Log::error($message, [
                'status_code' => $statusCode,
                'errors' => $errors,
                'trace' => debug_backtrace(DEBUG_BACKTRACE_IGNORE_ARGS, 5),
            ]);
        }

        return response()->json($response, $statusCode);
    }

    /**
     * Retorna uma resposta de sucesso para criação de recurso
     *
     * @param  mixed  $data
     */
    protected function createdResponse($data = null, string $message = ''): JsonResponse
    {
        return $this->successResponse(
            $data,
            $message ?: __('api.created'),
            Response::HTTP_CREATED
        );
    }

    /**
     * Retorna uma resposta de sucesso sem conteúdo
     */
    protected function noContentResponse(string $message = ''): JsonResponse
    {
        return $this->successResponse(
            null,
            $message ?: __('api.deleted'),
            Response::HTTP_NO_CONTENT
        );
    }

    /**
     * Retorna uma resposta de validação
     */
    protected function validationErrorResponse(array $errors, string $message = ''): JsonResponse
    {
        return $this->errorResponse(
            $message ?: __('api.validation_error'),
            Response::HTTP_UNPROCESSABLE_ENTITY,
            $errors
        );
    }

    /**
     * Retorna uma resposta de recurso não encontrado
     */
    protected function notFoundResponse(string $message = ''): JsonResponse
    {
        return $this->errorResponse(
            $message ?: __('api.not_found'),
            Response::HTTP_NOT_FOUND
        );
    }

    /**
     * Retorna uma resposta de não autorizado
     */
    protected function unauthorizedResponse(string $message = ''): JsonResponse
    {
        return $this->errorResponse(
            $message ?: __('api.unauthorized'),
            Response::HTTP_UNAUTHORIZED
        );
    }

    /**
     * Retorna uma resposta de acesso negado
     */
    protected function forbiddenResponse(string $message = ''): JsonResponse
    {
        return $this->errorResponse(
            $message ?: __('api.forbidden'),
            Response::HTTP_FORBIDDEN
        );
    }
}
