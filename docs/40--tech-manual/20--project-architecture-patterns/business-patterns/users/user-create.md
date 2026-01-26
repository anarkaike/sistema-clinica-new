# User Creation & Provisioning Logic

## Overview
The user creation process in Sistema Clínica is designed to handle a multi-tenant environment where `User` entities are global, but their access is scoped to `Businesses` (Tenants) via `Memberships`.

This ensures that a single person (identified by email) maintains one account across multiple clinics, preserving their identity while segmenting their permissions and roles per clinic.

## Workflow

### 1. Frontend Email Verification (Debounce)
When an admin enters an email address in the "New User" form (`UserMainForm.vue`), the system performs a real-time check:

- **Trigger**: `watch` on email field with 500ms debounce.
- **Endpoint**: `POST /api/users/check-email`
- **Logic**:
  1. **Conflict (In Tenant)**: If the user already exists **and** has a membership in the current tenant:
     - The backend returns `status: 'conflict'`.
     - **UI**: A confirmation modal appears.
       - If admin has `can_view` permission: "User already exists. Do you want to load their data?" (Redirects to Edit).
       - If no permission: "User exists and you cannot view them. Please use another email." (Blocks submission).
  2. **Available (Global or New)**:
     - If user exists globally but **not** in the current tenant (or is completely new):
     - The backend returns `status: 'available'`.
     - **UI**: No error is shown. The form allows submission, treating it as a "New User" creation visually.

### 2. Backend Provisioning (Silent Attach)
The `store` method in `UserController` handles the actual persistence, implementing the "Silent Attach" pattern:

- **Request**: `POST /api/users`
- **Validation**:
  - Email uniqueness check is **relaxed** (`unique:users,email` is removed from `UserRequest`).
  - Instead, the controller manually checks existence.

**Controller Logic (`UserController::store`)**:
1. **Check Existence**: Query `User` by email.
2. **Scenario A: User Exists**:
   - Check if `Membership` exists for the current `business_id`.
   - **If Member**: Return 422 Error ("User already active in this business").
   - **If Not Member**:
     - **Action**: Create a new `Membership` linking the existing `User` to the current `Business`.
     - **Role**: Assign the selected role from the form.
     - **Response**: 201 Created (returning the existing user resource).
     - **Note**: The user's profile data (name, password, etc.) is **NOT** overwritten. Only the new membership is added.
3. **Scenario B: New User**:
   - **Action**: Create new `User` + Create new `Membership`.
   - **Response**: 201 Created.

## Key Rules
- **Uniqueness**: Email must be unique globally in the `users` table.
- **Tenant Isolation**: A user can only be added once to a specific tenant.
- **Data Integrity**: Existing user profile data is preserved during a "Silent Attach"; only the relationship is created.
