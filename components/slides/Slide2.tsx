
import React from 'react';
import { motion } from 'framer-motion';
import { SlideProps } from '../../types';
import { XCircle, AlertCircle } from 'lucide-react';

export const Slide2: React.FC<SlideProps> = ({ isActive }) => {
  const problems = [
    "Não têm site",
    "Têm um site antigo, lento ou confuso",
    "Têm um site que não reflete a empresa que são hoje",
    "Dependem de Instagram ou indicação",
    "Perdem credibilidade na primeira pesquisa do cliente"
  ];

  return (
    <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center py-4">
      <div className="space-y-4 md:space-y-6">
        <motion.div
          initial={{ x: -20, opacity: 0 }}
          animate={isActive ? { x: 0, opacity: 1 } : {}}
          className="text-emerald-700 font-bold uppercase tracking-widest text-xs md:text-sm"
        >
          O Cenário Atual
        </motion.div>
        <motion.h2 
          className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-emerald-950 leading-tight"
          initial={{ y: 20, opacity: 0 }}
          animate={isActive ? { y: 0, opacity: 1 } : {}}
          transition={{ delay: 0.1 }}
        >
          O problema não é o negócio. <br className="hidden md:block"/>
          <span className="text-emerald-600">É como ele aparece no digital.</span>
        </motion.h2>
        
        <div className="space-y-3 pt-2">
          {problems.map((p, i) => (
            <motion.div
              key={i}
              className="flex items-center gap-3 md:gap-4 bg-white p-3 md:p-4 rounded-xl shadow-sm border border-slate-100"
              initial={{ x: -30, opacity: 0 }}
              animate={isActive ? { x: 0, opacity: 1 } : {}}
              transition={{ delay: 0.2 + i * 0.1 }}
            >
              <XCircle className="text-rose-500 shrink-0" size={18} />
              <span className="text-slate-700 font-medium text-sm md:text-base">{p}</span>
            </motion.div>
          ))}
        </div>
      </div>

      <motion.div 
        className="bg-emerald-950 p-8 lg:p-12 rounded-[2rem] text-white shadow-2xl relative overflow-hidden"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={isActive ? { scale: 1, opacity: 1 } : {}}
        transition={{ delay: 0.6 }}
      >
        <div className="absolute top-0 right-0 p-6 opacity-5">
          <AlertCircle size={100} />
        </div>
        <h3 className="text-2xl md:text-3xl font-bold mb-6">O Diagnóstico</h3>
        <div className="space-y-6 md:space-y-8 relative z-10">
          <div className="flex gap-4 items-center">
            <div className="text-3xl font-black text-emerald-400">👉</div>
            <p className="text-lg md:text-xl">O cliente até encontra.</p>
          </div>
          <div className="flex gap-4 items-center">
            <div className="text-3xl font-black text-rose-400">👉</div>
            <p className="text-xl md:text-2xl font-bold">Mas não se convence.</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
