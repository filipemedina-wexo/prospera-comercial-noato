import React from 'react';
import { motion } from 'framer-motion';
import { SlideProps } from '../../types';
import { FileBarChart, Receipt, Download, Filter } from 'lucide-react';

export const SlideNoato09: React.FC<SlideProps> = ({ isActive }) => {
    return (
        <div className="max-w-6xl w-full flex flex-col gap-4 md:gap-8 py-2 md:py-4 px-2 md:px-4 h-full justify-center">

            {/* Header */}
            <div className="shrink-0 space-y-1 md:space-y-2">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={isActive ? { opacity: 1 } : {}}
                    className="bg-emerald-100 text-emerald-800 px-2 py-0.5 md:px-3 md:py-1 rounded-full text-[10px] md:text-xs font-bold w-fit uppercase tracking-widest border border-emerald-200"
                >
                    Módulo 7
                </motion.div>
                <motion.h2
                    className="text-xl sm:text-3xl md:text-5xl font-black text-emerald-950 leading-none"
                    initial={{ x: -20, opacity: 0 }}
                    animate={isActive ? { x: 0, opacity: 1 } : {}}
                >
                    Extratos <span className="text-emerald-600">Financeiros</span>
                </motion.h2>
            </div>

            {/* Content - Visual Top Mobile (Reverse), Right Desktop */}
            <div className="flex flex-col-reverse md:flex-row items-center gap-3 md:gap-8 min-h-0">

                {/* Text Side - 2 Cols on Mobile */}
                <motion.div
                    className="w-full md:w-1/2 space-y-4"
                    initial={{ opacity: 0 }}
                    animate={isActive ? { opacity: 1 } : {}}
                    transition={{ delay: 0.2 }}
                >
                    {/* 7.1 Extract */}
                    <div className="bg-white p-3 md:p-4 rounded-xl border border-slate-100 shadow-sm flex flex-col justify-center">
                        <h4 className="flex items-center gap-1.5 md:gap-2 font-black text-emerald-900 mb-1 md:mb-2 text-xs md:text-base leading-tight">
                            <Receipt size={16} className="text-emerald-500 md:w-[18px] md:h-[18px] shrink-0" /> 7.1 Visão Bancária
                        </h4>
                        <ul className="text-[10px] md:text-sm text-slate-600 font-medium list-disc ml-3 md:ml-6 space-y-0.5 md:space-y-1 marker:text-emerald-400 leading-tight">
                            <li>Extrato individual detalhado por usuário.</li>
                            <li>Histórico completo de Créditos e Débitos.</li>
                            <li>Visual semelhante a extrato bancário.</li>
                        </ul>
                    </div>

                    {/* 7.2 Tools */}
                    <div className="bg-white p-3 md:p-4 rounded-xl border border-slate-100 shadow-sm flex flex-col justify-center">
                        <h4 className="flex items-center gap-1.5 md:gap-2 font-black text-emerald-900 mb-1 md:mb-2 text-xs md:text-base leading-tight">
                            <Download size={16} className="text-emerald-500 md:w-[18px] md:h-[18px] shrink-0" /> 7.2 Funcionalidades
                        </h4>
                        <ul className="text-[10px] md:text-sm text-slate-600 font-medium list-disc ml-3 md:ml-6 space-y-0.5 md:space-y-1 marker:text-emerald-400 leading-tight">
                            <li>Filtros avançados (Período, Venda, Tipo).</li>
                            <li>Exportação simples (PDF e CSV).</li>
                            <li>Comprovante de operações passadas.</li>
                        </ul>
                    </div>
                </motion.div>

                {/* Visual Side - Tools Grid/Icons */}
                <motion.div
                    className="w-full md:w-1/2 flex flex-col gap-2 md:gap-4"
                    initial={{ x: 40, opacity: 0 }}
                    animate={isActive ? { x: 0, opacity: 1 } : {}}
                    transition={{ delay: 0.3 }}
                >
                    <div className="bg-white rounded-xl shadow-lg border border-slate-100 overflow-hidden">
                        <div className="bg-slate-50 p-2 md:p-3 flex justify-between items-center border-b border-slate-100">
                            <div className="text-[10px] font-bold text-slate-500">Março 2026</div>
                            <div className="flex gap-1">
                                <div className="p-1 bg-white border border-slate-200 rounded text-slate-400"><Filter size={10} /></div>
                                <div className="p-1 bg-white border border-slate-200 rounded text-slate-400"><Download size={10} /></div>
                            </div>
                        </div>
                        <div className="divide-y divide-slate-50">
                            <div className="p-2 md:p-3 flex justify-between items-center">
                                <div>
                                    <div className="text-[10px] font-bold text-slate-700">Comissão Venda #4920</div>
                                    <div className="text-[8px] text-slate-400">12 Mar • Recebido</div>
                                </div>
                                <div className="text-emerald-600 font-bold text-xs">+ R$ 2.400,00</div>
                            </div>
                            <div className="p-2 md:p-3 flex justify-between items-center bg-slate-50/50">
                                <div>
                                    <div className="text-[10px] font-bold text-slate-700">Taxa Administrativa</div>
                                    <div className="text-[8px] text-slate-400">10 Mar • Pago</div>
                                </div>
                                <div className="text-red-500 font-bold text-xs">- R$ 150,00</div>
                            </div>
                            <div className="p-2 md:p-3 flex justify-between items-center">
                                <div>
                                    <div className="text-[10px] font-bold text-slate-700">Comissão Venda #4812</div>
                                    <div className="text-[8px] text-slate-400">05 Mar • Recebido</div>
                                </div>
                                <div className="text-emerald-600 font-bold text-xs">+ R$ 3.100,00</div>
                            </div>
                        </div>
                    </div>
                </motion.div>

            </div>
        </div>
    );
};
