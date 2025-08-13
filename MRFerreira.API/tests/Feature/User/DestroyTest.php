<?php

namespace Tests\Feature\User;

use App\Models\User;
use PHPUnit\Framework\Attributes\Test;
use Tests\CustomTestCase;

class DestroyTest extends CustomTestCase
{
    private const ENDPOINT = '/api/users';

    #[Test]
    public function returnStatusCode204WhenUserIsDeleted(): void
    {
        $user = User::factory()->create();

        $response = $this
            ->actingAs($user)
            ->deleteJson(self::ENDPOINT);

        $response->assertNoContent();
    }

    #[Test]
    public function returnStatusCode401WhenRequestWithoutValidToken(): void
    {
        $response = $this->deleteJson(self::ENDPOINT);

        $response->assertUnauthorized();
    }

    #[Test]
    public function checkIfTheUserHasBeenDeletedFromTheDatabase(): void
    {
        $user = User::factory()->create();

        $this
            ->actingAs($user)
            ->deleteJson(self::ENDPOINT);

        $this->assertDatabaseMissing(
            'users',
            [
                'id' => $user->id,
            ]
        );
    }
}
