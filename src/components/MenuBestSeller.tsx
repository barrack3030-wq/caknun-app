import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useStore } from '../store';
import { ShoppingCart } from 'lucide-react';

export default function MenuBestSeller() {
  const { data } = useStore();
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const waLink = `https://wa.me/${data.whatsappNumber}`;

  return (
    <section id="menu" className="py-24 bg-[#FFF7ED]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-[3rem] p-8 md:p-12 shadow-sm border border-[#4E342E]/5">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-['Playfair_Display',serif] font-bold text-[#4E342E] uppercase tracking-tight">
              Best Seller
            </h2>
            <span className="text-sm text-[#E56B2D] font-bold cursor-pointer hover:underline">Lihat Semua →</span>
          </div>

        <div ref={ref} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {data.menuItems.slice(0,4).map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group bg-[#FFF7ED] p-4 rounded-3xl flex flex-col h-full hover:shadow-md transition-all cursor-pointer border border-transparent hover:border-[#E56B2D]/20"
            >
              <div className="w-full h-40 rounded-2xl overflow-hidden mb-4 relative">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <h3 className="font-bold text-lg text-[#4E342E] mb-1 line-clamp-1">{item.name}</h3>
              <p className="text-xs text-gray-500 mb-4 line-clamp-2">{item.description}</p>
              <div className="mt-auto flex items-center justify-between">
                <span className="text-sm font-bold text-[#B33A1A]">{item.price}</span>
                <a
                  href={`${waLink}?text=Halo,%20saya%20mau%20pesan%20${encodeURIComponent(item.name)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-8 h-8 bg-[#B33A1A] rounded-full flex items-center justify-center text-white transition-transform hover:scale-110"
                >
                  <ShoppingCart size={14} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
        </div>
      </div>
    </section>
  );
}
