<?php

namespace App\Http\Controllers\Api;

use App\Http\Resources\ChangelogResource;
use App\Http\Traits\ApiResponseTrait;
use App\Models\Business;
use App\Repositories\Contracts\UserChangelogViewRepositoryInterface;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Log;

class ChangelogController
{
    use ApiResponseTrait;

    public function __construct(
        protected UserChangelogViewRepositoryInterface $changelogViewRepository
    ) {}

    /**
     * Retorna o changelog completo e identifica versões não vistas pelo usuário
     */
    public function index(Request $request): JsonResponse
    {
        try {
            Log::info('ChangelogController@index - Início');
            $user = $request->user();
            $businessId = $request->header('X-Business-Id') ? (int) $request->header('X-Business-Id') : null;

            if (! $user) {
                Log::warning('ChangelogController@index - Usuário não autenticado');
                return $this->unauthorizedResponse(__('api.unauthorized'));
            }

            $changelogPath = base_path('.ai-doc/data/changelog/changelog.json');

            if (! File::exists($changelogPath)) {
                return $this->errorResponse(__('changelog.file_not_found'), 404);
            }

            $changelogContent = File::get($changelogPath);
            $changelogData = json_decode($changelogContent, true);

            if (json_last_error() !== JSON_ERROR_NONE) {
                Log::error('Erro ao decodificar changelog.json', ['error' => json_last_error_msg()]);

                return $this->errorResponse(__('changelog.invalid_json'), 500);
            }

            // Detecta versões duplicadas
            $versions = $changelogData['versions'] ?? [];
            $versionCounts = [];
            $duplicateVersions = [];

            foreach ($versions as $index => $version) {
                $versionString = $version['version'] ?? '';
                if (! isset($versionCounts[$versionString])) {
                    $versionCounts[$versionString] = [];
                }
                $versionCounts[$versionString][] = $index;
            }

            // Identifica versões que aparecem mais de uma vez
            foreach ($versionCounts as $versionString => $indices) {
                if (count($indices) > 1) {
                    $duplicateVersions[] = $versionString;
                }
            }

            // Marca versões duplicadas e adiciona índice de duplicata
            $processedVersions = [];
            $duplicateIndexes = [];

            foreach ($versions as $index => $version) {
                $versionString = $version['version'] ?? '';
                $isDuplicate = in_array($versionString, $duplicateVersions, true);

                if ($isDuplicate) {
                    if (! isset($duplicateIndexes[$versionString])) {
                        $duplicateIndexes[$versionString] = 0;
                    }
                    $version['is_duplicate'] = true;
                    $version['duplicate_index'] = $duplicateIndexes[$versionString]++;
                } else {
                    $version['is_duplicate'] = false;
                    $version['duplicate_index'] = 0;
                }

                $processedVersions[] = $version;
            }

            // Log warning se houver duplicatas
            if (! empty($duplicateVersions)) {
                Log::warning('Versões duplicadas detectadas no changelog.json', [
                    'duplicate_versions' => $duplicateVersions,
                    'user_id' => $user->id,
                    'business_id' => $businessId,
                ]);
            }

            $viewedVersions = $this->changelogViewRepository->getViewedVersions($user->id, $businessId);
            $unviewedVersions = [];

            Log::debug('[Changelog] Verificando versões não vistas', [
                'user_id' => $user->id,
                'business_id' => $businessId,
                'total_versions' => count($processedVersions),
                'viewed_versions' => $viewedVersions,
                'viewed_count' => count($viewedVersions),
            ]);

            foreach ($processedVersions as $version) {
                if (! in_array($version['version'], $viewedVersions, true)) {
                    $unviewedVersions[] = $version;
                }
            }

            Log::debug('[Changelog] Resultado da verificação', [
                'user_id' => $user->id,
                'unviewed_count' => count($unviewedVersions),
                'unviewed_versions' => array_map(fn ($v) => $v['version'], $unviewedVersions),
                'has_unviewed' => count($unviewedVersions) > 0,
            ]);

            // Prepara mensagem de alerta se houver duplicatas
            $duplicateWarning = null;
            if (! empty($duplicateVersions)) {
                $duplicateWarning = [
                    'message' => __('changelog.duplicate_versions_detected'),
                    'affected_versions' => $duplicateVersions,
                    'recommendation' => __('changelog.duplicate_recommendation'),
                    'why_happened' => __('changelog.duplicate_why_happened'),
                    'how_to_fix' => __('changelog.duplicate_how_to_fix'),
                ];
            }

            return $this->successResponse([
                'current_version' => $changelogData['current_version'] ?? '1.0.0',
                'versions' => array_map(fn ($v) => (new ChangelogResource($v))->toArray($request), $processedVersions),
                'unviewed_versions' => array_map(fn ($v) => (new ChangelogResource($v))->toArray($request), $unviewedVersions),
                'has_unviewed' => count($unviewedVersions) > 0,
                'unviewed_count' => count($unviewedVersions),
                'has_duplicates' => ! empty($duplicateVersions),
                'duplicate_versions' => $duplicateVersions,
                'duplicate_warning' => $duplicateWarning,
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
            $businessId = $request->header('X-Business-Id') ? (int) $request->header('X-Business-Id') : null;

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

            $this->changelogViewRepository->markAsViewed($user->id, $businessId, $version);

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
            $businessId = $request->header('X-Business-Id') ? (int) $request->header('X-Business-Id') : null;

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
            $marked = [];

            foreach ($versions as $version) {
                $this->changelogViewRepository->markAsViewed($user->id, $businessId, $version);
                $marked[] = $version;
            }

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
            $businessIdHeader = $request->header('X-Business-Id');

            // Tratamento mais robusto do business_id
            $businessId = null;
            if ($businessIdHeader) {
                $headerValue = trim((string) $businessIdHeader);
                if ($headerValue !== '' && $headerValue !== 'null' && $headerValue !== '0' && is_numeric($headerValue)) {
                    $businessId = (int) $headerValue;
                    if ($businessId <= 0) {
                        $businessId = null;
                    }
                }
            }

            Log::info('incrementOpenCount - Início', [
                'user_id' => $user?->id,
                'business_id_header' => $businessIdHeader,
                'business_id' => $businessId,
                'version' => $request->input('version'),
                'all_headers' => $request->headers->all(),
            ]);

            if (! $user) {
                Log::warning('incrementOpenCount - Usuário não autenticado');

                return $this->unauthorizedResponse(__('api.unauthorized'));
            }

            $request->validate([
                'version' => 'required|string|max:50',
            ], [], [
                'version' => __('changelog.version'),
            ]);

            $version = $request->input('version');

            // Valida se o business_id existe (se fornecido) - se não existir, usa null
            if ($businessId !== null && ! Business::where('business_id', $businessId)->exists()) {
                Log::warning('Business não encontrado ao incrementar open_count - usando null', [
                    'user_id' => $user->id,
                    'business_id_invalid' => $businessId,
                    'version' => $version,
                ]);

                $businessId = null; // Define como null se não existir
            }

            Log::info('Incrementando open_count', [
                'user_id' => $user->id,
                'business_id' => $businessId,
                'version' => $version,
            ]);

            $view = $this->changelogViewRepository->incrementOpenCount($user->id, $businessId, $version);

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
            // Log detalhado do erro
            Log::error('Erro ao incrementar contador de aberturas', [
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

            $message = __('changelog.error_incrementing_count');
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
     * Atualiza o status de uma versão (visto, testado, feedback)
     */
    public function updateVersionStatus(Request $request): JsonResponse
    {
        try {
            $user = $request->user();
            $businessIdHeader = $request->header('X-Business-Id');

            // Tratamento mais robusto do business_id
            $businessId = null;
            if ($businessIdHeader) {
                $headerValue = trim((string) $businessIdHeader);
                if ($headerValue !== '' && $headerValue !== 'null' && $headerValue !== '0' && is_numeric($headerValue)) {
                    $businessId = (int) $headerValue;
                    if ($businessId <= 0) {
                        $businessId = null;
                    }
                }
            }

            Log::info('updateVersionStatus - Início', [
                'user_id' => $user?->id,
                'business_id_header' => $businessIdHeader,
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

            // Valida se o business_id existe (se fornecido) - se não existir, usa null
            if ($businessId !== null && ! Business::where('business_id', $businessId)->exists()) {
                Log::warning('Business não encontrado ao atualizar status da versão - usando null', [
                    'user_id' => $user->id,
                    'business_id_invalid' => $businessId,
                    'version' => $version,
                ]);

                $businessId = null; // Define como null se não existir
            }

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

            $view = $this->changelogViewRepository->updateVersionStatus($user->id, $businessId, $version, $data);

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
            $businessId = $request->header('X-Business-Id') ? (int) $request->header('X-Business-Id') : null;

            if (! $user) {
                return $this->unauthorizedResponse(__('api.unauthorized'));
            }

            $view = $this->changelogViewRepository->getVersionData($user->id, $businessId, $version);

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
