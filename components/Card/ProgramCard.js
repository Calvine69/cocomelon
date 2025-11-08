// components/ProgramCard.js
import Image from 'next/image';

const ProgramCard = ({ title, description, image, date }) => {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden border border-gray-200">
      <div className="relative h-48 w-full">
        {/* Menggunakan next/image untuk optimasi */}
        <Image 
          src={image} 
          alt={title} 
          layout="fill" 
          objectFit="cover" 
          className="hover:scale-105 transition duration-500 ease-in-out"
        />
      </div>
      <div className="p-4">
        <h3 className="text-xl font-bold text-gray-800 mb-2">{title}</h3>
        <p className="text-sm text-gray-500 mb-3">{new Date(date).toLocaleDateString('id-ID')}</p>
        <p className="text-gray-600 line-clamp-3">{description}</p>
        <button className="mt-4 text-sm font-semibold text-white bg-amber-700 py-2 px-4 rounded hover:bg-amber-800 transition">
          Lihat Detail
        </button>
      </div>
    </div>
  );
};

export default ProgramCard;