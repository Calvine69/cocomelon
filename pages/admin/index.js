import { useSession, signOut } from 'next-auth/react';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';

export default function AdminDashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [programs, setPrograms] = useState([]);

  useEffect(() => {
    if (status === 'unauthenticated') router.push('/login');
  }, [status]);

  useEffect(() => {
    if (status === 'authenticated') {
      fetch('/api/program')
        .then((res) => res.json())
        .then(setPrograms);
    }
  }, [status]);

  if (status === 'loading') return <p>Loading...</p>;

  return (
    <div style={{ padding: '2rem' }}>
      <h1>Dashboard Admin</h1>
      <p>Selamat datang, {session?.user?.name}</p>

      <button onClick={() => signOut({ callbackUrl: '/' })}>
        Logout
      </button>

      <h2 style={{ marginTop: '2rem' }}>Program Kerja</h2>
      <button onClick={() => router.push('/admin/program')}>
        Tambah Program
      </button>

      <ul>
        {programs.map((p) => (
          <li key={p._id}>{p.title}</li>
        ))}
      </ul>
    </div>
  );
}
