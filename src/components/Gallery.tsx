import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useStore } from '../store';
import { X, ZoomIn } from 'lucide-react';
import { cn } from '../lib/utils';

export default function Gallery() {
  const { data } = useStore();
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [selectedImg, setSelectedImg] = useState<string | null>(null);
  
  const categories = ['Semua', 'Makanan', 'Interior', 'Dapur', 'Pelanggan'];
  const [activeFilter, setActiveFilter] = useState('Semua');

  const filteredImages = activeFilter === 'Semua' 
    ? data.galleryItems 
    : data.galleryItems.filter(img => img.category === activeFilter);

  return (
    <section id="gallery" className="py-24 bg-[#FFF7ED] px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-[3rem] p-8 md:p-12 shadow-sm border border-[#4E342E]/5">
          <div className="text-center mb-12">
            <p className="text-[#E56B2D] font-bold tracking-[0.3em] uppercase mb-4 text-xs italic">Momen Kami</p>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="text-4xl lg:text-5xl font-['Playfair_Display',serif] font-bold text-[#4E342E] mb-10"
            >
              Galeri Nusantara
            </motion.h2>
            
            <div className="flex flex-wrap justify-center gap-3 mb-12">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveFilter(cat)}
                  className={cn(
                    "px-6 py-2 rounded-xl font-bold text-sm transition-all duration-300",
                    activeFilter === cat 
                      ? "bg-[#B33A1A] text-white shadow-md shadow-[#B33A1A]/20" 
                      : "bg-[#FFF7ED] text-[#4E342E] hover:bg-[#E56B2D] hover:text-white"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div ref={ref} className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            <AnimatePresence>
              {filteredImages.map((item, index) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.5 }}
                  className="relative group rounded-3xl overflow-hidden cursor-pointer shadow-sm break-inside-avoid border border-[#4E342E]/5"
                  onClick={() => setSelectedImg(item.image)}
                >
                <img
                  src={item.image}
                  alt={item.category}
                  className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-[#4E342E]/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white mb-3">
                    <ZoomIn size={24} />
                  </div>
                  <span className="text-white font-bold px-5 py-2 border-2 border-white/30 rounded-xl text-xs tracking-widest uppercase">
                    {item.category}
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImg(null)}
            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 cursor-zoom-out"
          >
            <button 
              className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors p-2 bg-white/10 rounded-full"
              onClick={() => setSelectedImg(null)}
            >
              <X size={32} />
            </button>
            <motion.img
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              src={selectedImg}
              alt="Lightbox view"
              className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
