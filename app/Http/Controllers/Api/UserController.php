<?php

namespace App\Http\Controllers\Api;

use App\Http\Requests\SyncUsersRequest;
use App\Http\Requests\UserRequest;
use App\Http\Resources\UserResource;
use App\Models\User;
use App\Services\UserService;
use App\Http\Controllers\Concerns\SyncableController;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Carbon;

class UserController extends ResourceController
{
    use SyncableController;

    public function __construct(protected UserService $userService)
    {
        $this->middleware('auth:sanctum');
        parent::__construct();
    }

    protected $model = User::class;

    protected $resource = UserResource::class;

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
            
            // Eager load memberships para o business atual com role e businessUnit
            $query->with(['memberships' => function ($q) use ($businessId) {
                $q->where('business_id', $businessId)
                  ->whereNull('deleted_at')
                  ->with(['role', 'businessUnit']);
            }]);
        }

        // Filtra usuários admin-saas: usuários não admin-saas não veem outros admin-saas
        $user = $request->user();
        $isAdminSaas = $this->resolveIsAdminSaas($user, $businessId);

        // Se o usuário não for admin-saas, filtra usuários que têm role admin-saas
        if (! $isAdminSaas && $businessId) {
             $query->whereDoesntHave('memberships', function ($membership) use ($businessId) {
                $membership->where('business_id', $businessId)
                    ->whereNull('deleted_at')
                    ->whereHas('role', function ($roleQuery) {
                        $roleQuery->where(function ($roleFilters) {
                            $roleFilters->where('slug', 'admin-saas')
                                ->orWhere('is_admin_saas', true);
                        });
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

    protected function resolveIsAdminSaas($user, $businessId)
    {
        if (! $user || ! $businessId) {
            return false;
        }

        return $user->memberships()
            ->where('business_id', $businessId)
            ->whereNull('deleted_at')
            ->whereHas('role', function ($q) {
                $q->where('slug', 'admin-saas')
                    ->orWhere('is_admin_saas', true);
            })
            ->exists();
    }

    public function index(\Orion\Http\Requests\Request $request)
    {
        $response = parent::index($request);

        // Converte ResourceCollection para JsonResponse se necessário
        if ($response instanceof \Illuminate\Http\Resources\Json\JsonResource) {
            $response = $response->response($request);
        }

        $data = [];
        if (method_exists($response, 'getData')) {
            $data = $response->getData(true);
        } elseif (method_exists($response, 'toArray')) {
            $data = $response->toArray(); // Fallback para Collection
        } else {
             $data = json_decode(json_encode($response), true);
        }

        $ctx = \App\Services\TenantContext::fromRequest($request);
        $businessId = $ctx->businessId();

        if ($businessId) {
            $user = $request->user();
            $isAdminSaas = $this->resolveIsAdminSaas($user, $businessId);

            // Query base para counts (ignorando filtros de paginação atuais)
            $query = $this->userService->buildUserQuery($businessId, $isAdminSaas);

            // Contar status usando is_active como base principal (frontend fallback)
            $activeCount = (clone $query)->where('is_active', true)->count();
            $inactiveCount = (clone $query)->where('is_active', false)->count();

            // Contar status específicos via membership
            $blockedCount = (clone $query)->whereHas('memberships', function ($q) use ($businessId) {
                $q->where('business_id', $businessId)->where('status', 'blocked');
            })->count();

            $suspendedCount = (clone $query)->whereHas('memberships', function ($q) use ($businessId) {
                $q->where('business_id', $businessId)->where('status', 'suspended');
            })->count();

            // Injetar no meta
            if (! isset($data['meta'])) {
                $data['meta'] = [];
            }

            $data['meta']['counts'] = [
                'status' => [
                    'active' => $activeCount,
                    'inactive' => $inactiveCount,
                    'blocked' => $blockedCount,
                    'suspended' => $suspendedCount,
                ],
            ];
        }

        return response()->json($data);
    }

    public function sync(SyncUsersRequest $request)
    {
        $validated = $request->validated();
        $businessId = (int) ($validated['business_id'] ?? 0);
        $updatedSince = $validated['updated_since'] ?? null;
        $since = $updatedSince ? Carbon::parse($updatedSince) : null;
        $excludeIds = isset($validated['exclude_ids']) && is_array($validated['exclude_ids']) ? array_map('intval', $validated['exclude_ids']) : [];

        return $this->userService->performSync($businessId, $since, $excludeIds);
    }

    public function filterableBy(): array
    {
        return [
            'id', 
            'name', 
            'email', 
            'phone', 
            'full_name', 
            'created_at', 
            'updated_at', 
            'is_active',
            'memberships.business_id', 
            'memberships.role_id', 
            'memberships.role.slug',
            'memberships.status'
        ];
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
