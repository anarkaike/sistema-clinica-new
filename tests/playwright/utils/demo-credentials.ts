/**
 * Helper centralizado para credenciais de usuários demo
 *
 * Este arquivo mapeia as roles disponíveis para suas credenciais correspondentes
 * criadas pelas seeders de ambiente demo (UsersDemoSeeder).
 *
 * Padrão de email: demo.{role-slug}@demo.teste
 * Senha padrão: Demo@123
 */

/**
 * Roles disponíveis no sistema (baseado em InitialAccessSeeder)
 */
export type DemoRole =
  | 'admin-saas'
  | 'admin'
  | 'receptionist'
  | 'marketing'
  | 'stock-control'
  | 'purchase-control'
  | 'professional'
  | 'financial'
  | 'patient'
  | 'supplier';

/**
 * Credenciais de um usuário demo
 */
export interface DemoCredentials {
  email: string;
  password: string;
  role: DemoRole;
  roleName: string;
}

/**
 * Senha padrão para todos os usuários demo
 * Definida em UsersDemoSeeder::DEMO_PASSWORD
 */
export const DEMO_PASSWORD = 'Demo@123';

/**
 * Mapeamento de roles para nomes legíveis
 */
const ROLE_NAMES: Record<DemoRole, string> = {
  'admin-saas': 'AdminSaas',
  'admin': 'Admin',
  'receptionist': 'Recepcionista',
  'marketing': 'Marketing',
  'stock-control': 'Almoxarifado',
  'purchase-control': 'Compras',
  'professional': 'Profissional',
  'financial': 'Financeiro',
  'patient': 'Paciente',
  'supplier': 'Fornecedor',
};

/**
 * Todas as credenciais demo disponíveis
 *
 * Baseado no padrão criado por UsersDemoSeeder:
 * - Email: demo.{role-slug}@demo.teste
 * - Senha: Demo@123
 */
export const DEMO_CREDENTIALS: Record<DemoRole, DemoCredentials> = {
  'admin-saas': {
    email: 'demo.admin-saas@demo.teste',
    password: DEMO_PASSWORD,
    role: 'admin-saas',
    roleName: ROLE_NAMES['admin-saas'],
  },
  'admin': {
    email: 'demo.admin@demo.teste',
    password: DEMO_PASSWORD,
    role: 'admin',
    roleName: ROLE_NAMES['admin'],
  },
  'receptionist': {
    email: 'demo.receptionist@demo.teste',
    password: DEMO_PASSWORD,
    role: 'receptionist',
    roleName: ROLE_NAMES['receptionist'],
  },
  'marketing': {
    email: 'demo.marketing@demo.teste',
    password: DEMO_PASSWORD,
    role: 'marketing',
    roleName: ROLE_NAMES['marketing'],
  },
  'stock-control': {
    email: 'demo.stock-control@demo.teste',
    password: DEMO_PASSWORD,
    role: 'stock-control',
    roleName: ROLE_NAMES['stock-control'],
  },
  'purchase-control': {
    email: 'demo.purchase-control@demo.teste',
    password: DEMO_PASSWORD,
    role: 'purchase-control',
    roleName: ROLE_NAMES['purchase-control'],
  },
  'professional': {
    email: 'demo.professional@demo.teste',
    password: DEMO_PASSWORD,
    role: 'professional',
    roleName: ROLE_NAMES['professional'],
  },
  'financial': {
    email: 'demo.financial@demo.teste',
    password: DEMO_PASSWORD,
    role: 'financial',
    roleName: ROLE_NAMES['financial'],
  },
  'patient': {
    email: 'demo.patient@demo.teste',
    password: DEMO_PASSWORD,
    role: 'patient',
    roleName: ROLE_NAMES['patient'],
  },
  'supplier': {
    email: 'demo.supplier@demo.teste',
    password: DEMO_PASSWORD,
    role: 'supplier',
    roleName: ROLE_NAMES['supplier'],
  },
};

/**
 * Obtém as credenciais demo para uma role específica
 *
 * @param role - Slug da role (ex: 'admin', 'receptionist')
 * @returns Credenciais do usuário demo para a role especificada
 * @throws Error se a role não for válida
 *
 * @example
 * ```typescript
 * const creds = getDemoCredentials('admin');
 * // { email: 'demo.admin@demo.teste', password: 'Demo@123', role: 'admin', roleName: 'Admin' }
 * ```
 */
export function getDemoCredentials(role: DemoRole | string): DemoCredentials {
  const normalizedRole = role.toLowerCase() as DemoRole;

  if (!(normalizedRole in DEMO_CREDENTIALS)) {
    const validRoles = Object.keys(DEMO_CREDENTIALS).join(', ');
    throw new Error(
      `Role inválida: "${role}". Roles válidas: ${validRoles}`
    );
  }

  return DEMO_CREDENTIALS[normalizedRole];
}

/**
 * Obtém a role padrão para testes
 *
 * Pode ser configurada via variável de ambiente E2E_TEST_USER_ROLE
 *
 * @returns Role padrão (admin se não especificado)
 */
export function getDefaultDemoRole(): DemoRole {
  const envRole = process.env.E2E_TEST_USER_ROLE;

  if (envRole && envRole in DEMO_CREDENTIALS) {
    return envRole as DemoRole;
  }

  return 'admin'; // Role padrão
}

/**
 * Obtém as credenciais demo padrão
 *
 * Usa a role configurada em E2E_TEST_USER_ROLE ou 'admin' como padrão
 *
 * @returns Credenciais do usuário demo padrão
 */
export function getDefaultDemoCredentials(): DemoCredentials {
  const role = getDefaultDemoRole();
  return getDemoCredentials(role);
}

/**
 * Lista todas as roles disponíveis
 *
 * @returns Array com todas as roles disponíveis
 */
export function getAllDemoRoles(): DemoRole[] {
  return Object.keys(DEMO_CREDENTIALS) as DemoRole[];
}

/**
 * Verifica se uma role é válida
 *
 * @param role - Role a verificar
 * @returns true se a role é válida
 */
export function isValidDemoRole(role: string): role is DemoRole {
  return role.toLowerCase() in DEMO_CREDENTIALS;
}

