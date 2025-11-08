// components/Footer.js

const Footer = () => {
  return (
    <footer className="bg-[#5c4a3b] text-white mt-12 p-8 border-t border-[#7e6d5e]">
      <div className="container mx-auto text-center">
        {/* Konten Footer seperti yang terlihat di bagian bawah Contact/Shop */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm mb-6">
            {/* Isi dengan link navigasi, kontak info, dll */}
            <div className='font-bold'>Link Cepat</div>
            <div className='font-bold'>Informasi</div>
            <div className='font-bold'>Kontak</div>
            <div className='font-bold'>Media Sosial</div>
        </div>

        <div className="border-t pt-4 text-xs text-gray-300">
            &copy; {new Date().getFullYear()} Dharmayana. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;