<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('PublicProducts');
});

Route::get('/product/{id}', function (int $id) {
    return Inertia::render('PublicProductDetails', ['id' => $id]);
});

Route::get('/login', function () {
    return Inertia::render('Login');
});

Route::get('/admin/products', function () {
    return Inertia::render('AdminProducts');
});

Route::get('/admin/products/create', function () {
    return Inertia::render('AdminProductForm');
});

Route::get('/admin/products/{id}/edit', function (int $id) {
    return Inertia::render('AdminProductForm', ['id' => $id]);
});
