import { createEntityModule } from '../../common/entity/moduleFactory'

const entityNames = [
  'api_keys',
  'business_unit_hours',
  'business_units',
  'businesses',
  'cache',
  'cache_locks',
  'failed_jobs',
  'job_batches',
  'jobs',
  'market_verticals',
  'memberships',
  'migrations',
  'modules',
  'notification_settings',
  'password_reset_tokens',
  'permissions',
  'plan_modules',
  'plans',
  'role_permissions',
  'sales',
  'service_categories',
  'service_package_items',
  'sessions',
  'system_notifications',
  'user_professionals'
]

export const autoModules = Object.fromEntries(entityNames.map(n => [n, createEntityModule(n)]))

