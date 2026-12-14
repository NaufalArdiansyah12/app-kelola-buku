<!DOCTYPE html>
<html lang="id">
<meta charset="utf-8">
<style>
body {font: 10pt "DejaVu Sans"; color: #193934}
h1 {font-size: 16pt}
table {width: 100%; border-collapse: collapse; table-layout: fixed}
td, th {padding: 6pt; text-align: left; border: 1px solid #ccc; overflow-wrap: anywhere; word-wrap: break-word}
th {background: #e9e7d8}
</style>
<h1>LAPORAN DATA BUKU PERPUSTAKAAN</h1>
<table>
<thead><tr>
@foreach($columns as $key => $label)
<th style="width: {{ ['id'=>5,'kode_buku'=>11,'judul'=>25,'penulis'=>17,'kategori'=>13,'tahun_terbit'=>10,'penerbit'=>19][$key] }}%">{{ $label }}</th>
@endforeach
</tr></thead>
<tbody>
@foreach($books as $book)
<tr>@foreach($columns as $key => $label)<td>{{ $book->$key }}</td>@endforeach</tr>
@endforeach
</tbody></table>
</html>
