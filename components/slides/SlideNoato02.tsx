import React from 'react';
import { motion } from 'framer-motion';
import { SlideProps } from '../../types';
import { User, Building2, Server, ArrowRight, Users, Wallet } from 'lucide-react';

export const SlideNoato02: React.FC<SlideProps> = ({ isActive }) => {
    const steps = [
        { icon: <User size={32} />, label: "Cliente", action: "Paga" },
        { icon: <Building2 size={32} />, label: "Pagadoria", action: "Recebe" },
        { icon: <Server size={32} />, label: "Noato", action: "Organiza" },
        { icon: <Users size={32} />, label: "Participantes", action: "Recebem" }
    ];

    return (
        <div className="max-w-6xl w-full flex flex-col items-center justify-center py-4 px-4 h-full space-y-4 md:space-y-12">
            <div className="text-center space-y-1 md:space-y-2">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={isActive ? { opacity: 1, scale: 1 } : {}}
                    className="bg-emerald-50 text-emerald-700 px-3 py-0.5 rounded-full text-[10px] md:text-sm font-bold w-fit mx-auto uppercase tracking-widest border border-emerald-100"
                >
                    Fluxo Financeiro
                </motion.div>
                <motion.h2
                    className="text-xl md:text-5xl font-black text-emerald-950 tracking-tight"
                    initial={{ y: -20, opacity: 0 }}
                    animate={isActive ? { y: 0, opacity: 1 } : {}}
                >
                    Como funciona a operação
                </motion.h2>
            </div>

            <div className="flex flex-col md:flex-row items-center justify-center w-full gap-2 md:gap-0">
                {steps.map((step, i) => (
                    <React.Fragment key={i}>
                        <motion.div
                            className="flex flex-col items-center text-center space-y-1 md:space-y-3 z-10"
                            initial={{ opacity: 0, y: 20 }}
                            animate={isActive ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: 0.2 + i * 0.15 }}
                        >
                            <div className="w-14 h-14 md:w-24 md:h-24 bg-white rounded-xl md:rounded-2xl shadow-xl flex items-center justify-center text-emerald-600 border border-slate-100 relative group hover:-translate-y-1 transition-transform duration-300">
                                <div className="absolute inset-0 bg-emerald-50 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                <div className="relative z-10">
                                    {React.cloneElement(step.icon as React.ReactElement, { size: 20, className: "md:w-[32px] md:h-[32px]" })}
                                </div>
                            </div>
                            <div>
                                <h3 className="text-sm md:text-xl font-bold text-emerald-950">{step.label}</h3>
                                <p className="text-xs md:text-sm text-slate-500 font-medium">{step.action}</p>
                            </div>
                        </motion.div>

                        {i < steps.length - 1 && (
                            <motion.div
                                className="hidden md:flex flex-col items-center justify-center px-4 md:px-8 text-emerald-300"
                                initial={{ opacity: 0, scaleX: 0 }}
                                animate={isActive ? { opacity: 1, scaleX: 1 } : {}}
                                transition={{ delay: 0.3 + i * 0.15 }}
                            >
                                <ArrowRight size={24} strokeWidth={3} />
                            </motion.div>
                        )}
                        {i < steps.length - 1 && (
                            <motion.div
                                className="md:hidden text-emerald-300 py-1"
                                initial={{ opacity: 0, scaleY: 0 }}
                                animate={isActive ? { opacity: 1, scaleY: 1 } : {}}
                                transition={{ delay: 0.3 + i * 0.15 }}
                            >
                                {/* Arrow Down for mobile */}
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M19 12l-7 7-7-7" /></svg>
                            </motion.div>
                        )}
                    </React.Fragment>
                ))}
            </div>
        </div>
    );
};
