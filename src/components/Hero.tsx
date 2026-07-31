import { motion } from 'framer-motion';
import { useStore } from '../store';
import { ArrowRight, Utensils } from 'lucide-react';

export default function Hero() {
  const { data } = useStore();

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center bg-[#FFF7ED] pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto w-full">
        <div className="bg-white rounded-[3rem] p-8 md:p-12 lg:p-16 relative overflow-hidden shadow-sm border border-[#4E342E]/5 grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Background Ornament */}
          <div className="absolute -top-12 -left-12 w-48 h-48 border-[20px] border-[#B33A1A]/5 rounded-full z-0"></div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="relative z-10"
          >
            <p className="text-[#E56B2D] font-bold tracking-[0.3em] uppercase mb-4 text-xs italic">Cita Rasa Nusantara</p>
            
            <h1 className="text-5xl md:text-7xl font-['Playfair_Display',serif] text-[#4E342E] leading-tight mb-6">
              {data.heroHeadline.split(' ').map((word, i) => (
                <span key={i} className={i % 2 === 1 ? 'text-[#B33A1A]' : ''}>{word} </span>
              ))}
            </h1>
            <p className="text-gray-600 mb-8 max-w-sm leading-relaxed">
              {data.heroSubheadline}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#menu"
                className="inline-flex justify-center items-center gap-2 bg-[#B33A1A] hover:bg-[#8e2e14] text-white px-8 py-4 rounded-xl font-bold transition-all shadow-xl shadow-[#B33A1A]/30 hover:-translate-y-1"
              >
                Lihat Menu <ArrowRight size={20} />
              </a>
              <a
                href="#contact"
                className="inline-flex justify-center items-center gap-2 border-2 border-[#4E342E] text-[#4E342E] hover:bg-[#4E342E] hover:text-white px-8 py-4 rounded-xl font-bold transition-all hover:-translate-y-1"
              >
                Tentang Kami
              </a>
            </div>
          </motion.div>

          {/* Image composition */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
            className="hidden lg:flex relative h-[500px] items-center justify-center"
          >
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-6">
               <div className="w-64 h-64 md:w-80 md:h-80 rounded-full border-[12px] border-white bg-gray-200 overflow-hidden shadow-2xl relative z-20 translate-x-12">
                 <img src={data.heroBgImage} className="w-full h-full object-cover" alt="Hero Food" />
               </div>
               <div className="w-40 h-40 md:w-48 md:h-48 rounded-full border-[12px] border-white bg-gray-200 overflow-hidden shadow-xl self-start -mt-24 relative z-10 -translate-x-12">
                 <img src={data.menuItems[0]?.image} className="w-full h-full object-cover" alt="Hero Secondary Food" />
               </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
