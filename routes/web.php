<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\HomeController;

Route::get('/', [HomeController::class, "index"]);

Route::post  ('/', [HomeController::class, "upsert"]);
Route::patch('/{id}', [HomeController::class, "upsert"]);
Route::delete('/{id}', [HomeController::class, "upsert"]);
