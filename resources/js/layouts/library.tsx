import { BookForm } from '@/pages/books/form';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { BookOpen, BookPlus, FileSpreadsheet, FileText, LayoutDashboard, LibraryBig, LogOut, Menu, Search, X } from 'lucide-react';
import { ReactNode, useEffect, useRef, useState } from 'react';

export type Book = {
    id: number;
    kode_buku: string;
    judul: string;
    penulis: string;
    kategori: string;
    tahun_terbit: number;
    penerbit: string;
};

export function Brand() {
    return (
        <div className="brand">
            <BookOpen size={29} strokeWidth={2.3} />
            Pustaka
        </div>
    );
}

export function Cover({ book }: { book: Book }) {
    return (
        <span className={'cover art' + (book.id % 6)} aria-hidden="true">
            <strong>{book.judul}</strong>
            <span>{book.penulis}</span>
            <i />
        </span>
    );
}

export function SearchBox({ value, onChange }: { value?: string; onChange?: (q: string) => void }) {
    return (
        <form className="searchbox" action={route('books.index')} onSubmit={onChange ? (event) => event.preventDefault() : undefined}>
            <Search size={19} />
            <input
                type="search"
                name="q"
                aria-label="Cari buku"
                placeholder="Cari judul, penulis, atau kode buku"
                value={value}
                onChange={(e) => onChange?.(e.target.value)}
            />
        </form>
    );
}

export default function Library({ title, children }: { title: string; children: ReactNode }) {
    const [open, setOpen] = useState(false);
    const [modal, setModal] = useState<{ book?: Book } | null>(null);
    const dialog = useRef<HTMLDialogElement>(null);
    useEffect(() => {
        const create = () => {
            setOpen(false);
            setModal({});
        };
        const edit = (event: Event) => setModal({ book: (event as CustomEvent<Book>).detail });
        window.addEventListener('book:create', create);
        window.addEventListener('book:edit', edit);
        return () => {
            window.removeEventListener('book:create', create);
            window.removeEventListener('book:edit', edit);
        };
    }, []);
    useEffect(() => {
        if (modal) dialog.current?.showModal();
    }, [modal]);
    const { username, notice } = usePage().props;
    return (
        <div
            className="library"
            onKeyDown={(e) => {
                if (e.key === 'Escape') setOpen(false);
            }}
        >
            <Head title={title} />
            <aside>
                <Brand />
                <button className="toggle icon" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
                    {open ? <X /> : <Menu />}
                </button>
                <nav className={open ? 'expanded' : ''}>
                    <small>Menu utama</small>
                    {[
                        { name: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
                        { name: 'books.index', label: 'Data Buku', icon: LibraryBig },
                    ].map(({ name, label, icon: Icon }) => (
                        <Link key={name} href={route(name)} aria-current={route().current(name) ? 'page' : undefined}>
                            <Icon />
                            {label}
                        </Link>
                    ))}
                    <button type="button" onClick={() => setModal({})}>
                        <BookPlus />
                        Tambah Buku
                    </button>
                    <small>Laporan</small>
                    <a href={route('excel')}>
                        <FileSpreadsheet />
                        Ekspor Excel
                    </a>
                    <a href={route('pdf')}>
                        <FileText />
                        Ekspor PDF
                    </a>
                    <button onClick={() => router.post(route('logout'))}>
                        <LogOut />
                        Keluar
                    </button>
                </nav>
            </aside>
            <main>
                <header>
                    <h1>{title}</h1>
                    <div className="account">
                        <b>{String(username).slice(0, 1).toUpperCase()}</b>
                        <span>{String(username)}</span>
                    </div>
                </header>
                {notice ? (
                    <p className="notice" role="status">
                        {String(notice)}
                    </p>
                ) : null}
                {children}
            </main>
            {modal && (
                <dialog
                    ref={dialog}
                    className="book-dialog form-dialog"
                    onCancel={(event) => {
                        event.preventDefault();
                        setModal(null);
                    }}
                >
                    <div className="section-bar">
                        <h2>{modal.book ? 'Edit Buku' : 'Tambah Buku'}</h2>
                        <button type="button" className="icon" aria-label="Tutup" onClick={() => setModal(null)}>
                            <X />
                        </button>
                    </div>
                    <BookForm book={modal.book} close={() => setModal(null)} />
                </dialog>
            )}
        </div>
    );
}
