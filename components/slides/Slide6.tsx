
import React from 'react';
import { motion } from 'framer-motion';
import { SlideProps } from '../../types';
import { CheckCircle2, Award, Zap, TrendingUp } from 'lucide-react';

export const Slide6: React.FC<SlideProps> = ({ isActive }) => {
  const benefits = [
    "O cliente chega até você com intenção real",
    "Encontra todas as informações para fechar negócio",
    "Você se torna independente do algoritmo do Instagram",
    "Sua empresa deixa de parecer amadora na pesquisa",
    "Sua trajetória física é respeitada no digital"
  ];

  return (
    <div className="max-w-6xl w-full flex flex-col lg:flex-row items-center gap-4 lg:gap-12 py-1">
      <div className="lg:w-1/2 relative group">
        <motion.div
          className="bg-emerald-950 w-full aspect-[4/3] sm:aspect-video rounded-[3rem] overflow-hidden shadow-2xl relative z-10"
          initial={{ scale: 0.95, opacity: 0 }}
          animate={isActive ? { scale: 1, opacity: 1 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <img src="https://picsum.photos/1200/800?business&v=2" alt="Mockup" className="w-full h-full object-cover mix-blend-overlay opacity-30" />
          <div className="absolute inset-0 flex items-center justify-center p-8 md:p-12 text-center text-white">
            <div className="space-y-6">
              <div className="relative inline-block">
                <Award size={80} className="mx-auto text-emerald-400 relative z-10" />
                <motion.div
                  className="absolute inset-0 bg-emerald-400/20 blur-2xl rounded-full"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </div>
              <h3 className="text-2xl md:text-4xl font-black tracking-tight leading-none italic">ENTREGA DE <br />ALTO IMPACTO</h3>
            </div>
          </div>

          <div className="absolute top-8 right-8 opacity-10">
            <img src="/assets/symbol.png" alt="" className="w-40 rotate-[30deg]" />
          </div>
        </motion.div>
        <div className="absolute -bottom-4 -right-4 w-full h-full bg-emerald-100 rounded-[3rem] -z-10 group-hover:-bottom-6 group-hover:-right-6 transition-all duration-500" />
      </div>

      <div className="lg:w-1/2 space-y-3 md:space-y-4">
        <div className="space-y-4">
          <motion.h2
            className="text-2xl sm:text-3xl md:text-4xl lg:text-4xl font-extrabold text-emerald-950 leading-[1.1] tracking-tight"
            initial={{ x: 20, opacity: 0 }}
            animate={isActive ? { x: 0, opacity: 1 } : {}}
          >
            Presença digital que <span className="text-emerald-600 underline decoration-emerald-200 underline-offset-8">respeita sua história</span>
          </motion.h2>

          <motion.p
            className="text-sm md:text-lg text-slate-500 leading-relaxed font-medium max-w-xl"
            initial={{ opacity: 0 }}
            animate={isActive ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
          >
            Entregamos um site moderno, rápido e estratégico que usa a vanguarda da tecnologia para gerar resultado rapidamente.
          </motion.p>
        </div>

        <div className="space-y-4">
          {benefits.map((benefit, i) => (
            <motion.div
              key={i}
              className="flex items-center gap-4 text-slate-700 bg-white/40 p-3 rounded-2xl border border-transparent hover:border-emerald-100 hover:bg-white/80 transition-all shadow-sm md:shadow-none"
              initial={{ x: 30, opacity: 0 }}
              animate={isActive ? { x: 0, opacity: 1 } : {}}
              transition={{ delay: 0.3 + i * 0.1 }}
            >
              <div className="bg-emerald-100 p-1.5 rounded-xl text-emerald-600 shadow-sm shadow-emerald-600/10">
                <CheckCircle2 size={24} />
              </div>
              <span className="font-bold text-sm md:text-base leading-tight">{benefit}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
