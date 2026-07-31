import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { useStore } from '../store';
import { cn } from '../lib/utils';

export default function Navbar() {
  const { data } = useStore();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Beranda', href: '#home' },
    { name: 'Menu', href: '#menu' },
    { name: 'Promo', href: '#promo' },
    { name: 'Tentang Kami', href: '#about' },
    { name: 'Galeri', href: '#gallery' },
    { name: 'Testimoni', href: '#testimonials' },
    { name: 'Lokasi', href: '#location' },
    { name: 'Kontak', href: '#contact' },
  ];

  const waLink = `https://wa.me/${data.whatsappNumber}`;

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled ? 'bg-white/90 backdrop-blur-md border-b border-[#B33A1A]/10 py-3' : 'bg-white/50 backdrop-blur-sm py-5'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <a href="#" className="text-2xl font-bold tracking-tight text-[#4E342E] flex items-center gap-2">
              <span className="bg-[#B33A1A] text-white w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg leading-none">CN</span>
              {data.logoText} <span className="font-light text-[#B33A1A]">Warung</span>
            </a>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium uppercase tracking-widest">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={cn(
                  'transition-colors hover:text-[#B33A1A]',
                  isScrolled ? 'text-[#4E342E]' : 'text-[#4E342E]'
                )}
              >
                {link.name}
              </a>
            ))}
            <a
              href={waLink}
              target="_blank"
              rel="noreferrer"
              className="bg-[#25D366] hover:bg-[#1ebd5a] text-white px-5 py-2 rounded-full font-medium transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            >
              Pesan via WhatsApp
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={cn("focus:outline-none", isScrolled ? "text-gray-800" : "text-gray-900")}
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white shadow-xl absolute top-full left-0 right-0 py-4 px-4 flex flex-col space-y-4 border-t border-gray-100">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-gray-800 font-medium text-lg hover:text-[#E56B2D]"
            >
              {link.name}
            </a>
          ))}
          <a
            href={waLink}
            target="_blank"
            rel="noreferrer"
            className="bg-[#25D366] text-white px-5 py-3 rounded-xl font-medium text-center shadow-md"
          >
            Pesan via WhatsApp
          </a>
        </div>
      )}
    </nav>
  );
}
