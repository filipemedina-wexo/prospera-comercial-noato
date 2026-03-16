import React from 'react';
import { motion } from 'framer-motion';
import { SlideProps } from '../../types';
import { Settings, Sliders, FileCog, Percent, Shield, AlertTriangle, Globe, Server, Building2, Database } from 'lucide-react';

export const SlideNoatoConfig: React.FC<SlideProps> = ({ isActive }) => {
    return (
        <div className="max-w-6xl w-full flex flex-col gap-4 md:gap-8 py-2 md:py-4 px-2 md:px-4 h-full justify-center">

            {/* Header */}
            <div className="shrink-0 space-y-1 md:space-y-2">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={isActive ? { opacity: 1 } : {}}
                    className="bg-emerald-100 text-emerald-800 px-2 py-0.5 md:px-3 md:py-1 rounded-full text-[10px] md:text-xs font-bold w-fit uppercase tracking-widest border border-emerald-200"
                >
                    Módulo 10
                </motion.div>
                <motion.h2
                    className="text-xl sm:text-3xl md:text-5xl font-black text-emerald-950 leading-none"
                    initial={{ x: 20, opacity: 0 }}
                    animate={isActive ? { x: 0, opacity: 1 } : {}}
                >
                    Configurações <span className="text-emerald-600">Gerais</span>
                </motion.h2>
            </div>

            {/* Content - Visual Top Mobile (Normal), left Desktop */}
            <div className="flex flex-col md:flex-row items-center gap-3 md:gap-8 min-h-0">

                {/* Visual Side - Config Rotation */}
                <motion.div
                    className="w-full md:w-1/2 flex items-center justify-center relative"
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={isActive ? { scale: 1, opacity: 1 } : {}}
                >
                    <div className="relative w-48 h-48 md:w-80 md:h-80 flex items-center justify-center">
                        <div className="absolute inset-0 bg-slate-100 rounded-full" />
                        <Globe size={160} className="text-slate-200 absolute opacity-30 md:w-[240px] md:h-[240px]" strokeWidth={0.5} />

                        <motion.div
                            className="relative z-10 bg-white p-3 md:p-6 rounded-2xl shadow-2xl border border-emerald-100 flex flex-col items-center gap-2 md:gap-4"
                            animate={{ y: [0, -10, 0] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                        >
                            <div className="bg-emerald-500 p-2 md:p-4 rounded-full shadow-lg">
                                <Settings size={32} className="text-white animate-spin-slow md:w-[48px] md:h-[48px]" />
                            </div>
                            <div className="text-center">
                                <div className="font-black text-emerald-950 text-sm md:text-xl">Painel Master</div>
                                <div className="text-[9px] md:text-xs text-slate-400 font-bold uppercase mt-1">Controle Total</div>
                            </div>

                            <div className="flex gap-2 w-full mt-1 md:mt-2">
                                <div className="h-1 md:h-1.5 flex-1 bg-emerald-200 rounded-full overflow-hidden">
                                    <div className="h-full bg-emerald-500 w-full animate-progress" />
                                </div>
                                <div className="h-1 md:h-1.5 flex-1 bg-emerald-100 rounded-full" />
                            </div>
                        </motion.div>

                        {/* Orbiting Elements */}
                        <motion.div
                            className="absolute w-full h-full"
                            animate={{ rotate: 360 }}
                            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        >
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-4 md:-translate-y-6 bg-white p-1.5 md:p-2 rounded-lg shadow-md border border-slate-100">
                                <Server size={14} className="text-blue-500 md:w-[20px] md:h-[20px]" />
                            </div>
                            <div className="absolute bottom-10 left-0 bg-white p-1.5 md:p-2 rounded-lg shadow-md border border-slate-100">
                                <Building2 size={14} className="text-emerald-500 md:w-[20px] md:h-[20px]" />
                            </div>
                            <div className="absolute bottom-10 right-0 bg-white p-1.5 md:p-2 rounded-lg shadow-md border border-slate-100">
                                <Database size={14} className="text-amber-500 md:w-[20px] md:h-[20px]" />
                            </div>
                        </motion.div>
                    </div>
                </motion.div>

                {/* Text Side */}
                <motion.div
                    className="w-full md:w-1/2 space-y-2 md:space-y-4"
                    initial={{ opacity: 0 }}
                    animate={isActive ? { opacity: 1 } : {}}
                    transition={{ delay: 0.2 }}
                >
                    {/* 10.1 Company */}
                    <div className="bg-white p-3 md:p-4 rounded-xl border border-slate-100 shadow-sm">
                        <h4 className="flex items-center gap-2 font-black text-emerald-900 mb-1 md:mb-2 text-xs md:text-base">
                            <Building2 size={16} className="text-emerald-500 md:w-[18px] md:h-[18px]" /> 10.1 Dados da Empresa
                        </h4>
                        <ul className="text-[10px] md:text-sm text-slate-600 font-medium list-disc ml-4 md:ml-6 space-y-0.5 md:space-y-1 marker:text-emerald-400">
                            <li>Cadastro Multi-CNPJ.</li>
                            <li>Configuração de Logomarca e Identidade.</li>
                            <li>Endereços e Contatos Corporativos.</li>
                        </ul>
                    </div>

                    {/* 10.2 Parameters */}
                    <div className="bg-white p-3 md:p-4 rounded-xl border border-slate-100 shadow-sm">
                        <h4 className="flex items-center gap-2 font-black text-emerald-900 mb-1 md:mb-2 text-xs md:text-base">
                            <Settings size={16} className="text-emerald-500 md:w-[18px] md:h-[18px]" /> 10.2 Parâmetros Globais
                        </h4>
                        <ul className="text-[10px] md:text-sm text-slate-600 font-medium list-disc ml-4 md:ml-6 space-y-0.5 md:space-y-1 marker:text-emerald-400">
                            <li>Regras de negócio personalizáveis.</li>
                            <li>Definição de índices de correção (IGPM/IPCA).</li>
                            <li>Configuração de multas e juros padrão.</li>
                            <li>Integrações externas (API Keys).</li>
                        </ul>
                    </div>
                </motion.div>

            </div>
        </div>
    );
};
