import Library, { Book, SearchBox } from '@/layouts/library';
import { router } from '@inertiajs/react';
import { Pencil, Trash2 } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

export default function Index({ query, category }: { query: string; category: string }) {
    const [books, setBooks] = useState<Book[]>([]);
    const [filter, setFilter] = useState(category);
    const [search, setSearch] = useState(query);
    const [status, setStatus] = useState('loading');
    const [refresh, setRefresh] = useState(0);
    const [busy, setBusy] = useState(false);
    const [deleting, setDeleting] = useState<Book | null>(null);
    useEffect(() => {
        const refreshBooks = () => setRefresh((n) => n + 1);
        window.addEventListener('book:saved', refreshBooks);
        return () => window.removeEventListener('book:saved', refreshBooks);
    }, []);
    useEffect(() => {
        const controller = new AbortController();
        setStatus('loading');
        fetch(route('books.data'), { signal: controller.signal, headers: { Accept: 'application/json' } })
            .then((response) => {
                if (response.status === 401) {
                    window.location.assign(route('login'));
                    return;
                }
                if (!response.ok) throw new Error();
                return response.json();
            })
            .then((data) => {
                if (Array.isArray(data)) {
                    setBooks(data);
                    setStatus('ready');
                }
            })
            .catch(() => {
                if (!controller.signal.aborted) setStatus('error');
            });
        return () => controller.abort();
    }, [refresh]);
    function remove(book: Book) {
        setBusy(true);
        router.delete(route('books.destroy', book.id), {
            preserveScroll: true,
            onSuccess: () => {
                if (filter && !books.some((b) => b.id !== book.id && b.kategori === filter)) setFilter('');
                setDeleting(null);
                setRefresh((n) => n + 1);
            },
            onFinish: () => setBusy(false),
        });
    }
    const results = books.filter(
        (book) =>
            (!filter || book.kategori === filter) &&
            [book.judul, book.penulis, book.kode_buku].some((value) => value.toLowerCase().includes(search.trim().toLowerCase())),
    );
    return (
        <Library title="Data Buku">
            <div className="tools">
                <SearchBox value={search} onChange={setSearch} />
                <select aria-label="Kategori" value={filter} onChange={(e) => setFilter(e.target.value)}>
                    <option value="">Semua kategori</option>
                    {[...new Set(books.map((b) => b.kategori))].sort().map((name) => (
                        <option key={name}>{name}</option>
                    ))}
                </select>
                <button className="primary" onClick={() => window.dispatchEvent(new CustomEvent('book:create'))}>
                    + Tambah Buku
                </button>
            </div>
            <section className="paper">
                {status === 'loading' ? (
                    <p role="status">Memuat buku…</p>
                ) : status === 'error' ? (
                    <p role="alert">
                        Data gagal dimuat. <button onClick={() => setRefresh((n) => n + 1)}>Coba lagi</button>
                    </p>
                ) : (
                    <>
                        <div className="section-bar">
                            <h2>Koleksi buku</h2>
                            <span>{results.length} buku</span>
                        </div>
                        {results.length ? (
                            <div className="table-wrap" tabIndex={0} aria-label="Daftar buku" role="region">
                                <table>
                                    <thead>
                                        <tr>
                                            {['ID', 'Kode', 'Judul', 'Penulis', 'Kategori', 'Tahun', 'Penerbit', 'Aksi'].map((label) => (
                                                <th key={label}>{label}</th>
                                            ))}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {results.map((book) => (
                                            <tr key={book.id}>
                                                <td>{book.id}</td>
                                                <td>{book.kode_buku}</td>
                                                <td>
                                                    <strong>{book.judul}</strong>
                                                </td>
                                                <td>{book.penulis}</td>
                                                <td>{book.kategori}</td>
                                                <td>{book.tahun_terbit}</td>
                                                <td>{book.penerbit}</td>
                                                <td>
                                                    <div className="actions">
                                                        <button
                                                            className="icon"
                                                            onClick={() => window.dispatchEvent(new CustomEvent('book:edit', { detail: book }))}
                                                            aria-label={'Edit ' + book.judul}
                                                            title="Edit"
                                                        >
                                                            <Pencil />
                                                        </button>
                                                        <button
                                                            className="icon"
                                                            disabled={busy}
                                                            aria-label={'Hapus ' + book.judul}
                                                            title="Hapus"
                                                            onClick={() => setDeleting(book)}
                                                        >
                                                            <Trash2 />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        ) : (
                            <p>{books.length ? 'Tidak ada buku yang cocok.' : 'Belum ada buku dalam koleksi.'}</p>
                        )}
                    </>
                )}
            </section>
            {deleting && <DeleteDialog book={deleting} busy={busy} close={() => setDeleting(null)} confirm={() => remove(deleting)} />}
        </Library>
    );
}

function DeleteDialog({ book, busy, close, confirm }: { book: Book; busy: boolean; close: () => void; confirm: () => void }) {
    const ref = useRef<HTMLDialogElement>(null);
    useEffect(() => {
        ref.current?.showModal();
    }, []);
    return (
        <dialog
            ref={ref}
            className="book-dialog"
            onCancel={(e) => {
                e.preventDefault();
                if (!busy) close();
            }}
        >
            <h2>Hapus buku?</h2>
            <p>
                Apakah Anda yakin ingin menghapus <strong>{book.judul}</strong>?
            </p>
            <footer>
                <button type="button" disabled={busy} onClick={close}>
                    Batal
                </button>
                <button className="primary" disabled={busy} onClick={confirm}>
                    {busy ? 'Menghapus…' : 'Hapus buku'}
                </button>
            </footer>
        </dialog>
    );
}
