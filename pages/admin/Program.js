import { useSession } from 'next-auth/react';
import { useRouter } from 'next/router';
import { useState, useEffect } from 'react';

export default function AddProgram() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [form, setForm] = useState({ title: '', description: '', image: '', date: '' });

  useEffect(() => {
    if (status === "unauthenticated") router.push('/login');
  }, [status, router]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch('/api/program', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });

    if (res.ok) {
      alert('Program berhasil ditambahkan!');
      router.push('/admin');
    }
  };

  return (
    <div style={{ maxWidth: '600px', margin: '2rem auto' }}>
      <h2>Tambah Program Kerja</h2>
      <form onSubmit={handleSubmit}>
        <input placeholder="Judul" onChange={(e) => setForm({ ...form, title: e.target.value })} required />
        <textarea placeholder="Deskripsi" onChange={(e) => setForm({ ...form, description: e.target.value })} required />
        <input placeholder="URL Gambar" onChange={(e) => setForm({ ...form, image: e.target.value })} />
        <input type="date" onChange={(e) => setForm({ ...form, date: e.target.value })} />
        <button type="submit">Simpan</button>
      </form>
    </div>
  );
}
    