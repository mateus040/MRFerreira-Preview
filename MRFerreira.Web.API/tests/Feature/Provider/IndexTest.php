<?php

namespace Tests\Feature\Provider;

use App\Models\Provider;
use Illuminate\Auth\Middleware\Authenticate;
use Illuminate\Database\Eloquent\Factories\Sequence;
use PHPUnit\Framework\Attributes\Test;
use Tests\CustomTestCase;

class IndexTest extends CustomTestCase
{
    private const ENDPOINT = '/api/providers';

    #[Test]
    public function returnStatusCode200WhenRequestIsSuccessfully(): void
    {
        $response = $this->getJson(self::ENDPOINT);

        $response
            ->assertOk()
            ->assertJsonStructure([
                'data' => [
                    '*' => [
                        'id',
                        'name',
                        'cnpj',
                        'logo',
                        'logo_url',
                        'catalog_url',
                    ],
                ],
            ]);
    }

    #[Test]
    public function checkIfTheProviderDataWasReturned(): void
    {
        $provider = Provider::factory()->create();

        $response = $this->getJson(self::ENDPOINT);

        $response->assertJson([
            'data' => [
                [
                    'id' => $provider->id,
                    'name' => $provider->name,
                    'cnpj' => $provider->cnpj,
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
            ->create();

        $response = $this
            ->withoutMiddleware(Authenticate::class)
            ->getJson(self::ENDPOINT);

        $this->assertCount($quantityProviders, $response->json('data'));
    }

    #[Test]
    public function checkIfDeletedProviderAreNotReturned(): void
    {
        $provider = Provider::factory()->create();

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

        $response = $this->getJson(self::ENDPOINT);

        $response->assertJson([
            'data' => [
                [
                    'id' => $providers[1]->id,
                    'name' => $providers[1]->name,
                ],
                [
                    'id' => $providers[0]->id,
                    'name' => $providers[0]->name,
                ],
            ]
        ]);
    }

    #[Test]
    public function checkIfProvidersFilteredByNameAreReturned(): void
    {
        $provider = Provider::factory()
            ->count(2)
            ->create();

        $response = $this->getJson(self::ENDPOINT . '?search=' . $provider[0]->name);

        $response
            ->assertJson([
                'data' => [
                    [
                        'id' => $provider[0]->id,
                        'name' => $provider[0]->name,
                    ],
                ],
            ])
            ->assertJsonMissing([
                'id' => $provider[1]->id,
                'name' => $provider[1]->name,
            ]);
    }

    #[Test]
    public function checkIfOnlyFifteenProvidersAreReturnedFirst(): void
    {
        Provider::factory()
            ->count(16)
            ->create();

        $response = $this->getJson(self::ENDPOINT);

        $this->assertCount(15, $response->json('data'));
    }
}
