/**
 * Barrel export para facilitar imports dos helpers
 *
 * Permite importar múltiplos helpers de uma vez:
 *
 * @example
 * ```typescript
 * import { navigateTo, waitForModal, expectModalVisible } from '../utils';
 * ```
 */

// Navigation helpers
export {
  navigateTo,
  waitForInertiaNavigation,
  navigateToAndWaitFor,
  reloadPage,
} from './navigation';

// API Authentication helpers (bypass frontend)
export {
  authenticateViaAPI,
  authenticateWithRole,
} from './api-auth';

// Wait helpers
export {
  waitForModal,
  waitForModalToClose,
  waitForAnySelector,
  waitForSelectorOptional,
  waitForCondition,
  waitForText,
  waitForURL,
  waitForInteractive,
  waitForAnimations,
  waitForNetworkRequest,
} from './wait-helpers';

// Animation helpers
export {
  waitForAnimationsToComplete,
  waitForElementTransition,
  smallDelay,
} from './animation-helpers';

// Custom assertions
export {
  expectModalVisible,
  expectModalHidden,
  expectSuccessMessage,
  expectErrorMessage,
  expectDisabled,
  expectEnabled,
  expectContainsText,
  expectURL,
  expectValidationError,
  expectHasClass,
  expectVisibleAndEnabled,
  expectAttribute,
  expectValue,
  expectListCount,
  expectFocused,
} from './custom-assertions';

// Auth helpers
export {
  ensureAuthenticated,
  ensureLoggedOut,
} from './auth-session';

export {
  login,
  isAuthenticated,
  logout as logoutBasic,
  ensureLoggedOut as ensureLoggedOutBasic,
} from './auth';

// Logout helpers (prefer these over auth.ts logout)
export {
  logout,
  logoutViaUserMenu,
  logoutViaSidebar,
} from './logout-helpers';

// Common helpers
export {
  DEFAULT_TIMEOUTS,
  getApiUrl,
  authenticateAndWaitForDashboard,
  expectOnDashboard,
  createTestUserWithCleanup,
  getLocalStorageItem,
  setLocalStorageItem,
  removeLocalStorageItem,
  clearLocalStorage,
} from './common-helpers';

// Retry helpers
export {
  waitForConditionWithRetry,
  waitForStateChange,
  waitForLocatorStateWithRetry,
  type RetryOptions,
} from './retry-helpers';

export {
  getDemoCredentials,
  getDefaultDemoCredentials,
  getDefaultDemoRole,
  type DemoRole,
  type DemoCredentials,
} from './demo-credentials';

// Test cleanup
export {
  TestCleanup,
  createTestCleanup,
  type TestResource,
} from './test-cleanup';

// Laravel helpers
export {
  createTestUser,
  deleteTestUser,
  deleteTestUserByEmail,
  cleanupTestData,
} from './laravel-helpers';

// Patient helpers
export {
  createTestPatient,
  updateTestPatient,
  deleteTestPatient,
  type TestPatientPayload,
  type TestPatientRecord,
} from './patient-helpers';

// Tenant helpers
export {
  createTestBusiness,
  createMembership,
  deleteTestBusiness,
  type TestBusiness,
  type TestMembership,
} from './tenant-helpers';

// Logger
export {
  logger,
  createLogger,
  type Logger,
  type LogLevel,
} from './logger';

// Form helpers
export {
  selectDropdownOption,
  fillInput,
  clearInput,
  type SelectDropdownOptions,
} from './form-helpers';

