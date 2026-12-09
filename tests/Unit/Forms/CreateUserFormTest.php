<?php

namespace Tests\Unit\Forms;

use App\Forms\CreateUserForm;
use Illuminate\Validation\ValidationException;
use PHPUnit\Framework\Attributes\Test;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class CreateUserFormTest extends TestCase
{
    use RefreshesPostgresDatabase;

    #[Test]
    public function creates_form_object_with_valid_data(): void
    {
        $data = [
            'name' => 'João Silva',
            'email' => 'joao@example.com',
            'password' => 'password123',
            'password_confirmation' => 'password123',
            'cpf' => '12345678909',
            'phone' => '11987654321',
            'full_name' => 'João da Silva Santos',
            'birth_date' => '1990-01-15',
            'is_active' => true,
        ];

        $form = CreateUserForm::validate($data);

        $this->assertEquals('João Silva', $form->name);
        $this->assertEquals('joao@example.com', $form->email);
        $this->assertEquals('12345678909', $form->cpf);
        $this->assertEquals('11987654321', $form->phone);
        $this->assertTrue($form->is_active);
    }

    #[Test]
    public function requires_name(): void
    {
        $data = [
            'email' => 'joao@example.com',
            'password' => 'password123',
            'password_confirmation' => 'password123',
        ];

        $this->expectException(ValidationException::class);
        CreateUserForm::validate($data);
    }

    #[Test]
    public function requires_valid_email(): void
    {
        $data = [
            'name' => 'João Silva',
            'email' => 'invalid-email',
            'password' => 'password123',
            'password_confirmation' => 'password123',
        ];

        $this->expectException(ValidationException::class);
        CreateUserForm::validate($data);
    }

    #[Test]
    public function requires_password_min_length(): void
    {
        $data = [
            'name' => 'João Silva',
            'email' => 'joao@example.com',
            'password' => 'short',
            'password_confirmation' => 'short',
        ];

        $this->expectException(ValidationException::class);
        CreateUserForm::validate($data);
    }

    #[Test]
    public function requires_password_confirmation_match(): void
    {
        $data = [
            'name' => 'João Silva',
            'email' => 'joao@example.com',
            'password' => 'password123',
            'password_confirmation' => 'different456',
        ];

        $this->expectException(ValidationException::class);
        CreateUserForm::validate($data);
    }

    #[Test]
    public function allows_nullable_fields(): void
    {
        $data = [
            'name' => 'João Silva',
            'email' => 'joao@example.com',
            'password' => 'password123',
            'password_confirmation' => 'password123',
        ];

        $form = CreateUserForm::validate($data);

        $this->assertNull($form->cpf);
        $this->assertNull($form->phone);
        $this->assertNull($form->full_name);
        $this->assertTrue($form->is_active);
    }

    #[Test]
    public function validates_cpf_format(): void
    {
        $data = [
            'name' => 'João Silva',
            'email' => 'joao@example.com',
            'password' => 'password123',
            'password_confirmation' => 'password123',
            'cpf' => 'invalid-cpf',
        ];

        $this->expectException(ValidationException::class);
        CreateUserForm::validate($data);
    }

    #[Test]
    public function validates_phone_format(): void
    {
        $data = [
            'name' => 'João Silva',
            'email' => 'joao@example.com',
            'password' => 'password123',
            'password_confirmation' => 'password123',
            'phone' => '123', // Muito curto
        ];

        $this->expectException(ValidationException::class);
        CreateUserForm::validate($data);
    }

    #[Test]
    public function converts_to_array_with_hashed_password(): void
    {
        $data = [
            'name' => 'João Silva',
            'email' => 'joao@example.com',
            'password' => 'password123',
            'password_confirmation' => 'password123',
        ];

        $form = CreateUserForm::validate($data);
        $array = $form->toArray();

        $this->assertEquals('João Silva', $array['name']);
        $this->assertEquals('joao@example.com', $array['email']);
        // Password deve estar hasheado
        $this->assertNotEquals('password123', $array['password']);
        $this->assertTrue(password_verify('password123', $array['password']));
    }
}
