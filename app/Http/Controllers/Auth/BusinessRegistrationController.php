<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Http\Traits\ApiResponseTrait;
use App\Services\BusinessRegistrationService;
use Illuminate\Http\Request;

class BusinessRegistrationController extends Controller
{
    use ApiResponseTrait;

    public function store(Request $request, BusinessRegistrationService $service)
    {
        $validated = $request->validate([
            'business.name' => 'required|string|max:255|unique:businesses,name|regex:/^[^<>&]*$/',
            'business.domain' => 'nullable|string|max:255|unique:businesses,domain',
            'business.slug' => 'nullable|string|max:255|unique:businesses,slug',
            'business.plan_id' => 'nullable|integer|exists:plans,plan_id',
            'unit.email' => 'required|email|max:255|unique:business_units,email',
            'unit.name' => 'nullable|string|max:255',
            'unit.timezone' => 'nullable|string|max:64',
            'user.name' => 'required|string|max:255',
            'user.email' => 'required|email|max:255|unique:users,email',
            'user.password' => 'required|string|min:8|confirmed',
        ], [
            'business.name.regex' => 'O nome do negócio não pode conter caracteres especiais.',
        ]);

        // Validação defensiva extra para evitar duplicação em concorrência
        if (\App\Models\Business::where('name', $validated['business']['name'])->exists()) {
            return response()->json([
                'message' => 'The given data was invalid.',
                'errors' => [
                    'business.name' => ['The business name has already been taken.'],
                ],
            ], 422);
        }

        $result = $service->register($validated);

        $token = base64_encode($result['user']->email.'|'.now()->timestamp);
        $expiresAt = now()->addHours(8)->toIso8601String();

        $expectsJson = $request->expectsJson() || $request->wantsJson();

        if (! $expectsJson) {
            session([
                'user' => [
                    'id' => $result['user']->getKey(),
                    'name' => $result['user']->name,
                    'email' => $result['user']->email,
                    'business_id' => $result['business']->getKey(),
                    'business_unit_id' => $result['unit']->getKey(),
                ],
                'token' => $token,
                'expires_at' => $expiresAt,
            ]);
        }

        if ($expectsJson) {
            return response()->json([
                'success' => true,
                'message' => 'Business registered successfully',
                'user' => [
                    'id' => $result['user']->getKey(),
                    'name' => $result['user']->name,
                    'email' => $result['user']->email,
                    'business_id' => $result['business']->getKey(),
                    'business_unit_id' => $result['unit']->getKey(),
                ],
                'token' => $token,
                'expires_at' => $expiresAt,
            ]);
        }

        return redirect()->route('dashboard');
    }
}
