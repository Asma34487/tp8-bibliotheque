<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

Route::get('/bonjour', function () {
    return response()->json([
        'message' => 'Bonjour depuis notre API Laravel',
    ]);
});

require __DIR__ . '/api/produits.php';
require __DIR__ . '/api/livres.php';