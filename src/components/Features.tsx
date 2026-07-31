import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ChefHat, Banknote, Coffee, Zap } from 'lucide-react';

export default function Features() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const features = [
    { icon: <ChefHat size={32} />, title: 'Masakan Fresh Setiap Hari' },
    { icon: <Banknote size={32} />, title: 'Harga Terjangkau' },
    { icon: <Coffee size={32} />, title: 'Tempat Nyaman' },
    { icon: <Zap size={32} />, title: 'Pelayanan Cepat' },
  ];

  return (
    <section className="py-12 bg-[#FFF7ED] px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div ref={ref} className="bg-white rounded-[2rem] p-8 shadow-sm border border-[#4E342E]/5 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col items-center text-center p-4 hover:bg-[#FFF7ED] rounded-2xl transition-colors"
            >
              <div className="w-16 h-16 bg-[#FFF7ED] text-[#E56B2D] rounded-full flex items-center justify-center mb-4">
                {feature.icon}
              </div>
              <h4 className="text-lg font-bold text-[#4E342E]">{feature.title}</h4>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
