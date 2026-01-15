<?php

namespace Database\Seeders;

use App\Models\Business;
use App\Models\Membership;
use App\Models\Role;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UsersDemoSeeder extends Seeder
{
    /**
     * Senha padrão para todos os usuários demo
     * Mínimo 8 caracteres conforme validação do frontend
     */
    private const DEMO_PASSWORD = 'Demo@123';

    public function run(): void
    {
        // Obter primeiro business disponível ou criar um
        $business = Business::query()->first();
        if (! $business) {
            $business = Business::factory()->create();
        }

        // Obter todas as roles disponíveis
        $roles = Role::query()->get();

        if ($roles->isEmpty()) {
            $this->command->warn('Nenhuma role encontrada. Execute InitialAccessSeeder primeiro.');

            return;
        }

        $createdUsers = [];

        foreach ($roles as $role) {
            $email = "demo.{$role->slug}@demo.teste";

            // Verificar se usuário já existe
            $user = User::query()->where('email', $email)->first();

            if (! $user) {
                $user = User::create([
                    'name' => "Demo {$role->role_name}",
                    'email' => $email,
                    'password' => Hash::make(self::DEMO_PASSWORD),
                    'email_verified_at' => now(),
                    'is_active' => true,
                    'full_name' => "Usuário Demo {$role->role_name}",
                ]);

                // Criar membership para o usuário
                Membership::updateOrCreate(
                    [
                        'user_id' => $user->id,
                        'business_id' => $business->business_id,
                    ],
                    [
                        'role_id' => $role->role_id,
                        'status' => 'active',
                    ]
                );

                $createdUsers[] = [
                    'email' => $email,
                    'password' => self::DEMO_PASSWORD,
                    'role' => $role->role_name,
                    'slug' => $role->slug,
                ];
            } else {
                // Atualizar membership se usuário já existe
                Membership::updateOrCreate(
                    [
                        'user_id' => $user->id,
                        'business_id' => $business->business_id,
                    ],
                    [
                        'role_id' => $role->role_id,
                        'status' => 'active',
                    ]
                );

                $createdUsers[] = [
                    'email' => $email,
                    'password' => self::DEMO_PASSWORD,
                    'role' => $role->role_name,
                    'slug' => $role->slug,
                ];
            }
        }

        // Criar usuários aleatórios para testar paginação (total ~50 na role padrão)
        // Selecionar uma role que não seja admin-saas para que apareçam na lista
        $randomRole = $roles->where('slug', '!=', 'admin-saas')->first() ?? $roles->first();
        
        $currentCount = Membership::where('business_id', $business->business_id)
            ->where('role_id', $randomRole->role_id)
            ->count();

        $needed = 50 - $currentCount;

        if ($needed > 0) {
            $this->command->info("Criando {$needed} usuários aleatórios para paginação...");
            
            // Criar em lotes para evitar problemas de memória/tempo
            // Usar sequence para garantir emails únicos se o factory falhar
            $randomUsers = User::factory()
                ->count($needed)
                ->sequence(fn ($sequence) => ['email' => "random.pag.{$sequence->index}.{$business->business_id}@demo.teste"])
                ->create([
                    'business_id' => $business->business_id,
                    'email_verified_at' => now(),
                    'password' => Hash::make(self::DEMO_PASSWORD), // Senha conhecida para facilitar
                ]);

            foreach ($randomUsers as $randomUser) {
                Membership::create([
                    'user_id' => $randomUser->id,
                    'business_id' => $business->business_id,
                    'role_id' => $randomRole->role_id,
                    'status' => 'active',
                ]);
            }
        } else {
            $this->command->info("Já existem usuários suficientes para paginação ({$currentCount}).");
        }

        // Exibir credenciais criadas
        $this->displayDemoCredentials($createdUsers);
    }

    /**
     * Exibe as credenciais dos usuários demo criados
     */
    private function displayDemoCredentials(array $users): void
    {
        if (empty($users)) {
            return;
        }

        $this->command->newLine();
        $this->command->info('═══════════════════════════════════════════════════════════');
        $this->command->info('  USUÁRIOS DEMO CRIADOS');
        $this->command->info('═══════════════════════════════════════════════════════════');
        $this->command->newLine();

        // Calcular largura das colunas
        $maxEmailLength = max(array_map(fn ($u) => strlen($u['email']), $users));
        $maxRoleLength = max(array_map(fn ($u) => strlen($u['role']), $users));
        $emailWidth = max($maxEmailLength + 2, 35);
        $roleWidth = max($maxRoleLength + 2, 20);

        $this->command->line(sprintf(
            '  %-'.$emailWidth.'s  %-'.$roleWidth.'s  %s',
            'EMAIL',
            'ROLE',
            'SENHA'
        ));
        $this->command->line(str_repeat('-', $emailWidth + $roleWidth + 15));

        foreach ($users as $user) {
            $this->command->line(sprintf(
                '  %-'.$emailWidth.'s  %-'.$roleWidth.'s  %s',
                $user['email'],
                $user['role'],
                $user['password']
            ));
        }

        $this->command->newLine();
        $this->command->info('═══════════════════════════════════════════════════════════');
        $this->command->newLine();
    }
}
