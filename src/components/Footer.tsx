import { useStore } from '../store';
import { Instagram, Facebook, Twitter, MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  const { data } = useStore();

  return (
    <footer id="contact" className="bg-[#4E342E] text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand */}
          <div>
            <a href="#" className="text-2xl font-bold tracking-tight text-white flex items-center gap-2 mb-6">
              <span className="bg-[#B33A1A] text-white w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg leading-none">CN</span>
              {data.logoText} <span className="font-light text-[#B33A1A]">Warung</span>
            </a>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Menyajikan cita rasa autentik masakan Nusantara dengan bahan segar dan rempah pilihan. Pilihan tepat untuk bersantap bersama keluarga.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#E56B2D] transition-colors"><Instagram size={20} /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#E56B2D] transition-colors"><Facebook size={20} /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#E56B2D] transition-colors"><Twitter size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-bold mb-6 border-b-2 border-[#B33A1A] pb-2 inline-block">Menu Cepat</h4>
            <ul className="space-y-4">
              <li><a href="#home" className="text-gray-300 hover:text-white hover:pl-2 transition-all">Beranda</a></li>
              <li><a href="#menu" className="text-gray-300 hover:text-white hover:pl-2 transition-all">Daftar Menu</a></li>
              <li><a href="#promo" className="text-gray-300 hover:text-white hover:pl-2 transition-all">Promo Khusus</a></li>
              <li><a href="#gallery" className="text-gray-300 hover:text-white hover:pl-2 transition-all">Galeri Foto</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xl font-bold mb-6 border-b-2 border-[#B33A1A] pb-2 inline-block">Hubungi Kami</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={20} className="text-[#E56B2D] shrink-0 mt-1" />
                <span className="text-gray-300 leading-relaxed">{data.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={20} className="text-[#E56B2D] shrink-0" />
                <span className="text-gray-300">+{data.whatsappNumber}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={20} className="text-[#E56B2D] shrink-0" />
                <span className="text-gray-300">{data.email}</span>
              </li>
            </ul>
          </div>

          {/* Maps Mini */}
          <div>
            <h4 className="text-xl font-bold mb-6 border-b-2 border-[#B33A1A] pb-2 inline-block">Peta Lokasi</h4>
            <div className="h-40 rounded-xl overflow-hidden border-2 border-white/10">
              <iframe
                src={data.mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
              ></iframe>
            </div>
          </div>

        </div>

        <div className="border-t border-white/10 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} Warung Makan {data.logoText}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
