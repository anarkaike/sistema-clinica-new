import { APIRequestContext } from '@playwright/test';
import { createLogger } from './logger';
import { TestCleanup } from './test-cleanup';

const logger = createLogger('[TENANT]');

/**
 * Helpers para criar e gerenciar tenants (businesses) e memberships nos testes E2E
 */

const BASE_URL = process.env.PLAYWRIGHT_BASE_URL || 'http://localhost:8000';
const API_BASE_URL = `${BASE_URL}/api`;

export interface TestBusiness {
  business_id: number;
  name: string;
  slug: string;
  domain?: string;
}

export interface TestMembership {
  membership_id: number;
  user_id: number;
  business_id: number;
  business_unit_id?: number;
  role_id?: number;
}

/**
 * Cria um business de teste via API ou tinker
 */
export async function createTestBusiness(
  request: APIRequestContext,
  options: {
    name?: string;
    slug?: string;
    domain?: string;
    market_vertical_id?: number;
  } = {}
): Promise<TestBusiness> {
  const name = options.name || `Business Test ${Date.now()}`;
  const slug = options.slug || `business-test-${Date.now()}`;

  try {
    // Tentar criar via API se disponível
    const response = await request.post(`${API_BASE_URL}/test/businesses/create`, {
      data: {
        name,
        slug,
        domain: options.domain,
        market_vertical_id: options.market_vertical_id,
      },
      headers: {
        'Accept': 'application/json',
      },
    });

    if (response.ok()) {
      const data = await response.json();
      return {
        business_id: data.business_id,
        name: data.name,
        slug: data.slug,
        domain: data.domain,
      };
    } else {
      console.log('API failed:', response.status, await response.text());
    }
  } catch (error) {
    // Se API não disponível, usar tinker
    logger.warn('API de criação de business não disponível, usando tinker');
  }

  // Fallback: usar tinker
  const phpCode = `
    use App\\Models\\Business;
    use App\\Models\\MarketVertical;
    \$mv = MarketVertical::first() ?? MarketVertical::factory()->create();
    \$business = Business::factory()->create([
      'name' => '${name.replace(/'/g, "\\'")}',
      'slug' => '${slug.replace(/'/g, "\\'")}',
      'domain' => ${options.domain ? `'${options.domain.replace(/'/g, "\\'")}'` : 'null'},
      'market_vertical_id' => ${options.market_vertical_id || '$mv->market_vertical_id'},
    ]);
    echo json_encode(['business_id' => \$business->business_id, 'name' => \$business->name, 'slug' => \$business->slug]);
  `;

  const { execSync } = await import('child_process');
  try {
    // Usar artisan tinker diretamente (sem Docker)
    const result = execSync(
      `php artisan tinker --execute="${phpCode.replace(/"/g, '\\"')}"`,
      { cwd: process.cwd(), encoding: 'utf-8', env: { ...process.env } }
    );

    // Extrair JSON da saída (pode ter output extra do tinker)
    const jsonMatch = result.match(/\{[^}]+\}/);
    if (!jsonMatch) {
      throw new Error('Não foi possível extrair JSON da saída do tinker');
    }
    const data = JSON.parse(jsonMatch[0]);
    return {
      business_id: data.business_id,
      name: data.name,
      slug: data.slug,
    };
  } catch (error: any) {
    logger.warn(`Erro ao criar business via tinker: ${error.message}`);
    throw error;
  }
}

/**
 * Cria uma membership entre usuário e business
 */
export async function createMembership(
  request: APIRequestContext,
  userId: number,
  businessId: number,
  options: {
    business_unit_id?: number;
    role_id?: number;
  } = {},
  cleanup?: TestCleanup
): Promise<TestMembership> {
  try {
    const response = await request.post(`${API_BASE_URL}/test/memberships/create`, {
      data: {
        user_id: userId,
        business_id: businessId,
        business_unit_id: options.business_unit_id,
        role_id: options.role_id,
      },
      headers: {
        'Accept': 'application/json',
      },
    });

    if (response.ok()) {
      const membership = await response.json();
      if (cleanup && membership?.membership_id) {
        cleanup.register('memberships', membership.membership_id);
      }
      return membership;
    }
  } catch (error) {
    // Fallback: usar tinker
  }

  // Fallback: usar tinker
  const phpCode = `
    use App\\Models\\Membership;
    use App\\Models\\Role;
    \$role = Role::first() ?? Role::factory()->create();
    \$membership = Membership::factory()->create([
      'user_id' => ${userId},
      'business_id' => ${businessId},
      'business_unit_id' => ${options.business_unit_id || 'null'},
      'role_id' => ${options.role_id || '$role->role_id'},
      'status' => 'active',
    ]);
    echo json_encode([
      'membership_id' => \$membership->membership_id,
      'user_id' => \$membership->user_id,
      'business_id' => \$membership->business_id,
      'business_unit_id' => \$membership->business_unit_id,
      'role_id' => \$membership->role_id,
    ]);
  `;

  const { execSync } = await import('child_process');
  try {
    // Usar artisan tinker diretamente (sem Docker)
    const result = execSync(
      `php artisan tinker --execute="${phpCode.replace(/"/g, '\\"')}"`,
      { cwd: process.cwd(), encoding: 'utf-8', env: { ...process.env } }
    );

    // Extrair JSON da saída (pode ter output extra do tinker)
    const jsonMatch = result.match(/\{[^}]+\}/);
    if (!jsonMatch) {
      throw new Error('Não foi possível extrair JSON da saída do tinker');
    }
    const membership = JSON.parse(jsonMatch[0]);
    if (cleanup && membership?.membership_id) {
      cleanup.register('memberships', membership.membership_id);
    }
    return membership;
  } catch (error: any) {
    logger.warn(`Erro ao criar membership via tinker: ${error.message}`);
    throw error;
  }
}

/**
 * Deleta um business de teste
 */
export async function deleteTestBusiness(
  request: APIRequestContext,
  businessId: number
): Promise<void> {
  try {
    await request.delete(`${API_BASE_URL}/test/businesses/${businessId}`, {
      headers: {
        'Accept': 'application/json',
      },
    });
  } catch (error: any) {
    logger.warn(`Erro ao deletar business ${businessId}: ${error.message}`);
  }
}

