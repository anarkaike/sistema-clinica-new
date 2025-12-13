<?php

namespace App\Http\Controllers\Api;

use App\Http\Traits\ApiResponseTrait;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class AuthController
{
    use ApiResponseTrait;

    /**
     * Gera um token de acesso para o usuário
     *
     * @return \Illuminate\Http\JsonResponse
     */
    public function token(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'password' => 'required|string|min:6',
        ], [], [
            'email' => __('api.attributes.email'),
            'password' => __('api.attributes.password'),
        ]);

        $user = User::where('email', $request->input('email'))->first();

        if (! $user || ! Hash::check($request->input('password'), $user->password)) {
            return $this->unauthorizedResponse(__('api.invalid_credentials'));
        }

        $token = $user->createToken('api')->plainTextToken;
        $expiresAt = now()->addHours(8)->getTimestamp();

        return response()->json([
            'success' => true,
            'message' => __('api.login_success'),
            'token' => $token,
            'user' => $user->only(['id', 'name', 'email', 'preferred_locale']),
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
}
