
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
    <div className="max-w-6xl w-full space-y-12">
      <div className="text-center space-y-4">
        <motion.h2 
          className="text-5xl font-extrabold text-emerald-950"
          initial={{ y: 20, opacity: 0 }}
          animate={isActive ? { y: 0, opacity: 1 } : {}}
        >
          O mercado não ajuda quem é pequeno ou médio
        </motion.h2>
        <motion.p className="text-xl text-slate-500 max-w-3xl mx-auto"
          initial={{ opacity: 0 }}
          animate={isActive ? { opacity: 1 } : {}}
          transition={{ delay: 0.2 }}
        >
          Existe um abismo entre o amadorismo e o custo corporativo proibitivo.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card, i) => (
          <motion.div
            key={i}
            className="bg-white p-8 rounded-2xl border border-slate-100 shadow-xl hover:border-emerald-200 transition-colors"
            initial={{ y: 30, opacity: 0 }}
            animate={isActive ? { y: 0, opacity: 1 } : {}}
            transition={{ delay: 0.3 + i * 0.1 }}
          >
            <div className="bg-emerald-50 w-12 h-12 rounded-lg flex items-center justify-center text-emerald-600 mb-6">
              {card.icon}
            </div>
            <h4 className="text-xl font-bold text-emerald-950 mb-3">{card.title}</h4>
            <p className="text-slate-500 text-sm leading-relaxed">{card.desc}</p>
          </motion.div>
        ))}
      </div>

      <motion.div 
        className="bg-emerald-600 p-8 rounded-2xl text-center text-white"
        initial={{ scale: 0.95, opacity: 0 }}
        animate={isActive ? { scale: 1, opacity: 1 } : {}}
        transition={{ delay: 0.8 }}
      >
        <p className="text-2xl font-medium italic">
          "O pequeno empresário fica no meio do caminho."
        </p>
      </motion.div>
    </div>
  );
};
