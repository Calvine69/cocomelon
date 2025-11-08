// components/ContactForm.js
import { useState } from 'react';

const ContactForm = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState(''); // '', 'loading', 'success', 'error'

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' }); // Reset form
      } else {
        setStatus(`error: ${data.message || 'Gagal mengirim pesan.'}`);
      }
    } catch (error) {
      setStatus('error: Gagal terhubung ke server.');
    }
  };

  return (
    <div className="contact-form-card">
      <h3 className="form-title">Kirim Pesan</h3>

      <form onSubmit={handleSubmit} className="form-container">
        {/* Input Nama */}
        <div>
          <label className="form-label">Nama</label>
          <input
            type="text"
            name="name"
            placeholder="Masukkan nama Anda"
            value={formData.name}
            onChange={handleChange}
            required
            className="form-input"
          />
        </div>

        {/* Input Email */}
        <div>
          <label className="form-label">Email</label>
          <input
            type="email"
            name="email"
            placeholder="Masukkan email Anda"
            value={formData.email}
            onChange={handleChange}
            required
            className="form-input"
          />
        </div>

        {/* Input Pesan */}
        <div>
          <label className="form-label">Pesan</label>
          <textarea
            name="message"
            placeholder="Tulis pesan Anda..."
            value={formData.message}
            onChange={handleChange}
            required
            rows="4"
            className="form-input"
          ></textarea>
        </div>

        {/* Tombol Kirim */}
        <button
          type="submit"
          disabled={status === 'loading'}
          className="btn-send"
        >
          {status === 'loading' ? 'Mengirim...' : 'Kirim Pesan'}
        </button>
      </form>

      {/* Status Feedback */}
      {status === 'success' && (
        <p className="status-success">✅ Pesan Anda berhasil dikirim!</p>
      )}
      {status.startsWith('error') && (
        <p className="status-error">❌ {status.split(': ')[1]}</p>
      )}
    </div>
  );
};

export default ContactForm;
