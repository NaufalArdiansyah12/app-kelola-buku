import Library, { Book, Cover, SearchBox } from '@/layouts/library';
import { Link } from '@inertiajs/react';
import { ArrowUpRight, BookOpen, CalendarDays, Layers, PenLine } from 'lucide-react';

type Props = {
    stats: { total: number; categories: number; authors: number; latest: number | null };
    recent: Book[];
    categories: { kategori: string; total: number }[];
};
export default function Dashboard({ stats, recent, categories }: Props) {
    return (
        <Library title="Dashboard">
            <div className="tools">
                <SearchBox />
                <button className="primary" onClick={() => window.dispatchEvent(new CustomEvent('book:create'))}>
                    + Tambah Buku
                </button>
            </div>
            <section className="metrics">
                {[
                    { label: 'Total buku', value: stats.total, icon: BookOpen },
                    { label: 'Kategori', value: stats.categories, icon: Layers },
                    { label: 'Penulis', value: stats.authors, icon: PenLine },
                    { label: 'Terbit terbaru', value: stats.latest ?? '—', icon: CalendarDays },
                ].map(({ label, value, icon: Icon }) => (
                    <div key={label}>
                        <Icon size={21} />
                        <span>{label}</span>
                        <strong>{value}</strong>
                    </div>
                ))}
            </section>
            <section>
                <div className="section-bar">
                    <h2>Baru ditambahkan</h2>
                    <Link href={route('books.index')}>
                        Lihat semua <ArrowUpRight size={16} />
                    </Link>
                </div>
                <div className="shelf">
                    {recent.map((book) => (
                        <Link href={route('books.show', book.id)} key={book.id} aria-label={'Detail ' + book.judul}>
                            <Cover book={book} />
                            <b>{book.judul}</b>
                            <span>{book.penulis}</span>
                        </Link>
                    ))}
                </div>
                {!recent.length && <p>Belum ada buku dalam koleksi.</p>}
            </section>
            {categories.length > 0 && (
                <section>
                    <h2>Kategori buku</h2>
                    <div className="categories">
                        {categories.map((item) => (
                            <Link key={item.kategori} href={route('books.index', { category: item.kategori })}>
                                {item.kategori}
                                <b>{item.total}</b>
                            </Link>
                        ))}
                    </div>
                </section>
            )}
        </Library>
    );
}
