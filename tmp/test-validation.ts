import { CreateUserInputFrontend, UpdateUserInputFrontend } from '../validation'

// Test 1: Passwords don't match
const result1 = CreateUserInputFrontend.safeParse({
    name: 'Test User',
    email: 'test@example.com',
    business_id: 1,
    password: 'password123',
    password_confirmation: 'password456',
    role: 1
})

console.log('Test 1 - Passwords dont match:')
console.log('Success:', result1.success)
if (!result1.success) {
    console.log('Errors:', JSON.stringify(result1.error.flatten().fieldErrors, null, 2))
}

// Test 2: Passwords match
const result2 = CreateUserInputFrontend.safeParse({
    name: 'Test User',
    email: 'test@example.com',
    business_id: 1,
    password: 'password123',
    password_confirmation: 'password123',
    role: 1
})

console.log('\nTest 2 - Passwords match:')
console.log('Success:', result2.success)
if (!result2.success) {
    console.log('Errors:', JSON.stringify(result2.error.flatten().fieldErrors, null, 2))
}

// Test 3: Update without passwords
const result3 = UpdateUserInputFrontend.safeParse({
    name: 'Test User',
    email: 'test@example.com',
    business_id: 1,
    role: 1
})

console.log('\nTest 3 - Update without passwords:')
console.log('Success:', result3.success)
if (!result3.success) {
    console.log('Errors:', JSON.stringify(result3.error.flatten().fieldErrors, null, 2))
}
