// pages/admin.js
import { useSession } from "next-auth/react";

export default function AdminPage() {
  const { data: session } = useSession();

  if (!session) {
    return <p>Akses ditolak. Silakan login terlebih dahulu.</p>;
  }

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Selamat datang, {session.user.name}!</h1>
      <p>Ini halaman admin.</p>
    </div>
  );
}
