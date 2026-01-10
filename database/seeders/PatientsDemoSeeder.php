<?php

namespace Database\Seeders;

use App\Models\Business;
use App\Models\User;
use App\Models\UserPatient;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class PatientsDemoSeeder extends Seeder
{
    /**
     * Cria pool de pacientes demo para testes
     *
     * Cria 10 pacientes fixos com dados conhecidos que podem ser
     * reutilizados entre testes, evitando criação/deleção constante.
     */
    public function run(): void
    {
        $business = Business::query()->first();
        if (!$business) {
            $this->command->warn('Nenhum business encontrado. Execute BusinessesDemoSeeder primeiro.');
            return;
        }

        $this->command->info('Criando pool de pacientes demo...');

        // Criar 10 pacientes fixos com dados conhecidos
        for ($i = 1; $i <= 10; $i++) {
            $email = "paciente.demo{$i}@teste.com";

            // Verificar se usuário já existe
            $user = User::query()->where('email', $email)->first();

            if (!$user) {
                $user = User::create([
                    'name' => "Paciente Demo {$i}",
                    'email' => $email,
                    'password' => Hash::make('Demo@123'),
                    'email_verified_at' => now(),
                    'is_active' => true,
                    'full_name' => "Paciente Teste Demo {$i}",
                    'phone' => "11999" . str_pad((string)$i, 6, '0', STR_PAD_LEFT),
                    'birth_date' => now()->subYears(20 + $i)->format('Y-m-d'),
                    'cpf' => $this->generateCPF($i),
                ]);

                // Criar dados de paciente
                UserPatient::create([
                    'user_id' => $user->id,
                    'emergency_contact_name' => "Contato Emergência {$i}",
                    'emergency_contact_phone' => "11888" . str_pad((string)$i, 6, '0', STR_PAD_LEFT),
                    'notes_public' => "Paciente demo {$i} para testes automatizados",
                    'notes_private' => "Notas privadas do paciente {$i}",
                    'origin' => 'Seeder Demo',
                    'address_street' => "Rua Demo {$i}",
                    'address_number' => (string)($i * 100),
                    'address_neighborhood' => 'Bairro Demo',
                    'address_city' => 'São Paulo',
                    'address_state' => 'SP',
                    'address_zip_code' => '01000' . str_pad((string)$i, 3, '0', STR_PAD_LEFT),
                ]);

                $this->command->line("  ✓ Paciente {$i} criado: {$email}");
            } else {
                $this->command->line("  → Paciente {$i} já existe: {$email}");
            }
        }

        $this->command->info('✅ Pool de pacientes demo criado com sucesso!');
    }

    /**
     * Gera CPF válido para testes
     */
    private function generateCPF(int $seed): string
    {
        // Gerar CPF baseado no seed para ser determinístico
        $base = str_pad((string)$seed, 9, '0', STR_PAD_LEFT);

        // Calcular dígitos verificadores
        $sum = 0;
        for ($i = 0; $i < 9; $i++) {
            $sum += (int)$base[$i] * (10 - $i);
        }
        $digit1 = ($sum % 11) < 2 ? 0 : 11 - ($sum % 11);

        $sum = 0;
        for ($i = 0; $i < 9; $i++) {
            $sum += (int)$base[$i] * (11 - $i);
        }
        $sum += $digit1 * 2;
        $digit2 = ($sum % 11) < 2 ? 0 : 11 - ($sum % 11);

        return $base . $digit1 . $digit2;
    }
}
