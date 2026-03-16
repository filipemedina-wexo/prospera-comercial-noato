
import React from 'react';
import { motion } from 'framer-motion';
import { SlideProps } from '../../types';
// Added missing icons CheckCircle2 and Target
import { Heart, Users, MapPin, CheckCircle2, Target } from 'lucide-react';

export const Slide4: React.FC<SlideProps> = ({ isActive }) => {
  return (
    <div className="max-w-6xl w-full flex flex-col lg:flex-row gap-4 lg:gap-12 items-center py-2 h-full">
      <div className="lg:w-1/2 space-y-3 md:space-y-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={isActive ? { opacity: 1 } : {}}
          className="bg-orange-50 text-orange-700 px-3 py-1 rounded-full text-[9px] md:text-xs font-bold w-fit uppercase tracking-widest border border-orange-100"
        >
          Nossa Origem
        </motion.div>
        <motion.h2
          className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-emerald-950 leading-[1.1] tracking-tight"
          initial={{ x: -30, opacity: 0 }}
          animate={isActive ? { x: 0, opacity: 1 } : {}}
        >
          O Prospera nasceu da <span className="text-emerald-600 italic font-serif">vida real</span>
        </motion.h2>

        <motion.p
          className="text-sm sm:text-lg md:text-xl text-slate-600 leading-relaxed max-w-2xl px-1"
          initial={{ opacity: 0 }}
          animate={isActive ? { opacity: 1 } : {}}
          transition={{ delay: 0.2 }}
        >
          Surgiu de uma experiência comum: pesquisar empresas para a festa da nossa filha, restaurantes e serviços — e encontrar sites inexistentes, desatualizados ou amadores.
        </motion.p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { text: "Uma mãe se reposicionando no mercado de trabalho.", color: "bg-emerald-500" },
            { text: "Um pai voltando às origens profissionais.", color: "bg-blue-500" }
          ].map((item, i) => (
            <motion.div
              key={i}
              className={`p-4 md:p-5 ${item.color} rounded-2xl shadow-lg relative overflow-hidden group transition-all`}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={isActive ? { scale: 1, opacity: 1 } : {}}
              transition={{ delay: 0.4 + i * 0.1 }}
            >
              <img src="/assets/symbol.png" alt="" className="absolute -bottom-4 -right-4 w-16 opacity-10 rotate-12" />
              <p className="text-white font-bold text-sm md:text-base leading-tight relative z-10">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </div>

      <motion.div
        className="lg:w-1/2 relative h-[250px] sm:h-[350px] lg:h-[450px] w-full"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={isActive ? { opacity: 1, scale: 1 } : {}}
        transition={{ delay: 0.6 }}
      >
        <div className="absolute inset-0 bg-emerald-950 rounded-[3rem] overflow-hidden shadow-2xl">
          <img src="https://picsum.photos/800/800?grayscale&v=1" alt="Life story" className="w-full h-full object-cover opacity-30 mix-blend-overlay" />
          <div className="absolute inset-0 bg-gradient-to-t from-emerald-900 to-transparent p-8 md:p-12 flex flex-col justify-end">
            <h3 className="text-xl md:text-2xl font-bold mb-6 text-emerald-100 italic">Percebemos algo claro:</h3>
            <div className="space-y-4 md:space-y-6">
              <div className="flex gap-4 items-center">
                <div className="bg-white/10 backdrop-blur-sm p-2 rounded-xl text-emerald-400"><CheckCircle2 size={24} /></div>
                <p className="text-base md:text-lg text-white font-medium">Não era só um incômodo pessoal.</p>
              </div>
              <div className="flex gap-4 items-center">
                <div className="bg-emerald-500 p-2 rounded-xl text-white shadow-lg shadow-emerald-500/20"><Target size={24} /></div>
                <p className="text-xl md:text-2xl font-black text-white tracking-tight">Era um vácuo de mercado.</p>
              </div>
            </div>
          </div>

          <div className="absolute top-6 right-6 opacity-20 group">
            <img src="/assets/symbol.png" alt="" className="w-24 rotate-45 group-hover:rotate-[225deg] transition-all duration-1000" />
          </div>
        </div>
      </motion.div>
    </div>
  );
};
