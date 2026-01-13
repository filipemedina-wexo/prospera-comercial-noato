
import React from 'react';
import { motion } from 'framer-motion';
import { SlideProps } from '../../types';
import { Search, PenTool, Layout, Code, Settings, Rocket } from 'lucide-react';

export const Slide8: React.FC<SlideProps> = ({ isActive }) => {
  const steps = [
    { icon: <Search />, title: "Entendimento", desc: "Mergulhamos na sua história e diferenciais." },
    { icon: <PenTool />, title: "Estratégia", desc: "Priorizamos o que o seu cliente realmente busca." },
    { icon: <Layout />, title: "Copy & Design", desc: "Textos e visual focados em conversão." },
    { icon: <Code />, title: "Tecnologia", desc: "Desenvolvimento com performance impecável." },
    { icon: <Settings />, title: "Refino", desc: "Ajustamos cada detalhe com sua visão." },
    { icon: <Rocket />, title: "Decolagem", desc: "Seu negócio pronto para prosperar." }
  ];

  return (
    <div className="max-w-6xl w-full flex flex-col items-center py-1 px-2 space-y-3 md:space-y-4">
      <div className="text-center space-y-1">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={isActive ? { opacity: 1, y: 0 } : {}}
          className="bg-emerald-100 text-emerald-700 px-4 py-1 rounded-full text-[10px] md:text-xs font-bold w-fit mx-auto uppercase tracking-widest border border-emerald-200"
        >
          Metodologia
        </motion.div>
        <motion.h2
          className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-emerald-950 tracking-tight leading-none"
          initial={{ y: 20, opacity: 0 }}
          animate={isActive ? { y: 0, opacity: 1 } : {}}
        >
          Um processo <span className="text-emerald-600">simples e eficiente</span>
        </motion.h2>
        <motion.p className="text-sm md:text-lg text-slate-500 max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          animate={isActive ? { opacity: 1 } : {}}
          transition={{ delay: 0.2 }}
        >
          Do primeiro contato à entrega final, focado em <span className="text-emerald-950 font-bold">clareza e resultado.</span>
        </motion.p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4 w-full">
        {steps.map((step, i) => (
          <motion.div
            key={i}
            className="group bg-white p-3 md:p-4 rounded-[1.5rem] border border-slate-100 shadow-xl hover:shadow-2xl transition-all hover:-translate-y-0.5 relative overflow-hidden"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={isActive ? { scale: 1, opacity: 1 } : {}}
            transition={{ delay: 0.3 + i * 0.1 }}
          >
            {/* Step Number Badge */}
            <div className="absolute top-2 right-4 text-3xl md:text-4xl font-black text-slate-50 opacity-10 group-hover:opacity-20 transition-opacity">
              0{i + 1}
            </div>

            <div className="bg-emerald-50 text-emerald-600 w-9 h-9 md:w-10 md:h-10 rounded-xl flex items-center justify-center mb-2 md:mb-3 group-hover:bg-emerald-600 group-hover:text-white transition-all duration-500">
              {React.cloneElement(step.icon as React.ReactElement, { size: 20 })}
            </div>

            <div className="space-y-2 relative z-10">
              <h4 className="text-lg md:text-xl font-black text-emerald-950 leading-tight">
                {step.title}
              </h4>
              <p className="text-slate-500 text-xs md:text-sm leading-relaxed">
                {step.desc}
              </p>
            </div>

            <div className="absolute -bottom-6 -right-6 opacity-0 group-hover:opacity-[0.03] transition-opacity">
              <img src="/assets/symbol.png" alt="" className="w-24 rotate-12" />
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        className="w-full bg-emerald-950 p-3 md:p-4 rounded-[1.5rem] flex flex-col md:flex-row items-center justify-between gap-3 md:px-8 shadow-2xl relative overflow-hidden"
        initial={{ y: 20, opacity: 0 }}
        animate={isActive ? { y: 0, opacity: 1 } : {}}
        transition={{ delay: 0.9 }}
      >
        <div className="flex items-center gap-4 text-white">
          <div className="w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center shrink-0">
            <span className="font-bold">✓</span>
          </div>
          <p className="text-xs md:text-base font-medium">Você participa, entende e aprova cada etapa.</p>
        </div>
        <div className="text-emerald-400 font-black italic text-base md:text-lg">
          Sem sustos, sem enrolação.
        </div>
        <img src="/assets/symbol.png" alt="" className="absolute -right-10 top-1/2 -translate-y-1/2 w-40 opacity-10 pointer-events-none" />
      </motion.div>
    </div>
  );
};
