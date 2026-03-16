
import React from 'react';
import { motion } from 'framer-motion';
import { SlideProps } from '../../types';

export const Slide1: React.FC<SlideProps> = ({ isActive }) => {
  return (
    <div className="max-w-5xl w-full text-center space-y-3 md:space-y-6 py-2 relative flex flex-col items-center justify-center">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.03] pointer-events-none">
        <img src="/assets/symbol.png" alt="" className="w-[15rem] sm:w-[20rem] md:w-[30rem] rotate-12" />
      </div>

      <motion.h1
        className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-emerald-950 tracking-tighter leading-none"
        initial={{ y: 20, opacity: 0 }}
        animate={isActive ? { y: 0, opacity: 1 } : {}}
      >
        Prospera<span className="text-emerald-500">.</span>
      </motion.h1>

      <motion.p
        className="text-base sm:text-xl md:text-2xl lg:text-2xl text-slate-600 max-w-3xl mx-auto leading-tight font-medium px-4"
        initial={{ y: 20, opacity: 0 }}
        animate={isActive ? { y: 0, opacity: 1 } : {}}
        transition={{ delay: 0.2 }}
      >
        Tecnologia acessível para negócios <br className="hidden md:block" />
        <span className="text-emerald-700 font-extrabold underline decoration-emerald-200 decoration-4 underline-offset-4 sm:underline-offset-8">prosperarem</span> de verdade.
      </motion.p>

      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={isActive ? { scale: 1, opacity: 1 } : {}}
        transition={{ delay: 0.4 }}
        className="pt-6"
      >
        <div className="bg-emerald-50 text-emerald-700 px-6 py-2 rounded-full text-sm font-black uppercase tracking-widest border border-emerald-100 shadow-sm">
          A Evolução do seu Negócio Digital
        </div>
      </motion.div>
    </div>
  );
};
