
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronRight,
  ChevronLeft,
  ArrowRight,
  CheckCircle2,
  XCircle,
  Zap,
  Target,
  ShieldCheck,
  Monitor,
  Search,
  Globe,
  Smartphone,
  Users,
  Calendar,
  Layers,
  Award,
  TrendingUp,
  Briefcase
} from 'lucide-react';
import { Slide0 } from './components/slides/Slide0';
import { Slide1 } from './components/slides/Slide1';
import { Slide2 } from './components/slides/Slide2';
import { Slide3 } from './components/slides/Slide3';
import { Slide4 } from './components/slides/Slide4';
import { Slide5 } from './components/slides/Slide5';
import { Slide6 } from './components/slides/Slide6';
import { Slide7 } from './components/slides/Slide7';
import { Slide8 } from './components/slides/Slide8';
import { Slide8_5 } from './components/slides/Slide8_5';
import { Slide9 } from './components/slides/Slide9';
import { Slide10 } from './components/slides/Slide10';
import { Slide11 } from './components/slides/Slide11';

const App: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showArrows, setShowArrows] = useState(true);
  const totalSlides = 13;
  // Use ReturnType<typeof setTimeout> instead of NodeJS.Timeout for better environment compatibility
  const idleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const resetIdleTimer = useCallback(() => {
    setShowArrows(true);
    if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
    idleTimerRef.current = setTimeout(() => {
      setShowArrows(false);
    }, 3000);
  }, []);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1 < totalSlides ? prev + 1 : prev));
    resetIdleTimer();
  }, [totalSlides, resetIdleTimer]);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 >= 0 ? prev - 1 : prev));
    resetIdleTimer();
  }, [resetIdleTimer]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'Space' || e.key === 'Enter') {
        nextSlide();
        setShowArrows(false); // Hide arrows when using keyboard as requested
      } else if (e.key === 'ArrowLeft') {
        prevSlide();
        setShowArrows(false);
      }
    };

    const handleMouseMove = () => {
      resetIdleTimer();
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('mousemove', handleMouseMove);
    resetIdleTimer();

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('mousemove', handleMouseMove);
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
    };
  }, [nextSlide, prevSlide, resetIdleTimer]);

  const slides = [
    <Slide0 isActive={currentSlide === 0} />,
    <Slide1 isActive={currentSlide === 1} />,
    <Slide2 isActive={currentSlide === 2} />,
    <Slide3 isActive={currentSlide === 3} />,
    <Slide4 isActive={currentSlide === 4} />,
    <Slide5 isActive={currentSlide === 5} />,
    <Slide6 isActive={currentSlide === 6} />,
    <Slide7 isActive={currentSlide === 7} />,
    <Slide8 isActive={currentSlide === 8} />,
    <Slide8_5 isActive={currentSlide === 9} />,
    <Slide9 isActive={currentSlide === 10} />,
    <Slide10 isActive={currentSlide === 11} />,
    <Slide11 isActive={currentSlide === 12} />,
  ];

  return (
    <div className="relative h-screen w-full bg-slate-50 overflow-hidden font-sans text-slate-900 select-none">
      {/* Background elements */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden bg-[#f8fafc]">
        <div className="absolute top-[-20%] right-[-10%] w-[70%] h-[70%] rounded-full bg-emerald-400/30 blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-15%] left-[-10%] w-[60%] h-[60%] rounded-full bg-blue-300/20 blur-[100px] animate-pulse" style={{ animationDelay: '2s' }} />
        <div className="absolute top-[20%] left-[10%] w-[40%] h-[40%] rounded-full bg-emerald-200/20 blur-[80px] animate-pulse" style={{ animationDelay: '1s' }} />

        {/* Subtle mesh gradient overlay for depth */}
        <div className="absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_50%_50%,rgba(16,185,129,0.05)_0%,transparent_70%)]" />

        {/* Subtle decorative symbols */}
        <img
          src="/assets/symbol.png"
          className="absolute top-20 right-20 w-64 opacity-[0.1] rotate-12"
          alt=""
        />
        <img
          src="/assets/symbol.png"
          className="absolute -bottom-20 -left-20 w-96 opacity-[0.08] -rotate-12"
          alt=""
        />
      </div>

      {/* Slide Content Area - Optimized vertical space to prevent content overflow */}
      <div className="relative h-full w-full z-10 flex items-center justify-center pt-14 pb-20 px-4 sm:px-8 md:px-12 lg:px-16">
        <div className="w-full max-w-7xl h-full flex flex-col items-center justify-center overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="w-full h-full flex items-center justify-center overflow-hidden"
            >
              <div className="w-full h-full flex items-center justify-center overflow-hidden">
                {slides[currentSlide]}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Navigation UI - Pinned to bottom */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-6 z-50">
        <AnimatePresence>
          {showArrows && currentSlide > 0 && (
            <motion.button
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              onClick={prevSlide}
              className="p-3 rounded-full bg-white shadow-xl hover:bg-emerald-50 text-emerald-900 border border-slate-100 hover:scale-110 active:scale-95 transition-all"
            >
              <ChevronLeft size={24} />
            </motion.button>
          )}
        </AnimatePresence>

        <div className="flex gap-2 bg-white/80 backdrop-blur-md p-2.5 rounded-full shadow-lg border border-white/50">
          {Array.from({ length: totalSlides }).map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`h-2 transition-all duration-500 rounded-full ${idx === currentSlide ? 'w-10 bg-emerald-600 shadow-[0_0_8px_rgba(5,150,105,0.4)]' : 'w-2 bg-slate-300 hover:bg-emerald-400'}`}
              title={`Slide ${idx + 1}`}
            />
          ))}
        </div>

        <AnimatePresence>
          {showArrows && currentSlide < totalSlides - 1 && (
            <motion.button
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              onClick={nextSlide}
              className="p-3 rounded-full bg-emerald-700 shadow-xl hover:bg-emerald-800 text-white hover:scale-110 active:scale-95 transition-all"
            >
              <ChevronRight size={24} />
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* Branding Logo - Increased size, hidden on splash and final screen */}
      <AnimatePresence>
        {currentSlide !== 0 && currentSlide !== totalSlides - 1 && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-6 left-8 md:left-12 z-50 flex items-center pointer-events-none"
          >
            <img
              src="/assets/logo-full.png"
              alt="Prospera Logo"
              className="h-16 md:h-20 lg:h-28 w-auto object-contain drop-shadow-md"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer Info */}
      <div className="absolute bottom-8 right-12 z-50 hidden xl:block">
        <div className="flex items-center gap-3 opacity-30 hover:opacity-100 transition-all duration-300 group">
          <div className="h-[px] w-8 bg-emerald-900 group-hover:w-12 transition-all"></div>
          <p className="text-emerald-900 text-[10px] font-bold tracking-[0.3em] uppercase">useprospera.com.br</p>
        </div>
      </div>
    </div>
  );
};

export default App;
