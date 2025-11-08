// models/Program.js
import mongoose from 'mongoose';

/*
 * Skema Mongoose untuk entitas Program Kerja atau Event (seperti di Landing Page dan Shop)
 */
const ProgramSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Harap berikan Judul Program.'],
    maxlength: [100, 'Judul tidak boleh lebih dari 100 karakter'],
  },
  slug: {
    type: String,
    // Slug dapat digunakan untuk membuat URL yang ramah SEO, cth: /program/dharmayana-adventure
    required: false, 
    unique: false, // uniqueness bisa di-handle di level aplikasi jika diperlukan
  },
  description: {
    type: String,
    required: [true, 'Harap berikan Deskripsi Program.'],
  },
  image: {
    type: String, // Menyimpan URL atau path gambar (misalnya: /images/program-1.jpg)
    required: true,
  },
  date: {
    type: Date,
    default: Date.now,
  },
  category: {
    type: String, // Contoh: 'Program Kerja', 'Event Shop', 'Sosial'
    enum: ['Program Kerja', 'Event Shop', 'Sosial', 'Internal'],
    default: 'Program Kerja',
  }
}, { 
    timestamps: true // Menambahkan field createdAt dan updatedAt secara otomatis
});

// Penting: Kita harus memeriksa apakah model sudah terdaftar 
// untuk menghindari error 'OverwriteModelError' di Next.js saat terjadi hot reload.
export default mongoose.models.Program || mongoose.model('Program', ProgramSchema);