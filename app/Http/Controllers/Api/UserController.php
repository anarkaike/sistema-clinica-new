<?php

namespace App\Http\Controllers\Api;

use App\Http\Requests\SyncUsersRequest;
use App\Http\Requests\UserRequest;
use App\Http\Resources\UserResource;
use App\Models\User;
use App\Models\Role;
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

    /**
     * Verifica a disponibilidade do e-mail no contexto do tenant atual.
     *
     * @param \Illuminate\Http\Request $request
     * @return \Illuminate\Http\JsonResponse
     */
    public function checkEmail(\Illuminate\Http\Request $request)
    {
        $request->validate(['email' => 'required|email']);

        $email = $request->get('email');
        $user = User::where('email', $email)->first();

        if (! $user) {
            return response()->json([
                'exists' => false,
                'status' => 'available',
                'message' => 'Email available',
            ]);
        }

        $ctx = \App\Services\TenantContext::fromRequest($request);
        $businessId = $ctx->businessId();

        $inTenant = false;
        $canView = false;

        if ($businessId) {
            $membership = $user->memberships()
                ->where('business_id', $businessId)
                ->first();

            if ($membership) {
                $inTenant = true;
                // Verifica permissão do usuário atual para ver este usuário
                // Se o usuário já está no tenant, o admin deveria poder vê-lo se tiver permissão de 'users.view'
                // Aqui assumimos que se ele pode chamar o check-email, ele tem algum nível de acesso
                // Mas vamos retornar o ID para que o frontend possa decidir se carrega
                $canView = $request->user()->can('view', $user);
            }
        }

        // Se o usuário existe mas não está no tenant, retornamos como 'available' para o "Silent Attach"
        // Se está no tenant, retornamos conflito
        if ($inTenant) {
            return response()->json([
                'exists' => true,
                'in_tenant' => true,
                'status' => 'conflict',
                'message' => 'User already exists in this tenant',
                'user_id' => $user->id,
                'can_view' => $canView,
            ]);
        }

        return response()->json([
            'exists' => true, // Existe globalmente
            'in_tenant' => false,
            'status' => 'available', // Mas disponível para attach neste tenant
            'message' => 'User exists globally but not in tenant (Silent Attach candidate)',
        ]);
    }

    /**
     * Sobrescreve o método store para implementar a lógica de "Silent Attach".
     */
    public function store(\Orion\Http\Requests\Request $request)
    {
        // Validação manual ou via Request (já relaxamos o unique:users no UserRequest)
        // Se quisermos validar unique SOMENTE se for criar novo, teríamos que fazer condicional
        // Mas como a regra é "Se existir, attach", a validação de unique não deve impedir.

        $email = $request->input('email');
        
        // Verifica se usuário existe globalmente
        $existingUser = User::where('email', $email)->first();

        if ($existingUser) {
            $ctx = \App\Services\TenantContext::fromRequest($request);
            $businessId = $ctx->businessId();

            if (!$businessId) {
                // Se não tem business context e usuário existe, é erro de duplicidade global (ex: admin criando user solto)
                // Mas no nosso sistema, usuários quase sempre são criados em contexto de business
                return response()->json(['message' => 'User already exists.', 'errors' => ['email' => ['The email has already been taken.']]], 422);
            }

            // Verifica se já está no tenant
            $membership = $existingUser->memberships()->where('business_id', $businessId)->first();

            if ($membership) {
                 return response()->json(['message' => 'User already exists in this business.', 'errors' => ['email' => ['User already active in this business.']]], 422);
            }

            // Silent Attach: Criar membership para o usuário existente
            $roleId = $request->input('role_id') ?? $request->input('role');
            
            // Atualizar dados opcionais do usuário global se fornecidos (Item 2: Silent Attach com update)
            // Apenas campos não-críticos (evita alterar senha/email)
            $updateData = [];
            $optionalFields = ['full_name', 'cpf', 'phone', 'birth_date', 'avatar_url'];
            
            foreach ($optionalFields as $field) {
                // Atualiza se o campo foi enviado e não é nulo/vazio
                if ($request->has($field)) {
                    $val = $request->input($field);
                    // Opcional: só atualizar se não estiver vazio ou se quisermos permitir limpar?
                    // Assumindo que queremos enriquecer o cadastro:
                    if (!empty($val)) {
                        $updateData[$field] = $val;
                    }
                }
            }
            
            if (!empty($updateData)) {
                $existingUser->update($updateData);
            }

            // Se vier slug, precisa resolver (assumindo que o frontend manda id ou o service resolve)
            // Vamos usar o UserService ou lógica manual aqui.
            // O UserRequest pode ter passado dados de user profile (nome, phone), 
            // mas como é attach, DEVEMOS ignorar ou atualizar? 
            // Regra segura: NÃO atualizar dados globais sensíveis (nome, senha) sem consentimento explícito.
            // Apenas criar membership.
            
            // Mas o frontend manda 'status', 'role'. Isso vai no membership.
            
            $membershipData = [
                'business_id' => $businessId,
                'user_id' => $existingUser->id,
                'role_id' => $roleId, // Assumindo que o ID vem correto
                'status' => $request->input('status', 'active'),
            ];

             // Criar membership
            $existingUser->memberships()->create($membershipData);

            // Carregar o user atualizado para retorno
            $resource = new $this->resource($existingUser);
            return $resource->response($request)->setStatusCode(201);
        }

        // Se não existe, chama o parent::store que vai criar o user e depois (via hooks/service) criar o membership?
        // Orion não cria membership automaticamente a menos que configurado.
        // O comportamento padrão do Orion para `store` é `performStore`.
        
        return parent::store($request);
    }

    /**
     * Override performStore to ensure membership is created immediately after user creation.
     * This prevents 404 errors when global scopes filter by business_id before membership exists.
     */
    protected function performStore(\Orion\Http\Requests\Request $request, \Illuminate\Database\Eloquent\Model $entity, array $attributes): void
    {
        // 1. Save User (standard Orion logic)
        parent::performStore($request, $entity, $attributes);

        // 2. Create Membership explicitly
        $ctx = \App\Services\TenantContext::fromRequest($request);
        $businessId = $ctx->businessId();
        
        // Ensure we have a business context
        if ($businessId) {
             // Check if membership already exists (redundant for new user but safe)
             if (!$entity->memberships()->where('business_id', $businessId)->exists()) {
                 
                 $roleId = $request->input('role_id');
                 
                 // Resolve role_slug if provided and role_id missing
                 if (!$roleId && $request->has('role_slug')) {
                     $role = Role::where('slug', $request->input('role_slug'))->first();
                     $roleId = $role?->getKey();
                 }

                 if ($roleId) {
                    $entity->memberships()->create([
                        'business_id' => $businessId,
                        'role_id' => $roleId,
                        'status' => $request->input('status', 'active'),
                    ]);
                 }
             }
        }
    }

    /**
     * Hook executado após salvar (criar ou atualizar) um usuário.
     * Processa nested resources como work_schedules.
     * 
     * @param \Orion\Http\Requests\Request $request
     * @param \Illuminate\Database\Eloquent\Model $entity
     * @return void
     */
    protected function afterSave(\Orion\Http\Requests\Request $request, $entity): void
    {
        parent::afterSave($request, $entity);

        // Process work_schedules if present (Nested Resources Pattern)
        if ($request->has('work_schedules') && is_array($request->input('work_schedules'))) {
            $ctx = \App\Services\TenantContext::fromRequest($request);
            $businessId = $ctx->businessId();

            $this->userService->syncWorkSchedules(
                $entity->id,
                $request->input('work_schedules'),
                $businessId
            );
        }
    }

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
            $query->with([
                'memberships' => function ($q) use ($businessId) {
                    $q->where('business_id', $businessId)
                      ->whereNull('deleted_at')
                      ->with(['role', 'businessUnit']);
                },
                'userWorkSchedules' => function ($q) use ($businessId) {
                    $q->where('business_id', $businessId);
                }
            ]);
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
