import React from 'react';
import { motion } from 'framer-motion';
import { SlideProps } from '../../types';
import { TrendingUp, LayoutDashboard, Wallet, Activity } from 'lucide-react';

export const SlideNoato04: React.FC<SlideProps> = ({ isActive }) => {
    return (
        <div className="max-w-6xl w-full flex flex-col gap-4 md:gap-8 py-2 md:py-4 px-2 md:px-4 h-full justify-center">

            {/* Header - Always Top */}
            <div className="shrink-0 space-y-1 md:space-y-2">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={isActive ? { opacity: 1 } : {}}
                    className="bg-emerald-100 text-emerald-800 px-2 py-0.5 md:px-3 md:py-1 rounded-full text-[10px] md:text-xs font-bold w-fit uppercase tracking-widest border border-emerald-200"
                >
                    Módulo 8
                </motion.div>
                <motion.h2
                    className="text-xl sm:text-3xl md:text-5xl font-black text-emerald-950 leading-tight"
                    initial={{ x: -20, opacity: 0 }}
                    animate={isActive ? { x: 0, opacity: 1 } : {}}
                >
                    Dashboards e <span className="text-emerald-600">Visões</span>
                </motion.h2>
            </div>

            {/* Content Body - Visual Top on Mobile (reverse), Right on Desktop */}
            <div className="flex flex-col-reverse md:flex-row items-center gap-3 md:gap-8 min-h-0">

                {/* Text Details */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={isActive ? { opacity: 1 } : {}}
                    transition={{ delay: 0.2 }}
                    className="w-full md:w-1/2 space-y-2 md:space-y-4"
                >
                    {/* 8.1 Admin */}
                    <div className="bg-white p-3 md:p-4 rounded-xl border border-slate-100 shadow-sm group hover:border-emerald-200 transition-colors">
                        <h4 className="flex items-center gap-2 font-black text-emerald-900 mb-1 md:mb-2 text-xs md:text-base">
                            <LayoutDashboard size={16} className="text-emerald-500 md:w-[18px] md:h-[18px]" /> 8.1 Pagadoria (Admin)
                        </h4>
                        <ul className="text-[10px] md:text-sm text-slate-600 font-medium list-disc ml-4 md:ml-6 space-y-0.5 md:space-y-1 marker:text-emerald-400">
                            <li><strong>KPIs:</strong> Recebido, A Pagar, Pago, Saldo Disponível.</li>
                            <li>Vendas recentes e Status.</li>
                            <li>Pagamentos pendentes de aprovação.</li>
                        </ul>
                    </div>

                    {/* 8.2 User */}
                    <div className="bg-white p-3 md:p-4 rounded-xl border border-slate-100 shadow-sm group hover:border-emerald-200 transition-colors">
                        <h4 className="flex items-center gap-2 font-black text-emerald-900 mb-1 md:mb-2 text-xs md:text-base">
                            <Wallet size={16} className="text-emerald-500 md:w-[18px] md:h-[18px]" /> 8.2 Usuários (Corretor/Imob)
                        </h4>
                        <ul className="text-[10px] md:text-sm text-slate-600 font-medium list-disc ml-4 md:ml-6 space-y-0.5 md:space-y-1 marker:text-emerald-400">
                            <li>Saldo a receber (Previsão).</li>
                            <li>Últimos pagamentos realizados.</li>
                            <li>Movimentações pessoais recentes.</li>
                        </ul>
                    </div>
                </motion.div>

                {/* Visual Side - Dashboard Mockup */}
                <motion.div
                    className="w-full md:w-1/2 bg-slate-50 rounded-2xl border border-slate-200 shadow-2xl overflow-hidden relative"
                    initial={{ y: 40, opacity: 0, scale: 0.95 }}
                    animate={isActive ? { y: 0, opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.3 }}
                >
                    <div className="bg-white border-b border-slate-100 p-2 md:p-3 flex items-center justify-between">
                        <div className="text-[10px] md:text-xs font-bold text-slate-400 uppercase">Visão Geral</div>
                        <div className="flex gap-1.5">
                            <div className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-red-400" />
                            <div className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-amber-400" />
                            <div className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-emerald-400" />
                        </div>
                    </div>

                    <div className="p-3 md:p-4 grid grid-cols-2 gap-2 md:gap-3">
                        <div className="bg-white p-2 md:p-3 rounded-lg shadow-sm border border-slate-100 col-span-2 flex items-center justify-between">
                            <div>
                                <span className="text-[9px] md:text-[10px] text-slate-400 font-bold uppercase">Saldo Disponível</span>
                                <div className="text-lg md:text-2xl font-black text-emerald-600">R$ 1.250.400</div>
                            </div>
                            <Activity className="text-emerald-100 md:w-8 md:h-8" size={24} />
                        </div>

                        {["Total Recebido", "Total a Pagar"].map((lbl, i) => (
                            <div key={i} className="bg-white p-2 md:p-3 rounded-lg shadow-sm border border-slate-100">
                                <span className="text-[9px] md:text-[10px] text-slate-400 font-bold uppercase">{lbl}</span>
                                <div className="text-sm md:text-lg font-black text-slate-700">R$ ---.---</div>
                            </div>
                        ))}

                        <div className="col-span-2 bg-white p-2 md:p-3 rounded-lg shadow-sm border border-slate-100 mt-0.5 md:mt-1">
                            <div className="text-[9px] md:text-[10px] text-slate-400 font-bold uppercase mb-1 md:mb-2">Pagamentos Pendentes</div>
                            <div className="space-y-1.5 md:space-y-2">
                                {[1].map((_, i) => (
                                    <div key={i} className="flex items-center justify-between text-[10px] md:text-xs border-b border-slate-50 pb-0.5 md:pb-1">
                                        <div className="flex items-center gap-1.5 md:gap-2">
                                            <div className="w-4 h-4 md:w-6 md:h-6 rounded bg-amber-100 text-amber-600 flex items-center justify-center font-bold">!</div>
                                            <span className="font-bold text-slate-600">Comissão João</span>
                                        </div>
                                        <span className="text-amber-600 font-bold">Aprovar</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </motion.div>

            </div>
        </div>
    );
};
