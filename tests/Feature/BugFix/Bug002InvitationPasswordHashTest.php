<?php

namespace Tests\Feature\BugFix;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class Bug002InvitationPasswordHashTest extends TestCase
{
    use RefreshDatabase;

    public function test_user_create_password_is_hashed_once(): void
    {
        $plainPassword = 'MyPassword123!@#';

        $user = User::create([
            'name' => 'Test User',
            'email' => 'test@example.com',
            'password' => $plainPassword,
        ]);

        $this->assertTrue(Hash::check($plainPassword, $user->password));

        $doubleHashAttempt = Hash::make($user->password);
        $this->assertFalse(Hash::check($plainPassword, $doubleHashAttempt));
    }

    public function test_password_attribute_mutator_detects_bcrypt_hashes(): void
    {
        $plainPassword = 'MyPassword123!@#';
        $bcryptHash = Hash::make($plainPassword);

        $user = new User([
            'name' => 'Test User',
            'email' => 'test@example.com',
            'password' => $bcryptHash,
        ]);

        $this->assertEquals($bcryptHash, $user->password);
        $this->assertTrue(Hash::check($plainPassword, $user->password));
    }

    public function test_password_mutator_validates_bcrypt_format(): void
    {
        $user = new User([
            'name' => 'Test User',
            'email' => 'test@example.com',
        ]);

        $validBcryptHash = '$2y$12$dGZQOEQp.2nZNw3r8EhGNOzxHqQcwJH3O0Uv0KDR3VCRsQ7U0kJCi';
        $user->password = $validBcryptHash;

        $this->assertEquals($validBcryptHash, $user->password);
    }
}
