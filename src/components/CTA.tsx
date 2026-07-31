import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useStore } from '../store';
import { MessageCircle } from 'lucide-react';

export default function CTA() {
  const { data } = useStore();
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const waLink = `https://wa.me/${data.whatsappNumber}`;

  return (
    <section className="py-24 bg-[#FFF7ED] px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto bg-[#B33A1A] rounded-[3rem] p-12 relative overflow-hidden text-center shadow-lg">
        {/* Batik Pattern Overlay */}
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#FFF7ED 2px, transparent 2px)', backgroundSize: '40px 40px' }}></div>
        
        <div className="relative z-10">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center"
          >
            <div className="w-20 h-20 bg-[#25D366] rounded-full flex items-center justify-center mb-8 shadow-lg shadow-[#25D366]/40 animate-pulse border-4 border-white/20">
              <MessageCircle size={36} className="text-white" />
            </div>
            
            <h2 className="text-4xl md:text-5xl font-['Playfair_Display',serif] font-bold text-white mb-6 leading-tight">
              Pesan Sekarang Lewat WhatsApp
            </h2>
            
            <p className="text-lg text-white/80 mb-10 max-w-xl mx-auto">
              Nikmati hidangan favorit Anda dengan proses pemesanan yang mudah dan cepat. Langsung diantar ke rumah Anda!
            </p>
            
            <a
              href={waLink}
              target="_blank"
              rel="noreferrer"
              className="inline-flex justify-center items-center gap-3 bg-[#25D366] hover:bg-[#1ebd5a] text-white px-10 py-5 rounded-xl text-lg font-bold transition-all shadow-xl hover:-translate-y-1"
            >
              Pesan Sekarang
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
