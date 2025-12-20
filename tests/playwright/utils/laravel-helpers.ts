import { execSync } from 'child_process';

/**
 * Helpers para integração com Laravel
 * Permite manipular o banco de dados durante os testes
 */

const projectRoot = process.cwd();

/**
 * Executa um comando Artisan
 */
export function artisan(command: string): string {
  try {
    return execSync(`php artisan ${command}`, {
      cwd: projectRoot,
      encoding: 'utf-8',
      stdio: 'pipe',
    }).toString();
  } catch (error: any) {
    throw new Error(`Artisan command failed: ${command}\n${error.message}`);
  }
}

/**
 * Limpa e recria o banco de dados com seeders
 */
export function refreshDatabase(seeder?: string): void {
  const seederFlag = seeder ? `--seeder=${seeder}` : '';
  artisan(`migrate:fresh --seed ${seederFlag}`);
}

/**
 * Executa migrations
 */
export function runMigrations(): void {
  artisan('migrate');
}

/**
 * Executa seeders específicos
 */
export function seedDatabase(seeder?: string): void {
  if (seeder) {
    artisan(`db:seed --class=${seeder}`);
  } else {
    artisan('db:seed');
  }
}

/**
 * Limpa o cache da aplicação
 */
export function clearCache(): void {
  artisan('config:clear');
  artisan('cache:clear');
  artisan('route:clear');
  artisan('view:clear');
}

/**
 * Cria um usuário de teste via Artisan Tinker
 */
export function createTestUser(email: string, password: string, name: string): void {
  const phpCode = `
    use App\\Models\\User;
    use Illuminate\\Support\\Facades\\Hash;
    
    \$user = User::create([
      'name' => '${name}',
      'email' => '${email}',
      'password' => Hash::make('${password}'),
    ]);
    
    echo json_encode(['id' => \$user->id, 'email' => \$user->email]);
  `;
  
  artisan(`tinker --execute="${phpCode.replace(/\n/g, ' ')}"`);
}

/**
 * Limpa dados de teste específicos
 */
export function cleanupTestData(table: string, condition: string): void {
  const phpCode = `
    use Illuminate\\Support\\Facades\\DB;
    DB::table('${table}')->whereRaw('${condition}')->delete();
  `;
  
  artisan(`tinker --execute="${phpCode.replace(/\n/g, ' ')}"`);
}

