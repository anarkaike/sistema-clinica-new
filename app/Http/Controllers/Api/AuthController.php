<?php

namespace App\Http\Controllers\Api;

use App\Http\Traits\ApiResponseTrait;
use App\Repositories\Contracts\UserRepositoryInterface;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class AuthController
{
    use ApiResponseTrait;

    public function __construct(
        protected UserRepositoryInterface $userRepository
    ) {
    }

    /**
     * Gera um token de acesso para o usuário
     *
     * @return \Illuminate\Http\JsonResponse
     */
    public function token(Request $request)
    {
        \Illuminate\Support\Facades\Log::info('Login attempt', ['email' => $request->input('email')]);

        $request->validate([
            'email' => 'required|email',
            'password' => 'required|string|min:6',
        ], [], [
            'email' => __('api.attributes.email'),
            'password' => __('api.attributes.password'),
        ]);

        $user = $this->userRepository->findByEmail($request->input('email'));

        \Illuminate\Support\Facades\Log::info('AuthController: User lookup', [
            'email' => $request->input('email'),
            'found' => $user ? true : false,
            'id' => $user?->id,
            'password_hash' => $user?->password,
            'input_password' => $request->input('password'),
            'check' => $user ? Hash::check($request->input('password'), $user->password) : false
        ]);

        if (! $user) {
            \Illuminate\Support\Facades\Log::warning('Login failed: user not found', ['email' => $request->input('email')]);
            return $this->unauthorizedResponse(__('api.invalid_credentials'));
        }

        if (! Hash::check($request->input('password'), $user->password)) {
            \Illuminate\Support\Facades\Log::warning('Login failed: invalid password', ['email' => $request->input('email')]);
            return $this->unauthorizedResponse(__('api.invalid_credentials'));
        }

        $token = $user->createToken('api')->plainTextToken;
        $expiresAt = now()->addHours(8)->getTimestamp();

        // Otimização: Eager loading com select específico para reduzir overhead
        $businessIdHeader = (int) ($request->header('X-Business-Id') ?? 0);
        $membership = $user->memberships()
            ->with([
                'business:business_id,name,domain,slug,colors,images',
                'businessUnit:business_unit_id,business_id,name,email,timezone',
                'role:role_id,slug,role_name'
            ])
            ->select('membership_id', 'user_id', 'business_id', 'business_unit_id', 'role_id', 'status', 'created_at')
            ->when($businessIdHeader > 0, function ($q) use ($businessIdHeader) {
                $q->where('business_id', $businessIdHeader);
            })
            ->orderBy('created_at', 'desc')
            ->orderBy('membership_id', 'desc')
            ->first();

        $biz = $membership?->business;
        $unit = $membership?->businessUnit;
        $role = $membership?->role;

        $userData = array_merge(
            $user->only(['id', 'name', 'email', 'preferred_locale']),
            [
                'business_id' => $membership?->business_id,
                'business_unit_id' => $membership?->business_unit_id,
                'role' => $role?->slug,
            ]
        );

        $businessData = $biz ? [
            'business_id' => $biz->business_id,
            'name' => $biz->name,
            'domain' => $biz->domain,
            'slug' => $biz->slug,
            'colors' => $biz->colors,
            'images' => $biz->images,
        ] : null;

        $businessUnitData = $unit ? [
            'business_unit_id' => $unit->business_unit_id,
            'business_id' => $unit->business_id,
            'name' => $unit->name,
            'email' => $unit->email,
            'timezone' => $unit->timezone,
        ] : null;

        $membershipData = $membership ? [
            'membership_id' => $membership->membership_id,
            'business_id' => $membership->business_id,
            'business_unit_id' => $membership->business_unit_id,
            'status' => $membership->status,
            'role' => $role?->slug,
        ] : null;

        return response()->json([
            'success' => true,
            'message' => __('api.login_success'),
            'token' => $token,
            'user' => $userData,
            'business' => $businessData,
            'business_unit' => $businessUnitData,
            'membership' => $membershipData,
            'expiresAt' => $expiresAt,
        ], 200);
    }

    /**
     * Revoga o token de acesso do usuário
     *
     * @return \Illuminate\Http\JsonResponse
     */
    public function logout(Request $request)
    {
        $user = $request->user();

        if ($user && $user->currentAccessToken()) {
            $user->currentAccessToken()->delete();

            return $this->successResponse(null, __('api.logout_success'));
        }

        return $this->successResponse(null, __('api.logout_success'));
    }

    /**
     * Retorna o contexto da sessão do usuário autenticado
     *
     * @return \Illuminate\Http\JsonResponse
     */
    public function session(Request $request)
    {
        $user = $request->user();
        if (! $user) {
            return $this->unauthorizedResponse(__('api.unauthorized'));
        }

        // Otimização: Eager loading com select específico para reduzir overhead
        $businessIdHeader = (int) ($request->header('X-Business-Id') ?? 0);
        $membership = $user->memberships()
            ->with([
                'business:business_id,name,domain,slug,colors,images',
                'businessUnit:business_unit_id,business_id,name,email,timezone',
                'role:role_id,slug,role_name'
            ])
            ->select('membership_id', 'user_id', 'business_id', 'business_unit_id', 'role_id', 'status', 'created_at')
            ->when($businessIdHeader > 0, function ($q) use ($businessIdHeader) {
                $q->where('business_id', $businessIdHeader);
            })
            ->orderBy('created_at', 'desc')
            ->orderBy('membership_id', 'desc')
            ->first();

        $biz = $membership?->business;
        $unit = $membership?->businessUnit;
        $role = $membership?->role;

        $userData = array_merge(
            $user->only(['id', 'name', 'email', 'preferred_locale']),
            [
                'business_id' => $membership?->business_id,
                'business_unit_id' => $membership?->business_unit_id,
                'role' => $role?->slug,
            ]
        );

        $businessData = $biz ? [
            'business_id' => $biz->business_id,
            'name' => $biz->name,
            'domain' => $biz->domain,
            'slug' => $biz->slug,
            'colors' => $biz->colors,
            'images' => $biz->images,
        ] : null;

        $businessUnitData = $unit ? [
            'business_unit_id' => $unit->business_unit_id,
            'business_id' => $unit->business_id,
            'name' => $unit->name,
            'email' => $unit->email,
            'timezone' => $unit->timezone,
        ] : null;

        $membershipData = $membership ? [
            'membership_id' => $membership->membership_id,
            'business_id' => $membership->business_id,
            'business_unit_id' => $membership->business_unit_id,
            'status' => $membership->status,
            'role' => $role?->slug,
        ] : null;

        return $this->successResponse([
            'user' => $userData,
            'business' => $businessData,
            'business_unit' => $businessUnitData,
            'membership' => $membershipData,
        ], __('api.success'));
    }
}
