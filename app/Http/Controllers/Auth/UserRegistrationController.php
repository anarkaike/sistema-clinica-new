<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Http\Traits\ApiResponseTrait;
use App\Models\User;
use App\Models\Business;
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
        ]);

        $business = null;

        if (!empty($validated['business_id'])) {
            $business = Business::find($validated['business_id']);
        } elseif (!empty($validated['business_slug'])) {
            $business = Business::where('slug', $validated['business_slug'])->first();
        } else {
            // Tenta obter do contexto do tenant se disponível
            $tenantId = $request->header('X-Business-Id');
            if ($tenantId) {
                $business = Business::find($tenantId);
            }
        }

        if (!$business) {
             // Fallback: Se não encontrou business, pode ser um registro global ou erro
             // Neste sistema, parece que todo usuário deve pertencer a um business?
             // Se for paciente, sim.
             return response()->json(['message' => 'Business context required for registration'], 400);
        }

        $user = User::create([
            'business_id' => $business->business_id,
            'name' => $validated['name'],
            'email' => $validated['email'],
            'password' => Hash::make($validated['password']),
            // Definir role default? 'patient' ou 'user'?
            // Vamos assumir que o sistema tem role management ou defaults
        ]);

        // Se houver lógica de roles, atribuir aqui.
        // Ex: $user->assignRole('patient');
        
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
