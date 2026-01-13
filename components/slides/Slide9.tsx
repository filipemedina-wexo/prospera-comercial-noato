
import React from 'react';
import { motion } from 'framer-motion';
import { SlideProps } from '../../types';

export const Slide9: React.FC<SlideProps> = ({ isActive }) => {
  const rows = [
    { label: "Qualidade", produtora: "Alta", diy: "Baixa / Variável", prospera: "Alta" },
    { label: "Tempo", produtora: "Longo", diy: "Alto Esforço", prospera: "Otimizado" },
    { label: "Mobile First", produtora: "Nem sempre", diy: "Raramente", prospera: "Sempre" },
    { label: "SEO / AEO", produtora: "Parcial", diy: "Não", prospera: "Sim" },
    { label: "Foco Resultado", produtora: "Variável", diy: "Nenhum", prospera: "Total" }
  ];

  return (
    <div className="max-w-6xl w-full space-y-3 md:space-y-4 py-1 px-2 overflow-hidden">
      <div className="text-center relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 opacity-[0.03]">
          <img src="/assets/symbol.png" alt="" className="w-64" />
        </div>
        <motion.h2
          className="text-2xl md:text-4xl font-black text-emerald-950 tracking-tight"
          initial={{ y: -20, opacity: 0 }}
          animate={isActive ? { y: 0, opacity: 1 } : {}}
        >
          Três caminhos possíveis
        </motion.h2>
      </div>

      <motion.div
        className="overflow-hidden rounded-[1.5rem] shadow-2xl border border-slate-200 bg-white relative"
        initial={{ y: 30, opacity: 0 }}
        animate={isActive ? { y: 0, opacity: 1 } : {}}
        transition={{ delay: 0.2 }}
      >
        <div className="overflow-x-auto no-scrollbar">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-slate-50 text-emerald-950 text-sm md:text-lg italic">
                <th className="p-2 md:p-3 text-left font-black border-b">Critério</th>
                <th className="p-2 md:p-3 text-center font-bold border-b border-l opacity-50">Produtora</th>
                <th className="p-2 md:p-3 text-center font-bold border-b border-l opacity-50">DIY</th>
                <th className="p-2 md:p-3 text-center font-black border-b border-l bg-emerald-950 text-white shadow-xl">Prospera</th>
              </tr>
            </thead>
            <tbody className="text-sm md:text-lg">
              {rows.map((row, i) => (
                <tr key={i} className="group hover:bg-emerald-50/30 transition-colors">
                  <td className="p-1.5 md:p-3 font-bold text-emerald-950 border-b text-xs md:text-base leading-tight">{row.label}</td>
                  <td className="p-1.5 md:p-3 text-center text-slate-400 border-b border-l text-xs md:text-base">{row.produtora}</td>
                  <td className="p-1.5 md:p-3 text-center text-slate-400 border-b border-l text-xs md:text-base">{row.diy}</td>
                  <td className="p-1.5 md:p-3 text-center font-black text-emerald-700 border-b border-l bg-emerald-50/30 group-hover:bg-emerald-50 transition-colors text-xs md:text-base">{row.prospera}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
      <motion.p
        className="text-center text-slate-400 text-xs md:text-sm font-medium italic"
        initial={{ opacity: 0 }}
        animate={isActive ? { opacity: 1 } : {}}
        transition={{ delay: 0.5 }}
      >
        * Comparativo baseado em padrões médios de mercado para PMEs.
      </motion.p>
    </div>
  );
};
