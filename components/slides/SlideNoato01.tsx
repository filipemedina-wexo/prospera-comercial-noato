import React from 'react';
import { motion } from 'framer-motion';
import { SlideProps } from '../../types';

export const SlideNoato01: React.FC<SlideProps> = ({ isActive }) => {
  return (
    <div className="max-w-4xl w-full flex flex-col items-center justify-center text-center space-y-8 md:space-y-12 py-8 px-4 h-full">
      <div className="space-y-4 md:space-y-6">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={isActive ? { opacity: 1, y: 0 } : {}}
          className="bg-emerald-100 text-emerald-800 px-4 py-1.5 rounded-full text-xs md:text-sm font-bold w-fit mx-auto uppercase tracking-widest border border-emerald-200"
        >
          A Solução da Pagadoria
        </motion.div>
        
        <motion.h2
          className="text-4xl sm:text-5xl md:text-7xl font-black text-emerald-950 tracking-tight leading-none"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={isActive ? { scale: 1, opacity: 1 } : {}}
          transition={{ duration: 0.5 }}
        >
          O Sistema <span className="text-emerald-600">Noato</span>
        </motion.h2>

        <motion.p 
          className="text-lg md:text-2xl text-slate-600 max-w-2xl mx-auto leading-relaxed font-medium"
          initial={{ opacity: 0, y: 20 }}
          animate={isActive ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3 }}
        >
          Centralize recebimentos, organize splits financeiros
          e garanta total <span className="text-emerald-800 font-bold">rastreabilidade e segurança</span> na sua operação imobiliária.
        </motion.p>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={isActive ? { opacity: 1 } : {}}
        transition={{ delay: 0.6 }}
        className="w-full max-w-xs h-1 bg-gradient-to-r from-transparent via-emerald-300 to-transparent mx-auto"
      />
    </div>
  );
};
