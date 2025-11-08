// pages/index.js
import dbConnect from '../lib/dbConnect';
import Program from '../models/Program'; 
import Layout from '../components/Layout/Layout'; 
import ProgramCard from '../components/Card/ProgramCard'; // Catatan: Anda perlu memperbarui ProgramCard agar tidak pakai Tailwind
import Image from 'next/image';

// --- Komponen Lokal (Menggunakan Inline Style atau Class Global) ---

const HeroSection = () => (
    <div 
        className="relative flex items-center justify-center text-white" 
        style={{
            height: '60vh',
            backgroundImage: 'url(/images/hero-landing.jpg)', 
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            position: 'relative'
        }}
    >
        {/* Overlay gelap agar teks terbaca */}
        <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(0, 0, 0, 0.4)' }}></div>
        <h1 style={{ fontSize: '3rem', fontWeight: '800', padding: '1rem', zIndex: 10 }}>Welcome to Dharmayana</h1>
    </div>
);

const SectionHeading = ({ children }) => (
    <h2 
        className="text-primary" 
        style={{ fontSize: '2rem', fontWeight: '700', textAlign: 'center', margin: '2.5rem 0' }}
    >
        {children}
    </h2>
);
// ------------------------------------

export default function HomePage({ programs }) {
  return (
    <Layout title="Home - Dharmayana">
      <HeroSection />

      <div className="container" style={{ padding: '1.5rem 1rem' }}>
        
        {/* Section: Program Kerja */}
        <SectionHeading>Program Kerja</SectionHeading>
        {/* Menggunakan grid dasar dengan display: flex atau grid (perlu CSS tambahan jika tidak pakai Tailwind) */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          {programs.length > 0 ? (
            programs.map((program) => (
              // CATATAN: PROGRAMCARD HARUS DIPERBARUI AGAR TIDAK MENGGUNAKAN TAILWIND CLASS
              <ProgramCard
                key={program._id}
                title={program.title}
                description={program.description}
                image={program.image}
                date={program.date}
              />
            ))
          ) : (
             <p style={{ gridColumn: '1 / -1', textAlign: 'center', color: '#6b7280' }}>
                Tidak ada data Program Kerja yang ditemukan di database.
             </p>
          )}
        </div>
        
        {/* Section: Keluarga Mahasiswa Buddhis (Statis) */}
        <SectionHeading>Keluarga Mahasiswa Buddhis</SectionHeading>
        <div style={{ maxWidth: '48rem', margin: '0 auto 2.5rem auto', textAlign: 'center' }}>
            <p style={{ color: '#4b5563', marginBottom: '1rem' }}>
                "What You Think, You Become." Kami adalah wadah bagi mahasiswa Buddhis untuk belajar, berkembang, dan mengabdi.
            </p>
            <button className="btn-primary" style={{ padding: '0.75rem 2rem', fontSize: '1rem' }}>
                Lihat Struktur Organisasi
            </button>
        </div>
        
        {/* Bagian Section Heading Lainnya (Statis) */}
        <SectionHeading>Kegiatan dan Dokumentasi</SectionHeading>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem', marginBottom: '2.5rem' }}>
            <div style={{ backgroundColor: '#e5e7eb', height: '12rem', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '0.25rem' }}>Gambar 1</div>
            <div style={{ backgroundColor: '#e5e7eb', height: '12rem', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '0.25rem' }}>Gambar 2</div>
            <div style={{ backgroundColor: '#e5e7eb', height: '12rem', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '0.25rem' }}>Gambar 3</div>
            <div style={{ backgroundColor: '#e5e7eb', height: '12rem', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '0.25rem' }}>Gambar 4</div>
        </div>
        
      </div>
    </Layout>
  );
}

// Fungsi Next.js untuk mengambil data dari MongoDB
export async function getStaticProps() {
  try {
    await dbConnect();
    
    const result = await Program.find({}).limit(6);
    
    // Serialisasi data Mongoose
    const programs = result.map((doc) => {
      const program = doc.toObject();
      program._id = program._id.toString(); 
      program.date = program.date ? program.date.toISOString() : null; 
      return program;
    });

    return {
      props: { programs },
      revalidate: 60,
    };
  } catch (error) {
    console.error("Error fetching programs in getStaticProps:", error);
    return { props: { programs: [] } }; 
  }
}