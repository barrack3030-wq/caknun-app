import { useState, ChangeEvent } from 'react';
import { useStore } from '../store';
import { Settings, Save, ArrowLeft, RefreshCw } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Admin() {
  const { data, updateData } = useStore();
  const [formData, setFormData] = useState(data);
  const [isSaved, setIsSaved] = useState(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setIsSaved(false);
  };

  const handleSave = () => {
    updateData(formData);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  const handleReset = () => {
    localStorage.removeItem('caknun-cms-storage');
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Link to="/" className="p-2 bg-white rounded-full shadow hover:bg-gray-100">
              <ArrowLeft size={24} />
            </Link>
            <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
              <Settings className="text-[#B33A1A]" />
              Admin CMS (Local)
            </h1>
          </div>
          <div className="flex gap-4">
            <button
              onClick={handleReset}
              className="flex items-center gap-2 bg-red-100 text-red-700 px-4 py-2 rounded-lg hover:bg-red-200 transition-colors"
            >
              <RefreshCw size={18} /> Reset
            </button>
            <button
              onClick={handleSave}
              className="flex items-center gap-2 bg-[#B33A1A] text-white px-6 py-2 rounded-lg hover:bg-[#8e2e14] transition-colors"
            >
              <Save size={18} /> {isSaved ? 'Disimpan!' : 'Simpan Perubahan'}
            </button>
          </div>
        </div>

        <div className="bg-white shadow rounded-2xl p-8 space-y-8">
          
          <section>
            <h2 className="text-xl font-semibold mb-4 border-b pb-2">Pengaturan Umum</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nama Logo</label>
                <input
                  type="text"
                  name="logoText"
                  value={formData.logoText}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-[#B33A1A] focus:border-[#B33A1A]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nomor WhatsApp (Tanpa +)</label>
                <input
                  type="text"
                  name="whatsappNumber"
                  value={formData.whatsappNumber}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-[#B33A1A] focus:border-[#B33A1A]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input
                  type="text"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-[#B33A1A] focus:border-[#B33A1A]"
                />
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-4 border-b pb-2">Hero Section</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Headline</label>
                <input
                  type="text"
                  name="heroHeadline"
                  value={formData.heroHeadline}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-[#B33A1A] focus:border-[#B33A1A]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Subheadline</label>
                <textarea
                  name="heroSubheadline"
                  value={formData.heroSubheadline}
                  onChange={handleChange}
                  rows={2}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-[#B33A1A] focus:border-[#B33A1A]"
                ></textarea>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Background Image URL</label>
                <input
                  type="text"
                  name="heroBgImage"
                  value={formData.heroBgImage}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-[#B33A1A] focus:border-[#B33A1A]"
                />
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-4 border-b pb-2">Tentang Kami & Lokasi</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Teks Tentang Kami</label>
                <textarea
                  name="aboutText"
                  value={formData.aboutText}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-[#B33A1A] focus:border-[#B33A1A]"
                ></textarea>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Alamat</label>
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  rows={2}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-[#B33A1A] focus:border-[#B33A1A]"
                ></textarea>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Jam Operasional</label>
                <input
                  type="text"
                  name="openingHours"
                  value={formData.openingHours}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-[#B33A1A] focus:border-[#B33A1A]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Google Maps Embed URL</label>
                <input
                  type="text"
                  name="mapEmbedUrl"
                  value={formData.mapEmbedUrl}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-[#B33A1A] focus:border-[#B33A1A]"
                  placeholder="https://www.google.com/maps/embed?pb=..."
                />
                <p className="text-xs text-gray-500 mt-1">Hanya ambil URL di dalam atribut src="" dari iframe Google Maps.</p>
              </div>
            </div>
          </section>

          <div className="text-center pt-8 border-t">
            <p className="text-sm text-gray-500 mb-4">
              Untuk mengedit daftar menu, promo, galeri, dan testimoni, Anda dapat memodifikasinya langsung di file <code>src/store.ts</code> karena ini adalah versi prototype CMS.
            </p>
            <button
              onClick={handleSave}
              className="bg-[#B33A1A] text-white px-8 py-3 rounded-xl hover:bg-[#8e2e14] transition-colors font-bold text-lg w-full"
            >
              {isSaved ? 'Perubahan Berhasil Disimpan!' : 'Simpan Semua Perubahan'}
            </button>
          </div>
          
        </div>
      </div>
    </div>
  );
}
