import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useStore } from '../store';
import { Star, Quote } from 'lucide-react';
import { useState } from 'react';

export default function Testimonials() {
  const { data } = useStore();
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });
  
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % data.testimonials.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + data.testimonials.length) % data.testimonials.length);
  };

  return (
    <section id="testimonials" className="py-24 bg-[#FFF7ED] px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-[#E56B2D] font-bold tracking-[0.3em] uppercase mb-4 text-xs italic">Testimoni</p>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-4xl lg:text-5xl font-['Playfair_Display',serif] font-bold text-[#4E342E] mb-4"
          >
            Suara Pelanggan
          </motion.h2>
        </div>

        <div ref={ref} className="relative max-w-5xl mx-auto">
          <div className="overflow-hidden relative p-4">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {data.testimonials.map((testimonial) => (
                <div key={testimonial.id} className="w-full shrink-0 px-4 flex justify-center">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.5 }}
                    className="bg-white p-8 md:p-12 rounded-[3rem] shadow-sm border border-[#4E342E]/5 relative max-w-3xl w-full flex flex-col md:flex-row gap-8 items-center md:items-start text-center md:text-left"
                  >
                    <div className="shrink-0">
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-24 h-24 md:w-32 md:h-32 rounded-full object-cover shadow-sm border-4 border-[#FFF7ED]"
                      />
                    </div>
                    <div className="flex-1">
                      <div className="flex gap-1 justify-center md:justify-start mb-4">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} size={20} className="fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                      <p className="text-xl md:text-2xl font-['Playfair_Display',serif] text-gray-700 italic mb-6 relative z-10 leading-relaxed">
                        "{testimonial.comment}"
                      </p>
                      <div>
                        <h4 className="font-bold text-lg text-[#4E342E]">{testimonial.name}</h4>
                        <p className="text-sm text-gray-500">Pelanggan Setia</p>
                      </div>
                    </div>
                  </motion.div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="flex justify-center gap-4 mt-8">
            <button 
              onClick={prev}
              className="w-14 h-14 rounded-full bg-white shadow-sm border border-[#4E342E]/10 hover:bg-[#FFF7ED] hover:border-[#E56B2D] flex items-center justify-center text-[#4E342E] transition-all"
            >
              ←
            </button>
            <button 
              onClick={next}
              className="w-14 h-14 rounded-full bg-white shadow-sm border border-[#4E342E]/10 hover:bg-[#FFF7ED] hover:border-[#E56B2D] flex items-center justify-center text-[#4E342E] transition-all"
            >
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
