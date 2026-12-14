<?php

use App\Http\Controllers\BookController;
use App\Http\Controllers\ReportController;
use Illuminate\Support\Facades\Route;

Route::get('/', fn () => redirect()->route(auth()->check() ? 'dashboard' : 'login'))->name('home');
Route::middleware('auth')->group(function () {
    Route::get('dashboard', [BookController::class, 'dashboard'])->name('dashboard');
    Route::get('data_json.php', [BookController::class, 'data'])->name('books.data');
    Route::resource('books', BookController::class);
    Route::get('export/excel', [ReportController::class, 'excel'])->name('excel');
    Route::get('export/pdf', [ReportController::class, 'pdf'])->name('pdf');
});

require __DIR__.'/auth.php';
