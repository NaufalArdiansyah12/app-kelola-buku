import { Brand } from '@/layouts/library';
import { Head, useForm } from '@inertiajs/react';
import { ArrowRight, Eye, EyeOff, LockKeyhole, UserRound } from 'lucide-react';
import { useState } from 'react';

export default function Login() {
    const form = useForm({ username: '', password: '' });
    const [visible, setVisible] = useState(false);
    return (
        <main className="login">
            <Head title="Masuk" />
            <div className="login-panel">
                <Brand />
                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        form.post(route('login'), { onFinish: () => form.reset('password') });
                    }}
                >
                    <h1>Selamat datang</h1>
                    <p>Masuk untuk mengelola koleksi perpustakaan.</p>
                    <label htmlFor="username">Nama pengguna</label>
                    <div className="entry">
                        <UserRound />
                        <input
                            id="username"
                            required
                            maxLength={50}
                            autoComplete="username"
                            placeholder="Masukkan nama pengguna"
                            value={form.data.username}
                            onChange={(e) => form.setData('username', e.target.value)}
                        />
                    </div>
                    <label htmlFor="password">Kata sandi</label>
                    <div className="entry">
                        <LockKeyhole />
                        <input
                            id="password"
                            type={visible ? 'text' : 'password'}
                            required
                            autoComplete="current-password"
                            placeholder="Masukkan kata sandi"
                            value={form.data.password}
                            onChange={(e) => form.setData('password', e.target.value)}
                        />
                        <button
                            type="button"
                            className="icon"
                            aria-label={visible ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
                            onClick={() => setVisible(!visible)}
                        >
                            {visible ? <EyeOff /> : <Eye />}
                        </button>
                    </div>
                    {Object.values(form.errors).map((message) => (
                        <p key={message} role="alert">
                            {message}
                        </p>
                    ))}
                    <button className="primary" disabled={form.processing}>
                        {form.processing ? 'Memeriksa…' : 'Masuk'}
                        <ArrowRight size={19} />
                    </button>
                </form>
            </div>
            <img src="/library.webp" alt="" />
        </main>
    );
}
