
import React from 'react';
import { motion } from 'framer-motion';
import { SlideProps } from '../../types';

export const Slide11: React.FC<SlideProps> = ({ isActive }) => {
    return (
        <div className="flex flex-col items-center justify-center text-center space-y-8 md:space-y-12 py-2 px-4 h-full w-full">
            <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={isActive ? { scale: 1, opacity: 1 } : {}}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="space-y-6"
            >
                <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-emerald-950 tracking-tighter leading-none italic px-4">
                    Bora <br className="sm:hidden" /> <span className="text-emerald-600">Prosperar?</span>
                </h2>
            </motion.div>

            <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={isActive ? { y: 0, opacity: 1 } : {}}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="relative group px-4"
            >
                <div className="absolute inset-0 bg-emerald-400 blur-3xl opacity-20 group-hover:opacity-40 transition-opacity rounded-full px-4" />
                <img
                    src="/assets/logo-full.png"
                    alt="Prospera Logo"
                    className="h-32 sm:h-48 lg:h-56 w-auto object-contain relative z-10 drop-shadow-2xl"
                />
            </motion.div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={isActive ? { opacity: 1 } : {}}
                transition={{ delay: 1, duration: 1 }}
                className="text-slate-400 font-bold tracking-[0.3em] uppercase text-[9px] md:text-sm"
            >
                useprospera.com.br
            </motion.div>
        </div>
    );
};
