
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
    <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 items-center py-1">
      <div className="space-y-4 md:space-y-5">
        <motion.div
          initial={{ x: -20, opacity: 0 }}
          animate={isActive ? { x: 0, opacity: 1 } : {}}
          className="text-emerald-700 font-bold uppercase tracking-[0.2em] text-[9px] md:text-xs"
        >
          O Cenário Atual
        </motion.div>
        <motion.h2
          className="text-xl sm:text-3xl lg:text-3xl font-black text-emerald-950 leading-[1.1]"
          initial={{ y: 20, opacity: 0 }}
          animate={isActive ? { y: 0, opacity: 1 } : {}}
          transition={{ delay: 0.1 }}
        >
          O problema não é o negócio. <br className="hidden md:block" />
          <span className="text-emerald-600">É como ele aparece no digital.</span>
        </motion.h2>

        <div className="grid grid-cols-1 gap-2.5 pt-2">
          {problems.map((p, i) => (
            <motion.div
              key={i}
              className="flex items-center gap-2.5 bg-white/60 backdrop-blur-sm p-2.5 md:p-3 rounded-xl shadow-sm border border-slate-100 group hover:border-emerald-200 transition-all"
              initial={{ x: -30, opacity: 0 }}
              animate={isActive ? { x: 0, opacity: 1 } : {}}
              transition={{ delay: 0.2 + i * 0.1 }}
            >
              <XCircle className="text-rose-500 shrink-0 group-hover:scale-110 transition-transform" size={18} />
              <span className="text-slate-700 font-semibold text-[11px] md:text-sm leading-tight">{p}</span>
            </motion.div>
          ))}
        </div>
      </div>

      <motion.div
        className="bg-emerald-950 p-4 sm:p-5 md:p-6 rounded-[1.5rem] sm:rounded-[2rem] text-white shadow-2xl relative overflow-hidden flex flex-col justify-center min-h-[220px] md:min-h-[320px]"
        initial={{ scale: 0.95, opacity: 0 }}
        animate={isActive ? { scale: 1, opacity: 1 } : {}}
        transition={{ delay: 0.6 }}
      >
        <div className="absolute -top-10 -right-10 opacity-10 pointer-events-none">
          <img src="/assets/symbol.png" alt="" className="w-80 rotate-12" />
        </div>

        <h3 className="text-xl md:text-2xl font-bold mb-4 flex items-center gap-3">
          <AlertCircle className="text-emerald-400" size={24} />
          O Diagnóstico
        </h3>
        <div className="space-y-6 md:space-y-8 relative z-10">
          <div className="flex gap-3 items-start">
            <div className="text-2xl md:text-4xl font-black text-emerald-400 leading-none">👉</div>
            <div>
              <p className="text-base md:text-xl font-medium opacity-90">O cliente até encontra.</p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <div className="text-2xl md:text-4xl font-black text-rose-400 leading-none">👉</div>
            <div>
              <p className="text-lg md:text-2xl font-black tracking-tight leading-tight">Mas não se convence.</p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
