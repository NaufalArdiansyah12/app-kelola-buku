<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Book extends Model
{
    public $timestamps = false;

    protected $fillable = ['kode_buku', 'judul', 'penulis', 'kategori', 'tahun_terbit', 'penerbit'];
}
