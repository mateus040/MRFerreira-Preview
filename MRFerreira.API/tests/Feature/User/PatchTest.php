<?php

namespace Tests\Feature\User;

use App\Models\User;
use PHPUnit\Framework\Attributes\Test;
use Tests\CustomTestCase;

class PatchTest extends CustomTestCase
{
    private const ENDPOINT = '/api/users';

    #[Test]
    public function returnStatusCode204WhenUserIsUpdated(): void
    {
        $user = User::factory()->create();

        $body = [
            'name' => fake()->name(),
            'email' => fake()->safeEmail(),
        ];

        $response = $this
            ->actingAs($user)
            ->patchJson(self::ENDPOINT, $body);

        $response->assertNoContent();
    }

    #[Test]
    public function returnStatusCode401WhenRequestWithoutValidToken(): void
    {
        $response = $this->patchJson(self::ENDPOINT);

        $response->assertUnauthorized();
    }

    #[Test]
    public function checkIfTheUserHasBeenUpdatedInTheDatabase(): void
    {
        $user = User::factory()->create();

        $body = [
            'name' => fake()->name(),
            'email' => fake()->safeEmail(),
        ];

        $this
            ->actingAs($user)
            ->patchJson(self::ENDPOINT, $body);

        $this->assertDatabaseHas(
            'users',
            [
                'name' => $body['name'],
                'email' => $body['email'],
            ]
        );
    }

    #[Test]
    public function checkIfItIsPossibleToUpdateOnlyOneUserField(): void
    {
        $user = User::factory()->create();

        $body = [
            'name' => fake()->name(),
        ];

        $this
            ->actingAs($user)
            ->patchJson(self::ENDPOINT, $body);

        $this->assertDatabaseHas(
            'users',
            [
                'name' => $body['name'],
                'email' => $user->email,
            ]
        );
    }
}
