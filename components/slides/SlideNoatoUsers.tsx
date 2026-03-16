import React from 'react';
import { motion } from 'framer-motion';
import { SlideProps } from '../../types';
import { Users, UserPlus, Fingerprint, Building, CreditCard, ShieldCheck } from 'lucide-react';

export const SlideNoatoUsers: React.FC<SlideProps> = ({ isActive }) => {
    return (
        <div className="max-w-6xl w-full flex flex-col gap-4 md:gap-8 py-2 md:py-4 px-2 md:px-4 h-full justify-center">

            {/* Header */}
            <div className="shrink-0 space-y-1 md:space-y-2">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={isActive ? { opacity: 1 } : {}}
                    className="bg-emerald-100 text-emerald-800 px-2 py-0.5 md:px-3 md:py-1 rounded-full text-[10px] md:text-xs font-bold w-fit uppercase tracking-widest border border-emerald-200"
                >
                    Módulo 1
                </motion.div>
                <motion.h2
                    className="text-xl sm:text-3xl md:text-5xl font-black text-emerald-950 leading-none"
                    initial={{ x: -20, opacity: 0 }}
                    animate={isActive ? { x: 0, opacity: 1 } : {}}
                >
                    Controle de Usuários <span className="text-emerald-600">e Recebedores</span>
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
                    {/* 1.1 Management */}
                    <div className="bg-white p-3 md:p-4 rounded-xl border border-slate-100 shadow-sm">
                        <h4 className="flex items-center gap-2 font-bold text-emerald-900 mb-1 md:mb-2 text-xs md:text-base">
                            <Users size={16} className="text-emerald-500 md:w-[18px] md:h-[18px]" /> 1.1 Gestão de Perfis
                        </h4>
                        <div className="flex flex-wrap gap-1.5 md:gap-2">
                            {["Pagadoria (Master)", "Admin Operacional", "Imobiliária", "Corretor", "Prestador"].map((role, i) => (
                                <span key={i} className="px-2 py-0.5 md:py-1 bg-slate-50 border border-slate-100 text-[8px] md:text-[10px] font-bold text-slate-600 rounded-md">
                                    {role}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* 1.2 Data & Security */}
                    <div className="bg-white p-3 md:p-4 rounded-xl border border-slate-100 shadow-sm space-y-2 md:space-y-3">
                        <h4 className="flex items-center gap-2 font-bold text-emerald-900 text-xs md:text-base">
                            <UserPlus size={16} className="text-emerald-500 md:w-[18px] md:h-[18px]" /> 1.2 Cadastro e Privacidade
                        </h4>

                        <div className="grid grid-cols-2 gap-2 md:gap-3">
                            <div className="flex items-center gap-1.5 md:gap-2 text-[9px] md:text-xs text-slate-600 bg-slate-50 p-1.5 md:p-2 rounded border border-slate-100">
                                <Fingerprint size={12} className="text-emerald-400 md:w-[14px] md:h-[14px]" />
                                CPF ou CNPJ
                            </div>
                            <div className="flex items-center gap-1.5 md:gap-2 text-[9px] md:text-xs text-slate-600 bg-slate-50 p-1.5 md:p-2 rounded border border-slate-100">
                                <Building size={12} className="text-emerald-400 md:w-[14px] md:h-[14px]" />
                                Vínculo Imobiliária
                            </div>
                            <div className="flex items-center gap-1.5 md:gap-2 text-[9px] md:text-xs text-slate-600 bg-slate-50 p-1.5 md:p-2 rounded border border-slate-100 col-span-2">
                                <CreditCard size={12} className="text-emerald-400 md:w-[14px] md:h-[14px]" />
                                Dados Bancários & Chave PIX
                            </div>
                            <div className="flex items-center gap-1.5 md:gap-2 text-[9px] md:text-xs text-emerald-800 bg-emerald-50 p-1.5 md:p-2 rounded border border-emerald-100 col-span-2 font-bold">
                                <ShieldCheck size={12} className="text-emerald-600 md:w-[14px] md:h-[14px]" />
                                Visão restrita aos dados próprios
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Visual Side - List/Form Mockup */}
                <motion.div
                    className="w-full md:w-1/2 flex flex-col gap-2 md:gap-4"
                    initial={{ x: 40, opacity: 0 }}
                    animate={isActive ? { x: 0, opacity: 1 } : {}}
                    transition={{ delay: 0.3 }}
                >
                    <div className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden">
                        <div className="bg-slate-50 px-3 py-1.5 md:px-4 md:py-2 border-b border-slate-100 flex justify-between items-center">
                            <div className="text-[9px] md:text-xs font-bold text-slate-400 uppercase">Recebedores Cadastrados</div>
                            <div className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)] animate-pulse" />
                        </div>
                        <div className="divide-y divide-slate-50">
                            {[
                                { name: "Carlos Silva", role: "Pagadoria (Master)", pix: "CPF ***.***..." },
                                { name: "Imob. Central", role: "Imobiliária", pix: "CNPJ 23.***..." },
                                { name: "Ana Souza", role: "Corretor", pix: "email@ana..." },
                            ].map((u, i) => (
                                <div key={i} className="px-3 py-2 md:px-4 md:py-3 flex items-center justify-between">
                                    <div className="flex items-center gap-2 md:gap-3">
                                        <div className={`w-6 h-6 md:w-8 md:h-8 rounded-full flex items-center justify-center text-[10px] md:text-xs font-bold ${i === 0 ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-500'
                                            }`}>
                                            {u.name.charAt(0)}
                                        </div>
                                        <div>
                                            <div className="text-[10px] md:text-sm font-bold text-slate-700 leading-tight">{u.name}</div>
                                            <div className="text-[8px] md:text-[10px] text-slate-400 uppercase">{u.role}</div>
                                        </div>
                                    </div>
                                    <span className="text-[8px] md:text-[9px] font-mono bg-slate-50 text-slate-400 px-1.5 py-0.5 rounded">
                                        Pix: {u.pix}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.div>

            </div>
        </div>
    );
};
