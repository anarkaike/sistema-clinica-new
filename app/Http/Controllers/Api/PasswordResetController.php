<?php

namespace App\Http\Controllers\Api;

use App\Notifications\PasswordResetNotification;
use App\Repositories\Contracts\MembershipRepositoryInterface;
use App\Repositories\Contracts\PasswordResetTokenRepositoryInterface;
use App\Repositories\Contracts\UserRepositoryInterface;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class PasswordResetController
{
    public function __construct(
        protected UserRepositoryInterface $userRepository,
        protected PasswordResetTokenRepositoryInterface $tokenRepository,
        protected MembershipRepositoryInterface $membershipRepository
    ) {
    }

    public function request(Request $request): JsonResponse
    {
        $data = $request->validate(['email' => ['required', 'email']]);
        $email = $data['email'];

        $user = $this->userRepository->findByEmail($email);
        if (! $user) {
            return response()->json(['success' => false, 'message' => __('passwords.user')], 404);
        }

        $expireMinutes = (int) config('auth.passwords.users.expire', 60);
        $throttleSeconds = (int) config('auth.passwords.users.throttle', 60);

        $existing = $this->tokenRepository->findByEmail($email);
        if ($existing && $existing->created_at && $existing->created_at->diffInSeconds(Carbon::now()) < $throttleSeconds) {
            return response()->json(['success' => true, 'message' => __('passwords.sent')]);
        }

        $rawToken = Str::random(64);
        $hashed = hash('sha256', $rawToken);
        $this->tokenRepository->updateOrCreate(
            ['email' => $email],
            ['token' => $hashed, 'created_at' => Carbon::now()]
        );

        $membership = $this->membershipRepository->findByUserId($user->id);
        $businessName = $membership?->business?->name ?? config('app.name');

        $resetUrl = url('/login').'?page=forgot-new-password&email='.urlencode($email).'&token='.urlencode($rawToken);

        $user->notify(new PasswordResetNotification($user->name ?? $user->email, (string) $businessName, $resetUrl));

        return response()->json(['success' => true, 'message' => __('passwords.sent')]);
    }

    public function verify(Request $request): JsonResponse
    {
        $data = $request->validate(['email' => ['required', 'email'], 'token' => ['required', 'string']]);
        $hashed = hash('sha256', $data['token']);
        $rec = $this->tokenRepository->findByEmail($data['email']);
        if (! $rec || ! hash_equals((string) $rec->token, $hashed)) {
            return response()->json(['success' => false, 'message' => __('passwords.token')], 422);
        }
        $expireMinutes = (int) config('auth.passwords.users.expire', 60);
        if ($rec->created_at && $rec->created_at->diffInMinutes(Carbon::now()) >= $expireMinutes) {
            return response()->json(['success' => false, 'message' => __('passwords.token')], 422);
        }
        $user = $this->userRepository->findByEmail($data['email']);
        $membership = $user ? $this->membershipRepository->findByUserId($user->id) : null;

        return response()->json([
            'success' => true,
            'user' => $user ? ['id' => $user->id, 'name' => $user->name, 'email' => $user->email] : null,
            'business' => $membership ? ['business_id' => (int) $membership->business_id] : null,
        ]);
    }

    public function reset(Request $request): JsonResponse
    {
        $data = $request->validate([
            'email' => ['required', 'email'],
            'token' => ['required', 'string'],
            'password' => ['required', 'string', 'min:8', 'confirmed'],
        ], [], [
            'email' => __('api.attributes.email'),
            'password' => __('api.attributes.password'),
        ]);

        $hashed = hash('sha256', $data['token']);
        $rec = $this->tokenRepository->findByEmail($data['email']);
        if (! $rec || ! hash_equals((string) $rec->token, $hashed)) {
            return response()->json(['success' => false, 'message' => __('passwords.token')], 422);
        }
        $expireMinutes = (int) config('auth.passwords.users.expire', 60);
        if ($rec->created_at && $rec->created_at->diffInMinutes(Carbon::now()) >= $expireMinutes) {
            return response()->json(['success' => false, 'message' => __('passwords.token')], 422);
        }

        $user = $this->userRepository->findByEmail($data['email']);
        if (!$user) {
            return response()->json(['success' => false, 'message' => __('passwords.user')], 404);
        }

        $this->userRepository->update($user->id, ['password' => Hash::make($data['password'])]);
        $this->tokenRepository->deleteByEmail($data['email']);

        $token = $user->createToken('api')->plainTextToken;
        $expiresAt = now()->addHours(8)->getTimestamp();
        $membership = $this->membershipRepository->findByUserId($user->id);
        $business = $membership ? ['business_id' => (int) $membership->business_id] : null;
        $businessUnit = $membership && $membership->business_unit_id ? ['business_unit_id' => (int) $membership->business_unit_id, 'business_id' => (int) $membership->business_id] : null;

        return response()->json([
            'success' => true,
            'message' => __('api.login_success'),
            'token' => $token,
            'user' => $user->only(['id', 'name', 'email', 'preferred_locale']),
            'business' => $business,
            'businessUnit' => $businessUnit,
            'expiresAt' => $expiresAt,
        ], 200);
    }

    public function cancel(Request $request): JsonResponse
    {
        $data = $request->validate(['email' => ['required', 'email'], 'token' => ['required', 'string']]);
        $hashed = hash('sha256', $data['token']);
        $rec = $this->tokenRepository->findByEmail($data['email']);
        if ($rec && hash_equals((string) $rec->token, $hashed)) {
            $this->tokenRepository->deleteByEmail($data['email']);
        }

        return response()->json(['success' => true]);
    }
}
