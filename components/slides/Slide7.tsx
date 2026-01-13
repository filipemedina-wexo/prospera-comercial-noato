
import React from 'react';
import { motion } from 'framer-motion';
import { SlideProps } from '../../types';
import { MapPin, ShoppingBag, Coffee, PlusSquare, User, Home, RotateCcw, Monitor } from 'lucide-react';

export const Slide7: React.FC<SlideProps> = ({ isActive }) => {
  const targets = [
    { icon: <MapPin />, label: "Negócios Locais" },
    { icon: <ShoppingBag />, label: "Lojas Físicas" },
    { icon: <Coffee />, label: "Restaurantes e Cafés" },
    { icon: <PlusSquare />, label: "Clínicas e Consultórios" },
    { icon: <User />, label: "Profissionais Liberais" },
    { icon: <Home />, label: "Empresas Familiares" },
    { icon: <RotateCcw />, label: "Marcas em Reposicionamento" },
    { icon: <Monitor />, label: "Sites Antigos ou Ineficientes" }
  ];

  return (
    <div className="max-w-6xl w-full text-center space-y-16">
      <div className="space-y-4">
        <motion.h2 
          className="text-5xl font-extrabold text-emerald-950"
          initial={{ y: 20, opacity: 0 }}
          animate={isActive ? { y: 0, opacity: 1 } : {}}
        >
          Para toda empresa que deseja prosperar este ano
        </motion.h2>
        <motion.p 
          className="text-xl text-slate-500"
          initial={{ opacity: 0 }}
          animate={isActive ? { opacity: 1 } : {}}
          transition={{ delay: 0.2 }}
        >
          Não importa o tamanho, se a empresa é séria, o digital precisa acompanhar.
        </motion.p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
        {targets.map((item, i) => (
          <motion.div
            key={i}
            className="p-8 bg-white border border-slate-100 rounded-3xl shadow-sm hover:shadow-xl hover:bg-emerald-50 hover:border-emerald-200 transition-all cursor-default"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={isActive ? { scale: 1, opacity: 1 } : {}}
            transition={{ delay: 0.1 + i * 0.05 }}
          >
            <div className="text-emerald-600 mb-4 flex justify-center">{item.icon}</div>
            <p className="font-bold text-slate-800 text-sm">{item.label}</p>
          </motion.div>
        ))}
      </div>

      <motion.div 
        className="inline-block px-12 py-6 bg-emerald-950 text-white rounded-full text-2xl font-bold shadow-2xl"
        initial={{ y: 30, opacity: 0 }}
        animate={isActive ? { y: 0, opacity: 1 } : {}}
        transition={{ delay: 0.8 }}
      >
        O digital precisa estar à altura da sua dedicação física.
      </motion.div>
    </div>
  );
};
