
import React from 'react';
import { motion } from 'framer-motion';
import { SlideProps } from '../../types';
import { TrendingUp } from 'lucide-react';

export const Slide1: React.FC<SlideProps> = ({ isActive }) => {
  return (
    <div className="max-w-5xl w-full text-center space-y-6 md:space-y-8 py-4">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={isActive ? { scale: 1, opacity: 1 } : {}}
        transition={{ duration: 0.8 }}
        className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-700 px-4 py-2 rounded-full text-xs md:text-sm font-semibold uppercase tracking-wider mb-2"
      >
        <TrendingUp size={16} /> Estúdio de Soluções Digitais
      </motion.div>
      
      <motion.h1 
        className="text-6xl md:text-8xl lg:text-9xl font-extrabold text-emerald-950 tracking-tighter"
        initial={{ y: 20, opacity: 0 }}
        animate={isActive ? { y: 0, opacity: 1 } : {}}
        transition={{ delay: 0.2 }}
      >
        Prospera<span className="text-emerald-600">.</span>
      </motion.h1>
      
      <motion.h2 
        className="text-xl md:text-3xl lg:text-4xl text-slate-600 max-w-3xl mx-auto leading-tight font-medium"
        initial={{ y: 20, opacity: 0 }}
        animate={isActive ? { y: 0, opacity: 1 } : {}}
        transition={{ delay: 0.4 }}
      >
        Tecnologia acessível para negócios <span className="text-emerald-700 font-bold underline decoration-emerald-200 underline-offset-4 md:underline-offset-8">prosperarem</span> de verdade.
      </motion.h2>
      
      <motion.p 
        className="text-base md:text-lg lg:text-xl text-slate-500 max-w-2xl mx-auto mt-6 md:mt-10 leading-relaxed"
        initial={{ opacity: 0 }}
        animate={isActive ? { opacity: 1 } : {}}
        transition={{ delay: 0.6 }}
      >
        O Prospera é um estúdio de soluções digitais criado para ajudar empresas boas a terem uma presença digital à altura do que entregam no mundo real.
      </motion.p>
    </div>
  );
};
