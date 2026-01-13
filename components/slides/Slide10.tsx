
import React from 'react';
import { motion } from 'framer-motion';
import { SlideProps } from '../../types';
import { ArrowRight, Sparkles, Zap, ShieldCheck, Target } from 'lucide-react';

export const Slide10: React.FC<SlideProps> = ({ isActive }) => {
  return (
    <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
      <div className="space-y-10">
        <motion.div
          initial={{ opacity: 0 }}
          animate={isActive ? { opacity: 1 } : {}}
          className="bg-emerald-100 text-emerald-700 px-4 py-1 rounded-full text-xs font-bold w-fit uppercase"
        >
          Investimento Inteligente
        </motion.div>
        
        <motion.h2 
          className="text-6xl font-extrabold text-emerald-950 leading-tight"
          initial={{ x: -40, opacity: 0 }}
          animate={isActive ? { x: 0, opacity: 1 } : {}}
        >
          Um novo padrão de <span className="text-emerald-600">custo-benefício</span>
        </motion.h2>

        <div className="space-y-6">
          <motion.div 
            className="flex items-center gap-6 p-6 bg-white rounded-3xl border border-slate-100 shadow-md hover:shadow-lg transition-shadow"
            initial={{ opacity: 0, y: 20 }}
            animate={isActive ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
          >
            <div className="bg-emerald-50 p-4 rounded-2xl text-emerald-600"><Zap size={32} /></div>
            <div>
              <h4 className="text-xl font-bold">Mais Tecnologia</h4>
              <p className="text-slate-500">Ferramentas de vanguarda.</p>
            </div>
          </motion.div>
          <motion.div 
            className="flex items-center gap-6 p-6 bg-white rounded-3xl border border-slate-100 shadow-md hover:shadow-lg transition-shadow"
            initial={{ opacity: 0, y: 20 }}
            animate={isActive ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3 }}
          >
            <div className="bg-blue-50 p-4 rounded-2xl text-blue-600"><ShieldCheck size={32} /></div>
            <div>
              <h4 className="text-xl font-bold">Mais Qualidade</h4>
              <p className="text-slate-500">Design sob medida para sua marca.</p>
            </div>
          </motion.div>
          <motion.div 
            className="flex items-center gap-6 p-6 bg-white rounded-3xl border border-slate-100 shadow-md hover:shadow-lg transition-shadow"
            initial={{ opacity: 0, y: 20 }}
            animate={isActive ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4 }}
          >
            <div className="bg-orange-50 p-4 rounded-2xl text-orange-600"><Target size={32} /></div>
            <div>
              <h4 className="text-xl font-bold">Mais Estratégia</h4>
              <p className="text-slate-500">Foco total no seu retorno.</p>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div 
        className="bg-emerald-950 text-white p-12 rounded-[3.5rem] shadow-2xl space-y-8 relative overflow-hidden text-center lg:text-left"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={isActive ? { scale: 1, opacity: 1 } : {}}
        transition={{ delay: 0.6 }}
      >
        <div className="absolute top-0 right-0 p-8 opacity-20"><Sparkles size={120} /></div>
        
        <p className="text-2xl leading-relaxed relative z-10">
          Oferecemos um investimento significativamente abaixo do mercado tradicional — cerca de <span className="text-emerald-400 font-black">1/3 do valor</span> de projetos equivalentes.
        </p>
        
        <div className="space-y-4 relative z-10 pt-6">
          <p className="text-slate-300 italic text-xl">"Não é o mais barato. É o que faz sentido."</p>
          <h3 className="text-4xl font-black text-white">Conheça o Prospera</h3>
        </div>

        <a 
          href="https://useprospera.com.br" 
          target="_blank" 
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 bg-emerald-500 hover:bg-emerald-400 text-white px-10 py-5 rounded-full text-2xl font-black transition-all group w-full justify-center lg:w-fit"
        >
          ACESSAR SITE <ArrowRight className="group-hover:translate-x-2 transition-transform" />
        </a>
        
        <p className="text-emerald-400/60 font-medium tracking-widest text-sm pt-4">USEPROSPERA.COM.BR</p>
      </motion.div>
    </div>
  );
};
