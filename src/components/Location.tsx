import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useStore } from '../store';
import { MapPin, Clock, Phone } from 'lucide-react';

export default function Location() {
  const { data } = useStore();
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="location" className="py-24 bg-[#FFF7ED] px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div ref={ref} className="bg-white rounded-[3rem] p-8 md:p-12 shadow-sm border border-[#4E342E]/5 grid lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <p className="text-[#E56B2D] font-bold tracking-[0.3em] uppercase mb-4 text-xs italic">Kunjungi</p>
            <h2 className="text-4xl lg:text-5xl font-['Playfair_Display',serif] font-bold text-[#4E342E] mb-12">Lokasi Kami</h2>
            
            <div className="space-y-10">
              <div className="flex items-start gap-6">
                <div className="w-14 h-14 bg-[#FFF7ED] rounded-2xl flex items-center justify-center text-[#B33A1A] shrink-0 border border-[#B33A1A]/10">
                  <MapPin size={28} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-[#4E342E] mb-2 uppercase tracking-wide text-sm">Alamat</h4>
                  <p className="text-gray-600 leading-relaxed max-w-md">{data.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-14 h-14 bg-[#FFF7ED] rounded-2xl flex items-center justify-center text-[#B33A1A] shrink-0 border border-[#B33A1A]/10">
                  <Clock size={28} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-[#4E342E] mb-2 uppercase tracking-wide text-sm">Jam Operasional</h4>
                  <p className="text-gray-600 leading-relaxed max-w-md">{data.openingHours}</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-14 h-14 bg-[#FFF7ED] rounded-2xl flex items-center justify-center text-[#B33A1A] shrink-0 border border-[#B33A1A]/10">
                  <Phone size={28} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-[#4E342E] mb-2 uppercase tracking-wide text-sm">WhatsApp</h4>
                  <p className="text-gray-600 leading-relaxed max-w-md">+{data.whatsappNumber}</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-[400px] lg:h-[500px] w-full rounded-[2.5rem] overflow-hidden shadow-sm border border-[#4E342E]/10 relative group"
          >
            <iframe
              src={data.mapEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700"
            ></iframe>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
