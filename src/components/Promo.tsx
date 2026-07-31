import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useStore } from '../store';

export default function Promo() {
  const { data } = useStore();
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="promo" className="py-12 bg-[#FFF7ED] px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div ref={ref} className="grid md:grid-cols-2 gap-6">
          {data.promoItems.slice(0,2).map((promo, index) => (
            <motion.div
              key={promo.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-[#B33A1A] rounded-[2rem] p-8 text-white flex flex-col justify-center relative overflow-hidden h-[300px] shadow-sm"
            >
              <div className="relative z-10 w-2/3">
                <span className="bg-white/20 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest backdrop-blur-sm">Hot Promo</span>
                <h3 className="text-3xl font-['Playfair_Display',serif] mt-4 leading-tight">{promo.title}</h3>
                <p className="text-sm text-white/80 mt-3 italic">Penawaran spesial hari ini</p>
                <button className="mt-6 bg-[#E56B2D] text-white px-6 py-3 rounded-xl text-sm font-bold shadow-lg shadow-[#E56B2D]/40 hover:bg-[#d85c1c] transition-colors">Klaim Promo</button>
              </div>
              <div className="absolute inset-y-0 right-0 w-1/2 overflow-hidden mask-image-linear-gradient">
                <img
                  src={promo.image}
                  alt={promo.title}
                  className="w-full h-full object-cover opacity-60 mix-blend-overlay"
                />
              </div>
              <div className="absolute top-[-20%] right-[-10%] w-64 h-64 border-[15px] border-dashed border-white/10 rounded-full"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
