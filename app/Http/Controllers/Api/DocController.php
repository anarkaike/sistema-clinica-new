<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Concerns\SyncableController;
use App\Http\Requests\DocRequest;
use App\Http\Requests\SyncDocsRequest;
use App\Models\Doc;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Carbon;

class DocController extends ResourceController
{
    use SyncableController;

    protected $model = Doc::class;

    protected $request = DocRequest::class;

    public function searchableBy(): array
    {
        return ['title', 'content', 'excerpt'];
    }

    protected function buildFetchQueryBase(\Orion\Http\Requests\Request $request, array $requestedRelations): Builder
    {
        $query = parent::buildFetchQueryBase($request, $requestedRelations);
        $term = $request->get('search');

        // Aplicar filtro de visibilidade baseado no usuário atual
        $query->visibleToCurrentUser();

        // Eager load relacionamentos comuns se solicitados
        if (! empty($requestedRelations)) {
            $query->with($requestedRelations);
        } else {
            // Carregar relacionamentos básicos por padrão
            $query->with(['users', 'taxonomies', 'owner', 'business', 'businessUnit']);
        }

        return $query->search($term);
    }

    public function filterableBy(): array
    {
        return ['doc_id', 'title', 'visibility_level', 'is_global', 'created_at', 'updated_at', 'business_id', 'business_unit_id'];
    }

    public function sortableBy(): array
    {
        return ['title', 'created_at', 'updated_at'];
    }

    public function exposedScopes(): array
    {
        return ['forBusiness', 'changedSince', 'excludeIds', 'onlyDeleted', 'visibleToCurrentUser'];
    }

    public function sync(SyncDocsRequest $request)
    {
        $validated = $request->validated();
        $businessId = (int) ($validated['business_id'] ?? 0);
        $updatedSince = $validated['updated_since'] ?? null;
        $since = $updatedSince ? Carbon::parse($updatedSince) : null;
        $excludeIds = isset($validated['exclude_ids']) && is_array($validated['exclude_ids']) ? array_map('intval', $validated['exclude_ids']) : [];

        // Aplicar filtro de visibilidade no sync também
        $changedQuery = Doc::query()
            ->forBusiness($businessId)
            ->visibleToCurrentUser()
            ->changedSince($since)
            ->excludeIds($excludeIds)
            ->with(['users', 'taxonomies', 'owner', 'business', 'businessUnit']);

        $deletedQuery = Doc::query()
            ->select(['docs.doc_id as id', 'docs.deleted_at'])
            ->forBusiness($businessId)
            ->visibleToCurrentUser()
            ->onlyDeleted()
            ->when($since, function ($q) use ($since) {
                $q->where('docs.deleted_at', '>=', $since);
            });

        $changed = \App\Http\Resources\DocResource::collection($changedQuery->get());

        return response()->json([
            'changed' => $changed,
            'deleted' => $deletedQuery->get(),
            'serverTime' => Carbon::now()->toIso8601String(),
        ]);
    }
}
