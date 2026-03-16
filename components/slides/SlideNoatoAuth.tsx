import React from 'react';
import { motion } from 'framer-motion';
import { SlideProps } from '../../types';
import { ShieldCheck, Lock, History, FileLock } from 'lucide-react';

export const SlideNoatoAuth: React.FC<SlideProps> = ({ isActive }) => {
    return (
        <div className="max-w-6xl w-full flex flex-col gap-4 md:gap-8 py-2 md:py-4 px-2 md:px-4 h-full justify-center">

            {/* Header */}
            <div className="shrink-0 space-y-1 md:space-y-2">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={isActive ? { opacity: 1 } : {}}
                    className="bg-emerald-100 text-emerald-800 px-2 py-0.5 md:px-3 md:py-1 rounded-full text-[10px] md:text-xs font-bold w-fit uppercase tracking-widest border border-emerald-200"
                >
                    Módulo 9
                </motion.div>
                <motion.h2
                    className="text-xl sm:text-3xl md:text-5xl font-black text-emerald-950 leading-none"
                    initial={{ x: 20, opacity: 0 }}
                    animate={isActive ? { x: 0, opacity: 1 } : {}}
                >
                    Governança e <span className="text-emerald-600">Segurança</span>
                </motion.h2>
            </div>

            {/* Content - Visual Top Mobile (Normal), left Desktop */}
            <div className="flex flex-col md:flex-row items-center gap-3 md:gap-8 min-h-0">

                {/* Visual Side - Security Shield/Log */}
                <motion.div
                    className="w-full md:w-1/2 flex items-center justify-center relative"
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={isActive ? { scale: 1, opacity: 1 } : {}}
                >
                    <div className="relative w-48 h-48 md:w-80 md:h-80 flex items-center justify-center">
                        <div className="absolute inset-0 bg-emerald-500/10 rounded-full animate-ping" />
                        <div className="absolute inset-4 bg-emerald-500/20 rounded-full" />
                        <ShieldCheck size={80} className="text-emerald-500 relative z-10 md:w-[128px] md:h-[128px]" strokeWidth={1} />

                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[180px] md:max-w-[260px] space-y-1 md:space-y-2">
                            <motion.div
                                className="bg-white/90 backdrop-blur shadow-lg p-2 rounded-lg border-l-4 border-emerald-500 flex items-center gap-2 text-[8px] md:text-xs"
                                initial={{ x: -20, opacity: 0 }}
                                animate={isActive ? { x: 0, opacity: 1 } : {}}
                                transition={{ delay: 0.4 }}
                            >
                                <Lock size={12} className="text-emerald-600 md:w-[14px] md:h-[14px]" />
                                <span className="font-mono text-slate-600">Acesso por Perfil Ativo</span>
                            </motion.div>
                            <motion.div
                                className="bg-white/90 backdrop-blur shadow-lg p-2 rounded-lg border-l-4 border-blue-500 flex items-center gap-2 text-[8px] md:text-xs ml-4 md:ml-8"
                                initial={{ x: 20, opacity: 0 }}
                                animate={isActive ? { x: 0, opacity: 1 } : {}}
                                transition={{ delay: 0.6 }}
                            >
                                <History size={12} className="text-blue-600 md:w-[14px] md:h-[14px]" />
                                <span className="font-mono text-slate-600">Log: Venda #4920 Assinada</span>
                            </motion.div>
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
                    {/* 9.1 Groups */}
                    <div className="bg-white p-3 md:p-4 rounded-xl border border-slate-100 shadow-sm">
                        <h4 className="flex items-center gap-2 font-black text-emerald-900 mb-1 md:mb-2 text-xs md:text-base">
                            <Lock size={16} className="text-emerald-500 md:w-[18px] md:h-[18px]" /> 9.1 Controle de Acesso
                        </h4>
                        <ul className="text-[10px] md:text-sm text-slate-600 font-medium list-disc ml-4 md:ml-6 space-y-0.5 md:space-y-1 marker:text-emerald-400">
                            <li>Controle rigoroso de permissões por perfil.</li>
                            <li>Acesso segregado (Visualização somente do permitido).</li>
                        </ul>
                    </div>

                    {/* 9.2 Logs */}
                    <div className="bg-white p-3 md:p-4 rounded-xl border border-slate-100 shadow-sm">
                        <h4 className="flex items-center gap-2 font-black text-emerald-900 mb-1 md:mb-2 text-xs md:text-base">
                            <FileLock size={16} className="text-emerald-500 md:w-[18px] md:h-[18px]" /> 9.2 Rastreabilidade
                        </h4>
                        <ul className="text-[10px] md:text-sm text-slate-600 font-medium list-disc ml-4 md:ml-6 space-y-0.5 md:space-y-1 marker:text-emerald-400">
                            <li>Logs de auditoria em ações críticas.</li>
                            <li><strong>Histórico Imutável:</strong> operações financeiras não podem ser apagadas, apenas registradas.</li>
                        </ul>
                    </div>
                </motion.div>

            </div>
        </div>
    );
};
