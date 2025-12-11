<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Api\ResourceController;
use App\Models\ApiKey;
use App\Http\Requests\ApiKeyRequest;
use App\Http\Controllers\Concerns\SyncableController;
use Illuminate\Support\Carbon;
use App\Support\SyncValidator;
 

class ApiKeyController extends ResourceController
{
    use SyncableController;
    protected $model = ApiKey::class;
    protected $request = ApiKeyRequest::class;

    public function __construct()
    {
        $this->authorizeResource(ApiKey::class, 'api_key');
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
        return ['api_key_id','business_id','name','created_at','updated_at'];
    }

    public function sync(\Illuminate\Http\Request $request)
    {
        $validated = SyncValidator::validate($request, true);
        $businessId = (int) ($validated['business_id'] ?? 0);
        $updatedSince = $validated['updated_since'] ?? null;
        $since = $updatedSince ? Carbon::parse($updatedSince) : null;
        $excludeIds = isset($validated['exclude_ids']) && is_array($validated['exclude_ids']) ? array_map('intval', $validated['exclude_ids']) : [];
        return $this->performSync(ApiKey::class, $businessId, $since, $excludeIds, ['api_keys.api_key_id as id', 'api_keys.deleted_at'], \App\Http\Resources\ApiKeyResource::class);
    }
}
