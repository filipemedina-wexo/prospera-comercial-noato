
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
    <div className="max-w-6xl w-full flex flex-col md:flex-row items-center gap-16">
      <div className="md:w-1/2 relative">
        <motion.div 
          className="bg-emerald-900 w-full aspect-video rounded-3xl overflow-hidden shadow-2xl relative z-10"
          initial={{ rotateY: 20, opacity: 0 }}
          animate={isActive ? { rotateY: 0, opacity: 1 } : {}}
          transition={{ duration: 1 }}
        >
          <img src="https://picsum.photos/1200/800?business&v=2" alt="Mockup" className="w-full h-full object-cover mix-blend-overlay opacity-60" />
          <div className="absolute inset-0 flex items-center justify-center p-12 text-center text-white">
            <div className="space-y-4">
              <Award size={64} className="mx-auto text-emerald-400" />
              <h3 className="text-4xl font-black">ENTREGA DE ALTO IMPACTO</h3>
            </div>
          </div>
        </motion.div>
        <div className="absolute -bottom-6 -right-6 w-full h-full border-2 border-emerald-200 rounded-3xl -z-10" />
      </div>

      <div className="md:w-1/2 space-y-8">
        <motion.h2 
          className="text-4xl font-extrabold text-emerald-950 leading-tight"
          initial={{ x: 20, opacity: 0 }}
          animate={isActive ? { x: 0, opacity: 1 } : {}}
        >
          Presença digital que <br/>
          <span className="text-emerald-600 underline decoration-emerald-200">respeita sua história</span>
        </motion.h2>
        
        <motion.p 
          className="text-lg text-slate-500 leading-relaxed font-medium"
          initial={{ opacity: 0 }}
          animate={isActive ? { opacity: 1 } : {}}
          transition={{ delay: 0.2 }}
        >
          Entregamos um site moderno, rápido e estratégico que usa a vanguarda da tecnologia para gerar resultado rapidamente.
        </motion.p>

        <div className="space-y-4">
          {benefits.map((benefit, i) => (
            <motion.div
              key={i}
              className="flex items-center gap-4 text-slate-700"
              initial={{ x: 30, opacity: 0 }}
              animate={isActive ? { x: 0, opacity: 1 } : {}}
              transition={{ delay: 0.3 + i * 0.1 }}
            >
              <div className="bg-emerald-100 p-1 rounded-full text-emerald-600">
                <CheckCircle2 size={20} />
              </div>
              <span className="font-semibold">{benefit}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
