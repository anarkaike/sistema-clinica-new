<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Services\BusinessRegistrationService;
use Illuminate\Http\Request;
use App\Http\Traits\ApiResponseTrait;

class BusinessRegistrationController extends Controller
{
    use ApiResponseTrait;
    public function store(Request $request, BusinessRegistrationService $service)
    {
        $validated = $request->validate([
            'business.name'         => 'required|string|max:255|unique:businesses,name',
            'business.domain'       => 'nullable|string|max:255|unique:businesses,domain',
            'business.slug'         => 'nullable|string|max:255|unique:businesses,slug',
            'business.plan_id'      => 'nullable|integer|exists:plans,plan_id',
            'unit.email'            => 'required|email|max:255|unique:business_units,email',
            'unit.name'             => 'nullable|string|max:255',
            'unit.timezone'         => 'nullable|string|max:64',
            'user.name'             => 'required|string|max:255',
            'user.email'            => 'required|email|max:255|unique:users,email',
            'user.password'         => 'required|string|min:8|confirmed',
        ]);

        $result     = $service->register($validated);

        $token      = base64_encode($result['user']->email . '|' . now()->timestamp);
        $expiresAt  = now()->addHours(8)->getTimestamp();

        return $this->createdResponse([
            'token' => $token,
            'user'  => [
                'id'                => $result['user']->getKey(),
                'name'              => $result['user']->name,
                'email'             => $result['user']->email,
                'business_id'       => $result['membership']->business_id,
                'business_unit_id'  => $result['membership']->business_unit_id,
            ],
            'expiresAt' => $expiresAt,
        ], __('api.login_success'));
    }
}
