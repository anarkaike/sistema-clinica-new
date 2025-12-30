<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Concerns\SyncableController;
use App\Http\Requests\ApiKeyRequest;
use App\Http\Requests\SyncApiKeysRequest;
use App\Models\ApiKey;
use App\Services\SyncService;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Crypt;

class ApiKeyController extends ResourceController
{
    use SyncableController;

    protected $model = ApiKey::class;

    protected $request = ApiKeyRequest::class;

    public function __construct(SyncService $syncService)
    {
        $this->middleware('auth:sanctum');
        $this->syncService = $syncService;
        parent::__construct();
    }

    public function exposedScopes(): array
    {
        return ['forBusiness', 'changedSince', 'excludeIds', 'onlyDeleted'];
    }

    public function searchableBy(): array
    {
        return ['name'];
    }

    public function filterableBy(): array
    {
        return ['api_key_id', 'business_id', 'name', 'created_at', 'updated_at'];
    }

    public function sync(SyncApiKeysRequest $request)
    {
        $validated = $request->validated();
        $businessId = (int) ($validated['business_id'] ?? 0);
        $updatedSince = $validated['updated_since'] ?? null;
        $since = $updatedSince ? Carbon::parse($updatedSince) : null;
        $excludeIds = isset($validated['exclude_ids']) && is_array($validated['exclude_ids']) ? array_map('intval', $validated['exclude_ids']) : [];

        return $this->performSync(ApiKey::class, $businessId, $since, $excludeIds, ['api_keys.api_key_id as id', 'api_keys.deleted_at'], \App\Http\Resources\ApiKeyResource::class);
    }

    /**
     * Hook executado antes de criar uma API key.
     * Define escopos padrão baseados no role admin se não forem fornecidos.
     */
    protected function beforeStore(\Orion\Http\Requests\Request $request, $model): void
    {
        parent::beforeStore($request, $model);

        // Se não houver scopes fornecidos, define escopos padrão do admin
        if (empty($model->scopes) || (is_array($model->scopes) && count($model->scopes) === 0)) {
            $model->scopes = $this->getDefaultAdminScopes();
        }

        // Gera secret e last_four se não existirem
        if (empty($model->secret_hash)) {
            $secret = \Illuminate\Support\Str::random(40);
            // Armazena a chave criptografada (reversível) para poder exibir na UI
            $model->secret_hash = Crypt::encryptString($secret);
            // Armazena a chave plain text temporariamente no array de atributos
            // O observer removerá antes de salvar usando offsetUnset
            $model->offsetSet('plain_secret', $secret);
            $model->last_four = strtoupper(substr($secret, -4));
        }
    }

    /**
     * Retorna os escopos padrão para o role admin.
     * Por enquanto, retorna um array com todas as permissões básicas.
     */
    protected function getDefaultAdminScopes(): array
    {
        // Escopos padrão para role admin - acesso completo
        return [
            'appointments:read',
            'appointments:write',
            'patients:read',
            'patients:write',
            'services:read',
            'services:write',
            'users:read',
            'users:write',
            'business:read',
            'business:write',
            'settings:read',
            'settings:write',
        ];
    }

    public function update(\Orion\Http\Requests\Request $request, ...$args)
    {
        $id = $args[0] ?? $request->route('api_key') ?? $request->route('api-key');
        $apiKey = ApiKey::query()->find($id);

        if (! $apiKey) {
            abort(404);
        }

        $this->authorize('update', $apiKey);

        $data = $request->validated();
        $apiKey->fill($data);
        $apiKey->save();

        return new \App\Http\Resources\ApiKeyResource($apiKey);
    }

    public function destroy(\Orion\Http\Requests\Request $request, ...$args)
    {
        $id = $args[0] ?? $request->route('api_key') ?? $request->route('api-key');
        $apiKey = ApiKey::query()->find($id);

        if (! $apiKey) {
            abort(404);
        }

        $this->authorize('delete', $apiKey);

        $apiKey->delete();

        return response()->json(['id' => $id], 200);
    }
}
