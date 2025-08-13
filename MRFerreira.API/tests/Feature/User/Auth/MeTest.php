<?php

namespace Tests\Feature\User\Auth;

use App\Models\User;
use PHPUnit\Framework\Attributes\Test;
use Tests\CustomTestCase;

class MeTest extends CustomTestCase
{
    private const ENDPOINT = '/api/admin/me';

    #[Test]
    public function returnStatusCode200WhenRequestIsSuccessfully(): void
    {
        $user = User::factory()->create();

        $response = $this
            ->actingAs($user)
            ->getJson(self::ENDPOINT);

        $response
            ->assertOk()
            ->assertJsonStructure([
                'data' => [
                    'name',
                ],
            ]);
    }

    #[Test]
    public function returnStatusCode401WhenRequestWithoutValidToken(): void
    {
        $response = $this->getJson(self::ENDPOINT);

        $response->assertUnauthorized();
    }

    #[Test]
    public function checkThatTheLoggedInUserDataHasBeenReturned(): void
    {
        $user = User::factory()->create();

        $response = $this
            ->actingAs($user)
            ->getJson(self::ENDPOINT);

        $response->assertJson([
            'data' => [
                'name' => $user->name,
            ],
        ]);
    }
}
