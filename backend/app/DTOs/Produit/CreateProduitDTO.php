<?php

namespace App\DTOs\Produit;

class CreateProduitDTO
{
    public function __construct(
        public readonly string $nom,
        public readonly float $prix,
        public readonly int $quantite,
    ) {}

    public function toArray(): array
    {
        return [
            'nom' => $this->nom,
            'prix' => $this->prix,
            'quantite' => $this->quantite,
        ];
    }
}