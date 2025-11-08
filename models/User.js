// models/User.js
import mongoose from 'mongoose';
import * as bcrypt from 'bcryptjs';

/*
 * Skema Mongoose untuk entitas User. Digunakan oleh NextAuth Credentials Provider.
 */
const UserSchema = new mongoose.Schema({
  // Username yang digunakan untuk login (Wajib unik)
  username: {
    type: String,
    required: true,
    unique: true,
  },
  // Password akan disimpan dalam bentuk hash
  password: {
    type: String,
    required: true,
  },
  // Role untuk otorisasi (admin atau user biasa)
  role: {
    type: String,
    enum: ['user', 'admin'],
    default: 'user',
  },
  // Field-field lain yang dibutuhkan oleh NextAuth
  email: {
    type: String,
    // Note: Anda bisa menambahkan unique: true jika Anda berencana menggunakannya
  },
  emailVerified: {
    type: Date,
    default: null,
  }
}, { 
    timestamps: true // Menambahkan field createdAt dan updatedAt
});

// --- Middleware: Hashing Password ---
// Fungsi ini dijalankan tepat sebelum dokumen disimpan ke database.
UserSchema.pre('save', async function (next) {
  // Hanya jalankan fungsi ini jika password telah diubah (atau baru dibuat)
  if (!this.isModified('password')) return next();
  
  // Hash password
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Penting: Memastikan model tidak dibuat ulang saat terjadi hot reload di Next.js
export default mongoose.models.User || mongoose.model('User', UserSchema);