<?php

namespace Tests;

use App\Models\Admin;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;

abstract class LibraryTestCase extends TestCase
{
    use RefreshDatabase;

    protected Admin $admin;

    protected function setUp(): void
    {
        parent::setUp();
        config(['inertia.testing.page_paths' => [resource_path('js/pages')]]);
        DB::statement('CREATE TABLE admins (id INTEGER PRIMARY KEY, username TEXT UNIQUE, password TEXT)');
        DB::statement('CREATE TABLE books (id INTEGER PRIMARY KEY, kode_buku TEXT UNIQUE, judul TEXT,
            penulis TEXT, kategori TEXT, tahun_terbit INTEGER, penerbit TEXT)');
        $this->admin = Admin::forceCreate(['username' => 'tester', 'password' => Hash::make('test-password')]);
    }
}
