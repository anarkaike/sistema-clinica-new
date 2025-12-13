<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class InitialAccessSeeder extends Seeder
{
    public function run(): void
    {
        $roles = [
            ['role_name' => 'AdminSaas', 'slug' => 'admin-saas', 'description' => 'Administrador do SaaS (nível plataforma)'],
            ['role_name' => 'Admin', 'slug' => 'admin', 'description' => 'Administrador da organização'],
            ['role_name' => 'Recepcionista', 'slug' => 'recepcionista', 'description' => 'Atendimento e agendamentos'],
            ['role_name' => 'Profissional', 'slug' => 'profissional', 'description' => 'Prestador de procedimentos / profissional'],
            ['role_name' => 'Financeiro', 'slug' => 'financeiro', 'description' => 'Gestão financeira'],
            ['role_name' => 'Paciente', 'slug' => 'paciente', 'description' => 'Paciente da clínica'],
        ];

        foreach ($roles as $r) {
            DB::table('roles')->updateOrInsert(
                ['slug' => $r['slug']],
                ['role_name' => $r['role_name'], 'description' => $r['description'], 'updated_at' => now(), 'created_at' => now()]
            );
        }

        $permissions = [
            ['permission_name' => 'Ver Menu Dashboard', 'slug' => 'ver-menu-dashboard', 'description' => 'Permissão para visualizar o menu Dashboard'],
            ['permission_name' => 'Ver Menu Métricas Operacionais', 'slug' => 'ver-menu-metricas-operacionais', 'description' => 'Permissão para visualizar o menu Métricas Operacionais'],
            ['permission_name' => 'Ver Menu Financeiro', 'slug' => 'ver-menu-financeiro', 'description' => 'Permissão para visualizar o menu Financeiro'],
            ['permission_name' => 'Ver Menu Experiência do Paciente', 'slug' => 'ver-menu-experiencia-do-paciente', 'description' => 'Permissão para visualizar o menu Experiência do Paciente'],
            ['permission_name' => 'Ver Menu Agenda', 'slug' => 'ver-menu-agenda', 'description' => 'Permissão para visualizar o menu Agenda'],
            ['permission_name' => 'Ver Menu Relatórios', 'slug' => 'ver-menu-relatorios', 'description' => 'Permissão para visualizar o menu Relatórios'],
            ['permission_name' => 'Ver Menu Pacientes', 'slug' => 'ver-menu-pacientes', 'description' => 'Permissão para visualizar o menu Pacientes'],
            ['permission_name' => 'Ver Menu Procedimentos', 'slug' => 'ver-menu-procedimentos', 'description' => 'Permissão para visualizar o menu Procedimentos'],
            ['permission_name' => 'Ver Menu Usuários', 'slug' => 'ver-menu-usuarios', 'description' => 'Permissão para visualizar o menu Usuários'],
            ['permission_name' => 'Ver Menu Configurações', 'slug' => 'ver-menu-configuracoes', 'description' => 'Permissão para visualizar o menu Configurações'],
            ['permission_name' => 'Ver Menu Comandas', 'slug' => 'ver-menu-comandas', 'description' => 'Permissão para visualizar o menu Comandas'],
            ['permission_name' => 'Ver Menu Pacotes', 'slug' => 'ver-menu-pacotes', 'description' => 'Permissão para visualizar o menu Pacotes'],
            ['permission_name' => 'Ver Menu API Reference', 'slug' => 'ver-menu-api-reference', 'description' => 'Permissão para visualizar o menu API Reference'],
        ];

        foreach ($permissions as $p) {
            DB::table('permissions')->updateOrInsert(
                ['slug' => $p['slug']],
                ['permission_name' => $p['permission_name'], 'description' => $p['description'], 'updated_at' => now(), 'created_at' => now()]
            );
        }

        $assign = [
            'ver-menu-dashboard' => ['admin-saas', 'admin', 'financeiro'],
            'ver-menu-metricas-operacionais' => ['admin-saas', 'admin', 'financeiro'],
            'ver-menu-financeiro' => ['admin-saas', 'admin', 'financeiro'],
            'ver-menu-experiencia-do-paciente' => ['admin-saas', 'admin', 'financeiro'],
            'ver-menu-agenda' => ['admin-saas', 'admin', 'financeiro', 'recepcionista'],
            'ver-menu-relatorios' => ['admin-saas', 'admin', 'financeiro'],
        ];

        foreach ($assign as $permSlug => $roleSlugs) {
            $permission = DB::table('permissions')->where('slug', $permSlug)->first();
            if (! $permission) {
                continue;
            }
            foreach ($roleSlugs as $roleSlug) {
                $role = DB::table('roles')->where('slug', $roleSlug)->first();
                if (! $role) {
                    continue;
                }
                DB::table('role_permissions')->updateOrInsert(
                    ['role_id' => $role->role_id, 'permission_id' => $permission->permission_id],
                    ['created_at' => now()]
                );
            }
        }
    }
}
