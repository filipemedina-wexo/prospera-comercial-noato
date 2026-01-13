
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
    <div className="max-w-6xl w-full space-y-12">
      <div className="flex flex-col md:flex-row justify-between items-end gap-6">
        <div className="space-y-4 md:w-2/3">
          <motion.h2 
            className="text-5xl font-extrabold text-emerald-950 leading-tight"
            initial={{ y: 20, opacity: 0 }}
            animate={isActive ? { y: 0, opacity: 1 } : {}}
          >
            Viemos para mudar esse cenário
          </motion.h2>
          <motion.p 
            className="text-xl text-slate-500 leading-relaxed"
            initial={{ opacity: 0 }}
            animate={isActive ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
          >
            Estudamos, testamos e erramos para criar um método que simplifica processos e entrega mais em menos tempo.
          </motion.p>
        </div>
        <motion.div 
          className="bg-emerald-100 text-emerald-800 px-6 py-3 rounded-2xl font-bold border border-emerald-200"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={isActive ? { scale: 1, opacity: 1 } : {}}
          transition={{ delay: 0.4 }}
        >
          Diferenciais Técnicos
        </motion.div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {specs.map((spec, i) => (
          <motion.div
            key={i}
            className="group bg-white p-8 rounded-3xl border border-slate-100 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
            initial={{ y: 20, opacity: 0 }}
            animate={isActive ? { y: 0, opacity: 1 } : {}}
            transition={{ delay: 0.3 + i * 0.1 }}
          >
            <div className="bg-emerald-950 text-white w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              {spec.icon}
            </div>
            <h4 className="text-xl font-bold text-emerald-950 mb-3">{spec.title}</h4>
            <p className="text-slate-500 text-sm leading-relaxed">{spec.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
