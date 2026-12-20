<?php

namespace App\Http\Controllers\Api;

use App\DTOs\Produit\CreateProduitDTO;
use App\DTOs\Produit\UpdateProduitDTO;
use App\Http\Controllers\Controller;
use App\Http\Requests\Produit\StoreProduitRequest;
use App\Http\Requests\Produit\UpdateProduitRequest;
use App\Http\Resources\ProduitResource;
use App\Services\ProduitService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Response;

class ProduitController extends Controller
{
    public function __construct(
        private ProduitService $produitService
    ) {}

    public function index(): JsonResponse
    {
        $produits = $this->produitService->getAll();

        return ProduitResource::collection($produits)->response();
    }

    public function show(int $id): JsonResponse
    {
        $produit = $this->produitService->getById($id);

        return (new ProduitResource($produit))->response();
    }

    public function store(StoreProduitRequest $request): JsonResponse
    {
        $data = $request->validated();

        $dto = new CreateProduitDTO(
            nom: $data['nom'],
            prix: (float) $data['prix'],
            quantite: (int) $data['quantite'],
        );

        $produit = $this->produitService->create($dto);

        return (new ProduitResource($produit))
            ->response()
            ->setStatusCode(201);
    }

    public function update(
        UpdateProduitRequest $request,
        int $id
    ): JsonResponse {
        $data = $request->validated();

        $dto = new UpdateProduitDTO(
            nom: $data['nom'] ?? null,
            prix: isset($data['prix']) ? (float) $data['prix'] : null,
            quantite: isset($data['quantite'])
                ? (int) $data['quantite']
                : null,
        );

        $produit = $this->produitService->update($id, $dto);

        return (new ProduitResource($produit))->response();
    }

    public function destroy(int $id): Response
    {
        $this->produitService->delete($id);

        return response()->noContent();
    }
}