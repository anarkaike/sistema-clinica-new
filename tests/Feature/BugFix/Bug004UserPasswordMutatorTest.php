<?php

namespace Tests\Feature\BugFix;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class Bug004UserPasswordMutatorTest extends TestCase
{
    use RefreshDatabase;

    public function test_long_plain_password_is_hashed(): void
    {
        $longPassword = 'ThisIsAVeryLongPasswordWith65CharactersThatShouldBeHashedCorrectly123!@#xyz';

        $user = User::create([
            'name' => 'Test User',
            'email' => 'test@example.com',
            'password' => $longPassword,
        ]);

        $this->assertTrue(Hash::check($longPassword, $user->password));

        $storedPassword = $user->fresh()->password;
        $this->assertNotEquals($longPassword, $storedPassword);
        $this->assertTrue(str_starts_with($storedPassword, '$2'));
    }

    public function test_bcrypt_hash_is_not_rehashed(): void
    {
        $plainPassword = 'MyPassword123!@#';
        $bcryptHash = Hash::make($plainPassword);

        $user = User::create([
            'name' => 'Test User',
            'email' => 'test@example.com',
            'password' => $bcryptHash,
        ]);

        $this->assertEquals($bcryptHash, $user->password);
    }

    public function test_invalid_hash_format_is_rehashed(): void
    {
        $fakeHash = 'notavalidhashbutlongerthan60chars!!!!!!!!!!!!!!!!!!!!!!';

        $user = User::create([
            'name' => 'Test User',
            'email' => 'test@example.com',
            'password' => $fakeHash,
        ]);

        $storedPassword = $user->fresh()->password;

        $this->assertNotEquals($fakeHash, $storedPassword);
        $this->assertTrue(str_starts_with($storedPassword, '$2'));
    }

    public function test_short_plain_password_is_hashed(): void
    {
        $shortPassword = 'short123!@#';

        $user = User::create([
            'name' => 'Test User',
            'email' => 'test@example.com',
            'password' => $shortPassword,
        ]);

        $this->assertTrue(Hash::check($shortPassword, $user->password));
        $this->assertNotEquals($shortPassword, $user->password);
    }

    public function test_password_mutator_handles_empty_password(): void
    {
        $user = new User([
            'name' => 'Test User',
            'email' => 'test@example.com',
            'password' => '',
        ]);

        $this->assertArrayNotHasKey('password', $user->getAttributes());
    }
}
