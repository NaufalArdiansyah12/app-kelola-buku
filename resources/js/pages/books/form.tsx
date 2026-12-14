import Library, { Book, Cover } from '@/layouts/library';
import { Link, useForm } from '@inertiajs/react';

const fields = [
    ['kode_buku', 'Kode buku', 20],
    ['judul', 'Judul', 150],
    ['penulis', 'Penulis', 100],
    ['kategori', 'Kategori', 50],
    ['tahun_terbit', 'Tahun terbit', 4],
    ['penerbit', 'Penerbit', 100],
] as const;
export function BookForm({ book, close }: { book?: Book; close?: () => void }) {
    const form = useForm({
        kode_buku: book?.kode_buku ?? '',
        judul: book?.judul ?? '',
        penulis: book?.penulis ?? '',
        kategori: book?.kategori ?? '',
        tahun_terbit: book?.tahun_terbit.toString() ?? '',
        penerbit: book?.penerbit ?? '',
    });
    return (
        <>
            <section className="paper editor">
                <div className="preview">
                    <Cover
                        book={{
                            ...form.data,
                            id: book?.id ?? 0,
                            judul: form.data.judul || 'Judul buku',
                            penulis: form.data.penulis || 'Nama penulis',
                            tahun_terbit: Number(form.data.tahun_terbit),
                        }}
                    />
                </div>
                <form
                    onSubmit={(event) => {
                        event.preventDefault();
                        const options = close
                            ? {
                                  headers: { 'X-Book-Modal': '1' },
                                  preserveScroll: true,
                                  onSuccess: () => {
                                      close();
                                      window.dispatchEvent(new Event('book:saved'));
                                  },
                              }
                            : {};
                        if (book) form.put(route('books.update', book.id), options);
                        else form.post(route('books.store'), options);
                    }}
                >
                    {fields.map(([key, label, max]) => (
                        <div key={key}>
                            <label htmlFor={key}>{label}</label>
                            <input
                                id={key}
                                required
                                maxLength={max}
                                inputMode={key === 'tahun_terbit' ? 'numeric' : 'text'}
                                value={form.data[key]}
                                aria-invalid={!!form.errors[key]}
                                aria-describedby={form.errors[key] ? key + '-error' : undefined}
                                onChange={(event) => form.setData(key, event.target.value)}
                            />
                            {form.errors[key] && (
                                <span id={key + '-error'} role="alert">
                                    {form.errors[key]}
                                </span>
                            )}
                        </div>
                    ))}
                    <footer>
                        {close ? (
                            <button type="button" onClick={close}>
                                Batal
                            </button>
                        ) : (
                            <Link href={route('books.index')}>Batal</Link>
                        )}
                        <button className="primary" disabled={form.processing}>
                            {form.processing ? 'Menyimpan…' : 'Simpan'}
                        </button>
                    </footer>
                </form>
            </section>
        </>
    );
}

export default function Form({ book }: { book?: Book }) {
    return (
        <Library title={book ? 'Edit Buku' : 'Tambah Buku'}>
            <BookForm book={book} />
        </Library>
    );
}
