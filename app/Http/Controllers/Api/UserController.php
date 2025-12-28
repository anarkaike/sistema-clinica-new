<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Concerns\SyncableController;
use App\Http\Requests\SyncUsersRequest;
use App\Http\Requests\UserRequest;
use App\Models\User;
use App\Repositories\Contracts\UserRepositoryInterface;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Carbon;

class UserController extends ResourceController
{
    use SyncableController;

    public function __construct(
        protected UserRepositoryInterface $repository
    ) {
        $this->middleware('auth:sanctum');
        parent::__construct();
    }

    protected $model = User::class;

    protected $request = UserRequest::class;

    public function searchableBy(): array
    {
        return ['name', 'email', 'phone', 'full_name'];
    }

    protected function buildFetchQueryBase(\Orion\Http\Requests\Request $request, array $requestedRelations): Builder
    {
        $query = parent::buildFetchQueryBase($request, $requestedRelations);
        $term = $request->get('search');

        // Eager load memberships com relacionamentos para o business atual
        $ctx = \App\Services\TenantContext::fromRequest($request);
        $businessId = $ctx->businessId();

        if ($businessId) {
            $query->forBusiness($businessId);
        }

        // Filtra usuários admin-saas: usuários não admin-saas não veem outros admin-saas
        $user = $request->user();
        $isAdminSaas = false;

        if ($user && $businessId) {
            // Verifica se o usuário tem algum membership com role slug = 'admin-saas' para este business
            $isAdminSaas = $user->memberships()
                ->where('business_id', $businessId)
                ->whereNull('deleted_at')
                ->whereHas('role', function ($q) {
                    $q->where('slug', 'admin-saas')
                      ->orWhere('is_admin_saas', true);
                })
                ->exists();
        }

        // Se o usuário não for admin-saas, filtra usuários que têm role admin-saas
        if (! $isAdminSaas && $businessId) {
            $query->whereDoesntHave('memberships', function ($q) use ($businessId) {
                $q->where('business_id', $businessId)
                    ->whereNull('deleted_at')
                    ->whereHas('role', function ($roleQuery) {
                        $roleQuery->where('slug', 'admin-saas')
                            ->orWhere('is_admin_saas', true);
                    });
            });
        }

        // Filtro por role_id ou role_slug
        if ($request->has('role_id')) {
            $query->withRole($request->get('role_id'));
        }

        if ($request->has('role_slug')) {
            $query->withRole($request->get('role_slug'));
        }

        // Apply sorting manually if provided (Orion workaround)
        if ($request->has('sort')) {
            $sortParams = explode(',', $request->query('sort'));
            foreach ($sortParams as $sortParam) {
                $direction = 'asc';
                if (str_starts_with($sortParam, '-')) {
                    $direction = 'desc';
                    $sortParam = substr($sortParam, 1);
                }
                
                if (in_array($sortParam, $this->sortableBy())) {
                    $query->orderBy($sortParam, $direction);
                }
            }
        }

        return $query->search($term);
    }

    public function sync(SyncUsersRequest $request)
    {
        $validated = $request->validated();
        $businessId = (int) ($validated['business_id'] ?? 0);
        $updatedSince = $validated['updated_since'] ?? null;
        $since = $updatedSince ? Carbon::parse($updatedSince) : null;
        $excludeIds = isset($validated['exclude_ids']) && is_array($validated['exclude_ids']) ? array_map('intval', $validated['exclude_ids']) : [];

        return $this->performSync(User::class, $businessId, $since, $excludeIds, ['users.id', 'users.deleted_at'], \App\Http\Resources\UserResource::class);
    }

    public function filterableBy(): array
    {
        return ['id', 'name', 'email', 'phone', 'full_name', 'created_at', 'updated_at', 'memberships.business_id', 'memberships.role_id', 'memberships.role.slug'];
    }

    public function sortableBy(): array
    {
        return ['id', 'name', 'email', 'created_at', 'updated_at'];
    }

    public function exposedScopes(): array
    {
        return ['forBusiness', 'changedSince', 'excludeIds', 'onlyDeleted'];
    }
}
