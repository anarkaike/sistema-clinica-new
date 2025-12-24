/**
 * Barrel export para facilitar imports dos Page Objects
 *
 * Permite importar múltiplos Page Objects de uma vez:
 *
 * @example
 * ```typescript
 * import { LoginPage, ServicesPage, DashboardPage } from '../page-objects';
 * ```
 */

export { LoginPage } from './LoginPage';
export { ServicesPage, type ServiceFormData } from './ServicesPage';
export { DashboardPage } from './DashboardPage';
export { ChangelogModalPage, type SwitchType } from './ChangelogModalPage';
export { RegisterPage, type RegisterFormData } from './RegisterPage';
export { UsersPage } from './UsersPage';
export { PatientsPage } from './PatientsPage';
export { SchedulePage } from './SchedulePage';
export { SettingsPage } from './SettingsPage';

