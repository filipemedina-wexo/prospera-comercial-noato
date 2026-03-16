import React from 'react';
import { motion } from 'framer-motion';
import { SlideProps } from '../../types';
import { ExternalLink, FileText } from 'lucide-react';

export const SlideLinkProposta: React.FC<SlideProps> = ({ isActive }) => {
    return (
        <div className="max-w-4xl w-full flex flex-col items-center justify-center text-center space-y-8 md:space-y-12 py-8 px-4 h-full">
            <div className="space-y-4 md:space-y-6">
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={isActive ? { opacity: 1, y: 0 } : {}}
                    className="bg-emerald-100 text-emerald-800 px-4 py-1.5 rounded-full text-xs md:text-sm font-bold w-fit mx-auto uppercase tracking-widest border border-emerald-200"
                >
                    Próximos Passos
                </motion.div>

                <motion.h2
                    className="text-3xl sm:text-5xl md:text-6xl font-black text-emerald-950 tracking-tight leading-none"
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={isActive ? { scale: 1, opacity: 1 } : {}}
                    transition={{ duration: 0.5 }}
                >
                    Proposta <span className="text-emerald-600">Comercial</span>
                </motion.h2>

                <motion.p
                    className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed font-medium"
                    initial={{ opacity: 0, y: 20 }}
                    animate={isActive ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.3 }}
                >
                    Confira o escopo detalhado, valores de investimento e condições especiais preparadas para a Noato.
                </motion.p>
            </div>

            <motion.a
                href="https://propostas.useprospera.com.br/#/view/3STY8D"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative bg-emerald-600 text-white px-8 py-5 rounded-2xl shadow-xl hover:shadow-2xl hover:bg-emerald-700 transition-all hover:scale-105 flex items-center gap-4 text-lg font-bold overflow-hidden"
                initial={{ y: 30, opacity: 0 }}
                animate={isActive ? { y: 0, opacity: 1 } : {}}
                transition={{ delay: 0.5 }}
            >
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-emerald-800 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative z-10 flex items-center gap-3">
                    <FileText className="group-hover:rotate-12 transition-transform duration-300" />
                    <span>Acessar Proposta Completa</span>
                    <ExternalLink size={18} className="opacity-70 group-hover:translate-x-1 transition-transform" />
                </div>
            </motion.a>

        </div>
    );
};
