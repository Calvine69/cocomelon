// pages/api/contact.js
export default async function handler(req, res) {
  if (req.method === 'POST') {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ message: 'Semua field wajib diisi.' });
    }

    console.log('📩 Pesan baru diterima:');
    console.log('Nama:', name);
    console.log('Email:', email);
    console.log('Pesan:', message);

    // Simulasi delay kirim pesan (misalnya email)
    await new Promise((resolve) => setTimeout(resolve, 1000));

    return res.status(200).json({ message: 'Pesan berhasil dikirim.' });
  }

  res.setHeader('Allow', ['POST']);
  res.status(405).end(`Metode ${req.method} tidak diizinkan.`);
}
