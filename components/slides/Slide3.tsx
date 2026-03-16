
import React from 'react';
import { motion } from 'framer-motion';
import { SlideProps } from '../../types';
import { Layers, ShieldAlert, ZapOff, Scissors } from 'lucide-react';

export const Slide3: React.FC<SlideProps> = ({ isActive }) => {
  const cards = [
    { icon: <Layers />, title: "Processos Pesados", desc: "Produtoras tradicionais operam com estruturas lentas." },
    { icon: <ShieldAlert />, title: "Soluções Engessadas", desc: "Sistemas fechados e pouco flexíveis para o seu negócio." },
    { icon: <ZapOff />, title: "Etapas Desnecessárias", desc: "Projetos longos que perdem o tempo do mercado." },
    { icon: <Scissors />, title: "Complexidade DIY", desc: "Plataformas 'faça você mesmo' exigem tempo que você não tem." }
  ];

  return (
    <div className="max-w-6xl w-full space-y-3 md:space-y-6 py-1">
      <div className="text-center space-y-2 md:space-y-3">
        <motion.h2
          className="text-xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-emerald-950 tracking-tight"
          initial={{ y: 20, opacity: 0 }}
          animate={isActive ? { y: 0, opacity: 1 } : {}}
        >
          O mercado não ajuda quem é pequeno ou médio
        </motion.h2>
        <motion.p className="text-sm md:text-lg text-slate-500 max-w-3xl mx-auto px-4"
          initial={{ opacity: 0 }}
          animate={isActive ? { opacity: 1 } : {}}
          transition={{ delay: 0.2 }}
        >
          Existe um abismo entre o amadorismo e o custo corporativo proibitivo.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 md:gap-4">
        {cards.map((card, i) => (
          <motion.div
            key={i}
            className="bg-white p-3 md:p-5 rounded-[1.2rem] md:rounded-[1.5rem] border border-slate-100 shadow-xl hover:border-emerald-200 transition-all hover:scale-[1.01] relative overflow-hidden group min-h-[110px] md:min-h-[160px] flex flex-col justify-center"
            initial={{ y: 30, opacity: 0 }}
            animate={isActive ? { y: 0, opacity: 1 } : {}}
            transition={{ delay: 0.3 + i * 0.1 }}
          >
            <div className="absolute -bottom-4 -right-4 opacity-0 group-hover:opacity-[0.05] transition-opacity">
              <img src="/assets/symbol.png" alt="" className="w-24" />
            </div>
            <div className="flex items-center gap-3 mb-1 sm:block sm:mb-4">
              <div className="bg-emerald-50 w-8 h-8 md:w-11 md:h-11 rounded-lg md:rounded-xl flex items-center justify-center text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-colors shrink-0">
                {React.cloneElement(card.icon as React.ReactElement, { size: 18 })}
              </div>
              <h4 className="text-sm md:text-lg font-bold text-emerald-950">{card.title}</h4>
            </div>
            <p className="text-slate-500 text-[10px] md:text-sm leading-tight sm:leading-relaxed">{card.desc}</p>
          </motion.div>
        ))}
      </div>

      <motion.div
        className="bg-emerald-600 p-3 md:p-5 rounded-[1.2rem] md:rounded-[1.5rem] text-center text-white relative overflow-hidden shadow-2xl"
        initial={{ scale: 0.95, opacity: 0 }}
        animate={isActive ? { scale: 1, opacity: 1 } : {}}
        transition={{ delay: 0.8 }}
      >
        <img src="/assets/symbol.png" alt="" className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-10 w-80 pointer-events-none" />
        <p className="text-sm md:text-xl font-black italic relative z-10 leading-tight">
          "O pequeno empresário fica no meio do caminho."
        </p>
      </motion.div>
    </div>
  );
};
