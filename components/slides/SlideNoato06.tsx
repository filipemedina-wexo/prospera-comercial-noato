import React from 'react';
import { motion } from 'framer-motion';
import { SlideProps } from '../../types';
import { Divide, Check, Lock, Percent } from 'lucide-react';

export const SlideNoato06: React.FC<SlideProps> = ({ isActive }) => {
    return (
        <div className="max-w-6xl w-full flex flex-col gap-4 md:gap-8 py-2 md:py-4 px-2 md:px-4 h-full justify-center">

            {/* Header */}
            <div className="shrink-0 space-y-1 md:space-y-2">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={isActive ? { opacity: 1 } : {}}
                    className="bg-emerald-100 text-emerald-800 px-2 py-0.5 md:px-3 md:py-1 rounded-full text-[10px] md:text-xs font-bold w-fit uppercase tracking-widest border border-emerald-200"
                >
                    Módulo 3
                </motion.div>
                <motion.h2
                    className="text-xl sm:text-3xl md:text-5xl font-black text-emerald-950 leading-none"
                    initial={{ x: 20, opacity: 0 }}
                    animate={isActive ? { x: 0, opacity: 1 } : {}}
                >
                    Controle de <span className="text-emerald-600">Split Financeiro</span>
                </motion.h2>
            </div>

            {/* Content - Visual Top Mobile (Normal), Left Desktop */}
            <div className="flex flex-col md:flex-row items-center gap-4 md:gap-16 min-h-0">

                {/* Visual Side - Split Interaction */}
                <motion.div
                    className="w-full md:w-1/2 flex flex-col items-center justify-center relative"
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={isActive ? { scale: 1, opacity: 1 } : {}}
                >
                    <div className="w-32 h-32 xs:w-40 xs:h-40 md:w-80 md:h-80 rounded-full border-[10px] md:border-[20px] border-slate-100 relative flex items-center justify-center bg-white shadow-inner">
                        <svg className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none" viewBox="0 0 100 100">
                            <circle cx="50" cy="50" r="40" fill="transparent" stroke="#10b981" strokeWidth="20" strokeDasharray="251.2" strokeDashoffset="100" className="opacity-90 drop-shadow-lg" />
                            <circle cx="50" cy="50" r="40" fill="transparent" stroke="#3b82f6" strokeWidth="20" strokeDasharray="251.2" strokeDashoffset="282" className="opacity-90" style={{ transformOrigin: 'center', transform: 'rotate(216deg)' }} />
                        </svg>
                        <div className="text-center z-10 space-y-0.5 md:space-y-1">
                            <div className="text-2xl md:text-4xl font-black text-emerald-950">100%</div>
                            <div className="text-[8px] md:text-xs text-slate-400 font-bold uppercase tracking-wider">Validado</div>
                        </div>
                    </div>

                    {/* Validation Card */}
                    <div className="absolute bottom-0 right-8 md:bottom-0 md:right-0 bg-white shadow-xl p-2 md:p-4 rounded-xl border border-emerald-100 flex items-center gap-2 md:gap-3">
                        <div className="bg-emerald-100 text-emerald-600 rounded-full p-0.5 md:p-1"><Check size={14} strokeWidth={4} className="md:w-[16px] md:h-[16px]" /></div>
                        <div>
                            <div className="text-[8px] md:text-[10px] font-bold text-slate-400 uppercase">Soma Obrigatória</div>
                            <div className="text-xs md:text-base font-black text-emerald-600">100% Total</div>
                        </div>
                    </div>
                </motion.div>

                {/* Text Side */}
                <div className="w-full md:w-1/2 space-y-2 md:space-y-4">
                    <motion.div
                        className="bg-white p-3 md:p-4 rounded-xl border border-slate-100 shadow-sm"
                        initial={{ opacity: 0 }}
                        animate={isActive ? { opacity: 1 } : {}}
                        transition={{ delay: 0.2 }}
                    >
                        <h4 className="flex items-center gap-2 font-black text-emerald-900 mb-1 md:mb-2 text-xs md:text-base">
                            <Divide size={16} className="text-emerald-500 md:w-[18px] md:h-[18px]" /> 3.1 Definição e Regras
                        </h4>
                        <ul className="text-[10px] md:text-sm text-slate-600 font-medium list-disc ml-4 md:ml-6 space-y-0.5 md:space-y-1 marker:text-emerald-400">
                            <li>Divisão por <strong>Percentual (%)</strong> ou <strong>Valor Fixo (R$)</strong>.</li>
                            <li>Cálculo automático dos valores para cada envolvido.</li>
                            <li>Simulação visual clara antes de salvar.</li>
                        </ul>
                    </motion.div>

                    <motion.div
                        className="bg-slate-50 p-3 md:p-4 rounded-xl border border-slate-200 shadow-inner"
                        initial={{ opacity: 0 }}
                        animate={isActive ? { opacity: 1 } : {}}
                        transition={{ delay: 0.4 }}
                    >
                        <h4 className="flex items-center gap-2 font-black text-slate-700 mb-1 md:mb-2 text-xs md:text-base">
                            <Lock size={16} className="text-slate-500 md:w-[18px] md:h-[18px]" /> 3.2 Segurança Operacional
                        </h4>
                        <p className="text-[10px] md:text-sm text-slate-500 font-medium leading-relaxed">
                            Após a assinatura da Proposta (PS), o split é <strong>bloqueado</strong> automaticamente, impedindo alterações nos valores financeiros acordados.
                        </p>
                    </motion.div>
                </div>

            </div>
        </div>
    );
};
