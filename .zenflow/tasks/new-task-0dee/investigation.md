# Bug Investigation: Registration on /login Screen

## Bug Summary
The registration functionality on the `/login` screen fails to properly create a web session after successful business registration, likely causing authentication issues.

## Root Cause Analysis

### The Problem
The `RegisterForm.vue` component has an inconsistent implementation of the `createWebSession()` function compared to `LoginForm.vue`. This function is called after successful business registration to create a web session via the `/login` POST endpoint.

### Specific Issues in RegisterForm.vue (lines 129-138)

1. **Wrong CSRF Token Source**: Uses `X-CSRF-TOKEN` from a meta tag instead of `X-XSRF-TOKEN` from cookies
2. **Missing Cookie Fetch**: Does not fetch `/sanctum/csrf-cookie` before making the login request
3. **Missing Helper Function**: Lacks the `getCookie()` helper function to read XSRF token from cookies
4. **Missing Headers**:
   - `X-Requested-With: XMLHttpRequest`
   - `Accept: application/json`
5. **Missing Credentials**: Missing `credentials: 'same-origin'` option in fetch call

### Comparison

**LoginForm.vue (✓ Correct)**:
```javascript
async function createWebSession(email: string, password: string) {
  try {
    function getCookie(name: string) {
      const value = `; ${document.cookie}`
      const parts = value.split(`; ${name}=`)
      if (parts.length === 2) return parts.pop()!.split(';').shift() || ''
      return ''
    }
    await fetch('/sanctum/csrf-cookie', { method: 'GET', credentials: 'same-origin' })
    const xsrf = typeof document !== 'undefined' ? decodeURIComponent(getCookie('XSRF-TOKEN')) : ''
    await fetch('/login', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json', 
        'X-XSRF-TOKEN': xsrf || '', 
        'X-Requested-With': 'XMLHttpRequest', 
        'Accept': 'application/json' 
      },
      credentials: 'same-origin',
      body: JSON.stringify({ username: email, password })
    })
  } catch {}
}
```

**RegisterForm.vue (✗ Incorrect)**:
```javascript
async function createWebSession(email: string, password: string) {
  try {
    const token = typeof document !== 'undefined' ? (document.querySelector('meta[name="csrf-token"]') as HTMLMetaElement | null)?.content : ''
    await fetch('/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-CSRF-TOKEN': token || '' },
      body: JSON.stringify({ username: email, password })
    })
  } catch {}
}
```

## Affected Components
- **File**: `resources/js/modules/auth/ui/RegisterForm.vue`
- **Function**: `createWebSession()` (lines 129-138)
- **Impact**: Users attempting to register a new business may not have a proper web session created, potentially causing authentication issues after registration

## Proposed Solution

Replace the `createWebSession()` function in `RegisterForm.vue` to match the implementation in `LoginForm.vue`:

1. Add the `getCookie()` helper function
2. Fetch CSRF cookie from `/sanctum/csrf-cookie` before login
3. Use `X-XSRF-TOKEN` header instead of `X-CSRF-TOKEN`
4. Add required headers: `X-Requested-With` and `Accept`
5. Add `credentials: 'same-origin'` to both fetch calls

This will ensure consistency between login and registration flows and proper CSRF token handling.

## Edge Cases to Consider
- Registration flow already creates a session on the backend (line 34-42 in BusinessRegistrationController)
- The `createWebSession()` call might be redundant but is likely needed for frontend state consistency
- Error handling is silenced with empty catch blocks in both forms
- Both forms redirect to `/dashboard` after successful authentication

## Testing Considerations
- Test complete registration flow end-to-end
- Verify session is properly created after registration
- Ensure user can access protected routes after registration
- Check that CSRF token is properly handled
- Verify backend session matches frontend expectations
