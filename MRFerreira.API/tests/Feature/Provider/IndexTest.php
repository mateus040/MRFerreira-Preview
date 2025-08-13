<?php

namespace Tests\Feature\Provider;

use App\Models\{
    Address,
    Provider,
};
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
    private const ENDPOINT = '/api/providers';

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
                        'cnpj',
                        'email',
                        'phone',
                        'cellphone',
                        'logo',
                        'logo_url',
                        'catalog_url',
                        'address' => [
                            'zipcode',
                            'street',
                            'neighborhood',
                            'number',
                            'state',
                            'city',
                            'complement',
                        ],
                        'created_at',
                    ],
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
    public function checkIfTheProviderDataWasReturned(): void
    {
        $provider = Provider::factory()
            ->has(Address::factory())
            ->create();

        $provider->load('addresses');

        $address = $provider
            ->addresses
            ->first();

        $response = $this
            ->withoutMiddleware(Authenticate::class)
            ->getJson(self::ENDPOINT);

        $response->assertJson([
            'data' => [
                [
                    'id' => $provider->id,
                    'name' => $provider->name,
                    'cnpj' => $provider->cnpj,
                    'email' => $provider->email,
                    'address' => [
                        'zipcode' => $address->zipcode,
                        'street' => $address->street,
                        'neighborhood' => $address->neighborhood,
                        'number' => $address->number,
                        'state' => $address->state,
                        'city' => $address->city,
                    ],
                    'created_at' => $provider->created_at->toDateTimeLocalString(),
                ],
            ],
        ]);
    }

    #[Test]
    public function checkThatTheCorrectNumberOfProviderIsReturned(): void
    {
        $quantityProviders = 5;

        Provider::factory()
            ->count(5)
            ->has(Address::factory())
            ->create();

        $response = $this
            ->withoutMiddleware(Authenticate::class)
            ->getJson(self::ENDPOINT);

        $this->assertCount($quantityProviders, $response->json('data'));
    }

    #[Test]
    public function checkIfDeletedProviderAreNotReturned(): void
    {
        $provider = Provider::factory()
            ->has(Address::factory())
            ->create();

        $provider->delete();

        $response = $this
            ->withoutMiddleware(Authenticate::class)
            ->getJson(self::ENDPOINT);

        $response->assertJsonMissing(['id' => $provider->id]);
    }

    #[Test]
    public function checkIfProvidersAreReturnedInDescendingOrder(): void
    {
        $providers = Provider::factory()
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
                    'id' => $providers[1]->id,
                    'name' => $providers[1]->name,
                    'created_at' => $providers[1]->created_at->toDateTimeLocalString(),
                ],
                [
                    'id' => $providers[0]->id,
                    'name' => $providers[0]->name,
                    'created_at' => $providers[0]->created_at->toDateTimeLocalString(),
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
