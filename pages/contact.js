// pages/contact.js
import Layout from '../components/Layout/Layout';
import ContactForm from '../components/ContactForm';
import Image from 'next/image';

const ContactPage = () => {
  return (
    <Layout title="Contact - Dharmayana">
      <div className="container mx-auto p-6">
        <h1 className="page-title">Contact</h1>

        <div className="contact-wrapper">
          {/* Bagian Gambar */}
          <div className="contact-image">
            <Image
              src="/images/contact-group.jpg"
              alt="Tim Dharmayana"
              layout="fill"
              objectFit="cover"
            />
          </div>

          {/* Grid Dua Kolom */}
          <div className="contact-grid">
            {/* Form */}
            <ContactForm />

            {/* Informasi */}
            <div className="contact-info">
              <h3>Contact Info</h3>
              <p>Alamat: Jl. Sudirman No. 45, Jakarta Selatan</p>
              <p>Email: sekretariat@dharmayana.org</p>
              <p>Telepon: +62 812-XXXX-XXXX</p>

              <div className="contact-map">
                <p>Peta Lokasi Sekretariat</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ContactPage;
