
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
    <div className="max-w-6xl w-full space-y-6 md:space-y-8 py-2">
      <div className="text-center">
        <motion.h2 
          className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-emerald-950"
          initial={{ y: -20, opacity: 0 }}
          animate={isActive ? { y: 0, opacity: 1 } : {}}
        >
          Três caminhos possíveis
        </motion.h2>
      </div>

      <motion.div 
        className="overflow-hidden rounded-2xl md:rounded-[2rem] shadow-xl border border-slate-200 bg-white"
        initial={{ y: 30, opacity: 0 }}
        animate={isActive ? { y: 0, opacity: 1 } : {}}
        transition={{ delay: 0.2 }}
      >
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-slate-50 text-emerald-950 text-sm md:text-base">
                <th className="p-4 md:p-6 text-left font-bold border-b">Critério</th>
                <th className="p-4 md:p-6 text-center font-bold border-b border-l">Produtora</th>
                <th className="p-4 md:p-6 text-center font-bold border-b border-l">DIY</th>
                <th className="p-4 md:p-6 text-center font-black border-b border-l bg-emerald-900 text-white">Prospera</th>
              </tr>
            </thead>
            <tbody className="text-xs md:text-sm lg:text-base">
              {rows.map((row, i) => (
                <tr key={i} className="group hover:bg-slate-50 transition-colors">
                  <td className="p-3 md:p-5 font-bold text-slate-700 border-b">{row.label}</td>
                  <td className="p-3 md:p-5 text-center text-slate-500 border-b border-l">{row.produtora}</td>
                  <td className="p-3 md:p-5 text-center text-slate-500 border-b border-l">{row.diy}</td>
                  <td className="p-3 md:p-5 text-center font-black text-emerald-700 border-b border-l bg-emerald-50/50">{row.prospera}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
      <motion.p 
        className="text-center text-slate-400 text-xs italic"
        initial={{ opacity: 0 }}
        animate={isActive ? { opacity: 1 } : {}}
        transition={{ delay: 0.5 }}
      >
        * Comparativo baseado em padrões médios de mercado para PMEs.
      </motion.p>
    </div>
  );
};
