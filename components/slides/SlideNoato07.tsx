import React from 'react';
import { motion } from 'framer-motion';
import { SlideProps } from '../../types';
import { FileText, PenTool, FileCheck, Search, Check } from 'lucide-react';

export const SlideNoato07: React.FC<SlideProps> = ({ isActive }) => {
    return (
        <div className="max-w-6xl w-full flex flex-col gap-6 md:gap-8 py-4 px-4 h-full justify-center">

            {/* Header */}
            <div className="shrink-0 space-y-2">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={isActive ? { opacity: 1 } : {}}
                    className="bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full text-xs font-bold w-fit uppercase tracking-widest border border-emerald-200"
                >
                    Módulos 4 & 5
                </motion.div>
                <motion.h2
                    className="text-2xl sm:text-3xl md:text-5xl font-black text-emerald-950 leading-none"
                    initial={{ x: -20, opacity: 0 }}
                    animate={isActive ? { x: 0, opacity: 1 } : {}}
                >
                    Documentos e <span className="text-emerald-600">Assinatura</span>
                </motion.h2>
            </div>

            {/* Content - Visual Top Mobile (Reverse), Right Desktop */}
            <div className="flex flex-col-reverse md:flex-row items-center gap-6 md:gap-8 min-h-0">

                {/* Text Side */}
                <motion.div
                    className="w-full md:w-1/2 space-y-4"
                    initial={{ opacity: 0 }}
                    animate={isActive ? { opacity: 1 } : {}}
                    transition={{ delay: 0.2 }}
                >
                    {/* 4. Generator */}
                    <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                        <h4 className="flex items-center gap-2 font-black text-emerald-900 mb-2 text-sm md:text-base">
                            <FileText size={18} className="text-emerald-500" /> 4. Geração de PS
                        </h4>
                        <ul className="text-xs md:text-sm text-slate-600 font-medium list-disc ml-6 space-y-1 marker:text-emerald-400">
                            <li>Geração automática (Proposta/Contrato).</li>
                            <li>Vinculação direta à operação.</li>
                            <li>Versionamento de revisões.</li>
                            <li>Visualização prévia (Preview).</li>
                        </ul>
                    </div>

                    {/* 5. Signing */}
                    <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                        <h4 className="flex items-center gap-2 font-black text-emerald-900 mb-2 text-sm md:text-base">
                            <PenTool size={18} className="text-emerald-500" /> 5. Assinatura Digital
                        </h4>
                        <ul className="text-xs md:text-sm text-slate-600 font-medium list-disc ml-6 space-y-1 marker:text-emerald-400">
                            <li>Envio integrado para assinatura.</li>
                            <li>Status: Rascunho, Enviado, Assinado, Recusado.</li>
                            <li>Log de data e hora (Carimbo de tempo).</li>
                            <li><strong>Bloqueio Automático:</strong> Operação travada após assinatura.</li>
                        </ul>
                    </div>
                </motion.div>

                {/* Visual Side - Signing Process */}
                <motion.div
                    className="w-full md:w-1/2 flex flex-col gap-4"
                    initial={{ x: 40, opacity: 0 }}
                    animate={isActive ? { x: 0, opacity: 1 } : {}}
                    transition={{ delay: 0.3 }}
                >
                    <div className="bg-white p-6 rounded-2xl shadow-xl border border-slate-100 relative overflow-hidden">
                        <div className="flex justify-between items-start mb-6">
                            <div className="flex gap-3">
                                <div className="p-3 bg-emerald-50 rounded-xl text-emerald-600">
                                    <FileCheck size={24} />
                                </div>
                                <div>
                                    <div className="font-black text-emerald-950 text-base md:text-lg">PS #4920-v2</div>
                                    <div className="text-[10px] md:text-xs text-slate-400">Contrato de Compra e Venda</div>
                                </div>
                            </div>
                            <div className="px-3 py-1 bg-amber-50 text-amber-600 text-[10px] font-bold rounded-full uppercase tracking-wider">
                                Aguardando
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="flex items-center justify-between p-3 border border-slate-100 rounded-lg">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold text-xs">JP</div>
                                    <div className="text-xs md:text-sm text-slate-600 font-bold">João Pereira <span className="text-emerald-500 text-[9px] md:text-[10px] ml-1">(Comprador)</span></div>
                                </div>
                                <div className="text-emerald-500 text-xs font-bold flex items-center gap-1"><Check size={14} /> Assinado</div>
                            </div>
                            <div className="flex items-center justify-between p-3 border border-slate-100 rounded-lg bg-amber-50/30">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center font-bold text-xs">IC</div>
                                    <div className="text-xs md:text-sm text-slate-600 font-bold">Imob. Central <span className="text-slate-400 text-[9px] md:text-[10px] ml-1">(Imobiliária)</span></div>
                                </div>
                                <div className="text-amber-500 text-xs font-bold animate-pulse">Pendente...</div>
                            </div>
                        </div>
                    </div>
                </motion.div>

            </div>
        </div>
    );
};
