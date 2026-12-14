<?php

namespace App\Http\Controllers;

use App\Models\Book;
use Dompdf\Dompdf;
use PhpOffice\PhpSpreadsheet\Cell\DataType;
use PhpOffice\PhpSpreadsheet\Spreadsheet;
use PhpOffice\PhpSpreadsheet\Writer\Xlsx;

class ReportController extends Controller
{
    private const COLUMNS = [
        'id' => 'ID', 'kode_buku' => 'Kode Buku', 'judul' => 'Judul', 'penulis' => 'Penulis',
        'kategori' => 'Kategori', 'tahun_terbit' => 'Tahun Terbit', 'penerbit' => 'Penerbit',
    ];

    public function excel()
    {
        $file = new Spreadsheet;
        $sheet = $file->getActiveSheet();
        $sheet->setTitle('Data Buku')->fromArray(array_values(self::COLUMNS));
        $sheet->getStyle('A1:G1')->getFont()->setBold(true);
        $sheet->freezePane('A2');
        foreach ([8, 18, 44, 28, 20, 16, 28] as $index => $width) {
            $sheet->getColumnDimensionByColumn($index + 1)->setWidth($width);
        }
        foreach (Book::orderBy('id')->cursor() as $index => $book) {
            foreach (array_keys(self::COLUMNS) as $position => $key) {
                $numeric = in_array($key, ['id', 'tahun_terbit'], true);
                $sheet->setCellValueExplicit([$position + 1, $index + 2], $book->$key,
                    $numeric ? DataType::TYPE_NUMERIC : DataType::TYPE_STRING);
            }
        }
        $sheet->getStyle('A1:G'.$sheet->getHighestRow())->getAlignment()->setWrapText(true);

        return response()->streamDownload(fn () => (new Xlsx($file))->save('php://output'),
            'data_buku.xlsx', ['Content-Type' => 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet']);
    }

    public function pdf()
    {
        $pdf = new Dompdf;
        $pdf->setPaper('A4', 'landscape');
        $pdf->loadHtml(view('report', [
            'columns' => self::COLUMNS, 'books' => Book::orderBy('id')->get(),
        ])->render(), 'UTF-8');
        $pdf->render();

        return response($pdf->output(), 200, [
            'Content-Type' => 'application/pdf',
            'Content-Disposition' => 'attachment; filename="laporan_data_buku.pdf"',
        ]);
    }
}
