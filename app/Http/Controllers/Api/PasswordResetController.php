<?php

namespace App\Http\Controllers\Api;

use App\Models\Membership;
use App\Models\PasswordResetToken;
use App\Models\User;
use App\Notifications\PasswordResetNotification;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class PasswordResetController
{
    public function request(Request $request): JsonResponse
    {
        $data = $request->validate(['email' => ['required', 'email']]);
        $email = $data['email'];

        $user = User::query()->where('email', $email)->first();
        if (! $user) {
            return response()->json(['success' => false, 'message' => __('passwords.user')], 404);
        }

        $expireMinutes = (int) config('auth.passwords.users.expire', 60);
        $throttleSeconds = (int) config('auth.passwords.users.throttle', 60);

        $existing = PasswordResetToken::query()->whereKey($email)->first();
        if ($existing && $existing->created_at && Carbon::now()->diffInSeconds($existing->created_at) < $throttleSeconds) {
            return response()->json(['success' => true, 'message' => __('passwords.sent')]);
        }

        $rawToken = Str::random(64);
        $hashed = hash('sha256', $rawToken);
        PasswordResetToken::query()->updateOrCreate(
            ['email' => $email],
            ['token' => $hashed, 'created_at' => Carbon::now()]
        );

        $membership = Membership::query()->where('user_id', $user->id)->orderByDesc('created_at')->first();
        $businessName = $membership?->business?->name ?? config('app.name');

        $resetUrl = url('/login').'?page=forgot-new-password&email='.urlencode($email).'&token='.urlencode($rawToken);

        $user->notify(new PasswordResetNotification($user->name ?? $user->email, (string) $businessName, $resetUrl));

        return response()->json(['success' => true, 'message' => __('passwords.sent')]);
    }

    public function verify(Request $request): JsonResponse
    {
        $data = $request->validate(['email' => ['required', 'email'], 'token' => ['required', 'string']]);
        $hashed = hash('sha256', $data['token']);
        $rec = PasswordResetToken::query()->whereKey($data['email'])->first();
        if (! $rec || ! hash_equals((string) $rec->token, $hashed)) {
            return response()->json(['success' => false, 'message' => __('passwords.token')], 422);
        }
        $expireMinutes = (int) config('auth.passwords.users.expire', 60);
        if ($rec->created_at && Carbon::now()->diffInMinutes($rec->created_at) >= $expireMinutes) {
            return response()->json(['success' => false, 'message' => __('passwords.token')], 422);
        }
        $user = User::query()->where('email', $data['email'])->first();
        $membership = $user ? Membership::query()->where('user_id', $user->id)->orderByDesc('created_at')->first() : null;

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
        $rec = PasswordResetToken::query()->whereKey($data['email'])->first();
        if (! $rec || ! hash_equals((string) $rec->token, $hashed)) {
            return response()->json(['success' => false, 'message' => __('passwords.token')], 422);
        }
        $expireMinutes = (int) config('auth.passwords.users.expire', 60);
        if ($rec->created_at && Carbon::now()->diffInMinutes($rec->created_at) >= $expireMinutes) {
            return response()->json(['success' => false, 'message' => __('passwords.token')], 422);
        }

        $user = User::query()->where('email', $data['email'])->firstOrFail();
        $user->password = Hash::make($data['password']);
        $user->save();
        PasswordResetToken::query()->whereKey($data['email'])->delete();

        $token = $user->createToken('api')->plainTextToken;
        $expiresAt = now()->addHours(8)->getTimestamp();
        $membership = Membership::query()->where('user_id', $user->id)->orderByDesc('created_at')->first();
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
        $rec = PasswordResetToken::query()->whereKey($data['email'])->first();
        if ($rec && hash_equals((string) $rec->token, $hashed)) {
            PasswordResetToken::query()->whereKey($data['email'])->delete();
        }

        return response()->json(['success' => true]);
    }
}
