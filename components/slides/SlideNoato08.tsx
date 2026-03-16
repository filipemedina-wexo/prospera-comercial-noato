import React from 'react';
import { motion } from 'framer-motion';
import { SlideProps } from '../../types';
import { DollarSign, Upload, FileCheck, Wallet, CalendarClock, Ban } from 'lucide-react';

export const SlideNoato08: React.FC<SlideProps> = ({ isActive }) => {
    return (
        <div className="max-w-6xl w-full flex flex-col gap-4 md:gap-8 py-2 md:py-4 px-2 md:px-4 h-full justify-center">

            {/* Header */}
            <div className="shrink-0 space-y-1 md:space-y-2">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={isActive ? { opacity: 1 } : {}}
                    className="bg-emerald-100 text-emerald-800 px-2 py-0.5 md:px-3 md:py-1 rounded-full text-[10px] md:text-xs font-bold w-fit uppercase tracking-widest border border-emerald-200"
                >
                    Módulo 6
                </motion.div>
                <motion.h2
                    className="text-xl sm:text-3xl md:text-5xl font-black text-emerald-950 leading-none"
                    initial={{ x: 20, opacity: 0 }}
                    animate={isActive ? { x: 0, opacity: 1 } : {}}
                >
                    Controle Financeiro <span className="text-emerald-600">(Pagadoria)</span>
                </motion.h2>
            </div>

            {/* Content - Visual Top Mobile (Reverse), Left Desktop */}
            <div className="flex flex-col-reverse md:flex-row items-center gap-3 md:gap-8 min-h-0">

                {/* Visual Side - Payment Flow */}
                <motion.div
                    className="w-full md:w-1/2 flex flex-col gap-3 md:gap-4 relative"
                    initial={{ x: -40, opacity: 0 }}
                    animate={isActive ? { x: 0, opacity: 1 } : {}}
                    transition={{ delay: 0.3 }}
                >
                    <div className="bg-white p-3 md:p-4 rounded-xl shadow-lg border border-slate-100 relative overflow-hidden">
                        <div className="flex justify-between items-center mb-4 border-b border-slate-50 pb-2">
                            <h4 className="font-bold text-slate-700 text-sm">Contas a Pagar</h4>
                            <span className="text-[10px] bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full">Automático do Split</span>
                        </div>

                        <div className="space-y-3">
                            <div className="flex items-center justify-between p-2 rounded bg-slate-50 border border-slate-100">
                                <div className="flex flex-col">
                                    <span className="text-xs font-bold text-slate-700">Comissão Corretor</span>
                                    <span className="text-[10px] text-slate-400">Venda #4920 - Ana Souza</span>
                                </div>
                                <div className="text-right">
                                    <div className="text-xs font-bold text-emerald-600">R$ 5.400,00</div>
                                    <div className="text-[9px] text-amber-500 font-bold">Pendente</div>
                                </div>
                            </div>

                            <div className="flex items-center justify-between p-2 rounded bg-slate-50 border border-slate-100 opacity-60">
                                <div className="flex flex-col">
                                    <span className="text-xs font-bold text-slate-700">Taxa Imobiliária</span>
                                    <span className="text-[10px] text-slate-400">Venda #4920</span>
                                </div>
                                <div className="text-right">
                                    <div className="text-xs font-bold text-emerald-600">R$ 8.100,00</div>
                                    <div className="text-[9px] text-emerald-500 font-bold flex items-center justify-end gap-1"><FileCheck size={10} /> Pago</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-emerald-50 p-3 md:p-4 rounded-xl border border-emerald-100 flex items-center gap-3">
                        <div className="bg-white p-2 rounded-full text-emerald-600 shadow-sm">
                            <Upload size={18} />
                        </div>
                        <div>
                            <div className="text-xs font-bold text-emerald-900">Upload de Comprovante</div>
                            <div className="text-[10px] text-emerald-700">Anexe o comprovante bancário para confirmar.</div>
                        </div>
                    </div>
                </motion.div>

                {/* Text Side */}
                <motion.div
                    className="w-full md:w-1/2 space-y-2 md:space-y-4"
                    initial={{ opacity: 0 }}
                    animate={isActive ? { opacity: 1 } : {}}
                    transition={{ delay: 0.2 }}
                >
                    {/* 6.1 Payable Accounts */}
                    <div className="bg-white p-3 md:p-4 rounded-xl border border-slate-100 shadow-sm">
                        <h4 className="flex items-center gap-2 font-black text-emerald-900 mb-1 md:mb-2 text-xs md:text-base">
                            <Wallet size={16} className="text-emerald-500 md:w-[18px] md:h-[18px]" /> 6.1 Gestão de Contas
                        </h4>
                        <ul className="text-[10px] md:text-sm text-slate-600 font-medium list-disc ml-4 md:ml-6 space-y-0.5 md:space-y-1 marker:text-emerald-400">
                            <li>Geração <strong>automática</strong> de a pagar (baseado no split).</li>
                            <li>Organização de pagamentos por usuário.</li>
                            <li>Visualização clara de pendentes e realizados.</li>
                        </ul>
                    </div>

                    {/* 6.2 Manual Process */}
                    <div className="bg-white p-3 md:p-4 rounded-xl border border-slate-100 shadow-sm">
                        <h4 className="flex items-center gap-2 font-black text-emerald-900 mb-1 md:mb-2 text-xs md:text-base">
                            <FileCheck size={16} className="text-emerald-500 md:w-[18px] md:h-[18px]" /> 6.2 Confirmação
                        </h4>
                        <ul className="text-[10px] md:text-sm text-slate-600 font-medium list-disc ml-4 md:ml-6 space-y-0.5 md:space-y-1 marker:text-emerald-400">
                            <li>Registro manual da baixa de pagamento.</li>
                            <li>Upload obrigatório de comprovante.</li>
                            <li>Aprovação manual da pagadoria.</li>
                        </ul>
                    </div>

                    <div className="flex items-center gap-2 text-[9px] md:text-[10px] text-red-400 bg-red-50 p-2 rounded border border-red-100">
                        <Ban size={12} />
                        <span>Sem automação bancária ou transferências no MVP.</span>
                    </div>
                </motion.div>

            </div>
        </div>
    );
};
