
import React from 'react';
import { motion } from 'framer-motion';
import { SlideProps } from '../../types';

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
                    <h2 className="text-2xl md:text-4xl text-emerald-900/60 font-medium tracking-[0.4em] uppercase">
                        Apresentação Comercial
                    </h2>
                    <div className="h-px w-24 bg-emerald-300 mx-auto" />
                    <p className="text-emerald-950 font-black text-xl md:text-2xl tracking-widest uppercase opacity-80">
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
            <motion.img
                src="/assets/symbol.png"
                className="absolute top-[-5%] right-[-5%] w-[35%] opacity-[0.03] rotate-[15deg] pointer-events-none"
                animate={{ rotate: [15, 20, 15], x: [0, 20, 0] }}
                transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
            />
        </div>
    );
};
