
import React from 'react';
import { motion } from 'framer-motion';
import { SlideProps } from '../../types';
import { CheckCircle2 } from 'lucide-react';

export const Slide8: React.FC<SlideProps> = ({ isActive }) => {
  const steps = [
    { title: "Entendimento do negócio", desc: "Mergulhamos na sua história e nos seus diferenciais." },
    { title: "Organização das informações", desc: "Priorizamos o que o seu cliente realmente busca." },
    { title: "Estrutura e copy", desc: "Textos focados em convencimento e autoridade." },
    { title: "Design e tecnologia", desc: "Visual moderno com performance impecável." },
    { title: "Ajustes finais", desc: "Refinamos cada detalhe com sua visão." },
    { title: "Publicação e entrega", desc: "Seu negócio vivo e pronto para prosperar." }
  ];

  return (
    <div className="max-w-4xl w-full flex flex-col items-center py-2">
      <div className="text-center mb-8 md:mb-12 space-y-2">
        <motion.h2 
          className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-emerald-950"
          initial={{ y: 20, opacity: 0 }}
          animate={isActive ? { y: 0, opacity: 1 } : {}}
        >
          Um processo simples e eficiente
        </motion.h2>
        <motion.p className="text-slate-500 text-lg md:text-xl" initial={{ opacity: 0 }} animate={isActive ? { opacity: 1 } : {}} transition={{ delay: 0.2 }}>
          O cliente participa, entende e aprova. Sem complicação.
        </motion.p>
      </div>

      <div className="relative w-full max-w-3xl">
        {/* Timeline Line */}
        <div className="absolute left-[31px] top-0 bottom-0 w-0.5 bg-slate-200 hidden md:block" />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-x-12 md:gap-y-6">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              className="flex gap-4 relative"
              initial={{ x: -20, opacity: 0 }}
              animate={isActive ? { x: 0, opacity: 1 } : {}}
              transition={{ delay: 0.1 + i * 0.05 }}
            >
              <div className="bg-emerald-600 text-white w-14 h-14 md:w-16 md:h-16 rounded-full flex items-center justify-center shrink-0 z-10 border-4 border-slate-50 shadow-md">
                <span className="text-lg md:text-xl font-black">{i + 1}</span>
              </div>
              <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex-grow hover:shadow-md transition-shadow">
                <h4 className="text-base md:text-lg font-bold text-emerald-950 mb-1 leading-tight">{step.title}</h4>
                <p className="text-xs md:text-sm text-slate-500 leading-snug">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
