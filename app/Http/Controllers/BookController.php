<?php

namespace App\Http\Controllers;

use App\Models\Book;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class BookController extends Controller
{
    public function dashboard()
    {
        return Inertia::render('dashboard', [
            'stats' => Book::selectRaw('COUNT(*) AS total, COUNT(DISTINCT kategori) AS categories,
                COUNT(DISTINCT penulis) AS authors, MAX(tahun_terbit) AS latest')->first(),
            'recent' => Book::orderByDesc('id')->limit(5)->get(),
            'categories' => Book::selectRaw('kategori, COUNT(*) AS total')->groupBy('kategori')
                ->orderByDesc('total')->orderBy('kategori')->get(),
        ]);
    }

    public function data()
    {
        return response()->json(Book::orderByDesc('id')->get())->header('Cache-Control', 'private, no-store');
    }

    public function index(Request $request)
    {
        return Inertia::render('books/index', [
            'category' => $request->string('category')->toString(),
            'query' => $request->string('q')->toString(),
        ]);
    }

    public function show(Book $book)
    {
        return Inertia::render('books/show', ['book' => $book]);
    }

    public function create()
    {
        return Inertia::render('books/form');
    }

    public function edit(Book $book)
    {
        return Inertia::render('books/form', ['book' => $book]);
    }

    public function store(Request $request)
    {
        return $this->save($request, new Book);
    }

    public function update(Request $request, Book $book)
    {
        return $this->save($request, $book);
    }

    private function save(Request $request, Book $book)
    {
        $data = $request->validate([
            'kode_buku' => ['required', 'string', 'max:20', Rule::unique('books')->ignore($book)],
            'judul' => 'required|string|max:150',
            'penulis' => 'required|string|max:100',
            'kategori' => 'required|string|max:50',
            'tahun_terbit' => 'required|integer|between:1901,2155',
            'penerbit' => 'required|string|max:100',
        ], [
            'required' => ':attribute wajib diisi.',
            'unique' => 'Kode buku sudah digunakan.',
            'max' => 'Maksimal :max karakter.',
            'between' => 'Gunakan tahun antara 1901 dan 2155.',
            'integer' => 'Masukkan tahun yang valid.',
        ]);
        $notice = $book->exists ? 'Perubahan buku disimpan.' : 'Buku berhasil ditambahkan.';
        $book->fill($data)->save();

        return ($request->header('X-Book-Modal') ? back() : to_route('books.index'))->with('notice', $notice);
    }

    public function destroy(Book $book)
    {
        $book->delete();

        return to_route('books.index')->with('notice', 'Buku berhasil dihapus.');
    }
}
