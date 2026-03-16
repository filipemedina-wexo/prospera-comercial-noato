
import React from 'react';
import { motion } from 'framer-motion';
import { SlideProps } from '../../types';
import { Smartphone, Search, Zap, Globe, MessageCircle } from 'lucide-react';

export const Slide5: React.FC<SlideProps> = ({ isActive }) => {
  const specs = [
    { icon: <Smartphone />, title: "Design Mobile First", desc: "Pensado primeiro para o celular, onde 90% do seu tráfego está." },
    { icon: <Search />, title: "Estrutura SEO", desc: "Configurado para que o Google entenda exatamente quem você é." },
    { icon: <Zap />, title: "Preparado para AEO", desc: "Pronto para as respostas de IA e buscadores inteligentes." },
    { icon: <MessageCircle />, title: "Copy Estratégico", desc: "Linguagem clara, sem jargão técnico, focada em converter." },
    { icon: <Globe />, title: "Velocidade Extrema", desc: "Ninguém espera um site carregar. O seu será instantâneo." }
  ];

  return (
    <div className="max-w-6xl w-full space-y-3 md:space-y-5 py-1">
      <div className="flex flex-col lg:flex-row justify-between lg:items-end gap-3 sm:gap-6">
        <div className="space-y-2 md:space-y-4 lg:w-2/3">
          <motion.h2
            className="text-2xl sm:text-4xl md:text-5xl lg:text-5xl font-extrabold text-emerald-950 leading-tight tracking-tight"
            initial={{ y: 20, opacity: 0 }}
            animate={isActive ? { y: 0, opacity: 1 } : {}}
          >
            Viemos para mudar <br className="hidden md:block" /> esse cenário
          </motion.h2>
          <motion.p
            className="text-sm md:text-lg text-slate-500 leading-relaxed max-w-3xl"
            initial={{ opacity: 0 }}
            animate={isActive ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
          >
            Estudamos, testamos e erramos para criar um método que simplifica processos e entrega mais em menos tempo.
          </motion.p>
        </div>
        <motion.div
          className="bg-emerald-100 text-emerald-800 px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl sm:rounded-2xl font-bold border border-emerald-200 shadow-sm w-fit h-fit text-xs md:text-base"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={isActive ? { scale: 1, opacity: 1 } : {}}
          transition={{ delay: 0.4 }}
        >
          Diferenciais Técnicos
        </motion.div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 md:gap-4">
        {specs.map((spec, i) => (
          <motion.div
            key={i}
            className="group bg-white p-3 md:p-6 rounded-[1.5rem] md:rounded-[2rem] border border-slate-100 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 relative overflow-hidden flex flex-col justify-center min-h-[100px] md:min-h-0"
            initial={{ y: 20, opacity: 0 }}
            animate={isActive ? { y: 0, opacity: 1 } : {}}
            transition={{ delay: 0.3 + i * 0.1 }}
          >
            <div className="absolute -top-6 -right-6 opacity-0 group-hover:opacity-[0.03] transition-opacity">
              <img src="/assets/symbol.png" alt="" className="w-24" />
            </div>
            <div className="flex items-center gap-3 sm:block mb-1 sm:mb-4">
              <div className="bg-emerald-950 text-white w-8 h-8 md:w-12 md:h-12 rounded-lg md:rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:bg-emerald-600 transition-all duration-500 shrink-0">
                {React.cloneElement(spec.icon as React.ReactElement, { size: 18 })}
              </div>
              <h4 className="text-sm md:text-xl font-bold text-emerald-950">{spec.title}</h4>
            </div>
            <p className="hidden sm:block text-slate-500 text-sm leading-relaxed">{spec.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
