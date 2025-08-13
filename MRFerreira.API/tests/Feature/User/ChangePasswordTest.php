<?php

namespace Tests\Feature\User;

use App\Models\User;
use Illuminate\Support\Facades\Hash;
use PHPUnit\Framework\Attributes\Test;
use Tests\CustomTestCase;

class ChangePasswordTest extends CustomTestCase
{
    private const ENDPOINT = '/api/users/change-password';
    
    #[Test]
    public function returnStatusCode204WhenUpdatingUserPassword(): void
    {
        $newPassword = fake()->password(6, 6);
        $user = User::factory()->create([
            'password' => Hash::make(self::PASSWORD)
        ]);

        $data = [
            'old_password' => self::PASSWORD,
            'password' => $newPassword,
            'password_confirmation' => $newPassword,
        ];

        $response = $this
            ->actingAs($user)
            ->putJson(self::ENDPOINT, $data);

        $response->assertNoContent();
    }

    #[Test]
    public function returnStatusCode401IfUnauthenticated(): void
    {
        $response = $this->putJson(self::ENDPOINT);

        $response->assertUnauthorized();
    }

    #[Test]
    public function returnStatusCode422WhenFieldsHaveAnError(): void
    {
        $user = User::factory()->create();

        $fieldWithErrors = [
            'old_password',
            'password',
            'password_confirmation',
        ];

        $response = $this
            ->actingAs($user)
            ->putJson(self::ENDPOINT, []);

        $response
            ->assertUnprocessable()
            ->assertJsonValidationErrors($fieldWithErrors);
    }

    #[Test]
    public function checkIfTheNewPasswordIsEncryptedBeforeSavingToTheDatabase(): void
    {
        $newPassword = fake()->password(8, 16);
        $user = User::factory()->create([
            'password' => Hash::make(self::PASSWORD),
        ]);

        $data = [
            'old_password' => self::PASSWORD,
            'password' => $newPassword,
            'password_confirmation' => $newPassword,
        ];

        $this
            ->actingAs($user)
            ->putJson(self::ENDPOINT, $data);

        $userAfterUpdatePassword = User::find($user->id);

        $this->assertNotEquals($data['password'], $userAfterUpdatePassword->password);
        $this->assertTrue(Hash::check($data['password'], $userAfterUpdatePassword->password));
    }
}
