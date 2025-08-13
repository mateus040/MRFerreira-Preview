<?php

namespace Tests\Feature\Provider;

use App\Models\Provider;
use PHPUnit\Framework\Attributes\Test;
use Tests\CustomTestCase;

class ShowTest extends CustomTestCase
{
    private const ENDPOINT = '/api/providers';

    #[Test]
    public function returnStatusCode200WhenRequestIsSuccessfully(): void
    {
        $provider = Provider::factory()->create();

        $response = $this->getJson(self::ENDPOINT . '/' . $provider->id);

        $response
            ->assertOk()
            ->assertJson([
                'data' => [
                    'id' => $provider->id,
                    'name' => $provider->name,
                    'email' => $provider->email,
                ],
            ]);
    }

    #[Test]
    public function returnStatusCode404IfProviderNotExists(): void
    {
        $response = $this->getJson(self::ENDPOINT . '/0');

        $response
            ->assertNotFound()
            ->assertJson(
                [
                    'message' => __('exceptions.not_found'),
                ],
            );
    }
}
