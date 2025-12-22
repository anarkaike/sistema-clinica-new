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
  logout,
  ensureLoggedOut as ensureLoggedOutBasic,
} from './auth';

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

// Tenant helpers
export {
  createTestBusiness,
  createMembership,
  deleteTestBusiness,
  type TestBusiness,
  type TestMembership,
} from './tenant-helpers';

