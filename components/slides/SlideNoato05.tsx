import React from 'react';
import { motion } from 'framer-motion';
import { SlideProps } from '../../types';
import { Tag, Users, Calendar, Banknote, List } from 'lucide-react';

export const SlideNoato05: React.FC<SlideProps> = ({ isActive }) => {
    return (
        <div className="max-w-6xl w-full flex flex-col gap-4 md:gap-8 py-2 md:py-4 px-2 md:px-4 h-full justify-center">

            {/* Header */}
            <div className="shrink-0 space-y-1 md:space-y-2">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={isActive ? { opacity: 1 } : {}}
                    className="bg-emerald-100 text-emerald-800 px-2 py-0.5 md:px-3 md:py-1 rounded-full text-[10px] md:text-xs font-bold w-fit uppercase tracking-widest border border-emerald-200"
                >
                    Módulo 2
                </motion.div>
                <motion.h2
                    className="text-xl sm:text-3xl md:text-5xl font-black text-emerald-950 leading-tight"
                    initial={{ x: -20, opacity: 0 }}
                    animate={isActive ? { x: 0, opacity: 1 } : {}}
                >
                    Cadastro de <span className="text-emerald-600">Vendas (Operações)</span>
                </motion.h2>
            </div>

            {/* Content - Visual Top Mobile (Reverse), Right Desktop */}
            <div className="flex flex-col-reverse md:flex-row items-center gap-3 md:gap-8 min-h-0">

                {/* Text Side */}
                <motion.div
                    className="w-full md:w-1/2 space-y-2 md:space-y-4"
                    initial={{ opacity: 0 }}
                    animate={isActive ? { opacity: 1 } : {}}
                    transition={{ delay: 0.2 }}
                >
                    {/* 2.1 Sale Details */}
                    <div className="bg-white p-3 md:p-4 rounded-xl border border-slate-100 shadow-sm">
                        <h4 className="flex items-center gap-2 font-black text-emerald-900 mb-1 md:mb-2 text-xs md:text-base">
                            <List size={16} className="text-emerald-500 md:w-[18px] md:h-[18px]" /> 2.1 Dados da Operação
                        </h4>
                        <ul className="text-[10px] md:text-sm text-slate-600 font-medium list-disc ml-4 md:ml-6 space-y-0.5 md:space-y-1 marker:text-emerald-400">
                            <li><strong>Valor Total e Data</strong> da transação.</li>
                            <li>Vínculo com Imobiliária responsável.</li>
                            <li>Corretores e Prestadores envolvidos.</li>
                            <li>Status da Operação centralizado.</li>
                        </ul>
                    </div>

                    {/* 2.2 Timeline */}
                    <div className="bg-white p-3 md:p-4 rounded-xl border border-slate-100 shadow-sm">
                        <h4 className="flex items-center gap-2 font-black text-emerald-900 mb-1 md:mb-2 text-xs md:text-base">
                            <Calendar size={16} className="text-emerald-500 md:w-[18px] md:h-[18px]" /> 2.2 Linha do Tempo
                        </h4>
                        <div className="text-[10px] md:text-sm text-slate-500 font-medium">
                            Acompanhamento passo a passo do ciclo de vida:
                            <div className="flex gap-1 flex-wrap mt-2">
                                {["Criação", "Split", "PS", "Assinatura", "Pagamentos"].map((step, i) => (
                                    <span key={i} className="px-2 py-0.5 bg-emerald-50 text-emerald-700 rounded text-[9px] font-bold border border-emerald-100">
                                        {step}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="p-3 rounded-lg bg-emerald-900/5 border border-emerald-900/10">
                        <p className="text-[10px] md:text-xs text-emerald-800 font-semibold italic text-center">
                            "A venda é o núcleo central do sistema."
                        </p>
                    </div>
                </motion.div>

                {/* Visual Side - Timeline Mockup */}
                <motion.div
                    className="w-full md:w-1/2 bg-white rounded-2xl shadow-xl border border-slate-100 p-4 md:p-6"
                    initial={{ x: 40, opacity: 0 }}
                    animate={isActive ? { x: 0, opacity: 1 } : {}}
                    transition={{ delay: 0.3 }}
                >
                    <div className="flex items-center gap-2 md:gap-3 mb-4 md:mb-6 pb-2 md:pb-4 border-b border-slate-50">
                        <div className="w-8 h-8 md:w-10 md:h-10 bg-emerald-100 rounded-lg flex items-center justify-center text-emerald-600 font-bold">
                            <Tag size={16} className="md:w-[20px] md:h-[20px]" />
                        </div>
                        <div>
                            <h3 className="font-black text-emerald-950 text-sm md:text-lg">Venda #4920</h3>
                            <p className="text-[9px] md:text-[10px] text-slate-400">R$ 450.000,00 • Imob. Central</p>
                        </div>
                        <div className="ml-auto bg-emerald-50 text-emerald-600 px-2 py-0.5 md:px-3 md:py-1 rounded-full text-[9px] md:text-[10px] font-bold uppercase">
                            Em Andamento
                        </div>
                    </div>

                    <div className="relative pl-3 md:pl-4 border-l-2 border-slate-100 space-y-4 md:space-y-6">
                        {[
                            { title: "Criação da Venda", date: "02 Fev • 14:30", active: true },
                            { title: "Definição de Split", date: "02 Fev • 14:45", active: true },
                            { title: "Geração da PS", date: "02 Fev • 14:46", active: true },
                            { title: "Assinatura Digital", date: "Aguardando", active: false, current: true },
                            { title: "Pagamentos", date: "Pendente", active: false }
                        ].map((step, i) => (
                            <div key={i} className="relative">
                                <div className={`absolute -left-[19px] md:-left-[21px] top-1 w-2.5 h-2.5 md:w-3 md:h-3 rounded-full border-2 ${step.active ? 'bg-emerald-500 border-emerald-500' : step.current ? 'bg-white border-emerald-500 animate-pulse' : 'bg-slate-100 border-slate-300'}`} />

                                <div className={`${step.active || step.current ? 'opacity-100' : 'opacity-40'}`}>
                                    <h4 className="font-bold text-slate-800 text-[10px] md:text-sm">{step.title}</h4>
                                    <span className="text-[8px] md:text-[10px] text-slate-400 font-medium">{step.date}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </div>
    );
};
