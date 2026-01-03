import { APIRequestContext } from '@playwright/test';
import { createTestUser } from '../utils/laravel-helpers';
import { createTestUserWithCleanup } from '../utils/common-helpers';
import { createTestBusiness, createMembership, TestBusiness } from '../utils/tenant-helpers';
import { TestCleanup } from '../utils/test-cleanup';

/**
 * Factory de dados de teste
 * 
 * Fornece funções para gerar dados únicos e consistentes para testes,
 * evitando conflitos e facilitando a criação de cenários de teste.
 */

/**
 * Gera um nome único para serviço
 * 
 * @param prefix - Prefixo opcional (padrão: 'Serviço E2E')
 * @returns Nome único com timestamp
 * 
 * @example
 * ```typescript
 * const name = TestDataFactory.generateServiceName();
 * // "Serviço E2E 1703123456789"
 * ```
 */
export function generateServiceName(prefix: string = 'Serviço E2E'): string {
  return `${prefix} ${Date.now()}`;
}

/**
 * Gera um email único para testes
 * 
 * @param prefix - Prefixo do email (padrão: 'test')
 * @param domain - Domínio do email (padrão: 'example.com')
 * @returns Email único com timestamp
 * 
 * @example
 * ```typescript
 * const email = TestDataFactory.generateEmail('user');
 * // "user-1703123456789@example.com"
 * ```
 */
export function generateEmail(
  prefix: string = 'test',
  domain: string = 'example.com'
): string {
  return `${prefix}-${Date.now()}@${domain}`;
}

/**
 * Gera dados de business para testes
 * 
 * @param options - Opções customizadas
 * @returns Objeto com dados do business
 * 
 * @example
 * ```typescript
 * const business = TestDataFactory.generateBusinessData();
 * const custom = TestDataFactory.generateBusinessData({ name: 'Minha Clínica' });
 * ```
 */
export function generateBusinessData(options: {
  name?: string;
  slug?: string;
  domain?: string;
} = {}): {
  name: string;
  slug: string;
  domain?: string;
} {
  const timestamp = Date.now();
  return {
    name: options.name || `Business Test ${timestamp}`,
    slug: options.slug || `business-test-${timestamp}`,
    domain: options.domain,
  };
}

/**
 * Gera dados de usuário para testes
 * 
 * @param options - Opções customizadas
 * @returns Objeto com dados do usuário
 * 
 * @example
 * ```typescript
 * const user = TestDataFactory.generateUserData();
 * ```
 */
export function generateUserData(options: {
  name?: string;
  email?: string;
  password?: string;
} = {}): {
  name: string;
  email: string;
  password: string;
} {
  const timestamp = Date.now();
  return {
    name: options.name || `Usuário Teste ${timestamp}`,
    email: options.email || generateEmail('user'),
    password: options.password || 'password123456',
  };
}

/**
 * Gera dados de serviço para testes
 * 
 * @param options - Opções customizadas
 * @returns Objeto com dados do serviço
 * 
 * @example
 * ```typescript
 * const service = TestDataFactory.generateServiceData({
 *   name: 'Massagem',
 *   price: 150.00
 * });
 * ```
 */
export function generateServiceData(options: {
  name?: string;
  duration?: number;
  price?: number;
  minSessions?: number;
  maxSessions?: number;
} = {}): {
  name: string;
  duration: number;
  price: number;
  minSessions: number;
  maxSessions: number;
} {
  return {
    name: options.name || generateServiceName(),
    duration: options.duration || 30,
    price: options.price || 100.00,
    minSessions: options.minSessions || 1,
    maxSessions: options.maxSessions || 1,
  };
}

/**
 * Gera um timestamp único
 * 
 * @returns Timestamp em milissegundos
 */
export function generateTimestamp(): number {
  return Date.now();
}

/**
 * Gera um ID único baseado em timestamp
 * 
 * @returns ID único como string
 */
export function generateUniqueId(): string {
  return `test-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * Gera um slug único
 * 
 * @param prefix - Prefixo do slug
 * @returns Slug único
 * 
 * @example
 * ```typescript
 * const slug = TestDataFactory.generateSlug('service');
 * // "service-1703123456789"
 * ```
 */
export function generateSlug(prefix: string = 'item'): string {
  return `${prefix}-${Date.now()}`;
}

/**
 * Gera um número aleatório dentro de um range
 * 
 * @param min - Valor mínimo
 * @param max - Valor máximo
 * @returns Número aleatório
 */
export function generateRandomNumber(min: number = 1, max: number = 100): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Gera uma string aleatória
 * 
 * @param length - Comprimento da string
 * @returns String aleatória
 */
export function generateRandomString(length: number = 10): string {
  const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

/**
 * Cria um usuário de teste e registra no cleanup
 */
export async function createUserWithCleanup(
  request: APIRequestContext,
  cleanup: TestCleanup,
  options: {
    email?: string;
    password?: string;
    name?: string;
  } = {}
): Promise<{ email: string; password: string; userId: number }> {
  const userData = generateUserData({
    email: options.email,
    password: options.password,
    name: options.name,
  });

  const { userId, cleanup: testCleanup } = await createTestUserWithCleanup(
    userData.email,
    userData.password,
    userData.name,
    request,
    cleanup
  );

  return {
    email: userData.email,
    password: userData.password,
    userId,
  };
}

/**
 * Cria um business com um usuário admin e registra no cleanup
 */
export async function createBusinessWithAdmin(
  request: APIRequestContext,
  cleanup: TestCleanup,
  options: {
    businessName?: string;
    businessSlug?: string;
    adminEmail?: string;
    adminPassword?: string;
    adminName?: string;
  } = {}
): Promise<{ business: TestBusiness; email: string; password: string; userId: number }> {
  const businessData = generateBusinessData({
    name: options.businessName,
    slug: options.businessSlug,
  });

  const userData = generateUserData({
    email: options.adminEmail,
    password: options.adminPassword,
    name: options.adminName || 'Admin Test',
  });

  // Criar business
  const business = await createTestBusiness(request, {
    name: businessData.name,
    slug: businessData.slug,
  });
  cleanup.register('businesses', business.business_id);

  // Criar usuário admin
  const { userId, cleanup: testCleanup } = await createTestUserWithCleanup(
    userData.email,
    userData.password,
    userData.name,
    request,
    cleanup
  );

  // Criar membership com role admin (role_id 1 geralmente é admin)
  await createMembership(
    request,
    userId,
    business.business_id,
    {
      role_id: 1, // Assumindo que role_id 1 é admin
    },
    cleanup
  );

  return {
    business,
    email: userData.email,
    password: userData.password,
    userId,
  };
}

/**
 * Classe factory principal (opcional, para uso orientado a objetos)
 */
export class TestDataFactory {
  static generateServiceName = generateServiceName;
  static generateEmail = generateEmail;
  static generateBusinessData = generateBusinessData;
  static generateUserData = generateUserData;
  static generateServiceData = generateServiceData;
  static generateTimestamp = generateTimestamp;
  static generateUniqueId = generateUniqueId;
  static generateSlug = generateSlug;
  static generateRandomNumber = generateRandomNumber;
  static generateRandomString = generateRandomString;
  static createUserWithCleanup = createUserWithCleanup;
  static createBusinessWithAdmin = createBusinessWithAdmin;
}

