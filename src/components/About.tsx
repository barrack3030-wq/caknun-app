import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useStore } from '../store';

export default function About() {
  const { data } = useStore();
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  return (
    <section id="about" className="py-24 bg-[#FFF7ED] px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div ref={ref} className="bg-white rounded-[3rem] p-8 md:p-12 lg:p-16 shadow-sm border border-[#4E342E]/5 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute inset-0 border-[10px] border-[#FFF7ED] rounded-[2.5rem] -translate-x-4 -translate-y-4 z-0"></div>
            <img
              src={data.aboutImage}
              alt="Tentang Kami"
              className="relative z-10 w-full h-[500px] object-cover rounded-[2rem] shadow-sm"
            />
            <div className="absolute -bottom-8 -right-8 bg-[#FFF7ED] border border-white p-6 rounded-3xl shadow-xl z-20 hidden md:block">
              <p className="text-5xl font-['Playfair_Display',serif] font-bold text-[#B33A1A] mb-1">10<span className="text-[#E56B2D]">+</span></p>
              <p className="text-[#4E342E] font-bold text-sm tracking-widest uppercase">Tahun<br/>Melayani</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p className="text-[#E56B2D] font-bold tracking-[0.3em] uppercase mb-4 text-xs italic">Tentang Kami</p>
            <h2 className="text-4xl lg:text-5xl font-['Playfair_Display',serif] font-bold text-[#4E342E] mb-8 leading-tight">Cerita Warung <br/>Makan <span className="text-[#B33A1A]">Cak Nun</span></h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              {data.aboutText}
            </p>
            <div className="flex items-center gap-4 mt-12 pt-8 border-t border-[#4E342E]/10">
              <div className="flex -space-x-4">
                {[1, 2, 3, 4].map((i) => (
                  <img
                    key={i}
                    src={`https://i.pravatar.cc/100?img=${i + 10}`}
                    alt="Customer"
                    className="w-12 h-12 rounded-full border-2 border-white shadow-sm"
                  />
                ))}
              </div>
              <p className="text-sm font-medium text-gray-500">
                <strong className="text-[#4E342E] text-lg block">10.000+</strong> Pelanggan Puas
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
