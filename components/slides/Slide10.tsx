
import React from 'react';
import { motion } from 'framer-motion';
import { SlideProps } from '../../types';
import { ArrowRight, Sparkles, Zap, ShieldCheck, Target } from 'lucide-react';

export const Slide10: React.FC<SlideProps> = ({ isActive }) => {
  return (
    <div className="max-w-6xl w-full flex flex-col lg:grid lg:grid-cols-2 gap-4 lg:gap-10 items-center py-1 px-4 overflow-hidden">
      <div className="space-y-3 md:space-y-6 w-full">
        <motion.div
          initial={{ opacity: 0 }}
          animate={isActive ? { opacity: 1 } : {}}
          className="bg-emerald-100 text-emerald-700 px-3 py-1 sm:px-5 sm:py-2 rounded-full text-[9px] md:text-xs font-black w-fit uppercase tracking-[0.2em] border border-emerald-200"
        >
          Investimento Inteligente
        </motion.div>

        <motion.h2
          className="text-xl sm:text-3xl md:text-4xl lg:text-4xl font-black text-emerald-950 leading-tight tracking-tight"
          initial={{ x: -40, opacity: 0 }}
          animate={isActive ? { x: 0, opacity: 1 } : {}}
        >
          Um novo padrão de <span className="text-emerald-600">custo-benefício</span>
        </motion.h2>

        <div className="grid grid-cols-1 gap-2 md:gap-4 w-full">
          {[
            { icon: <Zap size={20} />, title: "Mais Tecnologia", desc: "Ferramentas de vanguarda.", color: "bg-emerald-50 text-emerald-600" },
            { icon: <ShieldCheck size={20} />, title: "Mais Qualidade", desc: "Design sob medida.", color: "bg-blue-50 text-blue-600" },
            { icon: <Target size={20} />, title: "Mais Estratégia", desc: "Foco total no retorno.", color: "bg-orange-50 text-orange-600" }
          ].map((item, i) => (
            <motion.div
              key={i}
              className="flex items-center gap-3 md:gap-4 p-2 md:p-4 bg-white/80 backdrop-blur-sm rounded-[1.2rem] md:rounded-[1.5rem] border border-slate-100 shadow-lg hover:shadow-xl transition-all hover:scale-[1.01] group"
              initial={{ opacity: 0, y: 15 }}
              animate={isActive ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + i * 0.1 }}
            >
              <div className={`${item.color} p-1.5 md:p-2 rounded-lg md:rounded-xl group-hover:scale-110 transition-transform`}>{item.icon}</div>
              <div>
                <h4 className="text-sm md:text-lg font-black text-emerald-950 leading-tight">{item.title}</h4>
                <p className="text-slate-500 font-medium text-[9px] md:text-xs">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <motion.div
        className="bg-emerald-950 text-white p-4 md:p-8 rounded-[1.5rem] md:rounded-[2rem] shadow-[0_32px_64px_rgba(6,78,59,0.3)] space-y-3 md:space-y-4 relative overflow-hidden text-center lg:text-left min-h-[200px] md:min-h-[350px] flex flex-col justify-center border border-white/10 w-full"
        initial={{ scale: 0.95, opacity: 0 }}
        animate={isActive ? { scale: 1, opacity: 1 } : {}}
        transition={{ delay: 0.6 }}
      >
        <div className="absolute -top-20 -right-20 opacity-10 pointer-events-none group">
          <img src="/assets/symbol.png" alt="" className="w-[300px] md:w-[400px] rotate-[-15deg] group-hover:rotate-0 transition-all duration-1000" />
        </div>

        <p className="text-lg md:text-2xl lg:text-3xl leading-tight relative z-10 font-black italic opacity-95">
          Tudo isso custando uma <span className="text-emerald-400">fração do mercado.</span>
        </p>

        <div className="space-y-2 md:space-y-4 relative z-10 pt-1 md:pt-2">
          <p className="text-emerald-400 font-bold tracking-widest text-sm md:text-lg italic">"Não é barato. Faz sentido."</p>
          <div className="h-px w-12 md:w-16 bg-emerald-800 mx-auto lg:ml-0 lg:mr-auto"></div>
          <h3 className="text-2xl md:text-4xl lg:text-5xl font-black text-white leading-none">Conheça o Prospera</h3>
        </div>

        <p className="text-emerald-400/40 font-bold tracking-[0.3em] text-[8px] md:text-xs pt-2 md:pt-4 relative z-10 uppercase">USEPROSPERA.COM.BR</p>
      </motion.div>
    </div>
  );
};
