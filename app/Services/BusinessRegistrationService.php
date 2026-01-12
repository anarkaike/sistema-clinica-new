<?php

namespace App\Services;

use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\Membership;
use App\Models\Role;
use App\Models\User;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class BusinessRegistrationService
{
    public function register(array $payload): array
    {
        \Log::info('BusinessRegistrationService::register called with payload:', $payload);
        \Log::info('Database connection: ' . config('database.default'));
        \Log::info('Database name: ' . config('database.connections.sqlite.database'));

        // Verificar se já há transação ativa
        $pdo = DB::getPdo();
        \Log::info('PDO in transaction before: ' . ($pdo ? $pdo->inTransaction() : 'no PDO'));

        // Se já há transação ativa, não criar outra (SQLite não suporta nested transactions)
        if ($pdo && $pdo->inTransaction()) {
            \Log::info('Using existing transaction instead of creating nested one');
            return $this->createBusinessData($payload);
        }

        return DB::transaction(function () use ($payload) {
            $pdo = DB::getPdo();
            \Log::info('PDO in transaction inside: ' . ($pdo ? $pdo->inTransaction() : 'no PDO'));
            return $this->createBusinessData($payload);
        });
    }

    private function createBusinessData(array $payload): array
    {
            $adminRole = Role::where('slug', 'admin')->first();
            if (! $adminRole) {
                $adminRole = Role::create([
                    'slug' => 'admin',
                    'role_name' => 'Administrador',
                ]);
            }

            $mvId = DB::table('market_verticals')->value('market_vertical_id');
            if (! $mvId) {
                $mvId = DB::table('market_verticals')->insertGetId([
                    'name' => 'Saude',
                    'key' => 'healthcare',
                    'is_active' => true,
                    'created_at' => now(),
                    'updated_at' => now(),
                ], 'market_vertical_id');
            }

            $planId = $payload['business']['plan_id'] ?? null;
            if ($planId && ! DB::table('plans')->where('plan_id', $planId)->exists()) {
                throw new \InvalidArgumentException('Invalid plan_id');
            }

            $business = Business::withoutEvents(function () use ($payload, $mvId, $planId) {
                return Business::create([
                    'market_vertical_id' => $payload['business']['market_vertical_id'] ?? $mvId,
                    'name' => $payload['business']['name'],
                    'plan_id' => $planId,
                    'domain' => $payload['business']['domain'] ?? null,
                    'slug' => $payload['business']['slug'] ?? Str::slug($payload['business']['name']),
                    'colors' => $payload['business']['colors'] ?? null,
                    'images' => $payload['business']['images'] ?? null,
                ]);
            });

            $unit = BusinessUnit::create([
                'business_id' => $business->getKey(),
                'name' => $payload['unit']['name'] ?? 'Matriz',
                'email' => $payload['unit']['email'],
                'phone' => $payload['unit']['phone'] ?? null,
                'address' => $payload['unit']['address'] ?? null,
                'timezone' => $payload['unit']['timezone'] ?? 'America/Sao_Paulo',
                'opening_time' => $this->normalizeTime($payload['unit']['opening_time'] ?? null),
                'closing_time' => $this->normalizeTime($payload['unit']['closing_time'] ?? null),
                'currency' => $payload['unit']['currency'] ?? 'BRL',
                'tax_rate' => $payload['unit']['tax_rate'] ?? null,
            ]);

            // Debug: Verificar se a unit foi criada
            \Log::info('BusinessUnit created with ID: ' . $unit->getKey());

            $user = User::create([
                'name' => $payload['user']['name'],
                'email' => $payload['user']['email'],
                'password' => Hash::make($payload['user']['password']),
            ]);

            // Debug: Verificar dados antes de criar membership
            $membershipData = [
                'user_id' => $user->getKey(),
                'business_id' => $business->getKey(),
                'business_unit_id' => $unit->getKey(),
                'role_id' => $adminRole->getKey(),
                'status' => 'active',
            ];

            // Log dos dados para debug
            \Log::info('Creating membership with data:', $membershipData);
            \Log::info('Admin role ID: ' . $adminRole->getKey());
            \Log::info('User ID: ' . $user->getKey());
            \Log::info('Business ID: ' . $business->getKey());
            \Log::info('Unit ID: ' . $unit->getKey());

            $membership = Membership::forceCreate($membershipData);

            // Debug: Verificar se o membership foi criado corretamente
            if (!$membership->role_id) {
                throw new \Exception('Membership role_id is null after creation');
            }

            return [
                'user' => $user,
                'business' => $business,
                'unit' => $unit,
                'membership' => $membership,
                'role' => $adminRole,
            ];
    }

    protected function normalizeTime(?string $time): ?string
    {
        if (! $time) {
            return null;
        }

        try {
            return Carbon::parse($time)->format('H:i');
        } catch (\Throwable $e) {
            Log::warning('Failed to normalize time', ['time' => $time, 'exception' => $e->getMessage()]);

            return $time;
        }
    }
}
