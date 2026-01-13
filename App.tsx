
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
import { Slide1 } from './components/slides/Slide1';
import { Slide2 } from './components/slides/Slide2';
import { Slide3 } from './components/slides/Slide3';
import { Slide4 } from './components/slides/Slide4';
import { Slide5 } from './components/slides/Slide5';
import { Slide6 } from './components/slides/Slide6';
import { Slide7 } from './components/slides/Slide7';
import { Slide8 } from './components/slides/Slide8';
import { Slide9 } from './components/slides/Slide9';
import { Slide10 } from './components/slides/Slide10';

const App: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showArrows, setShowArrows] = useState(true);
  const totalSlides = 10;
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
    <Slide1 isActive={currentSlide === 0} />,
    <Slide2 isActive={currentSlide === 1} />,
    <Slide3 isActive={currentSlide === 2} />,
    <Slide4 isActive={currentSlide === 3} />,
    <Slide5 isActive={currentSlide === 4} />,
    <Slide6 isActive={currentSlide === 5} />,
    <Slide7 isActive={currentSlide === 6} />,
    <Slide8 isActive={currentSlide === 7} />,
    <Slide9 isActive={currentSlide === 8} />,
    <Slide10 isActive={currentSlide === 9} />,
  ];

  return (
    <div className="relative h-screen w-full bg-slate-50 overflow-hidden font-sans text-slate-900 select-none">
      {/* Background elements */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-emerald-200 blur-3xl" />
        <div className="absolute bottom-[-5%] left-[-5%] w-[30%] h-[30%] rounded-full bg-blue-100 blur-3xl" />
      </div>

      {/* Progress Bar */}
      <div className="absolute top-0 left-0 w-full h-1 bg-slate-200 z-[60]">
        <motion.div 
          className="h-full bg-emerald-600"
          initial={{ width: '0%' }}
          animate={{ width: `${((currentSlide + 1) / totalSlides) * 100}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>

      {/* Slide Content Area - Added padding to prevent overlap with Branding/Nav */}
      <div className="relative h-full w-full z-10 flex items-center justify-center pt-20 pb-24 px-6 md:px-12 lg:px-24">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 0.98, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.98, x: -20 }}
            transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
            className="w-full max-h-full flex items-center justify-center overflow-y-auto no-scrollbar"
          >
            {slides[currentSlide]}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation UI */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-6 z-50">
        <AnimatePresence shadow-none>
          {showArrows && (
            <motion.button 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              onClick={prevSlide}
              disabled={currentSlide === 0}
              className={`p-3 rounded-full transition-all duration-300 ${currentSlide === 0 ? 'opacity-0 cursor-not-allowed pointer-events-none' : 'bg-white shadow-lg hover:bg-emerald-50 text-emerald-900 border border-slate-100'}`}
            >
              <ChevronLeft size={24} />
            </motion.button>
          )}
        </AnimatePresence>

        <div className="flex gap-2 bg-white/50 backdrop-blur-sm p-2 rounded-full border border-slate-200/50">
          {Array.from({ length: totalSlides }).map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`h-1.5 transition-all duration-500 rounded-full ${idx === currentSlide ? 'w-8 bg-emerald-600' : 'w-2 bg-slate-300 hover:bg-emerald-400'}`}
            />
          ))}
        </div>

        <AnimatePresence>
          {showArrows && (
            <motion.button 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              onClick={nextSlide}
              disabled={currentSlide === totalSlides - 1}
              className={`p-3 rounded-full transition-all duration-300 ${currentSlide === totalSlides - 1 ? 'opacity-0 cursor-not-allowed pointer-events-none' : 'bg-emerald-700 shadow-lg hover:bg-emerald-800 text-white'}`}
            >
              <ChevronRight size={24} />
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* Branding Logo - Made more subtle to avoid distracting from content */}
      <div className="absolute top-8 left-12 z-50 flex items-center gap-2 pointer-events-none opacity-80">
        <div className="w-8 h-8 bg-emerald-800 rounded-lg flex items-center justify-center text-white font-bold text-sm">P</div>
        <span className="font-heading font-extrabold text-lg tracking-tight text-emerald-900">prospera</span>
      </div>

      {/* Footer Info */}
      <div className="absolute bottom-8 right-12 z-50 hidden md:block opacity-40 hover:opacity-100 transition-opacity">
        <p className="text-slate-500 text-xs font-semibold tracking-widest uppercase">useprospera.com.br</p>
      </div>
    </div>
  );
};

export default App;
