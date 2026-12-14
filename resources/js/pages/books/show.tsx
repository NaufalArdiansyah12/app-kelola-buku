import Library, { Book, Cover } from '@/layouts/library';
import { Link } from '@inertiajs/react';
import { ArrowLeft, Pencil } from 'lucide-react';

export default function Show({ book }: { book: Book }) {
    return (
        <Library title="Detail Buku">
            <Link className="back-link" href={route('dashboard')}>
                <ArrowLeft size={18} /> Kembali ke dashboard
            </Link>
            <section className="book-detail">
                <div className="detail-cover">
                    <Cover book={book} />
                </div>
                <div className="detail-content">
                    <span className="detail-category">{book.kategori}</span>
                    <h2>{book.judul}</h2>
                    <p className="detail-author">{book.penulis}</p>
                    <button className="primary" onClick={() => window.dispatchEvent(new CustomEvent('book:edit', { detail: book }))}>
                        <Pencil size={18} /> Edit buku
                    </button>
                    <h3>Informasi buku</h3>
                    <dl>
                        {[
                            ['Kode buku', book.kode_buku],
                            ['Kategori', book.kategori],
                            ['Tahun terbit', book.tahun_terbit],
                            ['Penerbit', book.penerbit],
                        ].map(([label, value]) => (
                            <div key={label}>
                                <dt>{label}</dt>
                                <dd>{value}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </section>
        </Library>
    );
}
