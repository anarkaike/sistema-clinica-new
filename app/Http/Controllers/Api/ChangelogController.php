<?php

namespace App\Http\Controllers\Api;

use App\Http\Resources\ChangelogResource;
use App\Http\Traits\ApiResponseTrait;
use App\Services\ChangelogService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;

class ChangelogController
{
    use ApiResponseTrait;

    public function __construct(
        protected ChangelogService $changelogService
    ) {}

    /**
     * Retorna o changelog completo e identifica versões não vistas pelo usuário
     */
    public function index(Request $request): JsonResponse
    {
        try {
            Log::info('ChangelogController@index - Início');
            $user = $request->user();
            $businessId = $this->changelogService->getValidatedBusinessId($request);

            if (! $user) {
                Log::warning('ChangelogController@index - Usuário não autenticado');
                return $this->unauthorizedResponse(__('api.unauthorized'));
            }

            try {
                $indexData = $this->changelogService->buildIndexData($user->id, $businessId);
            } catch (\RuntimeException $e) {
                if ($e->getMessage() === 'file_not_found') {
                    return $this->errorResponse(__('changelog.file_not_found'), 404);
                }
                if ($e->getMessage() === 'invalid_json') {
                    return $this->errorResponse(__('changelog.invalid_json'), 500);
                }
                throw $e;
            }

            return $this->successResponse([
                'current_version' => $indexData['current_version'],
                'versions' => array_map(fn ($v) => (new ChangelogResource($v))->toArray($request), $indexData['processed_versions']),
                'unviewed_versions' => array_map(fn ($v) => (new ChangelogResource($v))->toArray($request), $indexData['unviewed_versions']),
                'has_unviewed' => count($indexData['unviewed_versions']) > 0,
                'unviewed_count' => count($indexData['unviewed_versions']),
                'has_duplicates' => ! empty($indexData['duplicate_versions']),
                'duplicate_versions' => $indexData['duplicate_versions'],
                'duplicate_warning' => $indexData['duplicate_warning'],
            ]);
        } catch (\Exception $e) {
            Log::error('Erro ao buscar changelog', [
                'error' => $e->getMessage(),
                'trace' => $e->getTraceAsString(),
            ]);

            return $this->errorResponse(__('changelog.error_loading'), 500);
        }
    }

    /**
     * Marca uma versão como vista pelo usuário
     */
    public function markAsViewed(Request $request): JsonResponse
    {
        try {
            Log::info('ChangelogController@markAsViewed - Início', ['data' => $request->all()]);
            $user = $request->user();
            $businessId = $this->changelogService->getValidatedBusinessId($request);

            if (! $user) {
                Log::warning('ChangelogController@markAsViewed - Usuário não autenticado');
                return $this->unauthorizedResponse(__('api.unauthorized'));
            }

            $request->validate([
                'version' => 'required|string|max:50',
            ], [], [
                'version' => __('changelog.version'),
            ]);

            $version = $request->input('version');

            $this->changelogService->markAsViewed($user->id, $businessId, $version);

            return $this->successResponse([
                'version' => $version,
                'viewed_at' => now()->toIso8601String(),
            ], __('changelog.marked_as_viewed'));
        } catch (\Illuminate\Validation\ValidationException $e) {
            return $this->validationErrorResponse($e->errors());
        } catch (\Exception $e) {
            Log::error('Erro ao marcar versão como vista', [
                'error' => $e->getMessage(),
                'trace' => $e->getTraceAsString(),
            ]);

            return $this->errorResponse(__('changelog.error_marking_viewed'), 500);
        }
    }

    /**
     * Marca múltiplas versões como vistas
     */
    public function markMultipleAsViewed(Request $request): JsonResponse
    {
        try {
            Log::info('ChangelogController@markMultipleAsViewed - Início', ['data' => $request->all()]);
            $user = $request->user();
            $businessId = $this->changelogService->getValidatedBusinessId($request);

            if (! $user) {
                Log::warning('ChangelogController@markMultipleAsViewed - Usuário não autenticado');
                return $this->unauthorizedResponse(__('api.unauthorized'));
            }

            $request->validate([
                'versions' => 'required|array',
                'versions.*' => 'required|string|max:50',
            ], [], [
                'versions' => __('changelog.versions'),
                'versions.*' => __('changelog.version'),
            ]);

            $versions = $request->input('versions');
            $marked = $this->changelogService->markMultipleAsViewed($user->id, $businessId, $versions);

            return $this->successResponse([
                'versions' => $marked,
                'viewed_at' => now()->toIso8601String(),
            ], __('changelog.marked_multiple_as_viewed'));
        } catch (\Illuminate\Validation\ValidationException $e) {
            return $this->validationErrorResponse($e->errors());
        } catch (\Throwable $e) {
            Log::error('Erro ao marcar múltiplas versões como vistas - CRÍTICO', [
                'error' => $e->getMessage(),
                'file' => $e->getFile(),
                'line' => $e->getLine(),
                'trace' => $e->getTraceAsString(),
            ]);

            return $this->errorResponse(__('changelog.error_marking_viewed'), 500);
        }
    }

    /**
     * Incrementa o contador de aberturas do modal para uma versão
     */
    public function incrementOpenCount(Request $request): JsonResponse
    {
        // Log inicial para garantir que o método está sendo chamado
        \Illuminate\Support\Facades\Log::info('=== incrementOpenCount MÉTODO CHAMADO ===', [
            'timestamp' => now()->toDateTimeString(),
            'method' => $request->method(),
            'path' => $request->path(),
            'ip' => $request->ip(),
        ]);

        try {
            $user = $request->user();
            $businessId = $this->changelogService->getValidatedBusinessId($request);

            $request->validate([
                'version' => 'required|string|max:50',
            ], [], [
                'version' => __('changelog.version'),
            ]);

            $version = $request->input('version');

            Log::info('incrementOpenCount - Início', [
                'user_id' => $user?->id,
                'business_id' => $businessId,
                'version' => $version,
                'all_headers' => $request->headers->all(),
            ]);

            Log::info('Incrementando open_count', [
                'user_id' => $user->id,
                'business_id' => $businessId,
                'version' => $version,
            ]);

            $view = $this->changelogService->incrementOpenCount($user->id, $businessId, $version);

            Log::info('Open count incrementado com sucesso', [
                'user_id' => $user->id,
                'version' => $version,
                'open_count' => $view->open_count,
                'is_viewed' => $view->is_viewed,
                'is_opened' => $view->is_opened,
            ]);

            return $this->successResponse([
                'version' => $version,
                'is_viewed' => $view->is_viewed,
                'is_tested' => $view->is_tested,
                'is_readed' => $view->is_readed,
                'is_opened' => $view->is_opened?->toIso8601String(),
                'open_count' => $view->open_count,
                'feedback' => $view->feedback,
            ]);
        } catch (\Illuminate\Validation\ValidationException $e) {
            Log::warning('Erro de validação ao incrementar open_count', [
                'errors' => $e->errors(),
                'request_data' => $request->all(),
            ]);

            return $this->validationErrorResponse($e->errors());
        } catch (\Illuminate\Database\QueryException $e) {
            Log::error('Erro de banco de dados ao incrementar open_count', [
                'error' => $e->getMessage(),
                'sql' => $e->getSql() ?? null,
                'bindings' => $e->getBindings() ?? null,
                'user_id' => $request->user()?->id,
                'business_id' => $request->header('X-Business-Id'),
                'version' => $request->input('version'),
            ]);

            $message = __('changelog.error_database');
            $errors = [];

            if (config('app.debug')) {
                $errors['debug'] = [
                    'message' => $e->getMessage(),
                    'file' => $e->getFile(),
                    'line' => $e->getLine(),
                ];
            }

            return $this->errorResponse($message, 500, $errors);
        } catch (\Illuminate\Database\Eloquent\ModelNotFoundException $e) {
            Log::warning('Modelo não encontrado ao incrementar open_count', [
                'model' => $e->getModel(),
                'ids' => $e->getIds(),
                'user_id' => $request->user()?->id,
                'version' => $request->input('version'),
            ]);

            return $this->notFoundResponse(__('changelog.version_not_found'));
        } catch (\Throwable $e) {
            \Illuminate\Support\Facades\Log::error('Erro no incrementOpenCount', [
                'error' => $e->getMessage(),
                'trace' => $e->getTraceAsString(),
            ]);

            return $this->errorResponse(__('changelog.error_incrementing_count'), 500);
        }
    }

    /**
     * Atualiza o status de uma versão (visto, testado, feedback)
     */
    public function updateVersionStatus(Request $request): JsonResponse
    {
        try {
                $user = $request->user();
                $businessId = $this->changelogService->getValidatedBusinessId($request);

                Log::info('incrementOpenCount - Início', [
                    'user_id' => $user?->id,
                'business_id' => $businessId,
                'version' => $request->input('version'),
                'request_data' => $request->all(),
                'all_headers' => $request->headers->all(),
            ]);

            if (! $user) {
                Log::warning('updateVersionStatus - Usuário não autenticado');

                return $this->unauthorizedResponse(__('api.unauthorized'));
            }

            $request->validate([
                'version' => 'required|string|max:50',
                'is_viewed' => 'sometimes|boolean',
                'is_tested' => 'sometimes|boolean',
                'is_readed' => 'sometimes|boolean',
                'feedback' => 'sometimes|array',
                'feedback.satisfaction' => 'sometimes|integer|min:0|max:10',
                'feedback.functionality' => 'sometimes|integer|min:0|max:10',
                'feedback.design' => 'sometimes|integer|min:0|max:10',
                'feedback.userexperience' => 'sometimes|integer|min:0|max:10',
                'feedback.performance' => 'sometimes|integer|min:0|max:10',
                'feedback.utility' => 'sometimes|integer|min:0|max:10',
                'feedback.comment' => 'sometimes|nullable|string|max:1000',
                'feedback.bugreport' => 'sometimes|nullable|string|max:1000',
            ], [], [
                'version' => __('changelog.version'),
            ]);

            $version = $request->input('version');
            $data = [];

            // Garante que is_opened não possa ser atualizado via API
            if ($request->has('is_opened')) {
                Log::warning('Tentativa de atualizar is_opened via API - ignorado', [
                    'user_id' => $user->id,
                    'version' => $version,
                ]);
            }

            if ($request->has('is_viewed')) {
                $data['is_viewed'] = $request->boolean('is_viewed');
            }

            if ($request->has('is_tested')) {
                $data['is_tested'] = $request->boolean('is_tested');
            }

            if ($request->has('is_readed')) {
                $data['is_readed'] = $request->boolean('is_readed');
            }

            if ($request->has('feedback')) {
                $data['feedback'] = $request->input('feedback');
            }

            Log::info('Atualizando status da versão', [
                'user_id' => $user->id,
                'business_id' => $businessId,
                'version' => $version,
                'data' => $data,
                'request_all' => $request->all(),
            ]);

            $view = $this->changelogService->updateVersionStatus($user->id, $businessId, $version, $data);

            Log::info('Status da versão atualizado com sucesso', [
                'user_id' => $user->id,
                'version' => $version,
                'is_viewed' => $view->is_viewed,
                'is_tested' => $view->is_tested,
                'is_readed' => $view->is_readed,
            ]);

            return $this->successResponse([
                'version' => $version,
                'is_viewed' => $view->is_viewed,
                'is_tested' => $view->is_tested,
                'is_readed' => $view->is_readed,
                'is_opened' => $view->is_opened?->toIso8601String(),
                'feedback' => $view->feedback,
            ]);
        } catch (\Illuminate\Validation\ValidationException $e) {
            Log::warning('Erro de validação ao atualizar status da versão', [
                'errors' => $e->errors(),
                'request_data' => $request->all(),
            ]);

            return $this->validationErrorResponse($e->errors());
        } catch (\Illuminate\Database\QueryException $e) {
            Log::error('Erro de banco de dados ao atualizar status da versão', [
                'error' => $e->getMessage(),
                'sql' => $e->getSql() ?? null,
                'bindings' => $e->getBindings() ?? null,
                'user_id' => $request->user()?->id,
                'business_id' => $request->header('X-Business-Id'),
                'version' => $request->input('version'),
            ]);

            $message = __('changelog.error_database');
            $errors = [];

            if (config('app.debug')) {
                $errors['debug'] = [
                    'message' => $e->getMessage(),
                    'file' => $e->getFile(),
                    'line' => $e->getLine(),
                ];
            }

            return $this->errorResponse($message, 500, $errors);
        } catch (\Illuminate\Database\Eloquent\ModelNotFoundException $e) {
            Log::warning('Modelo não encontrado ao atualizar status da versão', [
                'model' => $e->getModel(),
                'ids' => $e->getIds(),
                'user_id' => $request->user()?->id,
                'version' => $request->input('version'),
            ]);

            return $this->notFoundResponse(__('changelog.version_not_found'));
        } catch (\Throwable $e) {
            Log::error('Erro ao atualizar status da versão', [
                'error_message' => $e->getMessage(),
                'error_file' => $e->getFile(),
                'error_line' => $e->getLine(),
                'error_trace' => $e->getTraceAsString(),
                'exception_class' => get_class($e),
                'user_id' => $request->user()?->id,
                'business_id' => $request->header('X-Business-Id'),
                'version' => $request->input('version'),
                'request_data' => $request->all(),
            ]);

            $message = __('changelog.error_updating_status');
            $errors = [];

            // Adiciona detalhes de debug se estiver em modo debug
            if (config('app.debug')) {
                $errors['debug'] = [
                    'message' => $e->getMessage(),
                    'file' => basename($e->getFile()),
                    'line' => $e->getLine(),
                    'exception' => get_class($e),
                ];
            }

            return $this->errorResponse($message, 500, $errors);
        }
    }

    /**
     * Retorna os dados de uma versão específica para o usuário
     */
    public function getVersionData(Request $request, string $version): JsonResponse
    {
        try {
            $user = $request->user();
            $businessId = $this->changelogService->getValidatedBusinessId($request);

            if (! $user) {
                return $this->unauthorizedResponse(__('api.unauthorized'));
            }

            $view = $this->changelogService->getVersionData($user->id, $businessId, $version);

            if (! $view) {
                return $this->successResponse([
                    'version' => $version,
                    'is_viewed' => false,
                    'is_tested' => false,
                    'is_readed' => false,
                    'is_opened' => null,
                    'open_count' => 0,
                    'feedback' => null,
                ]);
            }

            return $this->successResponse([
                'version' => $version,
                'is_viewed' => $view->is_viewed,
                'is_tested' => $view->is_tested,
                'is_readed' => $view->is_readed,
                'is_opened' => $view->is_opened?->toIso8601String(),
                'open_count' => $view->open_count,
                'feedback' => $view->feedback,
            ]);
        } catch (\Exception $e) {
            Log::error('Erro ao buscar dados da versão', [
                'error' => $e->getMessage(),
                'trace' => $e->getTraceAsString(),
            ]);

            return $this->errorResponse(__('changelog.error_loading_version_data'), 500);
        }
    }
}
