// components/Layout.js
import Head from 'next/head';
import Navbar from './Navbar'; // Pastikan Anda membuat komponen Navbar ini
import Footer from './Footer'; // Pastikan Anda membuat komponen Footer ini

const Layout = ({ children, title = "Dharmayana - Komunitas Buddhis" }) => {
  return (
    <>
      <Head>
        {/* Mengatur judul halaman untuk SEO dan Tab Browser */}
        <title>{title}</title>
        <meta charSet="utf-8" />
        <meta name="viewport" content="initial-scale=1.0, width=device-width" />
        {/* Anda bisa menambahkan link ke stylesheet atau favicon di sini */}
        {/* <link rel="icon" href="/favicon.ico" /> */}
      </Head>

      <div className="flex flex-col min-h-screen">
        {/* 1. Header/Navbar */}
        {/* Ini adalah bagian navigasi utama: "Landing page", "Article", "Shop" */}
        <header>
          <Navbar /> 
        </header>

        {/* 2. Main Content Area */}
        {/* Prop 'children' akan menampung konten unik dari setiap halaman (index.js, contact.js, dll) */}
        <main className="flex-grow">
          {children}
        </main>

        {/* 3. Footer */}
        {/* Bagian footer (informasi hak cipta, link cepat, dll) */}
        <footer>
          <Footer />
        </footer>
      </div>
    </>
  );
};

export default Layout;