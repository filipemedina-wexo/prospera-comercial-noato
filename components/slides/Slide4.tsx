
import React from 'react';
import { motion } from 'framer-motion';
import { SlideProps } from '../../types';
// Added missing icons CheckCircle2 and Target
import { Heart, Users, MapPin, CheckCircle2, Target } from 'lucide-react';

export const Slide4: React.FC<SlideProps> = ({ isActive }) => {
  return (
    <div className="max-w-6xl w-full flex flex-col lg:flex-row gap-16 items-center">
      <div className="lg:w-1/2 space-y-8">
        <motion.div
          initial={{ opacity: 0 }}
          animate={isActive ? { opacity: 1 } : {}}
          className="bg-orange-50 text-orange-700 px-4 py-1 rounded-full text-xs font-bold w-fit uppercase"
        >
          Nossa Origem
        </motion.div>
        <motion.h2 
          className="text-5xl font-extrabold text-emerald-950 leading-tight"
          initial={{ x: -30, opacity: 0 }}
          animate={isActive ? { x: 0, opacity: 1 } : {}}
        >
          O Prospera nasceu da <span className="text-emerald-600 italic font-serif">vida real</span>
        </motion.h2>
        
        <motion.p 
          className="text-xl text-slate-600 leading-relaxed"
          initial={{ opacity: 0 }}
          animate={isActive ? { opacity: 1 } : {}}
          transition={{ delay: 0.2 }}
        >
          Surgiu de uma experiência comum: pesquisar empresas para a festa da nossa filha, restaurantes e serviços — e encontrar sites inexistentes, desatualizados ou amadores.
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <motion.div 
            className="p-6 bg-white rounded-2xl border-l-4 border-emerald-500 shadow-md"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={isActive ? { scale: 1, opacity: 1 } : {}}
            transition={{ delay: 0.4 }}
          >
            <p className="text-slate-700 font-medium">Uma mãe se reposicionando no mercado de trabalho.</p>
          </motion.div>
          <motion.div 
            className="p-6 bg-white rounded-2xl border-l-4 border-blue-500 shadow-md"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={isActive ? { scale: 1, opacity: 1 } : {}}
            transition={{ delay: 0.5 }}
          >
            <p className="text-slate-700 font-medium">Um pai voltando às origens profissionais.</p>
          </motion.div>
        </div>
      </div>

      <motion.div 
        className="lg:w-1/2 relative h-[500px] w-full"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={isActive ? { opacity: 1, scale: 1 } : {}}
        transition={{ delay: 0.6 }}
      >
        <div className="absolute inset-0 bg-emerald-100 rounded-[3rem] overflow-hidden">
          <img src="https://picsum.photos/800/800?grayscale&v=1" alt="Life story" className="w-full h-full object-cover opacity-50 mix-blend-overlay" />
          <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/80 to-transparent flex flex-col justify-end p-12 text-white">
            <h3 className="text-2xl font-bold mb-4">Percebemos algo claro:</h3>
            <div className="space-y-4">
              <div className="flex gap-4 items-center">
                <div className="bg-white/20 p-2 rounded-full"><CheckCircle2 size={24} /></div>
                <p className="text-lg">Não era só um incômodo pessoal.</p>
              </div>
              <div className="flex gap-4 items-center">
                <div className="bg-white/20 p-2 rounded-full"><Target size={24} /></div>
                <p className="text-xl font-bold">Era um vácuo de mercado.</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
