
import React from 'react';
import { motion } from 'framer-motion';
import { SlideProps } from '../../types';
import { MapPin, ShoppingBag, Coffee, PlusSquare, User, Home, RotateCcw, Monitor } from 'lucide-react';

export const Slide7: React.FC<SlideProps> = ({ isActive }) => {
  const targets = [
    { icon: <MapPin />, label: "Negócios Locais" },
    { icon: <ShoppingBag />, label: "Lojas Físicas" },
    { icon: <Coffee />, label: "Restaurantes e Cafés" },
    { icon: <PlusSquare />, label: "Clínicas e Consultórios" },
    { icon: <User />, label: "Profissionais Liberais" },
    { icon: <Home />, label: "Empresas Familiares" },
    { icon: <RotateCcw />, label: "Marcas em Reposicionamento" },
    { icon: <Monitor />, label: "Sites Antigos ou Ineficientes" }
  ];

  return (
    <div className="max-w-6xl w-full text-center space-y-2 md:space-y-4 py-1">
      <div className="space-y-2 md:space-y-4">
        <motion.h2
          className="text-xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-emerald-950 leading-tight tracking-tight px-4"
          initial={{ y: 20, opacity: 0 }}
          animate={isActive ? { y: 0, opacity: 1 } : {}}
        >
          Para toda empresa que deseja prosperar este ano
        </motion.h2>
        <motion.p
          className="text-sm md:text-lg lg:text-xl text-slate-500 max-w-4xl mx-auto px-6"
          initial={{ opacity: 0 }}
          animate={isActive ? { opacity: 1 } : {}}
          transition={{ delay: 0.2 }}
        >
          Não importa o tamanho, se a empresa é séria, o digital precisa acompanhar.
        </motion.p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-1.5 md:gap-3 max-w-5xl mx-auto px-2 md:px-4">
        {targets.map((item, i) => (
          <motion.div
            key={i}
            className="p-2 md:p-4 bg-white border border-slate-100 rounded-[1.2rem] md:rounded-[1.5rem] shadow-sm hover:shadow-xl hover:bg-emerald-50 hover:border-emerald-200 transition-all cursor-default group relative overflow-hidden h-[90px] md:h-auto flex flex-col justify-center"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={isActive ? { scale: 1, opacity: 1 } : {}}
            transition={{ delay: 0.1 + i * 0.05 }}
          >
            <div className="absolute -bottom-2 -right-2 opacity-0 group-hover:opacity-[0.05] transition-opacity">
              <img src="/assets/symbol.png" alt="" className="w-16" />
            </div>
            <div className="text-emerald-600 mb-1.5 md:mb-3 flex justify-center group-hover:scale-110 transition-transform">
              {React.cloneElement(item.icon as React.ReactElement, { size: 20 })}
            </div>
            <p className="font-bold text-slate-800 text-[9px] md:text-xs leading-tight">{item.label}</p>
          </motion.div>
        ))}
      </div>

      <motion.div
        className="inline-block px-5 py-2 md:px-8 md:py-3 bg-emerald-950 text-white rounded-[1.5rem] text-sm md:text-lg font-black shadow-2xl relative overflow-hidden group"
        initial={{ y: 30, opacity: 0 }}
        animate={isActive ? { y: 0, opacity: 1 } : {}}
        transition={{ delay: 0.8 }}
      >
        <img src="/assets/symbol.png" alt="" className="absolute -top-10 -left-10 w-32 opacity-10 group-hover:rotate-45 transition-transform duration-1000" />
        <span className="relative z-10 italic">O digital precisa estar à altura da sua dedicação física.</span>
      </motion.div>
    </div>
  );
};
