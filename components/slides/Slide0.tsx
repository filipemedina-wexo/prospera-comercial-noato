import React from 'react';
import { motion } from 'framer-motion';
import { SlideProps } from '../../types';
import { Hand } from 'lucide-react';

export const Slide0: React.FC<SlideProps> = ({ isActive }) => {
    return (
        <div className="flex flex-col items-center justify-center h-full w-full text-center">
            <motion.div
                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                animate={isActive ? { opacity: 1, scale: 1, y: 0 } : {}}
                transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-center gap-12"
            >
                <div className="relative group">
                    <motion.div
                        className="absolute inset-0 bg-emerald-400/20 blur-[100px] rounded-full"
                        animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
                        transition={{ duration: 4, repeat: Infinity }}
                    />
                    <img
                        src="/assets/logo-full.png"
                        alt="Prospera Logo"
                        className="h-32 sm:h-40 md:h-56 lg:h-72 w-auto object-contain drop-shadow-2xl relative z-10"
                    />
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isActive ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.8, duration: 1 }}
                    className="space-y-4"
                >
                    <h2 className="text-lg md:text-xl text-emerald-900/60 font-medium tracking-[0.3em] uppercase mb-4">
                        Apresentação Comercial
                    </h2>
                    <h1 className="text-3xl md:text-5xl text-emerald-950 font-black tracking-tight max-w-5xl mx-auto leading-none mb-6">
                        Proposta para Desenvolvimento de <br className="hidden md:block" />
                        <span className="text-emerald-600">Sistema Noato</span>
                    </h1>
                    <div className="h-px w-24 bg-emerald-300 mx-auto" />
                    <p className="text-emerald-950 font-bold text-lg tracking-widest uppercase opacity-60 pt-2">
                        2026
                    </p>
                </motion.div>
            </motion.div>

            {/* Background symbols for the splash screen */}
            <motion.img
                src="/assets/symbol.png"
                className="absolute bottom-[-10%] left-[-5%] w-[40%] opacity-[0.03] -rotate-[30deg] pointer-events-none"
                animate={{ rotate: [-30, -25, -30], y: [0, -20, 0] }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            />
            {/* Mobile Touch Instruction */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 1, 0] }}
                transition={{ delay: 2, duration: 4, repeat: Infinity, repeatDelay: 5 }}
                className="absolute bottom-24 lg:hidden flex flex-col items-center gap-2 pointer-events-none z-20"
            >
                <div className="relative">
                    <motion.div
                        animate={{ x: [-10, 10, -10] }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                    >
                        <Hand className="text-emerald-600 drop-shadow-lg rotate-12" size={32} strokeWidth={2.5} />
                    </motion.div>
                    <div className="absolute top-0 -left-2 w-12 h-12 bg-emerald-400/30 rounded-full blur-xl animate-pulse" />
                </div>
                <p className="text-xs font-bold text-emerald-800 tracking-widest uppercase bg-white/80 px-3 py-1 rounded-full shadow-sm border border-emerald-100">
                    Deslize para começar
                </p>
            </motion.div>

            <motion.img
                src="/assets/symbol.png"
                className="absolute top-[-5%] right-[-5%] w-[35%] opacity-[0.03] rotate-[15deg] pointer-events-none"
                animate={{ rotate: [15, 20, 15], x: [0, 20, 0] }}
                transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
            />
        </div>
    );
};
