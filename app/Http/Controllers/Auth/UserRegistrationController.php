<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Http\Traits\ApiResponseTrait;
use App\Models\Business;
use App\Models\Membership;
use App\Models\Role;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rules;

class UserRegistrationController extends Controller
{
    use ApiResponseTrait;

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'string', 'email', 'max:255', 'unique:users'],
            'password' => ['required', 'confirmed', Rules\Password::defaults()],
            'business_id' => ['nullable', 'integer', 'exists:businesses,business_id'],
            'business_slug' => ['nullable', 'string', 'exists:businesses,slug'],
            'role_id' => ['nullable', 'integer', 'exists:roles,role_id'],
            'role_slug' => ['nullable', 'string', 'exists:roles,slug'],
            'business_unit_id' => ['nullable', 'integer', 'exists:business_units,business_unit_id'],
        ]);

        $business = null;

        if (! empty($validated['business_id'])) {
            $business = Business::find($validated['business_id']);
        } elseif (! empty($validated['business_slug'])) {
            $business = Business::where('slug', $validated['business_slug'])->first();
        } else {
            // Tenta obter do contexto do tenant se disponível
            $tenantId = $request->header('X-Business-Id');
            if ($tenantId) {
                $business = Business::find($tenantId);
            }
        }

        if (! $business) {
            return response()->json(['message' => 'Business context required for registration'], 400);
        }

        // Determinar role - prioridade: role_id > role_slug > 'patient' (padrão)
        $role = null;
        if (! empty($validated['role_id'])) {
            $role = Role::find($validated['role_id']);
        } elseif (! empty($validated['role_slug'])) {
            $role = Role::where('slug', $validated['role_slug'])->first();
        } else {
            // Role padrão para novos usuários registrados
            $role = Role::where('slug', 'patient')->first();
            if (! $role) {
                // Fallback para admin se patient não existir
                $role = Role::where('slug', 'admin')->first();
                if (! $role) {
                    $role = Role::firstOrCreate(
                        ['slug' => 'patient'],
                        ['role_name' => 'Paciente']
                    );
                }
            }
        }

        if (! $role) {
            return response()->json(['message' => 'Role not found'], 404);
        }

        // Criar usuário (SEM business_id - essa coluna não existe!)
        $user = User::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'password' => Hash::make($validated['password']),
        ]);

        // Criar membership explicitamente (usar updateOrCreate para evitar duplicação com observer)
        $membershipData = [
            'user_id' => $user->id,
            'business_id' => $business->business_id,
            'role_id' => $role->role_id,
            'status' => 'active',
        ];

        if (! empty($validated['business_unit_id'])) {
            // Verificar se business_unit pertence ao business
            $unit = \App\Models\BusinessUnit::where('business_unit_id', $validated['business_unit_id'])
                ->where('business_id', $business->business_id)
                ->first();
            if ($unit) {
                $membershipData['business_unit_id'] = $unit->business_unit_id;
            }
        }

        // Usar updateOrCreate para evitar duplicação se o observer já criou
        Membership::updateOrCreate(
            [
                'user_id' => $user->id,
                'business_id' => $business->business_id,
            ],
            $membershipData
        );

        // Login automático após registro
        $token = $user->createToken('auth_token')->plainTextToken;
        $expiresAt = now()->addHours(8)->toIso8601String();

        return response()->json([
            'success' => true,
            'message' => 'User registered successfully',
            'user' => $user,
            'business' => $business,
            'token' => $token,
            'expires_at' => $expiresAt,
        ]);
    }
}
