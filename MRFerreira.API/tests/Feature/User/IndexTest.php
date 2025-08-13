<?php

namespace Tests\Feature\User;

use App\Models\User;
use Generator;
use Illuminate\Auth\Middleware\Authenticate;
use Illuminate\Database\Eloquent\Factories\Sequence;
use PHPUnit\Framework\Attributes\{
    DataProvider,
    Test,
};
use Tests\CustomTestCase;

class IndexTest extends CustomTestCase
{
    private const ENDPOINT = '/api/users';

    #[Test]
    public function returnStatusCode200WhenRequestIsSuccessfully(): void
    {
        $response = $this
            ->withoutMiddleware(Authenticate::class)
            ->getJson(self::ENDPOINT);

        $response
            ->assertOk()
            ->assertJsonStructure([
                'data' => [
                    '*' => [
                        'id',
                        'name',
                        'email',
                    ],
                ],
            ]);
    }

    #[Test]
    public function checkIfTheUserDataWasReturned(): void
    {
        $user = User::factory()->create();

        $response = $this
            ->withoutMiddleware(Authenticate::class)
            ->getJson(self::ENDPOINT);

        $response->assertJson([
            'data' => [
                [
                    'id' => $user->id,
                    'name' => $user->name,
                    'email' => $user->email,
                ],
            ],
        ]);
    }

    #[Test]
    public function checkThatTheCorrectNumberOfUserIsReturned(): void
    {
        $quantityUsers = 5;

        User::factory()
            ->count($quantityUsers)
            ->create();

        $response = $this
            ->withoutMiddleware(Authenticate::class)
            ->getJson(self::ENDPOINT);

        $this->assertCount($quantityUsers, $response->json('data'));
    }

    #[Test]
    public function checkIfDeletedUsersAreNotReturned(): void
    {
        $user = User::factory()->create();

        $user->delete();

        $response = $this
            ->withoutMiddleware(Authenticate::class)
            ->getJson(self::ENDPOINT);

        $response->assertJsonMissing(['id' => $user->id]);
    }

    #[Test]
    public function checkIfUsersAreReturnedInDescendingOrder(): void
    {
        $users = User::factory()
            ->count(2)
            ->state(new Sequence(
                ['created_at' => now()->subDays(2)],
                ['created_at' => now()->subDays(1)]
            ))
            ->create();

        $response = $this
            ->withoutMiddleware(Authenticate::class)
            ->getJson(self::ENDPOINT);

        $response->assertJson([
            'data' => [
                [
                    'id' => $users[1]->id,
                    'name' => $users[1]->name,
                    'created_at' => $users[1]->created_at->toDateTimeLocalString(),
                ],
                [
                    'id' => $users[0]->id,
                    'name' => $users[0]->name,
                    'created_at' => $users[0]->created_at->toDateTimeLocalString(),
                ],
            ]
        ]);
    }

    public static function assertPaginationWhenPerPageIsValidProvider(): Generator
    {
        yield 'valid per page' => [
            15,
            15,
        ];

        yield 'per page above limit' => [
            101,
            100
        ];

        yield 'per page below the minimum' => [
            9,
            10
        ];
    }

    #[Test]
    #[DataProvider('assertPaginationWhenPerPageIsValidProvider')]
    public function checkIfTheNumberOfOfficesIsReturnedBasedOnPerPage(int $perPage, int $expected): void
    {
        $response = $this
            ->withoutMiddleware(Authenticate::class)
            ->getJson(self::ENDPOINT . "?per_page=$perPage");

        $response->assertJsonPath('meta.per_page', $expected);
    }
}
