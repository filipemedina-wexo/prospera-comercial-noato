import React from 'react';
import { motion } from 'framer-motion';
import { SlideProps } from '../../types';
import { LayoutDashboard, ShoppingCart, PieChart, FileCheck, Banknote, Shield } from 'lucide-react';

export const SlideNoato03: React.FC<SlideProps> = ({ isActive }) => {
    const modules = [
        { icon: <LayoutDashboard />, title: "Dashboard Financeiro", desc: "Visão macro da operação" },
        { icon: <ShoppingCart />, title: "Gestão de Vendas", desc: "Controle ponta a ponta" },
        { icon: <PieChart />, title: "Split Financeiro", desc: "Divisão automática" },
        { icon: <FileCheck />, title: "Docs & Assinatura", desc: "Validade jurídica digital" },
        { icon: <Banknote />, title: "Pagamentos", desc: "Controle de recebíveis" },
        { icon: <Shield />, title: "Governança", desc: "Segurança e auditoria" }
    ];

    return (
        <div className="max-w-6xl w-full flex flex-col items-center py-4 px-4 space-y-6 md:space-y-8">
            <div className="text-center space-y-2">
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={isActive ? { opacity: 1, y: 0 } : {}}
                    className="bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full text-xs font-bold w-fit mx-auto uppercase tracking-widest border border-emerald-200"
                >
                    Módulos Integrados
                </motion.div>
                <motion.h2
                    className="text-3xl md:text-5xl font-black text-emerald-950 tracking-tight"
                    initial={{ y: 20, opacity: 0 }}
                    animate={isActive ? { y: 0, opacity: 1 } : {}}
                >
                    Visão Geral do Sistema
                </motion.h2>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-6 w-full">
                {modules.map((mod, i) => (
                    <motion.div
                        key={i}
                        className="bg-white p-4 md:p-6 rounded-2xl border border-slate-100 shadow-lg hover:shadow-xl transition-shadow flex flex-col items-start gap-3 md:gap-4 group"
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={isActive ? { scale: 1, opacity: 1 } : {}}
                        transition={{ delay: 0.2 + i * 0.1 }}
                    >
                        <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl group-hover:bg-emerald-600 group-hover:text-white transition-colors duration-300">
                            {React.cloneElement(mod.icon as React.ReactElement, { size: 24 })}
                        </div>
                        <div>
                            <h4 className="text-sm md:text-lg font-bold text-emerald-950">{mod.title}</h4>
                            <p className="text-xs md:text-sm text-slate-500 mt-1">{mod.desc}</p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};
