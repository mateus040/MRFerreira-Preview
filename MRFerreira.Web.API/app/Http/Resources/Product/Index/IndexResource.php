<?php

namespace App\Http\Resources\Product\Index;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class IndexResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'photo' => $this->photo,
            'foto_url' => $this->foto_url,
            'provider' => $this->whenNotNull(app(ProviderResource::class, ['resource' => $this->provider])),
            'category' => $this->whenNotNull(app(CategoryResource::class, ['resource' => $this->category])),
        ];
    }
}
