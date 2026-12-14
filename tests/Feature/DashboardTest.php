<?php

namespace Tests\Feature;

use App\Models\Book;
use Inertia\Testing\AssertableInertia;
use PhpOffice\PhpSpreadsheet\IOFactory;
use Tests\LibraryTestCase;

class DashboardTest extends LibraryTestCase
{
    private array $book = [
        'kode_buku' => 'BK001', 'judul' => '=Test', 'penulis' => 'Rina',
        'kategori' => 'Novel', 'tahun_terbit' => 2020, 'penerbit' => 'Pustaka',
    ];

    public function test_library_requires_login(): void
    {
        foreach (['/dashboard', '/books', '/books/create', '/export/pdf', '/export/excel'] as $url) {
            $this->get($url)->assertRedirect('/login');
        }
        $this->getJson('/data_json.php')->assertUnauthorized();
        $this->post('/books', $this->book)->assertRedirect('/login');
        $this->assertDatabaseCount('books', 0);
    }

    public function test_book_lifecycle_and_statistics(): void
    {
        $this->actingAs($this->admin);
        $this->getJson('/data_json.php')->assertExactJson([]);
        $this->post('/books', $this->book)->assertRedirect('/books');
        $this->post('/books', $this->book)->assertSessionHasErrors('kode_buku');
        $this->getJson('/data_json.php')->assertJsonCount(1)->assertJsonFragment($this->book);
        $id = Book::firstOrFail()->id;
        $this->put("/books/$id", ['tahun_terbit' => 0] + $this->book)->assertSessionHasErrors('tahun_terbit');
        $this->put("/books/$id", ['tahun_terbit' => 2025] + $this->book)->assertRedirect('/books');
        Book::create(['kode_buku' => 'BK002'] + $this->book);
        $this->get('/dashboard')->assertInertia(fn (AssertableInertia $page) => $page
            ->component('dashboard')->where('stats.total', 2)->where('stats.categories', 1)
            ->where('stats.authors', 1)->where('stats.latest', 2025));
        $this->delete("/books/$id")->assertRedirect('/books');
        $this->assertDatabaseMissing('books', ['id' => $id]);
    }

    public function test_downloads_and_literal_excel_values(): void
    {
        $this->actingAs($this->admin);
        Book::create($this->book);
        $pdf = $this->get('/export/pdf')->assertDownload('laporan_data_buku.pdf');
        $this->assertStringStartsWith('%PDF-', $pdf->getContent());
        $excel = $this->get('/export/excel')->assertDownload('data_buku.xlsx');
        $file = tmpfile();
        fwrite($file, $excel->streamedContent());
        $sheet = IOFactory::load(stream_get_meta_data($file)['uri'])->getActiveSheet();
        $this->assertSame('=Test', $sheet->getCell('C2')->getValue());
        $this->assertSame('s', $sheet->getCell('C2')->getDataType());
        fclose($file);
    }
}
