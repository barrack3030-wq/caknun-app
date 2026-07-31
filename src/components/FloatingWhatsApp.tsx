import { useStore } from '../store';
import { MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function FloatingWhatsApp() {
  const { data } = useStore();
  const waLink = `https://wa.me/${data.whatsappNumber}`;

  return (
    <motion.a
      href={waLink}
      target="_blank"
      rel="noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: 'spring' }}
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-[0_4px_20px_rgba(37,211,102,0.4)] hover:bg-[#1ebd5a] hover:scale-110 hover:-translate-y-2 transition-all duration-300 flex items-center justify-center group"
    >
      <MessageCircle size={32} />
      {/* Ripple Effect */}
      <span className="absolute inset-0 rounded-full border-2 border-[#25D366] opacity-0 group-hover:animate-[ping_1.5s_cubic-bezier(0,0,0.2,1)_infinite]"></span>
    </motion.a>
  );
}
